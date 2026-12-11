# Persian audio checklist

Every word the tutorial can play. Record mono, short, quiet room, and save as
`public/audio/persian/<id>.mp3` (the id is the first column). Then add the id to
`src/languages/tutor/clips.json` under `clips` and rebuild. Nothing here is generated.

Words with a clip: 159. Words waiting: 0.

| File name (id) | Persian | Transliteration | Meaning |
| --- | --- | --- | --- |

Until a clip exists, the app uses a Persian system voice when the device has one,
and otherwise says plainly that there is no audio. It never reads Persian with a
voice for another language.
