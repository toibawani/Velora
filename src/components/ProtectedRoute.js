import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import { useAuth } from '../auth/AuthContext';
import SetupNotice from './SetupNotice';
import Skeleton from './Skeleton';

/**
 * Everything behind an account: Learn, Dictionary, Minds, Practice, Me.
 *
 * Four states, in this order, so nothing is ever shown to the wrong person:
 *   0. no Supabase configuration at all → the setup screen. This build cannot
 *      tell who anyone is, so it shows nothing behind the gate. It does not
 *      fall through to the app: an unlocked local build is exactly how a
 *      half-configured deploy exposes someone else's notes.
 *   1. the session is still being read → a skeleton, not the login page;
 *   2. no user → /login, remembering the page that was asked for;
 *   3. a user whose email is not confirmed → /verify-email, the only screen
 *      that may resend the link.
 */
export default function ProtectedRoute({ children }) {
  const { user, ready, backendEnabled } = useAuth();
  const location = useLocation();

  if (!backendEnabled) return <SetupNotice />;

  if (!ready) {
    return (
      <div className="ui-page">
        <Skeleton lines={3} label="Checking your session" />
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    );
  }

  if (!user.emailVerified) {
    return <Navigate to="/verify-email" replace state={{ email: user.email }} />;
  }

  return children || <Outlet />;
}

ProtectedRoute.propTypes = { children: PropTypes.node };
