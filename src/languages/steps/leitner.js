/**
 * Leitner boxes for Persian words.
 *
 * Five boxes. A correct answer moves a word one box up; a miss moves it one
 * box down, never below box 1. The intervals are days from the moment of the
 * answer, and box 1 means "again in this session" — that is what makes a word
 * missed today come back today.
 *
 * There is no penalty beyond the box move and nothing resets to zero.
 */

export const BOXES = 5;
export const BOX_INTERVAL_DAYS = [0, 1, 3, 7, 21];
export const DAY_MS = 24 * 60 * 60 * 1000;

export function emptyWord(now = Date.now()) {
  return { box: 1, dueAt: now, seen: 0, correct: 0, lapses: 0, lastSeen: null, firstSeen: now };
}

export function intervalForBox(box) {
  const clamped = Math.min(BOXES, Math.max(1, Math.round(box || 1)));
  return BOX_INTERVAL_DAYS[clamped - 1];
}

/** New box and due time after one answer. `now` is injected for tests. */
export function reviewWord(word, correct, now = Date.now()) {
  const current = { ...emptyWord(now), ...(word || {}) };
  const box = correct
    ? Math.min(BOXES, (current.box || 1) + 1)
    : Math.max(1, (current.box || 1) - 1);
  return {
    ...current,
    box,
    seen: (current.seen || 0) + 1,
    correct: (current.correct || 0) + (correct ? 1 : 0),
    lapses: (current.lapses || 0) + (correct ? 0 : 1),
    lastSeen: now,
    firstSeen: current.firstSeen || now,
    dueAt: now + intervalForBox(box) * DAY_MS,
  };
}

/** "Not yet" on the completion screen: drop one box so the word returns sooner. */
export function easeWord(word, now = Date.now()) {
  const current = { ...emptyWord(now), ...(word || {}) };
  const box = Math.max(1, (current.box || 1) - 1);
  return { ...current, box, dueAt: now + intervalForBox(box) * DAY_MS };
}

export function isDue(word, now = Date.now()) {
  if (!word) return false;
  return (word.dueAt || 0) <= now;
}

export function isSolid(word) {
  return Boolean(word) && (word.box || 1) >= 4;
}

/** 0 at box 1 (outline) to 1 at box 5 (solid). */
export function masteryOf(word) {
  if (!word) return 0;
  return Math.min(1, Math.max(0, ((word.box || 1) - 1) / (BOXES - 1)));
}

export function dueWords(words, now = Date.now(), limit = 10) {
  return Object.entries(words || {})
    .filter(([, word]) => isDue(word, now))
    .sort((first, second) => (first[1].dueAt || 0) - (second[1].dueAt || 0))
    .slice(0, limit)
    .map(([id, word]) => ({ id, ...word }));
}
