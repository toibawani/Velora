# Verify checklist for Persian spoken tutorial

## Setup

```
npm install
brew install ffmpeg
npm run languages:content-lint
npm run build
npm start
```

Open http://127.0.0.1:3000/languages/persian at phone width (390px).

## Lesson 1 and 2 at phone width

- Open lesson 1. Click Start. The first step shows a calm note about voice recordings. No overflow. Console clean.
- Click Continue. Listen-repeat step shows Play (or No recording if toggle off), Slow after play, Continue. No Check button.
- Say step shows Nailed it, Close, Again. After Again, the item comes back later.
- Role-play step shows partner line and reply.

## Alphabet page

- Open /languages/persian/alphabet. 32 letters render. Links from course home and script lessons work.

## Repeat step with your mic

- Grant mic: record, then model and own recording play back to back, then recording is discarded. No request carries audio.
- Deny mic: step still works.

## Three self-ratings

- Nailed it moves the word up a box. Close moves it up. Again moves it down and brings it back in the same lesson.

## Role-play line

- Play model, say reply, reveal.

## Warm-up

- Warm-up loads and plays.

## Empty-audio note

- With toggle off, every audio button says No recording and the calm line shows once per lesson.

## Studio

- Open http://127.0.0.1:3000/languages/persian/studio?studio=1.
- Tier filter shows Tier 1/2/3. Each tier shows N of M recorded. Per-tier export works. Web Share where supported, download fallback.
- Warning shows too quiet, clipped or mostly silence.
- No developer clutter.

## Full test loop with your own voice

1. Record a few clips as test speaker.
2. Export the bundle.
3. Run `npm run languages:import-recordings -- --bundle <file>`.
4. Hear them play in a lesson.
5. Remove them: `npm run languages:remove-recordings -- --speaker "test"`.

## Failure signs

- Overflow or console errors: check the page component.
- No play button: check audio.js canHear.
- Studio not saving: check IndexedDB and consent.
- Import fails: check ffmpeg and bundle format.
EOF