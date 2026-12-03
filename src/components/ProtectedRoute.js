import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import { useAuth } from '../auth/AuthContext';
import Skeleton from './Skeleton';

/**
 * Everything behind an account.
 *
 * - While the session is being read: a skeleton, never the login page and never
 *   the protected content.
 * - Signed out: /login, remembering the page that was asked for.
 * - A build with no Supabase configuration has no accounts to check, so the
 *   local app runs. docs/AUTH.md says how to turn accounts on.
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
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  }

  return children || <Outlet />;
}

ProtectedRoute.propTypes = { children: PropTypes.node };
