import React, { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { MAX_EXPLAIN_ANSWER } from '../utils/explainBack';
import { reviewQuestionFor, reviewStatusFor } from '../utils/explainReview';
import {
  completeExplanationReview,
  getShelf,
  snoozeExplanationReview,
} from '../utils/shelf';

/**
 * The return visit for saved explanations.
 *
 * Each due explanation comes back as one recall question about its idea. The
 * reader writes the idea again from memory, then sees their earlier answer,
 * the new answer and the model answer together. There is no grade and no
 * score. "Not today" moves an entry back a day and does not count as a return.
 */
export default function ExplainAgain({ entries, onEntriesChange, now: givenNow }) {
  const [renderedAt] = useState(() => new Date());
  const now = givenNow || renderedAt;
  const [draft, setDraft] = useState('');
  const [reviewId, setReviewId] = useState(null);
  const [comparison, setComparison] = useState(null);
  const [error, setError] = useState('');

  const due = useMemo(
    () =>
      entries
        .filter((entry) => reviewStatusFor(entry, now).due)
        .sort((first, second) => Date.parse(first.nextReviewAt) - Date.parse(second.nextReviewAt)),
    [entries, now]
  );

  if (comparison) {
    return (
      <section className="ui-explain ui-review" aria-labelledby="explain-again-title">
        <p className="ui-explain-kicker">Explain it again</p>
        <h2 id="explain-again-title">{comparison.entry.title}</h2>

        <div className="ui-review-compare">
          <p className="ui-explain-label">Your earlier answer</p>
          <p className="ui-explain-answer">{comparison.previous}</p>
          <p className="ui-explain-label">Your answer now</p>
          <p className="ui-explain-answer">{comparison.entry.answer}</p>
          {comparison.entry.model ? (
            <>
              <p className="ui-explain-label">A model answer</p>
              <p className="ui-explain-answer">{comparison.entry.model}</p>
            </>
          ) : null}
        </div>

        <p className="ui-explain-note">
          No grade. Notice what you kept from your earlier answer and what you left out.
          {comparison.entry.route ? (
            <>
              {' '}
              <Link className="ui-textlink" to={comparison.entry.route}>
                Open the lesson again
              </Link>
            </>
          ) : null}
        </p>
        <div className="ui-explain-actions">
          <button
            type="button"
            className="ui-btn ui-btn-primary"
            onClick={() => {
              setComparison(null);
              setDraft('');
            }}
          >
            {due.length > 0 ? 'Next one' : 'Done for now'}
          </button>
        </div>
      </section>
    );
  }

  if (due.length === 0) return null;

  const active = due.find((entry) => entry.id === reviewId) || due[0];
  const question = reviewQuestionFor(active);

  const submit = (event) => {
    event.preventDefault();
    if (!draft.trim()) return;
    const result = completeExplanationReview(active.id, draft, now);
    if (result.success && result.entry) {
      setComparison({ entry: result.entry, previous: result.previous });
      setError('');
      setDraft('');
      setReviewId(null);
      onEntriesChange(getShelf());
    } else {
      setError('Could not save on this device. Your answer is still here until you close this page.');
    }
  };

  const snooze = () => {
    snoozeExplanationReview(active.id, 1, now);
    setDraft('');
    setReviewId(null);
    setError('');
    onEntriesChange(getShelf());
  };

  return (
    <section className="ui-explain ui-review" aria-labelledby="explain-again-title">
      <p className="ui-explain-kicker">Explain it again</p>
      <h2 id="explain-again-title">{question}</h2>
      <p className="ui-review-lesson">
        {active.route ? (
          <Link className="ui-shelf-title" to={active.route}>
            {active.title}
          </Link>
        ) : (
          active.title
        )}
        <span className="ui-review-count">
          {due.length === 1 ? 'One ready' : `${due.length} ready`}
        </span>
      </p>

      <form className="ui-explain-form" onSubmit={submit}>
        <label className="ui-explain-label" htmlFor="explain-again-answer">
          Your new answer
        </label>
        <textarea
          id="explain-again-answer"
          value={draft}
          maxLength={MAX_EXPLAIN_ANSWER}
          onChange={(event) => setDraft(event.target.value)}
          rows={4}
          placeholder="Write the idea again, without looking. A few sentences is enough."
        />
        <div className="ui-explain-actions">
          <button type="submit" className="ui-btn ui-btn-primary" disabled={!draft.trim()}>
            Save and compare
          </button>
          <button type="button" className="ui-textlink" onClick={snooze}>
            Not today
          </button>
        </div>
      </form>

      {error ? (
        <p className="ui-explain-error" role="alert">
          {error}
        </p>
      ) : null}

      <p className="ui-explain-note">
        No grade, no score. Your earlier answer and a model answer will show after you write.
      </p>
    </section>
  );
}

ExplainAgain.propTypes = {
  now: PropTypes.instanceOf(Date),
  entries: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      route: PropTypes.string,
      nextReviewAt: PropTypes.string,
      model: PropTypes.string,
    })
  ).isRequired,
  onEntriesChange: PropTypes.func.isRequired,
};
