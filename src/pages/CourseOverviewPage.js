import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  CaretDown,
  CheckCircle,
  Circle,
  CircleDashed,
  Trash,
} from '@phosphor-icons/react';
import PageHeader from '../components/PageHeader';
import { findCourse, getFlatLessons, isLessonWritten } from '../data/courses';
import {
  getCourseProgress,
  getCourseStats,
  getModuleStats,
  resetCourseProgress,
} from '../utils/courseProgress';
import '../styles/Courses.css';

export default function CourseOverviewPage() {
  const { courseId } = useParams();
  const course = findCourse(courseId);
  const [revision, setRevision] = useState(0);
  const [confirmReset, setConfirmReset] = useState(false);

  const progress = useMemo(() => {
    void revision;
    return course ? getCourseProgress(course.id) : null;
  }, [course, revision]);

  if (!course) {
    return (
      <div className="ui-page ui-page-narrow">
        <PageHeader
          trail={[{ label: 'Courses', to: '/courses' }, { label: 'Not found' }]}
          title="That course is not here"
          description="Check the catalog to pick an available course."
        />
        <p>
          <Link to="/courses" className="ui-btn ui-btn-secondary">
            Back to Courses
          </Link>
        </p>
      </div>
    );
  }

  const stats = getCourseStats(course.id, course, isLessonWritten);
  const completedSet = new Set(progress.completedLessons);
  const flat = getFlatLessons(course);
  const firstWritten = flat.find((l) => l.written) || flat[0];
  const nextIncomplete = flat.find((l) => l.written && !completedSet.has(l.lessonId));

  const continueLesson = nextIncomplete
    ? { moduleId: nextIncomplete.moduleId, lessonId: nextIncomplete.lessonId, label: `Continue: ${nextIncomplete.title}` }
    : stats.lastModuleId && stats.lastLessonId
      ? { moduleId: stats.lastModuleId, lessonId: stats.lastLessonId, label: 'Resume last lesson' }
      : firstWritten
        ? { moduleId: firstWritten.moduleId, lessonId: firstWritten.lessonId, label: 'Start Lesson 1' }
        : null;

  const handleReset = () => {
    resetCourseProgress(course.id);
    setConfirmReset(false);
    setRevision((n) => n + 1);
  };

  return (
    <div className="ui-page">
      <PageHeader
        trail={[
          { label: 'Courses', to: '/courses' },
          { label: course.title },
        ]}
        title={course.title}
        description={course.description}
      />

      <section className="crs-hero-panel" aria-label="Course progress summary">
        <div>
          <div className="crs-progress-wrap">
            <div className="crs-progress-label">
              <span>
                Written progress ({stats.completedLessons} / {stats.writtenLessons} lessons)
              </span>
              <span>{stats.writtenPercent}%</span>
            </div>
            <div
              className="crs-progress-track"
              role="progressbar"
              aria-valuenow={stats.writtenPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Written lessons completed"
            >
              <div
                className={`crs-progress-fill${stats.writtenPercent === 100 && stats.writtenLessons > 0 ? ' is-done' : ''}`}
                style={{ width: `${stats.writtenPercent}%` }}
              />
            </div>
          </div>

          <dl className="crs-hero-stats">
            <div className="crs-hero-stat">
              <dt>Modules</dt>
              <dd>{stats.totalModules}</dd>
            </div>
            <div className="crs-hero-stat">
              <dt>Lessons written</dt>
              <dd>
                {stats.writtenLessons} / {stats.totalLessons}
              </dd>
            </div>
            <div className="crs-hero-stat">
              <dt>Quizzes passed</dt>
              <dd>{stats.quizzesPassed}</dd>
            </div>
          </dl>
        </div>

        <div className="crs-hero-cta">
          {continueLesson ? (
            <Link
              to={`/courses/${course.id}/${continueLesson.moduleId}/${continueLesson.lessonId}`}
              className="ui-btn ui-btn-primary"
            >
              {continueLesson.label}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : null}
          <Link to="/courses" className="ui-btn ui-btn-secondary">
            All courses
          </Link>
        </div>
      </section>

      <section className="ui-section" aria-labelledby="course-modules-heading">
        <h2 id="course-modules-heading" className="ui-section-title">
          Modules &amp; lessons
        </h2>

        <div className="crs-module-list">
          {course.modules.map((mod, modIndex) => {
            const modStats = getModuleStats(course.id, mod, isLessonWritten);
            const hasWritten = modStats.written > 0;
            const modDone = modStats.total > 0 && modStats.completed === modStats.total;
            const badgeClass = modDone ? 'is-done' : hasWritten ? 'is-active' : '';

            return (
              <details key={mod.id} className="crs-module" open={hasWritten || modIndex === 0}>
                <summary className="crs-module-summary">
                  <span className={`crs-module-num ${badgeClass}`} aria-hidden="true">
                    {String(modIndex + 1).padStart(2, '0')}
                  </span>

                  <div className="crs-module-head">
                    <h3>{mod.title}</h3>
                    <p>{mod.summary}</p>
                  </div>

                  <div className="crs-module-meta">
                    <span>
                      {hasWritten
                        ? `${modStats.completed}/${modStats.written} done · ${modStats.total} lessons`
                        : `Syllabus · ${modStats.total} planned`}
                    </span>
                    <CaretDown size={16} className="crs-module-caret" aria-hidden="true" />
                  </div>
                </summary>

                <ul className="crs-lesson-list">
                  {mod.lessons.map((lesson) => {
                    const written = isLessonWritten(course.id, mod.id, lesson.id);
                    const done = completedSet.has(lesson.id);
                    const quiz = progress.quizResults[lesson.id];

                    return (
                      <li key={lesson.id}>
                        <Link
                          to={`/courses/${course.id}/${mod.id}/${lesson.id}`}
                          className={`crs-lesson-row${written ? '' : ' is-upcoming'}`}
                        >
                          <span
                            className={`crs-lesson-icon${done ? ' is-done' : written ? ' is-written' : ''}`}
                            aria-hidden="true"
                          >
                            {done ? (
                              <CheckCircle size={18} weight="fill" />
                            ) : written ? (
                              <Circle size={18} />
                            ) : (
                              <CircleDashed size={18} />
                            )}
                          </span>

                          <span className="crs-lesson-text">
                            <span className="crs-lesson-title">{lesson.title}</span>
                            <span className="crs-lesson-summary">{lesson.summary}</span>
                          </span>

                          <span className={`crs-lesson-status${done ? ' is-done' : ''}`}>
                            {done
                              ? quiz
                                ? `Completed · Quiz ${quiz.bestScore}/${quiz.total}`
                                : 'Completed'
                              : written
                                ? quiz
                                  ? `Quiz ${quiz.bestScore}/${quiz.total}`
                                  : 'Ready'
                                : 'Upcoming'}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </details>
            );
          })}
        </div>
      </section>

      {(stats.completedLessons > 0 || stats.quizzesPassed > 0 || progress.lastLessonId) ? (
        <div className="crs-reset-bar">
          <span>Progress is saved automatically on this device.</span>
          {!confirmReset ? (
            <button
              type="button"
              className="ui-btn ui-btn-secondary"
              onClick={() => setConfirmReset(true)}
            >
              <Trash size={15} aria-hidden="true" />
              Reset progress
            </button>
          ) : (
            <div className="crs-reset-actions">
              <button type="button" className="ui-btn ui-btn-secondary" onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
              <button type="button" className="ui-btn ui-btn-primary" onClick={handleReset}>
                Confirm reset
              </button>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
