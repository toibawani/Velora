#!/usr/bin/env node
/**
 * Makes one Persian clip per lexicon word, offline, with Piper.
 *
 * This is a dev-only tool. Nothing here runs at build time or at runtime, and
 * the app never calls a speech service. The output is synthetic and unmarked
 * Persian: short vowels, ezafe and colloquial forms are often wrong. Every clip
 * is recorded as `synthetic-unreviewed` in clips.json, and the UI says so until
 * a person approves it.
 *
 * Voice: fa_IR-amir-medium, trained on a CC0 dataset (datacula.com). CC0 allows
 * commercial use and redistribution of the output. Voices whose model card does
 * not state a licence are not used here.
 *
 * Setup (once, outside the repo):
 *   PAGER= cat piper_macos_aarch64.tar.gz | tar xz -C /tmp/piper
 *   curl -L -o /tmp/piper/amir.onnx <fa_IR-amir-medium.onnx from rhasspy/piper-voices>
 *   curl -L -o /tmp/piper/amir.onnx.json <the matching json>
 *
 * Run:
 *   PIPER_BIN=/tmp/piper/piper/piper PIPER_MODEL=/tmp/piper/amir.onnx \
 *     node scripts/tts-persian.mjs [--force] [--only word-id]
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PACK = path.join(ROOT, 'src/languages/packs/persian.json');
const CLIPS_FILE = path.join(ROOT, 'src/languages/tutor/clips.json');
const AUDIO_DIR = path.join(ROOT, 'public/audio/persian');
const SPOTCHECK = path.join(ROOT, 'docs/AUDIO_SPOTCHECK.md');

const PIPER_BIN = process.env.PIPER_BIN || '';
const PIPER_MODEL = process.env.PIPER_MODEL || '';
const VOICE = 'fa_IR-amir-medium';
const LICENSE = 'CC0 (dataset: datacula.com)';
const ENGINE = 'piper 2023.11.14-2';

const args = process.argv.slice(2);
const force = args.includes('--force');
const onlyAt = args.indexOf('--only');
const only = onlyAt >= 0 ? args[onlyAt + 1] : null;

if (!PIPER_MODEL || !fs.existsSync(PIPER_MODEL)) {
  console.error('Set PIPER_MODEL to the fa_IR-amir-medium.onnx file. See the comment at the top of this file.');
  process.exit(1);
}
if (PIPER_BIN && !fs.existsSync(PIPER_BIN)) {
  console.error(`PIPER_BIN is set but missing: ${PIPER_BIN}`);
  process.exit(1);
}
// Either a piper binary, or the pip package's module. The binary release for
// macOS is missing its dylibs, so the pip wheel is the reliable route.
const piperCommand = PIPER_BIN
  ? { command: PIPER_BIN, args: ['-m', PIPER_MODEL, '-f', '{wav}', '--length-scale', '1.1'] }
  : { command: 'piper', args: ['-m', PIPER_MODEL, '-f', '{wav}', '--length-scale', '1.1'] };

const { buildLexicon } = await import(pathToFileURL(path.join(ROOT, 'src/languages/steps/lexicon.js')).href);
const pack = JSON.parse(fs.readFileSync(PACK, 'utf8'));
const lexicon = buildLexicon(pack);

/* ---------- wav trim and level, no ffmpeg ---------- */

function readWav(file) {
  const buffer = fs.readFileSync(file);
  const riff = buffer.toString('ascii', 0, 4);
  if (riff !== 'RIFF') throw new Error('not a wav');
  let at = 12;
  let fmt = null;
  let data = null;
  while (at + 8 <= buffer.length) {
    const id = buffer.toString('ascii', at, at + 4);
    const size = buffer.readUInt32LE(at + 4);
    const body = buffer.subarray(at + 8, at + 8 + size);
    if (id === 'fmt ') fmt = { channels: body.readUInt16LE(2), sampleRate: body.readUInt32LE(4), bits: body.readUInt16LE(14) };
    if (id === 'data') data = body;
    at += 8 + size + (size % 2);
  }
  if (!fmt || !data) throw new Error('wav without fmt or data');
  return { fmt, data };
}

function trimAndLevel(input, output) {
  const { fmt, data } = readWav(input);
  const count = Math.floor(data.length / 2);
  const samples = new Int16Array(count);
  for (let index = 0; index < count; index += 1) samples[index] = data.readInt16LE(index * 2);
  const peakOf = (from, to) => {
    let peak = 0;
    for (let index = from; index < to; index += 1) peak = Math.max(peak, Math.abs(samples[index]));
    return peak;
  };
  const threshold = 32768 * 0.012;
  let start = 0;
  let end = samples.length;
  while (start < end && peakOf(start, Math.min(start + 220, end)) < threshold) start += 110;
  while (end > start && peakOf(Math.max(start, end - 220), end) < threshold) end -= 110;
  if (end - start < 400) { start = 0; end = samples.length; }
  const padStart = Math.max(0, start - 220);
  const padEnd = Math.min(samples.length, end + 550);
  const slice = samples.subarray(padStart, padEnd);
  let peak = 0;
  for (let index = 0; index < slice.length; index += 1) peak = Math.max(peak, Math.abs(slice[index]));
  const gain = peak > 0 ? (32768 * 0.72) / peak : 1;
  const fade = Math.min(160, Math.floor(slice.length / 8));
  const out = Buffer.alloc(44 + slice.length * 2);
  out.write('RIFF', 0, 'ascii');
  out.writeUInt32LE(36 + slice.length * 2, 4);
  out.write('WAVE', 8, 'ascii');
  out.write('fmt ', 12, 'ascii');
  out.writeUInt32LE(16, 16);
  out.writeUInt16LE(1, 20);
  out.writeUInt16LE(fmt.channels, 22);
  out.writeUInt32LE(fmt.sampleRate, 24);
  out.writeUInt32LE(fmt.sampleRate * fmt.channels * 2, 28);
  out.writeUInt16LE(fmt.channels * 2, 32);
  out.writeUInt16LE(16, 34);
  out.write('data', 36, 'ascii');
  out.writeUInt32LE(slice.length * 2, 40);
  for (let index = 0; index < slice.length; index += 1) {
    const fadeIn = index < fade ? index / fade : 1;
    const fadeOut = index > slice.length - fade ? (slice.length - index) / fade : 1;
    const value = Math.max(-32768, Math.min(32767, Math.round(slice[index] * gain * fadeIn * fadeOut)));
    out.writeInt16LE(value, 44 + index * 2);
  }
  fs.writeFileSync(output, out);
  return (slice.length / fmt.sampleRate).toFixed(2);
}

/* ---------- risk: what a TTS voice is most likely to get wrong ---------- */

function riskOf(word) {
  const notes = [];
  let score = 0;
  if (word.target.includes('\u200c')) { score += 3; notes.push('ZWNJ: two parts joined'); }
  if (/\s/.test(word.target.trim())) { score += 2; notes.push('phrase: needs linking and ezafe'); }
  if (/[ًٌٍَُِّْ]/.test(word.target)) { score += 2; notes.push('written vowel marks'); }
  if (/[آاإئؤ]/.test(word.target)) { score += 1; notes.push('glottal or long a'); }
  if (/[غق]/.test(word.target)) { score += 1; notes.push('qāf/ghayn, often merged'); }
  if (/[ذزضظ]/.test(word.target)) { score += 1; notes.push('four z sounds'); }
  if (/[ثسص]/.test(word.target)) { score += 1; notes.push('three s sounds'); }
  if (/[حه]/.test(word.target)) { score += 1; notes.push('h that can vanish'); }
  if (/\b(می|نمی)\u200c/.test(word.target)) { score += 1; notes.push('verb prefix'); }
  if (word.target.length > 12) { score += 1; notes.push('long word'); }
  if (!word.translit) { score += 1; notes.push('no transliteration to compare'); }
  return { score, notes };
}

/* ---------- build ---------- */

const existing = fs.existsSync(CLIPS_FILE) ? JSON.parse(fs.readFileSync(CLIPS_FILE, 'utf8')) : { clips: {} };
const clips = { ...(existing.clips || {}) };
fs.mkdirSync(AUDIO_DIR, { recursive: true });
const today = new Date().toISOString().slice(0, 10);
const needsWork = (word) => force || only === word.id || !clips[word.id] || clips[word.id].status !== 'approved';

const risky = [];
let made = 0;
let failed = 0;

for (const word of lexicon) {
  if (!needsWork(word)) continue;
  if (only && word.id !== only) continue;
  const wav = path.join(AUDIO_DIR, `${word.id}.wav`);
  const m4a = path.join(AUDIO_DIR, `${word.id}.m4a`);
  const speak = spawnSync(
    piperCommand.command,
    piperCommand.args.map((arg) => (arg === '{wav}' ? wav : arg)),
    { input: `${word.target}\n`, encoding: null }
  );
  if (speak.status !== 0 || !fs.existsSync(wav)) {
    failed += 1;
    console.error(`fail ${word.id}: ${String(speak.stderr || '').slice(-160)}`);
    continue;
  }
  const seconds = trimAndLevel(wav, wav);
  const convert = spawnSync('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '32000', '-c', '1', wav, m4a]);
  fs.unlinkSync(wav);
  if (convert.status !== 0 || !fs.existsSync(m4a)) {
    failed += 1;
    console.error(`convert fail ${word.id}: ${String(convert.stderr || '').slice(-160)}`);
    continue;
  }
  const bytes = fs.statSync(m4a).size;
  const risk = riskOf(word);
  if (risk.score >= 3) risky.push({ word, risk });
  clips[word.id] = {
    file: `audio/persian/${word.id}.m4a`,
    seconds: Number(seconds),
    bytes,
    engine: ENGINE,
    voice: VOICE,
    license: LICENSE,
    date: today,
    status: 'synthetic-unreviewed',
    text: word.target,
  };
  made += 1;
}

fs.writeFileSync(
  CLIPS_FILE,
  `${JSON.stringify(
    {
      _comment:
        'Persian clips, keyed by lexicon word id. Each entry says who made it, with which voice, under which licence, and whether a person has checked it. Synthetic clips are status "synthetic-unreviewed" and the UI says so.',
      clips,
    },
    null,
    2
  )}\n`
);

const allRisk = lexicon
  .map((word) => ({ word, risk: riskOf(word), clip: clips[word.id] }))
  .sort((first, second) => second.risk.score - first.risk.score);

const lines = [
  '# Persian audio spot check',
  '',
  'These are synthetic clips from Piper `fa_IR-amir-medium` (dataset CC0). They have',
  'not been heard by a Persian speaker. Unmarked Persian text gives the voice no',
  'short vowels and no ezafe, so check these first. Mark a clip approved only after',
  'listening to it; until then the app says the voice is synthetic.',
  '',
  `Clips in the pack: ${Object.keys(clips).length}. Risk order, highest first.`,
  '',
  '| Risk | Word | Transliteration | Meaning | Why it is risky |',
  '| --- | --- | --- | --- | --- |',
  ...allRisk
    .filter((entry) => entry.risk.score >= 2)
    .map((entry) => `| ${entry.risk.score} | ${entry.word.target} | ${entry.word.translit || '—'} | ${entry.word.english} | ${entry.risk.notes.join('; ')} |`),
  '',
  '## Approved so far',
  '',
  Object.entries(clips)
    .filter(([, clip]) => clip.status === 'approved')
    .map(([id, clip]) => `- ${id} — approved by ${clip.approvedBy || 'unnamed'} on ${clip.approvedOn || 'unknown'}`)
    .join('\n') || 'None.',
  '',
].join('\n');
fs.writeFileSync(SPOTCHECK, lines);

console.log(`tts: ${made} clips made, ${failed} failed, ${Object.keys(clips).length} in the manifest, ${allRisk.filter((entry) => entry.risk.score >= 3).length} high risk`);
