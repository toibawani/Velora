import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import { useAuth } from '../auth/AuthContext';
import { LEARN_FIELDS } from '../data/learnTree';
import { CURIOUS_TERMS } from '../data/dictionary';
import { CLASSIC_GAMES } from '../screens/Games';
import '../styles/landing.css';

const TOPICS = LEARN_FIELDS.reduce((total, field) => total + field.topicCount, 0);
const WRITTEN = LEARN_FIELDS.reduce((total, field) => total + field.writtenCount, 0);

/** The first sentence of a field description, for a one-line contents entry. */
const firstSentence = (text) => String(text || '').split('. ')[0];

/**
 * The word shown in the margin, chosen by the date so it is the same for
 * everyone that day and different tomorrow. No random number on render: a
 * rerender should not swap the word.
 */
const dayIndex = () => {
  const start = Date.UTC(2026, 0, 1);
  const days = Math.floor((Date.now() - start) / 86400000);
  return ((days % CURIOUS_TERMS.length) + CURIOUS_TERMS.length) % CURIOUS_TERMS.length;
};

export default function Landing() {
  const { user, ready, backendEnabled } = useAuth();
  const word = CURIOUS_TERMS[dayIndex()];

  if (backendEnabled && ready && user) return <Navigate to="/home" replace />;

  return (
    <main className="landing">
      <div className="landing-inner">
        <header className="landing-head">
          <Link to="/" className="landing-wordmark">
            Velora
          </Link>
          <p className="landing-kicker">A reference book, not a feed</p>
        </header>

        <section className="landing-hero" aria-labelledby="landing-title">
          <h1 id="landing-title">A reference book for curious people.</h1>
          <p className="landing-sentence">
            Six fields, in plain language, with the sources shown. Read what is written and see
            honestly what is not.
          </p>

          <div className="landing-actions">
            {backendEnabled ? (
              <>
                <Link className="ui-btn ui-btn-primary" to="/signup">
                  Create account
                </Link>
                <Link className="ui-btn ui-btn-secondary" to="/login">
                  Sign in
                </Link>
              </>
            ) : (
              <Link className="ui-btn ui-btn-primary" to="/home">
                Open the library <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </div>
        </section>

        <div className="landing-body">
          <section className="landing-inside" aria-labelledby="landing-inside-title">
            <h2 className="landing-label" id="landing-inside-title">
              Inside
            </h2>
            <ol className="landing-fields">
              {LEARN_FIELDS.map((field) => (
                <li key={field.id}>
                  <Link to={`/learn/${field.id}`} className="landing-field">
                    <span className="landing-field-name">{field.label}</span>
                    <span className="landing-field-note">{firstSentence(field.description)}</span>
                    <span className="landing-field-count">
                      {field.writtenCount} of {field.topicCount} written
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          <aside className="landing-word" aria-labelledby="landing-word-title">
            <h2 className="landing-label" id="landing-word-title">
              From the dictionary
            </h2>
            <p className="landing-word-term">{word.term}</p>
            <p className="landing-word-tagline">{word.tagline}</p>
            <p className="landing-word-source">{word.source}</p>
            <Link className="ui-textlink landing-word-link" to={`/dictionary/${word.id}`}>
              Read the entry
            </Link>
          </aside>
        </div>

        <dl className="landing-numbers" aria-label="What is here today">
          <div>
            <dt>Topics listed</dt>
            <dd>{TOPICS}</dd>
          </div>
          <div>
            <dt>Topics written</dt>
            <dd>{WRITTEN}</dd>
          </div>
          <div>
            <dt>Dictionary terms</dt>
            <dd>{CURIOUS_TERMS.length}</dd>
          </div>
          <div>
            <dt>Games</dt>
            <dd>{CLASSIC_GAMES.length}</dd>
          </div>
        </dl>

        <p className="landing-foot">
          Read <Link to="/privacy">how your data is handled</Link> or the <Link to="/terms">terms</Link>.
        </p>
      </div>
    </main>
  );
}
