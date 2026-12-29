import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Field from './Field';
import { schemaErrors, newPasswordSchema } from '../../auth/schemas';
import { useAuth } from '../../auth/AuthContext';
import SetupNotice from '../../components/SetupNotice';

/**
 * Where a recovery link lands.
 *
 * supabase-js exchanges the one-time code in the URL for a session on load, so
 * by the time this renders there is either a user (the link worked) or there is
 * not (it expired, or the page was opened without a link). Nothing about the
 * link is trusted beyond that session.
 *
 * After saving, the user is signed in and goes to the app. The password is
 * written by supabase.auth.updateUser: there is no hashing code here, and there
 * must never be.
 */
export default function ResetPassword() {
  const { user, ready, backendEnabled, setNewPassword } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [pending, setPending] = useState(false);
  const pendingRef = useRef(false);

  const set = (key) => (value) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: null }));
  };

  if (!backendEnabled) return <SetupNotice />;

  // Wait for the recovery session before showing a form: rendering the form
  // first would offer to save a password with no session behind it.
  if (!ready) {
    return (
      <AuthLayout title="New password">
        <p className="auth-note" role="status">
          Checking the link from your email…
        </p>
      </AuthLayout>
    );
  }

  const submit = async (event) => {
    event.preventDefault();
    if (pendingRef.current) return;
    setFormError(null);
    const next = schemaErrors(newPasswordSchema, values);
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;

    pendingRef.current = true;
    setPending(true);
    try {
      await setNewPassword(values.password);
      navigate('/home', { replace: true });
    } catch (error) {
      setFormError('That password could not be saved. Open the link again and retry.');
    } finally {
      pendingRef.current = false;
      setPending(false);
    }
  };

  const noSession = ready && !user;

  return (
    <AuthLayout
      title="New password"
      description={noSession ? undefined : 'Choose a password you have not used here before.'}
      footer={
        <p className="auth-switch">
          <Link to="/login">Back to sign in</Link>
        </p>
      }
    >
      {noSession ? (
        <div aria-live="polite">
          <p className="auth-note" role="status">
            This page only works from the link in your email. That link may have expired, or already
            been used.
          </p>
          <p className="auth-switch">
            <Link to="/forgot-password">Send a new link</Link>
          </p>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <Field
            id="reset-password"
            label="New password"
            type="password"
            value={values.password}
            onChange={set('password')}
            error={errors.password}
            autoComplete="new-password"
            hint="At least 8 characters."
            reveal
            disabled={pending}
          />
          <Field
            id="reset-confirm"
            label="Confirm new password"
            type="password"
            value={values.confirmPassword}
            onChange={set('confirmPassword')}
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
            {pending ? 'Saving…' : 'Save password'}
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
