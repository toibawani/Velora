-- Velora accounts: the tables a signed-in learner owns.
--
-- Run this once against a fresh Supabase project (see docs/AUTH.md). It is
-- written to be re-runnable: every table is `if not exists`, every policy is
-- dropped before it is created, and the one column rename is guarded.
--
-- Rules encoded here, not in the client:
--   * every table has row level security on;
--   * every policy compares user_id with auth.uid(), never a value the browser
--     sends;
--   * user_id defaults to auth.uid(), so an insert cannot choose an owner;
--   * text lengths are checked in the database as well as in Zod.
--
-- The previous draft (20261123_001_init.sql) called the profiles key `id` and
-- gave explanations a public read policy. The rename and the policy change are
-- handled below so both drafts can be applied in either order.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- profiles ---

create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 2 and 40),
  created_at timestamptz not null default now()
);

-- The earlier draft used profiles.id. Rename it rather than leaving two keys.
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles' and column_name = 'id'
  ) and not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles' and column_name = 'user_id'
  ) then
    alter table public.profiles rename column id to user_id;
  end if;
end $$;

alter table public.profiles enable row level security;
drop policy if exists profiles_select_own on public.profiles;
drop policy if exists profiles_insert_own on public.profiles;
drop policy if exists profiles_update_own on public.profiles;
drop policy if exists profiles_delete_own on public.profiles;
create policy profiles_select_own on public.profiles for select to authenticated
  using ((select auth.uid()) = user_id);
create policy profiles_insert_own on public.profiles for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy profiles_update_own on public.profiles for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy profiles_delete_own on public.profiles for delete to authenticated
  using ((select auth.uid()) = user_id);

-- ----------------------------------------------------------- topic_progress ---

create table if not exists public.topic_progress (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  topic_id text not null check (char_length(topic_id) between 1 and 200),
  seconds_spent integer not null default 0 check (seconds_spent between 0 and 31536000),
  last_opened_at timestamptz not null default now(),
  completed boolean not null default false,
  unique (user_id, topic_id)
);

alter table public.topic_progress enable row level security;
drop policy if exists topic_progress_select_own on public.topic_progress;
drop policy if exists topic_progress_insert_own on public.topic_progress;
drop policy if exists topic_progress_update_own on public.topic_progress;
drop policy if exists topic_progress_delete_own on public.topic_progress;
create policy topic_progress_select_own on public.topic_progress for select to authenticated
  using ((select auth.uid()) = user_id);
create policy topic_progress_insert_own on public.topic_progress for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy topic_progress_update_own on public.topic_progress for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy topic_progress_delete_own on public.topic_progress for delete to authenticated
  using ((select auth.uid()) = user_id);

-- ----------------------------------------------------------- study_sessions ---

create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  topic_id text not null check (char_length(topic_id) between 1 and 200),
  started_at timestamptz not null default now(),
  seconds integer not null check (seconds between 0 and 86400)
);

create index if not exists study_sessions_user_started_idx
  on public.study_sessions (user_id, started_at desc);

alter table public.study_sessions enable row level security;
drop policy if exists study_sessions_select_own on public.study_sessions;
drop policy if exists study_sessions_insert_own on public.study_sessions;
drop policy if exists study_sessions_update_own on public.study_sessions;
drop policy if exists study_sessions_delete_own on public.study_sessions;
create policy study_sessions_select_own on public.study_sessions for select to authenticated
  using ((select auth.uid()) = user_id);
create policy study_sessions_insert_own on public.study_sessions for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy study_sessions_update_own on public.study_sessions for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy study_sessions_delete_own on public.study_sessions for delete to authenticated
  using ((select auth.uid()) = user_id);

-- ------------------------------------------------------------------- notes ---

create table if not exists public.notes (
  -- Text, because the id is minted on the device before the row reaches the
  -- server: the same note then upserts instead of duplicating on every flush.
  id text primary key check (char_length(id) between 1 and 200),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  topic_id text not null check (char_length(topic_id) between 1 and 200),
  body text not null check (char_length(body) between 1 and 10000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists notes_user_created_idx on public.notes (user_id, created_at desc);

alter table public.notes enable row level security;
drop policy if exists notes_select_own on public.notes;
drop policy if exists notes_insert_own on public.notes;
drop policy if exists notes_update_own on public.notes;
drop policy if exists notes_delete_own on public.notes;
create policy notes_select_own on public.notes for select to authenticated
  using ((select auth.uid()) = user_id);
create policy notes_insert_own on public.notes for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy notes_update_own on public.notes for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy notes_delete_own on public.notes for delete to authenticated
  using ((select auth.uid()) = user_id);

-- --------------------------------------------------------------- questions ---

create table if not exists public.questions (
  id text primary key check (char_length(id) between 1 and 200),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  topic_id text check (topic_id is null or char_length(topic_id) between 1 and 200),
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index if not exists questions_user_created_idx on public.questions (user_id, created_at desc);

alter table public.questions enable row level security;
drop policy if exists questions_select_own on public.questions;
drop policy if exists questions_insert_own on public.questions;
drop policy if exists questions_update_own on public.questions;
drop policy if exists questions_delete_own on public.questions;
create policy questions_select_own on public.questions for select to authenticated
  using ((select auth.uid()) = user_id);
create policy questions_insert_own on public.questions for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy questions_update_own on public.questions for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy questions_delete_own on public.questions for delete to authenticated
  using ((select auth.uid()) = user_id);

-- ----------------------------------------------------------------- next_up ---

create table if not exists public.next_up (
  id text primary key check (char_length(id) between 1 and 200),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  topic_id text check (topic_id is null or char_length(topic_id) between 1 and 200),
  done boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists next_up_user_created_idx on public.next_up (user_id, created_at desc);

alter table public.next_up enable row level security;
drop policy if exists next_up_select_own on public.next_up;
drop policy if exists next_up_insert_own on public.next_up;
drop policy if exists next_up_update_own on public.next_up;
drop policy if exists next_up_delete_own on public.next_up;
create policy next_up_select_own on public.next_up for select to authenticated
  using ((select auth.uid()) = user_id);
create policy next_up_insert_own on public.next_up for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy next_up_update_own on public.next_up for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy next_up_delete_own on public.next_up for delete to authenticated
  using ((select auth.uid()) = user_id);

-- ----------------------------------------------------------- game_results ---

create table if not exists public.game_results (
  id text primary key check (char_length(id) between 1 and 200),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  game_id text not null check (char_length(game_id) between 1 and 120),
  score integer not null check (score between 0 and 1000000),
  played_at timestamptz not null default now()
);

create index if not exists game_results_user_played_idx
  on public.game_results (user_id, played_at desc);

alter table public.game_results enable row level security;
drop policy if exists game_results_select_own on public.game_results;
drop policy if exists game_results_insert_own on public.game_results;
drop policy if exists game_results_update_own on public.game_results;
drop policy if exists game_results_delete_own on public.game_results;
create policy game_results_select_own on public.game_results for select to authenticated
  using ((select auth.uid()) = user_id);
create policy game_results_insert_own on public.game_results for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy game_results_update_own on public.game_results for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy game_results_delete_own on public.game_results for delete to authenticated
  using ((select auth.uid()) = user_id);

-- ------------------------------------------------- community / submissions ---
--
-- Explain It Back submissions stay available to their author and to nobody
-- else until moderation exists. The earlier draft let anyone read approved
-- rows; with no moderator in the product, "approved" could never be set, and a
-- public read policy on an unmoderated table is a hole rather than a feature.

do $$
begin
  if to_regclass('public.explanations') is not null then
    execute 'drop policy if exists explanations_read on public.explanations';
    execute 'drop policy if exists explanations_select_own on public.explanations';
    execute $p$create policy explanations_select_own on public.explanations
      for select to authenticated using ((select auth.uid()) = user_id)$p$;
    execute 'drop policy if exists explanations_insert_own_pending on public.explanations';
    execute $p$create policy explanations_insert_own_pending on public.explanations
      for insert to authenticated
      with check ((select auth.uid()) = user_id and status = ''pending'')$p$;
  end if;

  if to_regclass('public.reports') is not null then
    execute 'drop policy if exists reports_select_own on public.reports';
    execute $p$create policy reports_select_own on public.reports
      for select to authenticated using ((select auth.uid()) = reporter_id)$p$;
  end if;
end $$;
