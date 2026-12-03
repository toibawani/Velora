import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ListRow from '../components/ListRow';
import { findDiscipline, findField } from '../data/learnTree';
import { getLessonProgress } from '../utils/resumePath';
import { KEYS, readValue } from '../utils/storage';

const DONE_IDS = () => {
  const events = readValue(KEYS.PROGRESS_EVENTS, []);
  return new Set(
    (Array.isArray(events) ? events : [])
      .filter((event) => event && event.kind === 'lesson_read' && typeof event.topic_id === 'string')
      .map((event) => event.topic_id)
  );
};

const statusFor = (topic, done) => {
  if (topic.resolution.kind !== 'lesson') return 'Written';
  const key = `${topic.resolution.subject}:${topic.resolution.topicId}`;
  if (done.has(key)) return 'Done';
  const progress = getLessonProgress(topic.resolution.subject, topic.resolution.topicId);
  return progress && progress > 0 ? 'In progress' : 'Not started';
};

export default function LearnDiscipline() {
  const { fieldId, disciplineId } = useParams();
  const field = findField(fieldId);
  const discipline = findDiscipline(fieldId, disciplineId);

  if (!field || !discipline) return <Navigate to="/learn" replace />;

  const trail = [
    { label: 'Learn', to: '/learn' },
    { label: field.label, to: `/learn/${field.id}` },
    { label: discipline.name },
  ];

  const done = DONE_IDS();
  const writtenModules = discipline.modules
    .map((module) => ({ ...module, topics: module.topics.filter((topic) => topic.status === 'written') }))
    .filter((module) => module.topics.length > 0);
  const unwritten = discipline.topics.filter((topic) => topic.status === 'unwritten');

  return (
    <div className="ui-page">
      <PageHeader title={discipline.name} description={discipline.description} trail={trail} />

      {writtenModules.length === 0 ? (
        <p className="ui-empty-note">Nothing written here yet.</p>
      ) : (
        writtenModules.map((module) => (
          <section key={module.name} className="ui-section">
            <h2 className="ui-section-title">{module.name}</h2>
            <ul className="ui-list">
              {module.topics.map((topic) => (
                <li key={topic.slug}>
                  <ListRow
                    to={`/learn/${field.id}/${discipline.id}/${topic.slug}`}
                    title={topic.title}
                    note={topic.resolution.title && topic.resolution.title !== topic.title ? topic.resolution.title : undefined}
                    meta={statusFor(topic, done)}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))
      )}

      {unwritten.length > 0 ? (
        <details className="ui-details">
          <summary>Not written yet ({unwritten.length})</summary>
          <ul className="ui-list ui-list-quiet">
            {unwritten.map((topic) => (
              <li key={`${topic.moduleName}-${topic.slug}`}>
                <span className="ui-row is-static">
                  <span className="ui-row-text">
                    <span className="ui-row-title">{topic.title}</span>
                    <span className="ui-row-note">{topic.moduleName}</span>
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </details>
      ) : null}

      <p className="ui-back">
        <Link className="ui-textlink" to={`/learn/${field.id}`}>
          Back to {field.label}
        </Link>
      </p>
    </div>
  );
}
