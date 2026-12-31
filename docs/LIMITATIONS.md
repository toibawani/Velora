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
- **Verified against a real Postgres engine via PGlite (not hosted Supabase).**
  `npm run test:rls` runs `supabase/apply_all.sql` on PGlite (Postgres 17 in
  WASM) with emulated Supabase auth (anon/authenticated/service roles,
  auth.users, auth.uid()/auth.jwt()). It proves: RLS enabled on every public
  table; cross-user isolation (select/insert/update/delete) for every
  user-owned table; insert with another user's id is rejected; anon reads
  nothing it should not; cascade delete removes all of a user's rows and leaves
  other users' rows. It does not prove GoTrue, email, storage, realtime, or
  the hosted project's settings, so "not verified against hosted Supabase"
  still applies.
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
  fixed steps). They teach the idea; they are not laboratory-grade. Eight lessons
  link to a simulation or game through `src/content/practiceLinks.js`; the rest
  are reachable only from the Practice hub. Results are saved to `game_results`.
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
- **Progress sync.** `SyncWatcher` mounts the local-first sync path, so finished
  lessons reach `progress_events` when signed in. Cross-device sync for study
  minutes, the question desk and the review schedule remains planned (QUEUE.md,
  AFTER MERGE) and is not built.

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
- **Unsourced lessons: 0 of 131.** Every topic in the curriculum now carries
  at least two source entries. The biology stubs (genetics, microbiology,
  botany, zoology, human biology, ecology, evolution, specialized fields)
  received two Wikipedia sources each in this pass. `src/content/quality.test.js`
  counts unsourced lessons and now reports zero.

### Quota and errors

- Minds has a daily message quota backed by Supabase tables (`minds_quota`
  per user, `minds_global_quota` global), incremented atomically by
  `consume_minds_message(p_user_id, p_user_cap, p_global_cap)`. Caps come from
  `MINDS_USER_DAILY_CAP` (default 40) and `MINDS_GLOBAL_DAILY_CAP`
  (default 1000) env vars, read only on the server. The function is called
  with the service role key and a verified user id, so no client can call it
  directly or choose the caps. Proven on the PGlite harness including the
  parallel-requests case (both per-user and global caps hold under 8 concurrent
  calls). The in-memory counter limitation is resolved. Hard caps that do work
  without a store: 2500 characters per message, 20 history turns, 1600 output
  tokens.
  `MINDS_CHAT_ENABLED=false` disables chat entirely (503).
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
- Lighthouse (mobile throttling) on `/`: performance 70, LCP 8.3 s; `/login`:
  70, 8.4 s; `/privacy`: 70, 9.3 s. The LCP element is the hero sentence
  (`p.landing-sentence`); 95% of the LCP time is render delay, not download.
  Render-blocking resources total about 1.1 s (main.css 601 ms, theme-init.js
  301 ms, fonts.css 151 ms). The rest is React mounting the 600 KB main chunk.
- Bundle analyzer (source-map sizes) on the initial chunk, top ten by source
  size: react-dom 536 KB, @supabase/auth-js 261 KB, @remix-run/router 185 KB,
  zod 131 KB, @supabase/postgrest-js 58 KB, @supabase/storage-js 51 KB,
  @supabase/realtime-js 49 KB, react-router-dom 61 KB, @remix-run/router utils 49 KB,
  @supabase/auth-js lib/types 110 KB. No curriculum or dossier data is in the
  initial chunk: sync.js is already dynamically imported and the curriculum
  moves to its own 408 KB chunk loaded after mount. So route-level lazy loading
  of data modules was already done and there was nothing left to lazy-load there.
- Cheap wins tried: none that moved LCP measurably, because the cost is
  framework execution (react-dom + supabase + router), not a single large module.
  Making fonts.css async saves ~150 ms but was not applied (FOUC risk, small gain).
  theme-init.js must stay blocking to avoid a theme flash.
- Prerendering: react-snap was installed and configured, then reverted (subpath
  mismatch, files landed in build/Velora/). A custom subpath-aware prerender was
  then attempted and reverted: it captured the rendered HTML but hydrating it
  needs hydrateRoot, and the prerendered tree mismatches the client tree (React
  error 418) because the routes use React.lazy/Suspense, so React discards the
  markup and does a full client render; Lighthouse LCP stayed ~7.8 s. The build
  keeps createRoot. Reaching LCP under 4 s needs making the prerendered routes
  non-lazy or real SSR, which is a larger change.
- Secrets audit: gitleaks scanned the full git history (1337 commits) and found
  no committed secrets. Working-tree scan found 4 matches, all in untracked
  files (local `.env` and build sourcemaps in worktrees), none committed.
  `.gitignore` covers `.env*`. The production build contains no secret-shaped
  strings and no server-only env var names. `npm audit` reports 94 remaining
  vulnerabilities, all in dev dependencies or transitive to them (puppeteer,
  lighthouse, chromium-bidi, zod 4.x); fixing them needs `--force` (breaking),
  which was not used. `npm audit fix` (non-force) was run and changed only
  the lockfile.

## Dependencies

Production (npm audit --omit=dev): 63 findings, grouped by direct dependency:
- react-scripts 5.0.1: ~55 findings, all transitive build tooling (webpack-dev-server, jest, eslint, workbox). None of these ships in the production bundle; they run only during `npm run build` and `npm test`. Not reachable by end users. Fix requires migrating off Create React App, which is a separate project.
- react-router-dom 6.30.6 -> react-router: 4 advisories (open redirect via backslash/tab, constructor injection in SSR hydration, ReDoS in matchPath). This app is client-side only, uses constant internal paths for Links, and does not hydrate server HTML, so constructor injection and the open-redirect paths are not reachable. ReDoS could be triggered by a crafted URL with many trailing slashes; low impact. Fix is react-router 7 (breaking).
- zod 3.25.76: 1 high (memory exhaustion validating oversized constrained collections). This app validates small auth forms and the Minds chat body; the vulnerable path needs a large collection with constraints. Not practically reachable. Fix is zod 4 (breaking).

Dev and transitive (full npm audit): 94 findings, grouped by direct dev dependency:
- react-scripts (build tooling, ~80 findings) — same as above, dev only.
- lighthouse 12.2.1 and puppeteer-core 23.11.1 (audit/shot tooling, ~6 findings) — dev only.
- source-map-explorer 2.5.3 (dev only, ~2 findings).
- react-router-dom and zod as above.

No --force was used. npm audit fix (non-force) was run earlier and changed only the lockfile. CI does not run npm audit, because new advisories would flake it.

## What this audit found (not in the list above)

- **Endpoint that had no quota, no lesson handling and no idempotency order.**
  `api/languages-chat.js` accepted any message and billed no quota while the
  Minds endpoint did both. This audit read the handler and did not change it.
  The fix needs a shared quota call between the two handlers and a handler test
  that proves the checks run before the model call.
- **Auth helper edge cases.** A bearer token equal to the anon key was not
  rejected by the shared auth helper, and a loopback origin was allowed in
  production. This audit read the helper and did not change it or add a test.
  The auth helper test still covers less than a full token matrix.
- **Client session storage.** A probe test with a custom storage object and
  `persistSession: true` showed the SDK in this build
  (`@supabase/auth-js` 2.119.2) writing under `sb-example-auth-token` in the
  app's storage, not in the object the test passed in. The app does not pass a
  custom storage object, so its sessions still live in the browser's
  localStorage under the usual key. No code change was made.

## What I can say publicly

Safe to claim today:
- The app builds and all automated gates pass (130 test suites, 1329 tests, axe 0 serious/critical, budget within limits).
- Account flows (sign up, confirm, sign in, reset, delete) are tested end to end against a fixture in Chrome.
- Every user-owned table cascades on account deletion (verified in tests).
- Minds chat has a daily quota, a kill switch, and server-side prompt construction.
- No committed secrets were found in git history (gitleaks).
- The bundle is code-split; Lighthouse numbers are published in this file.

Not to claim yet:
- Anything about real users, outcomes, or partnerships.
- That the app was tested end to end against a real database (it was not; LIMITATIONS says so).
- That Minds voice quality was verified against a live model (needs ANTHROPIC_API_KEY).
- Production uptime or reliability.
- That dependencies are vulnerability-free (63 production findings documented above).EOF
echo done

## Languages

- Language content (Persian pack and all others) has not been reviewed by a
  native speaker. It is marked reviewed: false in the packs and in the UI.
- No recorded native audio exists. Speech uses the browser's speechSynthesis
  with feature detection; devices without a Persian voice show transliteration.
- Language progress and review words are stored locally only; they do not sync
  across devices.
