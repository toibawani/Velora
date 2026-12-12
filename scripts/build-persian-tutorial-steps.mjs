#!/usr/bin/env node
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
  const pool = [answer, ...others].slice(0, lang === 'fa' ? 3 : 4);
  const shuffled = shuffle(pool, seed);
  const targetOf = (entry) => (lang === 'fa' ? entry.target : entry.english || entry.target);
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
  const answerId = (options.find((option) => option.target === targetOf(answer)) || options[0]).id;
  return { options, answerId };
}

const pack = JSON.parse(fs.readFileSync(PACK, 'utf8'));

// capture old steps for scene reuse
for (const unit of pack.units) for (const lesson of unit.lessons) lesson.oldSteps = lesson.steps || [];

const lexicon = pack.lexicon?.length ? pack.lexicon : buildLexicon(pack);

for (const entry of lexicon) {
  entry.lessonIds = [];
  entry.unitId = null;
}
for (const unit of pack.units) {
  for (const lesson of unit.lessons) {
    const targets = new Set();
    for (const step of lesson.oldSteps || []) {
      const visit = (value) => {
        if (!value || typeof value !== 'object') return;
        if (typeof value.target === 'string' && typeof value.english === 'string') targets.add(value.target);
        Object.values(value).forEach(visit);
      };
      visit(step);
    }
    for (const item of lesson.items || []) if (item.target) targets.add(item.target);
    for (const entry of lexicon) {
      if (targets.has(entry.target)) {
        entry.lessonIds.push(lesson.id);
        if (!entry.unitId) entry.unitId = unit.id;
      }
    }
  }
}

function wordIdFor(knownIds, word) { return knownIds.has(word.id) ? word.id : undefined; }

for (const unit of pack.units) {
  const kind = UNIT_KIND[unit.id] || 'talk';
  const earlier = [];
  for (const lesson of unit.lessons) {
    lesson.unitId = unit.id;
    const own = lexicon.filter((entry) => entry.lessonIds?.includes(lesson.id));
    const ownItems = (lesson.items || []).map((item) => ({ id: item.id, target: item.target, translit: item.translit || '', english: item.english }));
    const liney = kind === 'story' || kind === 'poetry';
    const unitWords = lexicon.filter((e) => e.unitId === unit.id);
    const inText = lexicon.filter((e) => (lesson.items || []).some((it) => String(it.target || '').includes(e.target)));
    const base = liney
      ? (inText.length >= 3 ? inText : (own.length >= 3 ? own : (unitWords.length ? unitWords : lexicon.slice(0, 8))))
      : (own.length >= 3 ? own : (own.length ? [...own, ...ownItems.filter((i) => !own.some((w) => w.target === i.target))] : (unitWords.length ? unitWords : lexicon.slice(0, 8))));
    const pool = base.length ? base : (lexicon.filter((e) => e.unitId === unit.id).length ? lexicon.filter((e) => e.unitId === unit.id) : ownItems.length ? ownItems : lexicon.slice(0, 8));
    const safePool = pool.slice(0, 8);
    const knownIds = new Set(lexicon.map((e) => e.id));
    const wid = (w) => {
      if (w && knownIds.has(w.id)) return w.id;
      const found = lexicon.find((e) => e.target === w?.target);
      return found ? found.id : undefined;
    };

    const others = (answer, count = 3) => shuffle(
      lexicon.filter((e) => e.id !== answer.id && e.kind !== 'letter' && !sameMeaning(e, answer)),
      `${lesson.id}-${answer.id}`
    ).slice(0, count);

    const sceneStep = (lesson.oldSteps || []).find((s) => s.type === 'scene' || s.type === 'mini_dialogue');

    const used = new Set();
    const nextId = (type) => {
      let index = 1;
      while (used.has(`${type}-${index}`)) index += 1;
      const id = `${type}-${index}`;
      used.add(id);
      return id;
    };
    const steps = [];
    const push = (step) => { if (step) steps.push(step); };

    // notice
    push({
      type: 'notice',
      id: nextId('notice'),
      prompt: 'Three words for this lesson.',
      words: safePool.slice(0, 3).map((w) => ({ wordId: wid(w), target: w.target, translit: w.translit || '', english: w.english })),
      why: safePool[0] ? whyFor(lesson, safePool[0]) : 'Say each one aloud.',
    });

    // interleaved listen-repeat / say / understand
    const lr = (i) => {
      const w = safePool[i % safePool.length];
      return { type: 'listen-repeat', id: nextId('listen-repeat'), wordId: wid(w), target: w.target, translit: w.translit || '', english: w.english, prompt: 'Listen, then say it out loud.' };
    };
    const sy = (i) => {
      const w = safePool[(i + 2) % safePool.length];
      return { type: 'say', id: nextId('say'), wordId: wid(w), target: w.target, translit: w.translit || '', english: w.english, prompt: `Say this in Persian: ${w.english}`, why: whyFor(lesson, w) };
    };
    const un = (i) => {
      const w = safePool[(i + 1) % safePool.length];
      const { options, answerId } = makeOptions(w, others(w, 2), `${lesson.id}-u-${i}`, 'en');
      return { type: 'understand', id: nextId('understand'), wordId: wid(w), audioText: w.target, audioTranslit: w.translit || '', options, answerId, why: `${w.translit || w.target} is ${w.english}.` };
    };
    push(lr(0)); push(sy(0)); push(lr(1)); push(un(0)); push(sy(1)); push(lr(2)); push(sy(2)); push(lr(3)); push(sy(3)); push(sy(4));

    // match-pairs
    const start = 0;
    const picked = safePool.slice(start, start + 4);
    if (picked.length >= 4) {
      push({
        type: 'match-pairs',
        id: nextId('match-pairs'),
        prompt: 'Match each Persian word to its meaning.',
        pairs: picked.map((w, p) => ({ id: `p${p + 1}`, target: w.target, translit: w.translit || '', english: w.english })),
        why: 'These four are the words this lesson keeps coming back to.',
      });
    }

    // role-play
    if (sceneStep) {
      const opts = (sceneStep.options || []).slice(0, 3);
      push({
        type: 'role-play',
        id: nextId('role-play'),
        situation: sceneStep.situation || lesson.canDo,
        partner: {
          speaker: (sceneStep.lines?.[0]?.speaker) || 'Friend',
          target: sceneStep.lines?.[0]?.target || safePool[0]?.target || '',
          translit: sceneStep.lines?.[0]?.translit || safePool[0]?.translit || '',
          english: sceneStep.lines?.[0]?.english || safePool[0]?.english || '',
          wordId: wid(safePool[0]),
        },
        reply: {
          target: opts[0]?.target || safePool[1]?.target || '',
          translit: opts[0]?.translit || safePool[1]?.translit || '',
          english: opts[0]?.english || safePool[1]?.english || '',
          wordId: wid(safePool[1]),
        },
      });
    } else {
      const a = safePool[0]; const b = safePool[1] || safePool[0];
      push({
        type: 'role-play',
        id: nextId('role-play'),
        situation: lesson.canDo,
        partner: { speaker: 'Friend', target: a.target, translit: a.translit || '', english: a.english, wordId: wid(a) },
        reply: { target: b.target, translit: b.translit || '', english: b.english, wordId: wid(b) },
      });
    }

    push(lr(3));
    // read-story if items
    const readings = (lesson.items || []).filter((item) => item.kind === 'reading' || item.kind === 'verse');
    if (readings.length) {
      push({
        type: 'read-story',
        id: nextId('read-story'),
        title: lesson.title,
        lines: readings.map((item) => ({ target: item.target, translit: item.translit || '', english: item.english, wordId: wid(lexicon.find((e) => e.target === item.target) || {}) })),
      });
    } else {
      // extra listen-repeat
      const w = safePool[safePool.length - 1];
      push({
        type: 'listen-repeat',
        id: nextId('listen-repeat'),
        wordId: wid(w),
        target: w.target,
        translit: w.translit || '',
        english: w.english,
        prompt: 'Listen, then say it out loud.',
      });
    }

    // letter-spot for script unit
    if (unit.id === 'sound-and-script') {
      const letters = safePool.filter((w) => Array.from(w.target).length === 1);
      if (letters.length >= 3) {
        const target = letters[0];
        const options = shuffle(letters, `${lesson.id}-ls`).slice(0, 4).map((l, p) => ({ id: `l${p + 1}`, char: l.target, name: l.translit || l.english }));
        const ans = options.find((o) => o.char === target.target);
        push({
          type: 'letter-spot',
          id: nextId('letter-spot'),
          prompt: `Tap the letter that says “${target.translit || target.english}”.`,
          options,
          answerId: ans ? ans.id : options[0].id,
          why: `${target.target} says “${target.translit || target.english}”.`,
        });
      }
    }

    // trim to 14
    lesson.steps = steps.slice(0, 14);
    lesson.wordIds = [...new Set(safePool.map(wid).filter(Boolean))];

    const learned = lexicon.filter((e) => e.lessonIds?.includes(lesson.id));
    earlier.push(...learned);
    delete lesson.oldSteps;
  }
}

for (const entry of lexicon) {
  delete entry.lessonIds;
  delete entry.unitId;
}
pack.lexicon = lexicon;

fs.writeFileSync(PACK, `${JSON.stringify(pack, null, 2)}\n`, 'utf8');
const stepCount = pack.units.flatMap((u) => u.lessons).reduce((s, l) => s + l.steps.length, 0);
console.log(`persian pack: ${lexicon.length} words, ${stepCount} steps`);
