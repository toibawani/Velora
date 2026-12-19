/**
 * Test helpers for saved explanations whose return date has arrived.
 */
import { KEYS, writeValue } from '../utils/storage';
import { saveExplanation, getShelf } from '../utils/shelf';

export const DAY_MS = 86400000;

export const dayBefore = (days = 1) => new Date(Date.now() - days * DAY_MS).toISOString();

/** Saves one explanation and moves its return date into the past. */
export const seedDue = ({
  subject = 'deep-dives',
  topicId = 'test-lesson',
  title = 'A Test Lesson',
  question = 'What is the main idea?',
  model = 'The model answer.',
  answer = 'My first answer.',
} = {}) => {
  const result = saveExplanation({
    subject,
    topicId,
    title,
    route: `/learn/${subject}/deep-dives/${topicId}`,
    question,
    model,
    answer,
  });
  const entries = getShelf().map((entry) =>
    entry.id === result.entry.id ? { ...entry, nextReviewAt: dayBefore() } : entry
  );
  writeValue(KEYS.SHELF, entries);
  return result.entry;
};
