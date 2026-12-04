import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import { useAuth } from '../auth/AuthContext';
import Skeleton from './Skeleton';

/**
 * Everything behind an account: Learn, Dictionary, Minds, Practice, Me.
 *
 * Three states, in this order, so nothing is ever shown to the wrong person:
 *   1. the session is still being read → a skeleton, not the login page;
 *   2. no user → /login, remembering the page that was asked for;
 *   3. a user whose email is not confirmed → /verify-email, which is the only
 *      screen that may resend the link.
 *
 * A build with no Supabase configuration has no accounts to check, so the local
 * app runs and says so in the shell. See README.md.
 */
export default function ProtectedRoute({ children }) {
  const { user, ready, backendEnabled } = useAuth();
  const location = useLocation();

  if (backendEnabled && !ready) {
    return (
      <div className="ui-page">
        <Skeleton lines={3} label="Checking your session" />
      </div>
    );
  }

  if (backendEnabled && !user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    );
  }

  if (backendEnabled && user && !user.emailVerified) {
    return <Navigate to="/verify-email" replace state={{ email: user.email }} />;
  }

  return children || <Outlet />;
}

ProtectedRoute.propTypes = { children: PropTypes.node };
