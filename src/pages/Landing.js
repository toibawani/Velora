import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import '../styles/landing.css';

/**
 * The public front page.
 *
 * It has one job: say what Velora is in a few sentences a stranger can read,
 * then offer the two ways in. Signed-in readers never see it — they are sent to
 * the app — and a build with no accounts configured says so instead of showing
 * two buttons that cannot work.
 */
export default function Landing() {
  const { user, ready, backendEnabled } = useAuth();

  if (backendEnabled && ready && user && user.emailVerified) {
    return <Navigate to="/home" replace />;
  }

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
          <h1 id="landing-title">A place to read slowly, and to argue with the dead.</h1>
          <p className="landing-sentence">
            Velora is a reference library for curious people. Long lessons across six fields, a
            dictionary that shows where each definition comes from, and Velora Minds — conversations
            with reconstructed historical thinkers, grounded in what they actually wrote.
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
                Open the library
              </Link>
            )}
          </div>

          {!backendEnabled ? (
            <p className="landing-note" role="status">
              Accounts are not configured in this build, so there is no sign-in yet.
            </p>
          ) : null}
        </section>

        <section className="landing-what" aria-labelledby="landing-what-title">
          <h2 className="landing-label" id="landing-what-title">
            What is inside
          </h2>
          <dl className="landing-list">
            <div>
              <dt>Learn</dt>
              <dd>
                Six fields, each drilled down to disciplines and topics, with what is written marked
                honestly against what is only planned.
              </dd>
            </div>
            <div>
              <dt>Dictionary</dt>
              <dd>
                Terms in plain language, with the source of each entry on the page instead of behind
                a login.
              </dd>
            </div>
            <div>
              <dt>Minds</dt>
              <dd>
                Talk with a reconstruction of Einstein, Newton, Darwin or Plato. Each one is built
                from a dossier of their writings, says what it does not know, and is labelled as a
                reconstruction rather than the person.
              </dd>
            </div>
            <div>
              <dt>Practice</dt>
              <dd>Games and small simulations built over the material, not beside it.</dd>
            </div>
          </dl>
        </section>

        <section className="landing-what" aria-labelledby="landing-account-title">
          <h2 className="landing-label" id="landing-account-title">
            What an account does
          </h2>
          <p className="landing-note">
            An account keeps your progress, notes, next-up list and Mind conversations with you
            across devices. Your email is used to sign in and to send the confirmation and reset
            links, and nothing else.
          </p>
        </section>

        <footer className="landing-foot">
          <p>
            Read <Link to="/privacy">how your data is handled</Link> or the{' '}
            <Link to="/terms">terms</Link>.
          </p>
        </footer>
      </div>
    </main>
  );
}
