# VELORA hardening audit

Date: 31 December 2026. Branch: `fix/hardening-audit` (from `main` at
`0c7478c`). No deploy, no hosted Supabase change, no Vercel change.

## Phase 0 — repository state

- `main` was the newest branch and matched `origin/main` (`0c7478c`).
- Local uncommitted work was preserved and finished, not discarded:
  `docs/LIMITATIONS.md`, `src/games/QuantumQuiz.js`, and
  `src/data/contentRewrites/` (7 files, including a syntax error in
  `modernism.js`).
- Open PRs (#6, #7, #8, #9, #14, #16, #21) are older content/design branches.
  They are behind `main` and were not modified.
- Docker is not available on this machine, so local Supabase auth flows are
  **unverified** (a fixture is not proof). No hosted service was touched.
- `pages.yml` is `workflow_dispatch` only. Vercel auto-deploy from `main`
  could not be ruled out, so work was pushed to a feature branch and not merged
  into `main`.
- Secret scan of the tracked tree and full git history found variable **names**
  in docs and SQL grants, but no live key value. `build/` contains no
  `sk-ant-`, `service_role` or server-only env names.

## Issues found and status

Status: **FIXED** = change made and checked in this session; **OPEN** = not
done; **BLOCKED** = needs an owner action or a service not available here;
**UNVERIFIED** = code exists but was not exercised.

| ID | Sev | Issue | Reproduce | File | Status |
| --- | --- | --- | --- | --- | --- |
| A1 | High | Untracked `modernism.js` had raw double quotes inside double-quoted strings, breaking `tsc` and the build. | `npm run typecheck` before the fix reported TS1005 on lines 11, 31, 35. | `src/data/contentRewrites/modernism.js` | FIXED — quotes escaped; `npm run typecheck` passes. |
| A2 | High | Quiz missed-question list stored the deck position, not the source question. A category round then showed wrong questions in review/practice. Also an unnecessary hook dependency. | Play a category round, miss a question, open review. | `src/games/QuantumQuiz.js` | FIXED — stores `questionIndex`; stale dep removed; `QuantumQuiz.test.jsx` passes (42 focused tests total). |
| A3 | Medium | `lessonBackpropagation.js` had a sparse-array comma and a section object placed inside `connections`. | `npm run lint:all` failed with `no-sparse-arrays`. | `src/data/lessonBackpropagation.js` | FIXED — section moved into `sections`; lint passes. |
| A4 | Low | `lessonNLP.js` had 8 unnecessary escaped quotes. | `npm run lint:all` warnings. | `src/data/lessonNLP.js` | FIXED — escapes removed; lint passes. |
| A5 | High | Shared auth helper accepted the public anon key as a bearer token. | Send `Authorization: Bearer <anon key>` to `/api/minds-chat` or `/api/languages-chat`. | `api/lib/auth.js` | FIXED — rejected as `invalid` before any Supabase call; regression test added. |
| A6 | High | Any loopback origin was allowed even in production. | In production, send `Origin: http://localhost:3000`; CORS allowed it. | `api/lib/auth.js` | FIXED — loopback only when `NODE_ENV !== 'production'`; regression test added. |
| A7 | High | `/api/languages-chat` had no quota, did not release idempotency keys on failure, and had no body-size cap. | Send repeated language bot requests with quota exhausted; model was still called. | `api/languages-chat.js` | FIXED — `consumeQuota` before model, idempotency released on failure, `bodyTooLarge` returns 413. Tests in `api/languages-chat.test.js` prove guards run before `streamChat`. |
| A8 | Medium | `/api/minds-chat` had no raw body-size cap before parsing. | POST a body over 64 KB. | `api/minds-chat.js` | FIXED — rejects with 413 before auth/model. |
| A9 | High | Error fallback showed raw error text and component stack, and recovery was reload-only. | Throw in a child component. | `src/components/ErrorBoundary.js` | FIXED — no stack rendered, "Try again" remounts children. Tests added. |
| A10 | High | Only one app-level error boundary existed; one broken feature could blank the app. | Make any route module throw. | `src/App.js` | FIXED — every route is wrapped in its own `FeatureBoundary`; boundary resets on navigation. |
| A11 | Medium | New language quota env names were missing from env drift docs. | `npm run test:env` failed with 9 failures. | `.env.example`, `docs/MERGE_CHECKLIST.md` | FIXED — variables listed; `npm run test:env` passes. |
| A12 | Medium | Storage reads are versioned and wrapped, but not every key is schema-validated with Zod on read. | Write a malformed-but-JSON payload into a key; domain code may accept partial data. | `src/utils/storage.js` and callers | FIXED — every registered key and runtime key family has a Zod schema; invalid reads return the fallback and keep the raw value on disk. Regression tests in `storageRegistry.test.js`; evidence in `docs/AUDIT-ROUND-2.md`. |
| A13 | Medium | `npm audit --omit=dev` reports 47 findings (1 critical, 26 high) mostly in CRA build tooling and router/zod advisories. | `npm audit --omit=dev` | `package-lock.json` | CLASSIFIED — none are user-reachable in this client-only app: router advisories need attacker-controlled redirects/SSR, zod needs oversized constrained collections, and the rest are CRA build/dev tooling not shipped in `build/`. Breaking upgrades (CRA migration, router 7, zod 4) still need an owner decision; no `--force` used. Details in `docs/AUDIT-ROUND-2.md`. |
| A14 | High | Live accounts (signup, login, reset, expired session, duplicate email, refresh) not tested against a real Supabase or Docker instance. | Run against local Supabase; Docker unavailable here. | `src/auth/*`, `supabase/*` | BLOCKED — unverified; fixture tests are not proof. |
| A15 | High | Full manual click-through of every route/control on desktop and 360px in a real browser was not run this session. | Run browser audits with Chrome and the fixture build. | `scripts/*` | TESTED — feature map, map-driven Chrome crawler at 1440/360, attack suite, Minds fake-model suite and fixture flows are recorded in `docs/AUDIT-ROUND-2.md` and `docs/evidence/`. Real hosted-Supabase accounts remain A14. |
| A16 | Low | Languages feature routes are hidden by default (`FEATURES.languages = false`). | Visit `/languages`; falls through to 404. | `src/config/features.js`, `src/App.js` | Known state — routes still exist and are boundary-wrapped when enabled; not changed. |
| A17 | Low | Secrets scan of history: only variable names and fixtures found; no live key detected. | `git log --all -p` scan. | repo history | PASS — if any key exists in local `.env` it is git-ignored and must still be rotated if shared. |

## Checks run this session

| Command | Result |
| --- | --- |
| `npm run test:api` | PASS — 12 suites, 65 tests |
| `npm run lint:all` | PASS — 0 warnings, 0 errors |
| `npm run typecheck` | PASS |
| `npm run build` | PASS |
| `npm run test:env` | PASS — 27 vars (round 2 rerun) |
| Focused Jest (`ErrorBoundary`, `App.test`, `QuantumQuiz`, `Quiz`) | PASS — 3 suites, 42 tests |
| Secret scan of `build/` | PASS — no secret markers or server-only env names |
| `git log --all -p` secret scan | PASS — names only, no live key |
| `npm audit --omit=dev` | 47 findings (classified in `docs/AUDIT-ROUND-2.md`) |
| Browser round 2 | See `docs/AUDIT-ROUND-2.md` and `docs/evidence/` |

## Owner steps still needed

1. If any API keys were ever shared or committed elsewhere, rotate them.
   Rotate anything in local `.env` that was copied to another machine.
2. Test accounts against a real local Supabase (Docker) or a staging project:
   signup, email confirmation, login, logout, password reset, wrong password,
   duplicate email, expired session, refresh while signed in.
3. Run the browser audits on a machine with Chrome:
   `npm run test:ui`, `npm run test:journey`, `npm run test:axe`,
   `npm run test:layout` (desktop and 360/375), and check `/Velora` deep-link
   refresh and back/forward.
4. Decide on dependency upgrades (CRA migration, react-router 7, zod 4).
5. Decide whether to merge `fix/hardening-audit` into `main`; confirm first
   that Vercel does not auto-deploy `main`.
