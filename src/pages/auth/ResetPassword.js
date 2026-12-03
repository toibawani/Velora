import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Field from './Field';
import { fieldError, passwordSchema } from '../../auth/schemas';
import { useAuth } from '../../auth/AuthContext';

export default function ResetPassword() {
  const { user, ready, updatePassword } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [formError, setFormError] = useState(null);
  const [pending, setPending] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const message = fieldError(passwordSchema, password);
    setError(message);
    if (message) return;
    setPending(true);
    setFormError(null);
    try {
      await updatePassword(password);
      navigate('/home', { replace: true });
    } catch (requestError) {
      setFormError('That password could not be saved. Try again.');
    } finally {
      setPending(false);
    }
  };

  return (
    <AuthLayout
      title="New password"
      description="Choose a password of at least 10 characters."
      footer={
        <p className="auth-foot">
          <Link to="/login">Back to sign in</Link>
        </p>
      }
    >
      {ready && !user ? (
        <p className="auth-note" role="status">
          Open the link from your email to reset a password. <Link to="/forgot-password">Send another</Link>
        </p>
      ) : (
        <form onSubmit={submit} noValidate>
          <Field
            id="new-password"
            label="New password"
            type="password"
            value={password}
            onChange={setPassword}
            error={error}
            autoComplete="new-password"
            hint="At least 10 characters."
          />
          {formError ? (
            <p className="auth-error" role="alert">
              {formError}
            </p>
          ) : null}
          <button type="submit" className="ui-btn ui-btn-primary auth-submit" disabled={pending}>
            {pending ? 'Saving…' : 'Save password'}
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
