/**
 * The word list, built from what the pack already contains.
 *
 * Review needs a stable id per word, and the pack's steps carry words inline
 * (a teach card, a keepsake list, three pick options) as often as they carry
 * `items`. This module walks the pack once and produces one entry per distinct
 * Persian word, reusing an `items` id when there is one.
 */

const ZWNJ = /\u200C/g;

function clean(value) {
  return String(value || '')
    .replace(ZWNJ, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Targets that are lists or pairs, not a word a person can review. */
function isReviewable(target) {
  if (!target) return false;
  if (target.length > 48) return false;
  if (/[·؛()]/.test(target)) return false;
  if (/\s\/\s|\s—\s/.test(target)) return false;
  if (/[A-Za-z]/.test(target)) return false;
  if (!/[\u0600-\u06FF]/.test(target)) return false;
  return true;
}

function slugFromTranslit(translit) {
  const ascii = String(translit || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
  return ascii || 'word';
}

function uniqueId(base, taken) {
  let id = base;
  let counter = 2;
  while (taken.has(id)) {
    id = `${base}-${counter}`;
    counter += 1;
  }
  taken.add(id);
  return id;
}

export function buildLexicon(pack) {
  // The pack ships its own word list. Use it: ids must stay stable between the
  // file, the review sheet and a learner's stored boxes.
  if (Array.isArray(pack?.lexicon) && pack.lexicon.length) return pack.lexicon;
  const entries = [];
  const byKey = new Map();
  const taken = new Set();

  const add = (raw, prefix = '') => {
    if (!raw || !isReviewable(clean(raw.target))) return null;
    const target = clean(raw.target);
    // A reviewable word is short enough to hold in the head. Whole story lines
    // are handled by read-story steps, not by the word boxes.
    if (target.length > 24) return null;
    const key = target;
    if (byKey.has(key)) return byKey.get(key);
    const base = raw.id && /^[a-z0-9-]+$/.test(raw.id)
      ? raw.id
      : `${prefix}${slugFromTranslit(raw.translit || raw.english)}`;
    const english = clean(raw.english) || clean(raw.meaning);
    // A gloss that is itself Persian ("formal: اعلام کرد") cannot be offered as
    // an English meaning, and it would put Latin and Persian in one string.
    if (/[\u0600-\u06FF]/.test(english)) return null;
    const entry = {
      id: uniqueId(base, taken),
      target,
      translit: clean(raw.translit),
      english,
      kind: raw.kind || 'word',
    };
    entries.push(entry);
    byKey.set(key, entry);
    return entry;
  };

  for (const category of pack?.wordBank || []) {
    for (const item of category.items || []) add(item, 'wb-');
  }

  for (const unit of pack?.units || []) {
    for (const lesson of unit.lessons || []) {
      for (const item of lesson.items || []) add(item);
      for (const word of collectStepWords(lesson)) add(word);
    }
  }

  return entries;
}

/** Words a single lesson teaches, in the order they first appear. */
export function lessonWords(lesson, lexicon) {
  if (Array.isArray(lesson?.wordIds) && lesson.wordIds.length) {
    return lesson.wordIds.map((id) => (lexicon || []).find((entry) => entry.id === id)).filter(Boolean);
  }
  const byTarget = new Map((lexicon || []).map((entry) => [entry.target, entry]));
  const found = [];
  const seen = new Set();
  for (const raw of collectStepWords(lesson)) {
    const target = clean(raw.target);
    const entry = byTarget.get(target);
    if (entry && !seen.has(entry.id)) {
      seen.add(entry.id);
      found.push(entry);
    }
  }
  for (const item of lesson?.items || []) {
    const entry = byTarget.get(clean(item.target));
    if (entry && !seen.has(entry.id)) {
      seen.add(entry.id);
      found.push(entry);
    }
  }
  return found;
}

/** Every Persian word reference a step contains, whatever the step type. */
export function collectStepWords(lesson) {
  const words = [];
  for (const step of lesson?.steps || []) {
    if (step.type === 'listen-repeat' && step.target && step.english) words.push(step);
    if (step.type === 'say' && step.target && step.english) words.push(step);
    if (step.type === 'understand' && step.audioText && step.options) words.push(...step.options.map((o) => ({ target: step.audioText, english: o.english })));
    if (step.type === 'notice' && Array.isArray(step.words)) words.push(...step.words);
    if (Array.isArray(step.pairs)) words.push(...step.pairs);
    if (step.type === 'role-play') {
      if (step.partner) words.push({ target: step.partner.target, translit: step.partner.translit, english: step.partner.english });
      if (step.reply) words.push({ target: step.reply.target, translit: step.reply.translit, english: step.reply.english });
    }
    if (step.type === 'read-story' && Array.isArray(step.lines)) words.push(...step.lines);
  }
  return words;
}

export function findWord(lexicon, id) {
  return (lexicon || []).find((entry) => entry.id === id) || null;
}

export function wordByTarget(lexicon, target) {
  const wanted = clean(target);
  return (lexicon || []).find((entry) => entry.target === wanted) || null;
}

/** Three other words that mean something different: distractors from the pack. */
const meaningKey = (value) =>
  String(value || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\b\d+\b/g, (digits) => digits)
    .replace(/\s+/g, ' ')
    .trim();

/** True when two entries would both be defensible answers to the same prompt. */
export function sameMeaning(first, second) {
  if (!first || !second) return false;
  if (meaningKey(first.english) === meaningKey(second.english)) return true;
  return first.target.includes(second.target) || second.target.includes(first.target);
}

export function distractorsFor(lexicon, answer, count = 3, exclude = []) {
  const blocked = new Set(exclude);
  return (lexicon || [])
    .filter(
      (entry) =>
        entry.id !== answer?.id &&
        !blocked.has(entry.id) &&
        entry.kind !== 'letter' &&
        !sameMeaning(entry, answer)
    )
    .slice(0, count);
}
