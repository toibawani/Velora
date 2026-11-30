import PropTypes from 'prop-types';
import React from 'react';
import AccountSection from '../components/AccountSection';
import { backendEnabled } from '../backend/supabaseClient';
import { POLICY_UPDATED } from '../backend/dpdp';
import '../styles/Settings.css';
import '../styles/Account.css';

/**
 * The account screen.
 *
 * The account controls existed inside Settings, which made them correct and
 * almost impossible to find: a reader looking for "sign in" looked at the
 * drawer, saw Settings, and had no reason to open it. This page is the
 * destination the drawer points at, and it is reachable signed out so the
 * sign-in form is one click from anywhere.
 *
 * When the build has no Supabase project configured, the screen says so plainly
 * and names the two variables — names only, never values — rather than showing a
 * disabled form with no explanation.
 */

Account.propTypes = { setScreen: PropTypes.func.isRequired };

function Account({ setScreen }) {
  return (
    <div className="acct-screen">
      <main className="acct-main">
        <header className="acct-head">
          <p className="acct-kicker">Optional</p>
          <h1>Account</h1>
          <p className="acct-standfirst">
            Reading, lessons, games, the dictionary and the dossiers all work without one. An account
            exists so progress can follow you to another device, so an explanation can be reviewed
            before anyone reads it, and so you can ask for a copy of your data or have it deleted.
          </p>
          <p className="acct-meta">Notice version {POLICY_UPDATED}</p>
        </header>

        {!backendEnabled && (
          <section className="acct-setup" aria-labelledby="acct-setup-h">
            <h2 id="acct-setup-h">This build has no account backend configured</h2>
            <p>
              Accounts need a Supabase project. Whoever deploys this build sets{' '}
              <code>REACT_APP_SUPABASE_URL</code> and <code>REACT_APP_SUPABASE_ANON_KEY</code> at build
              time; the publishable key is designed to be public and grants nothing by itself, because
              every table is protected by row-level security. With neither set, the app makes no
              network calls at all, which is the promise the rest of the site is built on.
            </p>
            <p>
              The database schema, the consent record, the export and the deletion flow are all in the
              repository and are documented in <code>docs/DPDP.md</code>; this screen is what they look
              like once the two variables exist.
            </p>
          </section>
        )}

        <AccountSection onNavigate={setScreen} />

        <section className="acct-read" aria-labelledby="acct-read-h">
          <h2 id="acct-read-h">Before you enter an address</h2>
          <p>
            The form above shows the notice first: each purpose, the data it collects, why, and how
            long it is kept. Nothing is ticked in advance, and the link cannot be sent until the one
            required purpose is ticked. Your answers are stored in this browser before the address is
            sent, then attached to the account when you open the link.
          </p>
          <p>
            <button type="button" className="acct-link" onClick={() => setScreen('privacy')}>
              Read the privacy notice
            </button>{' '}
            <button type="button" className="acct-link" onClick={() => setScreen('terms')}>
              Read the terms
            </button>
          </p>
        </section>
      </main>
    </div>
  );
}

export default Account;
