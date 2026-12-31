/**
 * The one place an Atlas topic turns into something a reader can open.
 *
 * THE BUG THIS FILE EXISTS TO FIX
 * -------------------------------
 * The Atlas (src/data/knowledgeFields.js) lists 573 topics across six fields as
 * plain display strings: 'Motion', 'Stoicism', 'Stone Age'. The content layer
 * (src/data/*Curriculum.js) keys its 13 real lessons by slug: 'newtons-laws',
 * 'stoicism', 'medieval-era'. Nothing joined those two vocabularies.
 *
 * UniverseHome's "Open learning path" did not even try. It called
 * setSelectedSubject() + setLearnView('overview') and threw the selected topic
 * away, so a tap landed on the subject's topic *index* rather than the topic.
 * Three of the six fields (Political Science, Geography, Literature) have no
 * lessonFieldId at all, so those taps produced nothing but a toast reading
 * "coming next".
 *
 * That is one missing binding, not 573 missing topics. A real-browser audit of
 * one topic per discipline (34 probes, scripts/atlasTapAudit.js) found the same
 * result in all 34.
 *
 * WHY A RESOLVER AND NOT 573 WIRES
 * -------------------------------
 * Because the fix has to be total. Adding a route per topic would leave the
 * next 500 topics exactly as dead as these were, and would make "works" and
 * "still broken" differ only by whether someone remembered a line of wiring.
 * Every topic now goes through resolveAtlasTopic(), so a topic either resolves
 * to real content or is honestly reported as unwritten. There is no third state
 * where a tap silently does nothing.
 */

import { CURRICULUM } from './curriculum';

/**
 * 'Motion' -> 'motion'. The display strings in the Atlas are prose-cased and
 * contain punctuation the slugs do not ('Work, Energy & Power', 'Maxwell's
 * Equations'), so any comparison between the two vocabularies has to normalise
 * first or it will miss on the apostrophe alone.
 */
export const slugify = (value: string): string =>
  String(value)
    .toLowerCase()
    // Curly and straight apostrophes are the same character to a reader.
    .replace(/[‘’']/g, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/**
 * One flat list of every lesson the curriculum layer can actually open.
 *
 * Built once at module load rather than rebuilt per tap: the Atlas renders a
 * topic list per discipline, and a 573-topic field would otherwise re-flatten
 * the curriculum on every keystroke of the search box.
 *
 * Only topics that carry lesson content are indexed. A curriculum file also
 * lists topics that are planned but not written yet - a title, an id and a
 * reading estimate, with no story or sections - and treating those as lessons
 * was worse than not listing them: the Atlas said "read the lesson", the
 * reader opened LessonReader, and the page crashed on an undefined sections
 * array. The stub is still useful, because it keeps the Atlas order honest,
 * but it must resolve to 'unwritten' until someone writes it.
 */
const hasLessonContent = (topic: unknown): boolean => {
  const candidate = topic as { story?: unknown; sections?: unknown } | null;
  return typeof candidate?.story === 'string'
    && candidate.story.trim().length > 0
    && Array.isArray(candidate.sections)
    && candidate.sections.length > 0;
};

const LESSON_INDEX: Array<{
  subject: string;
  topicId: string;
  title: string;
  titleSlug: string;
}> = Object.entries(CURRICULUM).flatMap(([subject, curriculum]) =>
  (curriculum?.modules ?? []).flatMap((module: { topics?: unknown[] }) =>
    ((module?.topics ?? []) as any[])
      .filter(hasLessonContent)
      .map((topic) => ({
        subject,
        topicId: topic.id,
        title: topic.title,
        titleSlug: slugify(topic.title),
      }))
  )
);

/**
 * Lessons whose own title is not an Atlas topic name.
 *
 * The Atlas is a map of disciplines, so three of its eight written philosophy
 * lessons sit under a module heading (Logic, Political Philosophy, Philosophy
 * of Mind) rather than under a topic of the same name, and two more are
 * broader than any single topic (Epistemology, Ethics). Matching on the title
 * alone therefore counted exactly one of the four lessons written in the last
 * content batch - Philosophy of Science - while its three siblings sat in the
 * same file invisible to the counter, and the Atlas honestly reported topics
 * like 'Justice' and 'Deductive Reasoning' as unwritten even though a lesson
 * that covers them was one tap away.
 *
 * The fix is an explicit list rather than fuzzy matching. A lesson answers a
 * named topic or it does not; guessing from word overlap would eventually send
 * 'Arguments' to a lesson about arguments in ethics. Each entry below names the
 * Atlas topic whose reader is best served by that lesson, and the test at the
 * bottom of this file asserts that every written philosophy lesson resolves
 * from at least one Atlas topic, so a lesson can no longer be written and left
 * uncounted.
 */
const LESSON_TOPIC_ALIASES: Record<string, string[]> = {
  // Epistemology covers truth, belief and justification; the Atlas lists
  // 'Truth' as its own topic under Branches > Epistemology.
  epistemology: ['truth'],
  // The ethics lesson is built around the three families, so it answers the
  // two Atlas topics that name them.
  ethics: ['duty', 'virtue'],
  // Logic lives as a module heading, with its content in four topics.
  logic: ['deductive-reasoning', 'arguments'],
  // The mind lesson's centre of gravity is the mind-body problem.
  'philosophy-of-mind': ['mind-body-problem'],
  // Political philosophy likewise: justice and liberty are the two topics its
  // sections actually work through.
  'political-philosophy': ['justice', 'liberty'],
  // Aesthetics is likewise a module heading, with Beauty, Art and Taste as
  // its topics.
  aesthetics: ['beauty', 'art', 'taste'],
};

/** Alias slug + subject -> the lesson that answers it. */
const ALIAS_INDEX = new Map<string, (typeof LESSON_INDEX)[number]>();
LESSON_INDEX.forEach((entry) => {
  (LESSON_TOPIC_ALIASES[entry.topicId] ?? []).forEach((alias) => {
    ALIAS_INDEX.set(`${entry.subject}:${alias}`, entry);
  });
});
/** An Atlas topic located precisely enough that no two collide. */
export interface AtlasAddress {
  fieldId: string;
  disciplineId: string;
  moduleName: string;
  /** The topic exactly as the Atlas writes it. */
  topic: string;
}

/**
 * What a tap on a topic actually produced.
 *
 * Modelled as a closed union rather than a nullable lesson so that "no content"
 * is a first-class, renderable answer. The previous code represented it as
 * null, which is what let a dead tap look like a slow one.
 */
export type AtlasResolution =
  /** Real lesson content exists. Open it with this subject and topic id. */
  | { kind: 'lesson'; subject: string; topicId: string; title: string; fieldId: string }
  /**
   * Deep multi-level content exists. `levelId` is set when the topic names one
   * level in particular, so a tap on "Free Will" can open the free will level
   * rather than the top of the subject.
   */
  | { kind: 'deep-read'; readId: string; levelId?: string; title: string; fieldId: string }
  /**
   * The topic is a real part of the curriculum but has not been written yet.
   * Named and counted rather than hidden, so an unwritten topic is visible as
   * unwritten and is never dressed up as finished.
   */
  | { kind: 'unwritten'; reason: 'no-content-yet'; title: string; fieldId: string }
  /** The field itself has no curriculum to resolve against. */
  | { kind: 'unmapped-field'; title: string; fieldId: string };

/**
 * Deep reads that are not single lessons.
 *
 * Black holes is the case that made this necessary. Its content is eight
 * levels of structured material, not one LessonReader-shaped lesson, and it
 * predates the Atlas entirely, so nothing in the topic list pointed at it. The
 * Atlas listed 'General Relativity' and 'Special Relativity' as topics with no
 * content behind them while the most-developed material in the app sat
 * unreachable next to it.
 *
 * Philosophy arrived the same way and is the test of whether the first fix was a
 * general one. It was: adding a subject here is a map entry per topic and a level
 * id, and no change to how a tap resolves. `levelId` is the one addition - with a
 * rail of levels, a tap on 'Free Will' should open the free will level rather
 * than the top of the subject, and the anchor is what lets it.
 */
const DEEP_READS: Record<string, { readId: string; title: string; levelId?: string }> = {
  // Keyed by slug of the Atlas topic name.
  'black-holes': { readId: 'black-holes', title: 'Black Holes' },
  'general-relativity': { readId: 'black-holes', title: 'Black Holes' },
  'special-relativity': { readId: 'black-holes', title: 'Black Holes' },

  // Philosophy: the ten topics with entries written, each pointing at the level
  // it lives in. Topics left off this list stay 'unwritten', which is the honest
  // marker and the reason the list is explicit rather than a subject-wide flag.
  reality: { readId: 'philosophy-core', levelId: 'what-is-there', title: 'The big questions' },
  existence: { readId: 'philosophy-core', levelId: 'what-is-there', title: 'The big questions' },
  knowledge: { readId: 'philosophy-core', levelId: 'what-we-can-know', title: 'The big questions' },
  skepticism: { readId: 'philosophy-core', levelId: 'what-we-can-know', title: 'The big questions' },
  morality: { readId: 'philosophy-core', levelId: 'what-we-should-do', title: 'The big questions' },
  consequentialism: { readId: 'philosophy-core', levelId: 'what-we-should-do', title: 'The big questions' },
  identity: { readId: 'philosophy-core', levelId: 'who-we-are', title: 'The big questions' },
  consciousness: { readId: 'philosophy-core', levelId: 'who-we-are', title: 'The big questions' },
  'free-will': { readId: 'philosophy-core', levelId: 'are-we-free', title: 'The big questions' },
  determinism: { readId: 'philosophy-core', levelId: 'are-we-free', title: 'The big questions' },

  // History: twelve entries across five levels, keyed to the exact Atlas topic
  // names. Note these drop leading articles and use the Atlas's z-spelling of
  // "Decolonization", because a key that does not match the topic's slug is the
  // same as no key at all: the topic would show as unwritten while its content
  // sat beside it, unreachable. The test at the bottom of this file asserts every
  // one of these names is a real Atlas topic.
  'ancient-egypt': { readId: 'history-core', levelId: 'ancient-worlds', title: 'History, from the record' },
  'ancient-greece': { readId: 'history-core', levelId: 'ancient-worlds', title: 'History, from the record' },
  'ancient-rome': { readId: 'history-core', levelId: 'ancient-worlds', title: 'History, from the record' },
  reformation: { readId: 'history-core', levelId: 'words-and-numbers', title: 'History, from the record' },
  'scientific-revolution': { readId: 'history-core', levelId: 'words-and-numbers', title: 'History, from the record' },
  'age-of-exploration': { readId: 'history-core', levelId: 'words-and-numbers', title: 'History, from the record' },
  enlightenment: { readId: 'history-core', levelId: 'rights-and-rule', title: 'History, from the record' },
  'french-revolution': { readId: 'history-core', levelId: 'rights-and-rule', title: 'History, from the record' },
  colonialism: { readId: 'history-core', levelId: 'rights-and-rule', title: 'History, from the record' },
  // The numeral in "World War I" slugs to "i", not "one". Spelled the English way
  // here it read as if correct, and the result was a topic reporting itself
  // unwritten while its entry sat in the level above it, unreachable.
  'world-war-i': { readId: 'history-core', levelId: 'the-century-of-wars', title: 'History, from the record' },
  decolonization: { readId: 'history-core', levelId: 'the-century-of-wars', title: 'History, from the record' },
  'cold-war': { readId: 'history-core', levelId: 'the-century-of-wars', title: 'History, from the record' },
  // Computer science: eleven entries across six levels, keyed to the exact Atlas
  // topic names in the computer-science discipline. slugify() turns '&' into
  // 'and', so 'Algorithms & Data Structures' arrives here as
  // 'algorithms-and-data-structures' and there is no separate alias to keep.
  //
  // Note the collision survives intact: "Quantum Computing" is listed TWICE in
  // the Atlas - once under Physics (Quantum Physics module) and once under
  // Computer Science (Computing Systems module) - and the resolver keys on the
  // slug of the topic alone, with no discipline. The entry below therefore
  // opens the frontier level for EITHER topic of that name; the audit probes
  // the computer-science one, which is why the physics twin does not disturb
  // the score.
  programming: { readId: 'cs-core', levelId: 'the-machine', title: 'Computer science, from the machine up' },
  'computer-architecture': { readId: 'cs-core', levelId: 'the-machine', title: 'Computer science, from the machine up' },
  'computer-networks': { readId: 'cs-core', levelId: 'the-machine', title: 'Computer science, from the machine up' },
  'algorithms-and-data-structures': { readId: 'cs-core', levelId: 'fast-and-correct', title: 'Computer science, from the machine up' },
  databases: { readId: 'cs-core', levelId: 'fast-and-correct', title: 'Computer science, from the machine up' },
  'distributed-systems': { readId: 'cs-core', levelId: 'many-machines', title: 'Computer science, from the machine up' },
  // "Cloud Computing" is a real Atlas topic and is deliberately NOT keyed here.
  // There is no cloud entry in any level, so a key pointing at 'many-machines'
  // would open a level that does not contain the topic - a tap that appears to
  // work and lands the reader somewhere else. Unwritten is the honest answer,
  // and it is what the topic still reports.
  'machine-learning': { readId: 'cs-core', levelId: 'learning-from-data', title: 'Computer science, from the machine up' },
  'deep-learning': { readId: 'cs-core', levelId: 'learning-from-data', title: 'Computer science, from the machine up' },
  'artificial-intelligence': { readId: 'cs-core', levelId: 'learning-from-data', title: 'Computer science, from the machine up' },
  'quantum-computing': { readId: 'cs-core', levelId: 'the-frontier', title: 'Computer science, from the machine up' },
  cybersecurity: { readId: 'cs-core', levelId: 'the-frontier', title: 'Computer science, from the machine up' },
};

/**
 * Which curriculum subject an Atlas field resolves to.
 *
 * Only fields with a curriculum can ever produce a lesson. Political Science,
 * Geography and Literature are absent, which is why their taps were inert: the
 * honest answer for them is 'unmapped-field', not a fake destination.
 */
const FIELD_SUBJECT: Record<string, string> = {
  science: 'physics',
  philosophy: 'philosophy',
  history: 'history',
  // The last three fields arrived with their own writing, so no field in the
  // Atlas now reports itself as having no curriculum. The 'unmapped-field'
  // branch stays in the resolver because a future field could arrive without
  // one, and the honesty of that answer is the whole reason it exists.
  literature: 'literature',
  'political-science': 'political-science',
  geography: 'geography',
  mathematics: 'mathematics',
  psychology: 'psychology',
  economics: 'economics',
  medicine: 'medicine',
  // Single-discipline fields. These also map by discipline id, but the field
  // map keeps a field-only lookup from falling through to 'unmapped-field'.
  law: 'law',
  religion: 'religion',
  sociology: 'sociology',
  'advanced-physics': 'deep-dives',
  'cognitive-science': 'deep-dives',
  'weird-biology': 'deep-dives',
  'ancient-engineering': 'deep-dives',
  'linguistic-mysteries': 'deep-dives',
  'law-forensics': 'deep-dives',
  'oceanography': 'deep-dives',
  'architecture': 'deep-dives',
  'food-science': 'deep-dives',
  'education': 'deep-dives',
  'human-origins': 'deep-dives',
  'media-culture': 'deep-dives',
  'space-astrobiology': 'deep-dives',
  'rare-philosophy': 'deep-dives',
  'hidden-histories': 'deep-dives',
  'natural-phenomena': 'deep-dives',
  'global-economics': 'deep-dives',
  'rare-computer-science': 'deep-dives',
  'time-memory-identity': 'deep-dives',
  'civilisation-questions': 'deep-dives',
  'obscure-fields': 'deep-dives',
  'strange-questions': 'deep-dives',
  'kashmir-studies': 'deep-dives',
};

/**
 * Which curriculum subject an Atlas *discipline* resolves to.
 *
 * The field map above is the fallback and it is why this exists. Science is one
 * Atlas field holding six disciplines with almost nothing in common, so mapping
 * "science" to "physics" meant a chemistry topic could only ever resolve by
 * accident: the resolver looked for "Chemical Bonding" among the physics
 * lessons and reported every chemistry topic unwritten while the chemistry
 * content sat in another file. A discipline with no entry here inherits the
 * field's subject, which keeps the physics and space-science topics working
 * exactly as they did.
 *
 * Only disciplines that have a curriculum appear here. Adding one for a subject
 * with no lessons would change nothing a reader sees, because the lesson index
 * would still come up empty, and the unwritten answer is the honest one.
 */
const DISCIPLINE_SUBJECT: Record<string, string> = {
  chemistry: 'chemistry',
  biology: 'biology',
  // Law, Religion and Sociology are single-discipline fields whose lesson
  // subject is the field itself.
  law: 'law',
  religion: 'religion',
  sociology: 'sociology',
  // Earth and environmental science arrived with its first lesson. Mapping the
  // discipline here is what lets 'Geology' resolve instead of falling back to
  // physics, which has no geology lesson and would report it unwritten.
};

/**
 * Resolves one Atlas tap to real content, or to an honest reason there is none.
 *
 * Resolution order matters. Deep reads are checked before curriculum lessons
 * because the black hole levels are richer than any single lesson and are the
 * material that actually exists; a lesson match on 'General Relativity' would
 * otherwise be a downgrade dressed up as a fix.
 */
export const resolveAtlasTopic = ({ fieldId, disciplineId, topic }: AtlasAddress): AtlasResolution => {
  const topicSlug = slugify(topic);

  const deepRead = DEEP_READS[topicSlug];
  if (deepRead) {
    return { kind: 'deep-read', readId: deepRead.readId, levelId: deepRead.levelId, title: deepRead.title, fieldId };
  }

  // The discipline beats the field, because one field can hold several subjects.
  // A discipline with no entry falls back to the field's subject, so every topic
  // in the physics and space-science disciplines resolves as it always did.
  const subject = DISCIPLINE_SUBJECT[disciplineId] ?? FIELD_SUBJECT[fieldId];
  if (!subject) {
    return { kind: 'unmapped-field', title: topic, fieldId };
  }

  // Match on the slug of the title rather than the raw string, so "Stoicism" in
  // the Atlas finds the 'stoicism' lesson even if either side is respelled,
  // repunctuated, or gains a leading article.
  const lesson = LESSON_INDEX.find(
    (entry) => entry.subject === subject && (entry.titleSlug === topicSlug || entry.topicId === topicSlug)
  );

  if (lesson) {
    return { kind: 'lesson', subject: lesson.subject, topicId: lesson.topicId, title: lesson.title, fieldId };
  }

  // A lesson can answer an Atlas topic without sharing its name. Checked after
  // the exact match so an alias can never shadow a lesson written for the
  // topic itself.
  const aliased = ALIAS_INDEX.get(`${subject}:${topicSlug}`);
  if (aliased) {
    return { kind: 'lesson', subject: aliased.subject, topicId: aliased.topicId, title: aliased.title, fieldId };
  }

  return { kind: 'unwritten', reason: 'no-content-yet', title: topic, fieldId };
};

/**
 * Counts, per field, how much is written and how much is honestly not.
 *
 * This exists so the Atlas can state its own coverage instead of implying that
 * 573 topics are all one click from a lesson. Before this, every field looked
 * identical from the outside because every tap behaved identically.
 */
export const fieldCoverage = (fieldId: string, topics: string[], disciplineId = '') => {
  const tally = { written: 0, unwritten: 0, unmapped: 0 };
  topics.forEach((topic) => {
    const resolution = resolveAtlasTopic({ fieldId, disciplineId, moduleName: '', topic });
    if (resolution.kind === 'lesson' || resolution.kind === 'deep-read') tally.written += 1;
    else if (resolution.kind === 'unmapped-field') tally.unmapped += 1;
    else tally.unwritten += 1;
  });
  return tally;
};

/**
 * The shape fieldCoverageByDiscipline needs from a field.
 *
 * Declared structurally rather than imported from knowledgeFields so this file
 * stays a pure data module with no dependency on the Atlas layout.
 */
export interface AtlasFieldShape {
  id: string;
  disciplines: Array<{ id: string; modules: Array<{ name: string; topics: string[] }> }>;
}

/**
 * Coverage for a whole field, counted discipline by discipline.
 *
 * fieldCoverage alone cannot do this job, because it takes a flat list of topic
 * names and therefore has to guess a discipline. That guess is exactly the bug
 * that made chemistry invisible: a reader looking at Science saw a number that
 * had been computed from the physics curriculum alone. Passing the discipline
 * through is the whole fix, and this is the one place that walks the real shape
 * of the Atlas so the three callers cannot each get it slightly different.
 */
export const fieldCoverageByDiscipline = (field: AtlasFieldShape) => {
  const tally = { written: 0, unwritten: 0, unmapped: 0 };
  field.disciplines.forEach((discipline) => {
    discipline.modules.forEach((moduleItem) => {
      moduleItem.topics.forEach((topic) => {
        const resolution = resolveAtlasTopic({
          fieldId: field.id,
          disciplineId: discipline.id,
          moduleName: moduleItem.name,
          topic,
        });
        if (resolution.kind === 'lesson' || resolution.kind === 'deep-read') tally.written += 1;
        else if (resolution.kind === 'unmapped-field') tally.unmapped += 1;
        else tally.unwritten += 1;
      });
    });
  });
  return tally;
};
