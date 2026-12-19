import { loadLessonContext, safeLessonRoute, splitLessonParam } from './lessonContext';
import { saveExplanation } from '../utils/shelf';

beforeEach(() => {
  window.localStorage.clear();
});

test('splits and rejects lesson ids', () => {
  expect(splitLessonParam('deep-dives:axolotl')).toEqual({
    subject: 'deep-dives',
    topicId: 'axolotl',
  });
  expect(splitLessonParam('nocolon')).toBeNull();
  expect(splitLessonParam(':topic')).toBeNull();
  expect(splitLessonParam('subject:')).toBeNull();
  expect(splitLessonParam('')).toBeNull();
});

test('keeps only same-site lesson routes', () => {
  expect(safeLessonRoute('/learn/a/b/c')).toBe('/learn/a/b/c');
  expect(safeLessonRoute('//evil.test/x')).toBe('');
  expect(safeLessonRoute('https://evil.test')).toBe('');
});

test('builds the lesson context from the lesson the reader read', async () => {
  const context = await loadLessonContext('deep-dives', 'the-biology-of-regeneration-in-axolotls');
  expect(context.title).toBe('The Biology of Regeneration in Axolotls');
  expect(context.idea).toMatch(/axolotl/i);
  expect(context.idea).not.toMatch(/\[\[/);
  expect(context.uncertainty.length).toBeGreaterThan(0);
  expect(context.answer).toBe('');
});

test('carries the saved answer from the shelf when there is one', async () => {
  saveExplanation({
    subject: 'deep-dives',
    topicId: 'the-biology-of-regeneration-in-axolotls',
    title: 'The Biology of Regeneration in Axolotls',
    question: 'What is the main idea?',
    answer: 'My saved answer about regeneration.',
  });
  const context = await loadLessonContext('deep-dives', 'the-biology-of-regeneration-in-axolotls');
  expect(context.answer).toBe('My saved answer about regeneration.');
});

test('returns null for an unknown lesson', async () => {
  await expect(loadLessonContext('deep-dives', 'not-a-real-topic')).resolves.toBeNull();
});
