import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const SUPABASE_URL = "https://ijttkjibhnjdpwlglhrf.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_pRB-vWzAp8LK1DNTOv43DQ_ur8p5_g7";
const TABLE = "user_app_state";
const STATE_KEYS = [
  "math-history",
  "math-teaching",
  "math-transfer",
  "math-own",
  "math-board",
  "math-applications",
  "math-animation-teach",
  "math-curriculum-v1",
  "math-challenge-v1",
  "math-course-voice",
  "math-report-events-v1"
];
const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

const state = { user: null, syncing: false, ready: false, timer: null };
const byId = (id) => document.getElementById(id);
const safeParse = (value) => { try { return JSON.parse(value); } catch { return value; } };
const readLocal = () => STATE_KEYS.flatMap((key) => {
  const value = localStorage.getItem(key);
  return value === null ? [] : [{ state_key: key, payload: safeParse(value) }];
});
const setStatus = (message, kind = "info") => {
  const node = byId("cloud-sync-status");
  if (node) { node.textContent = message; node.dataset.kind = kind; }
};
const render = () => {
  const node = byId("cloud-account");
  if (!node) return;
  node.innerHTML = state.user
    ? '<span class="cloud-account-email"></span><button type="button" id="cloud-sync-now">同步学习记录</button><button type="button" id="cloud-sign-out">退出登录</button>'
    : '<button type="button" id="cloud-open-auth">登录 / 注册并同步</button>';
  if (state.user) {
    node.querySelector(".cloud-account-email").textContent = state.user.email || "已登录";
    byId("cloud-sync-now").addEventListener("click", () => syncNow(true));
    byId("cloud-sign-out").addEventListener("click", signOut);
  } else {
    byId("cloud-open-auth").addEventListener("click", openAuth);
  }
};
const style = document.createElement("style");
style.textContent = `
#cloud-account{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0}
#cloud-account button{min-height:36px;padding:6px 11px;font-size:13px}
.cloud-account-email{font-size:12px;color:#60718a;overflow-wrap:anywhere}
#cloud-sync-status{font-size:12px;color:#60718a;margin:4px 0 10px}
#cloud-sync-status[data-kind="error"]{color:#b42318}
#cloud-sync-status[data-kind="success"]{color:#16734b}
.cloud-auth-dialog{width:min(420px,calc(100vw - 28px));border:1px solid #dce4ef;border-radius:18px;padding:22px;box-shadow:0 20px 70px #172b4d30}
.cloud-auth-dialog::backdrop{background:#14213b77;backdrop-filter:blur(3px)}
.cloud-auth-dialog h2{margin:0 0 8px;font-size:21px}
.cloud-auth-dialog p{font-size:13px;color:#60718a}
.cloud-auth-dialog label{display:block;margin:12px 0 5px;font-size:13px}
.cloud-auth-dialog input{display:block;width:100%;min-height:42px}
.cloud-auth-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}
.cloud-auth-error{color:#b42318!important;min-height:20px}
`;
document.head.append(style);
const shell = document.createElement("div");
shell.innerHTML = '<dialog class="cloud-auth-dialog" id="cloud-auth-dialog"><h2>学习账号</h2><p>登录后可在不同设备间同步学习进度、闯关成绩和错题记录。</p><form id="cloud-auth-form"><label for="cloud-email">邮箱</label><input id="cloud-email" type="email" autocomplete="email" required><label for="cloud-password">密码</label><input id="cloud-password" type="password" minlength="8" autocomplete="current-password" required><p class="cloud-auth-error" id="cloud-auth-error" role="alert"></p><div class="cloud-auth-actions"><button class="primary" type="submit" id="cloud-login">登录</button><button type="button" id="cloud-register">注册新账号</button><button type="button" id="cloud-auth-cancel">取消</button></div></form></dialog>';
document.body.append(shell.firstElementChild);
const dialog = byId("cloud-auth-dialog");
function openAuth() { byId("cloud-auth-error").textContent = ""; dialog.showModal(); }
byId("cloud-auth-cancel").addEventListener("click", () => dialog.close());
async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) return setStatus("退出失败：" + error.message, "error");
  state.user = null; state.ready = false; render(); setStatus("已退出登录；本设备上的学习记录仍会保留。");
}
async function authenticate(mode) {
  const email = byId("cloud-email").value.trim();
  const password = byId("cloud-password").value;
  const result = mode === "signup"
    ? await supabase.auth.signUp({ email, password })
    : await supabase.auth.signInWithPassword({ email, password });
  if (result.error) { byId("cloud-auth-error").textContent = result.error.message; return; }
  if (mode === "signup" && !result.data.session) {
    byId("cloud-auth-error").textContent = "注册成功。请先查收验证邮件，验证后再登录。";
    return;
  }
  dialog.close();
  state.user = result.data.user;
  render();
  await syncNow(false);
}
byId("cloud-auth-form").addEventListener("submit", (event) => {
  event.preventDefault(); authenticate("login");
});
byId("cloud-register").addEventListener("click", () => authenticate("signup"));

async function syncNow(showMessage) {
  if (!state.user || state.syncing) return;
  state.syncing = true;
  setStatus("正在同步学习记录…");
  try {
    const { data: remote, error } = await supabase.from(TABLE)
      .select("state_key,payload,updated_at").eq("user_id", state.user.id);
    if (error) throw error;
    const local = readLocal();
    if (!remote.length && local.length) {
      const rows = local.map((item) => ({ ...item, user_id: state.user.id }));
      const { error: writeError } = await supabase.from(TABLE).upsert(rows, { onConflict: "user_id,state_key" });
      if (writeError) throw writeError;
      setStatus("首次云端备份完成，共保存 " + rows.length + " 类本地学习数据。", "success");
    } else if (remote.length) {
      const remoteMap = new Map(remote.map((item) => [item.state_key, item.payload]));
      for (const key of STATE_KEYS) {
        if (remoteMap.has(key)) localStorage.setItem(key, JSON.stringify(remoteMap.get(key)));
      }
      const remoteKeys = new Set(remote.map((item) => item.state_key));
      const localOnly = local.filter((item) => !remoteKeys.has(item.state_key));
      if (localOnly.length) {
        const { error: writeError } = await supabase.from(TABLE).upsert(
          localOnly.map((item) => ({ ...item, user_id: state.user.id })),
          { onConflict: "user_id,state_key" }
        );
        if (writeError) throw writeError;
      }
      setStatus("云端同步完成。已恢复 " + remote.length + " 类记录；本地新增 " + localOnly.length + " 类。", "success");
    } else {
      setStatus("账号已连接。完成学习后可同步记录。", "success");
    }
    state.ready = true;
  } catch (error) {
    setStatus("同步失败：" + (error?.message || String(error)), "error");
  } finally {
    state.syncing = false;
    if (showMessage && state.ready) setStatus("学习记录已同步到云端。", "success");
  }
}
function queueSync() {
  if (!state.user || !state.ready) return;
  clearTimeout(state.timer);
  state.timer = setTimeout(() => syncNow(false), 1800);
}
const originalSetItem = Storage.prototype.setItem;
Storage.prototype.setItem = function(key, value) {
  originalSetItem.call(this, key, value);
  if (this === localStorage && STATE_KEYS.includes(String(key))) queueSync();
};
const originalRemoveItem = Storage.prototype.removeItem;
Storage.prototype.removeItem = function(key) {
  originalRemoveItem.call(this, key);
  if (this === localStorage && STATE_KEYS.includes(String(key))) queueSync();
};
const originalClear = Storage.prototype.clear;
Storage.prototype.clear = function() {
  originalClear.call(this);
  if (this === localStorage && state.user && state.ready) {
    clearTimeout(state.timer);
    state.timer = setTimeout(async () => {
      for (const key of STATE_KEYS) {
        const { error } = await supabase.from(TABLE).delete().eq("user_id", state.user.id).eq("state_key", key);
        if (error) { setStatus("同步删除失败：" + error.message, "error"); return; }
      }
      setStatus("已同步清空当前账号的学习记录。", "success");
    }, 1800);
  }
};
const account = document.createElement("section");
account.id = "cloud-learning-account";
account.innerHTML = '<div id="cloud-account" aria-label="云端学习账号"></div><p id="cloud-sync-status" role="status">尚未登录，学习记录仅保存在当前设备。</p>';
const nav = document.querySelector("header nav");
if (nav?.parentElement) nav.parentElement.insertBefore(account, nav.nextSibling);
else document.querySelector("header")?.append(account);
supabase.auth.onAuthStateChange((_event, session) => {
  state.user = session?.user || null;
  render();
  if (state.user && !state.ready) setTimeout(() => syncNow(false), 0);
});
const { data: { session } } = await supabase.auth.getSession();
state.user = session?.user || null;
render();
if (state.user) await syncNow(false);
