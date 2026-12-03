import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import AuthLayout from './AuthLayout';

export default function VerifyEmail() {
  const location = useLocation();
  const email = location.state?.email;

  return (
    <AuthLayout
      title="Check your email"
      description="One link to confirm the address, then you are in."
      footer={
        <p className="auth-foot">
          <Link to="/login">Back to sign in</Link>
        </p>
      }
    >
      <p className="auth-note" role="status">
        {email ? `We sent a link to ${email}. ` : 'We sent a link to your email. '}
        Open it on this device. If it does not arrive, check the spam folder before asking for another.
      </p>
    </AuthLayout>
  );
}
