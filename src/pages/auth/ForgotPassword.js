import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Field from './Field';
import { emailSchema, fieldError } from '../../auth/schemas';
import { useAuth } from '../../auth/AuthContext';

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const message = fieldError(emailSchema, email);
    setError(message);
    if (message) return;
    setPending(true);
    try {
      await resetPassword(email.trim());
    } catch (requestError) {
      // The same answer either way, on purpose.
    } finally {
      setPending(false);
      setSent(true);
    }
  };

  return (
    <AuthLayout
      title="Reset password"
      description="We will email a link to set a new password."
      footer={
        <p className="auth-foot">
          <Link to="/login">Back to sign in</Link>
        </p>
      }
    >
      {sent ? (
        <p className="auth-note" role="status">
          If that address has an account, a reset link is on its way. Check your inbox and the spam folder.
        </p>
      ) : (
        <form onSubmit={submit} noValidate>
          <Field
            id="reset-email"
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            error={error}
            autoComplete="email"
          />
          <button type="submit" className="ui-btn ui-btn-primary auth-submit" disabled={pending}>
            {pending ? 'Sending…' : 'Send reset link'}
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
