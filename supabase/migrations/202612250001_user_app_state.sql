-- Math Explorer: per-user cloud backup for browser learning state.
-- Run this migration in Supabase SQL Editor before enabling cloud sync.

create table if not exists public.user_app_state (
  user_id uuid not null references auth.users(id) on delete cascade,
  state_key text not null,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, state_key),
  constraint user_app_state_key_length check (char_length(state_key) between 1 and 100)
);

alter table public.user_app_state enable row level security;

revoke all on public.user_app_state from anon;
grant select, insert, update, delete on public.user_app_state to authenticated;

drop policy if exists "Users can read their own learning state" on public.user_app_state;
create policy "Users can read their own learning state"
on public.user_app_state for select to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can insert their own learning state" on public.user_app_state;
create policy "Users can insert their own learning state"
on public.user_app_state for insert to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users can update their own learning state" on public.user_app_state;
create policy "Users can update their own learning state"
on public.user_app_state for update to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own learning state" on public.user_app_state;
create policy "Users can delete their own learning state"
on public.user_app_state for delete to authenticated
using (auth.uid() = user_id);

create index if not exists user_app_state_updated_at_idx
on public.user_app_state (user_id, updated_at desc);
