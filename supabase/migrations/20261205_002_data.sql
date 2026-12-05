-- Velora — the data that used to live only in localStorage, and the indexes
-- and policies that keep it fast and private.
--
-- Written to be re-runnable: every table is created only if absent, every
-- column is added only if absent, every policy is dropped before it is
-- created, and every index has a name.
--
-- The rule this file encodes: a row belongs to the account that inserted it,
-- the default is auth.uid(), and every policy compares against
-- (select auth.uid()) so the planner can hoist the call out of the row loop
-- instead of evaluating it once per row.
--
-- Do not apply this to the hosted project from this branch. The exact command
-- for a local check is in the pull request.

-- ------------------------------------------------------------- profiles ---
-- 001_accounts.sql created this table with updated_at and a trigger; the older
-- init migration did not. `add column if not exists` makes both histories end
-- in the same shape without dropping a row.
alter table public.profiles
  add column if not exists updated_at timestamptz not null default now();

-- ----------------------------------------------------------- streak days ---
-- A streak is a set of days, not a counter. Two concurrent writes on a counter
-- lose one of them; two inserts of the same day are one row by the unique key.
create table if not exists public.streak_days (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  day date not null check (day <= current_date + 1 and day > current_date - 800),
  created_at timestamptz not null default now(),
  primary key (user_id, day)
);

alter table public.streak_days enable row level security;

drop policy if exists streak_days_select_own on public.streak_days;
create policy streak_days_select_own on public.streak_days
  for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists streak_days_insert_own on public.streak_days;
create policy streak_days_insert_own on public.streak_days
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

-- ------------------------------------------------------------ topic notes ---
create table if not exists public.topic_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  topic_id text not null check (char_length(topic_id) between 1 and 160),
  body text not null check (char_length(body) between 1 and 10000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists topic_notes_user_updated_idx
  on public.topic_notes (user_id, updated_at desc);
create index if not exists topic_notes_topic_idx
  on public.topic_notes (topic_id);

alter table public.topic_notes enable row level security;

drop policy if exists topic_notes_select_own on public.topic_notes;
create policy topic_notes_select_own on public.topic_notes
  for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists topic_notes_insert_own on public.topic_notes;
create policy topic_notes_insert_own on public.topic_notes
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists topic_notes_update_own on public.topic_notes;
create policy topic_notes_update_own on public.topic_notes
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists topic_notes_delete_own on public.topic_notes;
create policy topic_notes_delete_own on public.topic_notes
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- --------------------------------------------------------------- next up ---
create table if not exists public.next_up (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  topic_id text check (topic_id is null or char_length(topic_id) <= 160),
  done boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists next_up_user_created_idx
  on public.next_up (user_id, created_at desc);

alter table public.next_up enable row level security;

drop policy if exists next_up_select_own on public.next_up;
create policy next_up_select_own on public.next_up
  for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists next_up_insert_own on public.next_up;
create policy next_up_insert_own on public.next_up
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists next_up_update_own on public.next_up;
create policy next_up_update_own on public.next_up
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists next_up_delete_own on public.next_up;
create policy next_up_delete_own on public.next_up
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- ---------------------------------------------------------- game results ---
create table if not exists public.game_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  game_id text not null check (char_length(game_id) between 1 and 120),
  score integer not null check (score between 0 and 1000000),
  played_at timestamptz not null default now()
);

create index if not exists game_results_user_played_idx
  on public.game_results (user_id, played_at desc);

alter table public.game_results enable row level security;

drop policy if exists game_results_select_own on public.game_results;
create policy game_results_select_own on public.game_results
  for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists game_results_insert_own on public.game_results;
create policy game_results_insert_own on public.game_results
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

-- ---------------------------------------------------------------- events ---
-- Four names, no personal data. No email, name, IP or user agent. `user_id`
-- exists so a rate can be deduplicated, and it cascades with the account.
create table if not exists public.events (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (name in (
    'signup_completed',
    'first_topic_completed',
    'topic_completed',
    'mind_message_sent'
  )),
  topic_id text check (topic_id is null or char_length(topic_id) between 1 and 120),
  created_at timestamptz not null default now()
);

create index if not exists events_name_created_idx on public.events (name, created_at);
create index if not exists events_user_created_idx on public.events (user_id, created_at);

alter table public.events enable row level security;

-- Insert-only for the account itself; there is no select, update or delete
-- policy, so a browser cannot read anyone's events, including its own. Rates are
-- read with the service role, on the server.
drop policy if exists events_insert_own on public.events;
create policy events_insert_own on public.events
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

-- --------------------------------------------------------------- indexes ---
-- Progress is the hot table: one row per user, topic, kind and day. The unique
-- key already provides (user_id, topic_id, kind, day); these two answer the
-- queries the app actually makes.
create index if not exists progress_events_user_day_idx
  on public.progress_events (user_id, day desc);
create index if not exists progress_events_topic_idx
  on public.progress_events (topic_id);

-- mind_chats: one row per account per Mind, ordered by updated_at.
create index if not exists mind_chats_user_updated_idx
  on public.mind_chats (user_id, updated_at desc);
