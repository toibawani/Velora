# DPDP compliance: what is implemented, what is only written down, and what is missing

Scope: the India Digital Personal Data Protection Act 2023 and the DPDP Rules
2025, as they apply to a static React site that stores almost everything in the
visitor's own browser and uses a Supabase project for an optional account.

Notice version `2026-11-29`. Page: `/privacy`. Policy module:
`src/backend/dpdp.js`. Schema: `supabase/migrations/20261129_002_dpdp.sql`.

This document is deliberately not a compliance certificate. It separates three
things that are easy to blur: provisions the code enforces and tests cover,
provisions that exist as a runbook step a person must perform, and provisions
that are not met.

---

## 1. Obligation to implementation

| Provision | What it requires | Where it is implemented | What proves it |
|---|---|---|---|
| s.5, Rule 3 | A notice before consent, itemised: the data, the purpose, how long it is kept | `NOTICE_PURPOSES` in `src/backend/dpdp.js`, rendered by both `src/components/AccountSection.js` and `src/screens/Privacy.js` | `src/backend/dpdp.test.js`, `src/screens/Privacy.test.js` |
| s.6(1) | Consent free, specific, informed, unconditional, unambiguous, by clear affirmative action | Every box starts unticked; only the account purpose is required, and submit is refused until it is ticked | `src/components/AccountSection.test.js` |
| s.6(4) | Withdrawal as easy as giving it | `withdrawPurpose` writes a new record; `consent_events` revokes `update` and `delete` from `anon` and `authenticated`, so a withdrawal can only ever be an append | `src/backend/dpdp.test.js`, `supabase/tests/dpdp.sql` |
| s.6(6) | Erase on withdrawal unless retention is required by law | Account erasure is implemented; per-purpose erasure is **not** — see G-6 | `supabase/tests/dpdp.sql` |
| s.8(6), Rule 7 | Intimate a breach to the Board without delay, in detail within 72 hours, and to each affected person without delay | `breachReport`, `breachPrincipalNotice`, `breach_events` with a 72-hour constraint | `src/backend/dpdp.test.js`, `supabase/tests/dpdp.sql` |
| s.12 | Access, correction, erasure, grievance | Export, delete, cancel, and the grievance section; the correction route is delete-and-rewrite | `src/components/AccountSection.test.js` |
| s.13 | A grievance route that works | `REACT_APP_GRIEVANCE_EMAIL`; when unset the page says so instead of printing a fake address | `src/screens/Privacy.test.js` |

Rule 7's obligations commence in stages. Check the commencement notification in
force on the launch date before treating `BOARD_SECOND_INTIMATION_HOURS = 72` as
the only clock that applies.

---

## 2. The consent model

Two constraints shaped it.

**The email is processed before a session exists.** A magic link is requested
while the visitor is anonymous, so a consent row cannot be written by an
authenticated insert at the moment of consent. The record is therefore written
to `localStorage` first, in `src/utils/consent.js`, and uploaded on the first
signed-in render. If the upload returns no row, it is retried; if the tab is
closed before that, the local record is the only copy (G-4).

**A withdrawal must not erase the evidence.** `consent_events` is append-only:
`revoke update, delete`, one row per event, `recordedAt` monotonic, and every
purpose listed with `granted: true|false`. A later reader can see what was
refused as well as what was accepted, which is the difference between a record
and a receipt.

`validateConsentRecord` refuses a record whose `policyVersion` is not current,
so a stale row cannot be read as agreement to wording the person never saw. The
cost is that a policy change requires a re-ask; no mechanism re-prompts
automatically (G-8).

---

## 3. Erasure, exactly

1. Signed in, Settings → Account takes a typed phrase, `delete my account`, and
   calls `request_account_deletion()`. A stray click cannot start it.
2. The request is stored with `scheduled_for = now() + 14 days`. It can be
   cancelled with `cancel_account_deletion()` until that moment, which is what
   makes the grace period a grace period rather than a queue.
3. `purge_due_deletions()` deletes the account's rows and writes one
   `deletion_audit` row: reference, requested time, completed time, tables, row
   count. The row holds no email, no display name and no content; the table has
   a `CHECK` that rejects an `@` in the subject, and `auditEntryHoldsNoPII`
   enforces the same rule in JS before a row is built.
4. **The sign-in record is a separate step.** The address lives in `auth.users`,
   which a user's own privileges cannot delete. `scripts/purgeAccounts.js` does
   it with the Admin API and the service role key: dry run by default, `--apply`
   to delete, and it verifies the request row is gone rather than trusting the
   response code. That key never enters the bundle and the client never calls
   it. The queue needs no extra column, because the request row is `references
   auth.users on delete cascade`: a completed request that still exists is an
   account whose email has not been deleted yet, and a successful deletion
   removes the row.
5. Both purge functions run from `pg_cron` inside the database
   (`20261129_003_schedule_purges.sql`): due deletions hourly at :07, retention
   daily at 03:41, cancelled requests daily at 04:23. `public.purge_backlog()`
   returns the three numbers worth watching — waiting, overdue by a day, and
   awaiting the sign-in deletion.

The user-facing copy states step 4 explicitly rather than implying the database
function finished the job. `src/screens/Privacy.js` and `src/screens/Terms.js`
both say so.

---

## 4. Retention, as enforced

| Record | Retention | Enforced by |
|---|---|---|
| `consent_events` | Until the account is erased | `purge_due_deletions` cascade |
| `progress_events` | Until the purpose is withdrawn or the account is erased | cascade on erasure only — see G-6 |
| `explanations` | Until the account is erased; approved rows render without an address | cascade |
| `deletion_audit` | 24 months | `purge_expired_records` |
| `security_audit_log` | 12 months | `purge_expired_records` |
| `breach_events` | No automatic expiry | nothing — deliberate, they answer the Board |
| `deletion_requests`, pending and completed | Until erased: this row is the queue | `purge_due_deletions` schedules, then `scripts/purgeAccounts.js` |
| `deletion_requests`, cancelled | 90 days from the request | `purge_cancelled_requests`, scheduled daily |
| `localStorage` | Until the visitor clears it or the account is erased with the local wipe ticked | client |

There is **no dormant-account sweep**. The notice previously promised "24 months
after your last sign-in"; no function implemented that, so the text was changed
to describe the retention that exists. Do not reintroduce the promise without
the job (G-1).

---

## 5. Breach runbook (Rule 7)

Clock starts when the operator becomes aware, not when the breach began.

| Deadline | Action | Artefact |
|---|---|---|
| Immediately | Intimate to the Board: nature, extent, timing, location, likely impact | `breachReport()` first-intimation fields |
| Within 72 hours | Detailed intimation: causation, mitigation, prevention, how principals were notified | `breachReport()` second-intimation fields; the table rejects a completed row without a due time inside 72 hours |
| Without delay, each affected person | What happened, what it means for them, what was done, what they can do, who to contact | `breachPrincipalNotice()`; refuses to return `complete: true` with a missing item |

Steps: contain (rotate the anon key, revoke sessions, pause the project), record
the breach row, send both intimations, notify the principals whose addresses are
affected, then write the post-mortem into `docs/AUDIT-FINAL.md` style form.
There is no paging or alerting: detection is a person noticing (G-5).

---

## 6. Gaps, in priority order

### Critical

- **G-1 — Nothing scheduled the purge functions. (Fixed 29 Nov 2026.)**
  `20261129_003_schedule_purges.sql` schedules the three purge jobs with
  `pg_cron`, and `public.purge_backlog()` makes an overdue queue visible from
  inside the database. *Still open:* `pg_cron` availability differs per project,
  so the migration warns instead of failing when it is absent, and
  `supabase/tests/purge-schedule.sql` is the by-hand check that the warning did
  not apply to this project. Run it once before launch. Nothing alerts on
  `overdue_by_a_day` yet — that is part of G-5.
- **G-2 — The `auth.users` deletion was manual. (Script written 29 Nov 2026.)**
  `scripts/purgeAccounts.js` lists the completed requests that still exist — the
  definition of "email not yet deleted" — and deletes the user on `--apply`,
  then re-reads to confirm the cascade ran. It refuses the publishable key by
  name, because that mistake produces an empty run that reads as "nothing to
  do". *Still open:* nothing runs it on a schedule, because a service role key
  in CI is a worse risk than a weekly manual run; put it in the calendar with
  the other operator steps, or move it into a scheduled Edge Function that holds
  the key server-side. No test yet asserts the key cannot enter the bundle.
- **G-3 — No grievance address is configured.** Without
  `REACT_APP_GRIEVANCE_EMAIL` the s.13 route does not exist, and the page says
  so. This is honest, but it is a launch blocker, not a gap to live with.
- **G-4 — Consent can be lost between the link request and the first render.**
  The local record is written before the request, but if the upload never
  happens the server holds an email with no consent row. *Fix:* upload consent
  inside the sign-in exchange, or refuse to create a session whose consent row
  is absent.
- **G-5 — No breach detection.** No error budget, no alert, no log drain. A
  breach is noticed by a person reading something. Rule 7 clocks do not care.

### High

- **G-6 — Per-purpose withdrawal does not erase what was already uploaded.**
  Withdrawing `progress-sync` stops the client uploading; the rows already in
  `progress_events` stay. s.6(6) expects erasure unless retention is required by
  law. *Fix:* a `withdraw_purpose(text)` function that deletes the matching data
  in the same transaction as the new consent row, or a documented position on
  why the rows are retained.
- **G-7 — No age assurance.** s.9 requires verifiable parental consent for a
  child and forbids behavioural tracking or targeted advertising directed at
  children. The app has no accounts for children, no advertising and no
  profiling, which is most of the substance, but it also has no age gate and no
  statement about under-18 use. *Fix:* a stated minimum age plus a notice on the
  account form; do not build an age-verification flow that collects more data
  than it protects.
- **G-8 — A policy change cannot re-ask.** `validateConsentRecord` treats a
  stale version as invalid, but nothing prompts the person to re-consent or
  degrades the account until they do. *Fix:* a version check on the first
  signed-in render that re-opens the notice.
- **G-9 — The local inventory omits the session token.** The Privacy page lists
  the keys in `src/utils/storage.js`. The Supabase client stores its own
  session under its own key, outside that registry, so the most sensitive local
  value is not on the list. *Fix:* document it explicitly, with how to remove
  it (Sign out).
- **G-10 — Vendor list and DPAs are not documented.** Supabase (database,
  auth), GitHub Pages (hosting), GoatCounter (only when configured). A Data
  Fiduciary must know its processors. *File:* `docs/DPDP.md`, this section.
- **G-11 — Export covers database rows only.** `export_my_data()` returns the
  account's rows; notes and questions that never left the browser are not in
  the file, and the UI does not say which is which.

### Medium

- **G-12 — `security_audit_log` accepts a user's own inserts.** RLS allows
  `insert ... with check (user_id = auth.uid())`, so a user can add noise to
  their own trail. It cannot read or change anyone else's, but "audit" here
  means "app-reported", not "tamper-evident".
- **G-13 — No retention review date.** The 12- and 24-month windows are
  defensible but unreviewed. Put a date in the calendar and re-read Rule 8 when
  it comes round.
- **G-14 — The notice is bilingual in the form, English on the Privacy page.**
  The Rules expect the notice in English or any language listed in the Eighth
  Schedule; the form satisfies that, the page does not repeat it.
- **G-15 — No consent receipt for the person.** The record is uploaded but not
  shown back to them as a downloadable copy. It is small to add, next to the
  export button.

---

## 7. Verification status

Run and passing on 29 November 2026:

- `src/backend/dpdp.test.js`, `src/utils/consent.test.js`,
  `src/components/AccountSection.test.js`, `src/screens/Privacy.test.js`.
- `supabase/tests/dpdp.sql` and `supabase/tests/purge-schedule.sql` are written
  but **not run in CI**: CI has no database. Both must be run by hand against
  the project before launch.
- `scripts/purgeAccounts.js` was exercised only for its refusals: no
  configuration, and the publishable key rejected. It has **not** run against a
  real project, because that deletes an account.

Not verified, and not claimed anywhere in the UI:

- A real magic-link round trip with a consent row landing on first render.
- `purge_due_deletions` running against a schedule, because no schedule exists
  (G-1).
- The Admin API deletion of `auth.users` (G-2).

---

## 8. Launch checklist

1. Set `REACT_APP_GRIEVANCE_EMAIL` and check the rendered address.
2. Apply the migrations, then run `supabase/tests/dpdp.sql` and
   `supabase/tests/purge-schedule.sql` against the project; keep the output.
3. Confirm `pg_cron` is enabled and the three jobs appear in
   `extensions.cron.job` (the migration warns rather than fails when it is not).
4. Create a test account, request deletion, back-date `scheduled_for`, and watch
   the hourly job purge it; then run `scripts/purgeAccounts.js` without
   `--apply`, check the one row it lists, and run it with `--apply`.
5. Put the `purgeAccounts.js` run in the calendar (weekly is enough at this
   size) and point a reminder at `public.purge_backlog()`.
6. Decide G-6 and write the answer into this file, whichever way it goes.
7. File the vendor list (G-10) and put the retention review in the calendar
   (G-13).
8. Read the commencement notification for Rule 7 in force on the launch date.
