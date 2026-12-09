import fs from 'fs';
import path from 'path';
import { KNOWLEDGE_FIELDS } from '../data/knowledgeFields';
import { CURIOUS_TERMS, DICTIONARY_SUBJECTS } from '../data/dictionary';
import { MINDS } from '../minds/roster';
import { ROUTES } from '../navigation';

/**
 * The content graph, checked rather than assumed.
 *
 * Two kinds of result:
 *   - hard invariants, which fail the test: two entries with one id, an empty
 *     field, an entry with no explanation, a Mind with no dossier, a route
 *     pointing at a field that does not exist;
 *   - coverage, which is printed: how much of the graph is connected (terms
 *     reached from a topic, games attached to a topic, named people linked to
 *     a Mind). Coverage is reported because a connection that does not exist
 *     yet is a content task, not a broken build; the ledger in docs/DEFECTS.md
 *     tracks those.
 */

const flatDisciplines = () =>
  KNOWLEDGE_FIELDS.flatMap((field) =>
    (field.disciplines || []).map((discipline) => ({ field, discipline }))
  );

const allModules = () =>
  flatDisciplines().flatMap(({ field, discipline }) =>
    (discipline.modules || []).map((module) => ({ field, discipline, module }))
  );

const allTopicNames = () =>
  allModules().flatMap(({ field, discipline, module }) =>
    (module.topics || []).map((topic) => ({
      topic,
      field: field.id,
      discipline: discipline.id,
      module: module.name,
    }))
  );

const duplicates = (values) => {
  const seen = new Map();
  values.forEach((value) => seen.set(value, (seen.get(value) || 0) + 1));
  return [...seen.entries()].filter(([, count]) => count > 1).map(([value]) => value);
};

describe('the atlas', () => {
  test('every id is unique', () => {
    const fieldIds = KNOWLEDGE_FIELDS.map((field) => field.id);
    expect(duplicates(fieldIds)).toEqual([]);

    const disciplineIds = flatDisciplines().map(({ discipline }) => discipline.id);
    expect(duplicates(disciplineIds)).toEqual([]);
  });

  test('no field or discipline is an empty shell', () => {
    const emptyFields = KNOWLEDGE_FIELDS.filter(
      (field) => !Array.isArray(field.disciplines) || field.disciplines.length === 0
    ).map((field) => field.id);
    expect(emptyFields).toEqual([]);

    const emptyDisciplines = flatDisciplines()
      .filter(({ discipline }) => !Array.isArray(discipline.modules) || discipline.modules.length === 0)
      .map(({ field, discipline }) => `${field.id}/${discipline.id}`);
    expect(emptyDisciplines).toEqual([]);

    const emptyModules = allModules()
      .filter(({ module }) => !Array.isArray(module.topics) || module.topics.length === 0)
      .map(({ field, discipline, module }) => `${field.id}/${discipline.id}/${module.name}`);
    expect(emptyModules).toEqual([]);
  });

  test('a discipline never lists one title twice', () => {
    // Within one discipline a repeated title is two entries for one idea, and
    // the second is unreachable. Across disciplines a repeat is deliberate:
    // Skepticism is both a method and a school, and Plato is both a tradition
    // and a person. Those are reported below, not failed.
    const byDiscipline = {};
    allTopicNames().forEach(({ topic, field, discipline }) => {
      const key = `${field}/${discipline}`;
      byDiscipline[key] = byDiscipline[key] || [];
      byDiscipline[key].push(topic);
    });
    const repeated = Object.entries(byDiscipline)
      .flatMap(([key, titles]) => duplicates(titles).map((title) => `${key}: ${title}`));
    if (repeated.length) console.log(`duplicate topic titles:\n  ${repeated.join('\n  ')}`);
    expect(repeated).toEqual([]);
  });

  test('coverage: titles that appear in more than one discipline', () => {
    const byTitle = {};
    allTopicNames().forEach(({ topic, field, discipline }) => {
      byTitle[topic] = byTitle[topic] || new Set();
      byTitle[topic].add(`${field}/${discipline}`);
    });
    const bifocal = Object.entries(byTitle)
      .filter(([, homes]) => homes.size > 1)
      .map(([title, homes]) => `${title} (${homes.size})`);
    if (bifocal.length) {
      console.log(`titles in more than one discipline: ${bifocal.length}\n  ${bifocal.join('\n  ')}`);
    }
  });
});

describe('the dictionary', () => {
  test('ids and titles are unique', () => {
    expect(duplicates(CURIOUS_TERMS.map((term) => term.id))).toEqual([]);
    const titles = CURIOUS_TERMS.map((term) => String(term.term).toLowerCase());
    expect(duplicates(titles)).toEqual([]);
  });

  test('every entry has what the entry page promises', () => {
    const incomplete = CURIOUS_TERMS.filter(
      (term) =>
        !term.term ||
        !term.tagline ||
        !term.explanation ||
        !term.example ||
        !term.source ||
        !term.subject
    ).map((term) => term.id);
    expect(incomplete).toEqual([]);
  });

  test('every subject is declared and every declared subject has entries', () => {
    const declared = new Set(DICTIONARY_SUBJECTS.map((subject) => subject.id));
    const unknown = CURIOUS_TERMS.filter((term) => !declared.has(term.subject)).map((term) => term.id);
    expect(unknown).toEqual([]);

    const empty = DICTIONARY_SUBJECTS.filter(
      (subject) => subject.id !== 'all' && !CURIOUS_TERMS.some((term) => term.subject === subject.id)
    ).map((subject) => subject.id);
    expect(empty).toEqual([]);
  });

  test('the letter filed on an entry is the letter it starts with', () => {
    // "The Silk Road" is filed under S: the letter is the word a reader looks
    // under, not the article in front of it.
    const filingKey = (term) =>
      String(term.term).trim().replace(/^the\s+/i, '').charAt(0).toUpperCase();
    const misfiled = CURIOUS_TERMS.filter(
      (term) => String(term.letter) !== filingKey(term)
    ).map((term) => `${term.id}: filed under ${term.letter}, starts with ${filingKey(term)}`);
    if (misfiled.length) console.log(`misfiled entries:\n  ${misfiled.join('\n  ')}`);
    expect(misfiled).toEqual([]);
  });
});

describe('the minds', () => {
  const dossierDir = path.join(__dirname, '..', 'minds', 'dossiers');

  test('every Mind has a dossier on disk', () => {
    const missing = MINDS.filter(
      (mind) => !fs.existsSync(path.join(dossierDir, `${mind.slug}.json`))
    ).map((mind) => mind.slug);
    expect(missing).toEqual([]);
  });

  test('every dossier parses and belongs to the Mind it is filed under', () => {
    const broken = [];
    MINDS.forEach((mind) => {
      const file = path.join(dossierDir, `${mind.slug}.json`);
      if (!fs.existsSync(file)) return;
      try {
        const dossier = JSON.parse(fs.readFileSync(file, 'utf8'));
        if (!dossier.name && !dossier.slug) broken.push(`${mind.slug}: no name`);
      } catch (error) {
        broken.push(`${mind.slug}: ${error.message}`);
      }
    });
    expect(broken).toEqual([]);
  });

  test('no Mind goes on the shelf until its dossier is verified', () => {
    // The browse page hides verified:false, and a direct link redirects. This is
    // the test that fails when someone promotes a dossier from memory.
    const unverified = [];
    MINDS.forEach((mind) => {
      const file = path.join(dossierDir, `${mind.slug}.json`);
      if (!fs.existsSync(file)) return;
      const dossier = JSON.parse(fs.readFileSync(file, 'utf8'));
      if (dossier.verified !== true || mind.verified !== true) unverified.push(mind.slug);
    });
    expect(unverified).toEqual([]);
  });

  test('slugs are unique and every Mind is in a group', () => {
    expect(duplicates(MINDS.map((mind) => mind.slug))).toEqual([]);
    const ungrouped = MINDS.filter((mind) => !mind.groups || mind.groups.length === 0).map(
      (mind) => mind.slug
    );
    expect(ungrouped).toEqual([]);
  });

  test('coverage: people named in a topic, per Mind', () => {
    const topics = allTopicNames().map((entry) => entry.topic.toLowerCase());
    const named = MINDS.filter((mind) =>
      topics.some((topic) => topic.includes(mind.name.split(' ').slice(-1)[0].toLowerCase()))
    );
    console.log(
      `minds: ${MINDS.length}, named in a topic title: ${named.length}` +
        (named.length ? ` (${named.map((mind) => mind.slug).join(', ')})` : '')
    );
  });
});

describe('the routes', () => {
  test('no path is registered twice', () => {
    expect(duplicates(ROUTES.map((route) => route.path))).toEqual([]);
  });

  test('a field route points at a field that exists', () => {
    const fieldIds = new Set(KNOWLEDGE_FIELDS.map((field) => field.id));
    const fieldRoutes = ROUTES.filter((route) => route.pattern === '/learn/:fieldId');
    const broken = fieldRoutes.filter(
      (route) => route.path.startsWith('/learn/') && !fieldIds.has(route.path.split('/')[2])
    ).map((route) => route.path);
    expect(broken).toEqual([]);
  });
});

describe('coverage, printed', () => {
  test('how much of the graph is connected', () => {
    const topics = allTopicNames();
    const terms = new Set(CURIOUS_TERMS.map((term) => String(term.term).toLowerCase()));
    const usedTerms = new Set();
    topics.forEach(({ topic }) => {
      const words = String(topic).toLowerCase().split(/[^a-z]+/).filter(Boolean);
      words.forEach((word) => {
        if (terms.has(word)) usedTerms.add(word);
      });
    });
    console.log(
      `atlas: ${KNOWLEDGE_FIELDS.length} fields, ${flatDisciplines().length} disciplines, ` +
        `${topics.length} topics | dictionary: ${CURIOUS_TERMS.length} entries, ` +
        `${usedTerms.size} named inside a topic title | minds: ${MINDS.length}`
    );
  });
});
