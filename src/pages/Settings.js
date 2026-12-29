import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import TextSizeToggle from '../components/TextSizeToggle';
import ThemeToggle from '../components/ThemeToggle';
import { useAuth } from '../auth/AuthContext';
import { syntheticAllowed, setSyntheticAllowed } from '../languages/tutor/audio';
import { isFeatureEnabled } from '../config/features';

/**
 * Settings.
 *
 * Three sections, each one a thing you can change here: the theme, the reading
 * size, and which account this browser is signed in as. Nothing on this page is
 * an announcement of a default you cannot alter, and nothing is a second copy of
 * a page that already exists — Account is linked, not repeated.
 */
export default function Settings() {
  const { user } = useAuth();
  const [synthetic, setSynthetic] = useState(() => syntheticAllowed());

  return (
    <div className="ui-page ui-page-narrow">
      <PageHeader
        trail={[{ label: 'Me', to: '/me' }, { label: 'Settings' }]}
        title="Settings"
        description="Three settings, and where the rest of your account lives."
      />

      <section className="ui-section">
        <h2 className="ui-section-title">Theme</h2>
        <ThemeToggle />
        <p className="ui-note">Follow the system, or pick light or dark and keep it.</p>
      </section>

      <section className="ui-section">
        <h2 className="ui-section-title">Reading size</h2>
        <TextSizeToggle />
        <p className="ui-note">
          Scales every page, including the reading view. Your browser&rsquo;s own zoom still
          works on top of it.
        </p>
      </section>

      {isFeatureEnabled('languages') ? (
        <section className="ui-section">
          <h2 className="ui-section-title">Persian audio</h2>
          <label className="ui-check">
            <input
              type="checkbox"
              checked={synthetic}
              onChange={(event) => {
                setSynthetic(event.target.checked);
                setSyntheticAllowed(event.target.checked);
              }}
            />
            <span>Use unchecked synthetic audio (testing only)</span>
          </label>
          <p className="ui-note">
            Off by default. The Persian course plays only recordings a Persian speaker has
            approved. The synthetic clips were made by a machine and nobody has heard them;
            turn this on only to test the player, never to learn from.
          </p>
        </section>
      ) : null}

      <section className="ui-section">
        <h2 className="ui-section-title">Account</h2>
        {user ? (
          <>
            <p className="ui-note">
              Signed in as <strong>{user.email}</strong>. Your name, email, password and the
              deletion of this account are on the{' '}
              <Link className="ui-textlink" to="/me/account">
                account page
              </Link>
              , which is also where signing out lives.
            </p>
            <p className="ui-note">
              What is stored on this device: a copy of your progress, notes, reading list, game
              results and theme. What is stored in your account: the same things, plus Mind
              conversations. The{' '}
              <Link className="ui-textlink" to="/privacy">
                privacy page
              </Link>{' '}
              names each table.
            </p>
          </>
        ) : (
          <p className="ui-note">
            <Link className="ui-textlink" to="/login">
              Sign in
            </Link>{' '}
            to keep progress across devices.
          </p>
        )}
      </section>
    </div>
  );
}
