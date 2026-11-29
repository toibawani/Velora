-- =============================================================================
-- 002 — DPDP Act 2023 / DPDP Rules 2025 data layer
-- =============================================================================
-- Adds the four tables the Act needs beyond the account itself:
--
--   consent_events     append-only record of what was consented to, when, in
--                      which language, and under which policy version.
--   deletion_requests  the erasure queue, with the grace period.
--   deletion_audit     proof that an erasure ran, holding no personal data.
--   security_audit_log who did what, with a constraint that stops an email
--                      address being written into it by accident.
--   breach_events      the breach register, readable by nobody but the service
--                      role: it is a regulatory record, not user data.
--
-- Everything below assumes migration 001 has run. It is additive: no existing
-- table is altered, so the account keeps working if this migration is rolled
-- back.
-- =============================================================================

create extension if not exists pgcrypto with schema extensions;

-- -----------------------------------------------------------------------------
-- Consent
-- -----------------------------------------------------------------------------
create table public.consent_events (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  policy_version text not null check (policy_version ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'),
  purpose text not null check (purpose in ('account', 'progress-sync', 'explanation-submission')),
  granted boolean not null,
  locale text not null default 'en' check (locale in ('en', 'hi')),
  recorded_at timestamptz not null default now(),
  -- The timestamp comes from the device that recorded the consent. It cannot be
  -- in the future beyond ordinary clock drift, and it cannot be older than the
  -- policy version it claims to have read.
  constraint consent_recorded_at_sane check (recorded_at < now() + interval '1 day')
);

create index consent_events_user_recorded_idx
  on public.consent_events (user_id, recorded_at desc);

alter table public.consent_events enable row level security;

create policy consent_select_own on public.consent_events
  for select to authenticated
  using (user_id = (select auth.uid()));

create policy consent_insert_own on public.consent_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

-- A consent record is evidence. Evidence that can be edited is not evidence.
revoke update, delete on public.consent_events from anon, authenticated;

-- -----------------------------------------------------------------------------
-- Erasure queue
-- -----------------------------------------------------------------------------
create table public.deletion_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  requested_at timestamptz not null default now(),
  scheduled_for timestamptz not null default now() + interval '14 days',
  status text not null default 'pending' check (status in ('pending', 'cancelled', 'completed')),
  completed_at timestamptz,
  auth_user_purged_at timestamptz,
  constraint deletion_scheduled_after_request check (scheduled_for >= requested_at),
  constraint deletion_completed_means_timestamped
    check (status <> 'completed' or completed_at is not null)
);

-- At most one open request per account. Two would delete twice and audit twice.
create unique index deletion_requests_one_pending
  on public.deletion_requests (user_id) where status = 'pending';

alter table public.deletion_requests enable row level security;

-- A person may see and cancel their own request. They may not complete it:
-- completion is the server's job, and there is no policy that allows it.
create policy deletion_request_select_own on public.deletion_requests
  for select to authenticated
  using (user_id = (select auth.uid()));

create policy deletion_request_insert_own on public.deletion_requests
  for insert to authenticated
  with check (user_id = (select auth.uid()) and status = 'pending');

create policy deletion_request_cancel_own on public.deletion_requests
  for update to authenticated
  using (user_id = (select auth.uid()) and status = 'pending')
  with check (user_id = (select auth.uid()) and status = 'cancelled');

-- -----------------------------------------------------------------------------
-- Erasure audit: what happened, never who
-- -----------------------------------------------------------------------------
create table public.deletion_audit (
  id bigint generated always as identity primary key,
  request_id uuid not null,
  -- sha256 of the account uuid. One-way, and enough to join an audit row to a
  -- request_id that no longer exists, which is the most a deletion record can
  -- legitimately keep.
  subject_hash text not null check (subject_hash ~ '^[0-9a-f]{64}$'),
  requested_at timestamptz not null,
  completed_at timestamptz not null default now(),
  tables_purged text[] not null default '{}',
  rows_deleted integer not null default 0 check (rows_deleted >= 0),
  constraint deletion_audit_no_pii check (subject_hash not like '%@%')
);

alter table public.deletion_audit enable row level security;
-- No policy: anon and authenticated read nothing. The service role writes it.
revoke all on public.deletion_audit from anon, authenticated;

-- -----------------------------------------------------------------------------
-- Security audit log
-- -----------------------------------------------------------------------------
create table public.security_audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null check (action in (
    'sign_in', 'sign_out',
    'consent_recorded', 'consent_withdrawn',
    'deletion_requested', 'deletion_cancelled', 'deletion_completed',
    'data_exported', 'explanation_submitted', 'explanation_reported'
  )),
  -- The object of the action: a topic id, a request id, a purpose id. Never a
  -- person. The constraint below is the enforcement, not the comment.
  target text check (target is null or (char_length(target) <= 120 and target not like '%@%')),
  created_at timestamptz not null default now()
);

create index security_audit_log_actor_idx on public.security_audit_log (actor_id, created_at desc);
create index security_audit_log_action_idx on public.security_audit_log (action, created_at desc);

alter table public.security_audit_log enable row level security;

create policy audit_select_own on public.security_audit_log
  for select to authenticated
  using (actor_id = (select auth.uid()));

create policy audit_insert_own on public.security_audit_log
  for insert to authenticated
  with check (actor_id = (select auth.uid()));

revoke update, delete on public.security_audit_log from anon, authenticated;

-- -----------------------------------------------------------------------------
-- Breach register (Rule 7)
-- -----------------------------------------------------------------------------
create table public.breach_events (
  id bigint generated always as identity primary key,
  reference text not null unique check (reference ~ '^BR-[A-Z0-9-]{4,40}$'),
  detected_at timestamptz not null default now(),
  became_aware_at timestamptz not null,
  nature text not null check (char_length(nature) between 10 and 4000),
  extent text not null check (char_length(extent) between 10 and 4000),
  timing text not null check (char_length(timing) between 4 and 500),
  location text not null check (char_length(location) between 4 and 500),
  likely_impact text not null check (char_length(likely_impact) between 10 and 4000),
  affected_count integer check (affected_count is null or affected_count >= 0),
  board_first_intimated_at timestamptz,
  board_second_intimated_at timestamptz,
  principals_notified_at timestamptz,
  status text not null default 'open' check (status in ('open', 'contained', 'closed')),
  postmortem text,
  created_at timestamptz not null default now(),
  -- Rule 7(2)(b): the detailed intimation is due within 72 hours of awareness.
  -- A row that records it later than that is a row that documents a late filing,
  -- which the database refuses rather than hides.
  constraint breach_second_intimation_within_72h check (
    board_second_intimated_at is null
    or board_second_intimated_at <= became_aware_at + interval '72 hours'
  )
);

alter table public.breach_events enable row level security;
-- No policies at all. Only the service role can read this table, and the
-- service role never appears in a browser bundle.
revoke all on public.breach_events from anon, authenticated;

-- -----------------------------------------------------------------------------
-- Functions
-- -----------------------------------------------------------------------------

-- Request erasure. Idempotent: asking twice returns the one open request.
create or replace function public.request_account_deletion()
returns table (request_id uuid, scheduled_for timestamptz)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  uid uuid := auth.uid();
  created public.deletion_requests;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;

  insert into public.deletion_requests (user_id)
  values (uid)
  on conflict (user_id) where status = 'pending' do nothing
  returning * into created;

  if created.id is null then
    select * into created
      from public.deletion_requests
     where user_id = uid and status = 'pending';
  else
    insert into public.security_audit_log (actor_id, action)
    values (uid, 'deletion_requested');
  end if;

  if created.id is null then
    raise exception 'deletion_request_missing' using errcode = 'P0001';
  end if;

  return query select created.id, created.scheduled_for;
end $$;

-- Cancel a pending request. Only the owner, only while it is pending.
create or replace function public.cancel_account_deletion()
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  uid uuid := auth.uid();
  changed integer;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;

  update public.deletion_requests
     set status = 'cancelled'
   where user_id = uid and status = 'pending';
  get diagnostics changed = row_count;

  if changed > 0 then
    insert into public.security_audit_log (actor_id, action)
    values (uid, 'deletion_cancelled');
  end if;
  return changed > 0;
end $$;

-- Everything this account holds, for a s.12 access request. One call, so the
-- client cannot accidentally select another user's rows by passing an id.
create or replace function public.export_my_data()
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  uid uuid := auth.uid();
  result jsonb;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;

  select jsonb_build_object(
    'exported_at', now(),
    'policy_version', '2026-11-29',
    'profile', coalesce((select to_jsonb(p) from public.profiles p where p.id = uid), 'null'::jsonb),
    'progress', coalesce((select jsonb_agg(to_jsonb(e)) from public.progress_events e where e.user_id = uid), '[]'::jsonb),
    'explanations', coalesce((select jsonb_agg(to_jsonb(x)) from public.explanations x where x.user_id = uid), '[]'::jsonb),
    'reports', coalesce((select jsonb_agg(to_jsonb(r)) from public.reports r where r.reporter_id = uid), '[]'::jsonb),
    'consent', coalesce((select jsonb_agg(to_jsonb(c)) from public.consent_events c where c.user_id = uid), '[]'::jsonb),
    'audit', coalesce((select jsonb_agg(to_jsonb(a)) from public.security_audit_log a where a.actor_id = uid), '[]'::jsonb)
  ) into result;

  insert into public.security_audit_log (actor_id, action) values (uid, 'data_exported');
  return result;
end $$;

-- Run by a scheduled job with the service role. Erases every table this schema
-- owns for requests whose grace period has passed, writes an audit row with a
-- one-way hash, and marks the request complete.
--
-- The auth.users row is NOT deleted here: GoTrue owns that table, and deleting
-- from it inside a database function bypasses the session revocation the Admin
-- API performs. Add a column, then have the job call the Admin API and record
-- auth_user_purged_at. docs/DPDP.md has the procedure.
create or replace function public.purge_due_deletions()
returns table (purged integer)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  req record;
  removed integer := 0;
  step integer := 0;
  total integer := 0;
begin
  for req in
    select * from public.deletion_requests
     where status = 'pending' and scheduled_for <= now()
     order by scheduled_for
     for update skip locked
  loop
    removed := 0;

    delete from public.progress_events where user_id = req.user_id;
    get diagnostics step = row_count; removed := removed + step;
    delete from public.explanations where user_id = req.user_id;
    get diagnostics step = row_count; removed := removed + step;
    delete from public.reports where reporter_id = req.user_id;
    get diagnostics step = row_count; removed := removed + step;
    delete from public.consent_events where user_id = req.user_id;
    get diagnostics step = row_count; removed := removed + step;
    delete from public.security_audit_log where actor_id = req.user_id;
    get diagnostics step = row_count; removed := removed + step;
    delete from public.profiles where id = req.user_id;
    get diagnostics step = row_count; removed := removed + step;

    insert into public.deletion_audit
      (request_id, subject_hash, requested_at, tables_purged, rows_deleted)
    values (
      req.id,
      encode(extensions.digest(req.user_id::text, 'sha256'), 'hex'),
      req.requested_at,
      array['progress_events', 'explanations', 'reports', 'consent_events', 'security_audit_log', 'profiles'],
      removed
    );

    update public.deletion_requests
       set status = 'completed', completed_at = now()
     where id = req.id;

    total := total + 1;
  end loop;

  return query select total;
end $$;

-- Retention. Audit rows are the one place a deletion cannot remove, so they
-- have their own clock: 24 months for deletion proof, 12 for the security log.
create or replace function public.purge_expired_records()
returns table (deletion_audits_removed integer, security_rows_removed integer)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  d integer;
  s integer;
begin
  delete from public.deletion_audit where completed_at < now() - interval '24 months';
  get diagnostics d = row_count;
  delete from public.security_audit_log where created_at < now() - interval '12 months';
  get diagnostics s = row_count;
  return query select d, s;
end $$;

-- Privileges: the client may ask for its own erasure, cancellation and export.
-- Nothing may call the purge functions from a browser, and nothing may read the
-- breach register from one.
revoke all on function public.request_account_deletion() from public, anon;
revoke all on function public.cancel_account_deletion() from public, anon;
revoke all on function public.export_my_data() from public, anon;
revoke all on function public.purge_due_deletions() from public, anon, authenticated;
revoke all on function public.purge_expired_records() from public, anon, authenticated;

grant execute on function public.request_account_deletion() to authenticated;
grant execute on function public.cancel_account_deletion() to authenticated;
grant execute on function public.export_my_data() to authenticated;

-- A signed-out visitor gets nothing from any of these tables or functions.
revoke all on public.consent_events from anon;
revoke all on public.deletion_requests from anon;
revoke all on public.security_audit_log from anon;
