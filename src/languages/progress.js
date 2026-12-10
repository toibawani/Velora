import { KEYS, readValue, writeValue } from '../utils/storage';

const DEFAULT_PROGRESS = {
  level: 'A0',
  completedLessons: [],
  savedWords: [],
  translitMode: 'always', // always | fade | hidden
  showEnglish: true,
};

export function loadLanguageProgress(langId) {
  const all = readValue(KEYS.LANGUAGE_PROGRESS, {}) || {};
  const entry = all[langId] || {};
  return { ...DEFAULT_PROGRESS, ...entry };
}

export function saveLanguageProgress(langId, patch) {
  const all = readValue(KEYS.LANGUAGE_PROGRESS, {}) || {};
  const current = all[langId] || {};
  all[langId] = { ...DEFAULT_PROGRESS, ...current, ...patch };
  writeValue(KEYS.LANGUAGE_PROGRESS, all);
  return all[langId];
}

export function markLessonComplete(langId, lessonId) {
  const current = loadLanguageProgress(langId);
  if (!current.completedLessons.includes(lessonId)) {
    current.completedLessons = [...current.completedLessons, lessonId];
  }
  saveLanguageProgress(langId, { completedLessons: current.completedLessons });
  return current.completedLessons;
}

export function isLessonComplete(langId, lessonId) {
  return loadLanguageProgress(langId).completedLessons.includes(lessonId);
}

export function saveWord(langId, word) {
  const current = loadLanguageProgress(langId);
  const exists = current.savedWords.some((item) => item.word === word.word);
  if (!exists) {
    current.savedWords = [...current.savedWords, { ...word, savedAt: Date.now(), status: 'new', reviews: 0 }];
  }
  saveLanguageProgress(langId, { savedWords: current.savedWords });
  return current.savedWords;
}

export function removeWord(langId, word) {
  const current = loadLanguageProgress(langId);
  current.savedWords = current.savedWords.filter((item) => item.word !== word);
  saveLanguageProgress(langId, { savedWords: current.savedWords });
  return current.savedWords;
}

export function loadMistakes(langId) {
  const all = readValue('velora_language_mistakes', {}) || {};
  return all[langId] || [];
}

export function recordMistake(langId, entry) {
  const all = readValue('velora_language_mistakes', {}) || {};
  const current = all[langId] || [];
  const next = [...current, { ...entry, at: Date.now() }];
  all[langId] = next.slice(-200);
  writeValue('velora_language_mistakes', all);
  return all[langId];
}

export function updateWordReview(langId, word, remembered) {
  const current = loadLanguageProgress(langId);
  const saved = (current.savedWords || []).map((item) => {
    if (item.word !== word) return item;
    const reviews = (item.reviews || 0) + 1;
    const status = remembered
      ? (reviews >= 3 ? 'mastered' : reviews >= 2 ? 'familiar' : 'learning')
      : 'learning';
    const days = remembered ? Math.min(14, Math.pow(2, reviews)) : 1;
    return {
      ...item,
      status,
      reviews,
      lastReviewed: Date.now(),
      nextReview: Date.now() + days * 24 * 60 * 60 * 1000,
    };
  });
  saveLanguageProgress(langId, { savedWords: saved });
  return saved;
}

export function wordsDueForReview(langId) {
  const now = Date.now();
  const progress = loadLanguageProgress(langId);
  return (progress.savedWords || []).filter((item) => !item.nextReview || item.nextReview <= now);
}

export function inferLevel(langId, pack) {
  const completed = loadLanguageProgress(langId).completedLessons;
  if (!completed.length) return 'A0';
  // Find the highest CEFR among completed lessons.
  const order = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  let max = 0;
  for (const unit of pack.units || []) {
    for (const lesson of unit.lessons || []) {
      if (completed.includes(lesson.id)) {
        const idx = order.indexOf(lesson.cefr);
        if (idx > max) max = idx;
      }
    }
  }
  return order[max] || 'A0';
}

export function recentCompletedLessons(langId, pack, limit = 5) {
  const completed = new Set(loadLanguageProgress(langId).completedLessons);
  const titles = [];
  for (const unit of pack.units || []) {
    for (const lesson of unit.lessons || []) {
      if (completed.has(lesson.id)) titles.push(lesson.title);
    }
  }
  return titles.slice(-limit);
}