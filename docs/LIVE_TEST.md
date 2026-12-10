# Live test runbook

WARNING: This runbook touches a real Supabase project and a real model.
Never point it at the production project. Use a throwaway project and delete
it afterwards. Read section 1 before you run anything.

## 1. Warning

`npm run test:live` writes and deletes real rows and real users. It must
never run against the production Supabase project. The script refuses to run
unless `ALLOW_LIVE_TEST=yes` is set, and it refuses any `LIVE_SUPABASE_URL`
that equals the production URL or the Pages origin. Even so, double-check the
URL by hand before every run.

## 2. Create a throwaway Supabase project

1. In the Supabase dashboard, create a new project (free tier is fine).
2. Note the project URL, anon key, and service role key from Settings -> API.
3. Do not reuse a project that holds real data.

## 3. Apply the repo's SQL

Run the migration files in `supabase/migrations/` in filename order, in the
SQL editor. Then run:

```
SUPABASE_URL=<url> SUPABASE_ANON_KEY=<anon> SUPABASE_SERVICE_ROLE_KEY=<service> npm run db:all
```

This applies the schema twice and checks RLS and delete behaviour.

## 4. Environment variables (shell only, never a file)

Export these in your shell. Do not put them in `.env` or commit them.

```
export ALLOW_LIVE_TEST=yes
export LIVE_SUPABASE_URL=https://<project>.supabase.co
export LIVE_SUPABASE_ANON_KEY=<anon key>
export LIVE_SUPABASE_SERVICE_KEY=<service role key>
export LIVE_API_BASE_URL=https://<your-vercel-deployment>   # optional
```

`LIVE_API_BASE_URL` is optional. Without it, the data-export and delete-account
steps use the admin API directly and the minds-chat step is skipped.

## 5. Run the test

```
npm run test:live
```

A passing run prints:

```
creating users...
PASS  user A wrote progress_events
PASS  data-export returned 3 tables
PASS  delete-account
PASS  user A rows gone and login refused
PASS  RLS: user B cannot read or write user A rows on any table
OK  test:live finished in ...ms
```

## 6. What a failure means

- `createUser` error: the service key is wrong or the project is paused.
- `insert progress` error: the schema was not applied; re-run section 3.
- `data-export` non-200: `LIVE_API_BASE_URL` is wrong or the API is not deployed.
- `delete-account` non-200: same as above, or the service key is missing on Vercel.
- `user A rows gone` failure: cascade delete is broken; check `api/delete-account.js`.
- `login refused` failure: the user was not deleted; check the admin delete step.
- `RLS` violation: a policy is missing or too permissive; check `supabase/` RLS policies.

## 7. Clean up

The script deletes both test users at the end, even if a step fails. If it
crashed hard, delete them by hand in the dashboard under Authentication ->
Users (emails starting with `live-`).

## 8. Delete the throwaway project

In the Supabase dashboard, delete the project. This removes all data and stops
billing.

## 9. Minds evals

Set a spend limit on the API key in the provider dashboard before running.

```
export ANTHROPIC_API_KEY=<key>
npm run evals:minds -- --live --limit=3   # small run first
npm run evals:minds -- --live              # full run
```

- `--live` is required; without it only structural checks run.
- Hard cap: 200 model calls per run.
- Hard cap: 1600 tokens per call (answer 700, judge 300).
- The script prints an estimated cost at the end.
- Results are written to `evals-minds-results.json` (git-ignored).
- Exit code is non-zero if any quote-rule violation is found.

## 10. Fixture-mode harness check

To check the script itself without a real project:

```
FIXTURE_MODE=yes ALLOW_LIVE_TEST=yes npm run test:live
```

This prints `*** HARNESS CHECK ONLY — fixture backend, not a real database ***`
and is not a live result. It proves the script's logic, not the database.