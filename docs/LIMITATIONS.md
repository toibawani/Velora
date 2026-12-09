# Limitations

What VELORA does, what it does not do, and what has actually been checked.
This file is the source of truth when README or REPORT sounds more certain.

Status words here mean:

- **Implemented and verified** — the feature exists and a command in this repo
  proves the behaviour that is claimed.
- **Implemented, partly verified** — it exists and is tested, but the test is
  narrower than the claim (a fixture instead of the live service, one browser
  width, one path through a flow).
- **In development** — the code is present but the feature is not finished,
  and the UI says so.
- **Planned** — not built. It may be described in a roadmap, never in the
  product as if it works.
- **Known limitation** — built and working, with a real gap that users can hit.

## Implemented and verified

- **Accounts.** Sign-up with email confirmation, sign-in, sign-out, sign-out
  everywhere, password reset, change password with the current password
  re-checked, change email with the new address pending until confirmed,
  data export, and account deletion that removes the auth user and owned rows.
  Proof: `src/pages/accountPage.test.js`, the server handlers under `api/`, and
  `npm run test:account` in real Chrome against the fixture (below).
- **Server-side authorization.** The delete handler takes the user id from the
  verified JWT, never from the body. RLS is enabled on every user table and
  `db:all` asserts it.
- **Progress without an account.** Learn, reading and practice progress is
  stored locally first, so the app works signed out. Signing in adds devices,
  not access.
- **Stub-free progress.** Planned topics are names, not content. They are
  excluded from progress denominators in Learn and Mastery, and
  `src/screens/LearnProgress.test.js` proves a mixed module reports the real
  ratio.
- **Practice links.** Every practice target under `/practice/games/:gameId`
  renders a game, or a clear "That game is not here" for an id that does not
  exist. `src/pages/GamePage.test.js` mounts every target in
  `practiceLinks.js`, and `scripts/inventory.js` counts the links that point at
  content-bearing lessons.
- **Minds provenance.** Five published dossiers are fact-checked quote by
  quote against primary or scholarly sources. The roster marks them
  `verified: true`; unverified entries are hidden from browse and direct
  links redirect, `graph.test.js` fails on a published unverified Mind, and the
  model prompt refuses to quote a Mind without a source (`isQuotable`).
- **Preset games.** Five preset games (plus three planned) are playable and
  counted from `CLASSIC_GAMES`, so the hub and the maps cannot disagree.
- **Full account journey.** One Chrome test (`npm run test:journey`) walks
  sign-up, email confirmation through the callback, login, Learn drill-down
  (field to topic to sub-topic to lesson), a simulation to a result, a mocked
  Minds chat, data export, delete account, then proves the account is gone:
  login with the same credentials fails and the fixture holds no rows for that
  user. A logged-out pass checks protected routes redirect to login and return
  after login. The fixture remembers state across the run. 21 of 21 checks pass
  in about 25 s. It proves the app plus the API handlers against the fixture;
  it does not prove real Supabase behaviour, real RLS, real email, or the live
  model.

## Implemented, partly verified

- **Browser tests use a fixture, not Supabase.** `scripts/lib/fixtureBackend.js`
  answers Supabase Auth and PostgREST requests with a signed-in
  `fixture-reader@example.com`. That makes the account and layout audits
  offline and deterministic, but it is a model: a fixture can agree with the
  app about a wrong assumption. Real Supabase is only exercised by hand, and
  no run against a hosted project is recorded in this repository.
- **Not verified against a real database.** Docker and the Supabase CLI are not
  installed on this machine, so no local Supabase stack was run and no real
  RLS or delete-account behaviour was checked against Postgres.
- **Account browser tests now cover nine paths, still against the fixture.**
  `npm run test:account` proves a wrong current password is refused, a correct
  one is accepted, a pending email keeps the current address, a reset request
  gives the same answer for any address, resend confirmation is driven, the
  confirmation callback is driven in its three states (ok, expired, invalid),
  and an expired recovery link lands on a readable screen. All nine pass in
  real Chrome against the fixture. They still exercise the fixture, not live
  Supabase.
- **Minds content.** The five published dossiers are verified, but a Mind's
  reply is generated. The prompt requires sources for quotations; it cannot
  make a model incapable of paraphrasing badly. The evals are offline
  (`npm run evals:minds --offline`): they check the dossiers and prompts, not a
  live model's output. No live eval has been run because no provider key is
  available in this environment.
- **Simulations** are simplified models (for example, Newtonian motion with
  fixed steps). They teach the idea; they are not laboratory-grade.
- **Accessibility.** axe-core runs in CI at WCAG 2.2 AA on every public route
  and on protected routes when the fixture is installed, in both themes, and
  fails on serious or critical findings. `ui:check` measures tap targets,
  overflow and focus rings at 360px. Neither replaces a screen reader: no NVDA,
  JAWS or VoiceOver pass has been done.
- **Screenshots** are taken at four widths in the layout audit. They are a
  regression record, not evidence that every interaction works at every size.
- **Merge rehearsal.** `origin/main` was merged into a throwaway worktree
  (`rehearsal/merge-main`, never pushed) and all gates passed on the merged
  tree: Jest 130 suites / 1329 tests, build, axe 0 serious/critical, account
  9/9, journey 21/21, budget, minds:check, inventory. This proves the feature
  branch and main combine cleanly and the combined tree builds and tests. It
  does not prove a real deploy or real Supabase.

## In development

- **Content beyond the finished set.** 96 written lessons exist; 11 are at the
  finished bar in the inventory, 31 of 35 dictionary entries are done, and 441
  topics are empty names. The UI shows an empty or planned topic as such; it
  never fabricates a lesson.
- **Minds catalogue growth.** Beyond the five verified Minds, entries are
  either hidden or explicitly labelled as reconstruction. There is no
  half-published state.

## Planned

- A `sources:check` command that re-requests every source URL in CI. Today the
  9 December 2026 audit is a dated result, not a gate.
- Lighthouse budgets and a signed-in performance run (queue item Q7).

- Service-worker offline reading, real 404/error pages on every route, social
  images (backlog).

## Known limitations

### Sourcing

- Every written lesson carries at least two source entries, and
  `src/data/curriculum.test.js` fails if one is missing. A source entry is a
  label and an `https://` link, not a full citation with page numbers.
- On 9 December 2026 all 284 unique source URLs were requested. 284 returned
  HTTP 200. The audit found 22 dead links (wrong OpenStax section numbers,
  retired SEP entry names, Wikisource titles that do not exist) and they were
  replaced with pages that exist and cover the same material.
- The check is a status check. It proves the page loads. It does not prove that
  every sentence in a lesson is supported by the page, and no line-by-line
  editorial pass has been done.
- **Wikipedia-only lessons: none.** Every written lesson has at least one
  non-Wikipedia source. Wikipedia is still used as a pointer on many lessons,
  and three lessons lost a primary text in the URL repair above and now cite a
  Wikipedia article for the historical claim: Heat (Rumford), Laws of
  Thermodynamics (Clausius, 1850) and Entropy (Clausius, 1865). Those three are
  upgrade debt: a primary or scholarly source should replace the encyclopedia
  article when one is added.

### Quota and errors

- Minds has a daily message quota. At the limit the UI names the reset time;
  it does not queue the message. The counter is driven in tests, but the hosted
  quota has not been observed end to end in this environment.
- API failures are shown as sanitized messages with a retry where retrying can
  work. Provider errors are not shown verbatim, so a support report can say
  "the Mind could not answer" without saying why. That is deliberate.

### Devices and people

- No real-user testing has been done. There is no analytics and no session
  recording; every claim about usability comes from automated checks and from
  reading the code.
- The browser audits run headless Chrome on macOS. Safari, Firefox and real
  phones are unverified.
- Performance numbers are not published yet. The bundle is code-split, but no
  Lighthouse median or field measurement is recorded in this repository.
