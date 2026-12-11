import pack from '../packs/persian.json';
import { parseSteps } from './schema';
import { buildLexicon } from './lexicon';

const lessons = pack.units.flatMap((unit) => unit.lessons);
const lexicon = buildLexicon(pack);
const wordIds = new Set(lexicon.map((word) => word.id));

describe('Persian pack content', () => {
  it('has 22 lessons', () => {
    expect(lessons).toHaveLength(22);
  });

  it('keeps every lesson unreviewed', () => {
    expect(pack.reviewed).toBe(false);
    lessons.forEach((lesson) => expect(lesson.reviewed).toBe(false));
  });

  it('validates every lesson against the step schema', () => {
    lessons.forEach((lesson) => {
      const result = parseSteps(lesson.steps);
      expect({ id: lesson.id, errors: result.errors }).toEqual({ id: lesson.id, errors: [] });
    });
  });

  it('has 10 to 16 steps in every lesson', () => {
    lessons.forEach((lesson) => {
      expect(lesson.steps.length).toBeGreaterThanOrEqual(10);
      expect(lesson.steps.length).toBeLessThanOrEqual(16);
    });
  });

  it('uses at least three exercise types in every lesson', () => {
    lessons.forEach((lesson) => {
      expect(new Set(lesson.steps.map((step) => step.type)).size).toBeGreaterThanOrEqual(3);
    });
  });

  it('never has more than three teach cards, and never two in a row', () => {
    lessons.forEach((lesson) => {
      const types = lesson.steps.map((step) => step.type);
      expect(types.filter((type) => type === 'teach').length).toBeLessThanOrEqual(3);
      types.forEach((type, index) => {
        if (index > 0) expect(type === 'teach' && types[index - 1] === 'teach').toBe(false);
      });
    });
  });

  it('refers only to words that exist in the lexicon', () => {
    lessons.forEach((lesson) => {
      lesson.steps.forEach((step) => {
        if (step.wordId) expect(wordIds.has(step.wordId)).toBe(true);
      });
    });
  });

  it('uses Persian letters and Persian digits everywhere', () => {
    const text = JSON.stringify(lessons);
    expect(text.includes('\u064A')).toBe(false);
    expect(text.includes('\u0643')).toBe(false);
    expect(/[\u0660-\u0669]/.test(text)).toBe(false);
  });

  it('writes the number lesson with Persian digits', () => {
    const numbers = lessons.find((lesson) => lesson.id === 'numbers-and-bazaar');
    expect(/[\u06F0-\u06F9]/.test(JSON.stringify(numbers))).toBe(true);
  });
});
