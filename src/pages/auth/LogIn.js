import React, { useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Field from './Field';
import { emailSchema, fieldError } from '../../auth/schemas';
import { AUTH_ERROR, safeReturnPath, useAuth } from '../../auth/AuthContext';
import SetupNotice from '../../components/SetupNotice';

/**
 * Sign in with an email and a password. Phone sign-in is not supported: the
 * project has no SMS provider, and a tab that can never send a code is a dead
 * end rather than a choice.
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

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [pending, setPending] = useState(false);
  const pendingRef = useRef(false);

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

  const submit = async (event) => {
    event.preventDefault();
    if (pendingRef.current) return;
    setFormError(null);
    const next = {
      email: fieldError(emailSchema, email),
      password: password ? null : 'Enter your password.',
    };
    setErrors(next);
    if (next.email || next.password) return;

    pendingRef.current = true;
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
      pendingRef.current = false;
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

      <p className="auth-switch">
        <Link to="/forgot-password">Forgot your password?</Link>
      </p>
    </AuthLayout>
  );
}
