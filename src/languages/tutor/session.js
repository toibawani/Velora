import { requeue } from '../steps/engine';

/**
 * The lesson queue, as pure state.
 *
 * A lesson is a list of step ids. A miss moves the id to the back of that list,
 * twice at most, and "I don't know" does the same without counting an attempt.
 * Everything here is a function of the previous state, so the retry rule can be
 * tested without a browser.
 */

export function startSession(steps, startAt = 0) {
  const queue = (steps || []).map((step) => step.id);
  const index = Math.max(0, Math.min(startAt, Math.max(0, queue.length - 1)));
  return {
    queue,
    index,
    resolved: [],
    attempts: {},
    result: null,
  };
}

export function currentId(session) {
  return session.queue[session.index] || null;
}

export function recordCheck(session, result) {
  const id = currentId(session);
  if (!id || !result) return session;
  const attempts = result.correct
    ? session.attempts
    : { ...session.attempts, [id]: (session.attempts[id] || 0) + 1 };
  const resolved = result.correct && !session.resolved.includes(id) ? [...session.resolved, id] : session.resolved;
  return { ...session, result, attempts, resolved };
}

export function reveal(session, step) {
  const id = currentId(session);
  if (!id) return session;
  return {
    ...session,
    result: {
      correct: false,
      revealed: true,
      answerText: step?.target || '',
      why: step?.why || '',
    },
  };
}

/** Move on, sending a miss (or a reveal) to the back of the queue. */
export function proceed(session, { maxReturns = 2 } = {}) {
  if (!session.result) return session;
  const id = currentId(session);
  let queue = session.queue;
  if (!session.result.correct) {
    if (session.result.revealed) {
      queue = requeue(queue, id, 0, maxReturns).queue;
    } else {
      queue = requeue(queue, id, session.attempts[id] || 0, maxReturns).queue;
    }
  }
  return { ...session, queue, index: Math.min(session.index + 1, queue.length), result: null };
}

export function isFinished(session) {
  return session.index >= session.queue.length;
}

export function sessionProgress(session) {
  const total = new Set(session.queue).size || 1;
  return Math.min(1, session.resolved.length / total);
}
