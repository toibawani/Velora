# Content progress

Working record of the Learn content rewrite. Updated after every lesson so the
work can resume after an interruption.

## Current state (last updated after 9 lessons)

- Branch: `content/deep-rewrite`, fast-forwarded to `main` on 2026-12-20
  because the old PR #24 head was 161 commits behind. Work is committed and
  pushed to `origin/content/deep-rewrite`. `main` was not modified, no PR was
  opened, and nothing was merged except `main` into the branch.
- `scripts/content-baseline.json`: 150 entries at the start. Four were stale
  and already above the bar (`political-science/sovereignty`,
  `political-science/anarchism`, `political-science/nuclear-politics`,
  `economics/inflation`) and were removed in their own commit. Nine rewritten
  chemistry lessons were removed as they cleared the bar. 137 entries remain.
- Inventory refreshed with `npm run inventory` and `npm run content:bar-list`:
  151 lessons done to the bar (142 before this pass + 9), 137 below it.

## Rewritten lessons

| # | Lesson | Words | Terms | Sources | Sections |
|---|---|---|---:|---:|---:|
| 1 | chemistry/spectroscopy | 1,487 | 12 | 4 | 9 |
| 2 | chemistry/enzymes | 1,712 | 12 | 4 | 9 |
| 3 | chemistry/dna-rna | 1,808 | 15 | 5 | 11 |
| 4 | chemistry/nuclear-chemistry | 2,051 | 15 | 4 | 10 |
| 5 | chemistry/minerals | 1,728 | 10 | 6 | 9 |
| 6 | chemistry/medicinal-chemistry | 1,592 | 13 | 6 | 9 |
| 7 | chemistry/coordination-chemistry | 1,597 | 11 | 6 | 9 |
| 8 | chemistry/proteins | 1,624 | 12 | 6 | 10 |
| 9 | chemistry/chromatography | 1,416 | 9 | 4 | 8 |

Total words in the nine lessons: about 15,000. Glossary entries added: 87
(1,265 to 1,352 entries in the content check). Each lesson was reread and
checked against `npm run content:check` and the chemistry test file.

## Claims checked in this pass

`docs/CLAIMS_TO_VERIFY.md` now has sections for Spectroscopy, DNA and RNA,
Nuclear Chemistry, Minerals, Medicinal chemistry, Coordination chemistry,
Proteins and Chromatography. Ranges are used where sources differ (Mohs 1812
vs 1822, natural background dose, low-dose radiation risk, new drug cost).

## Gate results at 9 lessons

- `npm run content:check`: pass.
- `npm run inventory:check`: pass after the inventory refresh.
- `npm run typecheck`: pass.
- `npm run lint`: pass.
- `npm run build` (CI=true): pass.
- `ChemistryLessons.test.js`: 45/45 pass.
- `npm run budget`: fails on javascript 5,292.5 KB and CSS 222.9 KB from the
  existing build; main chunk is 583.5 KB and under budget. Not caused by the
  rewritten text (lessons are data and the main chunk did not grow).
- `CI=true npm test` (full): 17 suites fail, all on `main`'s CI too
  (PR #71–#73); the inventory test has a stale field-count expectation.
- `npm run test:axe`: 14/16, two Persian-language assertions fail pre-existing.
- `npm run test:popover`: reports 0 tap buttons on the two fixture pages and
  exits 0; this is pre-existing on the current build and not caused by these
  edits, but it should be investigated separately.

## Next lessons

Shortest and most generic first (chemistry stubs of 243–268 words), then
physics/history/philosophy stubs. Current shortest remaining:
chemistry/metals (243), chemistry/non-metals (249), chemistry/reactions (252),
chemistry/functional-groups (257), chemistry/periodic-table (260),
chemistry/polymers (268), physics/black-holes (275), history/modern-era (313),
history/ancient-civilizations (352), history/medieval-era (358),
physics/newtons-laws (391).

## Not checked yet

- The 25 earlier "1,201–1,265 words" lessons were not reread in this pass.
- The 6 claims from the brief marked unsure (Lascaux dating, 1918 flu toll,
  viral type count, Mohenjo-daro population, Kalinga casualties, Betelgeuse
  distance) are recorded in `docs/CLAIMS_TO_VERIFY.md` and the lesson text
  hedges them; they were not re-verified in this pass.

## Decisions made without asking

- The brief's counts (15 baseline, 133 debt, 25 new lessons) did not match the
  repository. The rewrite follows the real baseline.
- Where a stub overlapped a longer lesson elsewhere, the stub was rewritten as
  its own treatment of the topic, not deleted.
- An existing chemistry test checks for certain exact strings; the rewritten
  lessons keep those strings where needed.
