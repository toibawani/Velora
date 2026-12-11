import { KEYS, readValue, writeValue } from '../../utils/storage';
import { dueWords, easeWord, emptyWord, isDue, isSolid, reviewWord } from '../steps/leitner';
import { lessonWords } from '../steps/lexicon';

/**
 * Local Persian progress, version 2.
 *
 * The first version kept one flat object per language inside
 * `velora_language_progress`. This one keeps its own key so the old shape can be
 * migrated once, in the open, instead of being guessed at on every read.
 *
 * Every read is wrapped: storage can be disabled by policy or full, and a
 * learner should lose nothing but the last step, not the screen.
 */

export const TUTOR_KEY = KEYS.LANGUAGE_TUTOR;

const DAY_MS = 24 * 60 * 60 * 1000;

let clock = () => Date.now();
/** Tests pass a fixed clock; nothing in the app calls this. */
export function setClock(fn) {
  clock = typeof fn === 'function' ? fn : () => Date.now();
}

export function nowMs() {
  return clock();
}

export function localDay(ms = nowMs()) {
  const date = new Date(ms);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function emptyState() {
  return {
    version: 2,
    completedLessons: [],
    lessons: {}, // lessonId -> { stepIndex, total, updatedAt, done }
    words: {}, // wordId -> leitner word
    days: [], // ['2026-12-11', ...] the days a person showed up
    goalMinutes: 10,
    translit: 'always', // always | on-tap | hidden
    sound: false,
    minutes: 0,
    legacyWords: [],
    updatedAt: 0,
  };
}

/** The v1 shape, from `src/languages/progress.js`. */
export function migrateV1(v1) {
  const state = emptyState();
  if (!v1 || typeof v1 !== 'object') return state;
  state.completedLessons = Array.isArray(v1.completedLessons) ? v1.completedLessons : [];
  state.translit = v1.translitMode === 'hidden' ? 'hidden' : 'always';
  state.legacyWords = Array.isArray(v1.savedWords) ? v1.savedWords : [];
  state.lessons = {};
  for (const lessonId of state.completedLessons) {
    state.lessons[lessonId] = { stepIndex: 0, total: 0, done: true, updatedAt: 0 };
  }
  return state;
}

/** Turns saved v1 words into boxed words once the lexicon is known. */
export function adoptLegacyWords(state, lexicon) {
  if (!state.legacyWords?.length) return state;
  const words = { ...state.words };
  let adopted = 0;
  for (const legacy of state.legacyWords) {
    const entry = (lexicon || []).find((word) => word.target === legacy.word);
    if (!entry || words[entry.id]) continue;
    words[entry.id] = { ...emptyWord(state.updatedAt || nowMs()), box: 2 };
    adopted += 1;
  }
  return { ...state, words, legacyWords: adopted ? [] : state.legacyWords };
}

function readAll() {
  try {
    return readValue(TUTOR_KEY, null) || null;
  } catch {
    return null;
  }
}

function readV1(langId) {
  try {
    const all = readValue(KEYS.LANGUAGE_PROGRESS, {}) || {};
    return all[langId] || null;
  } catch {
    return null;
  }
}

export function loadState(langId) {
  const all = readAll();
  const entry = all && all[langId];
  if (entry && entry.version === 2) {
    return { ...emptyState(), ...entry };
  }
  const migrated = migrateV1(readV1(langId));
  // Write it back so the next read is cheap and the shape is stable.
  saveState(langId, migrated);
  return migrated;
}

export function saveState(langId, state) {
  const next = { ...state, version: 2, updatedAt: nowMs() };
  try {
    const all = readAll() || {};
    all[langId] = next;
    writeValue(TUTOR_KEY, all);
  } catch {
    // A failed write must not break the lesson; the next step retries.
  }
  return next;
}

export function patchState(langId, patch) {
  const current = loadState(langId);
  return saveState(langId, { ...current, ...patch });
}

export function recordDay(state, ms = nowMs()) {
  const day = localDay(ms);
  if (state.days.includes(day)) return state;
  const days = [...state.days, day].sort().slice(-90);
  return { ...state, days };
}

export function daysShownUp(state, count = 14, ms = nowMs()) {
  const have = new Set(state.days || []);
  const out = [];
  for (let index = count - 1; index >= 0; index -= 1) {
    const day = localDay(ms - index * DAY_MS);
    out.push({ day, shown: have.has(day) });
  }
  return out;
}

export function saveResume(langId, lessonId, stepIndex, total) {
  const state = loadState(langId);
  const lessons = {
    ...state.lessons,
    [lessonId]: {
      ...(state.lessons[lessonId] || {}),
      stepIndex,
      total,
      updatedAt: nowMs(),
      done: Boolean(state.lessons[lessonId]?.done),
    },
  };
  return saveState(langId, recordDay({ ...state, lessons }));
}

export function resumeAt(state, lessonId) {
  const entry = state.lessons?.[lessonId];
  if (!entry) return 0;
  return Math.max(0, entry.stepIndex || 0);
}

export function recordWordAnswer(langId, wordId, correct, ms = nowMs()) {
  if (!wordId) return loadState(langId);
  const state = loadState(langId);
  const words = {
    ...state.words,
    [wordId]: reviewWord(state.words[wordId], correct, ms),
  };
  return saveState(langId, { ...state, words });
}

export function introduceWords(langId, words, ms = nowMs()) {
  const state = loadState(langId);
  const next = { ...state.words };
  for (const word of words || []) {
    if (!next[word.id]) next[word.id] = { ...emptyWord(ms), seen: 1, dueAt: ms + DAY_MS };
  }
  return saveState(langId, { ...state, words: next });
}

export function markLessonDone(langId, lesson, ms = nowMs()) {
  const state = loadState(langId);
  const completedLessons = state.completedLessons.includes(lesson.id)
    ? state.completedLessons
    : [...state.completedLessons, lesson.id];
  const lessons = {
    ...state.lessons,
    [lesson.id]: {
      stepIndex: 0,
      total: lesson.steps?.length || 0,
      done: true,
      updatedAt: ms,
    },
  };
  return saveState(langId, recordDay({ ...state, completedLessons, lessons }, ms));
}

export function easeWordForLanguage(langId, wordId, ms = nowMs()) {
  const state = loadState(langId);
  if (!state.words[wordId]) return state;
  const words = { ...state.words, [wordId]: easeWord(state.words[wordId], ms) };
  return saveState(langId, { ...state, words });
}

export function setGoal(langId, minutes) {
  const allowed = [5, 10, 15];
  if (!allowed.includes(minutes)) return loadState(langId);
  return patchState(langId, { goalMinutes: minutes });
}

export function setTranslit(langId, mode) {
  if (!['always', 'on-tap', 'hidden'].includes(mode)) return loadState(langId);
  return patchState(langId, { translit: mode });
}

export function setSound(langId, on) {
  return patchState(langId, { sound: Boolean(on) });
}

/** Three honest numbers for the home screen. */
export function courseStats(state, pack, lexicon) {
  const allLessons = (pack?.units || []).flatMap((unit) => unit.lessons || []);
  const learned = Object.keys(state.words || {});
  const solid = learned.filter((id) => isSolid(state.words[id]));
  return {
    lessonsDone: allLessons.filter((lesson) => state.completedLessons.includes(lesson.id)).length,
    lessonsTotal: allLessons.length,
    wordsLearned: learned.length,
    wordsSolid: solid.length,
    wordsTotal: (lexicon || []).length,
  };
}

function packWordIds(lesson, lexicon) {
  return lessonWords(lesson, lexicon).map((word) => word.id);
}

/** Share of a lesson's words that have reached box 4. */
export function lessonMastery(state, lesson, lexicon) {
  const ids = packWordIds(lesson, lexicon);
  if (!ids.length) return state.completedLessons.includes(lesson.id) ? 1 : 0;
  const score = ids.reduce((sum, id) => sum + ((state.words[id]?.box || 1) - 1) / 4, 0);
  return Math.min(1, Math.max(0, score / ids.length));
}

/** Fraction of a unit's words that are solid, for the chapter header. */
export function unitMastery(state, unit, lexicon) {
  const lessons = unit.lessons || [];
  if (!lessons.length) return 0;
  const total = lessons.reduce((sum, lesson) => sum + lessonMastery(state, lesson, lexicon), 0);
  return total / lessons.length;
}

export function dueForLanguage(state, ms = nowMs(), limit = 10) {
  return dueWords(state.words, ms, limit);
}

export { isDue, isSolid, easeWord };
