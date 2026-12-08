# Defects

Found by using the built app in Chrome, by the audits in `scripts/`, and by
`npm run graph:check`. Severity: S1 broken / data loss / wrong facts / crash;
S2 misleading, inaccessible, dead end, console error; S3 thin, generic,
repetitive; S4 polish.

| id | area | sev | evidence | status | fix |
|----|------|-----|----------|--------|-----|
| D1 | Account | S1 | `npm run build` → `Syntax error: Identifier 'currentPassword' has already been declared. (70:9)` — no production build existed, so every signed-in route redirected to /login in ui:check (22 failures) | closed | 6355900 |
| D2 | Account | S1 | Same commit: `emailSchema` used but never imported, `exportData` defined outside the component calling `setBusy`, two elements shared `id="account-confirm"`, `updatePassword(password, currentPassword)` passed arguments backwards | closed | 6355900 |
| D3 | Account | S3 | Two full "Delete account" sections and two action rows on one page (`id` duplicated) | closed | 6355900 |
| D4 | Sync | S2 | `pullAll()` wrote fetched rows through the local-write listener, so every sign-in queued five snapshot pushes back to the server; outbox grew from pulls, not edits | closed | f1fe1bc |
| D5 | Sync | S2 | A failed `mind_chats` upsert was logged and dropped: the conversation stayed on the device and the account copy silently went stale | closed | f1fe1bc |
| D6 | Sync | S3 | The badge had saving and failed states but never said "saved"; a write that completed looked identical to one that never happened | closed | f1fe1bc |
| D7 | Sync | S2 | `src/utils/writeQueue.js` was a second, unused queue that persisted `execute` functions (JSON drops them, so after a reload every queued write would have been counted as sent) | closed | f1fe1bc |
| D8 | Audits | S2 | atlas-topic and atlas-tap matched `.discipline-tiles a.discipline-tile`, a class the field page no longer has (it renders `.discipline-list a.discipline-row`); the checks reported "no disciplines listed" for four fields that render fine | closed | eb9169a |
| D9 | Content graph | S3 | 26 topic titles appear in more than one discipline (Skepticism, Plato, Indus Valley Civilization, Political Parties…) — each renders as two pages for one idea | open | — |
| D10 | Content | S3 | Written coverage: History disciplines show "0 of 6 written", Literature "0 of 92 written" on the field page; the atlas has 572 topic titles and few reviewed reads | open | — |
| D11 | Dictionary | S3 | 8 of 186 entries are named inside a topic title; the rest have no "appears in" link from any topic | open | — |
| D12 | Minds | S3 | 5 Minds in 5 dossiers, 2 named in a topic title; the roster's planned 11 groups have no dossiers yet | open | — |
| D14 | Dictionary | S4 | Entries filed under "The …" (silk road, cold war) are filed under the significant word, not T — correct, and now asserted so it cannot drift | closed | 5af3aea |
| D13 | Docs | S3 | `docs/CONTENT_INVENTORY.md` was generated from file counts, not content: "Deep reads 0, Simulations 0, Dictionary entries 0, Minds 4" while the app ships 186 dictionary entries and 5 Minds. Replaced by `scripts/inventory.js`, which compiles the data modules and reports every topic's kind, words, parts, sources, links and status; `src/content/inventory.test.js` fails when the committed file is stale | closed | d881a2f |
| D15 | Content | S2 | Inline glossary terms were looked up case-sensitively, so a sentence-initial `{{Historiography}}` or a proper-noun `{{Penrose process}}` rendered as plain text with no control and no error — 8 written links silently dead | closed | 058102c |
| D16 | Content | S2 | 35 of 131 written lessons carry no source at all (every biology lesson among them); the page renders them as reviewed reading. Counted by `quality.test.js`, which prints the number each run | open | — |
| D17 | Games | S3 | No topic in the data names a simulation or a game: `topicsWithSimulation: 0` of 572. The six simulations and five games are reachable only from the Games hub, not from the topic they teach | open | — |
| D18 | Minds | S1 | Mind conversations were cached under `velora.mindchat.<slug>`, outside the storage registry and outside the account namespace, so a second person signing in on the same browser could read the first person’s cached conversation | closed | c37cbbb |
| D19 | Account | S1 | The merge prompt never appeared: sign-in scopes storage to `velora_u<id>_…` before the prompt mounts, so `mergeLocalIntoAccount` read the empty namespaced keys and `needsLocalMerge` returned false. Pre-account notes and progress were unreachable | closed | 97ea5d9 |
| D20 | Account | S2 | `src/utils/localStorageImport.js` read `velora.*` keys, which no part of the app writes (keys are `velora_*`), imported into tables that do not exist in this schema, and was called by nothing. Deleted; the import is now `importLegacyDevice` | closed | 97ea5d9 |

| D21 | Simulations | S1 | The Newton simulation displayed friction as μN but accelerated the cart as if friction were 18% of the applied force, so the number beside the cart and its motion were different physics. Friction is now Coulomb friction, capped at the push, so a push under the static limit produces no acceleration | closed | 86bcaba |
| D22 | Learn | S2 | The lesson-to-game section was hardcoded to one game and rendered only when an `onOpenGame` prop was passed, which no caller passed — it had never appeared in any lesson. Replaced by `src/content/practiceLinks.js` (8 lessons), rendered unconditionally and test-checked against the real game ids | closed | 86bcaba |
| D23 | Minds | S1 | Three of five dossiers carried quotations that do not survive checking: a documented Darwin fake ("those who learned to collaborate and improvise", listed by the Darwin Correspondence Project as never said) sat in the quotable list, Plato's "grave mental disorder" was cited to Symposium 218a (Alcibiades on philosophy) and his "beginning of wisdom" to Theaetetus 155d, which says philosophy. Replaced with the real passages, fakes moved to the deny list, and `selectQuotes` now excludes any line whose own source calls itself uncertain | closed | b0b2da3 |
| D24 | Minds | S3 | An empty Mind conversation opened scrolled to the bottom of its thread, so the first suggested question was cut in half above the fold on a phone | closed | 91427d1 |

## How the open items were found

```
$ npm run graph:check
titles in more than one discipline: 26
minds: 5, named in a topic title: 2 (plato, virginia-woolf)
atlas: 6 fields, 34 disciplines, 572 topics | dictionary: 186 entries,
  8 named inside a topic title | minds: 5
```

```
$ env -u PORT VELORA_FIXTURE=1 npm run test:atlas-topics
field /Velora/learn/history: 8 disciplines checked
...
Learn tree verified: every field, discipline and written topic resolves
```

Field pages, real Chrome, 375px: `History … 19 of …, Literature … 0 of 92
written`, read from `document.body.innerText` in the audit run.
