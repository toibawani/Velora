import type {
  DictionaryLetter,
  DictionarySubjectId,
  DictionaryTerm,
} from './types';
import { DICTIONARY_SUBJECTS } from './subjects';
import { PHYSICS_TERMS } from './physics';
import { CHEMISTRY_TERMS } from './chemistry';
import { BIOLOGY_TERMS } from './biology';
import { PHILOSOPHY_TERMS } from './philosophy';
import { HISTORY_TERMS } from './history';
import { POLITICAL_TERMS } from './political-science';
import { MATH_TERMS } from './mathematics';
import { PSYCHOLOGY_TERMS } from './psychology';
import { ECONOMICS_TERMS } from './economics';

export type { DictionaryLetter, DictionarySubject, DictionarySubjectId, DictionaryTerm } from './types';
export { DICTIONARY_SUBJECTS };
// Related entries are derived, not authored, so they live in their own module
// and are re-exported here to keep the screen's import list to one entry point.
export { relatedTerms, relationScore } from './relations';

/**
 * Everything the dictionary holds, in one list.
 *
 * This is the only module the app should import dictionary data from. The
 * per-subject files exist so adding a term means opening a short file, and the
 * grouping is a source-organisation detail that nothing outside here should
 * depend on.
 */
const ALL_TERMS: DictionaryTerm[] = [
  ...PHYSICS_TERMS,
  ...CHEMISTRY_TERMS,
  ...BIOLOGY_TERMS,
  ...PHILOSOPHY_TERMS,
  ...HISTORY_TERMS,
  ...POLITICAL_TERMS,
  ...MATH_TERMS,
  ...PSYCHOLOGY_TERMS,
  ...ECONOMICS_TERMS,
];

/**
 * A duplicate id would give two entries the same React key and the same anchor,
 * so the console would render both and jumping to either would land on the
 * first. The first one wins and the rest are dropped: a list that quietly
 * understates its own size is better than one that renders two cards for one
 * concept.
 */
function dedupeById(terms: DictionaryTerm[]): DictionaryTerm[] {
  const seen = new Set<string>();
  const merged: DictionaryTerm[] = [];
  terms.forEach((term) => {
    if (term && term.id && !seen.has(term.id)) {
      seen.add(term.id);
      merged.push(term);
    }
  });
  return merged;
}

export const CURIOUS_TERMS: DictionaryTerm[] = dedupeById(ALL_TERMS);

/**
 * How many entries someone has actually read back against the source.
 *
 * The field is optional, so "not marked" and "checked and wrong" are different
 * states: an absent flag means nobody has verified it, and the console says so
 * on the entry rather than leaving it looking checked. This count exists so the
 * screen can state the same thing in one number instead of making a reader
 * expand 138 entries to work it out.
 */
export const verifiedTermCount = CURIOUS_TERMS.filter((term) => term.verified === true).length;

/** The filter value the console uses for "every subject". */
export type SubjectFilter = DictionarySubjectId | 'all';

/** Lowercase, strip accents and punctuation, and collapse spaces. */
const foldText = (value: string): string =>
  String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const QUERY_STOP_WORDS = new Set(['the', 'a', 'an', 'of', 'in', 'on', 'and', 'or', 'to', 'for', 'is', 'are']);

/** A crude singular form so "horizons" finds "horizon" and "theories" finds "theory". */
const stemWord = (word: string): string => {
  if (word.length > 4 && word.endsWith('ies')) return `${word.slice(0, -3)}y`;
  if (word.length > 4 && word.endsWith('es')) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith('s')) return word.slice(0, -1);
  return word;
};

/** Levenshtein distance with an early exit once it passes `limit`. */
function editDistance(a: string, b: string, limit: number): number {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const value = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + cost);
      current.push(value);
      if (value < rowMin) rowMin = value;
    }
    if (rowMin > limit) return limit + 1;
    previous = current;
  }
  return previous[b.length];
}

/** Does one query word match one haystack word, forgiving case, plural and small typos? */
function wordMatches(queryWord: string, targetWord: string): boolean {
  const q = stemWord(queryWord);
  const t = stemWord(targetWord);
  if (q === t) return true;
  if (q.length >= 3 && t.startsWith(q)) return true;
  if (q.length >= 3 && q.startsWith(t) && t.length >= 3) return true;
  if (q.length >= 4 && t.length >= 4) {
    const allowed = q.length >= 7 ? 2 : 1;
    if (editDistance(q, t, allowed) <= allowed) return true;
  }
  return false;
}

/**
 * What a term has to contain for the search box to show it. The term, the
 * tagline, the explanation, the example, or the subject name - so searching
 * "physics" finds every physics entry rather than nothing.
 *
 * Search is forgiving: accents, punctuation, capitals, plurals and one-letter
 * typos do not stop a match. A two-word query needs both words somewhere in
 * the entry, so "event horizn" still finds Event Horizon without matching
 * every entry that mentions only "event".
 */
export function matchesQuery(term: DictionaryTerm, query: string): boolean {
  const needle = foldText(query);
  if (!needle) return true;

  const fields = [term.term, term.tagline, term.explanation, term.example, term.subject];
  const haystack = fields.map(foldText).join(' ');
  if (haystack.includes(needle)) return true;
  if (haystack.replace(/ /g, '').includes(needle.replace(/ /g, ''))) return true;

  const queryWords = needle
    .split(' ')
    .filter((word) => word && !QUERY_STOP_WORDS.has(word));
  if (!queryWords.length) return true;
  const hayWords = haystack.split(' ').filter(Boolean);
  return queryWords.every((queryWord) => hayWords.some((target) => wordMatches(queryWord, target)));
}

export interface TermFilter {
  query?: string;
  subject?: SubjectFilter;
  letter?: DictionaryLetter | 'ALL';
}

/**
 * The list the console renders. Always alphabetical: the entries are not in any
 * meaningful order in the source files, and people scanning A–Z expect that
 * order to be the one thing they do not have to think about.
 */
export function selectTerms({
  query = '',
  subject = 'all',
  letter = 'ALL',
}: TermFilter = {}): DictionaryTerm[] {
  return CURIOUS_TERMS.filter(
    (term) =>
      matchesQuery(term, query) &&
      (subject === 'all' || term.subject === subject) &&
      (letter === 'ALL' || term.letter === letter)
  ).sort((a, b) => a.term.localeCompare(b.term));
}

/** How many entries a subject holds, for the rail's counts. */
export function countTermsBySubject(subject: SubjectFilter): number {
  if (subject === 'all') return CURIOUS_TERMS.length;
  return CURIOUS_TERMS.filter((term) => term.subject === subject).length;
}

/**
 * How many entries sit under a letter, optionally within one subject. The A–Z
 * bar greys out letters with nothing behind them, so it needs a real number
 * rather than an empty list to discover after the click.
 */
export function countTermsByLetter(
  letter: DictionaryLetter,
  subject: SubjectFilter = 'all'
): number {
  return CURIOUS_TERMS.filter(
    (term) => term.letter === letter && (subject === 'all' || term.subject === subject)
  ).length;
}

export default CURIOUS_TERMS;
