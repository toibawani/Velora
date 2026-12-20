# Content progress

Working record of the Learn content rewrite. Updated after every lesson so the
work can resume after an interruption.

## State at start of this pass

- Branch: `content/deep-rewrite`, brought up to date with `main` by fast-forward
  merge on 2026-12-20 (the old PR #24 head was 161 commits behind `main`).
- `scripts/content-baseline.json` held 150 entries, of which 4 already cleared
  the bar (`political-science/sovereignty`, `political-science/anarchism`,
  `political-science/nuclear-politics`, `economics/inflation`) and 146 were
  genuinely below the bar.
- `docs/CLAIMS_TO_VERIFY.md` lists the claims from the earlier pass. Some items
  marked unsure were already hedged in the lessons; those were re-checked in
  this pass where the lesson was rewritten.
- No `docs/CONTENT_PROGRESS.md` existed before this file.

## Rewritten lessons

Counted from the shared bar in `scripts/contentBar.js` (1,200+ words, 2+ sources,
8+ inline terms, 5+ sections), after a hostile reread.

| # | Lesson | Words | Terms | Sources | Sections | Note |
|---|---|---|---:|---:|---:|---|
| 1 | chemistry/spectroscopy | 1,487 | 12 | 4 | 9 | Rebuilt around the 1868 helium line and Fraunhofer's 1814 lines. |

## Still on the debt list

Started at 146 genuinely below-bar lessons. After the rewrites above: 145.
Order: shortest and most generic first (chemistry stubs of 206–270 words, then
the 275–570 word physics/history/philosophy stubs, then the 600–1,000 word
lessons, then the 1,200–1,400 word lessons that still lack enough tap terms or
sources).

## Claims checked in this pass

See `docs/CLAIMS_TO_VERIFY.md` for the running table. No claim in a rewritten
lesson is stated flatly when its sources disagree; ranges are given in the text.

## Decisions made without asking

- The brief's counts (15 baseline, 133 debt, 25 new lessons) did not match the
  repository. The real starting state was 150 entries in the baseline, 146
  genuinely below the bar. The rewrite follows the real baseline.
- The PR #24 branch was already merged into `main`. I stayed on the branch and
  merged `main` into it, then push to `origin/content/deep-rewrite`. `main` was
  not modified and no PR was opened.
- Where a rewrite used a short lesson that already had a 2,000-word counterpart
  elsewhere (for example the chemistry stubs versus their biology lessons), the
  stub was rewritten as its own topic rather than deleted.

## Not checked yet

- Full gates (`npm test`, `typecheck`, `lint`, `build`, `budget`, `axe`,
  `test:popover`) are run every five lessons and before the final push.
- The 25 earlier "at 1,201–1,265 words" lessons were not yet reread in this
  pass; they remain on the list until checked.
