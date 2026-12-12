#!/usr/bin/env node
/**
 * Which Persian words still need a recording.
 *
 * Writes the checklist a person can take into a quiet room: the word, its
 * transliteration, its meaning, and the file name the app already expects
 * (public/audio/persian/<id>.mp3). No audio is generated here.
 *
 * Run: node scripts/audio-manifest.js
 */
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const ROOT = path.join(__dirname, '..');
const CLIPS_FILE = path.join(ROOT, 'src/languages/tutor/clips.json');
const DOC = path.join(ROOT, 'docs/AUDIO_TODO.md');

async function main() {
  const { buildLexicon } = await import(pathToFileURL(path.join(ROOT, 'src/languages/steps/lexicon.js')).href);
  const pack = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/languages/packs/persian.json'), 'utf8'));
  const lexicon = buildLexicon(pack);

  const existing = fs.existsSync(CLIPS_FILE) ? JSON.parse(fs.readFileSync(CLIPS_FILE, 'utf8')) : { clips: {} };
  const clips = { ...(existing.clips || {}) };
  const missing = lexicon.filter((word) => !clips[word.id]);

  const rows = missing.map(
    (word) => `| \`${word.id}\` | ${word.target} | ${word.translit || '—'} | ${word.english} |`
  );

  const doc = [
    '# Persian audio checklist',
    '',
    'Every word the tutorial can play. Record mono, short, quiet room, and save as',
    '`public/audio/persian/<id>.mp3` (the id is the first column). Then add the id to',
    '`src/languages/tutor/clips.json` under `clips` and rebuild. Nothing here is generated.',
    '',
    `Words with a clip: ${Object.keys(clips).length}. Words waiting: ${missing.length}.`,
    '',
    '| File name (id) | Persian | Transliteration | Meaning |',
    '| --- | --- | --- | --- |',
    ...rows,
    '',
    'Until a clip exists, the app uses a Persian system voice when the device has one,',
    'and otherwise says plainly that there is no audio. It never reads Persian with a',
    'voice for another language.',
    '',
  ].join('\n');

  fs.writeFileSync(CLIPS_FILE, `${JSON.stringify({
    _comment: existing._comment,
    clips,
  }, null, 2)}\n`);
  fs.writeFileSync(DOC, doc);
  console.log(`audio manifest: ${missing.length} words waiting, ${Object.keys(clips).length} recorded`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
