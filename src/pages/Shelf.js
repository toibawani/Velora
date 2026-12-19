import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ExplainAgain from '../components/ExplainAgain';
import { getShelf, removeExplanation } from '../utils/shelf';
import { reviewStatusFor } from '../utils/explainReview';

const formatDate = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
};

export default function Shelf() {
  const [entries, setEntries] = useState(() => getShelf());
  const [now] = useState(() => new Date());

  return (
    <div className="ui-page">
      <PageHeader
        trail={[{ label: 'Me', to: '/me' }, { label: 'Shelf' }]}
        title="Things you can explain"
        description="Lessons you have explained in your own words. Saved on this device. No grades, no scores."
      />

      <ExplainAgain entries={entries} onEntriesChange={setEntries} now={now} />

      {entries.length === 0 ? (
        <p className="ui-empty-note">
          Nothing here yet. Open a lesson, answer its explain-back question, and it will appear here.
        </p>
      ) : (
        <ul className="ui-list">
          {entries.map((entry) => (
            <li key={entry.id} className="ui-row is-static ui-row-note-row ui-shelf-item">
              <span className="ui-row-text">
                {entry.route ? (
                  <Link className="ui-row-title ui-shelf-title" to={entry.route}>
                    {entry.title}
                  </Link>
                ) : (
                  <span className="ui-row-title">{entry.title}</span>
                )}
                <span className="ui-row-note">{entry.question}</span>
                <span className="ui-explain-label ui-shelf-label">Your answer</span>
                <span className="ui-explain-answer ui-shelf-answer">{entry.answer}</span>
                {entry.model ? (
                  <details className="ui-shelf-model">
                    <summary>Model answer</summary>
                    <p className="ui-explain-answer">{entry.model}</p>
                  </details>
                ) : null}
                <span className="ui-row-note">
                  Explain again: {reviewStatusFor(entry, now).label.toLowerCase()} ·{' '}
                  {formatDate(entry.updatedAt || entry.createdAt)}
                </span>
              </span>
              <button
                type="button"
                className="ui-textlink ui-shelf-remove"
                onClick={() => setEntries(removeExplanation(entry.id))}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
