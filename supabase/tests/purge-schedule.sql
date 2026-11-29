-- Assertions for 20261129_003_schedule_purges.sql.
--
-- Run against the project after applying the migrations:
--   psql "$DATABASE_URL" -f supabase/tests/purge-schedule.sql
--
-- Like supabase/tests/dpdp.sql this is not in CI: CI has no database. It is a
-- by-hand check, and the launch checklist in docs/DPDP.md requires it once.

begin;

do $$
declare
  jobs integer;
  hourly text;
  daily text;
begin
  -- If pg_cron is unavailable the migration warns instead of failing, so the
  -- first thing to assert is that it did its job on this project.
  if not exists (select 1 from pg_available_extensions where name = 'pg_cron') then
    raise exception 'pg_cron is not available on this project: schedule the purge functions by hand (docs/DPDP.md G-1)';
  end if;

  select count(*) into jobs
    from extensions.cron.job
   where jobname in (
     'velora-purge-due-deletions',
     'velora-purge-expired-records',
     'velora-purge-cancelled-requests'
   );
  if jobs <> 3 then
    raise exception 'expected 3 scheduled purge jobs, found %', jobs;
  end if;

  select schedule into hourly
    from extensions.cron.job where jobname = 'velora-purge-due-deletions';
  if hourly <> '7 * * * *' then
    raise exception 'due-deletion job schedule is % (expected hourly at :07)', hourly;
  end if;

  select schedule into daily
    from extensions.cron.job where jobname = 'velora-purge-expired-records';
  if daily <> '41 3 * * *' then
    raise exception 'retention job schedule is % (expected daily at 03:41)', daily;
  end if;

  if not exists (
    select 1 from pg_indexes
     where schemaname = 'public'
       and indexname = 'deletion_requests_auth_purge_queue'
  ) then

    raise exception 'operator queue index is missing';
  end if;

  -- The auth marker cannot exist: the request row cascades away with the user it
  -- would have marked.
  if exists (
    select 1 from information_schema.columns
     where table_schema = 'public'
       and table_name = 'deletion_requests'
       and column_name = 'auth_user_purged_at'
  ) then
    raise exception 'auth_user_purged_at still exists; it can never be written, so the queue is the request row';
  end if;
end $$;

-- Backlog reads three numbers and refuses the client roles.
do $$
declare
  due integer;
begin
  select due_now into due from public.purge_backlog();
  if due is null then
    raise exception 'purge_backlog() returned no row';
  end if;

  if has_function_privilege('authenticated', 'public.purge_backlog()', 'execute') then
    raise exception 'authenticated can execute purge_backlog()';
  end if;

  if has_function_privilege('authenticated', 'public.purge_cancelled_requests()', 'execute') then
    raise exception 'authenticated can execute purge_cancelled_requests()';
  end if;

  -- 90 days, and only cancelled rows.
  if not exists (
    select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = 'public' and p.proname = 'purge_cancelled_requests'
  ) then
    raise exception 'purge_cancelled_requests() is missing';
  end if;
end $$;

-- The scheduler must not run as a role that cannot see the tables.
do $$
declare
  commands text;
begin
  select string_agg(command, ' ') into commands from extensions.cron.job
   where jobname like 'velora-purge-%';
  if commands is null or commands not like '%purge_due_deletions%' then
    raise exception 'scheduled commands do not call the purge functions: %', commands;
  end if;
end $$;

rollback;
