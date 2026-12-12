# Recording plan for the Persian course

## Goal

Replace every synthetic, unreviewed clip with a human recording. The studio at
`/languages/persian/studio?studio=1` produces a bundle; `npm run
languages:import-recordings` trims, normalises and converts the clips.

## Clip counts

- Alphabet: 96 clips (name, sound and example word for each of the 32 letters).
- Course words: 159 clips (one per lexicon entry).
- Total: 255 clips.

Per tier, clip counts:

| Tier | Clips |
| --- | --- |
| Tier 1 (alphabet 96 + persian-you-already-know 12 + sound-and-script 12) | 120 |
| Tier 2 (first-conversations 20 + grammar-through-use 24) | 44 |
| Tier 3 (stories-and-real-life 21 + persian-poetry 11 + advanced-idioms-dialects 14 + word bank 45) | 91 |
| **Total** | **255** |

Per type:

| Type | Clips |
| --- | --- |
| letter name | 32 |
| letter sound | 32 |
| example word | 32 |
| word / phrase / role-play line / story line / poem line | 159 |

Per unit, unique word clips:

| Unit | Clips |
| --- | --- |
| persian-you-already-know | 12 |
| sound-and-script | 12 |
| first-conversations | 20 |
| grammar-through-use | 24 |
| stories-and-real-life | 21 |
| persian-poetry | 11 |
| advanced-idioms-dialects | 14 |
| word bank / other | 45 |
| **Total words** | **159** |

## Recording time

Assume 8 seconds per clip (listen, repeat, self-check). 255 clips is about 34
minutes of recording. With three "this is wrong" checks and a correction field
per clip, plan 100 minutes per speaker.

## Flow

1. Open the studio with `?studio=1`.
2. Record one clip at a time, with consent and a speaker name.
3. Export the bundle (or one tier at a time).
4. Run `npm run languages:import-recordings -- --bundle <file>`.
5. Review each string; mark approved. A lesson becomes `reviewed: true` only when
   every one of its strings is approved.

## Exact steps for a speaker

### (a) Speaker sitting next to you on your laptop

1. Install ffmpeg once: `brew install ffmpeg`.
2. Start the app: `npm start` (localhost is a secure context, so the mic works).
3. Open `http://localhost:3000/languages/persian/studio?studio=1`.
4. Type the speaker name, tick consent.
5. Pick Tier 1. Record each clip: press Start recording, speak, press Stop.
   Watch the warning line; re-record if it says too quiet, clipped or mostly silence.
6. Mark any wrong text, pronunciation or meaning, and type a correction.
7. Press Save this clip, then Next.
8. Press Export this tier. Save the JSON file.
9. Run `npm run languages:import-recordings -- --bundle <file>`.
10. Review strings and mark approved.

### (b) Remote speaker

Only if the existing hosting already makes HTTPS preview links for PR branches.
This project's preview links are HTTPS, so the remote speaker can use one.
Do not change hosting. Open the preview URL with `?studio=1` appended and follow
steps 4 to 9 above. If no HTTPS preview link exists, use (a) instead.
