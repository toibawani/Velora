# Recording plan for the Persian course

## Goal

Replace every synthetic, unreviewed clip with a human recording. The studio at
`/languages/persian/studio?studio=1` produces a bundle; `npm run
languages:import-recordings` trims, normalises and converts the clips.

## Clip counts

- Course words: 159 clips (one per lexicon entry).
- Alphabet: 64 clips (name + sound for each of the 32 letters).
- Total: 223 clips.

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

Assume 8 seconds per clip (listen, repeat, self-check). 223 clips is about 30
minutes of recording. With three "this is wrong" checks and a correction field
per clip, plan 90 minutes per speaker.

## Flow

1. Open the studio with `?studio=1`.
2. Record one clip at a time, with consent and a speaker name.
3. Export the bundle.
4. Run `npm run languages:import-recordings -- --bundle <file>`.
5. Review each string; mark approved. A lesson becomes `reviewed: true` only when
   every one of its strings is approved.
