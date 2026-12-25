# Supabase cloud sync setup

This repository uses GitHub Pages, so the browser connects to Supabase directly with the public publishable key. No database password or service-role key is used in the website.

## 1. Create the database table

Open the Supabase project SQL Editor and run [supabase/migrations/202612250001_user_app_state.sql](../supabase/migrations/202612250001_user_app_state.sql).

The migration creates `public.user_app_state`, enables RLS, and grants authenticated users access only to rows whose `user_id` equals `auth.uid()`.

## 2. Configure Authentication

In Supabase Dashboard:

1. Open Authentication → URL Configuration.
2. Set Site URL to `https://kongbowoo.github.io/math-explorer/`.
3. Add `https://kongbowoo.github.io/math-explorer/**` to Redirect URLs.
4. In Authentication → Providers → Email, enable Email provider. Keep email confirmation enabled for production.
5. If email confirmation is enabled, configure SMTP before relying on production sign-up delivery.

## 3. Enable GitHub Pages

The site loads `supabase-auth.js` as an ES module. It uses the project URL and publishable key; both are public client configuration. Never put a Secret key, service_role key, database password, or personal access token in this repository.

## 4. Behavior

- Existing learning features continue to work without signing in.
- Sign-up and password login use Supabase Auth.
- On first login, existing local learning records are backed up to the signed-in account.
- If cloud records already exist, they are restored to this browser; local-only record categories are added to the cloud.
- Changes to supported local learning-state keys are automatically synchronized after a short debounce.
- RLS isolates each user's records.

Supported local keys: `math-history`, `math-teaching`, `math-transfer`, `math-own`, `math-board`, `math-applications`, `math-animation-teach`, `math-curriculum-v1`, `math-challenge-v1`, `math-course-voice`, `math-report-events-v1`.

## 5. Validation

After the migration has been applied and Pages deployment completes:

1. Register a test account and confirm the email if prompted.
2. Sign in and verify that the first-login backup succeeds.
3. Complete one practice question and one challenge; wait for the cloud sync status.
4. Sign in on another browser/device and verify that the records restore.
5. In Supabase Table Editor, confirm rows exist in `user_app_state`; test with two accounts to verify row isolation.

The migration must be run manually in Supabase SQL Editor before cloud sync can work. A GitHub Pages deployment alone cannot create tables inside the Supabase project.
