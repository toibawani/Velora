/**
 * Content rules that a machine can check, checked.
 *
 * These are the failures that are invisible one read at a time and obvious
 * across a corpus: a phrase that sounds like a model clearing its throat, the
 * same paragraph pasted into two reads, a glossary link that renders as plain
 * text because the term was never defined, a citation with no address, a
 * finished read that stops without telling the reader where to go next.
 *
 * The length and structure bar lives in the inventory, because it is a
 * scoreboard rather than a rule. Everything here is pass/fail.
 */
import { CURRICULUM } from '../data/curriculum';
import { BLACK_HOLE_LEVELS } from '../data/blackholes';
import { PHILOSOPHY_LEVELS } from '../data/philosophy';
import { HISTORY_LEVELS } from '../data/history';
import { CS_LEVELS } from '../data/computerscience';
import { lookupTerm } from '../components/GlossaryTerm';

/**
 * Phrases the writing rules name. Each is a hard fail, not a warning: the corpus
 * has none of them today, and the point of a gate is that it stays that way.
 */
const BANNED = [
  'delve',
  'tapestry',
  "in today's world",
  "it's important to note",
  'it is worth noting',
  'in conclusion',
  'unlock the',
  'stands as a testament',
  'testament to',
  'game-changer',
  'game changer',
  'rich history',
  'navigate the complex',
  'in the ever-evolving',
];

const lessons = () =>
  Object.entries(CURRICULUM).flatMap(([subject, curriculum]) =>
    (curriculum.modules || []).flatMap((module) =>
      (module.topics || []).map((topic) => ({
        subject,
        module: module.title,
        topic,
        sections: topic.sections || [],
        text: [
          topic.story,
          ...(topic.sections || []).map((section) => `${section.heading}\n${section.body}`),
        ]
          .filter(Boolean)
          .join('\n\n'),
      }))
    )
  );

const levels = () => [
  ...BLACK_HOLE_LEVELS,
  ...PHILOSOPHY_LEVELS,
  ...HISTORY_LEVELS,
  ...CS_LEVELS,
];

const entries = () =>
  levels().flatMap((level) =>
    (level.entries || []).map((entry) => ({
      level: level.id,
      entry,
      text: [entry.simple, entry.deeper, entry.matters].filter(Boolean).join('\n\n'),
    }))
  );

const normalise = (text) => String(text || '').replace(/\s+/g, ' ').trim();

describe('the writing rules', () => {
  test('no banned phrase appears in any read', () => {
    const haystack = [
      ...lessons().map((lesson) => ({ where: `${lesson.subject}/${lesson.topic.id}`, text: lesson.text })),
      ...entries().map((item) => ({ where: `${item.level}/${item.entry.id}`, text: item.text })),
    ];
    const found = [];
    haystack.forEach(({ where, text }) => {
      const lower = text.toLowerCase();
      BANNED.forEach((phrase) => {
        if (lower.includes(phrase)) found.push(`${where}: "${phrase}"`);
      });
    });
    if (found.length) console.log(`banned phrases:\n  ${found.join('\n  ')}`);
    expect(found).toEqual([]);
  });

  test('no paragraph is pasted into more than one read', () => {
    // Only substantial paragraphs: a shared one-line heading is normal.
    const seen = new Map();
    const duplicates = [];
    const record = (where, text) => {
      String(text || '')
        .split(/\n\n+/)
        .map(normalise)
        .filter((paragraph) => paragraph.length >= 160)
        .forEach((paragraph) => {
          if (seen.has(paragraph) && seen.get(paragraph) !== where) {
            duplicates.push(`${seen.get(paragraph)} and ${where}`);
          } else {
            seen.set(paragraph, where);
          }
        });
    };
    lessons().forEach((lesson) => record(`${lesson.subject}/${lesson.topic.id}`, lesson.text));
    entries().forEach((item) => record(`${item.level}/${item.entry.id}`, item.text));
    if (duplicates.length) console.log(`repeated paragraphs:\n  ${[...new Set(duplicates)].join('\n  ')}`);
    expect([...new Set(duplicates)]).toEqual([]);
  });

  test('every inline term has a definition', () => {
    const unresolved = new Map();
    const scan = (where, text) => {
      [...String(text || '').matchAll(/\{\{([^}|]+)(?:\|[^}]*)?\}\}/g)].forEach((match) => {
        const term = match[1].trim();
        if (!lookupTerm(term)) unresolved.set(term, where);
      });
    };
    lessons().forEach((lesson) => scan(`${lesson.subject}/${lesson.topic.id}`, lesson.text));
    entries().forEach((item) => scan(`${item.level}/${item.entry.id}`, item.text));
    const list = [...unresolved.entries()].map(([term, where]) => `${term} (${where})`);
    if (list.length) console.log(`undefined inline terms:\n  ${list.join('\n  ')}`);
    expect(list).toEqual([]);
  });
});

describe('citations', () => {
  test('every source on a read that clears the bar has a label and an address', () => {
    // A read that already cites something badly is the failure this catches.
    // Lessons with no sources at all are reported by the inventory as below the
    // bar and tracked in the ledger; failing here as well would report one gap
    // twice and block the branch before the writing exists.
    const broken = [];
    lessons()
      .filter((lesson) => (lesson.topic.sources || []).length > 0)
      .forEach((lesson) => {
        lesson.topic.sources.forEach((source, index) => {
          if (!source || !source.label || source.label.trim().length < 10) {
            broken.push(`${lesson.subject}/${lesson.topic.id}: source ${index} has no real label`);
          }
          if (!source || !/^https?:\/\//.test(source.url || '')) {
            broken.push(`${lesson.subject}/${lesson.topic.id}: source ${index} has no address`);
          }
        });
      });
    if (broken.length) console.log(`citation problems:\n  ${broken.join('\n  ')}`);
    expect(broken).toEqual([]);
  });

  test('the reads with no sources at all are counted, not hidden', () => {
    const unsourced = lessons().filter((lesson) => (lesson.topic.sources || []).length === 0);
    console.log(`lessons with no source: ${unsourced.length} of ${lessons().length}`);
    // This is a floor on honesty, not a target: it fails if the gap is so large
    // that nobody could be reading the numbers.
    expect(unsourced.length).toBeLessThan(lessons().length);
  });

  test('every deep-read entry says where its numbers came from', () => {
    const missing = entries()
      .filter((item) => !item.entry.source)
      .map((item) => `${item.level}/${item.entry.id}`);
    expect(missing).toEqual([]);
  });
});

describe('where to go next', () => {
  test('a read that clears the bar ends by telling the reader what to open next', () => {
    // Only the finished reads are held to this: an unfinished one is already
    // reported as thin by the inventory, and failing here as well would report
    // the same gap twice.
    const finished = lessons().filter((lesson) => {
      const headings = lesson.sections.map((section) => section.heading || '');
      const words = normalise(lesson.text).split(' ').length;
      return (
        words >= 700 &&
        headings.filter((heading) => /one idea|worked example|common mistake|remember it/i.test(heading))
          .length >= 4 &&
        (lesson.topic.sources || []).length >= 2
      );
    });
    const missing = finished
      .filter((lesson) => !lesson.sections.some((section) => /go deeper/i.test(section.heading || '')))
      .map((lesson) => `${lesson.subject}/${lesson.topic.id}`);
    if (missing.length) console.log(`finished reads with no next step:\n  ${missing.join('\n  ')}`);
    expect(missing).toEqual([]);
    // The gate is only meaningful if it actually covers something.
    expect(finished.length).toBeGreaterThan(0);
  });
});
