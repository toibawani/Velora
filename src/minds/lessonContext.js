import { plainExplainText } from '../utils/explainBack';
import { getExplanationFor } from '../utils/shelf';

/**
 * The lesson a reader brings to a Mind, so the Mind can argue about it.
 *
 * The context is built from the lesson the reader actually read, not from a
 * second summary: the opening story and the section bodies, cleaned of tap
 * markup. If the reader has already explained the lesson on their shelf, that
 * answer travels too, so the Mind can push back on the reader's own words.
 *
 * The lesson id is passed in the URL (`?lesson=<subject>:<topicId>`), so a
 * reload keeps the context and nothing extra needs storing.
 */

const MAX_TITLE = 200;
const MAX_IDEA = 3600;
const MAX_UNCERTAINTY = 1200;
const MAX_ANSWER = 2000;

export const lessonParamFor = (subject, topicId) =>
  subject && topicId ? `${subject}:${topicId}` : '';

export const splitLessonParam = (value) => {
  const raw = String(value || '');
  const at = raw.indexOf(':');
  if (at <= 0 || at === raw.length - 1) return null;
  return { subject: raw.slice(0, at), topicId: raw.slice(at + 1) };
};

/** A same-site path only; anything else becomes an empty string. */
export const safeLessonRoute = (value) => {
  const raw = String(value || '');
  return raw.startsWith('/') && !raw.startsWith('//') ? raw : '';
};

export async function loadLessonContext(subject, topicId) {
  if (!subject || !topicId) return null;
  const { getTopic } = await import('../data/curriculum');
  const topic = getTopic(subject, topicId);
  if (!topic) return null;

  const sections = (topic.sections || []).map((section) => plainExplainText(section.body));
  const idea = [plainExplainText(topic.story), ...sections]
    .filter(Boolean)
    .join(' ')
    .slice(0, MAX_IDEA);
  const saved = getExplanationFor(subject, topicId);

  return {
    title: plainExplainText(topic.title).slice(0, MAX_TITLE),
    idea,
    uncertainty: plainExplainText(topic.uncertainty || '').slice(0, MAX_UNCERTAINTY),
    answer: saved ? String(saved.answer).slice(0, MAX_ANSWER) : '',
  };
}
