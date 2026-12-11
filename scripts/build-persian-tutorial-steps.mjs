#!/usr/bin/env node
/**
 * Turns the Persian pack's readable lesson material into drillable steps.
 *
 * Every word and phrase comes from the pack: teach cards, the keepsake lists,
 * the pick options and the match pairs the course already had. Nothing here
 * invents Persian. Distractors are other pack words.
 *
 * Run: node scripts/build-persian-tutorial-steps.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PACK = path.join(ROOT, 'src/languages/packs/persian.json');

const { buildLexicon, sameMeaning } = await import(pathToFileURL(path.join(ROOT, 'src/languages/steps/lexicon.js')).href);

const UNIT_KIND = {
  'persian-you-already-know': 'loan',
  'sound-and-script': 'script',
  'first-conversations': 'talk',
  'grammar-through-use': 'grammar',
  'stories-and-real-life': 'story',
  'persian-poetry': 'poetry',
  'advanced-idioms-dialects': 'advanced',
};

const EMBLEMS = {
  'persian-you-already-know': 'بازار',
  'sound-and-script': 'آب',
  'first-conversations': 'سلام',
  'grammar-through-use': 'چای',
  'stories-and-real-life': 'نان',
  'persian-poetry': 'دل',
  'advanced-idioms-dialects': 'چشم',
};

const TEMPLATES = {
  loan: ['teach', 'listen-pick', 'read-pick', 'match-pairs', 'read-pick', 'tile-build', 'teach', 'listen-pick', 'read-pick', 'recall'],
  script: ['teach', 'letter-spot', 'trace', 'letter-join', 'read-pick', 'listen-pick', 'letter-spot', 'tile-build', 'match-pairs', 'read-pick', 'recall'],
  talk: ['teach', 'listen-pick', 'read-pick', 'scene', 'tile-build', 'match-pairs', 'listen-pick', 'scene', 'read-pick', 'recall', 'recall'],
  grammar: ['teach', 'read-pick', 'tile-build', 'match-pairs', 'tile-build', 'read-pick', 'scene', 'recall', 'recall'],
  story: ['teach', 'read-story', 'read-pick', 'tile-build', 'read-story', 'read-pick', 'tile-build', 'read-pick'],
  poetry: ['teach', 'read-story', 'read-pick', 'tile-build', 'read-pick', 'read-story', 'read-pick'],
  advanced: ['teach', 'read-pick', 'scene', 'tile-build', 'match-pairs', 'listen-pick', 'read-pick', 'recall', 'recall'],
};

const EXTRA_BUILDERS = {
  story: ['read-pick', 'tile-build', 'trace'],
  poetry: ['read-pick', 'tile-build', 'trace'],
  script: ['letter-spot', 'letter-join', 'read-pick', 'listen-pick', 'match-pairs'],
};

const hash = (text) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

function rng(seed) {
  let state = hash(seed) || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
}

function shuffle(list, seed) {
  const random = rng(seed);
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const WORDS = (text) => String(text).split(/\s+/).filter(Boolean);

/** Short reason lines, taken from what the lesson already says. */
function whyFor(lesson, word) {
  if (word.why) return word.why;
  if (word.etymology) return word.etymology;
  const curiosity = lesson.curiosity?.story;
  if (curiosity) {
    const first = curiosity.split(/(?<=\.)\s/)[0];
    if (first && first.length <= 170) return first;
  }
  return `${word.target} — ${word.english}. Say it out loud once before you move on.`;
}

function makeOptions(answer, others, seed, lang = 'fa') {
  const pool = [answer, ...others].slice(0, 4);
  const shuffled = shuffle(pool, seed);
  const targetOf = (entry) => (lang === 'fa' ? entry.target : entry.english || entry.target);
  // Put the answer at a position that changes from step to step. The first
  // version left it first half the time, which turned a quiz into a habit.
  const at = hash(`${seed}-place`) % shuffled.length;
  const answerAt = shuffled.findIndex((entry) => targetOf(entry) === targetOf(answer));
  if (answerAt >= 0 && at !== answerAt) {
    const [moved] = shuffled.splice(answerAt, 1);
    shuffled.splice(at, 0, moved);
  }
  const options = shuffled.map((entry, index) => ({
    id: `o${index + 1}`,
    target: targetOf(entry),
    translit: lang === 'fa' ? entry.translit || '' : '',
    english: lang === 'fa' ? entry.english || '' : '',
  }));
  const answerId = options.find((option) => option.target === targetOf(answer))?.id;
  return { options, answerId: answerId || options[0].id };
}

function build(lesson, lexicon, earlier, kind) {
  const unitWords = lexicon.filter((entry) => entry.unitId === lesson.unitId);
  const own = lexicon.filter((entry) => entry.lessonIds?.includes(lesson.id));
  // Words from the lesson first; if it teaches only two or three, borrow the
  // nearest words in the same chapter so a drill has enough to work with.
  const ownItems = (lesson.items || []).map((item) => ({
    id: item.id,
    target: item.target,
    translit: item.translit || '',
    english: item.english,
  }));
  const liney = kind === 'story' || kind === 'poetry';
  const base = liney
    ? ownItems.length
      ? ownItems
      : own
    : own.length >= 3
      ? own
      : own.length
        ? [...own, ...ownItems.filter((item) => !own.some((word) => word.target === item.target))]
        : ownItems;
  const pool = base.length
    ? base
    : unitWords.length
      ? unitWords
      : ownItems.length
        ? ownItems
        : lexicon.slice(0, 8);
  const safePool = pool.slice(0, 8);
  const knownIds = new Set(lexicon.map((entry) => entry.id));
  const wordIdFor = (word) => (knownIds.has(word.id) ? word.id : undefined);
  const ctx = { lesson, lexicon, safePool, earlier, seedBase: lesson.id, used: new Set(), steps: [] };

  const nextId = (type) => {
    let index = 1;
    while (ctx.used.has(`${type}-${index}`)) index += 1;
    const id = `${type}-${index}`;
    ctx.used.add(id);
    return id;
  };

  const others = (answer, count = 3) =>
    shuffle(
      lexicon.filter(
        (entry) => entry.id !== answer.id && entry.kind !== 'letter' && !sameMeaning(entry, answer)
      ),
      `${lesson.id}-${answer.id}`
    ).slice(0, count);

  const builders = {
    teach(index) {
      const word = safePool[index % safePool.length];
      return {
        type: 'teach',
        id: nextId('teach'),
        wordId: wordIdFor(word),
        target: word.target,
        translit: word.translit || '',
        english: word.english,
        why: whyFor(lesson, word),
      };
    },

    'listen-pick'(index) {
      const word = safePool[index % safePool.length];
      const { options, answerId } = makeOptions(word, others(word), `${lesson.id}-lp-${index}`);
      return {
        type: 'listen-pick',
        id: nextId('listen-pick'),
        wordId: wordIdFor(word),
        prompt: 'What did you hear?',
        audioText: word.target,
        audioTranslit: word.translit || '',
        options,
        answerId,
        why: `Listen for the first sound: ${word.translit || word.target}.`,
      };
    },

    'read-pick'(index) {
      const word = safePool[index % safePool.length];
      const direction = index % 2 === 0 ? 'fa-en' : 'en-fa';
      const distract = others(word);
      if (direction === 'fa-en') {
        const { options, answerId } = makeOptions(word, distract, `${lesson.id}-rp-${index}`, 'en');
        return {
          type: 'read-pick',
          id: nextId('read-pick'),
          wordId: wordIdFor(word),
          prompt: `What does this mean?`,
          direction,
          target: word.target,
          translit: word.translit || '',
          options,
          answerId,
          why: `${word.translit || word.target} is ${word.english}.`,
        };
      }
      const { options, answerId } = makeOptions(word, distract, `${lesson.id}-rp-${index}`, 'fa');
      return {
        type: 'read-pick',
        id: nextId('read-pick'),
        wordId: wordIdFor(word),
        prompt: `Which one is “${word.english}”?`,
        direction,
        target: word.english,
        translit: '',
        options,
        answerId,
        why: `${word.english} is ${word.target} (${word.translit || ''}).`.replace(' ()', ''),
      };
    },

    'match-pairs'(index) {
      const start = index % Math.max(1, safePool.length);
      const rotated = [...safePool.slice(start), ...safePool.slice(0, start)];
      const picked = rotated.slice(0, 4);
      if (picked.length < 4) return null;
      return {
        type: 'match-pairs',
        id: nextId('match-pairs'),
        prompt: 'Match each Persian word to its meaning.',
        pairs: picked.map((word, position) => ({
          id: `p${position + 1}`,
          target: word.target,
          translit: word.translit || '',
          english: word.english,
        })),
        why: 'These four are the words this lesson keeps coming back to.',
      };
    },

    'tile-build'(index) {
      const word = safePool[index % safePool.length];
      const pieces = word.target.includes(' ') ? WORDS(word.target) : Array.from(word.target);
      // More than seven tiles turns a word-order task into a memory test.
      if (pieces.length < 2 || pieces.length > 7) return null;
      const order = shuffle(pieces.map((piece, position) => ({ piece, position })), `${lesson.id}-tb-${index}`);
      const tiles = order.map((entry, position) => ({
        id: `t${position + 1}`,
        target: entry.piece,
        translit: '',
        source: entry.position,
      }));
      const answerIds = [...tiles].sort((first, second) => first.source - second.source).map((tile) => tile.id);
      return {
        type: 'tile-build',
        id: nextId('tile-build'),
        prompt: `Build “${word.english}” in Persian.`,
        lang: 'fa',
        wordId: wordIdFor(word),
        tiles: tiles.map(({ source, ...tile }) => tile),
        answerIds,
        why: `${word.target}${word.translit ? ` — ${word.translit}` : ''}`,
      };
    },

    'letter-spot'(index) {
      const letters = safePool.filter((word) => Array.from(word.target).length === 1);
      if (letters.length < 3) return null;
      const target = letters[index % letters.length];
      const options = shuffle(letters, `${lesson.id}-ls-${index}`)
        .slice(0, 4)
        .map((letter, position) => ({
          id: `l${position + 1}`,
          char: letter.target,
          name: letter.translit || letter.english,
        }));
      const answer = options.find((option) => option.char === target.target);
      return {
        type: 'letter-spot',
        id: nextId('letter-spot'),
        prompt: `Tap the letter that says “${target.translit || target.english}”.`,
        options,
        answerId: answer ? answer.id : options[0].id,
        why: `${target.target} says “${target.translit || target.english}”. ${target.english}.`,
      };
    },

    'letter-join'(index) {
      const word = safePool[index % safePool.length];
      const pieces = Array.from(word.target);
      if (pieces.length < 2) return null;
      const letters = pieces.map((char, position) => ({
        id: `j${position + 1}`,
        char,
        name: char,
      }));
      const pool = shuffle(letters, `${lesson.id}-lj-${index}`);
      // A word can repeat a letter (ممنون has two م and two ن). Take each tile
      // once, by position, or the same id answers for both and the word can
      // never be assembled.
      const taken = new Set();
      const answerIds = pieces.map((char) => {
        const letter = pool.find((item) => item.char === char && !taken.has(item.id));
        if (!letter) throw new Error(`letter-join cannot spell ${word.target}`);
        taken.add(letter.id);
        return letter.id;
      });
      return {
        type: 'letter-join',
        id: nextId('letter-join'),
        prompt: `Join the letters into ${word.english}.`,
        wordId: wordIdFor(word),
        targetWord: word.target,
        translit: word.translit || '',
        english: word.english,
        letters: pool,
        answerIds,
        why: `The first letter reaches forward; the last one closes the word. That is ${word.target}.`,
      };
    },

    trace(index) {
      const word = safePool[index % safePool.length];
      return {
        type: 'trace',
        id: nextId('trace'),
        wordId: wordIdFor(word),
        prompt: `Trace ${word.target}, right to left.`,
        glyph: word.target,
        translit: word.translit || '',
        english: word.english,
        why: 'Trace it once with your finger, then check the shape against the model.',
      };
    },

    scene(index) {
      const dialogue = (lesson.oldSteps || []).find((step) => step.type === 'mini_dialogue');
      if (!dialogue) return null;
      const options = (dialogue.options || []).slice(0, 3);
      return {
        type: 'scene',
        id: nextId('scene'),
        prompt: dialogue.prompt || 'What do you say?',
        situation: dialogue.context || lesson.canDo,
        lines: (dialogue.lines || []).map((line) => ({
          speaker: line.speaker,
          target: line.target,
          translit: line.translit || '',
          english: line.english,
        })),
        options: options.map((option) => ({
          id: option.id,
          target: option.target,
          translit: option.translit || '',
          english: option.english,
        })),
        answerId: dialogue.answerId,
        why: dialogue.explanation || 'This is what a Persian speaker would say here.',
      };
    },

    'read-story'(index) {
      const paragraphs = (lesson.items || []).filter((item) => item.kind === 'reading' || item.kind === 'verse');
      if (!paragraphs.length) return null;
      const text = paragraphs.map((item) => item.target).join(' ');
      const inside = safePool.filter((word) => text.includes(word.target));
      const outside = lexicon.filter((word) => !text.includes(word.target) && word.target.length > 1);
      if (inside.length < 1 || outside.length < 2) return null;
      const answer = inside[index % inside.length];
      const rawOptions = makeOptions(answer, shuffle(outside, `${lesson.id}-rs`).slice(0, 3), `${lesson.id}-rs-${index}`, 'fa');
      const options = rawOptions.options.map((option) => ({ ...option, english: '' }));
      const answerId = rawOptions.answerId;
      return {
        type: 'read-story',
        id: nextId('read-story'),
        title: lesson.title,
        paragraphs: paragraphs.map((item) => ({
          target: item.target,
          translit: item.translit || '',
          english: item.english,
        })),
        question: {
          prompt: 'Which of these words appears in the passage?',
          options,
          answerId,
          why: `${answer.target} (${answer.translit || answer.english}) is in the text above.`,
        },
      };
    },
  };

  const recall = (index) => {
    const source = earlier.length ? earlier : safePool;
    const word = source[index % source.length];
    const { options, answerId } = makeOptions(word, others(word), `${lesson.id}-recall-${index}`, 'en');
    return {
      type: 'read-pick',
      id: nextId('read-pick'),
      wordId: wordIdFor(word),
      prompt: 'From earlier: which one is this?',
      direction: 'fa-en',
      target: word.target,
      translit: word.translit || '',
      options: options.map((option) => ({
        id: option.id,
        target: option.target,
        translit: '',
        english: '',
      })),
      answerId,
      why: `${word.target} — ${word.english}. It came back because it was taught earlier.`,
      recall: true,
    };
  };

  const safePoolIds = safePool.map((word) => wordIdFor(word));
  const template = TEMPLATES[kind] || TEMPLATES.talk;
  const counters = {};
  const steps = [];
  const seen = new Set();
  const push = (step) => {
    if (!step) return;
    const key = `${step.type}:${step.answerId || step.target || step.targetWord || step.id}`;
    if (seen.has(key)) return;
    seen.add(key);
    steps.push(step);
  };
  for (const slot of template) {
    counters[slot] = (counters[slot] || 0) + 1;
    push(slot === 'recall' ? recall(counters[slot]) : builders[slot] ? builders[slot](counters[slot]) : null);
  }
  // Fill to ten with a rotating set of builders, so a lesson with only four
  // words still gets ten different questions instead of four repeated ones.
  const extras = EXTRA_BUILDERS[kind] || ['read-pick', 'tile-build', 'listen-pick', 'match-pairs', 'trace', 'read-pick', 'tile-build', 'listen-pick'];
  let guard = 0;
  while (steps.length < 10 && guard < 120) {
    const slot = extras[guard % extras.length];
    counters[slot] = (counters[slot] || 0) + 1;
    const candidate = builders[slot] ? builders[slot](counters[slot]) : null;
    const last = steps[steps.length - 1];
    const before = steps[steps.length - 2];
    const wouldTriple = candidate && last && before && last.type === candidate.type && before.type === candidate.type;
    if (candidate && !wouldTriple) push(candidate);
    guard += 1;
  }
  return steps.slice(0, 14);
}

function checkMix(steps) {
  let teach = 0;
  for (let index = 0; index < steps.length; index += 1) {
    if (steps[index].type === 'teach') teach += 1;
    if (index > 0 && steps[index].type === steps[index - 1].type && steps[index].type === 'teach') {
      throw new Error('two teach cards in a row');
    }
  }
  if (teach > 3) throw new Error('more than three teach cards');
}

const pack = JSON.parse(fs.readFileSync(PACK, 'utf8'));
const alreadyConverted = (pack.units || []).every((unit) =>
  (unit.lessons || []).every((lesson) => (lesson.steps || []).every((step) => step.id))
);
if (alreadyConverted && pack.lexicon?.length) {
  console.log('persian pack already converted; nothing to do');
  process.exit(0);
}
const lexicon = pack.lexicon?.length ? pack.lexicon : buildLexicon(pack);

// Attach unit and lesson membership so the builder can draw nearby words.
for (const unit of pack.units) {
  for (const lesson of unit.lessons) {
    lesson.oldSteps = lesson.steps || [];
  }
}
for (const entry of lexicon) {
  entry.lessonIds = [];
  entry.unitId = null;
}
for (const unit of pack.units) {
  for (const lesson of unit.lessons) {
    const targets = new Set();
    for (const step of lesson.oldSteps) {
      const visit = (value) => {
        if (!value || typeof value !== 'object') return;
        if (typeof value.target === 'string' && typeof value.english === 'string') targets.add(value.target);
        Object.values(value).forEach(visit);
      };
      visit(step);
    }
    for (const item of lesson.items || []) targets.add(item.target);
    for (const entry of lexicon) {
      if (targets.has(entry.target)) {
        entry.lessonIds.push(lesson.id);
        if (!entry.unitId) entry.unitId = unit.id;
      }
    }
  }
}

for (const unit of pack.units) {
  const kind = UNIT_KIND[unit.id] || 'talk';
  const earlier = [];
  for (const lesson of unit.lessons) {
    lesson.unitId = unit.id;
    const steps = build(lesson, lexicon, [...earlier], kind);
    checkMix(steps);
    const cleaned = steps;
    lesson.steps = cleaned;
    lesson.wordIds = [...new Set(safePoolIds)].filter(Boolean);
    const learned = lexicon.filter((entry) => entry.lessonIds.includes(lesson.id));
    earlier.push(...learned);
    delete lesson.oldSteps;
  }

  // One Persian word on the chapter header, from the chapter's own words.
  const unitWords = lexicon.filter((entry) => entry.unitId === unit.id && entry.target.length <= 14);
  const wanted = EMBLEMS[unit.id];
  const firstLessonWords = lexicon.filter((entry) => entry.lessonIds?.includes(unit.lessons[0].id));
  const short = (list) =>
    list
      .filter((entry) => entry.target.length <= 10 && !/[.؟!،]/.test(entry.target))
      .sort((first, second) => first.target.length - second.target.length)[0];
  const emblem =
    unitWords.find((entry) => entry.target === wanted) ||
    short(firstLessonWords) ||
    short(unitWords) ||
    firstLessonWords[0] ||
    unitWords[0];
  if (emblem) {
    unit.emblem = { target: emblem.target, translit: emblem.translit || '', english: emblem.english, wordId: emblem.id };
  }
}

for (const entry of lexicon) {
  delete entry.lessonIds;
  delete entry.unitId;
}
pack.lexicon = lexicon;

fs.writeFileSync(PACK, `${JSON.stringify(pack, null, 2)}\n`, 'utf8');
const stepCount = pack.units.flatMap((unit) => unit.lessons).reduce((sum, lesson) => sum + lesson.steps.length, 0);
console.log(`persian pack: ${lexicon.length} words, ${stepCount} steps across ${pack.units.length} units`);
