import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ThemeToggle from '../components/ThemeToggle';

export default function Settings() {
  return (
    <div className="ui-page ui-page-narrow">
      <PageHeader
        trail={[{ label: 'Me', to: '/me' }, { label: 'Settings' }]}
        title="Settings"
        description="A short list, because there is not much to set."
      />

      <section className="ui-section">
        <h2 className="ui-section-title">Appearance</h2>
        <ThemeToggle />
      </section>

      <section className="ui-section">
        <h2 className="ui-section-title">Reading</h2>
        <p className="ui-note">
          Text size follows your browser. Motion is reduced automatically when your system asks for it.
        </p>
      </section>

      <section className="ui-section">
        <h2 className="ui-section-title">Your data</h2>
        <p className="ui-note">
          Progress and notes are kept on this device and, when you are signed in, copied to your account.
          {' '}
          <Link className="ui-textlink" to="/me/account">
            Account
          </Link>
        </p>
      </section>
    </div>
  );
}
