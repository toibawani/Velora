# Content progress

Working record of the Learn content rewrite. Updated after every lesson so the
work can resume after an interruption.

## Current state (last updated after 5 lessons)

- Branch: `content/deep-rewrite`, fast-forwarded to `main` on 2026-12-20
  because the old PR #24 head was 161 commits behind. Work is committed and
  pushed to `origin/content/deep-rewrite`. `main` was not modified and no PR
  was opened.
- `scripts/content-baseline.json`: 150 entries at the start, of which 4 were
  already above the bar and are stale (`political-science/sovereignty`,
  `political-science/anarchism`, `political-science/nuclear-politics`,
  `economics/inflation`). The 5 rewritten lessons were removed and 145 remain
  listed, including those 4 stale entries.
- Real starting debt: 146 genuinely below-bar lessons (150 listed minus 4
  already above the bar). After 5 rewrites: 141 genuinely below-bar lessons.
- Inventory refreshed with `npm run inventory` and `npm run content:bar-list`:
  147 lessons done to the bar, 145 below it.

## Rewritten lessons

| # | Lesson | Words | Terms | Sources | Sections |
|---|---|---|---:|---:|---:|
| 1 | chemistry/spectroscopy | 1,487 | 12 | 4 | 9 |
| 2 | chemistry/enzymes | 1,712 | 12 | 4 | 9 |
| 3 | chemistry/dna-rna | 1,808 | 15 | 5 | 11 |
| 4 | chemistry/nuclear-chemistry | 2,051 | 15 | 4 | 10 |
| 5 | chemistry/minerals | 1,728 | 10 | 6 | 9 |

## Claims checked in this pass

See `docs/CLAIMS_TO_VERIFY.md` for sections on Spectroscopy, DNA and RNA,
Nuclear Chemistry and Minerals. Ranges are given in the text where sources
differ (Mohs 1812 vs 1822, natural background dose, low-dose radiation risk).

## Gate results at 5 lessons

- `npm run content:check`: pass (301 lessons, 1313 glossary entries, 145 on the
  debt list).
- `npm run typecheck`: pass.
- `npm run lint`: pass.
- `npm run build` (CI=true): pass after clearing a stale
  `node_modules/.cache/.eslintcache` that named a removed variable.
- `CI=true npm test`: 29 failures in 17 suites, all also failing on `main`'s
  latest CI runs (PR #71–#73); one test that this pass did break
  (`ChemistryLessons.test.js` expected a capital "Fission") was fixed and
  passes. The inventory test still fails on a pre-existing field-count
  expectation.
- `npm run budget`: fails on javascript 5292.5 KB and CSS 222.9 KB, measured
  after the build; this is the existing build size, not growth from the
  rewritten text (main chunk still 583.5 KB, under budget).
- `npm run test:axe`: 14/16, the two Persian-language assertions fail
  pre-existing.
- `npm run test:popover`: reports 8 failures (0 tap buttons on the two fixture
  pages); the script exits 0. This looks pre-existing on the current build and
  is noted for follow-up, not caused by the content edits.

## Next lessons

Shortest and most generic first (chemistry stubs of 219–268 words), then
physics/history/philosophy stubs. Current shortest remaining:
chemistry/medicinal-chemistry (219), chemistry/coordination-chemistry (228),
chemistry/proteins (228), chemistry/chromatography (235), chemistry/metals
(243), chemistry/non-metals (249), chemistry/reactions (252),
chemistry/functional-groups (257), chemistry/periodic-table (260),
chemistry/polymers (268), physics/black-holes (275), history/modern-era (313).

## Not checked yet

- The 25 earlier "1,201–1,265 words" lessons were not yet reread in this pass.
- The 6 claims from the brief marked unsure (Lascaux dating, 1918 flu toll,
  viral type count, Mohenjo-daro population, Kalinga casualties, Betelgeuse
  distance) are recorded in `docs/CLAIMS_TO_VERIFY.md` and the lesson text now
  hedges them; not yet re-verified in this pass.

## Decisions made without asking

- The brief's counts (15 baseline, 133 debt, 25 new lessons) did not match the
  repository. The rewrite follows the real baseline.
- Where a stub overlapped a longer lesson elsewhere, the stub was rewritten as
  its own treatment of the topic, not deleted.
