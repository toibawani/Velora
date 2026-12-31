import { PHYSICS_CURRICULUM } from './physicsCurriculum';
import { PHILOSOPHY_CURRICULUM } from './philosophyCurriculum';
import { HISTORY_CURRICULUM } from './historyCurriculum';
import { CHEMISTRY_CURRICULUM } from './chemistryCurriculum';
import { BIOLOGY_CURRICULUM } from './biologyCurriculum';
import { LITERATURE_CURRICULUM } from './literatureCurriculum';
import { POLITICAL_SCIENCE_CURRICULUM } from './politicalScienceCurriculum';
import { GEOGRAPHY_CURRICULUM } from './geographyCurriculum';
import { MATHEMATICS_CURRICULUM } from './mathematicsCurriculum';
import { PSYCHOLOGY_CURRICULUM } from './psychologyCurriculum';
import { ECONOMICS_CURRICULUM } from './economicsCurriculum';
import { MEDICINE_CURRICULUM } from './medicineCurriculum';
import { LAW_CURRICULUM } from './lawCurriculum';
import { RELIGION_CURRICULUM } from './religionCurriculum';
import { SOCIOLOGY_CURRICULUM } from './sociologyCurriculum';
import { DEEP_DIVES_CURRICULUM } from './deepDivesCurriculum';
import { HIDDEN_TOPICS } from './hiddenTopics';

const SUBJECTS = { physics: PHYSICS_CURRICULUM, philosophy: PHILOSOPHY_CURRICULUM, history: HISTORY_CURRICULUM, chemistry: CHEMISTRY_CURRICULUM, biology: BIOLOGY_CURRICULUM, literature: LITERATURE_CURRICULUM, 'political-science': POLITICAL_SCIENCE_CURRICULUM, geography: GEOGRAPHY_CURRICULUM, mathematics: MATHEMATICS_CURRICULUM, psychology: PSYCHOLOGY_CURRICULUM, economics: ECONOMICS_CURRICULUM, medicine: MEDICINE_CURRICULUM, law: LAW_CURRICULUM, religion: RELIGION_CURRICULUM, sociology: SOCIOLOGY_CURRICULUM, 'deep-dives': DEEP_DIVES_CURRICULUM };

// Topics listed in hiddenTopics.js carry machine-generated filler instead of a
// lesson. They stay in the source files so a hand rewrite can reclaim the
// slot, but they are filtered here so no screen, resolver or gate can reach
// them. Modules left with no visible topics are dropped rather than rendered
// as an empty shelf.
const visibleCurriculum = (subject, curriculum) => ({
  ...curriculum,
  modules: (curriculum.modules || [])
    .map((module) => ({
      ...module,
      topics: (module.topics || []).filter((topic) => !HIDDEN_TOPICS.has(`${subject}/${topic.id}`)),
    }))
    .filter((module) => module.topics.length > 0),
});

export const CURRICULUM = Object.fromEntries(
  Object.entries(SUBJECTS).map(([subject, curriculum]) => [subject, visibleCurriculum(subject, curriculum)])
);
export const getTopic = (subjectId, topicId) => (CURRICULUM[subjectId]?.modules || []).flatMap((module) => module.topics.map((topic) => ({ ...topic, moduleTitle: module.title }))).find((topic) => topic.id === topicId);
