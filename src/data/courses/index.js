/**
 * Course registry and lesson content lookup.
 *
 * Adding a new course (for example Robotics or Systems Engineering) means
 * adding its syllabus file, registering it in COURSES below, and registering
 * its written lesson map in LESSON_CONTENT.
 */
import { AI_ML_COURSE } from '../aiMLCurriculum';
import { AI_ML_M1_LESSONS } from './ai-ml/m1';

export const COURSES = [
  {
    ...AI_ML_COURSE,
    level: 'Zero to Advanced',
    category: 'Computing & AI',
    status: 'active',
    estimatedHours: 'Module 1 live (~75 min)',
    description:
      'Build real mastery from how silicon executes bits and Python runs scripts, through maths, classical ML, neural networks, transformers, generative models, RL, and MLOps. Every hard word is tappable inline, every concept has worked examples and runnable Python.',
  },
];

export const PLANNED_COURSES = [
  {
    id: 'robotics',
    title: 'Robotics & Embodied Engineering',
    description:
      'Electronics, sensors, actuators, PID control, kinematics, ROS 2, SLAM, and motion planning — built from zero.',
    status: 'Planned after AI/ML',
  },
  {
    id: 'systems-engineering',
    title: 'Computer Systems & Networks',
    description:
      'CPU internals, memory, Linux, TCP/IP, HTTP, databases, concurrency, and distributed systems from first principles.',
    status: 'Planned',
  },
  {
    id: 'modern-security',
    title: 'Applied Cryptography & Security',
    description:
      'How encryption, TLS, hashing, authentication, and real-world software vulnerabilities actually work.',
    status: 'Planned',
  },
];

/**
 * Map of courseId -> moduleId -> lessonId -> full written lesson object.
 * Only completed, reviewed modules live here. Unwritten syllabus lessons return
 * null so the UI honestly shows them as upcoming instead of faking content.
 */
const LESSON_CONTENT = {
  'ai-ml': {
    m1: AI_ML_M1_LESSONS,
  },
};

export const findCourse = (courseId) =>
  COURSES.find((course) => course.id === courseId) || null;

export const findModule = (courseId, moduleId) => {
  const course = findCourse(courseId);
  if (!course) return null;
  return course.modules.find((mod) => mod.id === moduleId) || null;
};

export const findLesson = (courseId, moduleId, lessonId) => {
  const mod = findModule(courseId, moduleId);
  if (!mod) return null;
  const lesson = mod.lessons.find((item) => item.id === lessonId) || null;
  if (!lesson) return null;
  return { course: findCourse(courseId), module: mod, lesson };
};

export const getLessonContent = (courseId, moduleId, lessonId) =>
  LESSON_CONTENT[courseId]?.[moduleId]?.[lessonId] || null;

export const isLessonWritten = (courseId, moduleId, lessonId) =>
  Boolean(getLessonContent(courseId, moduleId, lessonId));

export const getFlatLessons = (course) => {
  if (!course || !Array.isArray(course.modules)) return [];
  return course.modules.flatMap((mod) =>
    (mod.lessons || []).map((lesson) => ({
      courseId: course.id,
      moduleId: mod.id,
      moduleTitle: mod.title,
      lessonId: lesson.id,
      title: lesson.title,
      summary: lesson.summary,
      written: isLessonWritten(course.id, mod.id, lesson.id),
    }))
  );
};

export const getAdjacentLessons = (course, lessonId) => {
  const flat = getFlatLessons(course);
  const index = flat.findIndex((item) => item.lessonId === lessonId);
  if (index === -1) return { previous: null, next: null, index: -1, total: flat.length };
  return {
    previous: index > 0 ? flat[index - 1] : null,
    next: index < flat.length - 1 ? flat[index + 1] : null,
    index,
    total: flat.length,
  };
};

export const countLessonWords = (lesson) => {
  if (!lesson) return 0;
  const chunks = [lesson.overview || ''];
  (lesson.sections || []).forEach((s) => {
    chunks.push(s.heading || '', ...(s.paragraphs || []), s.callout?.body || '');
  });
  (lesson.workedExamples || []).forEach((ex) => {
    chunks.push(ex.prompt || '', ex.takeaway || '');
    (ex.steps || []).forEach((step) => chunks.push(step.explanation || ''));
  });
  (lesson.commonMistakes || []).forEach((m) => {
    chunks.push(m.title || '', m.why || '', m.fix || '');
  });
  (lesson.exercises || []).forEach((e) => {
    chunks.push(e.prompt || '', e.solution || '');
  });
  const plain = chunks
    .join(' ')
    .replace(/\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g, (whole, first) => first)
    .replace(/`([^`]+)`/g, '$1')
    .trim();
  return plain ? plain.split(/\s+/).length : 0;
};
