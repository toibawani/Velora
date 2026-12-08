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
| D13 | Docs | S3 | `docs/CONTENT_INVENTORY.md` was generated from file counts, not content: "Deep reads 0, Simulations 0, Dictionary entries 0, Minds 4" while the app ships 186 dictionary entries and 5 Minds | open | — |
| D14 | Dictionary | S4 | Entries filed under "The …" (silk road, cold war) are filed under the significant word, not T — correct, and now asserted so it cannot drift | closed | 5af3aea |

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
