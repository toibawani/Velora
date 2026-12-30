import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle, Clock, Stack } from '@phosphor-icons/react';
import PageHeader from '../components/PageHeader';
import { COURSES, PLANNED_COURSES, getFlatLessons, isLessonWritten } from '../data/courses';
import { getCourseStats } from '../utils/courseProgress';
import '../styles/Courses.css';

export default function CoursesPage() {
  return (
    <div className="ui-page">
      <PageHeader
        title="Courses"
        description="Deep, structured tracks built from zero to mastery. Tap any dotted term inside a lesson to read its meaning right there."
      />

      <section aria-label="Available courses">
        <div className="crs-grid">
          {COURSES.map((course) => {
            const stats = getCourseStats(course.id, course, isLessonWritten);
            const flat = getFlatLessons(course);
            const firstWritten = flat.find((l) => l.written) || flat[0];
            const resumeTarget =
              stats.lastModuleId && stats.lastLessonId
                ? `/courses/${course.id}/${stats.lastModuleId}/${stats.lastLessonId}`
                : firstWritten
                  ? `/courses/${course.id}/${firstWritten.moduleId}/${firstWritten.lessonId}`
                  : `/courses/${course.id}`;
            const hasStarted = stats.completedLessons > 0 || Boolean(stats.lastLessonId);

            return (
              <article key={course.id} className="crs-card">
                <div className="crs-card-top">
                  <span className="crs-badge is-live">Active</span>
                  <span className="crs-badge">{course.level}</span>
                </div>

                <div>
                  <h2>{course.title}</h2>
                  <p className="crs-card-subtitle">{course.description}</p>
                </div>

                <div className="crs-meta-row">
                  <span>
                    <Stack size={14} aria-hidden="true" />
                    {stats.totalModules} modules
                  </span>
                  <span>
                    <BookOpen size={14} aria-hidden="true" />
                    {stats.writtenLessons} written of {stats.totalLessons} lessons
                  </span>
                  <span>
                    <Clock size={14} aria-hidden="true" />
                    {course.estimatedHours}
                  </span>
                </div>

                <div className="crs-progress-wrap">
                  <div className="crs-progress-label">
                    <span>
                      {stats.completedLessons} of {stats.writtenLessons} written lessons complete
                    </span>
                    <span>{stats.writtenPercent}%</span>
                  </div>
                  <div
                    className="crs-progress-track"
                    role="progressbar"
                    aria-valuenow={stats.writtenPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${course.title} progress`}
                  >
                    <div
                      className={`crs-progress-fill${stats.writtenPercent === 100 && stats.writtenLessons > 0 ? ' is-done' : ''}`}
                      style={{ width: `${stats.writtenPercent}%` }}
                    />
                  </div>
                </div>

                {stats.quizzesPassed > 0 ? (
                  <p className="crs-meta-row" style={{ margin: 0 }}>
                    <span>
                      <CheckCircle size={14} aria-hidden="true" />
                      {stats.quizzesPassed} quiz{stats.quizzesPassed === 1 ? '' : 'zes'} passed (70%+)
                    </span>
                  </p>
                ) : null}

                <div className="crs-card-actions">
                  <Link to={`/courses/${course.id}`} className="ui-btn ui-btn-primary">
                    View syllabus
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link to={resumeTarget} className="ui-btn ui-btn-secondary">
                    {hasStarted ? 'Continue lesson' : 'Start Module 1'}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="ui-section" aria-labelledby="planned-courses-heading">
        <h2 id="planned-courses-heading" className="ui-section-title">
          Planned tracks
        </h2>
        <p className="ui-note">
          Each course is written carefully module by module — no auto-generated filler. Once AI &amp; ML is complete, these tracks follow the same standard.
        </p>
        <ul className="crs-planned-list">
          {PLANNED_COURSES.map((track) => (
            <li key={track.id} className="crs-planned-row">
              <div>
                <h3>{track.title}</h3>
                <p>{track.description}</p>
              </div>
              <span className="crs-planned-status">{track.status}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
