/**
 * Comparing what a learner typed or assembled with what the pack says.
 *
 * Persian offers several ways to write the same answer:
 *  - Arabic kaf/yeh vs Persian kaf/yeh (often pasted from another device),
 *  - diacritics that the pack shows for beginners and nobody types,
 *  - a half-space (ZWNJ) where a learner typed a plain space, and the reverse.
 * All of those are the same answer. Only the letters are compared.
 */

const ARABIC_TO_PERSIAN = [
  [/\u064A/g, '\u06CC'], // ي -> ی
  [/\u0649/g, '\u06CC'], // ى -> ی
  [/\u0643/g, '\u06A9'], // ك -> ک
  [/\u06AA/g, '\u06A9'], // ڪ -> ک
  [/\u0629/g, '\u0647'], // ة -> ه
  [/\u0640/g, ''], // tatweel
];

/** Strip short-vowel marks, tanwin, shadda, sukun and superscript alef. */
const DIACRITICS = /[\u064B-\u065F\u0670\u06D6-\u06ED]/g;

export function normalizePersianAnswer(value) {
  if (typeof value !== 'string') return '';
  let out = value.trim();
  for (const [pattern, replacement] of ARABIC_TO_PERSIAN) out = out.replace(pattern, replacement);
  out = out.replace(DIACRITICS, '');
  // ZWNJ and a plain space are the same boundary for the purpose of an answer.
  out = out.replace(/\u200C/g, ' ');
  // Persian and Arabic-Indic digits mean the same number.
  out = out.replace(/[\u06F0-\u06F9]/g, (ch) => String(ch.charCodeAt(0) - 0x06f0));
  out = out.replace(/[\u0660-\u0669]/g, (ch) => String(ch.charCodeAt(0) - 0x0660));
  // Collapse whitespace and drop punctuation that is not part of a word.
  out = out.replace(/[\u060C\u061B\u061F.,!?«»"']/g, ' ');
  out = out.replace(/\s+/g, ' ').trim();
  return out.toLowerCase();
}

/** Latin answers: ignore case, accents, punctuation and extra spaces. */
export function normalizeLatinAnswer(value) {
  if (typeof value !== 'string') return '';
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function answerMatches(given, accepted, { persian = true } = {}) {
  const normalize = persian ? normalizePersianAnswer : normalizeLatinAnswer;
  const target = normalize(given);
  if (!target) return false;
  const list = Array.isArray(accepted) ? accepted : [accepted];
  return list.some((candidate) => normalize(candidate) === target);
}

/** The order of assembled tiles, compared as ids in logical order. */
export function tilesMatch(givenIds, answerIds) {
  if (!Array.isArray(givenIds) || !Array.isArray(answerIds)) return false;
  if (givenIds.length !== answerIds.length) return false;
  return givenIds.every((id, index) => id === answerIds[index]);
}
