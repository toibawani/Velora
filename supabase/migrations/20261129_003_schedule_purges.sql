-- -----------------------------------------------------------------------------
-- Scheduling the two retention jobs
-- -----------------------------------------------------------------------------
-- Before this migration the 14-day erasure promise was true of the code and
-- false of the deployment: purge_due_deletions() and purge_expired_records()
-- existed, were tested, and nothing ever called them. A promise that depends on
-- a person remembering is not a retention policy.
--
-- pg_cron runs inside Postgres, so the jobs survive a redeploy of the static
-- site, need no server and no key. If the extension is not available on the
-- project the migration raises a warning and leaves the functions callable by
-- hand; step 3 of the launch checklist in docs/DPDP.md then covers it.
-- -----------------------------------------------------------------------------

do $$
begin
  if not exists (select 1 from pg_available_extensions where name = 'pg_cron') then
    raise warning
      'pg_cron is not available: schedule public.purge_due_deletions() hourly and public.purge_expired_records() daily from the dashboard (docs/DPDP.md, G-1)';
    return;
  end if;

  create extension if not exists pg_cron with schema extensions;

  -- Hourly, not nightly: the grace period is 14 days, so an account becomes due
  -- at an arbitrary hour, and "within an hour of becoming due" is a smaller
  -- claim to defend than "by some point tomorrow".
  perform extensions.cron.unschedule(jobid)
     from extensions.cron.job
    where jobname = 'velora-purge-due-deletions';

  perform extensions.cron.schedule(
    'velora-purge-due-deletions',
    '7 * * * *',
    'select public.purge_due_deletions()'
  );

  -- Retention windows are counted in months, so daily is enough, and 03:41 is
  -- far enough from midnight to not collide with other maintenance.
  perform extensions.cron.unschedule(jobid)
     from extensions.cron.job
    where jobname = 'velora-purge-expired-records';

  perform extensions.cron.schedule(
    'velora-purge-expired-records',
    '41 3 * * *',
    'select public.purge_expired_records()'
  );

  perform extensions.cron.unschedule(jobid)
     from extensions.cron.job
    where jobname = 'velora-purge-cancelled-requests';

  perform extensions.cron.schedule(
    'velora-purge-cancelled-requests',
    '23 4 * * *',
    'select public.purge_cancelled_requests()'
  );
end $$;

-- -----------------------------------------------------------------------------
-- The auth-record queue is the request row itself
-- -----------------------------------------------------------------------------
-- purge_due_deletions() deletes the data tables but cannot delete auth.users:
-- GoTrue owns it, and a raw delete bypasses the session revocation the Admin API
-- performs. The intended marker was auth_user_purged_at, which cannot work:
-- deletion_requests.user_id is `references auth.users on delete cascade`, so the
-- moment the Admin API removes the user the row holding the timestamp is gone.
--
-- So the observable is the absence of the row. A completed request that still
-- exists is an account whose email address has not been deleted yet, and the
-- operator queue is a plain select. That is smaller than a column and cannot
-- drift from reality.
alter table public.deletion_requests drop column if exists auth_user_purged_at;

create index deletion_requests_auth_purge_queue
  on public.deletion_requests (completed_at)
  where status = 'completed';

-- -----------------------------------------------------------------------------
-- Cancelled requests
-- -----------------------------------------------------------------------------
-- A cancelled request is not erased data and it is not nothing: the row holds
-- user_id, so it links a live account to a decision it made. That is worth
-- keeping long enough to answer "did I ask to delete this and change my mind",
-- and no longer. Ninety days, then gone; the security log already records the
-- cancellation itself for twelve months.
create or replace function public.purge_cancelled_requests()
returns integer
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  removed integer := 0;
begin
  delete from public.deletion_requests
   where status = 'cancelled'
     and requested_at < now() - interval '90 days';
  get diagnostics removed = row_count;
  return removed;
end $$;

revoke all on function public.purge_cancelled_requests() from public, anon, authenticated;

-- -----------------------------------------------------------------------------
-- Backlog, for the operator and for monitoring
-- -----------------------------------------------------------------------------
-- Three numbers worth a dashboard: how many deletions are waiting for the
-- scheduler, how many passed their date without being purged (a stuck cron, and
-- the only way to notice one from inside the database), and how many are waiting
-- for the Admin API step.
create or replace function public.purge_backlog()
returns table (
  due_now integer,
  overdue_by_a_day integer,
  awaiting_auth_deletion integer,
  oldest_overdue_at timestamptz
)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  return query
  select
    (select count(*)::integer from public.deletion_requests
      where status = 'pending' and scheduled_for <= now()),
    (select count(*)::integer from public.deletion_requests
      where status = 'pending' and scheduled_for <= now() - interval '1 day'),
    (select count(*)::integer from public.deletion_requests
      where status = 'completed'),
    (select min(scheduled_for) from public.deletion_requests
      where status = 'pending' and scheduled_for <= now() - interval '1 day');
end $$;

revoke all on function public.purge_backlog() from public, anon, authenticated;
