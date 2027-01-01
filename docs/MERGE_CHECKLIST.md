# Merge checklist (by hand)

One ordered list. Do it top to bottom. Check each box when done.

> Current host decision: Vercel serves the app and the API at the root. Use
> section 0 of `docs/OWNER_STEPS.md` for the click-by-click steps. The Pages
> `/Velora` path below is superseded.

## 1. Throwaway Supabase project and live test
- [ ] Create a throwaway Supabase project (free tier is fine). Note its URL, anon key, service role key.
- [ ] Run the repo's SQL: open `supabase/migrations` (or the files in `supabase/`) and apply them in the SQL editor, in filename order. Then run `npm run db:all` pointed at it (set `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`).
- [ ] Run `ALLOW_LIVE_TEST=yes LIVE_SUPABASE_URL=<url> LIVE_SUPABASE_ANON_KEY=<anon> LIVE_SUPABASE_SERVICE_KEY=<service> npm run test:live`. Expect all PASS, including RLS.
- [ ] Delete the throwaway project when done.

## 2. Minds evals (needs an API key)
- [ ] Set `ANTHROPIC_API_KEY` in your shell (never commit it).
- [ ] Run `npm run evals:minds -- --live --limit=3` first, to check cost and output.
- [ ] Then `npm run evals:minds -- --live` for the full run. Results land in `evals-minds-results.json` (git-ignored).
- [ ] Review results before claiming any voice-quality number.

## 3. Vercel project and env vars
- [ ] Create a Vercel project from `feature/minds-upgrade`. Framework preset: Create React App. Build command: `npm run build`. Output dir: `build`.
- [ ] Set env vars (Production and Preview): `REACT_APP_SUPABASE_URL`, `REACT_APP_SUPABASE_ANON_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ANTHROPIC_API_KEY` (or `OPENAI_API_KEY` + `MINDS_PROVIDER=openai`), `MINDS_ALLOWED_ORIGIN` (the Pages origin, e.g. `https://toibawani.github.io`), `MINDS_CHAT_ENABLED` (set to `true` or leave unset; set `false` to disable chat).
- [ ] Deploy. Note the API base URL.

## 4. Production Supabase redirect URLs
- [ ] In the production Supabase project: Auth -> URL Configuration -> Site URL = the Pages URL.
- [ ] Add redirect URLs: `https://toibawani.github.io/Velora/auth/callback`, and the Vercel preview URLs if you want them.

## 5. API base URL and CORS
- [ ] Set `REACT_APP_API_BASE_URL` in Vercel to the Vercel API base URL (so the Pages build calls the right origin), or confirm the app reads it.
- [ ] Confirm `MINDS_ALLOWED_ORIGIN` matches the Pages origin exactly (no trailing slash).

## 6. Smoke (before merge)
- [ ] `npm run smoke -- <pages-url>` with `SMOKE_ALLOWED_ORIGIN` set to the Pages origin. Expect all PASS.
- [ ] `npm run smoke -- <vercel-url>`.

## 7. Merge
- [ ] `git fetch origin`
- [ ] `git checkout feature/minds-upgrade`
- [ ] `git merge origin/main` (rerere auto-applies recorded resolutions)
- [ ] If any conflict remains, resolve using the table below, then `git add -A && git commit`
- [ ] `git push origin feature/minds-upgrade`
- [ ] `gh pr merge 20 --merge` (or merge via the GitHub UI)

## 8. Smoke (after merge)
- [ ] Re-run both smoke commands. Expect all PASS.
- [ ] Check `gh pr checks 20` is green.

## 9. Rollback (if needed)
- [ ] `git revert -m 1 <merge-commit-sha> && git push origin main`
- [ ] Restore Vercel env vars / Supabase redirect URLs only if you changed them.

---

## Conflict resolution table (from the rehearsal)

| File | Take | Notes |
|------|------|-------|
| `src/App.js` | ours (feature) | adds `SyncWatcher` |
| `src/styles/Minds.css` | ours | feature styling |
| `api/minds-chat.js` | ours | kill switch + hardening |
| `package.json` | ours | smoke script, audit fix |
| `.env.example` | theirs (main) | main's version |
| `MINDS_PROGRESS.md` | theirs | main's version |
| `README.md` | theirs | main's version |
| `api/lib/retrieval.js` | theirs | main's version |
| `package-lock.json` | regenerate | `npm install` |
| `scripts/mindsSchema.js` | theirs | main's version |
| `src/minds/api.js` | theirs | main's version |
| `src/minds/chatStore.js` | theirs | main's version |
| `src/minds/dossiers/*.json` | theirs | main's version |
| `src/minds/roster.js` | theirs | main's version |
| `src/navigation.js` | theirs | main's version |
| `src/screens/MindChat.js` | theirs | main's version |
| `src/screens/MindsBrowse.js` | theirs | main's version |
| `vercel.json` | theirs | main's version |

## Gate counts (verified on feature/minds-upgrade, head cff61d2)

- Jest: 130 suites, 1329 tests, all pass
- Build: pass
- axe: 0 serious/critical
- account: 9/9
- journey: 21/21 in ~25 s
- budget: within budget
- minds:check: 5 dossiers, 0 warnings
- inventory: current
- lint:all: pass (browserslist warning only)

## Subpath settings (three different things)

The app is served under `/Velora`. Three settings look alike but take different values:

- **CORS allowlist** (`MINDS_ALLOWED_ORIGIN`): the origin only, no path, no trailing slash. Example: `https://toibawani.github.io`. The browser sends only the origin in the `Origin` header, so a value with a path never matches.
- **Supabase redirect URLs**: the full URL including `/Velora`. Example: `https://toibawani.github.io/Velora/auth/callback`. Supabase matches the whole redirect target.
- **Client API base URL** (`REACT_APP_API_BASE_URL`): the Vercel origin where `/api/*` runs, with no path (the API has no subpath). The router basename is `/Velora` and is set from `package.json`'s `homepage`; do not change it by hand.

`npm run smoke` checks: CORS origin (via `SMOKE_ALLOWED_ORIGIN`), API base health (via `SMOKE_API_BASE`), and the Pages origin itself.

## Env var reference

- `MINDS_ALLOWED_ORIGIN` — the Pages origin, e.g. `https://toibawani.github.io`. CORS allowlist entry.
- `MINDS_CHAT_ENABLED` — set to `false` to disable Minds chat (returns 503). Defaults to enabled when unset.
- `LANG_BOT_ENABLED` — set to `false` to disable the Persian language tutor bot. Defaults to enabled when unset.
- `REACT_APP_SUPABASE_URL`, `REACT_APP_SUPABASE_ANON_KEY` — client Supabase.
- `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` — server-side.
- Server-only Minds config: `MINDS_MODEL`, `MINDS_MAX_TOKENS`, `MINDS_SUMMARY_TOKENS`, `MINDS_BASE_URL`, `MINDS_DAILY_CAP`, `MINDS_HOURLY_CAP`, `ANTHROPIC_MODEL`, `ANTHROPIC_API_KEY`, `MINDS_CHAT_ENABLED`, `MINDS_ALLOWED_ORIGIN`.
- Dev/test tooling (not production): `VELORA_FIXTURE`, `VELORA_FIXTURE_MODE`, `VELORA_A11Y_DEBUG`, `DEV_API_PORT`, `JOURNEY_PORT`, `LAYOUT_WIDTHS`, `PLAY_LIMIT`.
- `ANTHROPIC_API_KEY` (or `OPENAI_API_KEY` + `MINDS_PROVIDER=openai`) — Minds model.
- `REACT_APP_API_BASE_URL` — where the Pages build calls the API.

## Hosting notes

- Pages cannot run `/api/*`; the app calls the Vercel API origin.
- Merge after hosting setup, not before: a Pages build triggered by the merge must already have a working API origin.
- Rerere is enabled in the rehearsal worktree; on a fresh clone run `git config rerere.enabled true`. Recorded resolutions live in `.git/rr-cache` and are not pushed.

## Other variables read by the code

Optional build, tooling and switch variables:

- `REACT_APP_BUILD_SHA`
- `REACT_APP_BUILD_BRANCH`
- `REACT_APP_APP_ORIGIN`
- `MINDS_USER_DAILY_CAP`
- `MINDS_GLOBAL_DAILY_CAP`
- `AUTH_PORT`
- `GAME_ONLY`
- `PLAY_MODES`
- `PLAY_OUT`
- `AZURE_SPEECH_KEY`
- `AZURE_SPEECH_REGION`
- `VELORA_SHA`
- `PRODUCTION_SUPABASE_URL`
- `LIVE_API_BASE_URL`
- `PIPER_BIN`
- `PIPER_MODEL`
- `UI_MODES`
