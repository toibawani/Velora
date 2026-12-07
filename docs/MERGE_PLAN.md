# Merge plan

In plain words: `origin/main` has 7 commits that this branch does not have, and this branch has 62 commits that `origin/main` does not have. `origin/feature/velora-accounts` has 0 commits that this branch does not have, and this branch has 42 commits that it does not have, because it is an ancestor of this branch. Nothing has been merged, retargeted or deployed.

Measured on 2026-12-06 with:

```
git rev-list --left-right --count origin/main...HEAD              -> 7   62
git rev-list --left-right --count origin/feature/velora-accounts...HEAD -> 0 42
```

## What main has that this branch lacks

```
ce2688f Merge pull request #15 from toibawani/content/history
f24a84c Merge pull request #17 from toibawani/feature/velora-minds
bf515aa docs(minds): update progress for newton, darwin, plato
ca7a38b feat(minds): add plato dossier
7af065d feat(minds): add charles darwin dossier
b8c6f03 feat(minds): add isaac newton dossier
fe122bf feat(minds): add minds system with einstein dossier
```

Minds files on `origin/main`: `api/minds-chat.js`, `api/lib/retrieval.js`, `scripts/check-minds.js`, `scripts/mindsSchema.js`, `src/minds/api.js`, `src/minds/chatStore.js`, the four dossiers (`einstein`, `newton`, `darwin`, `plato`), and `MINDS_PROGRESS.md`.

## The 21 conflicting files, by area

A trial merge in a throwaway worktree produced these 21 paths.

### Minds runtime (11 files) — hand-merge

`api/minds-chat.js`, `api/lib/retrieval.js`, `src/minds/api.js`, `src/minds/chatStore.js`, `src/minds/roster.js`, `src/screens/MindChat.js`, `src/screens/MindsBrowse.js`, `src/styles/Minds.css`, `src/minds/dossiers/einstein.json`, `isaac-newton.json`, `charles-darwin.json`, `plato.json`, `scripts/mindsSchema.js`.

Reason: main added three dossiers and a retrieval module this branch does not have; this branch made chat history degrade quietly when `mind_chats` is missing and added the single continuation line. Keep main's dossiers and retrieval, keep this branch's UI and table-miss handling, then run `npm run minds:check` and `npm run evals:minds -- --offline`.

### App shell and routes (2 files) — keep ours, then re-add anything missing

`src/App.js`, `src/navigation.js`.

Reason: this branch defines the five-item nav and the `/dev/reset` route; taking main's version would undo both. After keeping ours, diff main's route list against ours and add any route that exists only on main.

### Build and config (4 files) — hand-merge

`package.json`, `package-lock.json`, `vercel.json`, `.env.example`.

Reason: main may add dependencies for retrieval; this branch sets Node 24, `engines`, the audit scripts and the dummy CI fixture. Keep the Node 24 block and regenerate the lockfile once with npm 11 after taking main's dependency changes. Never take main's lockfile wholesale: it was produced by a different toolchain.

### Documents (3 files) — hand-merge, ours first

`README.md`, `MINDS_PROGRESS.md`, `src/data/...` (none conflict).

Reason: the README on this branch documents the real hosts, `doctor`, `ui:check` and the screenshots. Take main's Minds progress table into ours rather than replacing the page.

## Recommended order for the owner

1. Merge PR #19 into `feature/velora-accounts` (the PR base), after CI is green.
2. In a temporary worktree, merge `origin/main` into `feature/velora-accounts` and resolve the areas above.
3. Run: `npm ci`, `npx tsc --noEmit`, `CI=true npx react-scripts test --watchAll=false`, `npm run build`, `npm run lint:all`, `npm run test:ui`, `npm run test:atlas-topics`, `npm run test:atlas-tap`, `npm run test:levels`, `npm run test:games`, `npm run test:a11y`, `npm run minds:check`, `npm run evals:minds -- --offline`.
4. Open a PR from the resolved branch to `main`; do not squash the dossier commits with the redesign.

Exact commands, from a clean clone:

```
git fetch --all --prune
git worktree add ../velora-merge feature/velora-accounts
cd ../velora-merge
git merge --no-ff origin/main
# resolve the four areas above
npm ci
npx tsc --noEmit
CI=true npx react-scripts test --watchAll=false
npm run build
git worktree remove ../velora-merge
```

Delete the worktree after the trial. Nothing in this document has been executed against a remote.
