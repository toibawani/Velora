/**
 * A warm-up from the words that are due.
 *
 * Spoken recall: prompt (English), say the word aloud, reveal, self-rate.
 */

export function buildWarmupSteps(dueEntries, lexicon, max = 10) {
  const steps = [];
  dueEntries.slice(0, max).forEach((entry, index) => {
    const word = (lexicon || []).find((item) => item.id === entry.id);
    if (!word) return;
    steps.push({
      type: 'say',
      id: `warmup-${index + 1}`,
      wordId: word.id,
      target: word.target,
      translit: word.translit || '',
      english: word.english,
      prompt: `Say this in Persian: ${word.english}`,
    });
  });
  return steps;
}
