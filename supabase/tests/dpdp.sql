-- =============================================================================
-- DPDP policy tests (run against a local Supabase stack)
-- =============================================================================
-- These are assertions, not a demonstration. Each block either raises and rolls
-- the transaction back, or the final select says the whole file passed.
--
-- Run:  supabase db reset && psql "$DATABASE_URL" -f supabase/tests/dpdp.sql
-- =============================================================================

begin;

insert into auth.users (id, email) values
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'c@test.dev'),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'd@test.dev');

-- -----------------------------------------------------------------------------
-- C consents and asks for erasure
-- -----------------------------------------------------------------------------
select set_config('request.jwt.claims',
  '{"sub":"cccccccc-cccc-cccc-cccc-cccccccccccc","role":"authenticated"}', true);
set local role authenticated;

insert into public.consent_events (purpose, granted, locale, policy_version)
values ('account', true, 'en', '2026-11-29'),
       ('progress-sync', false, 'en', '2026-11-29');

insert into public.progress_events (topic_id, kind) values ('black-holes', 'lesson_read');

select request_account_deletion();
select request_account_deletion();  -- idempotent: still one row

do $$
declare n int;
begin
  select count(*) into n from public.deletion_requests where status = 'pending';
  if n <> 1 then raise exception 'FAIL: duplicate pending deletion requests (%)', n; end if;
end $$;

reset role;

-- -----------------------------------------------------------------------------
-- D can see none of it, and can change none of it
-- -----------------------------------------------------------------------------
select set_config('request.jwt.claims',
  '{"sub":"dddddddd-dddd-dddd-dddd-dddddddddddd","role":"authenticated"}', true);
set local role authenticated;

do $$
declare n int; blocked boolean; changed int;
begin
  -- Reads
  select count(*) into n from public.consent_events;
  if n <> 0 then raise exception 'FAIL: D read C consent'; end if;

  select count(*) into n from public.deletion_requests;
  if n <> 0 then raise exception 'FAIL: D read C deletion request'; end if;

  select count(*) into n from public.security_audit_log;
  if n <> 0 then raise exception 'FAIL: D read C audit log'; end if;

  -- Tables with no policy at all deny outright rather than returning nothing.
  blocked := false;
  begin
    perform count(*) from public.breach_events;
  exception when insufficient_privilege then blocked := true; end;
  if not blocked then raise exception 'FAIL: authenticated can read the breach register'; end if;

  blocked := false;
  begin
    perform count(*) from public.deletion_audit;
  exception when insufficient_privilege then blocked := true; end;
  if not blocked then raise exception 'FAIL: authenticated can read the erasure audit'; end if;

  -- Mass assignment: cannot write a row that belongs to someone else.
  blocked := false;
  begin
    insert into public.consent_events (user_id, purpose, granted, policy_version)
    values ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'account', true, '2026-11-29');
  exception when others then blocked := true; end;
  if not blocked then raise exception 'FAIL: D wrote consent as C'; end if;

  blocked := false;
  begin
    insert into public.deletion_requests (user_id)
    values ('cccccccc-cccc-cccc-cccc-cccccccccccc');
  exception when others then blocked := true; end;
  if not blocked then raise exception 'FAIL: D opened a deletion request as C'; end if;

  -- Evidence cannot be rewritten: the privilege is revoked, so this errors.
  blocked := false;
  begin
    update public.consent_events set granted = false;
  exception when others then blocked := true; end;
  if not blocked then raise exception 'FAIL: consent rows can be updated'; end if;

  blocked := false;
  begin
    delete from public.consent_events;
  exception when others then blocked := true; end;
  if not blocked then raise exception 'FAIL: consent rows can be deleted'; end if;

  -- Erasure cannot be self-completed from a browser. RLS hides every row from
  -- D, so the statement succeeds and touches nothing. Assert on the count.
  update public.deletion_requests
     set status = 'completed', completed_at = now()
   where status = 'pending';
  get diagnostics changed = row_count;
  if changed <> 0 then raise exception 'FAIL: client completed a deletion'; end if;

  -- The audit log refuses an email address in `target`, even for your own row.
  blocked := false;
  begin
    insert into public.security_audit_log (actor_id, action, target)
    values (auth.uid(), 'sign_in', 'someone@example.com');
  exception when check_violation then blocked := true; end;
  if not blocked then raise exception 'FAIL: audit log accepted an email address'; end if;

  -- A clean audit row of your own is allowed, which proves the rule above is
  -- the content constraint and not a blanket refusal.
  insert into public.security_audit_log (actor_id, action, target)
  values (auth.uid(), 'sign_in', 'black-holes');
end $$;

reset role;

-- -----------------------------------------------------------------------------
-- Constraints on the breach register (as the schema owner)
-- -----------------------------------------------------------------------------
do $$
declare blocked boolean;
begin
  blocked := false;
  begin
    insert into public.breach_events
      (reference, became_aware_at, nature, extent, timing, location, likely_impact, board_second_intimated_at)
    values
      ('BR-2026-0001', now() - interval '96 hours', 'A leaked backup file was found on a public URL.',
       'Email addresses of 12 accounts were inside the file.', '2026-11-01', 'object storage',
       'Addresses could be used for phishing.', now());
  exception when check_violation then blocked := true; end;
  if not blocked then raise exception 'FAIL: late breach intimation was accepted'; end if;

  blocked := false;
  begin
    insert into public.breach_events
      (reference, became_aware_at, nature, extent, timing, location, likely_impact)
    values
      ('BR-2026-0002', now(), 'short', 'also short', 'x', 'y', 'z');
  exception when check_violation then blocked := true; end;
  if not blocked then raise exception 'FAIL: an empty breach description was accepted'; end if;

  insert into public.breach_events
    (reference, became_aware_at, nature, extent, timing, location, likely_impact,
     board_first_intimated_at, board_second_intimated_at, principals_notified_at, status)
  values
    ('BR-2026-0003', now() - interval '1 hour',
     'A misconfigured bucket allowed listing of objects for nine minutes.',
     'Two files, neither containing account data; listed to confirm the exposure.',
     '2026-11-29 10:00 UTC', 'object storage', 'No personal data was in the exposed files.',
     now(), now(), now(), 'contained');
end $$;

-- -----------------------------------------------------------------------------
-- The purge function erases the rows and writes an audit with no PII
-- -----------------------------------------------------------------------------
do $$
declare n int; hash text;
begin
  -- Move the request into the past so the purge sees it as due.
  update public.deletion_requests set scheduled_for = now() - interval '1 minute'
   where user_id = 'cccccccc-cccc-cccc-cccc-cccccccccccc';

  select count(*) into n from public.purge_due_deletions();
  if n <> 1 then raise exception 'FAIL: purge handled % requests, expected 1', n; end if;

  select count(*) into n from public.progress_events
   where user_id = 'cccccccc-cccc-cccc-cccc-cccccccccccc';
  if n <> 0 then raise exception 'FAIL: progress survived the purge'; end if;

  select count(*) into n from public.consent_events
   where user_id = 'cccccccc-cccc-cccc-cccc-cccccccccccc';
  if n <> 0 then raise exception 'FAIL: consent survived the purge'; end if;

  select count(*) into n from public.deletion_requests
   where user_id = 'cccccccc-cccc-cccc-cccc-cccccccccccc' and status = 'completed';
  if n <> 1 then raise exception 'FAIL: request was not marked complete'; end if;

  select subject_hash into hash from public.deletion_audit order by id desc limit 1;
  if hash is null then raise exception 'FAIL: no audit row written'; end if;
  if hash !~ '^[0-9a-f]{64}$' then raise exception 'FAIL: audit hash is not sha256 hex'; end if;
  if hash like '%@%' then raise exception 'FAIL: audit row holds an email address'; end if;
  if hash = 'cccccccc-cccc-cccc-cccc-cccccccccccc' then
    raise exception 'FAIL: audit row holds the raw user id';
  end if;

  -- A second run must be a no-op: the request is completed, not pending.
  select count(*) into n from public.purge_due_deletions();
  if n <> 0 then raise exception 'FAIL: purge ran twice on the same request'; end if;
end $$;

select 'ALL DPDP TESTS PASSED' as result;
rollback;
