const SUPABASE_URL = "https://ijttkjibhnjdpwlglhrf.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_pRB-vWzAp8LK1DNTOv43DQ_ur8p5_g7";
const TABLE = "user_app_state";
// Supabase password auth requires an email or phone identifier. This reserved,
// non-deliverable alias is internal only; real recovery email will be separate.
const USERNAME_DOMAIN='math-explorer.example.com';
const normalizeUsername=value=>value.trim().normalize('NFKC').toLowerCase();
const validUsername=value=>/^[a-z0-9_\p{Script=Han}]{2,20}$/u.test(value);
async function usernameAlias(username){
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(username));
 return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')+'@'+USERNAME_DOMAIN;
}
function accountLabel(user){
 if(user.email?.endsWith('@'+USERNAME_DOMAIN)){
  const username=normalizeUsername(String(user.user_metadata?.math_username||''));
  return validUsername(username)?username:'学习账号';
 }
 return user.email||'已登录';
}
const engine=window.MathLearningSync;
const state={user:null,storage:null,syncing:false,timer:null,again:false,closing:false,client:null,authMode:'login',authBusy:false};
const byId=id=>document.getElementById(id);
const render=()=>{
 const node=byId('cloud-account');if(!node)return;
 node.innerHTML=state.user?'<span class="cloud-account-name"></span><button id="cloud-sign-out" type="button">退出登录</button>':'<button id="cloud-open-auth" type="button">登录</button><button class="primary" id="cloud-open-register" type="button">注册账号</button>';
 if(state.user){node.querySelector('.cloud-account-name').textContent=accountLabel(state.user);byId('cloud-sign-out').onclick=signOut;
  if(state.storage.hasGuest()&&!localStorage.getItem('math-sync-imported:'+state.user.id)){const button=document.createElement('button');button.type='button';button.textContent='导入访客学习记录';button.onclick=importGuest;node.append(button)}
 }else{for(const [id,mode] of [['cloud-open-auth','login'],['cloud-open-register','signup']])byId(id).onclick=()=>state.client?openAuth(mode):alert('暂时无法登录或注册，请检查网络后重试。')}
};
const style = document.createElement("style");
style.textContent = `
#cloud-learning-account{max-width:1200px;margin:0 auto;padding:0 20px}
#cloud-account{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:12px 0;max-width:100%}
#main-nav #cloud-account{margin:0 0 0 6px;padding-left:12px;border-left:1px solid var(--line)}
#cloud-account button{min-height:40px;padding:6px 11px;font-size:13px}
#cloud-account #cloud-open-auth{color:var(--blue-dark);border-color:var(--line)}
#cloud-account #cloud-open-register{background:var(--blue);border-color:var(--blue);color:#fff}
#cloud-account #cloud-open-register:hover{background:var(--blue-dark);border-color:var(--blue-dark)}
.cloud-account-name{font-size:12px;color:#60718a;overflow-wrap:anywhere;max-width:164px;min-width:0}
@media(max-width:740px){#main-nav #cloud-account{width:100%;margin:4px 0 0;padding:8px 0 0;border-left:0;border-top:1px solid var(--line)}#cloud-account button{min-height:44px;font-size:14px}.cloud-account-name{max-width:100%}}
.cloud-auth-dialog{width:min(420px,calc(100vw - 28px));border:1px solid #dce4ef;border-radius:18px;padding:22px;box-shadow:0 20px 70px #172b4d30}
.cloud-auth-dialog::backdrop{background:#14213b77;backdrop-filter:blur(3px)}
.cloud-auth-dialog h2{margin:0 0 8px;font-size:21px}
.cloud-auth-dialog p{font-size:13px;color:#60718a}
.cloud-auth-dialog label{display:block;margin:12px 0 5px;font-size:13px}
.cloud-auth-dialog input{display:block;width:100%;min-height:42px;box-sizing:border-box}.cloud-auth-dialog [hidden]{display:none!important}.cloud-auth-dialog{box-sizing:border-box}.cloud-auth-dialog button:disabled{opacity:.55}.cloud-auth-error[data-success=true]{color:#16734b!important}
.cloud-auth-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}
.cloud-auth-error{color:#b42318!important;min-height:20px}
.cloud-legacy-link{display:block;margin-top:12px;padding:5px 0;min-height:36px;border:0;background:transparent;color:var(--muted);font-size:12px;text-decoration:underline}
#cloud-username-hint{margin:5px 0 0}
`;
document.head.append(style);
const shell = document.createElement("div");
shell.innerHTML = '<dialog class="cloud-auth-dialog" id="cloud-auth-dialog"><h2 id="cloud-auth-title">登录学习账号</h2><p id="cloud-auth-intro">请输入用户名和密码。</p><form id="cloud-auth-form"><label id="cloud-identity-label" for="cloud-username">用户名</label><input id="cloud-username" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="20" required><p id="cloud-username-hint" hidden>2–20 个汉字、字母、数字或下划线，不区分英文字母大小写。</p><label for="cloud-password">密码</label><input id="cloud-password" type="password" minlength="8" autocomplete="current-password" required><div id="cloud-confirm-wrap" hidden><label for="cloud-confirm-password">确认密码</label><input id="cloud-confirm-password" type="password" minlength="8" autocomplete="new-password" disabled></div><p class="cloud-auth-error" id="cloud-auth-error" role="status" aria-live="polite"></p><div class="cloud-auth-actions"><button class="primary" type="submit" id="cloud-login">登录</button><button type="button" id="cloud-register">注册新账号</button><button type="button" id="cloud-auth-cancel">取消</button></div><button type="button" class="cloud-legacy-link" id="cloud-legacy">已注册的旧邮箱账号</button></form></dialog>';
document.body.append(shell.firstElementChild);
const dialog=byId('cloud-auth-dialog');
function setAuthMode(mode){
 state.authMode=mode;const signup=mode==='signup',legacy=mode==='legacy';byId('cloud-auth-title').textContent=signup?'注册学习账号':legacy?'旧账号登录':'登录学习账号';
 const identity=byId('cloud-username');identity.type=legacy?'email':'text';identity.maxLength=legacy?254:20;identity.value='';identity.placeholder=legacy?'请输入原注册邮箱':'请输入用户名';
 byId('cloud-identity-label').textContent=legacy?'原注册邮箱':'用户名';byId('cloud-username-hint').hidden=!signup;
 byId('cloud-auth-intro').textContent=signup?'无需邮箱，创建用户名和密码即可开始学习。':legacy?'仅用于之前以邮箱注册的学习账号。':'请输入用户名和密码。';
 byId('cloud-legacy').hidden=signup;byId('cloud-legacy').textContent=legacy?'返回用户名登录':'已注册的旧邮箱账号';
 byId('cloud-confirm-wrap').hidden=!signup;const confirm=byId('cloud-confirm-password');confirm.disabled=!signup;confirm.required=signup;confirm.value='';
 byId('cloud-password').autocomplete=signup?'new-password':'current-password';byId('cloud-login').textContent=signup?'创建账号':'登录';byId('cloud-register').textContent=signup?'已有账号，去登录':'注册新账号';
 byId('cloud-auth-error').textContent='';byId('cloud-auth-error').dataset.success='false';
}
function openAuth(mode='login'){setAuthMode(mode);byId('cloud-password').value='';dialog.showModal();}
byId('cloud-auth-cancel').onclick=()=>{if(!state.authBusy)dialog.close()};
dialog.addEventListener('cancel',e=>{if(state.authBusy)e.preventDefault()});

const account=document.createElement('section');account.id='cloud-learning-account';account.innerHTML='<div id="cloud-account" aria-label="云端学习账号"></div>';
document.querySelector('header')?.after(account);
const loadScript=src=>new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=src;script.onload=resolve;script.onerror=()=>reject(Error('加载失败 '+src));document.body.append(script)});
const remoteFor=user=>({
 async read(key){const {data,error}=await state.client.from(TABLE).select('state_key,payload,updated_at').eq('user_id',user.id).eq('state_key',key).maybeSingle();if(error)throw error;return data||undefined},
 async cas(key,row,payload){const updated_at=new Date(Math.max(Date.now(),row?Date.parse(row.updated_at)+1:0)).toISOString();const values={user_id:user.id,state_key:key,payload,updated_at};
  if(!row){const {error}=await state.client.from(TABLE).insert(values);if(error?.code==='23505')return false;if(error)throw error;return true}
  const {data,error}=await state.client.from(TABLE).update({payload,updated_at}).eq('user_id',user.id).eq('state_key',key).eq('updated_at',row.updated_at).select('state_key');if(error)throw error;return data?.length===1
 }
});
function queueSync(){if(!state.user||state.closing)return;clearTimeout(state.timer);state.timer=setTimeout(syncNow,1400)}
async function syncNow(){if(!state.user||state.closing)return;if(state.syncing){state.again=true;return}const user=state.user;state.syncing=true;let changed=false;
 try{await engine.sync({storage:state.storage,remote:remoteFor(user),active:()=>!state.closing&&state.user?.id===user.id,onApply:()=>{changed=true}});
 }catch(e){if(!state.closing)console.warn('Learning sync deferred; local records retained',e)}
 finally{state.syncing=false;if(changed&&!state.closing)window.MathRefreshLearningView?.();if(state.again){state.again=false;clearTimeout(state.timer);state.timer=setTimeout(syncNow,100)}}
}
function closeContext(){state.closing=true;clearTimeout(state.timer);const m=document.getElementById('main');if(m){m.inert=true;m.hidden=true}}
async function signOut(){if(!state.client||state.closing)return;clearTimeout(state.timer);if(!state.syncing){await Promise.race([syncNow(),new Promise(r=>setTimeout(r,5000))])}closeContext();const {error}=await state.client.auth.signOut({scope:'local'});if(error){state.closing=false;const m=document.getElementById('main');if(m){m.inert=false;m.hidden=false}alert('退出登录失败，请重试。');return}location.reload()}
function importGuest(){if(!state.user||state.closing)return;if(!confirm('将本设备已有访客学习记录复制到当前账号？访客记录仍保留，不会自动导入其它账号。'))return;
 try{state.storage.importGuest();localStorage.setItem('math-sync-imported:'+state.user.id,'1');window.MathRefreshLearningView?.();render();queueSync()}
 catch(e){alert('导入未完整完成，原访客记录仍保留。请重试。')}
}
function authMessage(error){
 const code=error?.code||'';const messages={invalid_credentials:'账号或密码不正确。',user_already_exists:'该用户名已被使用，请尝试登录或更换用户名。',email_exists:'该用户名已被使用，请尝试登录或更换用户名。',weak_password:'密码强度不足，请设置更复杂的密码。',signup_disabled:'暂未开放注册。',email_not_confirmed:'账号尚未启用，请联系管理员。',over_email_send_rate_limit:'注册请求过多，请稍后再试。',over_request_rate_limit:'操作过于频繁，请稍后再试。'};
 return messages[code]||'账号操作未完成，请检查网络或稍后重试。';
}
async function authenticate(mode){
 if(state.authBusy||!state.client)return;
 const input=byId('cloud-username').value.trim(),username=normalizeUsername(input),password=byId('cloud-password').value,notice=byId('cloud-auth-error');
 notice.textContent='';notice.dataset.success='false';
 if(!byId('cloud-auth-form').reportValidity())return;
 if(mode!=='legacy'&&!validUsername(username)){notice.textContent='用户名须为 2–20 个汉字、字母、数字或下划线。';return}
 if(mode==='legacy'&&input.toLowerCase().endsWith('@'+USERNAME_DOMAIN)){notice.textContent='请返回用户名登录。';return}
 if(mode==='signup'&&password!==byId('cloud-confirm-password').value){notice.textContent='两次输入的密码不一致，请重新确认。';return}
 state.authBusy=true;for(const id of ['cloud-login','cloud-register','cloud-auth-cancel','cloud-legacy'])byId(id).disabled=true;notice.textContent='正在处理，请稍候…';
 try{
  const email=mode==='legacy'?input:await usernameAlias(username);
  const result=mode==='signup'?await state.client.auth.signUp({email,password,options:{data:{math_username:username}}}):await state.client.auth.signInWithPassword({email,password});
  if(result.error)throw result.error;
  if(mode==='signup'&&!result.data.session){notice.textContent='暂无法完成免邮箱注册，请联系管理员。';return}
  byId('cloud-password').value='';byId('cloud-confirm-password').value='';dialog.close();closeContext();location.reload();
 }catch(e){notice.textContent=authMessage(e)}
 finally{state.authBusy=false;for(const id of ['cloud-login','cloud-register','cloud-auth-cancel','cloud-legacy'])byId(id).disabled=false}
}
byId('cloud-auth-form').addEventListener('submit',e=>{e.preventDefault();authenticate(state.authMode)});
byId('cloud-register').onclick=()=>setAuthMode(state.authMode==='signup'?'login':'signup');
byId('cloud-legacy').onclick=()=>setAuthMode(state.authMode==='legacy'?'login':'legacy');
try{const sdk=await Promise.race([import('https://esm.sh/@supabase/supabase-js@2.49.1'),new Promise((_,reject)=>setTimeout(()=>reject(Error('云端服务加载超时')),5000))]);state.client=sdk.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storageKey:'math-explorer-auth-v1'}});const {data,error}=await state.client.auth.getSession();if(error)throw error;state.user=data.session?.user||null;
 state.client.auth.onAuthStateChange((_event,session)=>{if((session?.user?.id||null)!==(state.user?.id||null)){closeContext();setTimeout(()=>location.reload(),0)}});
}catch(e){console.warn("Account service unavailable",e);state.client=null;state.user=null}
state.storage=engine.scope(localStorage,state.user?.id||null,queueSync);window.MathLearningStorage=engine.view(state.storage);render();
// Load account-scoped data before evaluating any legacy script that caches progress.
if(state.user)await syncNow();
try{await loadScript('course-legacy.js?v=2');await loadScript('course-challenge.js?v=20261218-08');await loadScript('course-whiteboard.js?v=2');await loadScript('course-ui.js?v=5');const nav=byId('main-nav');if(nav){nav.append(byId('cloud-account'));account.remove()}window.MathLearningReady=true;}catch(e){console.error('Learning page failed to load',e);const main=byId('main');if(main)main.textContent='学习页面暂时无法加载，请刷新后重试。'}
// Poll only in the foreground, and pull after returning online or to a visible tab.
if(state.user)setInterval(()=>{if(document.visibilityState==='visible'&&!state.syncing&&!state.closing)syncNow()},30000);
window.addEventListener('online',()=>queueSync());document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')queueSync()});
