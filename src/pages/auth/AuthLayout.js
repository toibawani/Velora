import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { GoogleLogo } from '@phosphor-icons/react';
import { useAuth } from '../../auth/AuthContext';
import '../../styles/Auth.css';

/**
 * The frame for a public account page.
 *
 * One centred column, one heading, one action. No illustration, no second
 * column of marketing, no gradient. The same frame serves sign in, sign up,
 * check your email, forgot and reset so moving between them does not move the
 * page under the reader's hands.
 */
export default function AuthLayout({ title, description, children, footer, onGoogle }) {
  const { backendReachable, projectHost, googleEnabled } = useAuth();

  return (
    <main className="auth-page">
      <div className="auth-panel">
        <Link to="/" className="auth-wordmark">
          Velora
        </Link>
        <h1 className="auth-title">{title}</h1>
        {description ? <p className="auth-lede">{description}</p> : null}
        {backendReachable === false ? (
          <p className="auth-notice" role="status">
            This page is talking to <code>{projectHost}</code>, which did not answer. If that
            project was deleted or paused, put a live project&rsquo;s URL and publishable key in{' '}
            <code>.env</code> and restart <code>npm run dev</code>.
          </p>
        ) : null}
        {children}
        {/* Only a provider that is definitely on gets a button. When the
            project reports it off there is no button and no notice: a disabled
            provider is our configuration, not something a reader must solve. */}
        {onGoogle && googleEnabled === true ? (
          <>
            <div className="auth-divide" aria-hidden="true">
              or
            </div>
            <button type="button" className="ui-btn ui-btn-secondary auth-google" onClick={onGoogle}>
              <GoogleLogo size={20} weight="regular" aria-hidden="true" />
              Continue with Google
            </button>
          </>
        ) : null}
        {footer}
      </div>
    </main>
  );
}

AuthLayout.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  children: PropTypes.node,
  footer: PropTypes.node,
  onGoogle: PropTypes.func,
};
