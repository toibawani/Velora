import React from 'react';
import PropTypes from 'prop-types';
import { GRACE_PERIOD_DAYS, POLICY_UPDATED } from '../backend/dpdp';
import '../styles/Legal.css';

/**
 * Terms screen.
 *
 * Short on purpose. There is no payment, no service level and no company behind
 * this, so most of a standard terms document would describe obligations that do
 * not exist here. Each section below names something the code actually does.
 */

TermsScreen.propTypes = { setScreen: PropTypes.shape({ "setScreen": PropTypes.func }) };

function TermsScreen({ setScreen }) {
  return (
    <div className="legal-screen">
      <nav className="legal-nav">
        <button className="legal-back" onClick={() => setScreen('settings')}>
          Back to Settings
        </button>
      </nav>

      <main className="legal-content">
        <div className="legal-inner">
          <h1>Terms of Service</h1>
          <p className="legal-date">Last updated: {POLICY_UPDATED}</p>

          <section className="legal-section">
            <h2>What you are using</h2>
            <p>
              VELORA is a free reference book that runs in your browser. The
              lessons, Atlas entries and dictionary definitions are written for
              this project. The source code is under the MIT licence in the
              repository&apos;s LICENSE file, which means you may reuse the code
              under those terms. The written content is not covered by that
              licence.
            </p>
          </section>

          <section className="legal-section">
            <h2>Reading without an account, and what an account adds</h2>
            <p>
              Every lesson, game and simulation works without an account, and
              nothing is asked for on the way in beyond a display name that stays
              in this browser. An account is optional and lives in Settings. You
              sign in with a link sent to an email address, and that address is
              used for the link and nothing else. Signing in copies progress
              between your devices; it does not upload your notes, questions or
              study minutes.
            </p>
            <p>
              Creating an account is the one place where you are asked to agree
              to something. Before the sign-in link is requested, Settings shows
              the notice from{' '}
              <a href="https://github.com/toibawani/Velora/blob/main/src/backend/dpdp.js">
                src/backend/dpdp.js
              </a>{' '}
              as separate purposes, each with what it collects, why and how long
              it is kept. Every box starts unticked, and the one that sends the
              link cannot be submitted until you tick it. Your answers are saved
              in this browser first, because the email address is processed
              before any session exists, and are uploaded on the first signed-in
              render. Withdrawing a purpose later records a new event; it does not
              rewrite the old one, so the history stays readable.
            </p>
            <p>
              Signed out, everything you write is stored in this
              browser&apos;s localStorage. Clearing site data deletes it,
              switching browsers leaves it behind, and no one, including the
              author, can recover it.
            </p>
          </section>

          <section className="legal-section">
            <h2>Ending your account</h2>
            <p>
              Settings takes a deletion request, and it starts a {GRACE_PERIOD_DAYS}
              -day wait rather than deleting at once. The wait is deliberate: a
              link opened by mistake, or a request made in anger, can be cancelled
              in the same panel. You confirm with a typed phrase, and the request
              is cancellable until the wait ends.
            </p>
            <p>
              When the wait ends, a scheduled database function deletes the
              account&apos;s rows. What remains is a single audit row: when the
              request was made, when it completed, and a one-way hash of the typed
              phrase. It holds no email address, no display name and no content,
              and nothing can be recovered from it. The sign-in record itself, the
              email address, sits in the authentication schema, which a
              user&apos;s own database privileges cannot delete; the operator
              removes it with the provider&apos;s admin API as part of the same
              runbook, and the audit row is where that step is recorded.
            </p>
          </section>

          <section className="legal-section">
            <h2>Explanations you submit</h2>
            <p>
              If you submit an explanation, it is reviewed before it can appear
              to anyone else. I may publish it, edit nothing in it but reject it,
              or remove it later. Do not submit anything you would not want read
              by a stranger, and do not include personal details. Anyone can
              report a published explanation, and reports are reviewed the same
              way. Submitting is rate limited so one account cannot fill the
              queue.
            </p>
          </section>

          <section className="legal-section">
            <h2>Optional analytics</h2>
            <p>
              A second outbound path is possible: the anonymous usage beacon
              described on the Privacy page. It is off unless you switch it on,
              and it also needs an endpoint configured by whoever deployed this
              build. In this deployment no endpoint is configured, so nothing is
              sent even when the switch is on.
            </p>
          </section>

          <section className="legal-section">
            <h2>What this is not</h2>
            <p>
              VELORA is not a school, a course or a tutoring service. Finishing a
              lesson grants no certificate, no credential and no academic credit.
              The writing is for information and study, not professional advice
              in law, medicine, finance or any other field.
            </p>
          </section>

          <section className="legal-section">
            <h2>Accuracy</h2>
            <p>
              The material is written by one person and cites sources where a
              claim depends on one, especially in the dictionary. It can still be
              wrong or out of date, and scientific and historical understanding
              changes. Check anything important against a primary or authoritative
              source. If you find an error, open an issue on the repository.
            </p>
          </section>

          <section className="legal-section">
            <h2>Cost, warranty and loss</h2>
            <p>
              VELORA is free and has no uptime promise. It is provided as it is,
              without a warranty that it will be available, complete or correct.
              If the app is wrong, or if clearing your browser loses your notes
              and progress, the author is not liable for what follows. Keep a copy
              of anything you cannot afford to lose.
            </p>
          </section>

          <section className="legal-section">
            <h2>Changes</h2>
            <p>
              These terms can change when the app changes. The date at the top of
              this page is the date of the current version. Continuing to use the
              app after a change means the new text applies.
            </p>
          </section>

          <section className="legal-section">
            <h2>Contact</h2>
            <p>
              Questions and corrections go to the issue tracker at{' '}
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
