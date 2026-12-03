import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { getNotes, removeNote } from '../utils/topicNotes';
import { getQuestions, removeQuestion } from '../utils/questionDesk';

export default function Notes() {
  const [notes, setNotes] = useState(() => getNotes());
  const [questions, setQuestions] = useState(() => getQuestions());

  return (
    <div className="ui-page">
      <PageHeader
        trail={[{ label: 'Me', to: '/me' }, { label: 'Notes and questions' }]}
        title="Notes and questions"
        description="What you wrote against a topic, and what you asked to come back to."
      />

      <section className="ui-section">
        <h2 className="ui-section-title">Notes</h2>
        {notes.length === 0 ? (
          <p className="ui-empty-note">No notes yet. Open a lesson and write one from the reader.</p>
        ) : (
          <ul className="ui-list">
            {notes.map((note) => (
              <li key={note.id} className="ui-row is-static ui-row-note-row">
                <span className="ui-row-text">
                  <span className="ui-row-title">{note.body}</span>
                  <span className="ui-row-note">{note.topicTitle}</span>
                </span>
                <button
                  type="button"
                  className="ui-textlink"
                  onClick={() => setNotes(removeNote(note.id))}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="ui-section">
        <h2 className="ui-section-title">Questions</h2>
        {questions.length === 0 ? (
          <p className="ui-empty-note">No questions written down yet.</p>
        ) : (
          <ul className="ui-list">
            {questions.map((question) => (
              <li key={question.id} className="ui-row is-static ui-row-note-row">
                <span className="ui-row-text">
                  <span className="ui-row-title">{question.question}</span>
                  {question.notes && question.notes.length > 0 ? (
                    <span className="ui-row-note">{question.notes.length} notes</span>
                  ) : null}
                </span>
                <button
                  type="button"
                  className="ui-textlink"
                  onClick={() => setQuestions(removeQuestion(question.id))}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
