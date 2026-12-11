import { DAY_MS, emptyWord, intervalForBox, reviewWord, easeWord, isDue, isSolid, masteryOf, dueWords } from './leitner';

const NOW = Date.UTC(2026, 11, 11, 9, 0, 0);

describe('Leitner boxes', () => {
  it('starts in box 1, due now', () => {
    const word = emptyWord(NOW);
    expect(word.box).toBe(1);
    expect(isDue(word, NOW)).toBe(true);
  });

  it('uses 0, 1, 3, 7 and 21 day intervals', () => {
    expect([1, 2, 3, 4, 5].map(intervalForBox)).toEqual([0, 1, 3, 7, 21]);
  });

  it('moves up one box on a right answer and sets the new due date', () => {
    const once = reviewWord(emptyWord(NOW), true, NOW);
    expect(once.box).toBe(2);
    expect(once.dueAt).toBe(NOW + DAY_MS);
    const twice = reviewWord(once, true, NOW);
    expect(twice.box).toBe(3);
    expect(twice.dueAt).toBe(NOW + 3 * DAY_MS);
  });

  it('never climbs past box 5', () => {
    let word = emptyWord(NOW);
    for (let index = 0; index < 10; index += 1) word = reviewWord(word, true, NOW);
    expect(word.box).toBe(5);
    expect(word.dueAt).toBe(NOW + 21 * DAY_MS);
  });

  it('moves down one box on a miss, and never below box 1', () => {
    const word = { ...emptyWord(NOW), box: 3 };
    expect(reviewWord(word, false, NOW).box).toBe(2);
    const low = { ...emptyWord(NOW), box: 1 };
    expect(reviewWord(low, false, NOW).box).toBe(1);
  });

  it('counts a lapse', () => {
    expect(reviewWord({ ...emptyWord(NOW), box: 4 }, false, NOW).lapses).toBe(1);
  });

  it('moves a word a box down for "not yet"', () => {
    expect(easeWord({ ...emptyWord(NOW), box: 3 }, NOW).box).toBe(2);
  });

  it('calls box 4 and 5 solid, and fills mastery from 0 to 1', () => {
    expect(isSolid({ box: 3 })).toBe(false);
    expect(isSolid({ box: 4 })).toBe(true);
    expect(masteryOf({ box: 1 })).toBe(0);
    expect(masteryOf({ box: 5 })).toBe(1);
  });

  it('lists due words oldest first', () => {
    const words = {
      a: { ...emptyWord(NOW), dueAt: NOW + DAY_MS },
      b: { ...emptyWord(NOW), dueAt: NOW - DAY_MS },
      c: { ...emptyWord(NOW), dueAt: NOW },
    };
    expect(dueWords(words, NOW, 10).map((word) => word.id)).toEqual(['b', 'c']);
  });
});
