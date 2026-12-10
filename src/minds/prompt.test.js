/**
 * The quotation contract, checked against the real dossiers.
 *
 * The failure this file exists for: a Mind telling a reader, in quotation marks,
 * a sentence the person never wrote. One dossier carried a documented fake in
 * its quotable list and two carried paraphrases under precise citations. Those
 * are fixed; these tests keep the next one out.
 */
import { buildSystemPrompt } from '../../api/lib/prompt';
import { MINDS } from '../minds/roster';

const fs = require('fs');
const path = require('path');

const DOSSIER_DIR = path.join(__dirname, 'dossiers');
const bySlug = Object.fromEntries(
  fs
    .readdirSync(DOSSIER_DIR)
    .filter((file) => file.endsWith('.json'))
    .map((file) => [file.replace('.json', ''), JSON.parse(fs.readFileSync(path.join(DOSSIER_DIR, file), 'utf8'))])
);

const mindFor = (slug) => MINDS.find((mind) => mind.slug === slug);

const documentedBlock = (prompt) => {
  // The contract also mentions DOCUMENTED QUOTES by name; the section itself is
  // the em-dash heading that starts the list.
  const start = prompt.indexOf('DOCUMENTED QUOTES —');
  const end = prompt.indexOf('MISATTRIBUTED', start);
  return start === -1 ? '' : prompt.slice(start, end === -1 ? undefined : end);
};

const normalize = (text) => text.toLowerCase().replace(/[^a-z ]+/g, ' ').replace(/\s+/g, ' ').trim();

test('every mind builds a prompt that names its own death year as the cutoff', () => {
  Object.entries(bySlug).forEach(([slug, dossier]) => {
    const mind = mindFor(slug);
    expect(mind).toBeDefined();
    const prompt = buildSystemPrompt(mind, dossier);
    expect(prompt).toMatch(/KNOWLEDGE CUTOFF:/);
    // The cutoff is the year of death, not a made-up date.
    expect(prompt).toContain(String(mind.diedYear ?? mind.dates.match(/\d{4}/)?.[0] ?? '').slice(0, 4));
  });
});

test('no line is both quotable and misattributed', () => {
  Object.entries(bySlug).forEach(([slug, dossier]) => {
    const fake = new Set((dossier.misattributed || []).map((entry) => normalize(entry.text)));
    (dossier.quotes || []).forEach((quote) => {
      expect({ slug, text: quote.text, alsoFake: fake.has(normalize(quote.text)) }).toEqual({
        slug,
        text: quote.text,
        alsoFake: false,
      });
    });
  });
});

test('a quote whose source calls itself uncertain is never offered for quoting', () => {
  const mind = mindFor('isaac-newton');
  const dossier = {
    ...bySlug['isaac-newton'],
    quotes: [
      { text: 'A line with a real source.', source: 'Opticks, 1704', year: '1704' },
      { text: 'A line with no source at all.', source: 'Attribution uncertain', year: '' },
    ],
  };
  const block = documentedBlock(buildSystemPrompt(mind, dossier, [], { query: 'a quote' }));
  expect(block).toContain('A line with a real source.');
  expect(block).not.toContain('A line with no source at all.');
});

test('a quote marked verified:false never reaches the quotable list', () => {
  const mind = mindFor('isaac-newton');
  const dossier = {
    ...bySlug['isaac-newton'],
    quotes: [
      { text: 'This line was checked.', source: 'Opticks, 1704', year: '1704', verified: true },
      { text: 'This line was not checked.', source: 'Opticks, 1704', year: '1704', verified: false },
    ],
  };
  const block = documentedBlock(buildSystemPrompt(mind, dossier, [], { query: 'a quote' }));
  expect(block).toContain('This line was checked.');
  expect(block).not.toContain('This line was not checked.');
});

test('a Mind with no quotable line is told to paraphrase only', () => {
  const mind = mindFor('isaac-newton');
  const dossier = {
    ...bySlug['isaac-newton'],
    quotes: [{ text: 'Unchecked.', source: 'Opticks, 1704', verified: false }],
  };
  const prompt = buildSystemPrompt(mind, dossier, [], { query: 'a quote' });
  expect(prompt).toContain('Never use quotation marks for this Mind; paraphrase only.');
});

test('the darwin prompt offers the origin, not the line he never wrote', () => {
  const prompt = buildSystemPrompt(mindFor('charles-darwin'), bySlug['charles-darwin'], [], {
    query: 'What did you say about cooperation and survival?',
  });
  expect(documentedBlock(prompt)).not.toContain('collaborate and improvise');
  expect(documentedBlock(prompt)).toContain('grandeur in this view of life');
  // And the fake is on the deny list, where the contract tells him to reject it.
  expect(prompt).toContain('MISATTRIBUTED');
  expect(prompt).toContain('Darwin Correspondence Project');
});

test('plato’s quoted lines carry the passage they actually come from', () => {
  const prompt = buildSystemPrompt(mindFor('plato'), bySlug.plato, [], { query: 'What is love?' });
  const block = documentedBlock(prompt);
  expect(block).toContain('Wonder is the only beginning of philosophy.');
  expect(block).toContain('Theaetetus, 155d');
  expect(block).not.toMatch(/grave mental disorder/i);
});

test('every documented quote carries a source, and every dossier has a deny list', () => {
  Object.entries(bySlug).forEach(([slug, dossier]) => {
    (dossier.quotes || []).forEach((quote) => {
      expect({ slug, hasSource: Boolean(quote.source && quote.source.trim()) }).toEqual({ slug, hasSource: true });
    });
    expect({ slug, denies: (dossier.misattributed || []).length > 0 }).toEqual({ slug, denies: true });
  });
});
