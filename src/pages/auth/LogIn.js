import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Field from './Field';
import { emailSchema, fieldError } from '../../auth/schemas';
import { useAuth } from '../../auth/AuthContext';

export default function LogIn() {
  const { signIn, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [pending, setPending] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const next = {
      email: fieldError(emailSchema, email),
      password: password ? null : 'Enter your password.',
    };
    setErrors(next);
    if (next.email || next.password) return;

    setPending(true);
    setFormError(null);
    try {
      await signIn({ email: email.trim(), password });
      const from = location.state?.from;
      navigate(from && from.startsWith('/') ? from : '/home', { replace: true });
    } catch (error) {
      setFormError('Email or password is wrong.');
    } finally {
      setPending(false);
    }
  };

  return (
    <AuthLayout
      title="Sign in"
      description="Your progress, notes and next up, on every device."
      onGoogle={signInWithGoogle}
      footer={
        <p className="auth-foot">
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
        />
        <Field
          id="login-password"
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          error={errors.password}
          autoComplete="current-password"
        />
        {formError ? (
          <p className="auth-error" role="alert">
            {formError}
          </p>
        ) : null}
        <button type="submit" className="ui-btn ui-btn-primary auth-submit" disabled={pending}>
          {pending ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
      <p className="auth-foot">
        <Link to="/forgot-password">Forgot your password?</Link>
      </p>
    </AuthLayout>
  );
}
