# Database tests

Four scripts that run `supabase/apply_all.sql` in a real Postgres, without a
Supabase project and without a network.

| command | what it proves |
| --- | --- |
| `npm run db:test` | three runs of `apply_all.sql`: one on an empty database, one on the result, one after a profile exists. Later runs must raise nothing, change no schema and change no row. |
| `npm run db:verify` | `verify.sql`, plus assertions: 11 tables present, RLS on for all of them, at least one policy each. Prints the raw query output. |
| `npm run db:rls` | the user A / user B / anon matrix: 93 checks across 11 tables. |
| `npm run db:audit` | every DROP / ALTER / REVOKE / CREATE OR REPLACE in the bundle, classified. Fails if a destructive statement appears. |

Run them all with `npm run db:all`.

## What is real

- Postgres 17 itself (PGlite is Postgres compiled to WebAssembly), including
  row level security, policies, constraints, triggers, foreign keys, identity
  columns and `SECURITY DEFINER` functions.
- `supabase/apply_all.sql` read from disk, not a copy.
- The policies as written: the matrix sets the JWT subject claim and switches
  role, so a policy that compares `auth.uid()` with a column is evaluated for
  real.

## What is stubbed, and why

| stubbed | what the real project has | what this means for the result |
| --- | --- | --- |
| `anon` and `authenticated` roles | created by Supabase bootstrap | created here with `nologin noinherit`, the same shape Supabase uses |
| `auth.users` | Supabase's auth schema, with encrypted passwords, identities, sessions | only `id`, `email` and `raw_user_meta_data` exist, because those are the columns the schema reads. Passwords, email confirmation and OAuth are not tested here. |
| `auth.uid()` | reads the verified JWT | reads the same `request.jwt.claim.sub` setting, which the matrix sets by hand. **Token verification is not tested.** |
| default privileges | Supabase grants `anon` and `authenticated` all privileges on new public tables | reproduced with `alter default privileges`, because otherwise every query would fail on GRANT before RLS was consulted |
| the SQL editor | Supabase runs the paste as one session | `apply_all.sql` is executed as one batch here, which is stricter than running statements one at a time |

## What this does not prove

- That a *forged* JWT is rejected. That is Supabase's job, and the app never
  mints one.
- Behaviour of the hosted project's extensions, connection pooler, or the
  PostgREST layer that turns `.eq('user_id', …)` into SQL. The policies here are
  the ones PostgREST will apply, but the HTTP path is not exercised.
- Anything about email delivery, password reset links or OAuth, none of which
  live in SQL.
