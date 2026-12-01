import { KNOWLEDGE_FIELDS } from './knowledgeFields';
import { resolveAtlasTopic } from './atlasResolution';
import { MINDS } from './minds';
import { CURIOUS_TERMS } from './dictionary';

/**
 * The six domain pages.
 *
 * A field in the atlas is a drawer of disciplines; a domain page is the page a
 * reader lands on when they have chosen a subject rather than a field. It has to
 * answer four questions in order: what is this subject, where do I start, what is
 * still argued about here, and what else does the library hold on it.
 *
 * Nothing on the page is prose that a source ought to carry. The topics are the
 * atlas's own topics resolved by the atlas's own resolver, the arguments are
 * positions from Mind profiles with their citations attached, and the terms come
 * from the dictionary. What this file adds is selection: which disciplines belong
 * to a domain, and which three positions are the live arguments on it.
 *
 * The two sentences per domain are editorial description of a field, not factual
 * claims about a particular result.
 */
export const DOMAINS = [
  {
    id: 'physics',
    label: 'Physics',
    fieldId: 'science',
    disciplineIds: ['physics'],
    dictionarySubjects: ['physics'],
    mindFields: ['Physics'],
    sentences: [
      'Physics asks what the world does when nobody is arranging it: how motion, matter, fields and light behave, and which quantities survive a change of viewpoint.',
      'Its claims are settled by measurement, so its live disagreements are usually about what a result means rather than about whether it happened.',
    ],
    arguments: [
      { mindId: 'einstein', positionId: 'quantum-incomplete' },
      { mindId: 'bohr', positionId: 'complementarity' },
      { mindId: 'feynman', positionId: 'cargo-cult' },
    ],
    simulations: true,
  },
  {
    id: 'philosophy',
    label: 'Philosophy',
    fieldId: 'philosophy',
    disciplineIds: ['philosophy-branches', 'philosophical-traditions', 'major-philosophers'],
    dictionarySubjects: ['philosophy'],
    mindFields: ['Philosophy'],
    sentences: [
      'Philosophy examines the questions that survive a change of method: what exists, what we can know, how we should act, and what our concepts quietly assume.',
      'It advances by argument rather than measurement, so its disagreements are the work itself rather than an obstacle to it.',
    ],
    arguments: [
      { mindId: 'nietzsche', positionId: 'genealogy-of-morals' },
      { mindId: 'nietzsche', positionId: 'no-facts-only-interpretations' },
      { mindId: 'nietzsche', positionId: 'truth-as-metaphor' },
    ],
    simulations: false,
  },
  {
    id: 'history',
    label: 'History',
    fieldId: 'history',
    disciplineIds: [
      'prehistory',
      'ancient-history',
      'medieval-history',
      'early-modern-history',
      'modern-history',
      'indian-history',
      'regional-history',
      'history-themes',
    ],
    dictionarySubjects: ['history'],
    mindFields: ['History'],
    sentences: [
      'History reconstructs what happened and asks why it happened that way, out of records made for other purposes by people who did not expect to be read.',
      'Its arguments are about evidence and causation: which source can carry a claim, and how much of an outcome was structure rather than accident.',
    ],
    arguments: [
      { mindId: 'ibn-khaldun', positionId: 'asabiyya' },
      { mindId: 'ibn-khaldun', positionId: 'history-as-science' },
      { mindId: 'ibn-khaldun', positionId: 'cyclical-dynasties' },
    ],
    simulations: false,
  },
  {
    id: 'biology',
    label: 'Biology',
    fieldId: 'science',
    disciplineIds: ['biology'],
    dictionarySubjects: ['biology'],
    mindFields: ['Biology'],
    sentences: [
      'Biology studies living systems at every scale, from molecules to ecosystems, under a constraint physics does not have: what exists now is what survived.',
      'Its live arguments are usually about how much of a trait is inheritance, how much is response, and what counts as an explanation of either.',
    ],
    arguments: [
      { mindId: 'mcclintock', positionId: 'controlling-elements' },
      { mindId: 'mcclintock', positionId: 'genome-responds-to-challenge' },
      { mindId: 'mcclintock', positionId: 'being-ignored' },
    ],
    simulations: false,
  },
  {
    id: 'chemistry',
    label: 'Chemistry',
    fieldId: 'science',
    disciplineIds: ['chemistry'],
    dictionarySubjects: ['chemistry'],
    // Curie is filed under Science because she held chairs in both physics and
    // chemistry. Three of her documented positions are about the chemistry she
    // actually did, which is why this page borrows them rather than inventing
    // arguments no profile carries a source for.
    mindFields: ['Science'],
    sentences: [
      'Chemistry asks what a substance is made of and how it rearranges: bonding, energy, rates, and the conditions that decide which product wins.',
      'It works where physics becomes specific, so its disputes are usually about mechanism rather than about whether the reaction happens.',
    ],
    arguments: [
      { mindId: 'curie', positionId: 'radioactivity-is-atomic' },
      { mindId: 'curie', positionId: 'isolate-then-theorise' },
      { mindId: 'curie', positionId: 'no-patents' },
    ],
    simulations: false,
  },
  {
    id: 'computer-science',
    label: 'Computer Science',
    fieldId: 'science',
    disciplineIds: ['computer-science'],
    dictionarySubjects: ['mathematics'],
    mindFields: ['Computation'],
    sentences: [
      'Computer science is the study of what can be computed, at what cost, and with what guarantees — it is about limits and proofs, not about keyboards.',
      'Its central results are limits as much as capabilities, and its open arguments concern what a machine can be said to understand.',
    ],
    arguments: [
      { mindId: 'turing', positionId: 'computable-numbers' },
      { mindId: 'turing', positionId: 'machine-limits' },
      { mindId: 'turing', positionId: 'imitation-game' },
    ],
    simulations: false,
  },
];

export const DOMAIN_BY_ID = DOMAINS.reduce((map, domain) => {
  map[domain.id] = domain;
  return map;
}, {});

/** The domain page a discipline belongs to, or null when it has none yet. */
export const domainForDiscipline = (disciplineId) =>
  DOMAINS.find((domain) => domain.disciplineIds.includes(disciplineId)) || null;

const isWritten = (resolution) => resolution.kind === 'lesson' || resolution.kind === 'deep-read';

/**
 * Every topic in the domain, resolved, split into what opens and what does not.
 *
 * The split is the resolver's answer, not a list kept here: a topic that gains a
 * lesson becomes written on this page without anyone editing this file.
 */
export const collectTopics = (domain) => {
  const field = KNOWLEDGE_FIELDS.find((item) => item.id === domain.fieldId);
  if (!field) return { field: null, written: [], unwritten: [] };

  const written = [];
  const unwritten = [];

  field.disciplines
    .filter((discipline) => domain.disciplineIds.includes(discipline.id))
    .forEach((discipline) => {
      discipline.modules.forEach((moduleItem) => {
        moduleItem.topics.forEach((topic) => {
          const resolution = resolveAtlasTopic({
            fieldId: field.id,
            disciplineId: discipline.id,
            moduleName: moduleItem.name,
            topic,
          });
          const entry = {
            topic,
            disciplineId: discipline.id,
            discipline: discipline.name,
            module: moduleItem.name,
            resolution,
          };
          if (isWritten(resolution)) written.push(entry);
          else unwritten.push(entry);
        });
      });
    });

  return { field, written, unwritten };
};

/**
 * Where an unwritten topic sends a reader instead.
 *
 * The nearest written topic in the same discipline; failing that, the first
 * written topic in the domain. Never a dead end, and never a different subject.
 */
export const nearestWritten = (entry, written) => {
  if (!written.length) return null;
  return written.find((item) => item.disciplineId === entry.disciplineId) || written[0];
};

/** The three live arguments, resolved to the positions and citations behind them. */
export const collectArguments = (domain) =>
  domain.arguments
    .map((ref) => {
      const mind = MINDS.find((item) => item.id === ref.mindId);
      const position = mind?.positions.find((item) => item.id === ref.positionId);
      if (!mind || !position) return null;
      return { mind, position };
    })
    .filter(Boolean);

export const collectMinds = (domain) => MINDS.filter((mind) => domain.mindFields.includes(mind.field));

/**
 * Dictionary terms filed under the domain's subjects.
 *
 * Computer science has no subject of its own in the dictionary, so its page asks
 * for mathematics and says so on screen rather than passing them off as
 * computing terms.
 */
export const collectTerms = (domain, limit = 8) =>
  CURIOUS_TERMS.filter((term) => domain.dictionarySubjects.includes(term.subject))
    .slice()
    .sort((a, b) => a.term.localeCompare(b.term))
    .slice(0, limit);

export const domainTermTotal = (domain) =>
  CURIOUS_TERMS.filter((term) => domain.dictionarySubjects.includes(term.subject)).length;
