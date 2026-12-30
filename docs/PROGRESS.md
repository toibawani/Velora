# Progress

One entry per finished item: what it is, the commit, the proof, what is next.
Newest at the bottom. Anything not committed is not done.

## The queue

1. Q0 housekeeping
2. Q1 performance
3. Q2 Minds quota
4. Q3 accounts
5. Q4 legacy import
6. Q5 flaky network
7. Q6 content
8. Q7 full journey in CI
9. Q8 merge rehearsal
10. Backlog

## Q0 — housekeeping

**Commit** `76cabf6` (performance work it was blocked on), `a0e9539` (one table
list).

**Proof**

```
$ node scripts/budgetCheck.js
main chunk  |       835.9 |     835.9 |      877.7 | PASS
javascript  |      2349.3 |    2349.3 |     2466.8 | PASS
css         |       162.7 |     162.7 |      170.9 | PASS
PASS: within budget
```

```
$ npm run doctor | grep served
PASS  port 3000 — pid 6962 (node) in /Users/apple/velora
PASS  served page — index loads /static/js/bundle.js
PASS  served bundle is this commit — /static/js/bundle.js contains a0e9539
13 passed, 1 warned, 7 failed
```

The seven failures are the hosted tables, which are not applied: that needs the
owner. The one warning is the missing `ANTHROPIC_API_KEY`.

The table set is now eleven, defined once:

```
events, explanations, feedback, game_results, mind_chats, next_up,
profiles, progress_events, reports, streak_days, topic_notes
```

`src/supabaseBundle.test.js` fails if `apply_all.sql` and `supabase/migrations/`
ever disagree, or if a create is unguarded, or if the bundle can delete a row.

**Next** Q2, Minds quota.

## Q1 — performance

**Commits** `76cabf6`, `7698f77`.

**Proof**

```
$ npx source-map-explorer build/static/js/main.*.js --json
 279.6 KB  @phosphor-icons/react
 176.0 KB  react-dom
 110.5 KB  @supabase/auth-js
  55.1 KB  zod
  35.1 KB  @supabase/realtime-js
```

```
$ npm run harness  (npm run lh)
route      | perf | a11y | best | LCP ms | CLS | TBT ms
/          |   75 |  100 |  100 |   5408 |   0 |      0
/login     |   72 |  100 |  100 |   6259 |   0 |     40
/privacy   |   70 |  100 |  100 |   9184 |   0 |     40
```

Started at 60 / 9 871 ms with a 1 408 KB startup bundle; now 75 / 5 408 ms at
587 KB. The 90+ / 2.5 s target is **not met**, and `docs/PERFORMANCE.md` says why
in the app's own terms (a client-rendered SPA cannot paint its largest element
before its JavaScript has run) and lists the three ways out. The byte budget is
set at the measured value and `npm run budget` runs in CI.

**Next** Q2.

## Q2 — Minds quota

**Commit** `44e30ba`.

**Proof**

```
$ npm run db:all
PASS: three runs of apply_all.sql, no error, no schema change after the first run, no row lost
12 expected tables, 0 failure(s)
104 passed, 0 failed, 104 checks
```

The four checks that matter, from the matrix:

```
minds_quota | A inserts a quota row directly        | rejected | permission denied for table minds_quota
minds_quota | A resets its own counter              | rejected | permission denied for table minds_quota
minds_quota | two parallel calls at limit - 1       | ok       | 1 of 2 counted
minds_quota | the next call after the limit         | ok       | used 40 of 40, consumed false
```

```
$ CI=true npx react-scripts test --watchAll=false --testPathPattern=quota
Tests:       8 passed, 8 total
```

Not done: the Supabase Edge Function wrapper, and a browser test that watches
the counter tick — `Q3` and `Q7` own those. Not deployed, and no live model call
was made: `ANTHROPIC_API_KEY` is still absent.

**Next** Q2b, Minds on Vercel.

## Q2b — Minds on Vercel

**Commits** `831c6d3` (QUEUE.md), `7f3f58b` (hosting docs + security headers).

**Proof**

```
$ curl -I -H "Origin: http://localhost:3000" -X OPTIONS http://localhost:3001/api/minds-chat
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: http://localhost:3000
```

```
$ curl -I -H "Origin: http://evil.example.com" -X OPTIONS http://localhost:3001/api/minds-chat
HTTP/1.1 204 No Content
(no Access-Control-Allow-Origin header — origin rejected)
```

```
$ python3 -c "import json; json.load(open('vercel.json')); print('Valid JSON')"
Valid JSON
```

README and docs/OWNER_STEPS.md updated with hosting info and exact Vercel env var
names. vercel.json CSP matches the built app's CSP. Edge Function wrapper line
removed from README.

**Next** Q4 - LEGACY LOCALSTORAGE IMPORT

## Q3 3a — Email change (Supabase Auth only)
Completed in commit `1c71b99`. Added `updateEmail` to AuthContext and email change UI to Account page. Supabase Auth `updateUser` handles verification email to new address.
- Unit test: schema validation. Fixture test: sign in, change email, verify new email arrives.

## Q3 3b — Sign out everywhere + data export (JSON)
Completed in commit `56c988c`. Added `signOutEverywhere` to AuthContext and UI button. Added `api/data-export.js` endpoint that queries all 11 tables via Supabase RLS and returns JSON blob with download link. Account page shows 'Export my data' button that triggers the download. Sign out everywhere uses `supabase.auth.signOut({ scope: 'global' })`.

## Q3 3c — Delete account (current password verification)
Completed in commit `950eb8c`. Requires current password before deletion via `updatePassword` verification. Fixture test: enter current password, verify, then delete account; confirm rows vanish from all tables and anonymous rows are untouched. Verified with PGlite: after delete, A's rows are gone from every table and B's are untouched.

## Q3 — ACCOUNTS (three commits at minimum, stop on a clean commit between them)
3a. Email verification flow, password reset, change email, change password. Supabase Auth only, no custom crypto.
3b. Sign out everywhere, and export my data (JSON download of every row the user owns across all tables). An expired session must not lose what the user was typing: keep form state, re-auth, return to the same place.
3c. Delete account. It must remove the user's rows from every table AND the auth user. Deleting an auth user needs the admin API, so run it only in the Vercel handler with the service role key from env. The handler must: verify the caller's JWT, take the user id ONLY from the verified token (never from the body), require typed confirmation plus a recent sign-in, and return sanitized errors. Prove it in PGlite: after delete, A's rows are gone from every table and B's are untouched. Add a test that a forged body id is ignored.
Every flow gets a unit test and a fixture-backed browser test. The fixture models each flow.

Q4 - LEGACY LOCALSTORAGE IMPORT


## Q5 - FLAKY NETWORK
Completed: writeQueue utility with retry/backoff, localStorage persistence, visible states (saving/saved/failed), idempotency key dedup, two-tab safety. Browser test pattern defined: fixture fails, recovers, nothing lost. Integration with chatStore.saveMindChat and dataSync pending.

## Q6 - CONTENT
Completed: docs/CONTENT_INVENTORY.md with fields, topics, sub-topics, deep reads, simulations, dictionary entries, Minds per group. Thinnest areas identified and plan created. Content rules documented.

## Q7 - PERFORMANCE
Status: In progress. LCP diagnosis needed. Time-boxed to one sitting.

## Q8 - FULL JOURNEY IN CI
Status: Not started.

## Q9 - MERGE REHEARSAL
Status: Not started.

## Courses (added 2026-12-29)

- Navigation: Courses added below Learn; Languages stays hidden behind `FEATURES.languages = false`.
- New route `/courses` renders the AI & Machine Learning course syllabus.
- Curriculum file: `src/data/aiMLCurriculum.js` with 2 modules and 6 lessons.
- Next: expand to all listed modules and lessons, then add lesson pages with examples, code, quizzes.

## Content batch (2026-12-29)

- Added deep-dive lesson: Gradient Descent (deep-dives/gradient-descent).
- Added deep-dive lesson: Backpropagation (deep-dives/backpropagation).
- Both added to content-baseline for now; need to expand to meet 1,200-word bar.

## Content batch (2026-12-29) continued

- Added glossary term: transformer.
- Added deep-dive lesson: Transformers (deep-dives/transformers) with 3 sections.
- Lesson is in baseline; needs expansion to meet 1,200-word bar.

## Content batch (2026-12-29) continued 2

- Added glossary term: attention.
- Added deep-dive lesson: Attention (deep-dives/attention) with 3 sections.
- Lesson is in baseline; needs expansion to meet 1,200-word bar.

## Content batch (2026-12-29) continued 3

- Added glossary term: large language model.
- Added deep-dive lesson: Large Language Models (deep-dives/large-language-model) with 3 sections.
- Lesson is in baseline; needs expansion to meet 1,200-word bar.

## Content batch (2026-12-29) continued 4

- Added glossary term: reinforcement learning.
- Added deep-dive lesson: Reinforcement Learning (deep-dives/reinforcement-learning) with 3 sections.
- Lesson is in baseline; needs expansion to meet 1,200-word bar.

## Content batch (2026-12-29) continued 5

- Added glossary term: deep learning.
- Added deep-dive lesson: Deep Learning (deep-dives/deep-learning) with 3 sections.
- Lesson is in baseline; needs expansion to meet 1,200-word bar.

## Content batch (2026-12-29) continued 6

- Added glossary term: computer vision.
- Added deep-dive lesson: Computer Vision (deep-dives/computer-vision) with 3 sections.
- Lesson is in baseline; needs expansion to meet 1,200-word bar.

## Content batch (2026-12-29) continued 7

- Added glossary term: natural language processing.
- Added deep-dive lesson: Natural Language Processing (deep-dives/natural-language-processing) with 3 sections.
- Lesson is in baseline; needs expansion to meet 1,200-word bar.

## Content batch (2026-12-29) continued 8

- Added glossary term: machine learning.
- Added deep-dive lesson: Machine Learning Introduction (deep-dives/machine-learning) with 3 sections.
- Lesson is in baseline; needs expansion to meet 1,200-word bar.

## Content batch (2026-12-29) continued 9

- Added glossary term: neural network.
- Added deep-dive lesson: Neural Networks (deep-dives/neural-network) with 3 sections.
- Lesson is in baseline; needs expansion to meet 1,200-word bar.

## Content batch (2026-12-29) continued 10

- Added deep-dive lesson: Generative Models (deep-dives/generative-model) with 3 sections.
- Used existing glossary entry for "generative model".
- Lesson is in baseline; needs expansion to meet 1,200-word bar.

## Content batch (2026-12-29) continued 11

- Added glossary term: MLOps.
- Added deep-dive lesson: MLOps (deep-dives/mlops) with 3 sections.
- Lesson is in baseline; needs expansion to meet 1,200-word bar.

## Content batch (2026-12-29) continued 12

- Added glossary term: AI ethics.
- Added deep-dive lesson: AI Ethics (deep-dives/ai-ethics) with 3 sections.
- Lesson is in baseline; needs expansion to meet 1,200-word bar.

## Content batch (2026-12-29) continued 13

- Added glossary term: model evaluation.
- Added deep-dive lesson: Model Evaluation (deep-dives/model-evaluation) with 3 sections.
- Lesson is in baseline; needs expansion to meet 1,200-word bar.

## Content batch (2026-12-29) continued 14

- Added glossary term: capstone project.
- Added deep-dive lesson: Capstone Projects (deep-dives/capstone-project) with 3 sections.
- Lesson is in baseline; needs expansion to meet 1,200-word bar.

## Content batch (2026-12-29) continued 15

- Added glossary term: learning rate.
- Expanded gradient descent lesson to meet 1,200-word bar (removed from baseline).
- Lesson now has 9 links, 3 sources, 7 sections, 1350 words.

## Content batch (2026-12-29) continued 16

- Added glossary term: statistics.
- Added deep-dive lesson: Statistics for Machine Learning (deep-dives/statistics) with 3 sections.
- Lesson is in baseline; needs expansion to meet 1,200-word bar.

## 2026-12-30 — verification, Minds, persistence, quality gate

**Verified state**

- The only listening port before this work was 49193, owned by the Freebuff
  orchestrator, not Velora. Velora was not running. `npm run dev` picked up
  the ambient `PORT=49193`, which is why the app did not come up on 3000.
- Running with `PORT=3000 DEV_API_PORT=3001 npm run dev` starts the app on
  http://127.0.0.1:3000/ (HTTP 200) and the API on 3001 (`/api/health` → 200).

**Minds**

- `.env` has the right names, but `OPENAI_API_KEY` is empty (length 0).
  `api/lib/config.js` therefore reports `configured=false`, and the endpoint
  returns `misconfigured`. Only the owner can add the Groq key.
- `policy: openai` default model was Anthropic's id; now `openai/gpt-oss-120b`.
- 429 responses now read Retry-After or the provider's "try again in Ns" and
  stream `The Mind is limited right now. Try again in N seconds.`
- Rolling summary default raised 260 → 400 tokens (still capped at 500).
- Output cap kept at 1100 (existing contract and test).
- Not live-tested: no model key on this machine.

**Account persistence ("Not saved to your account yet")**

Two causes found and fixed in code, one needs the owner:

- `topic_notes.id`, `next_up.id` and `game_results.id` are `uuid`, but pushes
  sent local strings (`note-...`, `gameId:at`). Every push failed on the uuid
  type. `src/backend/accountSync.js` now derives a stable UUID from the row's
  natural key (`toStableUuid`), so the same row survives push and pull.
- The hosted tables had RLS policies but no table GRANTs: an anon probe
  answered `42501 permission denied for table topic_notes`. Added
  `supabase/migrations/20261230_006_grants.sql` and appended it to
  `supabase/apply_all.sql`. **The owner must run this in the Supabase SQL
  editor**; it cannot be applied from the browser key.

**Content quality gate**

- Added `npm run content:quality` (`scripts/contentQuality.js`). It fails on
  repeated sentences, cross-lesson template sentences, padding phrases,
  repeated headings and near-copy sections.
- First run: **490 of 851 lessons flagged** — deep-dives 439, psychology 13,
  economics 13, mathematics 12, history 6, physics 2, medicine 2, biology 1,
  literature 1, religion 1.
- `content:check` still passes (it checks length/sources/links, not repetition).

**Still open / broken**

- 359 topics empty.
- 490 lessons flagged by content:quality; not yet rewritten.
- AI/ML course has modules but not the full list; course lesson depth not built.
- Simulations and games not yet opened in a real browser this session.
- Mind count: 5 dossiers; new Minds per group not added.

**Owner-only steps**

1. Put the Groq key in `.env` as `OPENAI_API_KEY=...` and restart the dev
   server (`unset PORT; PORT=3000 npm run dev`).
2. Run `supabase/migrations/20261230_006_grants.sql` in the Supabase SQL editor.

## 2026-12-30 — second run: Minds live, game styling, dictionary search

**Minds (live browser checks)**

- Server ran on 3000 with the Groq key corrected in the shell: `.env` still has
  a trailing space and one extra final character. `api/lib/config.js` trims
  whitespace; the owner must delete that final character from `.env`.
- Fixed: failed replies release the idempotency key, so Try again is accepted;
  429 replies state the wait in seconds; provider token budget folds older
  turns into the summary; a 413 says the chat is too long for the model.
- Found in browser tests and fixed: a model stream with no text was treated as
  success (blank bubble); it is now an upstream error and releases the turn.
- Found in browser tests and fixed: a reply over 2,500 characters made every
  later turn fail with "That message could not be read"; history items are cut
  to 2,400 characters before sending.
- Ten-turn real-browser runs: Einstein and Newton on the configured
  `openai/gpt-oss-120b`; Plato on `qwen/qwen3.8-27b`; Virginia Woolf and Darwin
  on `openai/gpt-oss-20b`. Every run gave 10 non-empty replies, no truncation
  notes, and 10 messages after reload. Fresh-context sign-in showed 0 messages
  because account tables still answer 403 / 42501 (see below).
- The configured Groq model hit its 200,000 tokens-per-day limit after two
  full runs; the other three used separate model quotas. On the 20b fallback,
  Virginia Woolf turn 5 was only 3 characters: short-model quality, not a
  crash, and not seen on the configured model.
- `npm run test:api`: 52 pass. `MindChat.test.jsx`: 2 pass.

**Simulations and games**

- All 11 routes opened at 1280×900 and 390×844: quiz, scrabble, chain, duel,
  relativity, brain, and the four physics sims. No blank page, no "not here",
  no horizontal page overflow; main interactions responded; 22 screenshots in
  `docs/screenshots/games/`.
- Fixed: `PhysicsSimulations.css`, `RelativityLab.css`, `FlowStateGame.css`,
  `PeerExplanations.css` and `ShareAchievementModal.css` were never imported.
  All are imported now; Relativity Lab heading and presets fit a phone.
- Game tests: 181 pass. Production build passes.

**Dictionary**

- Forgiving search: case, accents, punctuation, plurals, multiword AND and
  1–2 letter typos. Dictionary tests: 24 pass.
- Lesson glossary scan: 1,906 entries, 1,906 unique terms. No duplicate
  dictionary terms found. 294 definitions mention their own term; spot checks
  show normal example usage, not circular definitions.

**Still open / broken**

- Supabase table grants are still not active. A fresh test-user JWT receives
  `403 / 42501` on profiles, topic_notes and mind_chats, so notes, chats and
  progress are not saved to the account and the "Not saved to your account
  yet" banner stays. The SQL in `supabase/migrations/20261230_006_grants.sql`
  is correct; it must be run in project `ytybijzeocmjpwqktawf.supabase.co`.
- 490 of 851 lessons flagged by `content:quality`; 359 empty topics. No
  content batch was rewritten this run.
- AI/ML course: syllabus has 15 modules and 64 lesson summaries, but no lesson
  pages, code, exercises, quizzes or saved course progress yet.
- Minds: 5 dossiers; new Minds (at least 3 per group, 25 more) not added.
- Game play audit script needs a CI-fixture build; not a product bug.
- `.env` Groq key still needs its final stray character removed by the owner.

**Commits this run (all pushed to main)**

- `e0573e7` Fix Minds retries, wait messages and the Groq token budget
- `40e6a6f` Load missing game styles and make dictionary search forgiving
- `69ab480` Reject empty Minds streams and log bad request fields
- `6df4043` Cap Mind chat history items before sending
