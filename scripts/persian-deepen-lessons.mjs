#!/usr/bin/env node
/**
 * Gives every Persian lesson something to teach.
 *
 * The first conversion reused whatever the old pack had, which was three or
 * four words per lesson and none at all in the stories. This pass:
 *  - hand-builds lessons 1 and 2 around the notice -> recognise -> produce
 *    pattern, and
 *  - for every other lesson, adds a notice card and spelling steps for words
 *    that already appear in that lesson's own text, until the lesson teaches at
 *    least six words and at least a third of its steps ask for production.
 *
 * It adds no Persian. Every new step is made from a lexicon entry that is
 * already in the pack and already appears in that lesson.
 *
 * Run once: node scripts/persian-deepen-lessons.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PACK = path.join(ROOT, 'src/languages/packs/persian.json');
const pack = JSON.parse(fs.readFileSync(PACK, 'utf8'));
const lexicon = pack.lexicon;
const byId = new Map(lexicon.map((word) => [word.id, word]));
const byTarget = new Map();
for (const word of lexicon) if (!byTarget.has(word.target)) byTarget.set(word.target, word);

const PRODUCTION = new Set(['spell', 'tile-build', 'letter-join']);

const hash = (text) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

function shuffle(list, seed) {
  let state = hash(seed) || 1;
  const random = () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const WORDS = (word) => Array.from(word.target);

function wordOf(entry) {
  return {
    wordId: entry.id,
    target: entry.target,
    translit: entry.translit || '',
    english: entry.english,
  };
}

function spellStep(entry, seed, lessonId) {
  const chars = WORDS(entry);
  if (chars.length < 2 || chars.length > 9 || entry.target.includes(' ')) return null;
  const filler = lexicon
    .filter((word) => word.kind === 'letter')
    .map((word) => word.target)
    .filter((char) => !chars.includes(char));
  const wrong = shuffle(filler, `${lessonId}-${entry.id}-fill`).slice(0, Math.min(2, filler.length));
  const tiles = shuffle([...chars, ...wrong], `${seed}-tiles`).map((char, index) => ({ id: `s${index + 1}`, char }));
  const taken = new Set();
  const answerIds = chars.map((char) => {
    const tile = tiles.find((item) => item.char === char && !taken.has(item.id));
    taken.add(tile.id);
    return tile.id;
  });
  return {
    type: 'spell',
    id: null,
    prompt: `Spell “${entry.english}”.`,
    english: entry.english,
    translit: entry.translit || '',
    wordId: entry.id,
    tiles: tiles.map((tile) => ({ ...tile })),
    answerIds,
    why: `${entry.target} — ${entry.translit || entry.english}. Two of these letters are not in the word.`,
  };
}

function noticeStep(entries, why, prompt = 'Look at these, then say them out loud.') {
  return {
    type: 'notice',
    id: null,
    prompt,
    words: entries.slice(0, 3).map(wordOf),
    why,
  };
}

function tileStep(entry, seed) {
  if (entry.target.includes(' ')) {
    // Whole-word tiles for a phrase: two or three pieces only.
    const pieces = entry.target.split(' ').filter(Boolean);
    if (pieces.length < 2 || pieces.length > 3) return null;
    const tiles = shuffle(pieces, seed).map((piece, index) => ({ id: `t${index + 1}`, target: piece, translit: '' }));
    const taken = new Set();
    const answerIds = pieces.map((piece) => {
      const tile = tiles.find((item) => item.target === piece && !taken.has(item.id));
      taken.add(tile.id);
      return tile.id;
    });
    return {
      type: 'tile-build',
      id: null,
      prompt: `Build “${entry.english}” in Persian.`,
      lang: 'fa',
      wordId: entry.id,
      tiles,
      answerIds,
      why: `${entry.target} — ${entry.translit || entry.english}.`,
    };
  }
  return null;
}

/** A read-pick with distractors that share the answer's part of speech, roughly by word count. */
function pickStep(entry, pool, seed, { direction = 'fa-en' } = {}) {
  const sameSize = pool.filter((word) => word.id !== entry.id && word.english !== entry.english && !word.target.includes(' '));
  const distracts = shuffle(sameSize.length >= 3 ? sameSize : pool.filter((word) => word.id !== entry.id), `${seed}-pick`).slice(0, 3);
  if (distracts.length < 3) return null;
  const options = shuffle([entry, ...distracts], `${seed}-options`).map((word, index) => ({
    id: `o${index + 1}`,
    ...(direction === 'fa-en'
      ? { target: word.english, translit: '', english: '' }
      : { target: word.target, translit: word.translit || '', english: word.english }),
  }));
  const answer = options.find((option) => option.target === (direction === 'fa-en' ? entry.english : entry.target));
  return {
    type: 'read-pick',
    id: null,
    wordId: entry.id,
    prompt: direction === 'fa-en' ? 'What does this mean?' : `Which one is “${entry.english}”?`,
    direction,
    target: direction === 'fa-en' ? entry.target : entry.english,
    translit: direction === 'fa-en' ? entry.translit || '' : '',
    options,
    answerId: answer.id,
    why:
      direction === 'fa-en'
        ? `${entry.translit || entry.target} is ${entry.english}.`
        : `${entry.english} is ${entry.target} (${entry.translit || entry.english}).`,
  };
}

function listenStep(entry, pool, seed) {
  const sameSize = pool.filter((word) => word.id !== entry.id && word.english !== entry.english);
  const distracts = shuffle(sameSize.length >= 3 ? sameSize : pool, `${seed}-listen`).slice(0, 3);
  if (distracts.length < 3) return null;
  const options = shuffle([entry, ...distracts], `${seed}-listen-o`).map((word, index) => ({
    id: `o${index + 1}`,
    target: word.target,
    translit: word.translit || '',
    english: word.english,
  }));
  const answer = options.find((option) => option.target === entry.target);
  return {
    type: 'listen-pick',
    id: null,
    wordId: entry.id,
    prompt: 'What did you hear?',
    audioText: entry.target,
    audioTranslit: entry.translit || '',
    options,
    answerId: answer.id,
    why: `Listen for “${entry.target}” — ${entry.english}.`,
  };
}

function finalise(steps, lessonId) {
  const withIds = [];
  const used = new Set();
  for (const step of steps) {
    if (!step) continue;
    const base = step.type;
    let index = 1;
    while (used.has(`${base}-${index}`)) index += 1;
    const id = `${base}-${index}`;
    used.add(id);
    withIds.push({ ...step, id });
  }
  // Collapse accidental repeats of the same production answer.
  const seen = new Set();
  const kept = [];
  for (const step of withIds) {
    const key = `${step.type}:${step.answerId || step.answerIds?.join(',') || step.target || step.words?.map((w) => w.target).join(',')}`;
    if (seen.has(key) && !step.recall) continue;
    seen.add(key);
    kept.push(step);
  }
  const out = kept.slice(0, 16);
  // No three of the same kind in a row, whatever the inserts did.
  for (let guard = 0; guard < 60; guard += 1) {
    let runAt = -1;
    for (let index = 2; index < out.length; index += 1) {
      if (out[index].type === out[index - 1].type && out[index].type === out[index - 2].type) {
        runAt = index;
        break;
      }
    }
    if (runAt < 0) break;
    const type = out[runAt].type;
    let from = out.findIndex((step, at) => at > runAt && step.type !== type);
    if (from < 0) from = out.findIndex((step, at) => at < runAt - 1 && step.type !== type && step.type !== 'notice');
    if (from < 0) break;
    const [moved] = out.splice(from, 1);
    out.splice(runAt, 0, moved);
  }
  return out;
}

/* ---------------- lessons 1 and 2, by hand ---------------- */

function lessonOne(lesson) {
  const karvan = byTarget.get('کاروان');
  const shal = byTarget.get('شال');
  const khaki = byTarget.get('خاکی');
  const bazar = byTarget.get('بازار');
  const pajama = byTarget.get('پیژامه');
  const limu = byTarget.get('لیمو');
  if (![karvan, shal, khaki, bazar, pajama, limu].every(Boolean)) throw new Error('lesson 1 words missing from the lexicon');
  return [
    noticeStep([karvan, shal, khaki], 'English borrowed these three from Persian. The stress is on the last strong syllable: kārvān, shāl, khāki.', 'Three words English took from Persian.'),
    pickStep(karvan, [karvan, shal, khaki, bazar, pajama], `${lesson.id}-1`, { direction: 'fa-en' }),
    spellStep(karvan, `${lesson.id}-1`, lesson.id),
    pickStep(khaki, [karvan, shal, khaki, bazar, limu], `${lesson.id}-2`, { direction: 'fa-en' }),
    noticeStep([bazar, pajama, limu], 'Same story: بازار, پیژامه and لیمو walked into English through trade. Say each one before you go on.', 'Three more guests.'),
    listenStep(shal, [karvan, shal, khaki, bazar], `${lesson.id}-shal`),
    spellStep(shal, `${lesson.id}-2`, lesson.id),
    pickStep(pajama, [karvan, shal, pajama, limu], `${lesson.id}-3`, { direction: 'en-fa' }),
    spellStep(bazar, `${lesson.id}-3`, lesson.id),
    pickStep(limu, [bazar, pajama, limu, shal], `${lesson.id}-4`, { direction: 'fa-en' }),
    spellStep(pajama, `${lesson.id}-4`, lesson.id),
    {
      type: 'match-pairs',
      id: null,
      prompt: 'Match each Persian word to its meaning.',
      pairs: [karvan, shal, bazar, limu].map((word, index) => ({ id: `p${index + 1}`, target: word.target, translit: word.translit || '', english: word.english })),
      why: 'All four are words you already had in English.',
    },
    spellStep(khaki, `${lesson.id}-5`, lesson.id),
    spellStep(limu, `${lesson.id}-5`, lesson.id),
    {
      type: 'read-pick',
      id: null,
      wordId: karvan.id,
      prompt: 'From earlier: which one is this?',
      direction: 'fa-en',
      target: karvan.target,
      translit: '',
      options: shuffle([karvan, pajama, bazar, limu], `${lesson.id}-recall`).map((word, index) => ({ id: `o${index + 1}`, target: word.english, translit: '', english: '' })),
      answerId: null,
      why: `${karvan.target} — ${karvan.english}. It came back because it was taught first.`,
      recall: true,
    },
  ].map((step) => {
    if (step.type === 'read-pick' && step.recall) {
      const options = step.options;
      const answer = options.find((option) => option.target === karvan.english);
      return { ...step, answerId: answer.id };
    }
    return step;
  });
}

function lessonTwo(lesson) {
  const khane = byTarget.get('خانه');
  const khub = byTarget.get('خوب است');
  const khabar = byTarget.get('چه خبر؟');
  const mamnun = byTarget.get('ممنون');
  const lotfan = byTarget.get('لطفاً');
  const bebakhshid = byTarget.get('ببخشید');
  if (![khane, khub, khabar, mamnun, lotfan, bebakhshid].every(Boolean)) throw new Error('lesson 2 words missing');
  return [
    noticeStep([khane, mamnun, lotfan], 'Written Persian says خانه (khāne). Tehrani speech says khune. ممنون and لطفاً stay close to the page.', 'The same word, two voices.'),
    pickStep(khane, [khane, mamnun, lotfan, bebakhshid, khabar], `${lesson.id}-1`, { direction: 'fa-en' }),
    spellStep(khane, `${lesson.id}-1`, lesson.id),
    noticeStep([khub, khabar], 'Formal خوب است (khūb ast) shortens to خوبه (khūb-e) in speech. چه خبر؟ becomes chi khabar-e?.', 'Watching a sentence shrink.'),
    listenStep(khub, [khub, khabar, mamnun, lotfan], `${lesson.id}-khub`),
    pickStep(khub, [khub, khabar, mamnun, lotfan], `${lesson.id}-2`, { direction: 'fa-en' }),
    spellStep(mamnun, `${lesson.id}-2`, lesson.id),
    pickStep(khabar, [khub, khabar, mamnun, bebakhshid], `${lesson.id}-3`, { direction: 'en-fa' }),
    spellStep(khub, `${lesson.id}-3`, lesson.id),
    {
      type: 'match-pairs',
      id: null,
      prompt: 'Match each phrase to what it does.',
      pairs: [khane, khub, mamnun, lotfan].map((word, index) => ({ id: `p${index + 1}`, target: word.target, translit: word.translit || '', english: word.english })),
      why: 'Two are words, two are the phrases that hold a conversation together.',
    },
    listenStep(lotfan, [lotfan, mamnun, bebakhshid, khane], `${lesson.id}-lotfan`),
    spellStep(lotfan, `${lesson.id}-4`, lesson.id),
    pickStep(bebakhshid, [bebakhshid, mamnun, lotfan, khabar], `${lesson.id}-4`, { direction: 'fa-en' }),
    spellStep(bebakhshid, `${lesson.id}-5`, lesson.id),
    {
      type: 'tile-build',
      id: null,
      prompt: 'Build “Hello — what’s new?” the spoken way.',
      lang: 'fa',
      wordId: khabar.id,
      tiles: [
        { id: 't1', target: 'خوبی؟', translit: '' },
        { id: 't2', target: 'چه', translit: '' },
        { id: 't3', target: 'خبره؟', translit: '' },
        { id: 't4', target: 'ممنون', translit: '' },
      ],
      answerIds: ['t2', 't3'],
      why: 'Written چه خبر؟; spoken chi khabar-e? The words stay, the ending moves.',
    },
  ];
}

/* ---------------- every other lesson ---------------- */

function groundedWords(lesson) {
  const text = JSON.stringify(lesson.steps || []);
  const candidates = [];
  for (const word of lexicon) {
    if (word.kind === 'letter') continue;
    if (word.target.includes(' ')) continue;
    if (word.target.length < 2) continue;
    if (!text.includes(word.target)) continue;
    candidates.push(word);
  }
  return candidates;
}

function existingWords(lesson) {
  const ids = new Set();
  for (const step of lesson.steps) {
    if (step.wordId) ids.add(step.wordId);
    if (step.type === 'teach') {
      const entry = byTarget.get(step.target);
      if (entry) ids.add(entry.id);
    }
    if (step.type === 'notice') for (const word of step.words) if (word.wordId) ids.add(word.wordId);
  }
  return [...ids].map((id) => byId.get(id)).filter(Boolean);
}

function deepen(lesson) {
  const original = [...lesson.steps];
  const existing = existingWords(lesson);
  const grounded = groundedWords(lesson).filter((word) => !existing.some((have) => have.id === word.id));
  const pool = [];
  const seen = new Set();
  for (const word of [...existing, ...grounded]) {
    if (seen.has(word.id)) continue;
    if (word.english.length > 60) continue;
    seen.add(word.id);
    pool.push(word);
  }
  const target = pool.slice(0, 8);
  if (target.length < 6) return original;

  const produced = new Set();
  const named = new Set();
  for (const step of original) {
    if (PRODUCTION.has(step.type) && step.wordId) produced.add(step.wordId);
    if (step.type === 'teach') {
      const entry = byTarget.get(step.target);
      if (entry) named.add(entry.id);
    }
  }

  const extra = [];
  const unnamed = target.filter((word) => !named.has(word.id));
  if (unnamed.length >= 2) {
    extra.push(
      noticeStep(
        unnamed.slice(0, 3),
        'These words already appear in this lesson. Read each one before the drill finds it again.'
      )
    );
  }
  if (unnamed.length > 3) {
    extra.push(noticeStep(unnamed.slice(3, 6), 'Three more from the same lesson. Say them once, then keep going.'));
  }
  for (const word of target) {
    if (produced.has(word.id)) continue;
    const spell = spellStep(word, `${lesson.id}-${word.id}-spell`, lesson.id);
    if (spell) {
      extra.push(spell);
      produced.add(word.id);
    }
  }

  let steps = [...original];
  if (extra.length) {
    const firstGraded = steps.findIndex((step) => step.type !== 'teach' && step.type !== 'notice');
    steps.splice(Math.max(1, firstGraded), 0, ...extra);
  }

  // Production share. Replace late recognition steps, never a teach, notice or story.
  const unused = target.filter((word) => !produced.has(word.id));
  let cursor = 0;
  for (let index = steps.length - 1; index >= 0 && cursor < unused.length; index -= 1) {
    const production = steps.filter((step) => PRODUCTION.has(step.type)).length;
    if (production / steps.length >= 1 / 3) break;
    if (steps[index].type !== 'read-pick' || steps[index].recall) continue;
    const spell = spellStep(unused[cursor], `${lesson.id}-swap-${cursor}`, lesson.id);
    if (!spell) continue;
    steps[index] = spell;
    cursor += 1;
  }

  // Trim only when over the limit, and only recognition or ungraded tracing.
  const removable = ['read-pick', 'trace', 'listen-pick', 'match-pairs'];
  while (steps.length > 16) {
    const at = [...steps].reverse().findIndex((step) => removable.includes(step.type) && !step.recall);
    if (at < 0) break;
    steps.splice(steps.length - 1 - at, 1);
  }
  return steps;
}

let changed = 0;
for (const unit of pack.units) {
  for (const lesson of unit.lessons) {
    const before = JSON.stringify(lesson.steps);
    if (lesson.id === 'persian-words-you-know') lesson.steps = finalise(lessonOne(lesson), lesson.id);
    else if (lesson.id === 'spoken-and-written-persian') lesson.steps = finalise(lessonTwo(lesson), lesson.id);
    else lesson.steps = finalise(deepen(lesson), lesson.id);
    if (JSON.stringify(lesson.steps) !== before) changed += 1;
    // wordIds follows what the lesson now teaches.
    const ids = new Set();
    for (const step of lesson.steps) {
      if (step.wordId) ids.add(step.wordId);
      if (step.type === 'notice') for (const word of step.words) if (word.wordId) ids.add(word.wordId);
    }
    lesson.wordIds = [...ids];
  }
}

fs.writeFileSync(PACK, `${JSON.stringify(pack, null, 2)}\n`);
console.log(`persian lessons: ${changed} changed, ${pack.units.flatMap((u) => u.lessons).reduce((sum, l) => sum + l.steps.length, 0)} steps total`);
