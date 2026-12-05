# Velora Minds — progress

Working branch: `feature/minds-upgrade`. Check the data with `npm run minds:check`;
check the behaviour with `npm run evals:minds` (see Evals below).

## What a Mind is now

A dossier in `src/minds/dossiers/<slug>.json` is the whole research base. The
server retrieves from it per message, builds the system prompt, and streams the
reply. The browser never holds the key, the prompt or the dossier.

The v2 dossier schema (`scripts/mindsSchema.js`) requires, beyond biography and
timeline:

- a voice guide: register, diction, sentence rhythm, humour, argument style,
  verbal habits, what they would interrupt you to say, a cadence demonstration,
  and things they would never say
- a knowledge cutoff with a note, plus posthumous topics they cannot know
- blind spots inside their lifetime, and controversies and flaws
- at least twenty specific openers
- verified quotations with real sources, and a separate misattributed list
- Velora topic links

## How a Mind is added

1. Write `src/minds/dossiers/<slug>.json` against the schema.
2. Move the entry from `PLANNED_MINDS` to `MINDS` in `src/minds/roster.js`.
3. `npm run minds:check` and `npm run evals:minds` must pass. Commit.

Jane Goodall is marked `living` and must never get a dossier while she lives.

## Done

| Mind | Words | Dossier verified | Live evals |
|---|---|---|---|
| einstein | ~6,600 | quotes sourced; see `minds-unverified.md` | not run — no local key |
| plato | ~4,100 | quotes sourced; see `minds-unverified.md` | not run — no local key |
| virginia-woolf | ~5,500 | quotes sourced; see `minds-unverified.md` | not run — no local key |
| isaac-newton | ~4,400 | not fact-checked | not in the flagship eval suite |
| charles-darwin | ~4,400 | not fact-checked | not in the flagship eval suite |

The three flagships are Einstein (scientist), Plato (philosopher) and Woolf
(writer). Newton and Darwin were already in the roster and were brought up to
the v2 schema so the shelf stays coherent.

## Cost ceilings and request safety

`MINDS_DAILY_CAP` (default 100) and `MINDS_HOURLY_CAP` (default 20) are checked
before any model call. They are in-memory and therefore per serverless
instance, so they are a soft ceiling; a shared store is the honest upgrade and
needs approval before it is added. Each message also carries an
`Idempotency-Key`, so a retry or double-click is one call, not two.

Provider calls now have a 15 s first-byte timeout and a 90 s stream deadline,
retry up to twice with full jitter before the first streamed byte, respect
`Retry-After`, and never retry after text has started. The tests for all of this
are in `src/server/minds.test.js`.

## Evals

`npm run evals:minds -- --offline` runs structural checks with no network:
schema, cutoff matches the death year, twenty unique openers, sourced quotes,
no posthumous material in the prompt, and retrieval returning a relevant
section.

`npm run evals:minds -- --offline` was run on 5 December 2026: five dossiers
passed schema, cutoff, opener, quote and retrieval checks. The live layer has
still not been run in this working copy.

`npm run evals:minds -- --live` runs fifteen probes per flagship against the
configured model. It checks quotation provenance against the verified list,
prompt leakage, assistant-speak, refusals, and the knowledge boundary, then
scores voice, grounding, limits and teaching with an LLM judge. **This has not
been run in this working copy because no `ANTHROPIC_API_KEY` is configured.**
The structural layer passing is not evidence about how a Mind sounds; the
script says so when it skips.

## Remaining

Everything else in `PLANNED_MINDS` — roughly 155 people across the ten groups.
There is no shortcut: each needs its own research, voice guide, verified quote
list and openers. The next batch should be chosen by group coverage, not by
fame, and each one should pass the same eval suite before it is promoted.

Known roster problems still to fix: several planned entries have empty
taglines, and the duplicates caught so far (Ada Lovelace) were removed by hand.
A uniqueness assertion in `check-minds.js` would prevent the next one.

## Deployment note

`/api/minds-chat` is a Vercel-style function. Deploy the repo to Vercel (or a
host that runs `api/*`), set the server-side variables from `.env.example`, and
the app calls its own `/api`. The GitHub Pages build cannot run it; browse and
Their World still work there, and sending a message returns a clean error.
