import { emptyWord, reviewWord } from '../steps/leitner';

const NOW = Date.UTC(2026, 11, 11, 9, 0, 0);

describe('review box movement for self-ratings', () => {
  it('Nailed it moves the box up', () => {
    const next = reviewWord(emptyWord(NOW), true, NOW);
    expect(next.box).toBe(2);
  });
  it('Close moves the box up', () => {
    const next = reviewWord({ ...emptyWord(NOW), box: 2 }, true, NOW);
    expect(next.box).toBe(3);
  });
  it('Again moves the box down and re-queues in the same lesson', () => {
    const next = reviewWord({ ...emptyWord(NOW), box: 3 }, false, NOW);
    expect(next.box).toBe(2);
    const low = reviewWord({ ...emptyWord(NOW), box: 1 }, false, NOW);
    expect(low.box).toBe(1);
  });
});
