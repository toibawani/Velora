/**
 * Bringing a saved explanation back later.
 *
 * A shelf entry comes back after a short gap as one recall question about the
 * idea it explains. It is not a definition card and it has no options to pick
 * from: the reader writes the idea again from memory, then compares with their
 * earlier answer and the model answer. Nothing is scored.
 *
 * The gap grows with each completed return, in whole days. A reader who keeps
 * explaining an idea sees it less often; a reader who skips a day sees it again
 * when they open the shelf.
 */

export const DAY_MS = 86400000;

/**
 * Days until the next return, indexed by how many returns have been completed.
 * Saved today: back tomorrow. After one return: 4 days. Then 12, 30, 75.
 */
export const EXPLAIN_REVIEW_GAPS = [1, 4, 12, 30, 75];

/** The gap, in days, after `count` completed returns. */
export const intervalForReviewCount = (count) => {
  const step = Number.isFinite(count) && count > 0 ? Math.floor(count) : 0;
  return EXPLAIN_REVIEW_GAPS[Math.min(step, EXPLAIN_REVIEW_GAPS.length - 1)];
};

const addDays = (now, days) => new Date(now.getTime() + days * DAY_MS).toISOString();

/** The first return date for an explanation saved at `now`. */
export const firstReviewAt = (now = new Date()) => addDays(now, intervalForReviewCount(0));

/** The next return date after a review that brings the count to `count`. */
export const nextReviewAt = (count, now = new Date()) => addDays(now, intervalForReviewCount(count));

/** The ISO time an entry was last touched, for entries saved before scheduling. */
const anchorTime = (entry) => {
  const saved = Date.parse(entry && (entry.updatedAt || entry.createdAt));
  return Number.isNaN(saved) ? Date.now() : saved;
};

/**
 * When a saved explanation is next due, and how far away it is.
 *
 * Entries saved before scheduling existed have no `nextReviewAt`. They are
 * treated as due one day after they were last written, not as overdue forever
 * and not as silently pushed far into the future.
 */
export const reviewStatusFor = (entry, now = new Date()) => {
  const stored = Date.parse(entry && entry.nextReviewAt);
  const dueAt = Number.isNaN(stored) ? anchorTime(entry) + DAY_MS : stored;
  const days = Math.ceil((dueAt - now.getTime()) / DAY_MS);
  if (days <= 0) return { days, due: true, label: 'Due now' };
  if (days === 1) return { days, due: false, label: 'Tomorrow' };
  return { days, due: false, label: `In ${days} days` };
};

/**
 * One question about the idea, written for the return visit.
 *
 * The question never asks for a definition and never offers choices. It asks
 * the reader to rebuild the main idea and name what is still unsettled, the
 * same two things the first explain-back asked for.
 */
export const reviewQuestionFor = (entry) => {
  const title = entry && entry.title ? entry.title : 'this lesson';
  const hasModel = Boolean(entry && typeof entry.model === 'string' && entry.model.trim());
  return hasModel
    ? `From memory: what is the main idea of “${title}”, and what is still unsettled about it?`
    : `From memory: what is the main idea of “${title}”, and why does it matter?`;
};
