#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const speaker = args.includes('--speaker') ? args[args.indexOf('--speaker') + 1] : '';

if (!speaker) {
  console.error('Usage: npm run languages:remove-recordings -- --speaker <name>');
  process.exit(1);
}

const clipsPath = path.join(ROOT, 'src/languages/tutor/clips.json');
const reviewStatePath = path.join(ROOT, 'src/languages/tutor/reviewState.json');
const audioDir = path.join(ROOT, 'public/audio/persian');
const clips = JSON.parse(fs.readFileSync(clipsPath, 'utf8'));
let reviewState = {};
if (fs.existsSync(reviewStatePath)) reviewState = JSON.parse(fs.readFileSync(reviewStatePath, 'utf8'));

let removed = 0;
for (const id of Object.keys(reviewState)) {
  if (reviewState[id]?.speaker === speaker) {
    // remove audio file
    const audioPath = path.join(audioDir, `${id}.m4a`);
    try { fs.unlinkSync(audioPath); } catch {}
    // reset manifest entry
    if (clips.clips[id]) {
      clips.clips[id].status = 'synthetic-unreviewed';
      delete clips.clips[id].speaker;
      delete clips.clips[id].date;
      delete clips.clips[id].consent;
      delete clips.clips[id].engine;
    }
    delete reviewState[id];
    removed += 1;
  }
}

fs.writeFileSync(clipsPath, JSON.stringify(clips, null, 2) + '\n', 'utf8');
fs.writeFileSync(reviewStatePath, JSON.stringify(reviewState, null, 2) + '\n', 'utf8');
console.log(`Removed ${removed} recording(s) for speaker "${speaker}".`);
