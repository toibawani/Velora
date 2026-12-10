# Audit

Read-only inventory of the repository on 5 December 2026, branch
`feature/minds-upgrade`. Every number here was produced by a command, not from
memory; the command is named beside it.

## What the app is, in the code

| Surface | Where | State |
| --- | --- | --- |
| Router | `src/App.js` | 25 route patterns: 6 auth screens, landing, privacy, terms, then the shell |
| Destinations | `src/navigation.js` | six: Home, Learn, Dictionary, Minds, Practice, Me |
| Learn | `src/pages/LearnIndex.js`, `LearnField.js`, `LearnDiscipline.js`, `LessonPage.js` | drills hash-route style URLs, one level per page |
| Content | `src/data/` | 572 Atlas topics, 116 with a lesson or deep read, 186 dictionary entries, 8 black-hole levels, 8 games, 6 simulations (`node scripts/by-the-numbers.js` when it runs; the counts were also read directly from the data files) |
| Minds | `src/minds/dossiers/*.json`, `src/pages/Minds.js`, `src/screens/MindChat.js` | five dossiers, reachable only in this branch |

## Content: real and placeholder

- 456 of 572 Atlas topics have nothing to read. The app says so in the index,
  on the field pages and on the roadmap; none of them open a placeholder page.
- Political Science, Geography and Literature are listed with no curriculum at
  all. Those topic pages resolve to "not written yet" rather than a blank lesson.
- Science, Philosophy and History are partly written.
- No lorem ipsum was found. `grep -rn "lorem" src public` returns nothing.

## Wording that framed VELORA as school material

Found by grepping the repository for NCERT, CBSE, NEET, JEE, UPSC, syllabus,
exam and class 9–12:

1. `src/components/InstitutionalMode.js` — an "Institutional & Family Portal"
   with an Educator/Parent switch and `curriculumAlignments` naming
   `CBSE Class 11 Gravitation`, plus AP/IB alignments and grade bands. It is
   rendered only by `src/screens/Learn.js`, which `src/App.js` does not import.
   Dead code, but still school framing in the repository.
2. `src/styles/MasteryPath.css` and `src/styles/BlackHolesElite.css` — comments
   describing a "Structured Syllabus"; CSS comments only.
3. `docs/AUTH.md` — a whole section offering phone sign-in, which the app no
   longer supports.

`InstitutionalMode` was removed rather than rewritten: it exists only to serve
educators and parents of school-age students, which is the framing the product
is not.

## Dead or duplicate components

`src/screens/` holds the previous information architecture: `UniverseHome`,
`Analytics`, `Community`, `Journey`, `LocalProfile`, `NextUp`, `Settings`,
`Splash`, `Learn`, `Dictionary`, `Roadmap`, `Terms`, `Privacy`, `Games`,
`ConversationBots`. Routes now live in `src/pages/`. `Terms`, `Privacy` and
`Roadmap` are still imported by `src/pages/Legal.js`; `Games` is imported by
`src/pages/Home.js` for its data; the rest are reachable from nothing. They are
left in place (not deleted) because deleting them is not part of the approved
work, but they are the first candidates for removal.

## Dependencies

- `lucide-react` is a dependency and is used by exactly two files
  (`src/screens/MindChat.js`, `src/screens/MindsBrowse.js`). Every other icon
  in the app comes from `@phosphor-icons/react` through
  `src/components/icons.js`.
- `@fontsource-variable/instrument-sans` and
  `@fontsource-variable/newsreader` are used by `design-tokens.css`.
  `@fontsource-variable/...` for any other family is not installed, and
  `src/fonts/` and `public/fonts/` hold woff2 files that nothing loads.
- `web-vitals`, `@testing-library/user-event`, `jest-axe`, `puppeteer-core` and
  `http-proxy-middleware` are all used by scripts or tests.
- There is no unused runtime dependency that I could prove unused, apart from
  the font weights that no stylesheet names.

## localStorage

53 files under `src/` mention localStorage. The keys are registered in
`src/utils/storage.js` (a `KEYS` object plus three prefix families), and
`src/utils/storageRegistry.test.js` fails if a `velora_*` literal appears
outside that file. Everything local is namespaced per account
(`velora_u<id>_…`) by `setStorageNamespace`.

## Environment variables

Browser: `REACT_APP_SUPABASE_URL`, `REACT_APP_SUPABASE_ANON_KEY`,
`REACT_APP_APP_ORIGIN`. Server: `SUPABASE_URL`, `SUPABASE_ANON_KEY`,
`SUPABASE_SERVICE_ROLE_KEY`, `ANTHROPIC_API_KEY`, and the optional
`MINDS_PROVIDER`, `OPENAI_API_KEY`, `MINDS_BASE_URL`, `MINDS_MODEL`,
`ANTHROPIC_MODEL`, `MINDS_MAX_TOKENS`, `MINDS_SUMMARY_TOKENS`,
`MINDS_ALLOWED_ORIGIN`, `DEV_API_PORT`, `MINDS_DAILY_CAP`,
`MINDS_HOURLY_CAP`.

On this machine `.env` has both public Supabase variables and both
server-side URL/key variables set. `SUPABASE_SERVICE_ROLE_KEY`,
`ANTHROPIC_API_KEY` and `REACT_APP_APP_ORIGIN` are **not** set.

## API endpoints

`api/minds-chat.js` (SSE, verifies the bearer token), `api/delete-account.js`
(service role, deletes only the verified caller) and the local dev server
`scripts/dev-api.js`. There is no other server route.

## Where user data lives

| Data | Supabase | localStorage |
| --- | --- | --- |
| display name | `profiles.display_name` | `velora_local_profile` (cache) |
| Mind conversations | `mind_chats.messages` | `velora.mindchat.<slug>` (cache) |
| progress events | `progress_events` | `velora_progress_events` |
| notes | no | `velora_topic_notes` |
| questions | no | `velora_question_desk` |
| next up | no | `velora_next_up` |
| game results and streaks | no | `velora_game_results`, `velora_myth_streak` |
| theme | no | `velora_theme_preference` |

## Why accounts and Minds went missing before

Two separate causes, both visible in git:

1. **They were never merged.** `main` has no `src/pages/Minds.js` and no Minds
   navigation entry. This branch is 80 commits ahead of `main`. PR #19 is open
   against `feature/velora-accounts`, not `main`. Anything committed only on a
   long-lived branch is invisible on the deployed site, which is built from
   whatever branch is deployed.
2. **The shell was missing a provider and a dependency.** Commit `66f9615`
   added `ThemeProvider` to `src/App.js` after the theme control shipped with
   nothing to talk to, and commit `f85bfdd` installed `lucide-react` after
   screens imported icons that were not in `package.json`. Both look like a file
   that never made it into the tree, which is what a bad merge or an
   uncommitted import produces.

## Deploy

GitHub Pages is configured for `main` (`gh api repos/toibawani/Velora/pages`:
`build_type: workflow`, `source.branch: main`). That means the deployed site
today does **not** include this branch's Minds or the redesign. A `vercel.json`
exists for the API functions; this machine has no evidence that a Vercel
deployment is live, and the API cannot run on Pages. Say so in the README
rather than implying it is online.
