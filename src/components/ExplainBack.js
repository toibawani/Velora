import React, { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { FAILURE } from '../utils/storage';
import { explainBackFor, MAX_EXPLAIN_ANSWER } from '../utils/explainBack';
import { getExplanationFor, saveExplanation } from '../utils/shelf';

/**
 * The end of a lesson: one plain explain-back question, an answer box, and a
 * model answer shown only after the reader has written something. No grade is
 * shown and nothing is scored; the saved answer goes to the shelf.
 */
export default function ExplainBack({ topic, subject, topicId, route }) {
  const initial = useMemo(() => getExplanationFor(subject, topicId), [subject, topicId]);
  const { question, model } = useMemo(() => explainBackFor(topic), [topic]);
  const [saved, setSaved] = useState(initial);
  const [answer, setAnswer] = useState(initial ? initial.answer : '');
  const [editing, setEditing] = useState(!initial);
  const [shown, setShown] = useState(Boolean(initial));
  const [error, setError] = useState('');

  const submit = (event) => {
    event.preventDefault();
    if (!answer.trim()) return;

    const result = saveExplanation({
      subject,
      topicId,
      title: topic.title,
      route,
      question,
      model,
      answer,
    });

    if (result.result === FAILURE.NONE && result.entry) {
      setSaved(result.entry);
      setEditing(false);
      setError('');
    } else {
      setError('Could not save on this device. Your answer is still here until you close this page.');
    }
    setShown(true);
  };

  const cancelEdit = () => {
    if (!saved) return;
    setAnswer(saved.answer);
    setEditing(false);
    setError('');
  };

  return (
    <section className="ui-explain" aria-labelledby="explain-back-title">
      <p className="ui-explain-kicker">Explain it back</p>
      <h2 id="explain-back-title">{question}</h2>

      {editing ? (
        <form className="ui-explain-form" onSubmit={submit}>
          <label className="ui-explain-label" htmlFor="explain-back-answer">
            Your answer
          </label>
          <textarea
            id="explain-back-answer"
            value={answer}
            maxLength={MAX_EXPLAIN_ANSWER}
            onChange={(event) => setAnswer(event.target.value)}
            rows={4}
            placeholder="A few sentences, in your own words."
          />
          <div className="ui-explain-actions">
            <button type="submit" className="ui-btn ui-btn-primary" disabled={!answer.trim()}>
              {saved ? 'Save new answer' : 'Save and see a model answer'}
            </button>
            {saved ? (
              <button type="button" className="ui-textlink" onClick={cancelEdit}>
                Cancel
              </button>
            ) : null}
          </div>
        </form>
      ) : (
        <div className="ui-explain-saved">
          <p className="ui-explain-label">Your answer</p>
          <p className="ui-explain-answer">{saved.answer}</p>
          <div className="ui-explain-actions">
            <Link className="ui-textlink" to="/me/shelf">
              In your shelf
            </Link>
            <button type="button" className="ui-textlink" onClick={() => setEditing(true)}>
              Write a new answer
            </button>
          </div>
        </div>
      )}

      {error ? (
        <p className="ui-explain-error" role="alert">
          {error}
        </p>
      ) : null}

      {shown ? (
        <div className="ui-explain-model">
          <p className="ui-explain-label">A model answer</p>
          <p className="ui-explain-answer">{model}</p>
          <p className="ui-explain-note">
            No grade. Compare your answer with the model and notice what you left out.
          </p>
        </div>
      ) : null}
    </section>
  );
}

ExplainBack.propTypes = {
  topic: PropTypes.shape({
    title: PropTypes.string.isRequired,
    story: PropTypes.string,
    uncertainty: PropTypes.string,
    explainBack: PropTypes.shape({
      question: PropTypes.string,
      model: PropTypes.string,
    }),
  }).isRequired,
  subject: PropTypes.string.isRequired,
  topicId: PropTypes.string.isRequired,
  route: PropTypes.string,
};
