/**
 * The shelf: lessons the reader has explained in their own words.
 *
 * One entry per lesson. Writing a new answer replaces the old one so the shelf
 * records what the reader can explain now, not every draft. Kept on this device
 * under its own storage key.
 */
import { KEYS, readValue, writeValue, FAILURE } from './storage';
import { MAX_EXPLAIN_ANSWER } from './explainBack';
import { firstReviewAt, nextReviewAt, reviewStatusFor, DAY_MS } from './explainReview';

const isEntry = (entry) =>
  entry &&
  typeof entry === 'object' &&
  typeof entry.id === 'string' &&
  typeof entry.topicId === 'string' &&
  typeof entry.title === 'string' &&
  typeof entry.question === 'string' &&
  typeof entry.answer === 'string' &&
  entry.answer.trim().length > 0;

/**
 * An entry with its review schedule filled in.
 *
 * Entries written before returns existed had no schedule. They read as zero
 * completed returns and come due one day after they were last written.
 */
const withSchedule = (entry) => ({
  ...entry,
  reviewCount:
    Number.isFinite(entry.reviewCount) && entry.reviewCount > 0 ? Math.floor(entry.reviewCount) : 0,
  nextReviewAt:
    typeof entry.nextReviewAt === 'string' && !Number.isNaN(Date.parse(entry.nextReviewAt))
      ? entry.nextReviewAt
      : new Date(Date.parse(entry.updatedAt || entry.createdAt) + DAY_MS).toISOString(),
});

export const getShelf = () => {
  const value = readValue(KEYS.SHELF, []);
  if (!Array.isArray(value)) return [];
  return value
    .filter(isEntry)
    .map(withSchedule)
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
    // A fresh explanation starts the return schedule again: back tomorrow.
    reviewCount: 0,
    lastReviewedAt: null,
    nextReviewAt: firstReviewAt(new Date(now)),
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

/** Explanations whose return date has arrived, soonest first. */
export const getDueExplanations = (now = new Date()) =>
  getShelf()
    .filter((entry) => reviewStatusFor(entry, now).due)
    .sort((first, second) => Date.parse(first.nextReviewAt) - Date.parse(second.nextReviewAt));

/**
 * Saves a new answer written from memory and moves the return date forward.
 *
 * The earlier answer is returned so the screen can show it beside the new one.
 * No grade or score is computed: the reader compares the two answers and the
 * model answer themselves.
 */
export const completeExplanationReview = (id, answer, now = new Date()) => {
  const text = String(answer || '').trim().slice(0, MAX_EXPLAIN_ANSWER);
  const entries = getShelf();
  const existing = entries.find((entry) => entry.id === id);
  if (!existing || !text) {
    return { success: false, result: FAILURE.FAILED, entry: null, previous: null, entries };
  }

  const reviewCount = existing.reviewCount + 1;
  const updated = {
    ...existing,
    answer: text,
    reviewCount,
    lastReviewedAt: now.toISOString(),
    nextReviewAt: nextReviewAt(reviewCount, now),
    updatedAt: now.toISOString(),
  };
  const next = entries.map((entry) => (entry.id === id ? updated : entry));
  const result = writeValue(KEYS.SHELF, next);
  return {
    success: result === FAILURE.NONE,
    result,
    entry: result === FAILURE.NONE ? updated : null,
    previous: existing.answer,
    entries: result === FAILURE.NONE ? next : entries,
  };
};

/** Moves a due explanation back by a day without counting a return. */
export const snoozeExplanationReview = (id, days = 1, now = new Date()) => {
  const shift = Number.isFinite(days) && days > 0 ? Math.floor(days) : 1;
  const next = getShelf().map((entry) =>
    entry.id === id
      ? { ...entry, nextReviewAt: new Date(now.getTime() + shift * DAY_MS).toISOString() }
      : entry
  );
  writeValue(KEYS.SHELF, next);
  return next;
};
