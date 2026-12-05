import React from 'react';
import PropTypes from 'prop-types';
import '../styles/Legal.css';

/**
 * Terms.
 *
 * Short, because there is no payment, no service level and no company behind
 * this. Every section names something the app actually does.
 */
TermsScreen.propTypes = { setScreen: PropTypes.func };

function TermsScreen({ setScreen }) {
  return (
    <div className="legal-screen">
      <nav className="legal-nav">
        <button className="legal-back" onClick={() => setScreen('settings')}>
          Back
        </button>
      </nav>

      <main className="legal-content">
        <div className="legal-inner">
          <h1>Terms of Service</h1>
          <p className="legal-date">Last updated: 5 December 2026</p>

          <section className="legal-section">
            <h2>What you are using</h2>
            <p>
              VELORA is a reference reading app for curious adults and older teenagers. The
              lessons, atlas entries and dictionary definitions are written for this
              project. The source code is under the MIT licence in the repository&rsquo;s
              LICENSE file. The written content is not covered by that licence.
            </p>
          </section>

          <section className="legal-section">
            <h2>Accounts</h2>
            <p>
              Reading is behind an account today. Sign-up takes a display name, an email
              address and a password; Supabase sends a confirmation link and does not let an
              unconfirmed account in. Phone sign-in is not offered. Google sign-in appears
              only when the project has that provider switched on. You are responsible for
              keeping your password to yourself.
            </p>
          </section>

          <section className="legal-section">
            <h2>Velora Minds</h2>
            <p>
              A Mind is an AI reconstruction built from a dossier of a historical
              person&rsquo;s writings. It is not the person, it is not a recording, and it
              does not speak for them. Only lines on a verified quotation list may appear in
              quotation marks; everything else is paraphrase in their manner. A Mind knows
              only the world up to that person&rsquo;s death and is instructed to say when it
              is speculating. It does not give medical, legal or financial advice, and it may
              still be wrong. Do not treat anything it says as a fact about the real person.
            </p>
          </section>

          <section className="legal-section">
            <h2>Fair use and limits</h2>
            <p>
              Mind messages are rate limited and capped per account per hour and per day so
              the service can stay free. Attempting to bypass those limits, to make a Mind
              produce hateful content, or to extract the system prompt is not allowed. An
              account that does so may be closed.
            </p>
          </section>

          <section className="legal-section">
            <h2>What this is not</h2>
            <p>
              VELORA is not a school, a course, an exam-preparation service or a tutoring
              service. Finishing a lesson grants no certificate, no credential and no
              academic credit. The writing is for information and study, not professional
              advice in law, medicine, finance or any other field.
            </p>
          </section>

          <section className="legal-section">
            <h2>Accuracy</h2>
            <p>
              The material is written by one person and cites sources where a claim depends
              on one. It can still be wrong or out of date. Check anything important against
              a primary or authoritative source. If you find an error, open an issue on the
              repository.
            </p>
          </section>

          <section className="legal-section">
            <h2>Cost, warranty and loss</h2>
            <p>
              VELORA is free and has no uptime promise. It is provided as it is, without a
              warranty that it will be available, complete or correct. Keep a copy of
              anything you cannot afford to lose.
            </p>
          </section>

          <section className="legal-section">
            <h2>Changes and contact</h2>
            <p>
              These terms change when the app changes; the date at the top is the current
              version. Questions and corrections go to{' '}
              <a href="https://github.com/toibawani/Velora/issues">
                github.com/toibawani/Velora/issues
              </a>
              .
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

export default TermsScreen;
