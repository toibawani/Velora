import { markLessonComplete, isLessonComplete, saveWord, removeWord, loadLanguageProgress } from './progress';

beforeEach(() => {
  window.localStorage.clear();
});

test('mark and check lesson complete', () => {
  markLessonComplete('persian', 'hook-loanwords');
  expect(isLessonComplete('persian', 'hook-loanwords')).toBe(true);
  expect(isLessonComplete('persian', 'other')).toBe(false);
});

test('save and remove word', () => {
  saveWord('persian', { word: 'salaam', translit: 'salām', meaning: 'hello' });
  expect(loadLanguageProgress('persian').savedWords).toHaveLength(1);
  removeWord('persian', 'salaam');
  expect(loadLanguageProgress('persian').savedWords).toHaveLength(0);
});

test('progress is namespaced by language', () => {
  markLessonComplete('persian', 'l1');
  expect(isLessonComplete('french', 'l1')).toBe(false);
});