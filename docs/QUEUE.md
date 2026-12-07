THE QUEUE

Q2b - MINDS ON VERCEL, FINISH IT PROPERLY
- Write in README and docs/OWNER_STEPS.md exactly where the frontend and where api/* are hosted, and the exact Vercel env var names the owner must set (ANTHROPIC_API_KEY, the Supabase URL and anon key, and SUPABASE_SERVICE_ROLE_KEY only if delete-account needs it). Server-side only, never in the client bundle. Keep the CI grep on dist for sk-ant and service_role.
- CORS: allowed origins are only the real frontend origin(s). Test a preflight from an allowed origin (passes) and from a random origin (rejected). Confirm vercel.json sets security headers and a CSP that matches what the app actually loads. Paste the header output from the built app.
- Drive the quota in a real browser against the fixture: count ticks after a message, and at the limit the UI shows the reset time with no silent failure. Remove the README line that says the Edge Function is missing, since it no longer applies.

Q3 - ACCOUNTS (three commits at minimum, stop on a clean commit between them)
3a. Email verification flow, password reset, change email, change password. Supabase Auth only, no custom crypto.
3b. Sign out everywhere, and export my data (JSON download of every row the user owns across all tables). An expired session must not lose what the user was typing: keep form state, re-auth, return to the same place.
3c. Delete account. It must remove the user's rows from every table AND the auth user. Deleting an auth user needs the admin API, so run it only in the Vercel handler with the service role key from env. The handler must: verify the caller's JWT, take the user id ONLY from the verified token (never from the body), require typed confirmation plus a recent sign-in, and return sanitized errors. Prove it in PGlite: after delete, A's rows are gone from every table and B's are untouched. Add a test that a forged body id is ignored.
Every flow gets a unit test and a fixture-backed browser test. The fixture models each flow.

Q4 - LEGACY LOCALSTORAGE IMPORT
On first sign-in detect legacy local progress, notes and streaks. Offer one-click import. Importing twice must not duplicate (idempotent, keyed). Show what was imported. Don't delete local data until the server write is confirmed. Tests: seeded blob, corrupt blob, double import.

Q5 - FLAKY NETWORK
Writes queue and retry with backoff. Visible states: saving / saved / failed with a retry button. The queue survives a reload. Two tabs never double-send. Browser test: fixture fails, then recovers, and nothing is lost.

Q6 - CONTENT
First commit docs/CONTENT_INVENTORY.md: fields, topics, sub-topics, deep reads, simulations, dictionary entries, and Minds per group (scientists, philosophers, writers and poets, artists and musicians, psychologists, reformers, spiritual thinkers, leaders, mathematicians, explorers, women who changed history). Then a plan with counts, then fill the thinnest areas first, committing every few entries. Hard rules: every factual claim in a deep read has a source. No invented citations or quotes. Where a Mind's words aren't documented, the UI labels them reconstruction. Run the existing evals offline only (never --live). Anything unverifiable is marked uncertain in the UI. Voice: plain, specific, human. No filler openers, no "In today's world", no template rhythm.

Q7 - PERFORMANCE, DIAGNOSE THEN FIX (time-box: one sitting, then move on whatever the result)
- Your LCP of 5.4 s on an 830 KB page is suspicious and /privacy at 1419 KB for a text page is wrong. Before concluding, check: (a) is Lighthouse hitting the production build served WITH gzip or brotli like Vercel does? If not, fix the harness and re-measure. (b) What is the LCP element and what delays it (render-blocking CSS, fonts, JS execution)? Paste the Lighthouse LCP breakdown. (c) Why is /privacy bigger than home? Find it and fix it.
- Then prerender the public routes (/, /login, /privacy, /terms) at build time so they paint before JS, if the build supports it without a new paid service. Self-host fonts with font-display swap and preload only the one used above the fold.
- Add the median-of-3 Lighthouse CI gate from answer 3, and run it signed-in too through the fixture on home, a topic, a deep read, Minds and Dictionary. Targets: perf 90+ mobile and LCP under 2.5 s on / and /login. If unreachable, record the number and the blocker, and set the baseline at the measured value.

Q8 - FULL JOURNEY IN CI
One real-Chrome test against the built app and fixture: sign up, verify email, read a topic, progress saves, add a note, send a Minds message and see the quota tick, go offline and write, come back and see it sync, export data, change password, delete account, confirm the redirect. Fail on any console error or unanswered fixture request. Own CI job. All jobs pass on the pushed head.

Q9 - MERGE REHEARSAL
In a separate worktree, merge origin/main into a new branch integration/main-rehearsal using docs/MERGE_PLAN.md. Resolve all conflicts, regenerate the lockfile with npm 11, run every gate (lint:all, Jest, build, db:all, all browser jobs, the budget and Lighthouse gates). Push it, open a DRAFT PR, and report every conflicting file and what you kept. If everything is fully green, merge PR #19 into feature/velora-accounts and nothing else. If anything is red, don't merge and say what's red.

BACKLOG (when the queue is empty, keep going, one commit each, no asking)
1. Security pass: npm audit with every finding triaged, secret scan over the full git history, dependency review.
2. Error boundaries, a real 404, empty states and loading skeletons on every route, shown in screenshots.
3. SEO and sharing: titles, meta descriptions, canonical, Open Graph images for home, topic and deep read.
4. Offline reading: service worker caching the shell and visited deep reads, tested with the browser offline.
5. README refresh (works / doesn't, Real limits, folder map, commands) and DESIGN_CRITIQUE.md Round 5 with new screenshots.
6. Re-prove 5 random claims from your past reports with fresh commands and paste the output.

STANDING RULES
Security: no hardcoded secrets. No private keys in VITE_, NEXT_PUBLIC_ or REACT_APP_ vars. RLS on every table. Server-side authorization everywhere (no IDOR). No custom crypto or auth. Zod on all input. Sanitized client errors. Strict CORS and security headers.
Git: Conventional Commits, lowercase, short imperative, under 72 chars, atomic. Use the identity the repo hook requires and never bypass a hook. Push every commit. PR body keeps Summary, Key Changes, How to Test.

NOT ALLOWED WITHOUT ASKING
Hosted Supabase changes, repo or Vercel secrets, creating accounts, paid services, deploys, live Minds or --live evals, merging anything except what answer 2 allows, killing processes you didn't start.

REPORT FORMAT
Under 80 lines. Raw command output for every gate, not your summary. Headings: "Done and proven" (command plus output), "Done but not proven", "Not done". Anything you didn't run is "not run". Never relabel a skip as a pass. End with the next queue item and at most 3 yes/no approvals.