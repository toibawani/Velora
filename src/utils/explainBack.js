/**
 * Explain-back: one plain question after a lesson, and one model answer.
 *
 * The question asks the reader to recover the main idea and the uncertainty in
 * their own words. The model answer is the lesson's own opening summary plus
 * its "what is not settled" line, so it stays tied to the prose the reader just
 * read rather than to a second summary written from memory.
 *
 * A lesson may override both fields with `explainBack: { question, model }`.
 */

export const MAX_EXPLAIN_ANSWER = 2000;

/** Turn [[shown|term]] and {{term|shown}} markup into the words on screen. */
export const plainExplainText = (value) =>
  String(value || '')
    .replace(/\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g, (whole, first) => first)
    .replace(/\{\{([^}|]+)(?:\|([^}]*))?\}\}/g, (whole, term, shown) => shown || term)
    .trim();

export function explainBackFor(topic) {
  if (
    topic &&
    topic.explainBack &&
    typeof topic.explainBack.question === 'string' &&
    topic.explainBack.question.trim() &&
    typeof topic.explainBack.model === 'string' &&
    topic.explainBack.model.trim()
  ) {
    return {
      question: plainExplainText(topic.explainBack.question),
      model: plainExplainText(topic.explainBack.model),
    };
  }

  const title = plainExplainText(topic && topic.title) || 'this lesson';
  const idea = plainExplainText(topic && topic.story);
  const uncertainty = plainExplainText(topic && topic.uncertainty);

  const question = uncertainty
    ? `In your own words, what is the main idea of “${title}”, and what is still unsettled about it?`
    : `In your own words, what is the main idea of “${title}”, and why does it matter?`;

  const model = uncertainty
    ? `${idea}\n\nWhat is still unsettled: ${uncertainty}`
    : idea;

  return { question, model };
}
