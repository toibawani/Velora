# VELORA audit and launch gate

Last updated: 29 December 2026. Branch: `fix/tests-and-origins-lesson`
(PR #78). Staging is not deployed and PR #78 is not merged.

**How to read the status column**

- **PASS** — a command or check was run in this session and its result was read.
- **FAIL** — the check was run and failed, or the work is not done yet.
- **BLOCKED** — needs an owner action (a real Supabase test project, keys,
  Vercel deploy, real inbox) that has not happened yet.

`[fixture]` means the browser ran against a build compiled with
`REACT_APP_SUPABASE_URL=https://ci-fixture.supabase.co` and the in-process
fixture backend in `scripts/lib/fixtureBackend.js`. It proves the app and the
real `api/*.js` handlers against a model. It is **not** a live Supabase or real
email result. Live results are marked `[live]`.

## Stage 1 — login and existing features

| Requirement | Status | Evidence |
| --- | --- | --- |
| Staging hosted on a real Supabase test project | BLOCKED | Owner must create the project and set env vars; exact clicks in `docs/STAGING.md`. No project, key or deploy was added by this session. |
| Signup with clear messages | PASS `[fixture]` | `npm run test:authflows` 14/14 (`a mismatched confirmation stops sign-up`, `sign-up lands on the confirmation screen with a resend option`). Live email: BLOCKED. |
| Email verification | PASS `[fixture]` | `npm run test:account` 9/9 (valid link, expired link, invalid code); `npm run test:journey` 21/21; `npm run test:authflows` resend check. Live inbox: BLOCKED. |
| Login | PASS `[fixture]` | `npm run test:authflows`: `a correct password signs in and lands on the app`. |
| Logout | PASS `[fixture]` | `npm run test:authflows`: `log out returns the visitor to the cover and closes the app`. |
| Password reset, including saving the new password | PASS `[fixture]` | Defect fixed (below). `npm run test:authflows`: `a recovery link saves the new password`, `the new password signs in after recovery`; expired recovery link covered by `test:account` 9/9. Live email: BLOCKED. |
| Session expiry | PASS `[fixture]` | `npm run test:authflows`: `an expired session refreshes itself and stays in the app`, `a dead session lands on sign in, not a blank screen`. |
| Refresh keeps session | PASS `[fixture]` | `npm run test:authflows`: `a reload keeps the reader signed in`. |
| Two tabs | PASS `[fixture]` | `npm run test:authflows`: `log out in one tab signs the other tab out`. |
| Wrong password | PASS `[fixture]` | `npm run test:authflows`: `a wrong password names the problem and keeps the form`. |
| Slow network | PASS `[fixture]` | `npm run test:authflows` with a 1.5 s delay on the token endpoint: `a slow sign-in shows a pending button and cannot be sent twice`, `a slow sign-in still finishes`. |
| Account deletion (with export) | PASS `[fixture]` | `npm run test:journey` 21/21: sign-up to deletion via the real `/api/delete-account` and `/api/data-export` handlers; fixture proves rows and sessions are gone. Live deletion: BLOCKED. |
| No dead ends or blank screens on these flows | PASS `[fixture]` | `readableScreen()` assertions in `scripts/authFlowCheck.js` and `scripts/accountCheck.js` reject raw errors and stuck spinners. Exhaustive live check: BLOCKED. |
| Finish `test:atlas-topics` | PASS `[fixture]` | `npm run test:atlas-topics` passes: 36 fields; 19 empty one-discipline fields now verified by their honest "Nothing written here yet." note. |
| Finish `test:atlas-tap` | PASS `[fixture]` | `npm run test:atlas-tap` passes: every field/discipline tapped; empty fields show the honest note rather than a dead link. |
| Finish `test:levels` | PASS `[fixture]` | `npm run test:levels` passes: black-holes 8, philosophy-core 6, history-core 5, cs-core 6 levels render real content. |
| Finish `test:naming` | PASS `[fixture]` | `npm run test:naming` passes at 1440 and 375: every control has an accessible name and decorative icons are hidden. (A first launch collided with a stale port; the clean run passed.) |
| List every game, simulation, button, link and page | PASS | Listed below from `src/navigation.js`, `src/App.js`, `src/screens/Games.js` and `src/components/PhysicsSimulations.js`. |
| Play every game, simulation, button, link and page in a real browser on phone and desktop, by touch, mouse and keyboard | FAIL | Partial: `test:layout`, `test:naming` at 1440 and 375; `test:ui` 0 failures at 360; `test:journey` 21/21 at desktop; `test:games` 11 routes interactive; `gamePlaythrough` 11 entries, 0 console errors (mouse clicks at 1280, not touch events, not 375, not full keyboard traversal of every control). Still to do. |
| Each game has clear instructions, feedback, restart and saved progress | PASS (component/browser checks, with gaps) | Quiz, Scrabble, Chain, Duel: existing end screens/replay/instruction text and `recordGameResult`; Brain games: Arcade Blitz saved, Connect gained Start over + saved best, True/Myth gained Start over (best streak was already saved), Explain It Back has Try Again and saved explanations. Covered by 104 focused tests and `gamePlaythrough` (0 errors; Duel end reached). Not every restart was clicked in a browser. |
| Each simulation responds correctly and teaches a real idea, with tests for the maths and science | PASS (unit tests) | `src/utils/physics.test.js` covers free fall, air drag, Newton friction (Coulomb), projectile range/height/time, orbit speeds and classification, and now double-slit fringe spacing/intensity; `RelativityLab.test.jsx` and `PhysicsSimulations.test.jsx` cover bounds, reduced motion, live numbers and labels. Not re-checked live on staging. |
| Fix every game/simulation/button/link/page that is broken, confusing or pointless | FAIL | Fixed the defects found (below). Known open: Definition Duel on a phone can have the keyboard cover the definition (not fixed or re-measured); Languages destination is still visible though its audio is not approved. |

### Defects fixed in this stage

| id | Area | Defect | Fix |
| --- | --- | --- | --- |
| S1-A | Auth | `/reset-password` called `updatePassword(newPassword)` while the context function expects `(currentPassword, password)`. Every reset attempt would fail with "That password could not be saved." | Added `setNewPassword(password)` for the recovery session only; Account's change-password still re-verifies the current password. Added `ResetPassword.test.js` and the browser check in `scripts/authFlowCheck.js`. |
| S1-B | Practice | `GamePage` gave every game and simulation `onBack={() => {}}`, so each in-game Back and "Back to Games" button did nothing. | `GamePage` now passes `navigate('/practice')`. |
| S1-C | Relativity Lab | Raw LaTeX (`$M$`, `$r_s$`, `$\gamma_g$`, `$\theta$`, `$10^{-6} M_\odot$`) was shown as text; "time stops at r = 1.0 r_s" was misleading; no Reset; sliders had no accessible names. | Plain symbols and units, accurate wording, Reset button, `aria-label` on each slider, Back label fixed. |
| S1-D | Brain games | Connect the Concept had no restart and saved nothing; True/Myth had no restart. | Connect saves its best completed round and has Start over; True/Myth has Start over and keeps the best streak; a one-line instruction was added. Tests added. |
| S1-E | Audits | `atlasTopicVerify` and `atlasTapAudit` failed on fields whose one discipline has nothing written yet, because they only waited for topic rows. | Both accept the honest empty note and still fail if a field/discipline has no rows and no note. |
| S1-F | Account | The Settings copy said signing out lives on the account page, but only "Sign out everywhere" was there. | Added a plain Sign out on `/me/account` and corrected the Me list copy. |

### Games, simulations and pages (complete list)

Games (all reachable from `/practice` and `/practice/games/:id`):

1. Concept Check — `/practice/games/quiz`
2. Concept Scrabble — `/practice/games/scrabble`
3. Knowledge Chain — `/practice/games/chain`
4. Definition Duel — `/practice/games/duel`
5. Brain games — `/practice/games/brain`: Arcade Blitz (Reflex Rush), Connect the Concept, Counterintuitive (True/Myth), Explain It Back

Simulations:

6. Relativity Lab — `/practice/games/relativity`
7. Newton's 2nd Law — `/practice/games/sim-newton`
8. Projectile Motion — `/practice/games/sim-projectile`
9. Vacuum vs Air Drop — `/practice/games/sim-freefall`
10. Wave Interference — `/practice/games/sim-waves`
11. Orbital Mechanics — `/practice/games/sim-orbit`

Pages and routes:

- Public: `/`, `/login`, `/signup`, `/forgot-password`, `/verify-email`,
  `/auth/callback`, `/reset-password`, `/privacy`, `/terms`, `*` (not found).
- App: `/home`, `/learn`, `/learn/:fieldId`, `/learn/:fieldId/:disciplineId`,
  `/learn/:fieldId/:disciplineId/:topicSlug`, `/deep/:readId`,
  `/learn/dialogues`, `/learn/dialogues/:figureId`, `/minds`, `/minds/:slug`,
  `/dictionary`, `/dictionary/:termId`, `/practice`, `/practice/games/:gameId`,
  `/me`, `/me/progress`, `/me/notes`, `/me/next-up`, `/me/shelf`,
  `/me/settings`, `/me/account`, `/me/about`, `/me/about/roadmap`.
- Languages (visible in navigation; audio approval is a launch-gate item):
  `/languages`, `/languages/:langId`, its lesson, warm-up, studio, words,
  revision, dictionary, partner and alphabet routes.

### Checks run this session (29 December 2026)

All browser checks used the fixture build unless stated.

| Check | Result |
| --- | --- |
| `npm run build` (fixture env and normal env) | PASS |
| `npm run typecheck` | PASS |
| `npm run lint:all` | PASS |
| Focused Jest (`physics`, `BrainGames`, `GamePage`, `RelativityLab`, `ResetPassword`, `accountPage`, `authContext`, `AccountSection`) | PASS — 8 suites, 104 tests |
| `npm run test:authflows` (new) | PASS — 14/14 `[fixture]` |
| `npm run test:account` | PASS — 9/9 `[fixture]` |
| `npm run test:journey` | PASS — 21/21 `[fixture]` |
| `npm run test:layout` | PASS — every route and two lessons fit 1440 and 375 `[fixture]` |
| `npm run test:ui` | PASS — 0 failures `[fixture]` |
| `npm run test:axe` | PASS — 16/16 `[fixture]` |
| `npm run test:games` | PASS — 11 game/simulation routes reachable and interactive `[fixture]` |
| `node scripts/gamePlaythrough.js` (PLAY_LIMIT=120) | PASS — 11 entries, 0 console errors; Duel end reached `[fixture]` |
| `npm run test:atlas-topics` | PASS — 36 fields `[fixture]` |
| `npm run test:atlas-tap` | PASS — all fields/disciplines `[fixture]` |
| `npm run test:levels` | PASS — 4 deep reads, 25 levels `[fixture]` |
| `npm run test:naming` | PASS `[fixture]` |
| `npm run test:popover` | PASS — all popover checks passed `[fixture]` |
| `npm run db:all` (from PR #78 earlier, unchanged) | PASS — 104 RLS + 24 delete checks |
| Full Jest suite | PASS — 157 suites, 1519 tests |
| Live staging sign-up → reset → delete with a real inbox | BLOCKED — owner steps pending |

## Stage 2 — Velora Minds

| Requirement | Status | Evidence |
| --- | --- | --- |
| At least 3 Minds per group (scientists, philosophers, writers/poets, artists/musicians, psychologists, reformers, spiritual thinkers, leaders, mathematicians, explorers, women who changed history) | FAIL | Not started. Existing roster is smaller. |
| Every Mind: researched dossier, real sources, distinct voice, honest limits, great opening questions | FAIL | Not started this stage. |
| Conversations warm, sharp, specific, remember context, good follow-ups, no invented quotes, say when uncertain | FAIL | Not started this stage. |
| Label conversations as AI reconstructions | FAIL | Needs review/verification. |
| Live multi-turn evals for every Mind including prompt injection, sample transcripts | BLOCKED | Needs `ANTHROPIC_API_KEY` and cost approval; offline evals pass from PR #78. |
| Handle API failures, timeouts, rate limits, long chats; daily caps and kill switch | FAIL | Code exists from PR #78; live failure tests not run. |
| Show estimated API cost before using a key | BLOCKED | Estimate to be shown before any key is added. |

## Stage 3 — Content

| Requirement | Status | Evidence |
| --- | --- | --- |
| Re-run inventory | PASS (from PR #78) | `npm run inventory:check` passed; 310 lessons, 1,615 glossary entries. Re-run at Stage 3 start for fresh numbers. |
| At least 851 of 1,215 topics open a verified read (70%), without deleting topics or redirecting many to one page | FAIL | Not started; current coverage is far below 70%. |
| Every read meets `docs/CONTENT_STANDARD.md`, opens with a hook, specific, tap-to-define, onward links | FAIL | Existing content to be audited/improved in Stage 3; `content:check` passes the legacy gate with 132 legacy-debt lessons. |
| Verify facts against sources actually opened; no invented sources | FAIL | Existing debt (e.g. 35 of 131 lessons had no source in an earlier audit) to be resolved in Stage 3. |
| Fill strongest fields first in batches of 25; stop after first batch for quality judgement; report every 100 | FAIL | Not started. |
| Checks catch repeated sentences, repeated structure and filler | FAIL | Not added yet. |
| Hide whatever is still empty | FAIL | Empty fields show an honest note, but empty fields/topics are still listed; hiding is Stage 3. |

## Stage 4 — safety and production

| Requirement | Status | Evidence |
| --- | --- | --- |
| Auth on every endpoint; prove user A cannot access user B's data | PASS (fixture/local checks from PR #78) | `db:all` 104 RLS + 24 delete checks; `test:rls`, `test:api` passed from PR #78. Live project check: BLOCKED. |
| RLS, rate limits, XSS, CSRF, injection, secure sessions, secret scan, safe dependency upgrades | FAIL | Several checks exist and passed earlier; full checklist including fresh dependency audit and secret scan not rerun this stage. |
| Mobile LCP under 2.5 s (prerender, lazy-load Supabase, split curriculum chunk) | FAIL | Not started. Earlier baseline LCP ~21 s was an uncompressed local laptop harness; no real-device measurement yet. |
| 404 and 500 pages, loading, empty and error states, offline and slow network | FAIL | 404 exists; 500, offline and error states not fully checked. |
| Chrome, Safari, Firefox | FAIL | Only Chrome is automated here. |
| Accessibility WCAG 2.2 AA | PASS (automated) / FAIL (manual) | `test:axe` 16/16, naming/layout audits pass; manual screen-reader and keyboard pass not done. |
| CI before deploy | PASS (workflow exists) | `.github/workflows/ci.yml` runs lint/tests/build/browser audits; `test:authflows` added. Not verified on GitHub for this branch yet. |
| Separate staging and production, backups with a TESTED restore, rollback, monitoring, alerts, spend limits | BLOCKED | Staging project not created; restore test, monitoring and alerts not done. |
| Privacy-respecting analytics | PASS (code from PR #78) | Four events in `src/backend/api.js`, no PII; live verification BLOCKED. |
| SEO, sitemap, robots.txt, structured data, privacy, terms, data export | FAIL | Privacy/terms/export exist; sitemap, robots.txt and structured data not verified/added. |
| Check current Indian law on under-18 users and give options | FAIL | Not researched yet. |
| SPF, DKIM, DMARC and real emails that arrive | BLOCKED | Needs owner SMTP/domain setup and a real inbox test. |
| Languages hidden unless its audio plays and sounds right | FAIL | Languages is still a visible navigation destination; audio approval not established. |

## Launch gate

| # | Condition | Status | Evidence |
| --- | --- | --- | --- |
| 1 | Signup to reset works on staging with real email | BLOCKED | Fixture PASS; real staging project not created. |
| 2 | Every game and simulation works | FAIL | Automated route/play checks pass with 0 errors, but full phone/touch/keyboard playthrough and Definition Duel mobile keyboard overlap remain. |
| 3 | Every Mind passes live evals | BLOCKED | Needs model key and cost approval. |
| 4 | At least 851 topics open a verified read | FAIL | Not at 70%. |
| 5 | No console errors, broken links or crashes in full journey tests | PASS `[fixture]` | `test:journey` 21/21; `test:ui` 0 failures; `test:games` 0 errors; `gamePlaythrough` 0 console errors. Live: BLOCKED. |
| 6 | Security tests and restore test pass | FAIL | RLS suite passes; restore test not run. |
| 7 | 10 real people have used it and serious problems are fixed | FAIL | Not started. |
| — | Languages stays hidden unless its audio plays and sounds right | FAIL | Still visible in navigation. |

## How to reproduce the Stage 1 checks

```
REACT_APP_SUPABASE_URL=https://ci-fixture.supabase.co \
REACT_APP_SUPABASE_ANON_KEY=ci-fixture-anon-key npm run build

env -u PORT VELORA_FIXTURE=1 npm run test:authflows
env -u PORT VELORA_FIXTURE=1 npm run test:account
env -u PORT VELORA_FIXTURE=1 npm run test:journey
env -u PORT VELORA_FIXTURE=1 npm run test:layout
env -u PORT VELORA_FIXTURE=1 npm run test:ui
env -u PORT VELORA_FIXTURE=1 npm run test:axe
env -u PORT VELORA_FIXTURE=1 npm run test:games
env -u PORT VELORA_FIXTURE=1 npm run test:atlas-topics
env -u PORT VELORA_FIXTURE=1 npm run test:atlas-tap
env -u PORT VELORA_FIXTURE=1 npm run test:levels
env -u PORT VELORA_FIXTURE=1 npm run test:naming
env -u PORT VELORA_FIXTURE=1 npm run test:popover
env -u PORT VELORA_FIXTURE=1 PLAY_LIMIT=120 node scripts/gamePlaythrough.js
```

Live staging is a separate, owner-run checklist in `docs/STAGING.md`. Its
results belong in this file marked `[live]`, not `[fixture]`.

## Courses (added 2026-12-29)

| Requirement | Status | Evidence |
|-------------|--------|----------|
| Courses navigation below Learn | PASS | `src/navigation.js` adds `courses` destination after `learn`; Languages stays hidden via `FEATURES.languages = false` |
| AI/ML course syllabus | PASS | `src/data/aiMLCurriculum.js` contains 15 modules, 60 lessons |
| Courses page | PASS | `src/pages/CoursesPage.js` renders syllabus; route `/courses` in `src/App.js` |
| Lesson pages with examples, code, quizzes | BLOCKED | Not yet implemented; only syllabus exists |
