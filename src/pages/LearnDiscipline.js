import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { findDiscipline, findField } from '../data/learnTree';
import { getLessonProgress } from '../utils/resumePath';
import { KEYS, readValue } from '../utils/storage';
import '../styles/Learn.css';

const DONE_IDS = () => {
  const events = readValue(KEYS.PROGRESS_EVENTS, []);
  return new Set(
    (Array.isArray(events) ? events : [])
      .filter((event) => event && event.kind === 'lesson_read' && typeof event.topic_id === 'string')
      .map((event) => event.topic_id)
  );
};

const statusFor = (topic, done) => {
  if (topic.resolution.kind !== 'lesson') return { state: 'written', word: 'Written' };
  const key = `${topic.resolution.subject}:${topic.resolution.topicId}`;
  if (done.has(key)) return { state: 'started', word: 'Read' };
  const progress = getLessonProgress(topic.resolution.subject, topic.resolution.topicId);
  return progress && progress > 0
    ? { state: 'started', word: `${Math.round(progress)}%` }
    : { state: 'written', word: 'Not started' };
};

/** A ring that fills with the module's written share. No number is invented. */
const Ring = ({ share }) => {
  const radius = 7;
  const circumference = 2 * Math.PI * radius;
  return (
    <svg viewBox="0 0 18 18" className="ring" aria-hidden="true">
      <circle cx="9" cy="9" r={radius} fill="none" stroke="var(--line-strong)" strokeWidth="1.6" />
      <circle
        cx="9"
        cy="9"
        r={radius}
        fill="none"
        stroke="var(--accent-primary)"
        strokeWidth="1.6"
        strokeDasharray={`${circumference * share} ${circumference}`}
        strokeLinecap="round"
        transform="rotate(-90 9 9)"
      />
    </svg>
  );
};

export default function LearnDiscipline() {
  const { fieldId, disciplineId } = useParams();
  const field = findField(fieldId);
  const discipline = findDiscipline(fieldId, disciplineId);

  if (!field || !discipline) return <Navigate to="/learn" replace />;

  const done = DONE_IDS();
  const writtenModules = discipline.modules
    .map((module) => ({
      ...module,
      topics: module.topics.filter((topic) => topic.status === 'written'),
      total: module.topics.length,
    }))
    .filter((module) => module.topics.length > 0);
  const unwritten = discipline.topics.filter((topic) => topic.status === 'unwritten');

  return (
    <div className="ui-page">
      <nav className="reader-trail" aria-label="Breadcrumb">
        <Link to="/learn">Learn</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/learn/${field.id}`}>{field.label}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{discipline.name}</span>
      </nav>

      <header className="discipline-head">
        <h1>{discipline.name}</h1>
        <p>{discipline.description}</p>
      </header>

      <div className="outline">
        <aside className="outline-rail" aria-label="Modules">
          <h2>Modules</h2>
          <ol>
            {writtenModules.map((module) => (
              <li key={module.name}>
                <a href={`#${module.name.replace(/\s+/g, '-').toLowerCase()}`}>
                  <Ring share={module.topics.length / module.total} />
                  {module.name}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <div>
          {writtenModules.length === 0 ? (
            <p className="ui-empty-note">Nothing written here yet.</p>
          ) : (
            writtenModules.map((module) => (
              <section
                key={module.name}
                className="outline-module"
                id={module.name.replace(/\s+/g, '-').toLowerCase()}
              >
                <h3>{module.name}</h3>
                <ul className="topic-rows">
                  {module.topics.map((topic) => {
                    const status = statusFor(topic, done);
                    return (
                      <li key={topic.slug}>
                        <Link
                          to={`/learn/${field.id}/${discipline.id}/${topic.slug}`}
                          className="topic-row"
                        >
                          <span className={`topic-status is-${status.state}`} aria-hidden="true" />
                          <span className="topic-title">{topic.title}</span>
                          <span className="topic-time">{status.word}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))
          )}

          {unwritten.length > 0 ? (
            <details className="unwritten">
              <summary>Not written yet ({unwritten.length})</summary>
              <ul className="topic-rows">
                {unwritten.map((topic) => (
                  <li key={`${topic.moduleName}-${topic.slug}`}>
                    <span className="topic-row is-unwritten">
                      <span className="topic-status" aria-hidden="true" />
                      <span className="topic-title">{topic.title}</span>
                      <span className="topic-time">{topic.moduleName}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </details>
          ) : null}
        </div>
      </div>
    </div>
  );
}
