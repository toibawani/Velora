import { tilesMatch, normalizePersianAnswer } from './normalize.js';

/**
 * Checking an answer, and keeping a queue that returns mistakes.
 *
 * Pure functions only: the player owns the state, this owns the rules. That
 * split is what makes "finish a lesson with a deliberate miss" testable without
 * a browser.
 */

export const GRADED_TYPES = new Set([
  'listen-pick',
  'read-pick',
  'match-pairs',
  'tile-build',
  'letter-spot',
  'scene',
  'letter-join',
  'spell',
  'type-in',
  'read-story',
]);

export function isGraded(step) {
  return Boolean(step) && GRADED_TYPES.has(step.type);
}

function optionById(step, id) {
  return (step.options || []).find((option) => option.id === id) || null;
}

export function answerLabel(step) {
  if (!step) return '';
  switch (step.type) {
    case 'listen-pick':
    case 'read-pick':
    case 'scene':
    case 'letter-join': {
      const option = optionById(step, step.answerId);
      return option ? `${option.target} — ${option.english}` : '';
    }
    case 'letter-spot': {
      const option = (step.options || []).find((item) => item.id === step.answerId);
      return option ? `${option.char} (${option.name})` : '';
    }
    case 'match-pairs':
      return (step.pairs || []).map((pair) => pair.target).join(' · ');
    case 'type-in':
      return step.answer;
    case 'tile-build':
    case 'spell': {
      const tiles = step.tiles || [];
      return (step.answerIds || [])
        .map((id) => (tiles.find((tile) => tile.id === id) || {}).target || '')
        .filter(Boolean)
        .join(step.lang === 'en' ? ' ' : ' ');
    }
    case 'read-story': {
      const option = (step.question?.options || []).find((item) => item.id === step.question.answerId);
      return option ? option.target : '';
    }
    default:
      return step.target || '';
  }
}

/**
 * `response` is what the component reports:
 *  - an option id for pick/scene/letter-spot/read-story,
 *  - an array of tile ids for tile-build and letter-join,
 *  - `{ matched: { pairId: optionId } }` for match-pairs.
 */
export function checkStep(step, response) {
  if (!step) return { correct: false, answerText: '', why: '' };
  if (!isGraded(step)) return { correct: true, answerText: answerLabel(step), why: step.why || '' };

  let correct = false;
  if (step.type === 'tile-build' || step.type === 'letter-join' || step.type === 'spell') {
    correct = tilesMatch(response, step.answerIds);
  } else if (step.type === 'type-in') {
    correct = normalizePersianAnswer(response) === normalizePersianAnswer(step.answer);
  } else if (step.type === 'match-pairs') {
    const matched = (response && response.matched) || {};
    correct =
      step.pairs.length > 0 &&
      step.pairs.every((pair) => matched[pair.id] && matched[pair.id] === pair.id);
  } else if (step.type === 'read-story') {
    correct = response === step.question.answerId;
  } else {
    correct = response === step.answerId;
  }

  const why = step.type === 'read-story' ? step.question.why : step.why;
  return { correct, answerText: answerLabel(step), why: why || '' };
}

/** Steps the learner has to answer, in the order the lesson ships them. */
export function initialQueue(steps) {
  return (steps || []).map((step) => step.id);
}

/**
 * A miss goes to the back of the queue, at most twice per step.
 *
 * Returns the queue unchanged when the step has used its two returns, so the
 * lesson always ends. `attempts` counts misses, not views.
 */
export function requeue(queue, stepId, attempts, maxReturns = 2) {
  if (!stepId) return { queue, requeued: false };
  if (attempts > maxReturns) return { queue, requeued: false };
  return { queue: [...queue.filter((id) => id !== stepId), stepId], requeued: true };
}

/** How much of the lesson is done, counting each step once. */
export function lessonProgress(stepIds, resolvedIds) {
  const total = stepIds.length || 1;
  const done = new Set(resolvedIds).size;
  return Math.min(1, Math.max(0, done / total));
}
