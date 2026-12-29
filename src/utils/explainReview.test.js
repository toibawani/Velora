import {
  DAY_MS,
  intervalForReviewCount,
  firstReviewAt,
  nextReviewAt,
  reviewStatusFor,
  reviewQuestionFor,
} from './explainReview';
import {
  saveExplanation,
  getShelf,
  getExplanationFor,
  getDueExplanations,
  completeExplanationReview,
  snoozeExplanationReview,
} from './shelf';

const NOW = new Date('2026-12-20T12:00:00.000Z');

const seed = (answer = 'My first answer.') =>
  saveExplanation({
    subject: 'deep-dives',
    topicId: 'test-lesson',
    title: 'A Test Lesson',
    route: '/learn/deep-dives/deep-dives/a-test-lesson',
    question: 'What is the main idea?',
    model: 'The model answer.',
    answer,
  }).entry;

beforeEach(() => {
  window.localStorage.clear();
});

test('the gap grows with each completed return and stops at the last step', () => {
  expect(intervalForReviewCount(0)).toBe(1);
  expect(intervalForReviewCount(1)).toBe(4);
  expect(intervalForReviewCount(2)).toBe(12);
  expect(intervalForReviewCount(3)).toBe(30);
  expect(intervalForReviewCount(4)).toBe(75);
  expect(intervalForReviewCount(40)).toBe(75);
});

test('a saved explanation is due tomorrow, not now', () => {
  const entry = seed();
  const savedAt = Date.parse(entry.updatedAt);
  expect(Date.parse(entry.nextReviewAt)).toBe(savedAt + DAY_MS);
  expect(reviewStatusFor(entry, new Date(savedAt))).toEqual({
    days: 1,
    due: false,
    label: 'Tomorrow',
  });
  expect(getDueExplanations(new Date(savedAt))).toEqual([]);
  expect(firstReviewAt(NOW)).toBe(new Date(NOW.getTime() + DAY_MS).toISOString());
});

test('an entry written before scheduling comes due one day after it was saved', () => {
  const legacy = { updatedAt: NOW.toISOString() };
  expect(reviewStatusFor(legacy, NOW)).toEqual({ days: 1, due: false, label: 'Tomorrow' });
  expect(reviewStatusFor(legacy, new Date(NOW.getTime() + DAY_MS))).toEqual({
    days: 0,
    due: true,
    label: 'Due now',
  });
});

test('the return question asks about the idea, not a definition', () => {
  const question = reviewQuestionFor({
    title: 'A Test Lesson',
    model: 'The model answer.',
  });
  expect(question).toMatch(/main idea of “A Test Lesson”/);
  expect(question).toMatch(/still unsettled/);
  expect(question).not.toMatch(/define|definition|term/i);

  expect(reviewQuestionFor({ title: 'No Model' })).toMatch(/why does it matter/);
});

test('a completed return saves the new answer and moves the date forward', () => {
  const entry = seed();
  // seed() saves at the real clock, so schedule from the entry's own next review date
  // rather than from the fixed NOW above.
  const dayLater = new Date(Date.parse(entry.nextReviewAt));
  expect(getDueExplanations(dayLater)).toHaveLength(1);

  const result = completeExplanationReview(entry.id, 'A clearer answer.', dayLater);
  expect(result.success).toBe(true);
  expect(result.previous).toBe('My first answer.');
  expect(result.entry.answer).toBe('A clearer answer.');
  expect(result.entry.reviewCount).toBe(1);
  expect(result.entry.nextReviewAt).toBe(nextReviewAt(1, dayLater));

  const stored = getExplanationFor('deep-dives', 'test-lesson');
  expect(stored.answer).toBe('A clearer answer.');
  expect(stored.reviewCount).toBe(1);
  expect(getDueExplanations(dayLater)).toEqual([]);
  expect(getShelf()).toHaveLength(1);
});

test('an empty review answer is not saved', () => {
  const entry = seed();
  const dayLater = new Date(NOW.getTime() + DAY_MS);
  const result = completeExplanationReview(entry.id, '   ', dayLater);
  expect(result.success).toBe(false);
  expect(getExplanationFor('deep-dives', 'test-lesson').reviewCount).toBe(0);
});

test('snoozing moves a due explanation back a day without counting a return', () => {
  const entry = seed();
  const dayLater = new Date(NOW.getTime() + DAY_MS);
  snoozeExplanationReview(entry.id, 1, dayLater);
  const stored = getExplanationFor('deep-dives', 'test-lesson');
  expect(stored.reviewCount).toBe(0);
  expect(reviewStatusFor(stored, dayLater).due).toBe(false);
  expect(reviewStatusFor(stored, dayLater).label).toBe('Tomorrow');
});
