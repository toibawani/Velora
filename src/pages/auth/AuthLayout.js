import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { GoogleLogo } from '@phosphor-icons/react';
import '../../styles/auth.css';

/**
 * The frame for a public form. One column, one heading, no decoration.
 */
export default function AuthLayout({ title, description, children, footer, onGoogle }) {
  return (
    <div className="auth-page">
      <div className="auth-sheet">
        <Link to="/" className="auth-wordmark">
          Velora
        </Link>
        <h1>{title}</h1>
        {description ? <p className="auth-note">{description}</p> : null}
        {children}
        {onGoogle ? (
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
    </div>
  );
}

AuthLayout.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  children: PropTypes.node,
  footer: PropTypes.node,
  onGoogle: PropTypes.func,
};
