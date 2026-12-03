import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Field from './Field';
import { displayNameSchema, emailSchema, fieldError, passwordSchema } from '../../auth/schemas';
import { useAuth } from '../../auth/AuthContext';

export default function SignUp() {
  const { signUp, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [pending, setPending] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const next = {
      displayName: fieldError(displayNameSchema, displayName),
      email: fieldError(emailSchema, email),
      password: fieldError(passwordSchema, password),
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;

    setPending(true);
    setFormError(null);
    try {
      await signUp({ displayName: displayName.trim(), email: email.trim(), password });
      // Deliberately the same path whether or not the address was new: signup
      // must not become a way to ask which emails have accounts.
      navigate('/verify-email', { replace: true, state: { email: email.trim() } });
    } catch (error) {
      setFormError('That account could not be created. Try again.');
    } finally {
      setPending(false);
    }
  };

  return (
    <AuthLayout
      title="Create account"
      description="A name, an email and a password. Ten characters minimum."
      onGoogle={signInWithGoogle}
      footer={
        <p className="auth-foot">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      }
    >
      <form onSubmit={submit} noValidate>
        <Field
          id="signup-name"
          label="Display name"
          value={displayName}
          onChange={setDisplayName}
          error={errors.displayName}
          autoComplete="nickname"
        />
        <Field
          id="signup-email"
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          error={errors.email}
          autoComplete="email"
        />
        <Field
          id="signup-password"
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          error={errors.password}
          autoComplete="new-password"
          hint="At least 10 characters."
        />
        {formError ? (
          <p className="auth-error" role="alert">
            {formError}
          </p>
        ) : null}
        <button type="submit" className="ui-btn ui-btn-primary auth-submit" disabled={pending}>
          {pending ? 'Creating account…' : 'Create account'}
        </button>
      </form>
    </AuthLayout>
  );
}
