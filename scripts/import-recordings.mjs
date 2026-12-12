#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const bundlePath = args.includes('--bundle') ? args[args.indexOf('--bundle') + 1] : (args[0] || '');
const dryRun = args.includes('--dry-run');

function hasFfmpeg() {
  try { execSync('ffmpeg -version', { stdio: 'ignore' }); return true; } catch { return false; }
}

if (!bundlePath) {
  console.error('Usage: npm run languages:import-recordings -- --bundle <file.json> [--dry-run]');
  process.exit(1);
}

const bundle = JSON.parse(fs.readFileSync(bundlePath, 'utf8'));
const recordings = bundle.recordings || [];

const clipsPath = path.join(ROOT, 'src/languages/tutor/clips.json');
const clips = JSON.parse(fs.readFileSync(clipsPath, 'utf8'));

const reviewStatePath = path.join(ROOT, 'src/languages/tutor/reviewState.json');
let reviewState = {};
if (fs.existsSync(reviewStatePath)) reviewState = JSON.parse(fs.readFileSync(reviewStatePath, 'utf8'));

if (!dryRun && !hasFfmpeg()) {
  console.error('ffmpeg is not installed. Install with: brew install ffmpeg');
  process.exit(1);
}

const audioDir = path.join(ROOT, 'public/audio/persian');
fs.mkdirSync(audioDir, { recursive: true });

const corrections = [];

for (const rec of recordings) {
  const id = rec.clipId || rec.id;
  if (!id) continue;
  const base64 = rec.base64 || '';
  const buffer = Buffer.from(base64, 'base64');
  const ext = (rec.mimeType || '').includes('mp4') ? 'mp4' : 'webm';
  const tmpIn = path.join(ROOT, `.tmp-${id}.${ext}`);
  fs.writeFileSync(tmpIn, buffer);
  const outPath = path.join(audioDir, `${id}.m4a`);
  if (!dryRun) {
    // trim silence, normalise, convert
    execSync(`ffmpeg -y -i "${tmpIn}" -af "silenceremove=start_periods=1:start_duration=0.1:start_threshold=-40dB,areverse,silenceremove=start_periods=1:start_duration=0.1:start_threshold=-40dB,areverse" -c:a aac -b:a 64k "${outPath}"`, { stdio: 'ignore' });
  }
  try { fs.unlinkSync(tmpIn); } catch {}

  const oldText = clips.clips[id]?.text;
  // update clips.json
  if (!dryRun && clips.clips[id]) {
    clips.clips[id].status = 'human-recorded';
    clips.clips[id].speaker = rec.speaker;
    clips.clips[id].date = rec.recordedAt || new Date().toISOString().slice(0, 10);
    clips.clips[id].consent = Boolean(rec.consent);
    clips.clips[id].engine = 'human';
    if (rec.checks?.wrongText && rec.correction) {
      clips.clips[id].text = rec.correction;
      corrections.push({ id, field: 'text', oldValue: oldText, newValue: rec.correction, speaker: rec.speaker });
    }
  } else if (rec.checks?.wrongText && rec.correction) {
    corrections.push({ id, field: 'text', oldValue: oldText, newValue: rec.correction, speaker: rec.speaker });
  }

  // apply corrections / reviewed state per string
  if (!dryRun) {
  reviewState[id] = {
    reviewed: false,
    approved: false,
    correction: rec.correction || '',
    checks: rec.checks || {},
    speaker: rec.speaker,
    date: rec.recordedAt || new Date().toISOString().slice(0, 10),
  };
  }
}

if (!dryRun) {
  fs.writeFileSync(clipsPath, JSON.stringify(clips, null, 2) + '\n', 'utf8');
  fs.writeFileSync(reviewStatePath, JSON.stringify(reviewState, null, 2) + '\n', 'utf8');
}

// lesson reviewed: true only when every string approved
// load pack
const packPath = path.join(ROOT, 'src/languages/packs/persian.json');
const pack = JSON.parse(fs.readFileSync(packPath, 'utf8'));
const lexicon = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/languages/packs/persian.json'), 'utf8')).lexicon || [];
const clipIdsForLesson = (lesson) => (lesson.wordIds || []).filter(Boolean);
let changed = false;
for (const unit of pack.units) {
  for (const lesson of unit.lessons) {
    const ids = clipIdsForLesson(lesson);
    if (ids.length === 0) continue;
    const allApproved = ids.every((wid) => reviewState[wid]?.approved === true);
    if (allApproved && !lesson.reviewed) { lesson.reviewed = true; changed = true; }
    if (!allApproved && lesson.reviewed) { lesson.reviewed = false; changed = true; }
  }
}
if (!dryRun && changed) fs.writeFileSync(packPath, JSON.stringify(pack, null, 2) + '\n', 'utf8');

// print corrections table
if (corrections.length) {
  console.log('\nText corrections:');
  console.log('clip id | field | old value | new value | speaker');
  for (const c of corrections) console.log(`${c.id} | ${c.field} | ${c.oldValue} | ${c.newValue} | ${c.speaker}`);
  if (!dryRun) {
    const logPath = path.join(ROOT, 'docs/CORRECTIONS_LOG.md');
    const date = new Date().toISOString().slice(0, 10);
    const lines = [`\n## ${date}\n`, '| clip id | field | old value | new value | speaker |', '| --- | --- | --- | --- | --- |'];
    for (const c of corrections) lines.push(`| ${c.id} | ${c.field} | ${c.oldValue} | ${c.newValue} | ${c.speaker} |`);
    fs.appendFileSync(logPath, lines.join('\n') + '\n', 'utf8');
  }
} else {
  console.log('\nNo text corrections in this bundle.');
}

console.log(`Imported ${recordings.length} recording(s).${dryRun ? ' (dry run)' : ''}`);
console.log(`Updated clips.json and reviewState.json.`);
