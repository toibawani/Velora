# Velora

VELORA is an interactive intellectual exploration platform. It is a reference
book for curious people: every topic is listed from day one, the ones with a
lesson are marked written, and the rest say "not written yet." It is not a
school or exam product.

## What works now

- Reading: fields, disciplines, topics, lessons with inline glossary terms.
- Minds: conversations with reconstructed historical thinkers, grounded in their
  writings. Needs `ANTHROPIC_API_KEY` to answer.
- Dictionary, Practice (games and simulations), notes, next-up, progress.
- Accounts (email + password, email confirmation) when Supabase is configured.

## What does not yet

- Hosted Supabase migrations are unapplied, so `mind_chats` and the new data
  tables return 404; history and sync degrade to the local cache.
- Streak tracker, personalised dashboard, smart revision and flow-state game mode
  are behind default-off flags.
- Google sign-in and SMS are not enabled.
- The Minds daily allowance is counted in Postgres and shown in the Mind page,
  but the hosted database does not have the table yet, so until you apply
  `apply_all.sql` every request refuses with a 503 instead of running unmetered.
- Mobile LCP is 5.4–6.1 s depending on the run, not the 2.5 s that was the goal:
  this is a client-rendered
  SPA, and the largest element cannot paint before its JavaScript has run.
  `docs/PERFORMANCE.md` has the measurements and the three ways out.

## Run it locally

```bash
npm install
cp .env.example .env   # fill in the values; see the env var list below
npm run dev            # app on :3000, the /api functions on :3001
```

`npm start` runs only the CRA dev server, so `/api/*` has nothing behind it and
Minds cannot answer. Use `npm run dev`.

Ports: app `3000`, API `3001`.

## Environment variables (names only)

Client (public, `REACT_APP_` prefix):

- `REACT_APP_SUPABASE_URL`
- `REACT_APP_SUPABASE_ANON_KEY`
- `REACT_APP_APP_ORIGIN` (optional)

Server (never in the client bundle):

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ANTHROPIC_API_KEY`
- `MINDS_ALLOWED_ORIGIN` (optional)

## Where env vars go

- GitHub Pages build: GitHub repository secrets (Settings → Secrets and
  variables → Actions) for `REACT_APP_SUPABASE_URL` and
  `REACT_APP_SUPABASE_ANON_KEY`.
- Vercel API: the Vercel project's Environment Variables for `SUPABASE_URL`,
  `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ANTHROPIC_API_KEY` and
  optionally `MINDS_ALLOWED_ORIGIN`.
- Local: `/Users/apple/velora/.env` (gitignored).
- Server keys (`SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ANTHROPIC_API_KEY`) are **never** compiled into the client bundle. They must only be set on the server (Vercel environment variables or local `.env`).
- **CI check**: grep the built `dist/` folder for `sk-ant` or `service_role`; if found, the build fails. This prevents accidental leakage of server keys.

## Checking what you are looking at

```bash
npm run doctor     # branch/sha, ports, the served bundle, tables, missing keys
npm run ui:check   # design rules on every route, signed out and signed in
npm run shots      # the 21 screenshots plus docs/screenshots/MANIFEST.md
```

`doctor` prints PASS, WARN or FAIL and exits non-zero only on FAIL. A missing
`ANTHROPIC_API_KEY` is a WARN: Minds is off, everything else works.

`ui:check` and the browser audits sign in through
`scripts/lib/fixtureBackend.js`, which intercepts a dummy Supabase origin. No
test-only branch exists in `src/`, and `src/fixtureIsolation.test.js` fails if
one appears.

`/dev/reset` clears this browser's `velora_*` keys. It exists only in
development and is absent from the production build.

## Folder map

- `src/` — React app (pages, screens, components, styles, data).
- `api/` — serverless functions (Minds chat, delete account, health).
- `src/backend/` — Supabase client, sync, auth helpers.
- `src/minds/` — Minds roster, dossiers, chat store.
- `supabase/migrations/` — SQL migrations (apply manually, see docs).
- `docs/` — owner steps, merge plan, design critique, architecture, screenshots,
  and [`LIMITATIONS.md`](docs/LIMITATIONS.md) — what is verified, what is
  partly verified, and what is not built.
- `scripts/` — audits, the browser fixture, `doctor`, and `shots.js`.

## Screenshots

The full set and the URL each image actually rendered are in
[`docs/screenshots/MANIFEST.md`](docs/screenshots/MANIFEST.md).

![Home, dark, 1280px](docs/screenshots/after-home-1280-dark.png)

![Home, light, 1280px](docs/screenshots/after-home-1280-light.png)

![Home, dark, 360px](docs/screenshots/after-home-360-dark.png)

![Topic page, dark, 1280px](docs/screenshots/after-topic-1280-dark.png)

## Real limits

- **Email sender rate limit**: Supabase's built-in email sender is rate-limited per connection. Real users need a custom SMTP provider (SendGrid, Mailgun, etc.) configured in the Supabase dashboard under Auth → SMTP. Check the current hourly/daily limit in the Supabase dashboard before relying on the built-in sender.
- **Account deletion** requires `SUPABASE_SERVICE_ROLE_KEY` set on the server (Vercel environment variables) and is performed by `api/delete-account.js` using the admin API with the caller's verified JWT.

## License

Private project.
