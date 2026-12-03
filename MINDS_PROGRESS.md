# Velora Minds — progress

Working branch: `feature/velora-minds`. Check status with `npm run minds:check`.

## How a Mind is added

1. Write `src/minds/dossiers/<slug>.json` against the schema in `scripts/mindsSchema.js`.
2. Move the entry from `PLANNED_MINDS` to `MINDS` in `src/minds/roster.js` (or add it fresh).
3. `npm run minds:check` must pass. Commit.

The full intended roster lives in `PLANNED_MINDS` in `src/minds/roster.js` — that
is the remaining-work list, deduplicated by slug. Jane Goodall is marked `living`
and must never get a dossier while she lives.

## Done

| Mind | Words | Verified | Notes |
|---|---|---|---|
| einstein | ~6,000 | yes | Reference dossier; quotes checked against primary sources |

## In progress

(none)

## Remaining

Everything else in `PLANNED_MINDS`, in the order the groups appear there:
scientists first (marie-curie, nikola-tesla, richard-feynman, stephen-hawking,
isaac-newton, alan-turing, ada-lovelace, charles-darwin, galileo-galilei,
leonardo-da-vinci, srinivasa-ramanujan, emmy-noether, carl-friedrich-gauss,
john-von-neumann, rosalind-franklin, michael-faraday, niels-bohr, max-planck,
katherine-johnson), then philosophers, writers, artists, psychologists,
revolutionaries, spiritual thinkers, leaders, mathematicians, explorers, and the
remaining women-of-history names.

## Verification status

- `einstein.json` — `verified: true`. Quotes sourced to letters, published
  essays and lectures; famous misattributions collected in `misattributed`.
- All future dossiers start `verified: false` unless sources were actually
  checked, and `npm run minds:check` warns on that.

## Deployment note

`/api/minds-chat` is a Vercel-style serverless function. The repo currently
deploys the CRA build to GitHub Pages, which cannot run it — chat needs the
repo deployed to Vercel (or the function ported to another host) plus
`ANTHROPIC_API_KEY` in env. Without it the app still builds and browses fine;
sending a message returns a clean "not configured" error.
