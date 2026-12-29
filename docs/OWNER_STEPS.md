# Owner steps

Four jobs only you can do. Each one is timed as it takes, on a real project.
Nothing here has been applied to the hosted project from this branch.

> **Stage 1 staging first:** the click-by-click steps for a private staging
> Supabase project, its SQL, Auth URLs, email and the private Vercel preview are
> in `docs/STAGING.md`. Use that file for Stage 1. The sections below are the
> older production and local `.env` steps.

---

## 0. Current launch path: Vercel for the app and the API, at the root

Decision: one host, Vercel, serves the static app and `/api/*`. The app is served
at the root (`https://<your-project>.vercel.app`), not under `/Velora`. The
`/Velora` path stays only on GitHub Pages, which this path replaces.
`package.json` now has `homepage: "/"`, and `vercel.json` has the build command,
the output directory, the SPA rewrite (all non-`/api` paths go to `index.html`)
and the security headers.

Do these in order. Nothing below has been run against your accounts.

### 0.1 Create the Vercel project (about 3 minutes)

1. Open https://vercel.com/new and sign in with GitHub.
2. Find `toibawani/Velora` and click **Import**.
3. Framework preset: **Create React App**. Root directory: `./`.
   Build command `npm run build` and output directory `build` come from
   `vercel.json`; leave them.
4. Before the first deploy, open **Settings → Environment Variables** and add
   these for **Production** (and Preview if you want previews):
   - `REACT_APP_SUPABASE_URL` — the Supabase project URL (public).
   - `REACT_APP_SUPABASE_ANON_KEY` — the Supabase anon key (public).
   - `REACT_APP_APP_ORIGIN` — `https://<your-project>.vercel.app` (no trailing
     slash), so confirmation links point at the deployed site.
   - `SUPABASE_URL` — same project URL (server only).
   - `SUPABASE_ANON_KEY` — same anon key (server only).
   - `SUPABASE_SERVICE_ROLE_KEY` — service role key (server only; account
     deletion and the Minds quota).
   - `ANTHROPIC_API_KEY` — the Minds model key (server only).
   - `MINDS_ALLOWED_ORIGIN` — `https://<your-project>.vercel.app` (no path, no
     trailing slash). Same-origin calls do not need it; set it for a custom
     domain.
   Never add a server key with the `REACT_APP_` prefix.
5. Click **Deploy**. The API functions in `api/` are deployed by the same
   project, so the app calls its own `/api/*` and no API base URL is needed.
   `REACT_APP_API_BASE_URL` stays unset.
6. Note the deployed URL. Run from the repo:

   ```
   SMOKE_ALLOWED_ORIGIN=https://<your-project>.vercel.app npm run smoke -- https://<your-project>.vercel.app
   ```

   Every check should print PASS. The health check must say `ok: true` and must
   not leak config.

### 0.2 Apply the schema to Supabase (about 5 minutes)

The steps in section 1 below are unchanged. Apply `supabase/apply_all.sql`
inside `begin; ... commit;`, then run `supabase/verify.sql` and `npm run doctor`.
The bundle now drops the old zero-argument `consume_minds_message()` overload
before creating the three-argument one, so the two cannot be ambiguous. It
contains no `DROP TABLE`, `DELETE` or `TRUNCATE`.

### 0.3 Supabase Auth settings (about 4 minutes)

In the Supabase dashboard for the project, open **Authentication**:

1. **URL Configuration**:
   - Site URL: `https://<your-project>.vercel.app`
   - Redirect URLs: add
     `https://<your-project>.vercel.app/auth/callback`,
     `https://<your-project>.vercel.app/reset-password`,
     `http://localhost:3000/auth/callback` and
     `http://localhost:3000/reset-password`.
2. **Providers → Email**: confirm **Enable email confirmations** is on. Keep
   **Secure email change** and **Secure password change** on.
3. **SMTP Settings**: turn on **Custom SMTP** and enter your provider's host,
   port, username, password and sender address. The built-in sender is
   rate-limited and is not suitable for real users. Verify with **Send test
   email** and check the inbox.
4. **Rate limits**: check the email rate limit shown and note it in your report.

### 0.4 Nothing else to click

CORS is handled inside `api/lib/auth.js`. With the app and API on the same
Vercel origin, the browser makes same-origin requests and no CORS header is
needed; `MINDS_ALLOWED_ORIGIN` only matters for a second origin such as a custom
domain.

Do not merge the feature branch to `main` until steps 0.1 to 0.3 are done and
`npm run smoke` passes against the deployed URL.

Read `docs/SUPABASE_APPLY_AUDIT.md` first if you want to know exactly what the
SQL can and cannot destroy. The short version: no `DROP TABLE`, no `DELETE`, no
`TRUNCATE`; the only drops are policies and triggers, and each is re-created by
the next statement.

---

## 1. Apply the schema to the hosted project (about 5 minutes)

Project: `wxiqtqvofdmxfrbbjsju`.

1. Open the Supabase dashboard for that project.
2. **SQL Editor → New query**.
3. Paste this line first, on its own:

   ```sql
   begin;
   ```

4. Paste the whole of `supabase/apply_all.sql` underneath it.
5. Paste `commit;` at the end, then press **Run**.

   The `begin` / `commit` matter: the file drops each policy before re-creating
   it, and the transaction means no request can arrive in the gap between the
   two. The file has been run three times in a real Postgres by
   `npm run db:test`; the second and third runs change nothing.

6. Open a second query, paste all of `supabase/verify.sql`, and **Run**.

### What `verify.sql` returns when it is correct

Four result sets. The exact output from a local run of the same file:

```
1. tables and RLS
tablename       | rowsecurity
----------------+-------------
events          | true
explanations    | true
feedback        | true
game_results    | true
mind_chats      | true
next_up         | true
profiles        | true
progress_events | true
reports         | true
streak_days     | true
topic_notes     | true
```

```
2. tables without RLS (must be empty)
(zero rows)
```

```
3. policies
(exactly 31 rows; one line per policy, with cmd and roles)
```

```
4. expected tables
name            | status  | rls
----------------+---------+-----
events          | present | true
explanations    | present | true
feedback        | present | true
game_results    | present | true
mind_chats      | present | true
next_up         | present | true
profiles        | present | true
progress_events | present | true
reports         | present | true
streak_days     | present | true
topic_notes     | present | true
```

### The tables this project has

**Twelve**, and here is every one:

| table | who writes it | who can read it |
| --- | --- | --- |
| `profiles` | the signup trigger, then the account page | its owner |
| `progress_events` | the lesson and game pages | its owner |
| `explanations` | "Explain it back" | its owner, plus anyone reading approved ones |
| `reports` | the report button | its owner |
| `mind_chats` | the Mind conversation page | its owner |
| `topic_notes` | notes on a topic | its owner |
| `next_up` | the reading list | its owner |
| `game_results` | the games | its owner |
| `events` | four product events | nobody through the browser (insert only) |
| `streak_days` | the streak recorder | its owner |
| `feedback` | the first-topic question | nobody through the browser (insert only) |
| `minds_quota` | `consume_minds_message()`, never a browser | its owner, count only |

The old draft `0001_accounts.sql` that named four tables the app never used
(`notes`, `questions`, `study_sessions`, `topic_progress`) has been deleted:
there is one list now, `apply_all.sql`, and `src/supabaseBundle.test.js` fails if
it ever disagrees with `supabase/migrations/`.

### Changing the daily Minds allowance

The number is in one place, `public.minds_daily_limit()` in `apply_all.sql`
(40 today). The function that spends a message, the function the Mind page reads
and the UI all call it, so changing it is one statement:

```sql
create or replace function public.minds_daily_limit()
returns integer language sql immutable as $$ select 40::integer $$;
```

No secret is involved: `/api/minds-chat` calls `consume_minds_message()` with the
caller's own access token, and the function takes the account from `auth.uid()`.
There is no service_role key in the request path. If the counter cannot be read,
the endpoint refuses the message with a 503 rather than letting it through
unmetered.

7. In the terminal, from the repository root:

   ```
   npm run doctor
   ```

   Every table line should say `exists`, and every anon-read line should say
   `anon reads nothing`. Before this step, ten tables say `missing`; that is the
   honest state, not a bug.

---

## 2. The Minds key (about 2 minutes, local only)

1. Create an Anthropic API key in your Anthropic account.
2. Open `/Users/apple/velora/.env` and add one line: `ANTHROPIC_API_KEY=...`
   Never paste the key into chat, a commit, `.env.example` or a screenshot.
3. Restart the dev server: `cd /Users/apple/velora && npm run dev`
4. `npm run doctor` should now say `ANTHROPIC_API_KEY in .env — present`, and
   the Minds warning becomes a pass.

---

## 3. One real Minds message (about 3 minutes)

1. With the dev server running, open `http://localhost:3000/minds/virginia-woolf`
   and sign in.
2. Send: `What did you mean by "a room of one's own"?`
3. Success is a streamed answer that names Woolf's essay, stays in her voice and
   cites the real text in the sources line. A 503 saying the model key is not
   configured means step 2 is incomplete, not that the page is broken.

---

## 3b. Supabase Auth settings for Q3 accounts

The following hosted Supabase Auth settings are required for the Q3 account
flows (email change, password reset, sign out everywhere, data export) to
behave as the app expects:

- **Confirm email on**: Enabled in the Supabase dashboard → Auth → Settings.
  The app relies on Supabase sending verification emails for sign-ups and
  email changes. Without this, users remain unverified and cannot sign in.

- **Secure email change on**: The app uses `supabase.auth.updateUser({ email })\`;
  this requires confirm email to be on. If disabled, email changes will fail.

- **Secure password change on**: The app uses `supabase.auth.updateUser({ password }`;
  this also requires confirm email to be on. Supabase ties password changes to the
  email confirmation state.

- **Site URL**: Set the frontend origin in the Supabase dashboard → Auth →
  Settings → Site URL (e.g., `http://localhost:3000` for dev, or the real
  production origin). This is used to build the email confirmation links; if
  the URL doesn't match what the reader's device can resolve, the links
  will break.

- **Redirect URLs**: Add both the real frontend origin (e.g., `https://your-site.com`)
  and `http://localhost` (for local dev) to the Supabase dashboard → Auth →
  Settings → Redirect URLs. These are the allowed return addresses after OAuth
  and email confirmation.

- **Email rate limit**: The built-in email sender is rate-limited per connection.
  Real users need a custom SMTP provider. In the Supabase dashboard → Auth →
  SMTP, configure an external SMTP service (SendGrid, Mailgun, etc.). Check the
  current hourly/daily limit in the dashboard and note it. Real limits are
  documented in the README below.

## 4. Live evals

With the key set and the server running:

```
cd /Users/apple/velora
npm run evals:minds -- --live
```

Record the output in `MINDS_PROGRESS.md`. Do not loosen a probe to make it pass;
report a voice or grounding failure as it is. (about 5 minutes, costs a few cents)

With the key set and the server running:

```
cd /Users/apple/velora
npm run evals:minds -- --live
```

Record the output in `MINDS_PROGRESS.md`. Do not loosen a probe to make it pass;
report a voice or grounding failure as it is.

---

## How to roll back

Everything step 1 creates is in `public`. Your accounts and passwords live in
`auth.users`, which this SQL never touches. This drops the eleven tables, their
policies, indexes and triggers, and the three functions the schema defines —
not your users.

```sql
begin;
drop table if exists
  public.feedback,
  public.events,
  public.game_results,
  public.next_up,
  public.topic_notes,
  public.streak_days,
  public.mind_chats,
  public.reports,
  public.explanations,
  public.progress_events,
  public.profiles
  cascade;
drop function if exists public.handle_new_user() cascade;
drop function if exists public.touch_updated_at() cascade;
drop function if exists public.limit_explanations() cascade;
commit;
```

Afterwards `npm run doctor` goes back to ten `missing` lines. Sign-in still
works, because Supabase Auth is untouched; the app falls back to on-device
storage, which is how it behaved before the migration.

---

## Where environment variables go

There is no Sites configuration in this repository. The real hosts are:

- **GitHub Pages** for the static app (`homepage` in `package.json` is
  `https://toibawani.github.io/Velora`, and `.github/workflows/pages.yml`
  deploys `build/`). Its build-time values come from **GitHub repository
  secrets**: `REACT_APP_SUPABASE_URL` and `REACT_APP_SUPABASE_ANON_KEY`
  (Settings → Secrets and variables → Actions). Only public values belong here.
- **Vercel** for the two API functions (`vercel.json`, `api/minds-chat.js`,
  `api/delete-account.js`). Its server-only values come from the **Vercel
  project's Environment Variables**: `SUPABASE_URL`, `SUPABASE_ANON_KEY`,
  `SUPABASE_SERVICE_ROLE_KEY`, `ANTHROPIC_API_KEY`, and optionally
  `MINDS_ALLOWED_ORIGIN`.

Locally both sets live in `/Users/apple/velora/.env`, which is gitignored.
Never put a server key in a `REACT_APP_` variable: CRA compiles that prefix into
the browser bundle.

Server keys (`SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`,
`ANTHROPIC_API_KEY`) are **never** compiled into the client bundle. They must
only be set on the server (Vercel environment variables or local `.env`).

**CI check**: grep the built `dist/` folder for `sk-ant` or `service_role`; if
found, the build fails. This prevents accidental leakage of server keys.

`SUPABASE_SERVICE_ROLE_KEY` is only needed if account deletion is enabled
(`api/delete-account.js` uses it to delete the auth user).
