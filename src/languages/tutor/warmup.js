import { distractorsFor } from '../steps/lexicon';

/**
 * A warm-up from the words that are due.
 *
 * Same exercise components as a lesson, built on the spot: nothing is stored
 * but the answer, which the player feeds back into the word's box.
 */

function pickOptions(answer, others, seed, lang) {
  const all = [answer, ...others].slice(0, 4);
  // A small deterministic reorder keeps the answer out of first place without
  // a random call on every render.
  const offset = seed % all.length;
  const ordered = [...all.slice(offset), ...all.slice(0, offset)];
  const options = ordered.map((entry, index) => ({
    id: `o${index + 1}`,
    target: lang === 'fa' ? entry.target : entry.english,
    translit: lang === 'fa' ? entry.translit || '' : '',
    english: lang === 'fa' ? entry.english || '' : '',
  }));
  const wanted = lang === 'fa' ? answer.target : answer.english;
  return { options, answerId: (options.find((option) => option.target === wanted) || options[0]).id };
}

export function buildWarmupSteps(dueEntries, lexicon, max = 10) {
  const steps = [];
  dueEntries.slice(0, max).forEach((entry, index) => {
    const word = (lexicon || []).find((item) => item.id === entry.id);
    if (!word) return;
    const others = distractorsFor(lexicon, word, 3);
    if (others.length < 3) return;
    if (index % 2 === 0) {
      const { options, answerId } = pickOptions(word, others, index + word.target.length, 'en');
      steps.push({
        type: 'read-pick',
        id: `warmup-${index + 1}`,
        wordId: word.id,
        prompt: 'What does this mean?',
        direction: 'fa-en',
        target: word.target,
        translit: word.translit || '',
        options,
        answerId,
        why: `${word.translit || word.target} is ${word.english}.`,
      });
    } else {
      const { options, answerId } = pickOptions(word, others, index + word.target.length, 'fa');
      steps.push({
        type: 'listen-pick',
        id: `warmup-${index + 1}`,
        wordId: word.id,
        prompt: 'What did you hear?',
        audioText: word.target,
        audioTranslit: word.translit || '',
        options,
        answerId,
        why: `${word.target} — ${word.english}.`,
      });
    }
  });
  return steps;
}
