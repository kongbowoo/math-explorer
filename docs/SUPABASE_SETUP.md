# Supabase cloud sync setup

This repository uses GitHub Pages, so the browser connects to Supabase directly with the public publishable key. No database password or service-role key is used in the website.

## 1. Create the database table

For a new database, open the Supabase project SQL Editor and run [supabase/migrations/202612250001_user_app_state.sql](../supabase/migrations/202612250001_user_app_state.sql).

The migration creates `public.user_app_state`, enables RLS, and grants authenticated users access only to rows whose `user_id` equals `auth.uid()`.

## 2. Configure Authentication

In Supabase Dashboard:

1. Open Authentication → URL Configuration.
2. Set Site URL to `https://kongbowoo.github.io/math-explorer/`.
3. Add `https://kongbowoo.github.io/math-explorer/**` to Redirect URLs.
4. In Authentication → Providers → Email, enable Email provider. This shared project currently allows immediate sign-up without email verification; do not change the project-wide setting without coordination with other apps. Username registration relies on this setting; changing it would break the reserved internal aliases.
5. Do not send emails to internal aliases. Real recovery-email support is a separate future feature.

## 3. Enable GitHub Pages

The site loads the sync engine and `supabase-auth.js` as an ES module, then initializes the learning UI in the selected storage namespace. It uses the project URL and publishable key; both are public client configuration. Never put a Secret key, service_role key, database password, or personal access token in this repository.

## 4. Behavior

- Existing learning features continue to work without signing in.
- Sign-up and password login use Supabase Auth. Registration requires a username (2–20 Chinese characters, letters, digits or underscores, normalized with NFKC and case-insensitive), a password of at least 8 characters, and matching confirmation. Supabase password auth uses an internal SHA-256 username alias on the reserved `math-explorer.example.com` domain. The alias is not a real email and is never shown in the UI. User IDs and RLS remain unchanged. Legacy email accounts can sign in via the “已注册的旧邮箱账号” option. Recovery email is not yet supported; a future verified recovery flow must preserve the stable username alias and user ID. The Math Explorer session has its own storage key, so sign-out does not sign out TOEIC Quiz.
- Guest data remains in its original browser keys. After sign-in, an explicit one-time “导入访客学习记录” action copies it into the selected account; no automatic import into another account.
- Account records and the last synchronized base are stored under a per-user namespace. Login or logout reloads the learning UI so cached data cannot mix accounts.
- Cloud sync merges changes from the last shared base, including independent events and deletions. A conditional row update prevents a stale device from blindly replacing a newer row. Deleted whole keys use durable tombstones, not physical deletion. Local edits made while a request is running are preserved and retried.
- Synchronization is silent: no manual control, banner, or status message. Changes synchronize after a debounce; remote changes merge on initial login, reconnect, returning to the tab, and every 30 seconds while visible. Read-only learning reports, wrong-answer lists, catalog and challenge maps update automatically; active exercises and unsaved whiteboards are not replaced, and deferred changes appear when navigating back to a safe view. Concurrent edits to the same scalar use the current device's edit; concurrent incompatible in-progress game runs select one run, while completed best scores and attempt counts are merged.
- RLS isolates each user's cloud records. The browser separation is not encryption; anyone with administrative access to the same device can inspect browser storage. Never use a shared profile for sensitive information.

Supported local keys: `math-history`, `math-teaching`, `math-transfer`, `math-own`, `math-board`, `math-applications`, `math-animation-teach`, `math-curriculum-v1`, `math-challenge-v1`, `math-course-voice`, `math-report-events-v1`.

## 5. Validation

After the migration has been applied and Pages deployment completes:

1. Register a test username with password and confirmation; no email should be requested.
2. Sign in, explicitly import any intended guest data and verify the original guest records remain intact.
3. Complete one practice question and one challenge; allow a few seconds for background persistence (there is no sync button or status message).
4. Sign in on another browser/device and verify that the records restore.
5. In Supabase Table Editor, confirm rows exist in `user_app_state`; test with two accounts to verify row isolation.

The initial migration has already been applied for this project. New projects need to apply it before cloud sync can work. A GitHub Pages deployment alone cannot create tables inside the Supabase project.

## Regression gate

`node tests/learning-sync.test.cjs` exercises append, concurrent append, account isolation, deletion, offline retry, stale UI snapshots, and explicit import behavior with synthetic records. Real username registration and cross-device login must still be verified on the deployed application using disposable test accounts.
