# Merge plan (not executed)

Fetched with `git fetch --all --prune` on 2026-12-06.

## The real relationship

| ref | ahead of this branch | behind | merge-base |
| --- | --- | --- | --- |
| `origin/main` | 7 commits | 49 commits | `5b038a4` |
| `origin/feature/velora-accounts` | 0 commits (it is an ancestor) | 29 commits | `e9b58b3` |

So `feature/minds-upgrade` already contains all of
`origin/feature/velora-accounts`. Nothing needs to be merged from it.

`origin/main` has moved on by 7 commits that this branch does not have. A trial
merge (`git merge-tree --write-tree --name-only origin/main HEAD`, run without
touching the working tree) reports 21 conflicting files:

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

## Recommended order

1. Land this branch into `feature/velora-accounts` is **not** needed: it already
   contains that branch.
2. Bring `origin/main` up to this branch first, or bring this branch up to
   `origin/main` in a dedicated merge commit. The second is safer: main's 7
   commits are already deployed, so resolving toward main keeps them.
3. Resolve the conflicts in this order, smallest first:
   `package.json` / `package-lock.json`, then `.env.example` and `vercel.json`,
   then the two API files (`api/minds-chat.js`, `api/lib/retrieval.js`), then
   `src/navigation.js` and `src/App.js`, then the Minds screens and dossiers,
   then the two docs.
4. Re-run the full gate after resolving: `npm test -- --watchAll=false`,
   `npm run build`, `npm run lint:all`, `node scripts/checkContrast.js`,
   `npm run ui:check`, `npm run doctor`.
5. Retarget PR #19 only after that gate is green and the owner has approved.

This file is a plan only. Nothing was merged, retargeted or deployed.
