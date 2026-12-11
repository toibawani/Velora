import { checkStep, initialQueue, requeue, lessonProgress, isGraded, answerLabel } from './engine';

const understand = {
  type: 'understand',
  id: 'understand-1',
  prompt: 'Listen. What does it mean?',
  audioText: 'بازار',
  options: [
    { id: 'o1', target: '', translit: '', english: 'market' },
    { id: 'o2', target: '', translit: '', english: 'shawl' },
  ],
  answerId: 'o1',
  why: 'bāzār is a market.',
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

const letterSpot = {
  type: 'letter-spot',
  id: 'letter-spot-1',
  prompt: 'Find the letter',
  options: [
    { id: 'l1', char: 'ب', name: 'be' },
    { id: 'l2', char: 'پ', name: 'pe' },
  ],
  answerId: 'l1',
  why: 'be.',
};

const say = {
  type: 'say',
  id: 'say-1',
  prompt: 'Say hello.',
  target: 'سلام',
  translit: 'salām',
  english: 'hello',
};

describe('checkStep', () => {
  it('accepts the right option and rejects another', () => {
    expect(checkStep(understand, 'o1').correct).toBe(true);
    expect(checkStep(understand, 'o2').correct).toBe(false);
  });

  it('returns the correct answer text and the reason on a miss', () => {
    const result = checkStep(understand, 'o2');
    expect(result.answerText).toContain('market');
    expect(result.why).toBe('bāzār is a market.');
  });

  it('requires every pair to be matched to itself', () => {
    expect(checkStep(match, { matched: { p1: 'p1', p2: 'p2' } }).correct).toBe(true);
    expect(checkStep(match, { matched: { p1: 'p2', p2: 'p1' } }).correct).toBe(false);
    expect(checkStep(match, { matched: { p1: 'p1' } }).correct).toBe(false);
  });

  it('does not grade a notice card', () => {
    expect(isGraded({ type: 'notice' })).toBe(false);
    expect(checkStep({ type: 'notice', why: '' }, null).correct).toBe(true);
  });

  it('grades a say step as self-rated', () => {
    expect(isGraded(say)).toBe(true);
    expect(checkStep(say, 'up').correct).toBe(true);
  });

  it('labels the answer for the player', () => {
    expect(answerLabel(letterSpot)).toBe('ب (be)');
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

  it('does not count one step twice in progress', () => {
    expect(lessonProgress(['a', 'b', 'c'], ['a', 'a'])).toBeCloseTo(1 / 3);
  });
});
