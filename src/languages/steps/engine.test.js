import { checkStep, initialQueue, requeue, lessonProgress, isGraded, answerLabel } from './engine';

const pick = {
  type: 'read-pick',
  id: 'read-pick-1',
  prompt: 'What does this mean?',
  direction: 'fa-en',
  target: 'بازار',
  options: [
    { id: 'o1', target: 'market', translit: '', english: '' },
    { id: 'o2', target: 'shawl', translit: '', english: '' },
  ],
  answerId: 'o1',
  why: 'bāzār is a market.',
};

const tiles = {
  type: 'tile-build',
  id: 'tile-build-1',
  prompt: 'Build it',
  lang: 'fa',
  tiles: [
    { id: 't1', target: 'این', translit: '' },
    { id: 't2', target: 'چنده؟', translit: '' },
  ],
  answerIds: ['t1', 't2'],
  why: 'Order matters.',
};

const match = {
  type: 'match-pairs',
  id: 'match-1',
  prompt: 'Match',
  pairs: [
    { id: 'p1', target: 'آب', translit: 'āb', english: 'water' },
    { id: 'p2', target: 'نان', translit: 'nān', english: 'bread' },
  ],
  why: 'Two everyday words.',
};

describe('checkStep', () => {
  it('accepts the right option and rejects another', () => {
    expect(checkStep(pick, 'o1').correct).toBe(true);
    expect(checkStep(pick, 'o2').correct).toBe(false);
  });

  it('returns the correct answer text and the reason on a miss', () => {
    const result = checkStep(pick, 'o2');
    expect(result.answerText).toContain('market');
    expect(result.why).toBe('bāzār is a market.');
  });

  it('compares tiles in logical order', () => {
    expect(checkStep(tiles, ['t1', 't2']).correct).toBe(true);
    expect(checkStep(tiles, ['t2', 't1']).correct).toBe(false);
  });

  it('requires every pair to be matched to itself', () => {
    expect(checkStep(match, { matched: { p1: 'p1', p2: 'p2' } }).correct).toBe(true);
    expect(checkStep(match, { matched: { p1: 'p2', p2: 'p1' } }).correct).toBe(false);
    expect(checkStep(match, { matched: { p1: 'p1' } }).correct).toBe(false);
  });

  it('does not grade a teach card', () => {
    expect(isGraded({ type: 'teach' })).toBe(false);
    expect(checkStep({ type: 'teach', target: 'سلام', why: '' }, null).correct).toBe(true);
  });

  it('labels the answer for the player', () => {
    expect(answerLabel(tiles)).toBe('این چنده؟');
  });
});

describe('queue', () => {
  it('keeps the lesson order', () => {
    expect(initialQueue([{ id: 'a' }, { id: 'b' }])).toEqual(['a', 'b']);
  });

  it('sends a miss to the back of the queue', () => {
    expect(requeue(['a', 'b', 'c'], 'a', 1).queue).toEqual(['b', 'c', 'a']);
  });

  it('returns a step twice at most', () => {
    expect(requeue(['a', 'b'], 'a', 2).requeued).toBe(true);
    expect(requeue(['a', 'b'], 'a', 3).requeued).toBe(false);
    expect(requeue(['a', 'b'], 'a', 3).queue).toEqual(['a', 'b']);
  });

  it('checks a spelled word by tile order, including a repeated letter', () => {
    const step = {
      type: 'spell',
      id: 'spell-1',
      prompt: 'Spell “thanks”.',
      english: 'thanks',
      wordId: 'mamnun',
      tiles: [
        { id: 's1', char: 'م' },
        { id: 's2', char: 'ن' },
        { id: 's3', char: 'م' },
        { id: 's4', char: 'ن' },
        { id: 's5', char: 'و' },
      ],
      answerIds: ['s1', 's3', 's5', 's2', 's4'],
      why: 'ممنون',
    };
    expect(checkStep(step, ['s1', 's3', 's5', 's2', 's4']).correct).toBe(true);
    expect(checkStep(step, ['s1', 's3', 's5', 's4', 's2']).correct).toBe(false);
    expect(checkStep(step, ['s1', 's3', 's5', 's2']).correct).toBe(false);
  });

  it('accepts an Arabic yeh and a missing half-space when the learner types', () => {
    const step = {
      type: 'type-in',
      id: 'type-in-1',
      prompt: 'Type the word for “house”.',
      english: 'house',
      translit: 'khāne',
      answer: 'خانه',
      keyboard: ['خ', 'ا', 'ن', 'ه'],
      why: 'خانه',
    };
    expect(checkStep(step, 'خانه').correct).toBe(true);
    expect(checkStep(step, ' خانه ').correct).toBe(true);
    expect(checkStep(step, 'خان').correct).toBe(false);
  });

  it('does not count one step twice in progress', () => {
    expect(lessonProgress(['a', 'b', 'c'], ['a', 'a'])).toBeCloseTo(1 / 3);
  });
});
