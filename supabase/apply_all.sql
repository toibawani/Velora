-- Velora — one file to paste into the Supabase SQL editor.
--
-- Order: 20261123_001_init.sql, 001_accounts.sql, 20261205_002_data.sql, then
-- the feedback table used by the first-topic question.
--
-- Every statement is safe to run twice: tables use if not exists, indexes use
-- if not exists, each policy is dropped before it is created, and each trigger
-- is dropped before it is created. The one intentional edit to the original
-- init migration is the profiles.display_name definition, aligned with
-- 001_accounts.sql (nullable, 2 to 40 characters) so the later file does not
-- leave a stricter constraint in place.
--
-- This file has NOT been applied to the hosted project.

-- ============================================================ 001_init =====

-- Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text check (display_name is null or char_length(display_name) between 2 and 40),
  created_at timestamptz not null default now()
);

-- Progress: one row per user, topic, kind, day
create table if not exists public.progress_events (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  topic_id text not null check (char_length(topic_id) between 1 and 120),
  kind text not null check (kind in ('lesson_read','game_completed','dictionary_viewed')),
  day date not null default current_date
    check (day <= current_date + 1 and day > current_date - 800),
  created_at timestamptz not null default now(),
  unique (user_id, topic_id, kind, day)
);

-- Explain It Back submissions, moderated by you
create table if not exists public.explanations (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  topic_id text not null check (char_length(topic_id) between 1 and 120),
  body text not null check (char_length(body) between 20 and 600),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);
create index if not exists explanations_topic_status_idx on public.explanations (topic_id, status);

create table if not exists public.reports (
  id bigint generated always as identity primary key,
  explanation_id bigint not null references public.explanations(id) on delete cascade,
  reporter_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  reason text not null check (char_length(reason) between 3 and 300),
  created_at timestamptz not null default now(),
  unique (explanation_id, reporter_id)
);

-- Row Level Security: on for every table
alter table public.profiles enable row level security;
alter table public.progress_events enable row level security;
alter table public.explanations enable row level security;
alter table public.reports enable row level security;

-- Profiles: only your own row
drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own on public.profiles for select to authenticated
  using (id = (select auth.uid()));
drop policy if exists profiles_insert_own on public.profiles;
create policy profiles_insert_own on public.profiles for insert to authenticated
  with check (id = (select auth.uid()));
drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- Progress: only your own rows
drop policy if exists progress_select_own on public.progress_events;
create policy progress_select_own on public.progress_events for select to authenticated
  using (user_id = (select auth.uid()));
drop policy if exists progress_insert_own on public.progress_events;
create policy progress_insert_own on public.progress_events for insert to authenticated
  with check (user_id = (select auth.uid()));

-- Explanations: everyone reads approved; you also read your own pending ones
drop policy if exists explanations_read on public.explanations;
create policy explanations_read on public.explanations for select to anon, authenticated
  using (status = 'approved' or user_id = (select auth.uid()));
drop policy if exists explanations_insert_own_pending on public.explanations;
create policy explanations_insert_own_pending on public.explanations for insert to authenticated
  with check (user_id = (select auth.uid()) and status = 'pending');

-- No update or delete policy exists, so users can never change status.
revoke update, delete on public.explanations from anon, authenticated;

-- Reports: insert as yourself, read only your own
drop policy if exists reports_insert_own on public.reports;
create policy reports_insert_own on public.reports for insert to authenticated
  with check (reporter_id = (select auth.uid()));
drop policy if exists reports_select_own on public.reports;
create policy reports_select_own on public.reports for select to authenticated
  using (reporter_id = (select auth.uid()));

-- Rate limit in the database: 5 explanations per user per hour
create or replace function public.limit_explanations() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.explanations
      where user_id = new.user_id and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'rate_limited';
  end if;
  return new;
end $$;

drop trigger if exists explanations_rate_limit on public.explanations;
create trigger explanations_rate_limit before insert on public.explanations
  for each row execute function public.limit_explanations();

-- ========================================================== 001_accounts ====

-- Velora accounts — the two tables this pass needs.
--
-- Run this once in the Supabase SQL editor (Dashboard → SQL → New query →
-- paste → Run). It is written to be re-runnable: every object is created only
-- if it is absent, every policy is dropped before it is created.
--
-- Rules encoded here rather than in the client:
--   * row level security is on for both tables, and there is no policy that
--     lets any row be read by someone it does not belong to;
--   * a policy compares the row's owner with auth.uid(), a value only the
--     verified JWT can produce — never with anything the browser sends;
--   * user_id defaults to auth.uid(), so an insert cannot choose an owner;
--   * profiles are created by a trigger on auth.users, not by the client, so a
--     half-signed-up user cannot exist without one.
--
-- The service role key is never used from SQL written here.

-- ------------------------------------------------------------------ profiles --
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text check (display_name is null or char_length(display_name) between 2 and 40),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists profiles_select_own on public.profiles;
drop policy if exists profiles_insert_own on public.profiles;
drop policy if exists profiles_update_own on public.profiles;
drop policy if exists profiles_delete_own on public.profiles;

create policy profiles_select_own on public.profiles
  for select to authenticated
  using ((select auth.uid()) = id);

create policy profiles_insert_own on public.profiles
  for insert to authenticated
  with check ((select auth.uid()) = id);

create policy profiles_update_own on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy profiles_delete_own on public.profiles
  for delete to authenticated
  using ((select auth.uid()) = id);

-- ------------------------------------------------------- profile on signup ---
-- SECURITY DEFINER is required: the function writes to public.profiles while
-- running as the person inserting into auth.users, who has no rights there yet.
-- search_path is pinned to '' and every object is schema-qualified, so a table
-- planted in a writable schema cannot be picked up instead of the real one.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  meta_name text;
  email_name text;
begin
  -- Both candidates are length-checked before they are used. A one-character
  -- local part such as a@example.com, or a one-character display name, would
  -- otherwise violate profiles_display_name_check and make signup fail with a
  -- database error instead of creating a profile with no name yet.
  meta_name := left(trim(coalesce(new.raw_user_meta_data ->> 'display_name', '')), 40);
  email_name := split_part(coalesce(new.email, ''), '@', 1);
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      case when char_length(meta_name) between 2 and 40 then meta_name end,
      case when char_length(email_name) between 2 and 40 then email_name end
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- --------------------------------------------------------------- updated_at ---
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at
  before update on public.profiles
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------- mind_chats --
-- One row per account per Mind. messages is the conversation as an array of
-- { role, content, ts, grounded?, sources?, error? }; the client keeps it under
-- 200 messages, and the check below refuses anything absurd before it lands.
create table if not exists public.mind_chats (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  mind_slug text not null check (char_length(mind_slug) between 1 and 80),
  messages jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  unique (user_id, mind_slug)
);

create index if not exists mind_chats_user_updated_idx
  on public.mind_chats (user_id, updated_at desc);

alter table public.mind_chats enable row level security;

drop policy if exists mind_chats_select_own on public.mind_chats;
drop policy if exists mind_chats_insert_own on public.mind_chats;
drop policy if exists mind_chats_update_own on public.mind_chats;
drop policy if exists mind_chats_delete_own on public.mind_chats;

create policy mind_chats_select_own on public.mind_chats
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy mind_chats_insert_own on public.mind_chats
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy mind_chats_update_own on public.mind_chats
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy mind_chats_delete_own on public.mind_chats
  for delete to authenticated
  using ((select auth.uid()) = user_id);

drop trigger if exists mind_chats_touch_updated_at on public.mind_chats;
create trigger mind_chats_touch_updated_at
  before update on public.mind_chats
  for each row execute function public.touch_updated_at();

-- -------------------------------------------------------------------- check ---
-- There is no policy for the anon role on either table, which is what makes the
-- publishable key safe in the browser: without a policy, there is no access.


-- ============================================================ 002_data =====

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

-- ---------------------------------------------------------------- feedback ---
-- One optional answer after a reader's first finished topic. There was no
-- feedback table in the repository, so this adds one; it is insert-only, like
-- events, and carries no personal data beyond the account id.
create table if not exists public.feedback (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);

create index if not exists feedback_created_idx on public.feedback (created_at);

alter table public.feedback enable row level security;

drop policy if exists feedback_insert_own on public.feedback;
create policy feedback_insert_own on public.feedback
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

-- ------------------------------------------------------------ minds quota ---
-- One row per account per UTC day, counting Minds messages. Written only by
-- consume_minds_message(), which reads the caller from auth.uid(); no client has
-- an insert, update or delete policy. The limit lives in minds_daily_limit() and
-- nowhere else. See migrations/20261207_004_minds_quota.sql.
create table if not exists public.minds_quota (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null default ((now() at time zone 'utc')::date),
  used integer not null default 0 check (used >= 0),
  primary key (user_id, day)
);

alter table public.minds_quota enable row level security;

drop policy if exists minds_quota_select_own on public.minds_quota;
create policy minds_quota_select_own on public.minds_quota
  for select to authenticated
  using ((select auth.uid()) = user_id);

revoke insert, update, delete on public.minds_quota from anon, authenticated;

create or replace function public.minds_daily_limit()
returns integer
language sql
immutable
as $$ select 40::integer $$;

create or replace function public.consume_minds_message()
returns table (consumed boolean, used integer, daily_limit integer, reset_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
declare
  caller uuid := auth.uid();
  limit_today integer := public.minds_daily_limit();
  today date := (now() at time zone 'utc')::date;
  counted integer;
begin
  if caller is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;

  insert into public.minds_quota as q (user_id, day, used)
  values (caller, today, 1)
  on conflict (user_id, day) do update
    set used = q.used + 1
    where q.used < limit_today
  returning q.used into counted;

  if counted is null then
    select q.used into counted
      from public.minds_quota q
     where q.user_id = caller and q.day = today;
    return query
      select false, coalesce(counted, limit_today), limit_today,
             ((today + 1)::timestamp at time zone 'utc');
  else
    return query
      select true, counted, limit_today,
             ((today + 1)::timestamp at time zone 'utc');
  end if;
end;
$$;

create or replace function public.minds_quota_state()
returns table (used integer, daily_limit integer, reset_at timestamptz)
language sql
security definer
set search_path = ''
as $$
  select coalesce(q.used, 0),
         public.minds_daily_limit(),
         (((now() at time zone 'utc')::date + 1)::timestamp at time zone 'utc')
    from (select auth.uid() as uid) caller
    left join public.minds_quota q
      on q.user_id = caller.uid
     and q.day = (now() at time zone 'utc')::date
$$;

revoke all on function public.consume_minds_message() from public, anon;
revoke all on function public.minds_quota_state() from public, anon;
revoke all on function public.minds_daily_limit() from public, anon;
grant execute on function public.consume_minds_message() to authenticated;
grant execute on function public.minds_quota_state() to authenticated;
grant execute on function public.minds_daily_limit() to authenticated;
-- Global per-day Minds quota. Counts every message across all accounts so a
-- runaway client or a leaked key cannot spend an unbounded amount in one day.
-- Written only by public.consume_minds_message().

create table if not exists public.minds_global_quota (
  day date primary key,
  used integer not null default 0 check (used >= 0)
);

alter table public.minds_global_quota enable row level security;

-- No client policy: anon/authenticated have no access at all.
revoke all on public.minds_global_quota from anon, authenticated;

create or replace function public.minds_global_daily_limit()
returns integer
language sql
immutable
as $$ select 1000::integer $$;

/* Consume one message for the caller, checking both the per-user and the
 * global daily cap. A single statement keeps parallel requests from
 * overshooting either cap. */
create or replace function public.consume_minds_message(
  p_user_id uuid default null,
  p_user_cap integer default 40,
  p_global_cap integer default 1000
)
returns table (consumed boolean, used integer, daily_limit integer, reset_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
declare
  caller uuid := auth.uid();
  user_cap integer := coalesce(p_user_cap, 40);
  global_cap integer := coalesce(p_global_cap, 1000);
  today date := (now() at time zone 'utc')::date;
  user_counted integer;
  global_counted integer;
begin
  -- Service-role callers have no JWT; they name the account explicitly. A
  -- caller with a JWT always acts as itself, so no client can spend on behalf
  -- of another account.
  if caller is null then
    caller := p_user_id;
  end if;
  if caller is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;

  -- Global increment first; if it fails the user counter is not touched.
  insert into public.minds_global_quota as g (day, used)
  values (today, 1)
  on conflict (day) do update
    set used = g.used + 1
    where g.used < global_cap
  returning g.used into global_counted;

  if global_counted is null then
    -- global cap reached
    select q.used into user_counted
      from public.minds_quota q
     where q.user_id = caller and q.day = today;
    return query
      select false, coalesce(user_counted, 0), user_cap,
             ((today + 1)::timestamp at time zone 'utc');
  end if;

  insert into public.minds_quota as q (user_id, day, used)
  values (caller, today, 1)
  on conflict (user_id, day) do update
    set used = q.used + 1
    where q.used < user_cap
  returning q.used into user_counted;

  if user_counted is null then
    -- user cap reached: roll back the global increment
    update public.minds_global_quota as g set used = g.used - 1 where g.day = today and g.used > 0;
    select q.used into user_counted
      from public.minds_quota q
     where q.user_id = caller and q.day = today;
    return query
      select false, coalesce(user_counted, user_cap), user_cap,
             ((today + 1)::timestamp at time zone 'utc');
  end if;

  return query
    select true, user_counted, user_cap,
           ((today + 1)::timestamp at time zone 'utc');
end;
$$;

-- The zero-argument overload from the first quota migration is replaced by this
-- one. Leaving both in place made consume_minds_message() ambiguous because
-- every argument here has a default.
drop function if exists public.consume_minds_message();
revoke all on function public.consume_minds_message(uuid, integer, integer) from public, anon, authenticated;
grant execute on function public.consume_minds_message(uuid, integer, integer) to service_role;
grant execute on function public.consume_minds_message(uuid, integer, integer) to authenticated;-- Velora — table privileges for the API roles.
--
-- The tables and their row level security policies existed, but no GRANT was
-- ever issued to `authenticated`. Every signed-in read and write answered
-- "permission denied for table ..." (42501), which surfaced in the app as
-- "Not saved to your account yet". RLS still decides which rows each account
-- sees; these grants only let the role reach the table at all.
--
-- Safe to run twice: GRANT is idempotent.

grant usage on schema public to anon, authenticated, service_role;

-- Shared content: readable without an account.
grant select on public.explanations to anon, authenticated;

-- Account-owned tables: RLS on each table restricts every row to its owner.
grant select, insert, update, delete on public.profiles to authenticated;
grant select, insert, update, delete on public.progress_events to authenticated;
grant select, insert, update, delete on public.topic_notes to authenticated;
grant select, insert, update, delete on public.next_up to authenticated;
grant select, insert, update, delete on public.game_results to authenticated;
grant select, insert, update, delete on public.mind_chats to authenticated;
grant select, insert, update, delete on public.streak_days to authenticated;

-- Append-only tables: insert is all a browser needs.
grant insert on public.events to authenticated;
grant insert on public.feedback to anon, authenticated;
grant insert on public.reports to anon, authenticated;

-- Identity columns draw from their sequences.
grant usage, select on all sequences in schema public to authenticated;
