# Velora

**A reference book for curious people. 116 of its 572 topics have a lesson or a
deep read behind them. The other 456 say so.**

Flagship subject: Black holes, eight levels and sixty-one entries from the big
picture to the frontier. Other subjects are growing; their counts are below.

## If you have 60 seconds

1. Open **[toibawani.github.io/Velora](https://toibawani.github.io/Velora/)**.
2. Click **Look around first** if you want the inventory before the app asks for
   a name, or **Start learning** to go straight in. The name stays in your
   browser; there is no email, password or account.
3. On the atlas, the selected topic sits at the top with a **Read the lesson**
   button. Try Gravitation, then tap the dotted word **spacetime** in section 04
   for an inline definition.

![Atlas, then a lesson, then an inline glossary term](docs/images/velora-tour.gif)

Three things that are not the usual demo:

- **Unwritten topics are visible.** The index marks every topic as written or
  "not written yet". Three of the six fields have no curriculum yet and the
  atlas says so instead of opening a placeholder page.
- **No account is required.** All content is in this repository and all state
  is in localStorage. An optional account, in Settings, copies progress to
  another device and submits explanations for review. Nothing is sent anywhere
  until you choose that.
- **The checks are proven to fail.** Each gate was broken on purpose and watched
  going red before it was trusted. See [the case study](docs/CASE-STUDY.md) for
  three of them, with commit hashes.

The full tour, including the parts that are still rough, is in
[docs/CASE-STUDY.md](docs/CASE-STUDY.md). The design choices are in
[docs/DECISIONS.md](docs/DECISIONS.md).

---

## Engineering highlights

Every number here was produced by `node scripts/by-the-numbers.js`, which reads
the data files, compiles the real Atlas resolver, runs jest, and parses the
workflow files. Run it and compare.

| What | Measured value |
|---|---|
| Jest suites / tests | 97 suites, 1,146 tests, all passing |
| Atlas topics with content | 116 of 572 |
| Fields / disciplines | 6 fields, 34 disciplines |
| Dictionary entries | 186, every one with a source URL |
| Black hole deep read | 8 levels, 61 entries |
| Games / simulations | 8 games (5 concept, 3 brain), 6 simulations |
| CI jobs / checks | 5 jobs, 8 checks (7 real-Chrome audits and the contrast gate) |
| Lighthouse, mobile | performance 99, accessibility 100, best practices 100, SEO 100 |
| Lighthouse measured | 18 October 2026, Lighthouse 12.2.1, [docs/lighthouse.json](docs/lighthouse.json) |

```bash
node scripts/by-the-numbers.js        # prints all of the above
./scripts/measure-lighthouse.sh       # re-measures the deployed site
```

The 8 CI checks are not decoration. They drive the built app in real Chrome at
1440 and 375, walk every screen, open real lessons (not only screens), open and
play every game, probe every atlas field, verify every black hole level, and
fail on a console error. The contrast gate composites the design tokens and
fails below WCAG AA.

The rule for new content: a written subject's first lesson is added to
`LESSONS` in `scripts/layoutCheck.js` in the same commit that writes it.
`src/auditCoverage.test.js` fails if that list stops naming the newest written
subjects, so a subject cannot be published without a 375px measurement.

Two of the suites check the checks: `src/fabricatedScreens.test.js` fails if a
screen prints a number it cannot measure or a person it cannot see, and
`src/auditCoverage.test.js` fails if an audit stops exercising what it claims
to exercise.

---

## What is written, and what is not

The Atlas lists 572 topics across six fields. 116 resolve to a lesson or a deep
read. 238 resolve to "not written yet". The remaining 218 sit in Political
Science, Geography and Literature, which are listed in full with no curriculum
behind them yet.

| Counter | Value |
|---|---|
| Atlas topics (total / written) | 572 / 116 |
| Fields / disciplines | 6 / 34 |
| Dictionary entries | 186, 3 checked against their source |
| Black hole levels | 8 levels, 61 entries |
| Games (concept + brain) | 8 (5 + 3) |
| Simulations | 6 |

The dictionary's `verified` flag is a claim about checking, not about having a
link. An entry earns it only after someone opens the listed source, reads the
explanation and example against it, and finds nothing that needs correcting.
Three entries have been through that; the other 183 render "not checked yet" on
the card, and the header states the count. A source URL on its own is not
verification, and the screen no longer presents it as if it were.

### Not done yet

- Political Science, Geography and Literature have no written topics. The
  topics are listed so the gap is visible, not hidden.
- Science, Philosophy and History are partly written. The index shows the exact
  count per field.
- No account is needed. Clearing site data removes this browser's progress; an
  optional account keeps a copy.
- The games play and report; they are content audits, not finished products.

---

## Velora Minds

**Minds** is a section where you talk with a reconstruction of a historical
thinker — Einstein on physics, Marx on capital, Rumi on love — grounded in
their own writings and the historical record. Each Mind has a dossier
(`src/minds/dossiers/<slug>.json`), a roster entry (`src/minds/roster.js`), a
chat at `/minds/<slug>`, and a "Their World" tab with the research behind it.

Adding a Mind is adding one JSON file and moving one line in the roster, then
`npm run minds:check`. Progress and the remaining roster live in
[MINDS_PROGRESS.md](MINDS_PROGRESS.md).

Chat runs through `api/minds-chat.js`, a serverless function that retrieves
the relevant dossier sections (BM25) and streams a reply from the Anthropic
API. It needs `ANTHROPIC_API_KEY` set server-side (see `.env.example`) and a
host that runs `/api/*` functions — the GitHub Pages build serves the app but
cannot execute it, so Minds chat works when the repo is deployed to Vercel
(see `vercel.json`). Without the function, browsing and Their World still work;
sending a message returns a clear "not configured" error.

---

## How to run it

```bash
git clone https://github.com/toibawani/Velora.git
cd velora
npm ci        # needs npm 10, the version that ships with Node 20
npm start
```

`package-lock.json` is generated with npm 10, which is what Node 20 ships. npm
8 refuses the lockfile and npm 11 prunes an entry the runner needs, so a
mismatch looks like a broken repository rather than a version difference. If
`npm ci` fails on a lockfile error, run `npm --version` first; the answer is
usually there.

The app reads its content from files in this repository and needs no
configuration to run. Two optional variables, `REACT_APP_SUPABASE_URL` and
`REACT_APP_SUPABASE_ANON_KEY`, switch the optional account on. Without them the
build is the signed-out app and makes no network calls at all.

To run what CI runs:

```bash
npx tsc --noEmit
CI=true npx react-scripts test --watchAll=false
npm run build
npm run lint
npm run minds:check
node scripts/checkContrast.js
npm run test:layout        # then naming, games, a11y, atlas-topics, atlas-tap, levels
```

The browser audits need Chrome. `scripts/chrome.js` finds it, or set
`CHROME_PATH`.

---

## Stack

- React 19, bundled with Create React App (a bundler I plan to replace; see
  [docs/issues/002-cra-parked-bundler.md](docs/issues/002-cra-parked-bundler.md))
- TypeScript for the data layer, plain JavaScript for the UI
- CSS custom properties for every colour, spacing and type token
- Puppeteer and real Chrome for the audits
- GitHub Actions and GitHub Pages, no other services

---

## The rest of the docs

- [docs/DESIGN.md](docs/DESIGN.md): the visual system — pigment fields, arches, type, motion, print
- [docs/CASE-STUDY.md](docs/CASE-STUDY.md): three real bugs, with hashes and measurements
- [docs/DECISIONS.md](docs/DECISIONS.md): what I chose, what I rejected, and why
- [docs/GOOD-FIRST-ISSUES.md](docs/GOOD-FIRST-ISSUES.md): five open issues in projects I use
- [docs/DEMO-SCRIPT.md](docs/DEMO-SCRIPT.md): the 90-second walkthrough, in plain words

---

## More from me

- GitHub: [github.com/toibawani](https://github.com/toibawani)
- Portfolio: [toibawani.github.io/toiba-portfolio](https://toibawani.github.io/toiba-portfolio/)
- The longer write-up of what broke and why: [docs/CASE-STUDY.md](docs/CASE-STUDY.md)
