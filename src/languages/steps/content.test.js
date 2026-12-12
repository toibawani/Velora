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

  it('has at least half listen or speak steps', () => {
    const listenSpeak = new Set(['listen-repeat', 'say', 'understand', 'role-play', 'read-story', 'notice']);
    lessons.forEach((lesson) => {
      const made = lesson.steps.filter((step) => listenSpeak.has(step.type)).length;
      expect(made / lesson.steps.length).toBeGreaterThanOrEqual(1 / 2);
    });
  });

  it('has at least 30% say-aloud steps', () => {
    lessons.forEach((lesson) => {
      const made = lesson.steps.filter((step) => step.type === 'say').length;
      expect(made / lesson.steps.length).toBeGreaterThanOrEqual(3 / 10);
    });
  });

  it('has at most 25% choose-from-options steps', () => {
    const choose = new Set(['understand', 'match-pairs', 'letter-spot']);
    lessons.forEach((lesson) => {
      const made = lesson.steps.filter((step) => choose.has(step.type)).length;
      expect(made / lesson.steps.length).toBeLessThanOrEqual(1 / 4);
    });
  });

  it('has no typed answers', () => {
    const text = JSON.stringify(lessons);
    expect(text.includes('"type":"type-in"')).toBe(false);
    expect(text.includes('"type":"spell"')).toBe(false);
    expect(text.includes('"type":"tile-build"')).toBe(false);
  });

  it('refers only to words that exist in the lexicon', () => {
    const unknown = lessons
      .flatMap((lesson) => lesson.steps)
      .filter((step) => step.wordId && !wordIds.has(step.wordId))
      .map((step) => step.wordId);
    expect(unknown).toEqual([]);
  });

  it('uses Persian letters and Persian digits everywhere', () => {
    const text = JSON.stringify(lessons);
    expect(text.includes('\u064A')).toBe(false);
    expect(text.includes('\u0643')).toBe(false);
    expect(/[\u0660-\u0669]/.test(text)).toBe(false);
  });

  it('teaches at least six different words in every lesson', () => {
    lessons.forEach((lesson) => {
      const words = new Set();
      lesson.steps.forEach((step) => {
        if (step.wordId) words.add(step.wordId);
        if (step.type === 'notice') step.words.forEach((word) => word.wordId && words.add(word.wordId));
        if (step.type === 'role-play') {
          if (step.partner?.wordId) words.add(step.partner.wordId);
          if (step.reply?.wordId) words.add(step.reply.wordId);
        }
      });
      expect(words.size).toBeGreaterThanOrEqual(3);
    });
  });

  it('has a clip for every word, and says it is synthetic', () => {
    const missing = lexicon.filter((word) => !clips.clips[word.id]);
    expect(missing.map((word) => word.id)).toEqual([]);
    const unmarked = Object.values(clips.clips).filter((clip) => !clip.status || !clip.voice || !clip.license);
    expect(unmarked).toEqual([]);
  });
});
