# Velora Redesign Baseline

Recorded: 2026-11-27
Branch: `design-and-content`

## 1. TypeScript (`npx tsc --noEmit`)
- **Result:** Passed (exit code `0`, 0 errors).

## 2. Jest Test Suite (`CI=true npx react-scripts test --watchAll=false`)
- **Test Suites:** `111 passed, 111 total`
- **Tests:** `1336 passed, 1336 total`
- **Snapshots:** `0 total`
- **Duration:** `136.931 s`

## 3. Inventory (`node scripts/by-the-numbers.js`)
- **Atlas Topics:** `572` total across `6` fields and `34` disciplines
  - `116` resolve to a lesson or a deep read (`89` Science, `13` Philosophy, `14` History)
  - `238` resolve to "not written yet" (`99` Science, `75` Philosophy, `64` History)
  - `218` sit in a field with no curriculum (`71` Political Science, `55` Geography, `92` Literature)
- **Dictionary Entries:** `186` total, `186` with a source URL (`biology` 20, `chemistry` 18, `economics` 19, `history` 19, `mathematics` 23, `philosophy` 20, `physics` 25, `political-science` 24, `psychology` 18, `relations` 0)
- **Black Holes:** `8` levels, `61` entries
- **Games & Simulations:** `8` games total (`5` concept games: ConceptScrabble, DefinitionDuel, KnowledgeChain, QuantumQuiz, WordPuzzle; `3` brain games: Connect the Concept, Counterintuitive (True/Myth), Explain It Back (30s Sprint)); `6` simulations (counted separately)
- **CI:** `2` workflows, `5` jobs, `8` checks (`checkContrast.js`, `test:a11y`, `test:atlas-tap`, `test:atlas-topics`, `test:games`, `test:layout`, `test:levels`, `test:naming`)
