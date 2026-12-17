#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(process.cwd());
const args = process.argv.slice(2);

function arg(name) {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : null;
}

const lang = arg('--lang') || 'fa';
const dryRun = args.includes('--dry-run');
const voiceArg = arg('--voice') || 'dilara';
const voice =
  voiceArg === 'farid'
    ? 'fa-IR-FaridNeural'
    : voiceArg.startsWith('fa-IR-')
    ? voiceArg
    : 'fa-IR-DilaraNeural';

const HARD_CAP = 100000;

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function collectItems(pack) {
  const items = [];
  for (const unit of pack.units || []) {
    for (const lesson of unit.lessons || []) {
      for (const item of lesson.items || []) items.push(item);
    }
  }
  for (const category of pack.wordBank || []) {
    for (const item of category.items || []) items.push(item);
  }
  return items;
}

const packPath = path.join(ROOT, 'src', 'languages', 'packs', `${lang === 'fa' ? 'persian' : lang}.json`);
if (!fs.existsSync(packPath)) {
  console.error(`Pack not found: ${packPath}`);
  process.exit(1);
}
const pack = JSON.parse(fs.readFileSync(packPath, 'utf8'));
const items = collectItems(pack);

const jobs = items.map((item) => ({
  id: item.id,
  text: item.pronunciationHint || item.target,
}));

const totalChars = jobs.reduce((sum, job) => sum + job.text.length, 0);
console.log(`Language: ${lang}`);
console.log(`Voice: ${voice}`);
console.log(`Items: ${jobs.length}`);
console.log(`Total characters: ${totalChars} (hard cap ${HARD_CAP})`);

if (totalChars > HARD_CAP) {
  console.error('Total character count exceeds the hard cap. Aborting.');
  process.exit(1);
}

if (dryRun) {
  console.log('Dry run: no files written.');
  process.exit(0);
}

const key = process.env.AZURE_SPEECH_KEY;
const region = process.env.AZURE_SPEECH_REGION;
if (!key || !region) {
  console.error('Missing AZURE_SPEECH_KEY or AZURE_SPEECH_REGION in the environment.');
  process.exit(1);
}

const outDir = path.join(ROOT, 'public', 'audio', lang);
fs.mkdirSync(outDir, { recursive: true });

let written = 0;
let skipped = 0;
for (const job of jobs) {
  const outFile = path.join(outDir, `${job.id}.mp3`);
  if (fs.existsSync(outFile)) {
    skipped += 1;
    continue;
  }
  const ssml = `<speak version='1.0' xml:lang='fa-IR'><voice name='${voice}'>${escapeXml(job.text)}</voice></speak>`;
  const url = `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Ocp-Apim-Subscription-Key': key,
      'Content-Type': 'application/ssml+xml',
      'X-Microsoft-OutputFormat': 'audio-16khz-128kbitrate-mono-mp3',
      'User-Agent': 'velora-languages-audio',
    },
    body: ssml,
  });
  if (!res.ok) {
    const body = await res.text();
    console.error(`Failed for ${job.id}: ${res.status} ${body}`);
    process.exit(1);
  }
  const buffer = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(outFile, buffer);
  written += 1;
  console.log(`Wrote ${job.id}.mp3`);
}

console.log(`Done. Written: ${written}, skipped: ${skipped}.`);
