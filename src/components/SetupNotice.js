import React from 'react';
import { Link } from 'react-router-dom';
import { missingBrowserConfig } from '../auth/config';
import '../styles/setup.css';

/**
 * What a build with no Supabase configuration shows instead of the app.
 *
 * Accounts are the gate, so a build that cannot run them cannot decide who
 * anyone is. Guessing "probably fine, let them in" is how a half-configured
 * deploy publishes everyone's notes, so this screen is the end of the road:
 * the protected app is not rendered, and no account form pretends to work.
 *
 * It names the variables it is missing and nothing else. There is no value on
 * this screen to leak, and it is identical in a production build.
 */
export default function SetupNotice() {
  const missing = missingBrowserConfig();

  return (
    <main className="setup-page">
      <div className="setup-inner">
        <p className="setup-wordmark">
          <Link to="/">Velora</Link>
        </p>
        <h1>Accounts aren&rsquo;t set up yet</h1>
        <p className="setup-lede">
          This build has no Supabase project to sign people in with, so it cannot tell who you are.
          Everything behind an account stays closed until that is fixed.
        </p>

        <section aria-labelledby="setup-missing">
          <h2 className="setup-label" id="setup-missing">
            Missing in .env
          </h2>
          <ul className="setup-list">
            {missing.map((name) => (
              <li key={name}>
                <code>{name}</code>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="setup-how">
          <h2 className="setup-label" id="setup-how">
            To fix it
          </h2>
          <ol className="setup-steps">
            <li>
              Copy <code>.env.example</code> to <code>.env</code> in the project root. The name
              must be exactly <code>.env</code> — a stray suffix such as{' '}
              <code>.env.local.</code> is ignored by Create React App.
            </li>
            <li>
              Fill in the two values above from your Supabase project (Project Settings &rarr; API).
            </li>
            <li>
              Stop the dev server and run <code>npm run dev</code> again. Create React App reads{' '}
              <code>.env</code> once at startup, so a browser reload will not pick it up.
            </li>
          </ol>
          <p className="setup-note">
            Setup steps, redirect URLs and the SQL migration are in <code>docs/AUTH.md</code>. The
            server-only keys never belong in a <code>REACT_APP_</code> variable.
          </p>
        </section>

        <p className="setup-foot">
          <Link to="/">Back to the front page</Link>
        </p>
      </div>
    </main>
  );
}
