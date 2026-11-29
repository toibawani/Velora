import PropTypes from 'prop-types';
import React from 'react';
import {
  DATA_RIGHTS,
  GRACE_PERIOD_DAYS,
  NOTICE_PURPOSES,
  POLICY_UPDATED,
  POLICY_VERSION,
  grievanceContact,
} from '../backend/dpdp';
import { isOptedIn } from '../utils/siteAnalytics';
import { KEYS, KEY_PREFIX, describeStoredKey } from '../utils/storage';
import '../styles/Legal.css';

/**
 * Privacy screen.
 *
 * Every sentence here is checked against what the code does, and three of the
 * lists are generated rather than written: the localStorage inventory comes
 * from the key registry in utils/storage.js, and the consent purposes and the
 * rights come from src/backend/dpdp.js, the same module the account form
 * renders. A key or a purpose added without a description therefore appears
 * here and fails the provenance/policy tests, instead of quietly being left out
 * of the page that is supposed to disclose it.
 *
 * What is deliberately absent: a company name, an officer, a postal address and
 * a grievance email. Those are deployment configuration, and when they are
 * unset the grievance section says so rather than printing something that looks
 * real.
 */

Privacy.propTypes = { setScreen: PropTypes.shape({ setScreen: PropTypes.func }) };

/** The keys this build can write, minus the prefix constant itself. */
const STORED_KEYS = Object.values(KEYS).filter(
  (value) => typeof value === 'string' && value !== KEY_PREFIX && !value.endsWith('PREFIX'),
);

function Privacy({ setScreen }) {
  const optedIn = isOptedIn();
  const grievance = grievanceContact();

  return (
    <div className="legal-screen">
      <nav className="legal-nav">
        <button className="legal-back" onClick={() => setScreen('settings')}>
          Back to Settings
        </button>
      </nav>

      <main className="legal-content">
        <div className="legal-inner">
          <h1>Privacy</h1>
          <p className="legal-date">Last updated: {POLICY_UPDATED} · notice {POLICY_VERSION}</p>

          <section className="legal-section">
            <h2>What this page is</h2>
            <p>
              This is the account of what VELORA holds, why, and for how long, written against the
              Digital Personal Data Protection Act 2023 and the DPDP Rules 2025. It is also the
              notice the account form shows: the purposes below are rendered from the same module,
              so what you agree to here is what the code records.
            </p>
            <p>
              Reading is free of all of it. Nothing below happens unless you ask for a sign-in link,
              and an account is optional.
            </p>
          </section>

          <section className="legal-section">
            <h2>What is stored in this browser</h2>
            <p>
              These are the keys this build can write to localStorage. The list is generated from the
              key registry in{' '}
              <code>src/utils/storage.js</code>, so it grows when the code grows:
            </p>
            <ul>
              {STORED_KEYS.map((key) => (
                <li key={key}>
                  <strong>{describeStoredKey(key)}</strong> <code>{key}</code>
                </li>
              ))}
            </ul>
            <p>
              They hold your name, notes, saved lessons, questions, review schedule, game results,
              preferred theme, the explanation drafts you have not submitted, and the consent record
              described below. They are not uploaded, and clearing site data deletes them. The only
              copy is the one you make yourself in Settings.
            </p>
          </section>

          <section className="legal-section">
            <h2>The notice you agree to before an account</h2>
            <p>
              The account form shows each purpose as its own item with what it collects, why, and
              how long it is kept. Every box starts unticked. Only the first is required, and the
              form refuses to send a link until it is ticked, because a link cannot be sent without
              an address.
            </p>
            <ul>
              {NOTICE_PURPOSES.map((purpose) => (
                <li key={purpose.id}>
                  <strong>{purpose.label.en}</strong>{' '}
                  {purpose.required ? '(required for an account)' : '(optional, unticked by default)'}
                  <br />
                  Data: {purpose.data.en.join(', ')}.
                  <br />
                  Why: {purpose.purpose.en}
                  <br />
                  Kept: {purpose.retention.en}
                </li>
              ))}
            </ul>
            <p>
              Your answers are saved in this browser before the address is sent, because the email
              is processed before a session exists, and uploaded on the first signed-in render. The
              stored rows are append-only: withdrawing a purpose writes a new row that says so
              instead of editing the old one, so the history of what you agreed to stays readable.
            </p>
          </section>

          <section className="legal-section">
            <h2>Your rights</h2>
            <ul>
              {DATA_RIGHTS.map((right) => (
                <li key={right.id}>
                  <strong>{right.label}</strong> — {right.detail}
                </li>
              ))}
            </ul>
            <p>
              A request is answered within the time the Rules set, and nothing here is charged for.
            </p>
          </section>

          <section className="legal-section">
            <h2>Deleting your account</h2>
            <p>
              Settings → Account takes a deletion request and starts a {GRACE_PERIOD_DAYS}-day wait.
              The wait is a grace period, not a delay for its own sake: a link opened by mistake, or
              a decision made in frustration, can be cancelled in the same panel until it ends. You
              confirm with a typed phrase, so a stray click cannot start it.
            </p>
            <p>
              When the wait ends, a scheduled database function deletes the account&apos;s rows:
              progress, explanations, the profile and the consent records. What remains is one audit
              row recording when the request was made, when it completed and how many rows went. It
              holds no email address, no display name and no content, and nothing in it can be
              reversed into who you were.
            </p>
            <p>
              One step sits outside the database. The sign-in record, which is the email address
              itself, lives in the authentication schema; a user&apos;s own database privileges
              cannot delete it, on purpose. The operator removes it with the provider&apos;s admin
              API as part of the same runbook, and the audit row is where that step is recorded. If
              you export your data first, the file is yours and is not affected by the deletion.
            </p>
          </section>

          <section className="legal-section">
            <h2>How long each record is kept</h2>
            <ul>
              <li>Consent records: until the account is erased. They are the evidence that consent existed, so withdrawal adds a row rather than removing one.</li>
              <li>Progress events: until you withdraw the progress purpose or erase the account.</li>
              <li>Explanations you submit: until the account is erased. An approved one is shown to other readers without your address.</li>
              <li>Deletion audit rows: 24 months, then removed by <code>purge_expired_records</code>.</li>
              <li>Security audit rows: 12 months, removed by the same function.</li>
              <li>Breach records: kept for as long as needed to answer the Data Protection Board; they have no automatic expiry.</li>
              <li>Anything in localStorage: until you clear it in Settings or in the browser.</li>
            </ul>
            <p>
              There is no dormant-account sweep. An account that is never signed into again stays
              until you erase it; the notice says so rather than promising a timeout that does not
              exist.
            </p>
          </section>

          <section className="legal-section">
            <h2>What is sent, and only after you sign in</h2>
            <p>
              An account lives in Settings. Nothing below happens until you ask for a sign-in link
              and open it. Every lesson, game, simulation and dictionary entry works without one.
            </p>
            <p>Once you are signed in, three things can leave this browser:</p>
            <ul>
              <li>
                progress events, as a topic, a kind and a calendar day: that a topic&apos;s lesson
                was read, and on which day. No minutes, no scores, no answers, no notes.
              </li>
              <li>
                an explanation you write into the explain-it-back box and then submit. It carries
                the topic it belongs to, so it can be reviewed before anyone else reads it.
                Submitting is its own button.
              </li>
              <li>
                the email address you typed to receive the sign-in link. It is the login. It is not
                used for anything else and there is no newsletter.
              </li>
            </ul>
            <p>
              Everything else stays in the browser: notes, questions, study minutes, review
              schedules, game results and the analytics on the Learn screen. Signing out stops the
              sending immediately; the local copy is untouched.
            </p>
          </section>

          <section className="legal-section">
            <h2>The one thing that can leave without an account</h2>
            <p>
              External analytics is a single opt-in switch in Settings. It is off by default. A
              beacon is only sent when that switch is on <strong>and</strong> whoever deployed this
              build has configured a GoatCounter address. In this deployment the address is blank,
              so switching it on currently sends nothing at all.
            </p>
            <p>When both conditions are met, the app sends:</p>
            <ul>
              <li>which screen you opened, by route name</li>
              <li>which Atlas field or topic you selected, with its title and subject</li>
              <li>which lesson you started or finished, with its title and subject</li>
              <li>the id of a game you completed</li>
              <li>the theme you chose</li>
              <li>an aggregate count of return visits within seven days</li>
            </ul>
            <p>
              There are no cookies, no fingerprinting, no advertising identifier and no name
              attached to any of it. The numbers are aggregated by GoatCounter, not by VELORA. Notes
              and questions are never sent: they stay in this browser.
            </p>
          </section>

          <section className="legal-section">
            <h2>What the numbers cannot tell anyone</h2>
            <p>Even when analytics is on, it cannot show:</p>
            <ul>
              <li>who you are, or whether two visits belong to the same person</li>
              <li>what you read inside a lesson, or which parts you skipped</li>
              <li>whether you understood a lesson, only that you reached its end</li>
              <li>anything you typed: a name, a note, a question or an explanation</li>
              <li>your location, your device model, or anything that could fingerprint you</li>
              <li>what you do outside this app</li>
            </ul>
            <p>
              It also cannot tell whether you learned anything. Nothing in this app measures
              understanding, and no score here claims to.
            </p>
          </section>

          <section className="legal-section">
            <h2>Control</h2>
            <p>
              External analytics is currently <strong>{optedIn ? 'on' : 'off'}</strong> for this
              browser. You can change it in Settings. Turning it off stops every beacon
              immediately. Nothing already sent can be linked back to this device, because nothing
              identifying was ever sent.
            </p>
          </section>

          <section className="legal-section">
            <h2>Grievance, and the Data Protection Board</h2>
            {grievance ? (
              <p>
                Write to <a href={`mailto:${grievance}`}>{grievance}</a> about anything on this
                page: a request you made, a record you think is wrong, or a decision you want
                reviewed.
              </p>
            ) : (
              <p>
                No grievance address is configured for this deployment, so one is not printed here:
                an address that does not exist is worse than a visible gap. Whoever runs this build
                sets <code>REACT_APP_GRIEVANCE_EMAIL</code> to publish a route.
              </p>
            )}
            <p>
              If a complaint is not resolved, the Act gives you the right to complain to the Data
              Protection Board of India. A personal-data breach is intimated to the Board without
              delay, in more detail within 72 hours, and to each affected person without delay, with
              what happened, what it means for them, what was done, what they can do, and who to
              contact.
            </p>
          </section>

          <section className="legal-section">
            <h2>Changes to this notice</h2>
            <p>
              The notice is versioned. The version above is the one stored with every consent
              record, so a later change can be told apart from the text you agreed to, and a stale
              record is refused rather than read as agreement to wording you never saw.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Privacy;
