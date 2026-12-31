#!/usr/bin/env node
/**
 * The content quality gate.
 *
 * content:check proves a lesson is long enough, sourced and linked. It does
 * not prove the lesson is real writing. A generator that repeats one paragraph
 * nine times, or copies the same "The method of studying X involves analysing
 * Y" sentence into forty lessons, passes the bar. This script fails it.
 *
 * It reads the same collected corpus as content:check, then flags a lesson
 * when any of these is true:
 *
 *   1. a sentence of six or more words repeats inside the lesson;
 *   2. more than a quarter of its sentences also appear in three or more other
 *      lessons (template text shared across the corpus);
 *   3. it uses a known padding phrase;
 *   4. the same section heading is used more than once in one lesson;
 *   5. two sections in the lesson are near-copies of each other;
 *   6. a run of short "The X is Y." sentences where each predicate becomes
 *      the next subject - the circular chain machine filler writes
 *      ("The evidence is strong. The strength is clear. The clearness is
 *      evident."). One such sentence is a style tic; eight in a row is a
 *      generator.
 *
 * Run: npm run content:quality [-- --all]
 * Without --all it prints the offenders and a count per subject.
 */
const path = require('path');
const { collect } = require('./contentCheck');

const PADDING = [
  'one of the most important in',
  'the method of studying',
  'the system of',
  'the theory of',
  'the evidence that',
  'is in the many studies showing',
  'more on this topic',
  'this is one of the most important',
  'emphasises the role of',
  'the concept of a',
];

const sentenceList = (text) =>
  String(text || '')
    .replace(/\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g, (w, a, b) => b || a)
    .replace(/\{\{([^}|]+)(?:\|([^}]*))?\}\}/g, (w, a, b) => b || a)
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim().replace(/^["'\u201c\u201d]+|["'\u201c\u201d]+$/g, ''))
    .filter(Boolean);

const normal = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const tokenSet = (text) => new Set(normal(text).split(' ').filter(Boolean));

// A circular-chain sentence is a short "The <noun phrase> is <predicate>."
// with almost no function words: real explanation needs "because", "which",
// "that", "when" and friends, and filler cannot afford them. The chain itself
// - "The evidence is strong. The strength is clear." - is what makes the
// text say nothing while looking like prose.
const CHAIN_STOPWORDS = new Set(
  'because which that when where however therefore although while since if but and or not no never always often sometimes usually really very more most much many some such each every all both few other another same different new old first last next this these those it its they their them he she we you i me him her us has have had been being can could will would may might must shall should do does did is are was were be the a an of to in on for with by from as at into about over under between'.split(' ')
);
const isChainSentence = (s) => {
  const words = s.split(' ').length;
  if (words < 4 || words > 14) return false;
  const m = s.match(/^(?:the\s+)?([a-z][a-z' -]{1,50}?)\s+is\s+([a-z][a-z' -]{1,50}?)\.?$/i);
  if (!m) return false;
  const contentWords = `${m[1]} ${m[2]}`.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(Boolean);
  const stops = contentWords.filter((w) => CHAIN_STOPWORDS.has(w)).length;
  return stops <= 1 && contentWords.length >= 2;
};

/** Longest run of circular-chain sentences in a text. Exported for tests. */
const longestChainRun = (text) => {
  let run = 0;
  let max = 0;
  sentenceList(text).forEach((s) => {
    if (isChainSentence(s)) {
      run += 1;
      if (run > max) max = run;
    } else {
      run = 0;
    }
  });
  return max;
};

const jaccard = (a, b) => {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  a.forEach((w) => {
    if (b.has(w)) inter += 1;
  });
  return inter / (a.size + b.size - inter);
};

function main() {
  const { lessons } = collect();

  // Count how many lessons each long sentence appears in.
  const sentenceLessons = new Map();
  lessons.forEach(({ subject, topic, text }) => {
    const seen = new Set();
    sentenceList(text).forEach((s) => {
      const n = normal(s);
      if (n.split(' ').length < 8) return;
      if (seen.has(n)) return;
      seen.add(n);
      const row = sentenceLessons.get(n) || { lessons: new Set(), count: 0 };
      row.lessons.add(`${subject}/${topic.id}`);
      row.count += 1;
      sentenceLessons.set(n, row);
    });
  });

  const offenders = [];
  lessons.forEach(({ subject, topic, text }) => {
    const where = `${subject}/${topic.id}`;
    const reasons = [];
    const sentences = sentenceList(text);

    // 1. within-lesson repeated sentences
    const counts = new Map();
    sentences.forEach((s) => {
      const n = normal(s);
      if (n.split(' ').length < 6) return;
      counts.set(n, (counts.get(n) || 0) + 1);
    });
    const dupes = [...counts.entries()].filter(([, c]) => c > 1);
    if (dupes.length) reasons.push(`${dupes.length} sentence(s) repeat: "${dupes[0][0].slice(0, 80)}"`);

    // 2. cross-lesson shared template sentences
    const longSentences = sentences.map(normal).filter((n) => n.split(' ').length >= 8);
    const shared = longSentences.filter((n) => {
      const row = sentenceLessons.get(n);
      return row && row.lessons.size >= 3 && row.lessons.has(where);
    });
    const sharedRatio = longSentences.length ? shared.length / longSentences.length : 0;
    if (longSentences.length >= 5 && sharedRatio > 0.25) {
      reasons.push(`${Math.round(sharedRatio * 100)}% of sentences appear in 3+ lessons`);
    }

    // 3. padding phrases
    const lower = text.toLowerCase();
    const hits = PADDING.filter((p) => lower.includes(p));
    if (hits.length >= 2) reasons.push(`padding phrases: ${hits.slice(0, 3).join(' | ')}`);

    // 4. repeated section headings
    const headings = (topic.sections || []).map((s) => normal(s.heading || ''));
    const headingCounts = new Map();
    headings.forEach((h) => headingCounts.set(h, (headingCounts.get(h) || 0) + 1));
    const repeatedHeadings = [...headingCounts.entries()].filter(([h, c]) => h && c > 1);
    if (repeatedHeadings.length) {
      reasons.push(`repeated heading "${repeatedHeadings[0][0]}" x${repeatedHeadings[0][1]}`);
    }

    // 5. near-copy sections
    const sets = (topic.sections || []).map((s) => tokenSet(s.body || ''));
    let copyPairs = 0;
    for (let i = 0; i < sets.length; i += 1) {
      for (let j = i + 1; j < sets.length; j += 1) {
        if (jaccard(sets[i], sets[j]) > 0.55) copyPairs += 1;
      }
    }
    if (copyPairs) reasons.push(`${copyPairs} pair(s) of sections are near-copies`);

    // 6. circular sentence chains
    const chainRun = longestChainRun(text);
    if (chainRun >= 8) {
      reasons.push(`${chainRun}-sentence circular chain ("The X is Y" filler)`);
    }

    if (reasons.length) offenders.push({ where, reasons });
  });

  const showAll = process.argv.includes('--all');
  const total = lessons.length;
  const bySubject = {};
  offenders.forEach(({ where }) => {
    const subject = where.split('/')[0];
    bySubject[subject] = (bySubject[subject] || 0) + 1;
  });

  console.log(`content:quality: ${offenders.length} of ${total} lessons have repetition or padding`);
  Object.entries(bySubject)
    .sort((a, b) => b[1] - a[1])
    .forEach(([subject, count]) => console.log(`  ${subject}: ${count}`));
  const limit = showAll ? offenders.length : 40;
  offenders.slice(0, limit).forEach(({ where, reasons }) => {
    console.log(`  ${where}: ${reasons.join('; ')}`);
  });
  if (!showAll && offenders.length > limit) {
    console.log(`  ... and ${offenders.length - limit} more (run with --all)`);
  }

  if (offenders.length) process.exit(1);
}

if (require.main === module) main();
module.exports = { longestChainRun, isChainSentence };
