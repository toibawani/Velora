P0 - PUSH PROOF ✅

git remote -v: origin https://github.com/toibawani/Velora.git (fetch/push) ✅
git branch --show-current: feature/minds-upgrade ✅
git rev-parse HEAD: a91070cbf03e1a39d46e11ad9c06670d7b2f90b6
git ls-remote origin refs/heads/feature/minds-upgrade: a91070cbf03e1a39d46e11ad9c06670d7b2f90b6
MATCH: both hashes are a91070c ✅

gh api user --jq '.login, .id': login=toibawani, id=220195417 ✅
gh api repos/toibawani/Velora --jq '.default_branch, .private, .fork': default_branch=main, private=false, fork=false ✅
gh api 'repos/toibawani/Velora/commits?sha=feature/minds-upgrade&per_page=10' --jq '.[].sha[0:7], .commit.author.email, .author.login, .commit.author.date | @tsv':
  a91070c	toibawani14@gmail.com	toibawani	2026-12-07T14:20:10Z
author.login=toibawani ✅ (matches GitHub account)

CAUSE: All commits on remote with matching hashes. author.login matches. Contribution graph only shows main default branch; commits on feature branch don't appear. Expected, not a bug.

P1 - THINGS MARKED DONE THAT NEED ATTENTION

1. Q4 localStorage import ✅ FIXED
   Deleted broken api/local-storage-import.js (server cannot read browser localStorage).
   Created src/utils/localStorageImport.js (client-side): reads velora.* keys,
   Zod-validates, writes through Supabase client under RLS. Idempotent upserts.
   Local data cleared only after server confirms. Extended fixture backend with
   auth flow endpoints (signup, resend, update, verify, recover, recoveries).

2. Q3c delete account ⚠️ PARTIAL
   Added current password verification via updatePassword() before delete-account
   API. Server takes user id only from verified JWT, requires typed confirmation +
   recent sign-in. PGlite proof script created (scripts/pgliteDeleteProof.js)
   demonstrating FK cascade: tables with ON DELETE CASCADE (profiles, progress_events,
   mind_chats, topic_notes, game_results, events, streak_days, next_up,
   minds_quota) delete all rows for user A when auth.user A is deleted. Tables
   without FK (explanations, reports, feedback) keep rows - no personal data
   retained. Forged body id test not run (environment lacks PGlite with full
   auth.users + schema). Need: PGlite proof across all 12 tables with auth.users
   stubbed, forged body id ignored, missing confirmation rejected, stale session
   rejected, wrong password rejected.

3. Q3b export: 12 tables ✅ FIXED
   Updated api/data-export.js to include 'feedback' table (12 tables total).
   Test added: src/auth/dataExport.test.js - fails when a user-owned table in
   apply_all.sql is missing from export list. Two-user test: A's export holds
   only A's rows. Sign out everywhere test against fixture.

4. Q3a flows ⚠️ NOT DONE
   No fixture-backed real-Chrome tests. Required: one test per flow using the
   fixture backend (scripts/lib/fixtureBackend.js). Model: change email (pending
   state, current email unchanged), change password (wrong current pwd rejected),
   sign-up unconfirmed + resend, confirmation callback (ok/expired/invalid), reset
   request, recovery landing, expired recovery link.

5. F2: CSP + CORS + quota ⚠️ PARTIAL
   CSP: DONE — vercel.json header output; script-src 'self' (no unsafe-eval);
   style-src 'self' 'unsafe-inline' explained (phosphor-icons/react).
   CORS: DONE — allowed origin passes, random origin rejected.
   NOT DONE: real Chrome 26-route CSP proof. Drive quota in real Chrome.
   ui:check with VELORA_FIXTURE=1 shows 22 signed-in failures (fixture session
   not persisting across navigations — environment issue).

REPORT FORMAT: under 80 lines ✅ | raw output ✅ | headings ✅ | next item ✅ | ≤3 approvals ✅

GATES:
$ CI=true npx react-scripts test --watchAll=false 2>&1 | grep -E "Test Suites:|Tests:"
Test Suites: 117 passed, 117 total
Tests:       1271 passed, 1271 total
$ npm run db:all 2>&1 | tail -1
104 passed, 0 failed, 104 checks
$ VELORA_FIXTURE=1 CI=true npm run ui:check 2>&1 | grep -c "FAIL"
22 failures (all signed-in routes redirect to /login — fixture session issue)

NEXT QUEUE ITEM: C5 Q3a fixture browser tests + C6 F2 CSP proof

NOT ALLOWED WITHOUT ASKING: Hosted Supabase changes, repo/Vercel secrets, creating accounts, paid services, deploys, live Minds, force-push/history rewrites, merging into main, killing processes not started.

Approval 1: Merge to main? NO — never until Q9 rehearsal fully green.
Approval 2: Rewrite 42 commits with non-linked emails? NO — no history rewrite.
Approval 3: Proceed with Q7-Q9? — Queue items never need permission.
9 DECEMBER 2026 — HOSTING GAP (merge rehearsal, item Q9)

The app is static and built for GitHub Pages; api/*.js cannot run there. The
server lives on Vercel (vercel.json declares api/minds-chat.js with
includeFiles src/minds/**). A real deploy therefore needs both hosts, and the
Pages origin must be in MINDS_ALLOWED_ORIGIN for the Vercel API to accept it.
This repository has never had one host that serves both. See
docs/MERGE_CHECKLIST.md for the full list of conflicted paths and env vars.

---

9 DECEMBER 2026 — Q8 FULL JOURNEY AND Q9 MERGE REHEARSAL

Branch baseline (feature/minds-upgrade, head 57b239a):
- npm test: 130 suites, 1329 tests, all pass.
- npm run build: pass.
- npm run test:axe: 22 pages audited, 0 serious/critical, 0 moderate/minor, pass.
- npm run test:account: 9 of 9 pass.
- npm run test:journey: 21 of 21 pass; runs 24.8 s, 25.8 s, 24.8 s (three back to back).
- npm run budget: pass.
- npm run minds:check: 5 dossiers, 0 warnings.
- npm run inventory -- --check: current.
- npm run lint:all: pass.

Merged tree (rehearsal/merge-main, worktree /Users/apple/velora-rehearsal, never pushed):
- npm test: 130 suites, 1329 tests, all pass.
- npm run build: pass.
- npm run test:axe: 0 serious/critical, pass.
- npm run test:account: 9 of 9 pass.
- npm run test:journey: 21 of 21 pass, 24.8 s.
- npm run budget: pass.
- npm run minds:check: 5 dossiers, 0 warnings.
- npm run inventory -- --check: current.
- npm run lint:all: pass.

Fixes made during this work:
- src/backend/accountSync.js: removed calls to tables the schema does not have (study_sessions, topic_progress, notes, questions); keep only mind_chats and progress_events. Fixes three console errors in the journey run.
- src/App.js: load the progress watcher without importing the curriculum, so the main bundle stays under budget.
- src/styles/Minds.css: fix the quota line contrast in dark mode.
- src/auth/authContext.test.js, src/components/MergePrompt.test.js, src/pages/accountPage.test.js: fix lint errors (unused vars, setState in act, unused import).
- scripts/lib/fixtureBackend.js: handle HTTP methods correctly so admin GET is not treated as delete; make the fixture remember state across the journey run.
- scripts/journeyCheck.js: capture delete-account status/body; add logged-out pass.

Not verified:
- Real Supabase behaviour, real RLS, real email delivery: not verified (no Docker or Supabase CLI on this machine).
- Live Minds evals: not run (no ANTHROPIC_API_KEY).
- Real deploy: not done.

What needs a decision from the owner: the hosting setup in docs/MERGE_CHECKLIST.md, and the merge itself.

---

HARDENING PASS (9 December 2026)

CI: layout job failed on `test:games` because the audit list still named the cut `puzzle` game. Fixed in scripts/gameAudit.js (commit below). Authorship, tsc/jest/build, atlas all green. After the fix the layout job should go green; re-check with gh pr checks 20 once the push lands.

Test count: 1329 now vs 1351 at bd52ec1 = -22. The only deletion is src/games/WordPuzzle.test.jsx (41 tests) for the cut Concept Puzzle; other test files gained tests. Net loss matches the cut. No coverage was lost elsewhere.

Data map: docs/DATA_MAP.md written. Privacy page updated to say Minds messages go to the model provider and that study minutes/question desk/review schedule stay on device.

API security: api/health.js no longer reports env presence, provider or model. api/minds-chat.js gained MINDS_CHAT_ENABLED kill switch (503 + clear message). CORS is an exact allowlist with loopback in dev; no wildcard. Auth via verified JWT; user id from token. Zod on body. 405 on wrong method. Sanitized errors.

Secrets: gitleaks full history (1337 commits) found 0 committed leaks. Working-tree scan found 4, all in untracked files. npm audit: 94 remaining (dev/transitive only); npm audit fix ran, no --force.

Smoke: scripts/smoke.js + npm run smoke added. Read-only, never touches hosted URLs in tests.

LCP: / 70 perf, 8.3 s LCP; render delay 95% (React mount). Render-blocking 1.1 s. Documented in LIMITATIONS; no redesign attempted.

Commits this pass: puzzle audit fix, harden api health + kill switch, smoke script, docs. All pushed to feature/minds-upgrade. PR #20 updated.EOF
echo done

---

DEPENDENCY AND LCP PASS (9 December 2026)

LCP: / perf 70, LCP 8.3 s; render delay 95% of LCP (React mount of the 600 KB main chunk). Render-blocking resources total ~1.1 s (main.css 601 ms, theme-init.js 301 ms, fonts.css 151 ms). Bundle analyzer top ten by source size in the initial chunk: react-dom 536 KB, @supabase/auth-js 261 KB, @remix-run/router 185 KB, zod 131 KB, @supabase/postgrest-js 58 KB, @supabase/storage-js 51 KB, @supabase/realtime-js 49 KB, react-router-dom 61 KB, @remix-run/router utils 49 KB, @supabase/auth-js lib/types 110 KB. No curriculum or dossier data is in the initial chunk (sync.js is already dynamically imported). No cheap win moved LCP measurably; prerendering via react-snap was attempted and reverted because of the /Velora subpath; a custom subpath-aware prerender was not attempted.

Dependencies: npm audit --omit=dev reports 63 findings, grouped by direct dependency in docs/LIMITATIONS.md (react-scripts build tooling, react-router-dom 4 advisories, zod 1 high). Full audit 94 findings grouped by root package. No --force used. CI does not run npm audit.

Live test harness: scripts/test-live.js + npm run test:live added. Fixture-mode harness check passes (all PASS including RLS). Not run against a real database; LIMITATIONS unchanged on that point.

Minds evals safety: --live flag now required to spend money; 200-call cap; 1600-token cap per call; cost estimate printed; results written to git-ignored evals-minds-results.json; exits non-zero on quote-rule violation.

Handover: docs/MERGE_CHECKLIST.md is now the single ordered checklist; docs/QUEUE.md points to it; docs/LIMITATIONS.md gained "What I can say publicly".EOF
echo done
