# Merge checklist: feature/minds-upgrade → main

Dry run on 9 December 2026, then a real rehearsal on a throwaway worktree.
Nothing was merged into main. Nothing was pushed except feature/minds-upgrade.

## Where the two branches stand (after fetch)

| ref | commit | note |
| --- | --- | --- |
| `origin/main` | `ce2688f` | Merge pull request #15 (content/history). Did not move during this work. |
| `feature/minds-upgrade` | `57b239a` | branch head, pushed, PR open |
| merge base | `5b038a4` | common ancestor |
| rehearsal branch | `rehearsal/merge-main` | local only, never pushed |
| rehearsal worktree | `/Users/apple/velora-rehearsal` | local only |
| rehearsal merge commit | `66ba0f2` | merge of `origin/main` into the branch |

## The rehearsal

- Worktree created with `git worktree add -b rehearsal/merge-main ../velora-rehearsal feature/minds-upgrade`.
- `git config rerere.enabled true` was set inside the worktree, so every resolution is recorded.
- `git merge origin/main` produced 21 conflicted paths. All were resolved. The merge commit is `66ba0f2`.
- The journey commit and the three follow-up commits were cherry-picked onto the rehearsal branch so the merged tree carries the same code as the branch.
- No `--hard` reset, no `node_modules` deletion, no force push was used.

## Conflicted paths and decisions

| path | main changed | branch changed | chosen | why |
| --- | --- | --- | --- | --- |
| `.env.example` | removed 34 lines, rewrote env list | added 60 lines, documented server and client vars | union by hand | both added variables; neither list is complete alone |
| `MINDS_PROGRESS.md` | added the first Minds progress note (53 lines) | added the full progress log (129 lines) | branch | branch's file contains main's content plus later entries |
| `README.md` | added 23 lines about Minds | rewrote 254 lines | branch, then re-read main's diff | branch owns the README; main's 23 lines were folded in where they still apply |
| `api/lib/retrieval.js` | added first retrieval module (142 lines) | added the verified retrieval module (201 lines) | branch | superset of main's module |
| `api/minds-chat.js` | added first handler (321 lines) | added the verified handler (318 lines) | branch | branch has quota, provenance and the new prompt rule |
| `package.json` | 4 lines (script/dependency) | 50 lines | union by hand, then `npm install --package-lock-only` | scripts and deps from both sides are needed |
| `package-lock.json` | 15 insertions, 22 deletions | 753 insertions, 51 deletions | regenerated | generated file, never hand-merged |
| `scripts/mindsSchema.js` | added schema check (106 lines) | added schema check (153 lines) | branch | superset |
| `src/App.js` | added Minds routing (45 lines) | rewrote routing (563 lines) | branch | branch's router is the current one; main's additions are inside it |
| `src/minds/api.js` | added client API (83 lines) | added client API (141 lines) | branch | superset |
| `src/minds/chatStore.js` | added store (39 lines) | added store (236 lines) | branch | superset |
| `src/minds/dossiers/charles-darwin.json` | first dossier (187 lines) | verified dossier (529 lines) | branch | verified quotes and sources win |
| `src/minds/dossiers/einstein.json` | first dossier (258 lines) | verified dossier (767 lines) | branch | verified quotes and sources win |
| `src/minds/dossiers/isaac-newton.json` | first dossier (185 lines) | verified dossier (519 lines) | branch | verified quotes and sources win |
| `src/minds/dossiers/plato.json` | first dossier (181 lines) | verified dossier (501 lines) | branch | verified quotes and sources win |
| `src/minds/roster.js` | first roster (270 lines) | verified roster (284 lines) | branch | `verified` flags and hidden unverified entries |
| `src/navigation.js` | added 9 lines | rewrote (230 lines) | branch | branch owns navigation |
| `src/screens/MindChat.js` | first chat screen (370 lines) | full chat screen (844 lines) | branch | superset |
| `src/screens/MindsBrowse.js` | first browse (136 lines) | verified-only browse (197 lines) | branch | unverified Minds must stay hidden |
| `src/styles/Minds.css` | first styles (388 lines) | full styles (994 lines) | branch | superset |
| `vercel.json` | added function config (8 lines) | added function config plus headers (24 lines) | branch | branch's file already contains main's `includeFiles` and `maxDuration`, plus security headers |
| `content inventory` | not a conflicted path | regenerated with `npm run inventory` | regenerated | generated file |

`docs/CONTENT_INVENTORY.md` was regenerated with `npm run inventory` after the merge. `package-lock.json` was regenerated with `npm install --package-lock-only`.

## Gate counts

Branch (`feature/minds-upgrade`, head `57b239a`):

- `npm test` (Jest): 130 suites, 1329 tests, all pass.
- `npm run build`: pass.
- `npm run test:axe`: 22 pages audited, 0 serious/critical, 0 moderate/minor, pass.
- `npm run test:account`: 9 of 9 checks pass.
- `npm run test:journey`: 21 of 21 checks pass, ~25 s per run (three runs: 24.8 s, 25.8 s, 24.8 s).
- `npm run budget`: pass.
- `npm run minds:check`: 5 dossiers, 0 warnings.
- `npm run inventory -- --check`: current.
- `npm run lint:all`: pass (browserslist warning only).

Merged tree (`rehearsal/merge-main`, head after cherry-picks):

- `npm test`: 130 suites, 1329 tests, all pass.
- `npm run build`: pass.
- `npm run test:axe`: 0 serious/critical, pass.
- `npm run test:account`: 9 of 9 pass.
- `npm run test:journey`: 21 of 21 pass, 24.8 s.
- `npm run budget`: pass.
- `npm run minds:check`: 5 dossiers, 0 warnings.
- `npm run inventory -- --check`: current.
- `npm run lint:all`: pass.

Nothing that passes on the branch fails on the merge. No finding to root-cause.

## Guard check

- `node scripts/commitAuthorship.js origin/main..HEAD` on the rehearsal branch: 154 commits, all authored and committed by `toibawani <toibawani14@gmail.com>`, no `Co-Authored-By` trailers. Exit 0.
- The guard only checks authorship and trailers. It does not reject the `api/` directory, the dummy Supabase origin, or new environment variables. Those are not in its scope.
- Dummy origin check: `ci-fixture.supabase.co` appears only in `.github/workflows/ci.yml` (test jobs). It does not appear in `.github/workflows/pages.yml`. The Pages build uses `${{ secrets.REACT_APP_SUPABASE_URL }}`, which is empty when the secret is unset, so a production build cannot be made with the dummy fixture origin by accident.

## Hosting gap: what has to be set up by hand

The app is static and built for GitHub Pages. `api/*.js` cannot run there. The server lives on Vercel. A real deploy needs both hosts. Do these steps in order. None of them has been done.

1. Create a Vercel project. Point it at this repository and set the root directory to the repository root (where `vercel.json` and `api/` live). Do not change the build output directory; Vercel serves `api/*` as serverless functions by file location.
2. Set the server-only environment variables in Vercel (Project Settings → Environment Variables, scope: Production and Preview):
   - `SUPABASE_URL` — the real Supabase project URL.
   - `SUPABASE_ANON_KEY` — the real anon key, used to verify tokens.
   - `SUPABASE_SERVICE_ROLE_KEY` — service role key, used only by `api/delete-account.js`.
   - `ANTHROPIC_API_KEY` — for Minds (or `OPENAI_API_KEY` with `MINDS_PROVIDER=openai`).
   - `MINDS_BASE_URL`, `MINDS_MODEL`, `MINDS_MAX_TOKENS`, `MINDS_SUMMARY_TOKENS` — model settings.
   - `MINDS_ALLOWED_ORIGIN` — the Pages origin, e.g. `https://toibawani.github.io`. This is the CORS allowlist entry the browser origin must match.
   - `MINDS_CHAT_ENABLED` — set to `false` to disable Minds chat (returns 503). Defaults to enabled when unset.
   - `DEV_API_PORT` — local only, do not set in production.
3. Set the client-exposed variables as GitHub Actions secrets (not Vercel), because the Pages build runs in GitHub Actions:
   - `REACT_APP_SUPABASE_URL` — the real Supabase URL. Safe to expose: it is the public project URL.
   - `REACT_APP_SUPABASE_ANON_KEY` — the anon key. Safe to expose: it is designed to be public and is gated by RLS.
   - `REACT_APP_APP_ORIGIN` — optional, the Pages origin.
   These are public by design. No private key may ever be prefixed with `REACT_APP_`, `VITE_` or `NEXT_PUBLIC_`.
4. Configure Supabase Auth redirect URLs for the Pages origin: add `https://<pages-origin>/auth/callback` (and the recovery/reset URLs the app uses) to the allowed redirect list in the Supabase dashboard. Without this, email confirmation and password reset land on a blocked URL.
5. Set the API base URL the client needs. The client calls relative `/api/...` paths today (`src/auth/AuthContext.js` `API_ROOT = '/api'`, `src/minds/api.js` `ENDPOINT = '/api/minds-chat'`). On Pages these 404. Either (a) put the Vercel origin in `REACT_APP_API_BASE_URL` and make those two call sites use it, or (b) keep relative paths and add a Pages-side proxy. Decide before deploying; the code change is small but must be made and tested.
6. Confirm CORS: with `MINDS_ALLOWED_ORIGIN` set to the Pages origin, a preflight from that origin passes and a preflight from a random origin is rejected. `api/lib/auth.js` already does this check. Verify with `curl -X OPTIONS` against the deployed function.
7. Deploy Pages (push to main triggers `.github/workflows/pages.yml`) and Vercel (push to main or manual). Confirm the app loads from Pages, sign-in works, and a Minds message reaches the Vercel function.

## Merge commands (owner runs, in order)

```sh
git fetch origin
git checkout feature/minds-upgrade
git merge origin/main        # rerere auto-applies recorded resolutions
# if any conflict remains, resolve with the table above, then:
git add -A && git commit
git push origin feature/minds-upgrade
gh pr merge 20 --merge      # or merge via the GitHub UI
```

Rerere is enabled in the rehearsal worktree; for it to help on your machine,
run `git config rerere.enabled true` once in your clone. The recorded
resolutions live in `.git/rr-cache` and are not pushed; if you clone fresh,
re-resolve by hand using the table above.

## Order of operations

Hosting setup first (Vercel project, env vars, Supabase redirect URLs, API base
URL, CORS), then smoke run against both URLs, then the merge, then smoke again.
Merging first would put a Pages build in production whose `/api/*` calls 404,
because Pages cannot run them. The merge itself does not change hosting, but
the Pages build it triggers must already have a working API origin to point at.

## Rollback

If the Pages deploy breaks after the merge:

```sh
git revert -m 1 <merge-commit-sha>
git push origin main
```

`-m 1` keeps the first parent (the previous main) and reverts the feature side.
The commit-authorship guard still passes because the revert is authored by you.
No force push. Then restore in Vercel (env vars) and Supabase (redirect URLs)
only if those were changed; the revert does not touch them.

## What is left

- The hosting setup above (manual, by the owner).
- The merge itself (by the owner, after the hosting setup).
- No code work remains on the branch. All gates are green on both trees.