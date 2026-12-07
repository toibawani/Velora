import React from 'react';
import PropTypes from 'prop-types';
import '../styles/Legal.css';

/**
 * Terms.
 *
 * Short and plain, because there is no payment, no service level and no company
 * behind this. Each section states a thing the app actually does; the limits
 * named here are the ones the server code enforces.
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
          <h1>Terms</h1>
          <p className="legal-date">Last updated: 7 December 2026</p>

          <p className="legal-lede">
            VELORA is a reading app: written topics, a dictionary, and conversations with
            historical figures reconstructed from their own words. It is free, it is built by
            one person, and it has no company behind it. These are the few things worth
            agreeing to before you use it.
          </p>

          <section className="legal-section">
            <h2>Reading it</h2>
            <p>
              The lessons, atlas entries, dictionary definitions and deep reads are written for
              this project. The source code is under the MIT licence in the repository&rsquo;s
              LICENSE file; the written content is not covered by that licence and is not
              offered for republication. Quote it with a link back and it is fine.
            </p>
          </section>

          <section className="legal-section">
            <h2>Your account</h2>
            <p>
              Reading is behind an account. Signing up takes a display name, an email address
              and a password. Supabase sends a confirmation link and will not let an
              unconfirmed account in; it also handles password resets. Phone sign-in is not
              offered at all. Google sign-in appears only when the project has that provider
              switched on. Keep your password to yourself — anyone with it has your notes.
            </p>
          </section>

          <section className="legal-section">
            <h2>What a Mind is, and is not</h2>
            <p>
              A Mind is a language model given a dossier of one person&rsquo;s writings, life
              and ideas. It is not that person, it is not a recording, and it does not speak
              for them. Only lines on a verified quotation list may appear in quotation marks;
              everything else is a reconstruction in their manner and is labelled as one where
              the app can tell. A Mind knows the world only up to that person&rsquo;s death and
              is instructed to say when it is guessing. It is not a source, and it is not a
              substitute for reading the actual text — the sources panel under each reply is
              where to go next.
            </p>
            <p>
              Nothing a Mind says is medical, legal or financial advice. Do not rely on it for
              a decision that matters.
            </p>
          </section>

          <section className="legal-section">
            <h2>Limits, and why they exist</h2>
            <p>
              Every model call costs money, so the server caps Mind messages per account: a
              short-window burst limit, plus an hourly and a daily ceiling. Hitting one is a
              message on screen with a wait time, not a silent failure. Trying to get around
              the cap, to make a Mind produce hateful content, or to extract its instructions
              is not allowed, and an account that does it can be closed.
            </p>
          </section>

          <section className="legal-section">
            <h2>What this is not</h2>
            <p>
              It is not a school, a course, an exam service or a tutor. Finishing a lesson
              grants no certificate, no credential and no academic credit. The writing is for
              curiosity and study, not professional advice in law, medicine, finance or any
              other field.
            </p>
          </section>

          <section className="legal-section">
            <h2>Being wrong</h2>
            <p>
              The material is written by one person and cites a source wherever a claim depends
              on one. It can still be wrong, out of date, or missing the disagreement that
              experts have about it. Where the evidence is contested the page says so. Check
              anything important against a primary source, and open an issue if you find an
              error.
            </p>
          </section>

          <section className="legal-section">
            <h2>Availability and cost</h2>
            <p>
              It is free and there is no uptime promise. The model provider can be slow or
              down, and a Mind reply can fail; the app keeps a failed message on screen with a
              retry so you do not have to type it again. Keep your own copy of anything you
              cannot afford to lose. The service is provided as it is, without a warranty that
              it will be available, complete or correct.
            </p>
          </section>

          <section className="legal-section">
            <h2>Changes</h2>
            <p>
              These terms change when the app changes, and the date at the top is the current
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
