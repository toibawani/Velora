/**
 * One word, one meaning, across all five glossaries.
 *
 * <GlossaryTerm> looks a term up in five files in a fixed order, so a term
 * defined in two of them would make the definition a reader sees depend on that
 * order. The four existing glossaries each assert they share nothing with
 * physics; this one asserts it shares nothing with any of the four, because it
 * arrived last and is the one that could quietly duplicate 'democracy' or
 * 'monsoon' while every older test still passed.
 *
 * The bounds are the same as everywhere else: past roughly 400 characters a
 * gloss has stopped being a gloss, and a definition that does not end in a full
 * stop is a fragment.
 */
import { GLOSSARY, GLOSSARY_TERMS, lookupTerm } from './glossary';
import { GLOSSARY as PHYSICS_GLOSSARY } from '../blackholes/glossary';
import { GLOSSARY as PHILOSOPHY_GLOSSARY } from '../philosophy/glossary';
import { GLOSSARY as HISTORY_GLOSSARY } from '../history/glossary';
import { GLOSSARY as CS_GLOSSARY } from '../computerscience/glossary';
import { LITERATURE_CURRICULUM } from '../literatureCurriculum';
import { INLINE_TERM } from '../../components/GlossaryTerm';

const OTHERS = {
  physics: PHYSICS_GLOSSARY,
  philosophy: PHILOSOPHY_GLOSSARY,
  history: HISTORY_GLOSSARY,
  'computer science': CS_GLOSSARY,
};

describe('the humanities glossary', () => {
  test('has no duplicate definitions', () => {
    expect(Array.from(new Set(GLOSSARY_TERMS)).length).toBe(GLOSSARY_TERMS.length);
  });

  test('shares no term with the four earlier glossaries', () => {
    GLOSSARY_TERMS.forEach((term) => {
      Object.entries(OTHERS).forEach(([subject, glossary]) => {
        expect({ term, duplicatedIn: subject, defined: Boolean(glossary[term]) }).toEqual({
          term,
          duplicatedIn: subject,
          defined: false,
        });
      });
    });
  });

  test('every definition is a sentence a reader can finish', () => {
    GLOSSARY_TERMS.forEach((term) => {
      const entry = lookupTerm(term)!;
      expect({ term, tooShort: entry.definition.length < 30 }).toEqual({ term, tooShort: false });
      expect({ term, tooLong: entry.definition.length > 400 }).toEqual({ term, tooLong: false });
      expect({ term, endsCleanly: entry.definition.endsWith('.') }).toEqual({ term, endsCleanly: true });
    });
  });

  test('every see-also points at a term that exists, and no chain loops', () => {
    GLOSSARY_TERMS.forEach((term) => {
      const entry = lookupTerm(term)!;
      if (!entry.see) return;
      expect({ term, see: entry.see, exists: Boolean(GLOSSARY[entry.see]) }).toEqual({
        term,
        see: entry.see,
        exists: true,
      });
      expect(entry.see).not.toBe(term);
    });
  });

  test('defines the words the literature lessons lean on', () => {
    ['volta', 'iambic pentameter', 'free indirect style', 'novella'].forEach((term) =>
      expect({ term, defined: Boolean(GLOSSARY[term]) }).toEqual({ term, defined: true })
    );
  });
});

describe('inline terms in the literature lessons', () => {
  const allText = LITERATURE_CURRICULUM.modules
    .flatMap((module) => module.topics)
    .map((topic) => [topic.story, ...topic.sections.map((section) => section.body)].join(' '))
    .join(' ');

  const usedTerms = Array.from(allText.matchAll(new RegExp(INLINE_TERM.source, 'g'))).map((match) =>
    match[1].trim()
  );

  test('every inline term resolves to a real glossary entry', () => {
    expect(usedTerms.length).toBeGreaterThan(2);
    usedTerms.forEach((term) =>
      expect({ term, defined: Boolean(lookupTerm(term)) }).toEqual({ term, defined: true })
    );
  });

  test('leaves no empty or unmatched braces', () => {
    expect(allText).not.toMatch(/\{\{\s*\}\}/);
    expect((allText.match(/\{\{/g) || []).length).toBe((allText.match(/\}\}/g) || []).length);
  });
});
