import React, { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import { AUTH_ERROR, authOrigin, useAuth } from '../../auth/AuthContext';
import SetupNotice from '../../components/SetupNotice';

const COOLDOWN_SECONDS = 60;

/**
 * The gate between signing up and using the app.
 *
 * Nothing here grants access: the confirmation link lands on /auth/callback,
 * which exchanges the code, and only then does ProtectedRoute let a verified
 * user past. This page exists to say what happened and to offer one resend.
 *
 * The resend button counts down for a minute so a person clicking it in a
 * panic cannot burn the project's hourly email allowance in ten seconds, and
 * the countdown is announced politely rather than once per second.
 */
export default function VerifyEmail() {
  const { user, ready, backendEnabled, resendVerification, signOut } = useAuth();
  const location = useLocation();
  const email = location.state?.email || user?.email || '';
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState(null);
  const [error, setError] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const timerRef = useRef(null);

  // The confirmation link is built from this origin, so this is the address a
  // reader will see in their email. A loopback address only exists on the
  // machine running the app; saying so here prevents the phone dead end.
  const linkOrigin = authOrigin();
  let linkHost = '';
  let loopback = false;
  try {
    const parsed = new URL(linkOrigin);
    linkHost = parsed.host;
    loopback = ['localhost', '127.0.0.1', '::1', '[::1]'].includes(parsed.hostname);
  } catch {
    // No usable origin (server render, malformed config): say nothing extra.
  }

  useEffect(() => {
    if (secondsLeft <= 0) return undefined;
    timerRef.current = window.setTimeout(() => setSecondsLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(timerRef.current);
  }, [secondsLeft]);

  if (!backendEnabled) return <SetupNotice />;

  if (ready && user?.emailVerified) return <Navigate to="/home" replace />;

  const resend = async () => {
    if (!email || pending || secondsLeft > 0) return;
    setPending(true);
    setError(null);
    setStatus(null);
    try {
      await resendVerification(email);
      setStatus('Another link is on its way. It can take a minute to arrive.');
      setSecondsLeft(COOLDOWN_SECONDS);
    } catch (requestError) {
      if (requestError?.code === AUTH_ERROR.RATE_LIMITED) {
        setError('Too many emails from this connection. Wait a few minutes, then try once.');
      } else {
        setError('That link could not be sent. Try again in a minute.');
      }
      setSecondsLeft(COOLDOWN_SECONDS);
    } finally {
      setPending(false);
    }
  };

  return (
    <AuthLayout
      title="Check your email"
      description="One link to confirm the address, then you are in."
      footer={
        <p className="auth-switch">
          Wrong address?{' '}
          <button
            type="button"
            className="ui-textlink"
            onClick={() => signOut().catch(() => {})}
          >
            Sign out
          </button>{' '}
          and <Link to="/signup">start again</Link>.
        </p>
      }
    >
      <div aria-live="polite">
        <p className="auth-note" role="status">
          {email ? `We sent a link to ${email}. ` : 'We sent a link to your email. '}
          Open it on this device. Confirming the address is what lets you in — until then the app
          stays closed.
        </p>

        {loopback ? (
          <p className="auth-note">
            The link points to <code>{linkHost}</code>, an address that exists only on the computer
            running the app. Opening the email on a phone will say the site cannot be reached.
            Open it on that computer, or set a reachable app address as described in
            <code>docs/AUTH.md</code>.
          </p>
        ) : null}

        {status ? <p className="auth-note">{status}</p> : null}
        {error ? (
          <p className="auth-error" role="alert">
            {error}
          </p>
        ) : null}
      </div>

      <button
        type="button"
        className="ui-btn ui-btn-secondary auth-submit"
        onClick={resend}
        disabled={pending || secondsLeft > 0 || !email}
      >
        {pending
          ? 'Sending…'
          : secondsLeft > 0
          ? `Send again in ${secondsLeft}s`
          : 'Send the link again'}
      </button>

      <p className="auth-switch">
        <Link to="/login">Back to sign in</Link>
      </p>
    </AuthLayout>
  );
}
