#!/usr/bin/env node
/**
 * The list a native speaker needs to check.
 *
 * Every Persian string the tutorial shows, with its transliteration, its English
 * meaning and the lesson it appears in. Generated from the pack, so it cannot
 * drift from what ships.
 *
 * Run: node scripts/persian-review-doc.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pack = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/languages/packs/persian.json'), 'utf8'));

const rows = [];
const seen = new Set();

const add = (target, translit, english, where) => {
  if (!target || !/[\u0600-\u06FF]/.test(target)) return;
  const key = `${target}|${where}`;
  if (seen.has(key)) return;
  seen.add(key);
  rows.push({ target, translit: translit || '—', english: english || '—', where });
};

for (const unit of pack.units) {
  if (unit.emblem) add(unit.emblem.target, unit.emblem.translit, unit.emblem.english, `${unit.title} — chapter emblem`);
  for (const lesson of unit.lessons) {
    for (const step of lesson.steps || []) {
      if (step.type === 'teach') add(step.target, step.translit, step.english, `${unit.title} / ${lesson.title}`);
      if (step.type === 'read-pick' && step.direction === 'fa-en') add(step.target, step.translit, step.english || '', `${unit.title} / ${lesson.title}`);
      if (step.type === 'tile-build') add(step.prompt, '', '', `${unit.title} / ${lesson.title}`);
      if (step.type === 'trace') add(step.glyph, step.translit, step.english, `${unit.title} / ${lesson.title}`);
      if (step.type === 'letter-join') add(step.targetWord, step.translit, step.english, `${unit.title} / ${lesson.title}`);
      if (step.type === 'read-story') {
        for (const paragraph of step.paragraphs) {
          add(paragraph.target, paragraph.translit, paragraph.english, `${unit.title} / ${lesson.title} — passage`);
        }
      }
      if (step.options) {
        for (const option of step.options) add(option.target, option.translit, option.english, `${unit.title} / ${lesson.title} — option`);
      }
      if (step.pairs) {
        for (const pair of step.pairs) add(pair.target, pair.translit, pair.english, `${unit.title} / ${lesson.title} — pair`);
      }
      if (step.lines) {
        for (const line of step.lines) add(line.target, line.translit, line.english, `${unit.title} / ${lesson.title} — dialogue`);
      }
    }
  }
}

for (const item of pack.lexicon || []) add(item.target, item.translit, item.english, 'word list');

const body = [
  '# Persian review sheet',
  '',
  'Nothing in this course has been checked by a native speaker. This table lists every',
  'Persian string the tutorial shows, with the transliteration and meaning it ships with,',
  'so one session with a speaker can clear the whole pack. Mark each row: OK, FIX (write',
  'the correction) or UNSURE.',
  '',
  `Strings to check: ${rows.length}.`,
  '',
  '| Persian | Transliteration | Meaning | Where | Status | Correction |',
  '| --- | --- | --- | --- | --- | --- |',
  ...rows.map((row) => `| ${row.target} | ${row.translit} | ${row.english} | ${row.where} | | |`),
  '',
].join('\n');

fs.writeFileSync(path.join(ROOT, 'docs/PERSIAN_REVIEW.md'), body);
console.log(`persian review sheet: ${rows.length} strings`);
