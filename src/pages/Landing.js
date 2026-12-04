import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import '../styles/landing.css';

/**
 * The public front page.
 *
 * It has one job: say what Velora is in a few sentences a stranger can read,
 * then offer both ways in — Create account and Sign in — in the header and in
 * the hero. A page that only offers "open the library" is a page with no way to
 * get an account, which is what this used to be.
 *
 * Signed-in readers never see it. A build with no accounts configured still
 * renders it, because the explanation is useful, but the two buttons lead to
 * the setup screen rather than to a form that cannot work.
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
          <nav className="landing-nav" aria-label="Account">
            <Link className="landing-nav-signin" to="/login">
              Sign in
            </Link>
            <Link className="ui-btn ui-btn-primary landing-nav-cta" to="/signup">
              Create account
            </Link>
          </nav>
        </header>

        <section className="landing-hero" aria-labelledby="landing-title">
          <h1 id="landing-title">A place to read slowly, and to think for yourself.</h1>
          <p className="landing-sentence">
            Velora is a reference library for curious people. Long lessons across six fields, a
            dictionary that shows where each definition comes from, and Velora Minds — conversations
            with reconstructions of historical thinkers, grounded in what they actually wrote.
          </p>

          <div className="landing-actions">
            <Link className="ui-btn ui-btn-primary" to="/signup">
              Create account
            </Link>
            <Link className="ui-btn ui-btn-secondary" to="/login">
              Sign in
            </Link>
          </div>

          {!backendEnabled ? (
            <p className="landing-note" role="status">
              Accounts are not configured in this build yet, so the two links above open a setup
              screen instead of a form.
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
                A conversation with a reconstruction of Einstein, Newton, Darwin or Plato. Each is
                built from a dossier of their writings, says what it does not know, and is labelled
                as a reconstruction rather than the person.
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
