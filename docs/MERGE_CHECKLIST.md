# Merge checklist: feature/minds-upgrade → main

Dry run on 9 December 2026. Nothing was merged, nothing was resolved. This is
the map for whoever does the merge.

## Where the two branches stand

| ref | commit | note |
| --- | --- | --- |
| `origin/main` | `ce2688f` | Merge pull request #15 (content/history) |
| `feature/minds-upgrade` | `70d7f89` before this doc | the branch in this PR |
| merge base | `5b038a4` | the common ancestor |

`origin/main` has moved past the `45ae8c1` this branch was cut from. Re-fetch
before any merge; the conflict list below will shrink or grow.

## The dry run

```
git merge-tree --write-tree HEAD origin/main
exit 1, 21 conflicted paths
```

Conflicted paths:

```
.env.example
MINDS_PROGRESS.md
README.md
api/lib/retrieval.js
api/minds-chat.js
package-lock.json
package.json
scripts/mindsSchema.js
src/App.js
src/minds/api.js
src/minds/chatStore.js
src/minds/dossiers/charles-darwin.json
src/minds/dossiers/einstein.json
src/minds/dossiers/isaac-newton.json
src/minds/dossiers/plato.json
src/minds/roster.js
src/navigation.js
src/screens/MindChat.js
src/screens/MindsBrowse.js
src/styles/Minds.css
vercel.json
```

Most are one feature meeting its earlier version: main has the first Minds
implementation; this branch has the verified dossiers, the new prompt rule, the
verified-only browse, and the Concept Puzzle removal. For those, keep this
branch's version, then re-read main's diff for anything main fixed that this
branch did not. `package.json` and `package-lock.json` must be regenerated, not
hand-merged. `README.md` and `.env.example` must be read line by line: both
branches added environment variables.

## Where the code runs

- **Front end: GitHub Pages.** The build is static files under `/Velora`; Pages
  cannot run `api/*.js`.
- **Server: Vercel.** `vercel.json` declares `api/minds-chat.js` with
  `includeFiles: src/minds/**` and `maxDuration: 60`. `api/delete-account.js`
  and `api/health.js` are Vercel functions by file location.
- So a deploy needs **both**: Pages for the app, Vercel for `/api/*`, and the
  app's build-time origin must point at the Pages URL while the API lives on
  Vercel. There is no single host in this repository that serves both. This is
  the hosting gap to state in `REPORT.md`; do not describe Pages as running the
  API.
- CORS allows the configured `MINDS_ALLOWED_ORIGIN` plus loopback in
  development. A Pages origin calling a Vercel origin must be in that variable.

## Environment variables

Browser (public by design, safe in the build):

- `REACT_APP_SUPABASE_URL`
- `REACT_APP_SUPABASE_ANON_KEY`
- `REACT_APP_APP_ORIGIN` (optional)

Server only (never in a `REACT_APP_`, `VITE_` or `NEXT_PUBLIC_` variable):

- `SUPABASE_URL`, `SUPABASE_ANON_KEY` — token verification
- `SUPABASE_SERVICE_ROLE_KEY` — delete account only
- `ANTHROPIC_API_KEY` (or `OPENAI_API_KEY` with `MINDS_PROVIDER=openai`)
- `MINDS_BASE_URL`, `MINDS_MODEL`, `MINDS_MAX_TOKENS`, `MINDS_SUMMARY_TOKENS`
- `MINDS_ALLOWED_ORIGIN`
- `DEV_API_PORT` (local only)

## Order of work

1. `git fetch origin main`, branch from this head, merge `origin/main` with no
   commit.
2. Resolve `package.json` by taking the union of scripts and dependencies, then
   `npm install` with npm 11 so `package-lock.json` is generated.
3. Resolve the Minds files in this branch's favour, then diff main's side for
   fixes that are not in this branch.
4. Resolve docs last, after the code, so the env table matches what exists.
5. Run every gate: `lint:all`, Jest, `build`, `db:all`, browser jobs
   (`test:layout`, `test:ui`, `test:games`, `test:axe`, `test:account`),
   `budget`, `inventory --check`.
6. Only a fully green run may merge. Anything red is reported, not merged.

## Not done

- No worktree, no commit, no push of a rehearsal branch.
- No conflict was resolved.
- No gate was run against the merged tree.
