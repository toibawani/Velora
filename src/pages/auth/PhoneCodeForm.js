import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import Field from './Field';
import { AUTH_ERROR, useAuth } from '../../auth/AuthContext';
import { displayNameSchema, fieldError } from '../../auth/schemas';

/** E.164: a plus, a country code that does not start with zero, 8–15 digits. */
const PHONE_PATTERN = /^\+[1-9]\d{7,14}$/;

/**
 * The phone half of sign in and create account.
 *
 * One form for both screens, because they are the same exchange: a number, a
 * six-digit code, and a session. `requireName` is the only difference — the
 * create-account page asks for the name that goes into the profile, and passes
 * it as signup metadata.
 *
 * The project may not have an SMS provider connected. When it says so, this
 * says so, rather than collecting a number and failing at the last step.
 */
export default function PhoneCodeForm({ onVerified, requireName = false }) {
  const { phoneEnabled, sendPhoneCode, verifyPhoneCode } = useAuth();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [pending, setPending] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = window.setTimeout(() => setCooldown((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  if (phoneEnabled === false) {
    return (
      <p className="auth-note" role="status">
        Phone sign-in is not switched on for this site yet. It needs an SMS provider connected to
        the account project. Use email until then.
      </p>
    );
  }

  const changePhone = (value) => {
    setPhone(value);
    setErrors((current) => ({ ...current, phone: null }));
    // The code belongs to the number it was sent to; editing the number makes
    // it stale, so the code step is reopened.
    if (codeSent) {
      setCodeSent(false);
      setCode('');
    }
  };

  const send = async (event) => {
    event.preventDefault();
    if (pending) return;
    setFormError(null);
    const next = {};
    if (requireName) next.name = fieldError(displayNameSchema, name);
    if (!PHONE_PATTERN.test(phone.trim())) next.phone = 'Use a country code, like +14155550123.';
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;

    setPending(true);
    try {
      await sendPhoneCode(phone.trim(), requireName ? name.trim() : undefined);
      setCodeSent(true);
      setCooldown(60);
    } catch (error) {
      setFormError(
        error?.code === AUTH_ERROR.RATE_LIMITED
          ? 'Too many codes. Wait a minute and try again.'
          : error?.message || 'That code could not be sent. Try again.'
      );
    } finally {
      setPending(false);
    }
  };

  const verify = async (event) => {
    event.preventDefault();
    if (pending) return;
    setFormError(null);
    if (!/^\d{6}$/.test(code.trim())) {
      setErrors({ code: 'Enter the six digits from the message.' });
      return;
    }
    setErrors({});
    setPending(true);
    try {
      await verifyPhoneCode(phone.trim(), code.trim());
      onVerified();
    } catch (error) {
      setFormError(
        error?.code === AUTH_ERROR.RATE_LIMITED
          ? 'Too many attempts. Wait a minute and try again.'
          : error?.message || 'That code did not work. Try again.'
      );
    } finally {
      setPending(false);
    }
  };

  return (
    <form onSubmit={codeSent ? verify : send} noValidate>
      {requireName ? (
        <Field
          id="phone-name"
          label="Full name"
          value={name}
          onChange={(value) => {
            setName(value);
            setErrors((current) => ({ ...current, name: null }));
          }}
          error={errors.name}
          autoComplete="name"
          disabled={pending}
        />
      ) : null}

      <Field
        id="phone-number"
        label="Phone number"
        type="tel"
        value={phone}
        onChange={changePhone}
        error={errors.phone}
        autoComplete="tel"
        inputMode="tel"
        hint="Include the country code, like +14155550123."
        disabled={pending}
      />

      {codeSent ? (
        <Field
          id="phone-code"
          label="Six-digit code"
          type="text"
          value={code}
          onChange={(value) => {
            setCode(value);
            setErrors((current) => ({ ...current, code: null }));
          }}
          error={errors.code}
          autoComplete="one-time-code"
          inputMode="numeric"
          hint="Sent by text message. It expires in a few minutes."
          disabled={pending}
        />
      ) : null}

      <div aria-live="polite">
        {formError ? (
          <p className="auth-error auth-error-form" role="alert">
            {formError}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className="ui-btn ui-btn-primary auth-submit"
        disabled={pending || (!codeSent && cooldown > 0)}
      >
        {pending
          ? codeSent
            ? 'Checking the code…'
            : 'Sending the code…'
          : codeSent
          ? requireName
            ? 'Verify and create account'
            : 'Verify and sign in'
          : cooldown > 0
          ? `Send a new code in ${cooldown}s`
          : 'Send code'}
      </button>

      {codeSent ? (
        <p className="auth-switch">
          <button
            type="button"
            className="ui-textlink"
            onClick={send}
            disabled={pending || cooldown > 0}
          >
            {cooldown > 0 ? `Send a new code in ${cooldown}s` : 'Send a new code'}
          </button>
        </p>
      ) : (
        <p className="auth-switch">
          {requireName
            ? 'The code confirms the number and creates the account. If the number already has one, it signs you in instead.'
            : 'A number that is new here gets an account when the code is confirmed.'}
        </p>
      )}
    </form>
  );
}

PhoneCodeForm.propTypes = {
  onVerified: PropTypes.func.isRequired,
  requireName: PropTypes.bool,
};
