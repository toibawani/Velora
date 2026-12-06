import { KEYS, readValue, writeValue } from './storage';
import {
  isFirstTopicQuestionPending,
  dismissFirstTopicQuestion,
  submitFirstTopicFeedback,
  getFirstTopicFeedback,
} from './firstTopicQuestion';

jest.mock('../backend/supabaseClient', () => ({
  backendEnabled: false,
  supabase: null,
}));


beforeEach(() => {
  window.localStorage.clear();
});

test('the question is pending only until it is answered or dismissed', () => {
  writeValue(KEYS.FIRST_TOPIC_QUESTION_PENDING, true);
  expect(isFirstTopicQuestionPending()).toBe(true);

  dismissFirstTopicQuestion();
  expect(isFirstTopicQuestionPending()).toBe(false);
  expect(getFirstTopicFeedback()).toEqual(expect.objectContaining({ dismissed: true }));
});

test('an answer is kept locally even with no backend', async () => {
  writeValue(KEYS.FIRST_TOPIC_QUESTION_PENDING, true);
  writeValue(KEYS.FIRST_TOPIC_FEEDBACK, null);

  const result = await submitFirstTopicFeedback('  I wanted to understand entropy.  ');

  expect(result).toEqual({ ok: true, remote: false });
  expect(readValue(KEYS.FIRST_TOPIC_FEEDBACK, null)).toEqual(
    expect.objectContaining({ body: 'I wanted to understand entropy.' })
  );
  expect(isFirstTopicQuestionPending()).toBe(false);
});

test('an empty answer is not stored', async () => {
  const result = await submitFirstTopicFeedback('   ');
  expect(result.ok).toBe(false);
  expect(readValue(KEYS.FIRST_TOPIC_FEEDBACK, null)).toBeNull();
});
