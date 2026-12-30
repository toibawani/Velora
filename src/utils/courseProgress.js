/**
 * Local progress tracking for structured Courses.
 *
 * Uses the central storage registry (KEYS.COURSE_PROGRESS) so progress is
 * versioned, account-namespaced when signed in, included in backups, and
 * respects quota/disabled-storage failures instead of pretending writes landed.
 */
import { FAILURE, KEYS, readValue, writeValue } from './storage';

const EMPTY_COURSE = () => ({
  completedLessons: [],
  quizResults: {},
  lastModuleId: null,
  lastLessonId: null,
  updatedAt: null,
});

const readAll = () => {
  const raw = readValue(KEYS.COURSE_PROGRESS, {});
  return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
};

const writeCourse = (courseId, nextCourse) => {
  const all = readAll();
  all[courseId] = {
    ...EMPTY_COURSE(),
    ...nextCourse,
    updatedAt: new Date().toISOString(),
  };
  return writeValue(KEYS.COURSE_PROGRESS, all) === FAILURE.NONE;
};

export const getCourseProgress = (courseId) => {
  if (!courseId) return EMPTY_COURSE();
  const all = readAll();
  const entry = all[courseId];
  if (!entry || typeof entry !== 'object') return EMPTY_COURSE();
  return {
    completedLessons: Array.isArray(entry.completedLessons)
      ? Array.from(new Set(entry.completedLessons.filter((id) => typeof id === 'string')))
      : [],
    quizResults:
      entry.quizResults && typeof entry.quizResults === 'object' && !Array.isArray(entry.quizResults)
        ? entry.quizResults
        : {},
    lastModuleId: typeof entry.lastModuleId === 'string' ? entry.lastModuleId : null,
    lastLessonId: typeof entry.lastLessonId === 'string' ? entry.lastLessonId : null,
    updatedAt: typeof entry.updatedAt === 'string' ? entry.updatedAt : null,
  };
};

export const isLessonComplete = (courseId, lessonId) =>
  getCourseProgress(courseId).completedLessons.includes(lessonId);

export const markLessonComplete = (courseId, moduleId, lessonId, completed = true) => {
  if (!courseId || !lessonId) return false;
  const current = getCourseProgress(courseId);
  const set = new Set(current.completedLessons);
  if (completed) {
    set.add(lessonId);
  } else {
    set.delete(lessonId);
  }
  return writeCourse(courseId, {
    ...current,
    completedLessons: Array.from(set),
    lastModuleId: moduleId || current.lastModuleId,
    lastLessonId: lessonId,
  });
};

export const recordLastCourseLesson = (courseId, moduleId, lessonId) => {
  if (!courseId || !moduleId || !lessonId) return false;
  const current = getCourseProgress(courseId);
  return writeCourse(courseId, {
    ...current,
    lastModuleId: moduleId,
    lastLessonId: lessonId,
  });
};

export const saveQuizResult = (courseId, lessonId, { score, total, answers }) => {
  if (!courseId || !lessonId || typeof score !== 'number' || typeof total !== 'number') {
    return false;
  }
  const current = getCourseProgress(courseId);
  const prev = current.quizResults[lessonId];
  const bestScore = prev && typeof prev.bestScore === 'number' ? Math.max(prev.bestScore, score) : score;
  return writeCourse(courseId, {
    ...current,
    quizResults: {
      ...current.quizResults,
      [lessonId]: {
        score,
        bestScore,
        total,
        answers: answers && typeof answers === 'object' ? answers : {},
        attempts: (prev && typeof prev.attempts === 'number' ? prev.attempts : 0) + 1,
        completedAt: new Date().toISOString(),
      },
    },
  });
};

export const getQuizResult = (courseId, lessonId) => {
  const result = getCourseProgress(courseId).quizResults[lessonId];
  return result && typeof result === 'object' ? result : null;
};

export const resetCourseProgress = (courseId) => {
  if (!courseId) return false;
  const all = readAll();
  if (!(courseId in all)) return true;
  delete all[courseId];
  return writeValue(KEYS.COURSE_PROGRESS, all) === FAILURE.NONE;
};

export const getModuleStats = (courseId, module, isWritten) => {
  const progress = getCourseProgress(courseId);
  const completedSet = new Set(progress.completedLessons);
  const lessons = Array.isArray(module?.lessons) ? module.lessons : [];
  const written = lessons.filter((lesson) => isWritten(courseId, module.id, lesson.id));
  const completed = lessons.filter((lesson) => completedSet.has(lesson.id));
  return {
    total: lessons.length,
    written: written.length,
    completed: completed.length,
    percent: lessons.length > 0 ? Math.round((completed.length / lessons.length) * 100) : 0,
    writtenPercent: written.length > 0 ? Math.round((completed.filter((l) => isWritten(courseId, module.id, l.id)).length / written.length) * 100) : 0,
  };
};

export const getCourseStats = (courseId, course, isWritten) => {
  const progress = getCourseProgress(courseId);
  const completedSet = new Set(progress.completedLessons);
  const modules = Array.isArray(course?.modules) ? course.modules : [];
  let totalLessons = 0;
  let writtenLessons = 0;
  let completedLessons = 0;
  let completedModules = 0;

  modules.forEach((mod) => {
    const lessons = Array.isArray(mod.lessons) ? mod.lessons : [];
    totalLessons += lessons.length;
    const modWritten = lessons.filter((l) => isWritten(courseId, mod.id, l.id));
    writtenLessons += modWritten.length;
    const modCompleted = lessons.filter((l) => completedSet.has(l.id));
    completedLessons += modCompleted.length;
    if (lessons.length > 0 && modCompleted.length === lessons.length) {
      completedModules += 1;
    }
  });

  const quizzesPassed = Object.values(progress.quizResults).filter(
    (entry) => entry && entry.total > 0 && entry.bestScore / entry.total >= 0.7
  ).length;

  return {
    totalModules: modules.length,
    completedModules,
    totalLessons,
    writtenLessons,
    completedLessons,
    quizzesPassed,
    percent: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
    writtenPercent: writtenLessons > 0 ? Math.round((completedLessons / writtenLessons) * 100) : 0,
    lastModuleId: progress.lastModuleId,
    lastLessonId: progress.lastLessonId,
  };
};
