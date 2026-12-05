import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Field from './Field';
import PhoneCodeForm from './PhoneCodeForm';
import { schemaErrors, signUpSchema } from '../../auth/schemas';
import { AUTH_ERROR, useAuth } from '../../auth/AuthContext';
import SetupNotice from '../../components/SetupNotice';

const empty = { displayName: '', email: '', password: '', confirmPassword: '' };

/**
 * Create account.
 *
 * Two ways, one screen. Email takes a name, address and password; phone takes a
 * name and a number, and the six-digit code both confirms the number and
 * creates the account. There is no password on the phone path because Supabase
 * never asks for one — the code is the credential.
 *
 * The next screen after an email signup is always "check your email", never
 * "you are in", because with confirmation on Supabase returns a user and no
 * session. A confirmed phone code returns a session, so it goes straight in.
 */
export default function SignUp() {
  const { user, ready, backendEnabled, signUp, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [method, setMethod] = useState('email');
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [pending, setPending] = useState(false);

  const set = (key) => (value) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: null }));
  };

  const checkOne = (key) => () => {
    const next = schemaErrors(signUpSchema, values);
    setErrors((current) => ({ ...current, [key]: next[key] || null }));
  };

  const chooseMethod = (next) => {
    setMethod(next);
    setFormError(null);
  };

  const submit = async (event) => {
    event.preventDefault();
    setFormError(null);
    const next = schemaErrors(signUpSchema, values);
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;

    setPending(true);
    try {
      const { needsVerification } = await signUp({
        displayName: values.displayName.trim(),
        email: values.email.trim(),
        password: values.password,
      });
      if (needsVerification) {
        navigate('/verify-email', { replace: true, state: { email: values.email.trim() } });
      } else {
        navigate('/home', { replace: true });
      }
    } catch (error) {
      // "Could not be created" reads like a validation problem. When nothing
      // answered, say so: the notice above the form names the host.
      const messages = {
        [AUTH_ERROR.RATE_LIMITED]: 'Too many attempts. Wait a minute and try again.',
        [AUTH_ERROR.NETWORK]: 'Could not reach the sign-in service. Try again.',
        [AUTH_ERROR.PROVIDER_DISABLED]:
          'Google sign-in is not enabled for this site. Use your email and password.',
      };
      setFormError(messages[error?.code] || 'That account could not be created. Try again.');
    } finally {
      setPending(false);
    }
  };

  // A sign-up form with nowhere to post is worse than no form: it looks like an
  // account was created. Fail closed instead.
  if (!backendEnabled) return <SetupNotice />;

  // Same reason as sign in: no form flash for someone who already has a session.
  if (!ready) {
    return (
      <AuthLayout title="Create account">
        <p className="auth-note" role="status">
          Checking your session…
        </p>
      </AuthLayout>
    );
  }

  if (ready && user) return <Navigate to={user.emailVerified ? '/home' : '/verify-email'} replace />;

  return (
    <AuthLayout
      title="Create account"
      description={
        method === 'email'
          ? 'A name, an email and a password. Eight characters minimum.'
          : 'A name and a phone number. The texted code confirms the number.'
      }
      onGoogle={() => signInWithGoogle('/home')}
      footer={
        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      }
    >
      <div className="auth-tabs" role="group" aria-label="Create account with">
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
            id="signup-name"
            label="Full name"
            value={values.displayName}
            onChange={set('displayName')}
            onBlur={checkOne('displayName')}
            error={errors.displayName}
            autoComplete="name"
            disabled={pending}
          />
          <Field
            id="signup-email"
            label="Email"
            type="email"
            value={values.email}
            onChange={set('email')}
            onBlur={checkOne('email')}
            error={errors.email}
            autoComplete="email"
            disabled={pending}
          />
          <Field
            id="signup-password"
            label="Password"
            type="password"
            value={values.password}
            onChange={set('password')}
            onBlur={checkOne('password')}
            error={errors.password}
            autoComplete="new-password"
            hint="At least 8 characters."
            reveal
            disabled={pending}
          />
          <Field
            id="signup-confirm"
            label="Confirm password"
            type="password"
            value={values.confirmPassword}
            onChange={set('confirmPassword')}
            onBlur={checkOne('confirmPassword')}
            error={errors.confirmPassword}
            autoComplete="new-password"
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
            {pending ? 'Creating account…' : 'Create account'}
          </button>
        </form>
      ) : (
        <PhoneCodeForm requireName onVerified={() => navigate('/home', { replace: true })} />
      )}
    </AuthLayout>
  );
}
