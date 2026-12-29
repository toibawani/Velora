import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Field from './Field';
import { emailSchema, fieldError } from '../../auth/schemas';
import { AUTH_ERROR, useAuth } from '../../auth/AuthContext';
import SetupNotice from '../../components/SetupNotice';

/**
 * Forgot password.
 *
 * The answer is the same sentence whether or not the address has an account,
 * and whether or not the request succeeded. The one exception is a rate limit,
 * which is about this IP rather than that address and is worth naming.
 */
export default function ForgotPassword() {
  const { requestPasswordReset, backendEnabled } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const [sent, setSent] = useState(false);
  const [rateLimited, setRateLimited] = useState(false);
  const [pending, setPending] = useState(false);
  const pendingRef = useRef(false);

  if (!backendEnabled) return <SetupNotice />;

  const submit = async (event) => {
    event.preventDefault();
    if (pendingRef.current) return;
    const message = fieldError(emailSchema, email);
    setError(message);
    if (message) return;

    pendingRef.current = true;
    setPending(true);
    try {
      await requestPasswordReset(email.trim());
    } catch (requestError) {
      setRateLimited(requestError?.code === AUTH_ERROR.RATE_LIMITED);
    } finally {
      pendingRef.current = false;
      setPending(false);
      setSent(true);
    }
  };

  return (
    <AuthLayout
      title="Reset password"
      description="We will email a link to set a new password."
      footer={
        <p className="auth-switch">
          <Link to="/login">Back to sign in</Link>
        </p>
      }
    >
      {sent ? (
        <div aria-live="polite">
          <p className="auth-note" role="status">
            If an account exists for that email, we&rsquo;ve sent a link.
          </p>
          {rateLimited ? (
            <p className="auth-error">Too many requests from this connection. Wait a few minutes.</p>
          ) : null}
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <Field
            id="forgot-email"
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            error={error}
            autoComplete="email"
            disabled={pending}
          />
          <button type="submit" className="ui-btn ui-btn-primary auth-submit" disabled={pending}>
            {pending ? 'Sending…' : 'Send reset link'}
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
