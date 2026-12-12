# Persian tutorial — audit and plan

Branch: `feature/persian-tutorial`, cut from `feature/languages` (`40a87b5`), PR into `feature/languages`.

## What exists

- **Course home** (`src/pages/LanguageHome.js`): one hero card, a level badge, four equal buttons
  (Common words, Revision, Dictionary, Partner) and a stats row that reads zero on day one. Units are
  flat `ul` rows with a "Done / N min" label. Nothing says what to do next after lesson 1.
- **Lesson player** (`src/pages/LanguageLesson.js`): every step rendered by one `StepView` with
  Previous/Next. No check, no feedback, no retry, no progress save, no completion screen. Closing the
  tab loses the position. The lesson header is a global-shell page, so navigation competes with the
  lesson.
- **Data**: `src/languages/packs/persian.json`, 7 units, 22 lessons, every lesson `reviewed: false`.
  Validated by Zod (`src/languages/schema.js`) but the step types are `.passthrough()` objects, so a
  broken step is only found at render time. Two shapes exist: legacy `items + exercises` and
  `steps`. Most lessons carry both.
- **Storage**: `src/languages/progress.js` writes `velora_language_progress` (wrapped `{v:1,data}`
  by `src/utils/storage.js`): `{ level, completedLessons[], savedWords[], translitMode }`. Words save
  with a `status` string and an ad-hoc `nextReview`; there is no box, no interval table, no clock.
- **Review**: `wordsDueForReview` filters on `nextReview`; `LanguageRevision` renders a list. There is
  no warm-up session and no way to answer a due word.
- **Audio**: `src/languages/audio.js` uses `speechSynthesis` only, and `availableVoices` **falls back
  to the first four voices on the machine when no `fa` voice exists**. That is a real bug: an English
  voice reads Persian. There is no clip path.
- **No `StreakTracker` exists** in the repo (`grep` finds none), so "days you showed up" is new, not
  reused. `SmartRevision` exists but is a lesson-schedule list for the atlas, with no answer loop and
  no per-word state; it is not compatible with a word-level Leitner box, and forcing it would put
  atlas lessons and Persian words in one schedule. Decision: keep its storage untouched, build the
  word boxes in the languages module, and say so here.
- **Design tokens**: warm parchment, terracotta, Newsreader display, Public Sans UI. `--font-persian`
  is already declared but **Vazirmatn is in `package.json` and not installed** in `node_modules`.
- **Gates**: `npm run lint`, `npm test`, `npm run build`, `npm run budget` (main 601 KB, JS 2.8 MB,
  CSS 176 KB), `npm run test:axe`, `npm run test:journey`, `npm run languages:check`.

## What changes

1. **Persian foundations.** Install the declared `@fontsource-variable/vazirmatn` (Arabic subset,
   `font-display: swap`, imported only by the Languages CSS). `.fa` class: `lang="fa"`, `dir="rtl"`,
   1.3× size, 1.8 line-height, no letter-spacing or text-transform, Latin translit isolated.
   Answer normalisation (kaf/yeh/diacritics/ZWNJ) and a content lint that fails on Arabic lookalikes,
   Arabic-Indic digits and mis-typed ZWNJ. A clip resolver that goes through `PUBLIC_URL`, plus
   `scripts/audio-manifest.js` listing every word without a recording in `docs/AUDIO_TODO.md`.
   Persian TTS is used only when a real `fa`/`fa-IR` voice exists; otherwise the UI says audio is
   missing instead of reading Persian with an English voice.
2. **Exercise engine.** A Zod discriminated union in `src/languages/steps/schema.js`, one component per
   type, a pure `checkStep()` and a retry queue that re-appends a miss up to two times. Word ids are
   stable: a pack-level `lexicon` generated from items plus inline step words.
3. **Lesson player.** New route `/languages/persian/lessons/:lessonId` **outside** `AppShell` (focus
   mode), lazy-loaded. Start screen with can-do, 10–16 steps, sticky Check/Continue bar, feedback
   panel with a one-line reason, "I don't know", keyboard 1–4/Enter/Space, aria-live, resume from
   storage at step N, completion screen with the word set, "Can you now …?" and a next action.
4. **Content.** All 22 lessons converted to the new union by a deterministic generator
   (`scripts/build-persian-tutorial-steps.mjs`) that only recombines words and phrases already in the
   pack. Distractors come from the pack. Units 1–4 fully exercised; Units 5–7 get `read-story` and the
   script units get `letter-spot`/`letter-join`.
5. **Course home.** One primary action, one quiet number line, warm-up card when words are due, a
   continuous path with collapsible chapters, Persian numerals, an emblem per chapter, one "Up next"
   lesson, ink-fill mastery, 640 px column, skeleton while loading, disclosure at the foot.
6. **Your words + warm-up.** A `Your words` screen (replaces Common words) with due/solid/all
   filters, and a 10-item warm-up built from the same exercise components using Leitner boxes
   (0, 1, 3, 7, 21 days).
7. **Habit.** Three honest numbers, 14 dots for days you showed up, a 5/10/15 minute goal that only
   changes copy, an optional sound setting (off by default).

## Build order

Audit doc → Persian foundations → engine + components → player → content conversion → home →
Your words + warm-up → polish and gates. Each step: commit, push, run the gates.

## Risks

- **Scope.** 22 lessons × 12 steps is a large content job. The generator reuses pack content only,
  so it cannot invent wrong Persian, but generated distractors still need the native review listed in
  `docs/PERSIAN_REVIEW.md`.
- **Generated steps can look repetitive.** Mitigated by a per-unit type template and a shuffle seeded
  from the lesson id; the type mix limiter is enforced by the content lint.
- **No Persian TTS and no clips on this machine.** Audio buttons will be honest and quiet rather than
  wrong; recording is tracked in `docs/AUDIO_TODO.md`.
- **Moving the lesson route out of `AppShell`** touches routing; `npm run test:journey` covers the
  signed-in paths, and the old `/lesson/` URL keeps working as a redirect.
- **Budget.** New CSS and exercise components grow the CSS chunk. Everything new is lazy-loaded per
  route; measure before and after with `npm run budget`.

## Second pass: teaching first

The first build passed its gates and taught too little. `docs/LEARNER_AUDIT.md`
records the audit: average teacher score 1.7/5, 17 listening steps with no sound,
stories translated line by line, and six lessons with no words of their own. This
pass changes the teaching, not the shell:

- **Notice, then produce.** A new `notice` step shows two or three words with
  their transliteration and meaning. Every lesson now opens with one, then asks
  for the words back: `spell` (loose letters, with wrong letters in the tray),
  `tile-build`, `letter-join`, and `type-in` with an on-screen Persian keyboard
  in the last three units.
- **Six words per lesson, a third of steps produced.** A content gate fails the
  build if a lesson teaches fewer than six words or asks for production in fewer
  than a third of its steps. Words are drawn only from the lesson's own text.
- **Lessons 1 and 2 are written by hand** around the pattern: notice, why,
  recognise, produce, recall.
- **Distractors share the answer's size and kind**, and every read-pick answer
  position is spread; the first slot holds 18 of 67 answers, not 32.
- **Letter-join can spell words with repeated letters** (ممنون, نان).
- **Feedback names what was picked** and only promises a return when the step
  really will come back. A "Flag this step" link copies one line for testers.
- **Audio**: see `docs/AUDIO_SPOTCHECK.md` and `docs/AUDIO_TODO.md`.

## Outcome

Built as planned, with three deviations, all stated plainly:

- **Trace is a canvas with a faint model**, but it is self-checked ("I traced it"), not auto-graded, as the brief asks. The on-screen Persian keyboard, recording (`say-it`) and the "I already read Arabic script" skip test were not built; they are stretch items and the session ran out before them.
- **Read-story glosses whole lines, not single words.** The pack stores a line and its English, not per-word glosses, and inventing glosses would mean inventing Persian. Tapping a line shows its meaning; nothing is saved to Your words from a story.
- **SmartRevision was not reused.** It schedules atlas lessons, not words, and has no answer loop. The word boxes live in `velora_language_tutor`, migrated from the old `velora_language_progress` once.

Numbers from the final build: 331 steps across 22 lessons, 159 synthetic clips,
main chunk 582 KB, CSS 207 KB. Scores before 1.7, after 2.8 (see
`docs/LEARNER_AUDIT.md`). Not built: unit checkpoints, word-level story glosses,
the reviewer page, recording, and the script skip test.
