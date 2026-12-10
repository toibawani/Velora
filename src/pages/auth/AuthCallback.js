import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import { safeReturnPath, useAuth } from '../../auth/AuthContext';
import SetupNotice from '../../components/SetupNotice';

/**
 * Where a confirmation link and a Google redirect land.
 *
 * supabase-js exchanges the code in the URL on load; the provider mirrors the
 * session. This page only waits for that and then moves on:
 *   - verified user → the page that asked for an account, or /home;
 *   - signed in but unverified → /verify-email, the only place that can resend;
 *   - nothing after a moment → a plain explanation, because a silent spinner on
 *     a failed link is the worst version of this page.
 *
 * `next` comes back from Supabase as a query parameter, so it is checked as a
 * relative path before it is used.
 */
export default function AuthCallback() {
  const { user, ready, backendEnabled } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeReturnPath(params.get('next'));
  const [waited, setWaited] = useState(false);

  useEffect(() => {
    if (!ready) return undefined;
    const timer = window.setTimeout(() => setWaited(true), 2500);
    return () => window.clearTimeout(timer);
  }, [ready]);

  useEffect(() => {
    if (!ready || !user) return;
    navigate(user.emailVerified ? next : '/verify-email', { replace: true });
  }, [ready, user, next, navigate]);

  if (!backendEnabled) return <SetupNotice />;

  const failed = ready && !user && waited;

  return (
    <AuthLayout
      title={failed ? 'That link did not work' : 'Finishing sign-in'}
      footer={
        <p className="auth-switch">
          <Link to="/login">Back to sign in</Link>
        </p>
      }
    >
      <div aria-live="polite">
        <p className="auth-note" role="status">
          {failed
            ? 'The link may have expired, or it was opened in a different browser from the one that asked for it. Ask for a new one and open it in this tab.'
            : 'Checking the link from your email. This takes a moment.'}
        </p>
        {failed ? (
          <p className="auth-switch">
            <Link to="/forgot-password">Send a new link</Link>
          </p>
        ) : null}
      </div>
    </AuthLayout>
  );
}
