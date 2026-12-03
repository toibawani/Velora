import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ListRow from '../components/ListRow';
import { useAuth } from '../auth/AuthContext';
import { getLastLesson } from '../utils/resumePath';
import { getNotes } from '../utils/topicNotes';
import { routeForLesson, suggestedTopic } from '../data/learnTree';
import { KEYS, readValue } from '../utils/storage';

const readTopicIds = () => {
  const events = readValue(KEYS.PROGRESS_EVENTS, []);
  return new Set(
    (Array.isArray(events) ? events : [])
      .filter((event) => event && event.kind === 'lesson_read')
      .map((event) => event.topic_id)
  );
};

export default function Home() {
  const { user } = useAuth();
  const done = readTopicIds();
  const last = getLastLesson();
  const resume = last ? routeForLesson(last.subject, last.topicId) : null;
  const suggestion = suggestedTopic(
    (topic) =>
      topic.resolution.kind === 'lesson' &&
      done.has(`${topic.resolution.subject}:${topic.resolution.topicId}`)
  );
  const notes = getNotes().slice(0, 3);

  return (
    <div className="ui-page">
      <PageHeader
        title={user?.displayName ? `Hello, ${user.displayName}` : 'Home'}
        description="One thing to continue, one thing to read next, and what you wrote down."
      />

      <section className="ui-section" aria-label="Continue reading">
        <h2 className="ui-section-title">Continue</h2>
        {resume ? (
          <ul className="ui-list">
            <li>
              <ListRow to={resume.to} title={resume.title} note={resume.context} meta="Pick up here" />
            </li>
          </ul>
        ) : (
          <p className="ui-empty-note">
            Nothing open right now.{' '}
            <Link className="ui-textlink" to="/learn">
              Choose something to read
            </Link>
            .
          </p>
        )}
      </section>

      <section className="ui-section" aria-label="Suggested topic">
        <h2 className="ui-section-title">Read next</h2>
        {suggestion ? (
          <ul className="ui-list">
            <li>
              <ListRow to={suggestion.to} title={suggestion.title} note={suggestion.context} meta="Written" />
            </li>
          </ul>
        ) : (
          <p className="ui-empty-note">You have read everything that is written.</p>
        )}
      </section>

      <section className="ui-section" aria-label="Recent notes">
        <h2 className="ui-section-title">Recent notes</h2>
        {notes.length === 0 ? (
          <p className="ui-empty-note">No notes yet. Open a lesson and write one from the reader.</p>
        ) : (
          <ul className="ui-list">
            {notes.map((note) => (
              <li key={note.id}>
                <div className="ui-row is-static ui-row-note-row">
                  <span className="ui-row-text">
                    <span className="ui-row-title">{note.body}</span>
                    <span className="ui-row-note">{note.topicTitle}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
