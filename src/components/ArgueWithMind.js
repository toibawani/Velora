import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { MINDS } from '../minds/roster';
import { lessonParamFor } from '../minds/lessonContext';
import { getExplanationFor } from '../utils/shelf';

/**
 * The bridge from a lesson to Minds: pick a thinker and argue about what you
 * just read. The lesson id travels in the URL so the Mind receives the lesson
 * text, and a saved explain-back answer travels with it when there is one.
 */
export default function ArgueWithMind({ subject, topicId, route }) {
  const live = MINDS.filter((mind) => mind.verified !== false);
  if (live.length === 0) return null;

  const hasAnswer = Boolean(getExplanationFor(subject, topicId));
  const query = `lesson=${encodeURIComponent(lessonParamFor(subject, topicId))}&route=${encodeURIComponent(
    route || ''
  )}`;

  return (
    <section className="ui-argue" aria-labelledby="argue-with-mind-title">
      <p className="ui-explain-kicker">Argue with a Mind</p>
      <h2 id="argue-with-mind-title">Take this lesson to a thinker</h2>
      <p className="ui-argue-lead">
        A Mind reads this lesson and their own writings, then argues with you about it.
        {hasAnswer ? ' Your saved answer goes with you, so they can push back on it.' : ''}
      </p>
      <ul className="ui-argue-list">
        {live.map((mind) => (
          <li key={mind.slug}>
            <Link className="ui-argue-link" to={`/minds/${mind.slug}?${query}`}>
              <span className="ui-argue-name">{mind.name}</span>
              {mind.domain ? <span className="ui-argue-domain">{mind.domain}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
      <p className="ui-explain-note">
        Each Mind is an AI reconstruction built from their writings. No grade, no score.
      </p>
    </section>
  );
}

ArgueWithMind.propTypes = {
  subject: PropTypes.string.isRequired,
  topicId: PropTypes.string.isRequired,
  route: PropTypes.string,
};
