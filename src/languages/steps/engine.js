
export const GRADED_TYPES = new Set([
  'understand',
  'match-pairs',
  'letter-spot',
  'say',
]);

export function isGraded(step) {
  return Boolean(step) && GRADED_TYPES.has(step.type);
}

export function answerLabel(step) {
  if (!step) return '';
  switch (step.type) {
    case 'understand': {
      const option = (step.options || []).find((item) => item.id === step.answerId);
      return option ? option.english || option.target : '';
    }
    case 'letter-spot': {
      const option = (step.options || []).find((item) => item.id === step.answerId);
      return option ? `${option.char} (${option.name})` : '';
    }
    case 'match-pairs':
      return (step.pairs || []).map((pair) => pair.target).join(' · ');
    case 'say':
      return step.target || '';
    default:
      return step.target || '';
  }
}

export function checkStep(step, response) {
  if (!step) return { correct: false, answerText: '', why: '' };
  if (!isGraded(step)) return { correct: true, answerText: answerLabel(step), why: step.why || '' };
  if (step.type === 'say') {
    return { correct: true, answerText: answerLabel(step), why: '' };
  }
  let correct = false;
  if (step.type === 'match-pairs') {
    const matched = (response && response.matched) || {};
    correct =
      step.pairs.length > 0 &&
      step.pairs.every((pair) => matched[pair.id] && matched[pair.id] === pair.id);
  } else {
    correct = response === step.answerId;
  }
  const why = step.why;
  return { correct, answerText: answerLabel(step), why: why || '' };
}

export function initialQueue(steps) {
  return (steps || []).map((step) => step.id);
}

export function requeue(queue, stepId, attempts, maxReturns = 2) {
  if (!stepId) return { queue, requeued: false };
  if (attempts > maxReturns) return { queue, requeued: false };
  return { queue: [...queue.filter((id) => id !== stepId), stepId], requeued: true };
}

export function lessonProgress(stepIds, resolvedIds) {
  const total = stepIds.length || 1;
  const done = new Set(resolvedIds).size;
  return Math.min(1, Math.max(0, done / total));
}
