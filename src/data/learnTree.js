/**
 * The Learn library, derived from the two content surfaces that already exist.
 *
 * The hierarchy is read from src/data/knowledgeFields.js, never typed here:
 * field > discipline > module > topic. Whether a topic has something to read is
 * decided by the same resolver the Atlas used, so "written" means a lesson or a
 * deep read really opens, and "not written yet" means it really does not.
 *
 * A subject is a discipline. The data has six fields and thirty-four
 * disciplines, and reading content is filed by subject (physics, chemistry,
 * biology, philosophy, history). Those are the same layer, so the Learn routes
 * use the discipline as the subject and do not invent a level the data lacks.
 */
import { KNOWLEDGE_FIELDS } from './knowledgeFields';
import { resolveAtlasTopic, slugify } from './atlasResolution';
import { LESSONS_AT_BAR } from './atBarLessons';

const isWritten = (resolution) => resolution.kind === 'lesson' || resolution.kind === 'deep-read';

const makeTopic = (field, discipline, moduleName, title) => {
  const resolution = resolveAtlasTopic({
    fieldId: field.id,
    disciplineId: discipline.id,
    moduleName,
    topic: title,
  });
  return {
    title,
    slug: slugify(title),
    moduleName,
    resolution,
    status: isWritten(resolution) ? 'written' : 'unwritten',
  };
};

export const LEARN_FIELDS = KNOWLEDGE_FIELDS.map((field) => {
  const seen = new Map();
  const disciplines = field.disciplines.map((discipline) => {
    const modules = discipline.modules.map((module) => ({
      name: module.name,
      topics: module.topics.map((title) => makeTopic(field, discipline, module.name, title)),
    }));
    const topics = modules.flatMap((module) => module.topics);
    // A title can appear in two modules of one discipline. The first wins for
    // routing, and the duplicate is still counted once, not twice.
    topics.forEach((topic) => {
      const key = `${discipline.id}/${topic.slug}`;
      if (!seen.has(key)) seen.set(key, topic);
    });
    const written = topics.filter((topic) => topic.status === 'written');
    return {
      ...discipline,
      modules,
      topics,
      topicCount: topics.length,
      writtenCount: written.length,
    };
  });

  const topicCount = disciplines.reduce((total, discipline) => total + discipline.topicCount, 0);
  const writtenCount = disciplines.reduce((total, discipline) => total + discipline.writtenCount, 0);
  return { ...field, disciplines, topicCount, writtenCount, topicsByRoute: seen };
});

export const findField = (fieldId) => LEARN_FIELDS.find((field) => field.id === fieldId) || null;

export const findDiscipline = (fieldId, disciplineId) =>
  findField(fieldId)?.disciplines.find((discipline) => discipline.id === disciplineId) || null;

export const findTopic = (fieldId, disciplineId, topicSlug) => {
  const discipline = findDiscipline(fieldId, disciplineId);
  if (!discipline) return null;
  return discipline.topics.find((topic) => topic.slug === topicSlug) || null;
};

/** Written topics in reading order, which is also the previous/next order. */
export const writtenTopics = (discipline) =>
  (discipline?.modules || []).flatMap((module) => module.topics).filter((topic) => topic.status === 'written');

/** Every topic in the library, with the path needed to open it. */
export const ALL_TOPICS = LEARN_FIELDS.flatMap((field) =>
  field.disciplines.flatMap((discipline) =>
    discipline.modules.flatMap((module) =>
      module.topics.map((topic) => ({ field, discipline, module, topic }))
    )
  )
);

/**
 * Where a lesson recorded in resumePath lives in the library.
 *
 * The stored record is { subject, topicId }, from before this hierarchy; the
 * library is addressed by field and discipline. This is the one bridge, and it
 * returns null rather than guessing when the lesson is not in the atlas.
 */
export const routeForLesson = (subject, topicId) => {
  if (!subject || !topicId) return null;
  const hit = ALL_TOPICS.find(
    (item) =>
      item.topic.status === 'written' &&
      item.topic.resolution.kind === 'lesson' &&
      item.topic.resolution.subject === subject &&
      item.topic.resolution.topicId === topicId
  );
  if (!hit) return null;
  return {
    to: `/learn/${hit.field.id}/${hit.discipline.id}/${hit.topic.slug}`,
    title: hit.topic.title,
    context: `${hit.field.label} / ${hit.discipline.name}`,
  };
};

/**
 * The first finished topic with no recorded progress.
 *
 * "Finished" means the lesson clears the shared bar, not merely that it opens.
 * Recommending a stub was the old behaviour, and it sent a new reader to the
 * thinnest page in the library because that page happened to be first.
 */
export const suggestedTopic = (hasProgress) => {
  const hit = ALL_TOPICS.find(
    (item) =>
      item.topic.status === 'written' &&
      LESSONS_AT_BAR.includes(item.topic.slug) &&
      !hasProgress(item.topic)
  );
  if (!hit) return null;
  return {
    to: `/learn/${hit.field.id}/${hit.discipline.id}/${hit.topic.slug}`,
    title: hit.topic.title,
    context: `${hit.field.label} / ${hit.discipline.name}`,
  };
};
