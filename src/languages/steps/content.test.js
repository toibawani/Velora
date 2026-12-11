import pack from '../packs/persian.json';
import { parseSteps } from './schema';
import { buildLexicon } from './lexicon';
import clips from '../tutor/clips.json';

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

  it('teaches at least six different words in every lesson', () => {
    lessons.forEach((lesson) => {
      const words = new Set();
      lesson.steps.forEach((step) => {
        if (step.wordId) words.add(step.wordId);
        if (step.type === 'notice') step.words.forEach((word) => word.wordId && words.add(word.wordId));
      });
      expect({ id: lesson.id, words: words.size }).toEqual({ id: lesson.id, words: expect.any(Number) });
      expect(words.size).toBeGreaterThanOrEqual(6);
    });
  });

  it('asks the learner to produce in at least a third of its steps', () => {
    const production = new Set(['spell', 'tile-build', 'letter-join', 'type-in']);
    lessons.forEach((lesson) => {
      const made = lesson.steps.filter((step) => production.has(step.type)).length;
      expect({ id: lesson.id, share: made / lesson.steps.length }).toEqual({
        id: lesson.id,
        share: expect.any(Number),
      });
      expect(made / lesson.steps.length).toBeGreaterThanOrEqual(1 / 3);
    });
  });

  it('never puts a read-pick answer in the first slot more than 40% of the time', () => {
    const picks = lessons.flatMap((lesson) => lesson.steps.filter((step) => step.type === 'read-pick'));
    const first = picks.filter((step) => step.options[0].id === step.answerId).length;
    expect(first / picks.length).toBeLessThanOrEqual(0.4);
  });

  it('can join words that repeat a letter', () => {
    const joins = lessons.flatMap((lesson) => lesson.steps.filter((step) => step.type === 'letter-join'));
    expect(joins.length).toBeGreaterThan(0);
    joins.forEach((step) => {
      expect(new Set(step.answerIds).size).toBe(step.answerIds.length);
      const built = step.answerIds.map((id) => step.letters.find((letter) => letter.id === id).char).join('');
      expect({ word: step.targetWord, built }).toEqual({ word: step.targetWord, built: step.targetWord });
    });
  });

  it('spells the word it names, with wrong letters in the tray', () => {
    const spells = lessons.flatMap((lesson) => lesson.steps.filter((step) => step.type === 'spell'));
    expect(spells.length).toBeGreaterThan(10);
    spells.forEach((step) => {
      const entry = lexicon.find((word) => word.id === step.wordId);
      const built = step.answerIds.map((id) => step.tiles.find((tile) => tile.id === id).char).join('');
      expect({ word: entry.target, built }).toEqual({ word: entry.target, built: entry.target });
      expect(step.tiles.length).toBeGreaterThan(step.answerIds.length);
    });
  });

  it('has a clip for every word, and says it is synthetic', () => {
    const missing = lexicon.filter((word) => !clips.clips[word.id]);
    expect(missing.map((word) => word.id)).toEqual([]);
    const unmarked = Object.values(clips.clips).filter((clip) => !clip.status || !clip.voice || !clip.license);
    expect(unmarked).toEqual([]);
  });

  it('never offers the answer twice or an option that means the same', () => {
    lessons.forEach((lesson) => {
      lesson.steps.forEach((step) => {
        if (!step.options) return;
        const targets = step.options.map((option) => option.target || option.char);
        expect({ step: step.id, unique: new Set(targets).size }).toEqual({ step: step.id, unique: targets.length });
        const meanings = step.options.map((option) => option.english).filter(Boolean);
        if (meanings.length) expect(new Set(meanings).size).toBe(meanings.length);
      });
    });
  });
});
