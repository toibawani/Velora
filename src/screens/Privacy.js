import PropTypes from 'prop-types';
import React from 'react';
import '../styles/Legal.css';

/**
 * Privacy.
 *
 * Each paragraph names something the code does today. There is no advertising
 * script, no third-party analytics endpoint configured, and no sale of data.
 * If that changes, this page changes in the same commit.
 */
Privacy.propTypes = { setScreen: PropTypes.func };

function Privacy({ setScreen }) {
  return (
    <div className="legal-screen">
      <nav className="legal-nav">
        <button className="legal-back" onClick={() => setScreen('settings')}>
          Back
        </button>
      </nav>

      <main className="legal-content">
        <div className="legal-inner">
          <h1>Privacy</h1>
          <p className="legal-date">Last updated: 5 December 2026</p>

          <section className="legal-section">
            <h2>What an account stores</h2>
            <p>
              An account holds your email address (used only to sign in and to send
              confirmation and password-reset links), a display name you choose, and the
              progress you record: which topic, which kind of activity, and the calendar
              day. Mind conversations are stored against your account so they are on every
              device you sign in from. Nothing else about you is asked for.
            </p>
            <p>
              Your name is not shown to anyone else, and nothing here is used to train a
              model. The messages you send to a Mind are sent to the model provider to
              produce a reply and are not used by VELORA for anything else.
            </p>
          </section>

          <section className="legal-section">
            <h2>What stays in this browser</h2>
            <p>
              Notes, the next-up list, game results and theme choice are kept in this
              browser under a key scoped to your account, so two accounts on one machine do
              not see each other&rsquo;s. Clearing site data removes that copy. The database
              copy of progress and Mind conversations is unaffected by clearing a browser.
            </p>
          </section>

          <section className="legal-section">
            <h2>Four events, no personal data</h2>
            <p>
              The app records four names to understand whether it is useful:
              account created, first topic finished, a topic finished, and a Mind message
              sent. An event carries the account id so a rate can be counted once per
              person, and a topic id where one applies. It does not carry a name, an email
              address, an IP address, a user agent or the content of a message. Events
              cascade with the account when it is deleted.
            </p>
          </section>

          <section className="legal-section">
            <h2>What is not collected</h2>
            <p>
              No advertising identifier, no fingerprinting, no location, no contact list,
              no microphone or camera access. There is no third-party analytics service
              configured in this deployment. There is no newsletter and no marketing email.
            </p>
          </section>

          <section className="legal-section">
            <h2>Who can read it</h2>
            <p>
              Row level security on every table means a signed-in browser can only read
              rows whose owner is its own verified account. The one server operation that
              bypasses that rule is account deletion, and it only deletes the account whose
              token it verified. The project owner can read the database through the
              Supabase dashboard, as with any hosted service.
            </p>
          </section>

          <section className="legal-section">
            <h2>Deleting it</h2>
            <p>
              Me → Account → Delete account removes the user, the profile, the Mind
              conversations, progress, notes and events by cascade. Deletion is immediate
              and cannot be undone. If you want a copy first, export what you need before
              deleting.
            </p>
          </section>

          <section className="legal-section">
            <h2>Contact</h2>
            <p>
              Questions about this page go to{' '}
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

export default Privacy;
