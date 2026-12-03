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

export default function Landing() {
  const { user, ready, backendEnabled } = useAuth();

  if (backendEnabled && ready && user) return <Navigate to="/home" replace />;

  return (
    <main className="landing">
      <div className="landing-inner">
        <Link to="/" className="landing-wordmark">
          Velora
        </Link>

        <h1>A reference book for curious people.</h1>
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
