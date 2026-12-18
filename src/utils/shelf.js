/**
 * The shelf: lessons the reader has explained in their own words.
 *
 * One entry per lesson. Writing a new answer replaces the old one so the shelf
 * records what the reader can explain now, not every draft. Kept on this device
 * under its own storage key.
 */
import { KEYS, readValue, writeValue, FAILURE } from './storage';
import { MAX_EXPLAIN_ANSWER } from './explainBack';

const isEntry = (entry) =>
  entry &&
  typeof entry === 'object' &&
  typeof entry.id === 'string' &&
  typeof entry.topicId === 'string' &&
  typeof entry.title === 'string' &&
  typeof entry.question === 'string' &&
  typeof entry.answer === 'string' &&
  entry.answer.trim().length > 0;

export const getShelf = () => {
  const value = readValue(KEYS.SHELF, []);
  if (!Array.isArray(value)) return [];
  return value
    .filter(isEntry)
    .sort((first, second) =>
      String(second.updatedAt || second.createdAt).localeCompare(
        String(first.updatedAt || first.createdAt)
      )
    );
};

export const getExplanationFor = (subject, topicId) =>
  getShelf().find((entry) => entry.subject === subject && entry.topicId === topicId) || null;

/**
 * Saves or replaces an explanation. Returns the write result so the screen can
 * say plainly when the browser refused to keep it.
 */
export const saveExplanation = ({
  subject = null,
  topicId,
  title,
  route = null,
  question,
  model,
  answer,
}) => {
  const text = String(answer || '').trim().slice(0, MAX_EXPLAIN_ANSWER);
  const cleanTopicId = typeof topicId === 'string' ? topicId.trim() : '';
  if (!cleanTopicId || !text || !title || !question) {
    return { success: false, result: FAILURE.FAILED, entry: null, entries: getShelf() };
  }

  const existing = getExplanationFor(subject, cleanTopicId);
  const now = new Date().toISOString();
  const entry = {
    id: existing ? existing.id : `explain-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    subject: typeof subject === 'string' && subject ? subject : null,
    topicId: cleanTopicId,
    title: String(title),
    route: typeof route === 'string' && route ? route : null,
    question: String(question),
    model: typeof model === 'string' ? model : '',
    answer: text,
    createdAt: existing ? existing.createdAt : now,
    updatedAt: now,
  };

  const next = [
    entry,
    ...getShelf().filter(
      (item) => !(item.subject === entry.subject && item.topicId === entry.topicId)
    ),
  ];
  const result = writeValue(KEYS.SHELF, next);
  return {
    success: result === FAILURE.NONE,
    result,
    entry: result === FAILURE.NONE ? entry : null,
    entries: next,
  };
};

export const removeExplanation = (id) => {
  const next = getShelf().filter((entry) => entry.id !== id);
  writeValue(KEYS.SHELF, next);
  return next;
};
