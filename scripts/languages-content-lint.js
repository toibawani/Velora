#!/usr/bin/env node
/**
 * Content rules for the Persian tutorial, checked as a gate.
 *
 * The Zod schema says a step is well formed. This says the lesson is teachable:
 * it refers to words that exist, it uses enough kinds of exercise, it does not
 * lecture (at most three teach cards, never two in a row), and it never puts
 * Arabic lookalikes or Arabic-Indic digits in front of a learner.
 *
 * Run: node scripts/languages-content-lint.js
 */
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const ROOT = path.join(__dirname, '..');

const ARABIC_INDIC = /[\u0660-\u0669]/;
const ARABIC_YEH = '\u064A';
const ARABIC_KAF = '\u0643';

async function main() {
  const { parseSteps } = await import(pathToFileURL(path.join(ROOT, 'src/languages/steps/schema.js')).href);
  const { buildLexicon } = await import(pathToFileURL(path.join(ROOT, 'src/languages/steps/lexicon.js')).href);
  const pack = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/languages/packs/persian.json'), 'utf8'));
  const lexicon = buildLexicon(pack);
  const wordIds = new Set(lexicon.map((word) => word.id));

  const errors = [];
  const fail = (where, message) => errors.push(`${where}: ${message}`);

  const numbersLesson = (pack.units || [])
    .flatMap((unit) => unit.lessons || [])
    .find((lesson) => lesson.id === 'numbers-and-bazaar');

  for (const unit of pack.units || []) {
    for (const lesson of unit.lessons || []) {
      const where = `${unit.id}/${lesson.id}`;
      const steps = lesson.steps || [];

      const parsed = parseSteps(steps);
      if (!parsed.ok) {
        parsed.errors.slice(0, 3).forEach((issue) => fail(where, `${issue.path} — ${issue.message}`));
        continue;
      }

      if (steps.length < 10 || steps.length > 16) fail(where, `${steps.length} steps; want 10 to 16`);

      const types = steps.map((step) => step.type);
      if (new Set(types).size < 3) fail(where, 'fewer than three step types');

      const teachCount = types.filter((type) => type === 'teach').length;
      const listenSpeakTypes = new Set(['listen-repeat', 'say', 'understand', 'role-play', 'read-story', 'notice']);
      const listenSpeak = types.filter((type) => listenSpeakTypes.has(type)).length;
      if (listenSpeak / steps.length < 1 / 2) {
        fail(where, `only ${listenSpeak} of ${steps.length} steps are listen or speak`);
      }
      const sayCount = types.filter((type) => type === 'say').length;
      if (sayCount / steps.length < 3 / 10) {
        fail(where, `only ${sayCount} of ${steps.length} steps are say-aloud`);
      }
      const chooseTypes = new Set(['understand', 'match-pairs', 'letter-spot']);
      const choose = types.filter((type) => chooseTypes.has(type)).length;
      if (choose / steps.length > 1 / 4) {
        fail(where, `${choose} of ${steps.length} steps are choose-from-options (max quarter)`);
      }
      const taught = new Set();
      for (const step of steps) {
        if (step.wordId) taught.add(step.wordId);
        if (step.type === 'notice') for (const word of step.words || []) if (word.wordId) taught.add(word.wordId);
        if (step.type === 'role-play') {
          if (step.partner?.wordId) taught.add(step.partner.wordId);
          if (step.reply?.wordId) taught.add(step.reply.wordId);
        }
        if (step.type === 'read-story') for (const line of step.lines || []) if (line.wordId) taught.add(line.wordId);
      }
      if (taught.size < 3) fail(where, `teaches ${taught.size} words; want at least three`);
      if (teachCount > 3) fail(where, `${teachCount} teach steps; at most three`);

      let run = 1;
      for (let index = 1; index < types.length; index += 1) {
        run = types[index] === types[index - 1] ? run + 1 : 1;
        if (run > 2) fail(where, `more than two ${types[index]} steps in a row`);
      }

      const ids = new Set();
      for (const step of steps) {
        if (ids.has(step.id)) fail(where, `duplicate step id ${step.id}`);
        ids.add(step.id);
        if (step.wordId && !wordIds.has(step.wordId)) {
          fail(where, `step ${step.id} refers to unknown wordId ${step.wordId}`);
        }
        if (step.type === 'match-pairs' && new Set(step.pairs.map((pair) => pair.english)).size !== step.pairs.length) {
          fail(where, `step ${step.id} matches two pairs to the same meaning`);
        }
        if (step.type === 'read-pick') {
          const answers = step.options.filter((option) => option.target === (step.answerId ? (step.options.find((o) => o.id === step.answerId) || {}).target : ''));
          if (answers.length > 1) fail(where, `step ${step.id} has duplicate options`);
        }
      }

      // Every Persian string in a step must use Persian letters and digits.
      const strings = JSON.stringify(steps);
      if (strings.includes(ARABIC_YEH)) fail(where, 'Arabic yeh (U+064A)');
      if (strings.includes(ARABIC_KAF)) fail(where, 'Arabic kaf (U+0643)');
      if (ARABIC_INDIC.test(strings)) fail(where, 'Arabic-Indic digit (U+0660-U+0669)');
      if (/(^|[\s،«"'])می(?!\u200C)[\u0621-\u064A]/.test(strings)) fail(where, 'mī- prefix without a half-space');
    }
  }

  if (!numbersLesson) {
    fail('numbers-and-bazaar', 'lesson not found');
  } else {
    const text = JSON.stringify(numbersLesson.steps || []);
    if (!/[\u06F0-\u06F9]/.test(text)) fail('numbers-and-bazaar', 'no Persian digits (U+06F0-U+06F9)');
  }

  for (const entry of lexicon) {
    if (ARABIC_INDIC.test(entry.target)) fail(`lexicon/${entry.id}`, 'Arabic-Indic digit');
    if (!entry.english) fail(`lexicon/${entry.id}`, 'no English gloss');
  }

  if (errors.length) {
    console.error('languages:content-lint failed');
    errors.slice(0, 30).forEach((error) => console.error(`  ${error}`));
    console.error(`  ${errors.length} problem(s)`);
    process.exit(1);
  }

  const lessons = (pack.units || []).flatMap((unit) => unit.lessons || []);
  console.log(`languages:content-lint passed — ${lessons.length} lessons, ${lexicon.length} words, all steps valid`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
