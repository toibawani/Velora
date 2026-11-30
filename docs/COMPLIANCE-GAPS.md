# Compliance gaps

Open items between the DPDP Act 2023 / DPDP Rules 2025 and what this repository
does. Nothing here is implemented. Written for the `feature/dpdp-consent-erasure`
work, which is where the consent, erasure and audit layer lives.

## G-1 · Age gate — designed, not built

DPDP s.9 requires verifiable parental consent before processing a child's
personal data, and treats everyone under 18 as a child. The repository has no
age question anywhere: `grep -ri "age\|birth\|minor\|guardian"` matches only
`language` and `policy version` in the migrations. Today an account can be
created by anyone, and nothing records whether the holder is an adult.

### Where it sits

One question, **first step of the account flow**, before the consent notice and
before the email field in `src/components/AccountSection.js`:

```
Are you 18 or older?      ( ) Yes      ( ) No
```

It must come *before* consent, not after. The current order is notice → email →
your answer → magic link. Asking consent first and discovering the age afterwards
would mean a child's email and consent record had already been collected under
adult assumptions, and the correction would be a deletion rather than a refusal.

Nothing is asked at the local-profile step. A display name on this device is not
an account; adding an age question to the first-run screen would collect an age
signal from every visitor, including the ones who never sign in.

### What happens on each answer

**Yes** — continue to the consent notice unchanged. Record the attestation (below)
when the account is created, next to the consent record.

**No** — stop the account flow at that question:
- no email field, no magic link, no consent record, no account row;
- the app stays fully usable, because it already works signed out;
- **no explanation submissions**: `public.explanations` is the one table whose
  approved rows are readable by other users, so posting there is disclosure, not
  storage;
- **no analytics opt-in** and no progress sync;
- a short paragraph says why, links the privacy page, and says a parent or
  guardian consent flow is not available yet.

No name, email, date of birth or parent contact is collected on the "No" path.
Asking for a parent's email would collect a third party's personal data with no
basis for doing so.

### What is stored

Never the date of birth — only the derived answer. A new table, additive to
`20261129_002_dpdp.sql`:

```sql
create table public.age_attestations (
  user_id          uuid primary key references auth.users(id) on delete cascade,
  attested_at      timestamptz not null default now(),
  method           text not null check (method in ('self_declaration')),
  attested_adult   boolean not null check (attested_adult),
  policy_version   text not null check (policy_version ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$')
);
```

- RLS on, `select` and `insert` own only, no `update`/`delete` grant — an
  attestation is evidence, like a consent event.
- Deleted by `purge_due_deletions()` with the other tables, and listed in
  `export_my_data()`.
- Enforced server-side, not only in the UI: the `explanations` insert policy gains
  `and exists (select 1 from public.age_attestations a where a.user_id = auth.uid()
  and a.attested_adult)`. A client that skips the question still cannot publish.
- The local device stores nothing on the "No" path.

### What needs a lawyer

1. **Is a self-declaration enough?** s.9(1) says "verifiable parental consent".
   Whether an 18+ checkbox satisfies "verifiable", or whether the Rules require a
   designated mechanism (DigiLocker, a parent's verified identity, a card check),
   is the central question and it changes the build completely.
2. **May under-18s be refused outright?** Blocking is the most privacy-protective
   option and the cheapest to defend, but if the Act requires offering the service
   with parental consent, refusal is non-compliance rather than caution.
3. **Is the attestation itself children's data?** If someone answers "No" and we
   store nothing, that is easy. If a future parental-consent flow stores
   `attested_adult = false` plus a parent's identity, that record is a child's
   data and inherits every obligation.
4. **Does local-only use count as processing?** The app writes a display name and
   progress to `localStorage` with no server involved. Whether a child using it
   that way needs parental consent is a legal question, not an engineering one.
5. **Retention.** Attestations are currently proposed to live as long as the
   account. If they must survive account deletion as proof, they join
   `deletion_audit` with a hashed subject instead of a `user_id`.
6. **s.9(3).** No behavioural tracking or targeted advertising of children. The
   design already has no ads, no third-party trackers and an opt-in analytics
   flag, but that should be confirmed against the rule text rather than assumed.
7. **Cross-border.** The Supabase project's region decides whether a child's data
   leaves India, and whether that is permitted at all.

## The other open gaps

| # | Gap | State |
|---|---|---|
| G-1 | Age gate | Designed above. Not in code. Blocks a public launch with accounts. |
| G-2 | Row Level Security never run against a live database | `supabase/tests/dpdp.sql` and `rls.sql` exist and assert two-user isolation, but neither has been executed against a real Postgres. See the apply order in this change's report. |
| G-3 | Erasure stops short of the sign-in record | `purge_due_deletions()` deletes the data tables; `auth.users` needs the Admin API call in `scripts/purgeAccounts.js`, run by an operator. Until that runs, the email address survives. |
| G-4 | No grievance contact unless configured | `grievanceContact()` in `src/backend/dpdp.js` reads `REACT_APP_GRIEVANCE_EMAIL` and returns `null` when unset; `AccountSection` then hides the line entirely. A named contact is a s.13 requirement, so this must be set before launch. |
| G-5 | Consent written before the account exists | The notice is recorded on the device and attached after the magic link is followed. If the link is never opened, a consent record exists for an account that never did. Reconciliation is unbuilt. |
