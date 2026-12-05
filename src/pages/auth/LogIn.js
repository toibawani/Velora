import React, { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Field from './Field';
import PhoneCodeForm from './PhoneCodeForm';
import { emailSchema, fieldError } from '../../auth/schemas';
import { AUTH_ERROR, safeReturnPath, useAuth } from '../../auth/AuthContext';
import SetupNotice from '../../components/SetupNotice';

/**
 * Sign in.
 *
 * Two ways in, one screen: an email and password, or a phone number and a
 * one-time code. The code path is also a sign-up path — Supabase creates the
 * account when a number is new — so the same panel serves both without a
 * second form that asks for a password nobody will use.
 *
 * A wrong password and an address with no account produce the same sentence, on
 * purpose: a login form that says "no such user" is a free directory of who has
 * an account here.
 *
 * A correct password for an unconfirmed address is the one case worth telling
 * apart, and it is not an enumeration risk — the password was right. That user
 * goes to the page that can resend the link.
 *
 * `from` is the page that asked for the account, and it is only ever used when
 * it is a path inside this app.
 */
export default function LogIn() {
  const { user, ready, backendEnabled, signIn, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = safeReturnPath(location.state?.from);

  const [method, setMethod] = useState('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [pending, setPending] = useState(false);

  // No configuration, no sign-in: a form here would collect a password it
  // cannot check. Fail closed and say what is missing.
  if (!backendEnabled) return <SetupNotice />;

  // Before the session is known, show that something is happening: rendering the
  // form first would flash it at a reader who is already signed in.
  if (!ready) {
    return (
      <AuthLayout title="Sign in">
        <p className="auth-note" role="status">
          Checking your session…
        </p>
      </AuthLayout>
    );
  }

  if (ready && user) {
    return <Navigate to={user.emailVerified ? from : '/verify-email'} replace />;
  }

  const chooseMethod = (next) => {
    setMethod(next);
    setFormError(null);
  };

  const submit = async (event) => {
    event.preventDefault();
    setFormError(null);
    const next = {
      email: fieldError(emailSchema, email),
      password: password ? null : 'Enter your password.',
    };
    setErrors(next);
    if (next.email || next.password) return;

    setPending(true);
    try {
      await signIn({ email: email.trim(), password });
      navigate(from, { replace: true });
    } catch (error) {
      if (error?.code === AUTH_ERROR.UNVERIFIED) {
        navigate('/verify-email', { replace: true, state: { email: email.trim() } });
        return;
      }
      setFormError(
        error?.code === AUTH_ERROR.RATE_LIMITED
          ? 'Too many attempts. Wait a minute and try again.'
          : error?.code === AUTH_ERROR.NETWORK
          ? 'Could not reach the sign-in service. Try again.'
          : error?.code === AUTH_ERROR.PROVIDER_DISABLED
          ? 'Google sign-in is not enabled for this site. Use your email and password.'
          : 'Email or password is wrong.'
      );
    } finally {
      setPending(false);
    }
  };

  return (
    <AuthLayout
      title="Sign in"
      description="Your progress, notes and conversations, on every device."
      onGoogle={() => signInWithGoogle(from)}
      footer={
        <p className="auth-switch">
          No account? <Link to="/signup">Create account</Link>
        </p>
      }
    >
      <div className="auth-tabs" role="group" aria-label="Sign in with">
        <button
          type="button"
          className={`auth-tab ${method === 'email' ? 'is-active' : ''}`}
          aria-pressed={method === 'email'}
          onClick={() => chooseMethod('email')}
        >
          Email
        </button>
        <button
          type="button"
          className={`auth-tab ${method === 'phone' ? 'is-active' : ''}`}
          aria-pressed={method === 'phone'}
          onClick={() => chooseMethod('phone')}
        >
          Phone
        </button>
      </div>

      {method === 'email' ? (
        <form onSubmit={submit} noValidate>
          <Field
            id="login-email"
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            error={errors.email}
            autoComplete="email"
            disabled={pending}
          />
          <Field
            id="login-password"
            label="Password"
            type="password"
            value={password}
            onChange={setPassword}
            error={errors.password}
            autoComplete="current-password"
            reveal
            disabled={pending}
          />

          <div aria-live="polite">
            {formError ? (
              <p className="auth-error auth-error-form" role="alert">
                {formError}
              </p>
            ) : null}
          </div>

          <button type="submit" className="ui-btn ui-btn-primary auth-submit" disabled={pending}>
            {pending ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      ) : (
        <PhoneCodeForm onVerified={() => navigate(from, { replace: true })} />
      )}

      {method === 'email' ? (
        <p className="auth-switch">
          <Link to="/forgot-password">Forgot your password?</Link>
        </p>
      ) : null}
    </AuthLayout>
  );
}
