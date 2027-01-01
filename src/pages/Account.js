import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useAuth } from '../auth/AuthContext';
import {
  displayNameSchema,
  emailSchema,
  fieldError,
  passwordSchema,
} from '../auth/schemas';

/**
 * Account settings: the name shown in the app, the password, the email, the
 * way to take your data out, and the way to leave.
 *
 * Every action here is a Supabase SDK call or an API route. The delete takes
 * no user id: the server reads it from the bearer token. Changing an email or
 * a password re-asks for the current password first.
 */
export default function Account() {
  const {
    user,
    backendEnabled,
    pendingEmail,
    updateDisplayName,
    updatePassword,
    updateEmail,
    verifyPassword,
    exportData,
    signOut,
    signOutEverywhere,
    deleteAccount,
  } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.displayName || '');
  const [nameMessage, setNameMessage] = useState(null);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordCurrent, setPasswordCurrent] = useState('');
  const [passwordMessage, setPasswordMessage] = useState(null);

  const [email, setEmail] = useState('');
  const [emailCurrent, setEmailCurrent] = useState('');
  const [emailMessage, setEmailMessage] = useState(null);

  const [confirmEmail, setConfirmEmail] = useState('');
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteError, setDeleteError] = useState(null);
  const [sessionError, setSessionError] = useState(null);

  const [busy, setBusy] = useState(null);
  const [saved, setSaved] = useState(null);
  const deleteRef = useRef(false);

  const saveName = async (event) => {
    event.preventDefault();
    setSaved(null);
    setNameMessage(null);
    const message = fieldError(displayNameSchema, name);
    if (message) {
      setNameMessage(message);
      return;
    }
    setBusy('name');
    try {
      await updateDisplayName(name.trim());
      setSaved('Your name is saved.');
    } catch (error) {
      setNameMessage('That name could not be saved. Try again.');
    } finally {
      setBusy(null);
    }
  };

  const savePassword = async (event) => {
    event.preventDefault();
    setSaved(null);
    setPasswordMessage(null);
    if (!passwordCurrent) {
      setPasswordMessage('Enter your current password.');
      return;
    }
    if (password !== confirmPassword) {
      setPasswordMessage('The two passwords do not match.');
      return;
    }
    const message = fieldError(passwordSchema, password);
    if (message) {
      setPasswordMessage(message);
      return;
    }
    setBusy('password');
    try {
      await updatePassword(passwordCurrent, password);
      setPassword('');
      setConfirmPassword('');
      setPasswordCurrent('');
      setSaved('Your password is changed.');
    } catch (error) {
      setPasswordMessage(
        error.code === 'current_password_wrong'
          ? 'Current password is wrong.'
          : 'That password could not be saved. Try again.'
      );
    } finally {
      setBusy(null);
    }
  };

  const saveEmail = async (event) => {
    event.preventDefault();
    setSaved(null);
    setEmailMessage(null);
    const message = fieldError(emailSchema, email);
    if (message) {
      setEmailMessage(message);
      return;
    }
    if (!emailCurrent) {
      setEmailMessage('Enter your current password.');
      return;
    }
    setBusy('email');
    try {
      await updateEmail(email.trim(), emailCurrent);
      setEmail('');
      setEmailCurrent('');
      setSaved('Check the new address to confirm. Your current email stays until then.');
    } catch (error) {
      setEmailMessage(
        error.code === 'current_password_wrong'
          ? 'Current password is wrong.'
          : 'That email could not be changed. Try again.'
      );
    } finally {
      setBusy(null);
    }
  };

  const signOutHere = async () => {
    setSaved(null);
    setSessionError(null);
    setBusy('signout');
    try {
      await signOut();
      navigate('/', { replace: true });
    } catch (error) {
      setSessionError('Could not sign out. Try again.');
    } finally {
      setBusy(null);
    }
  };

  const downloadExport = async () => {
    setSaved(null);
    setDeleteError(null);
    setBusy('export');
    try {
      const blob = await exportData();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'velora-data-export.json';
      anchor.click();
      URL.revokeObjectURL(url);
      setSaved('Your data is downloaded.');
    } catch (error) {
      setDeleteError('The export could not be made. Try again.');
    } finally {
      setBusy(null);
    }
  };

  const remove = async () => {
    if (deleteRef.current) return;
    setDeleteError(null);
    setSaved(null);
    if (confirmEmail.trim().toLowerCase() !== (user?.email || '').toLowerCase()) {
      setDeleteError('Type the email on this account to confirm.');
      return;
    }
    if (!deletePassword) {
      setDeleteError('Enter your current password.');
      return;
    }
    deleteRef.current = true;
    setBusy('delete');
    try {
      // Recent sign-in, re-proven with the password, before the server is asked.
      await verifyPassword(deletePassword);
      await deleteAccount(deletePassword);
    } catch (error) {
      setDeleteError(
        error.code === 'current_password_wrong'
          ? 'Current password is wrong.'
          : 'The account could not be deleted. Try again.'
      );
    } finally {
      deleteRef.current = false;
      setBusy(null);
    }
  };

  if (!backendEnabled) {
    return (
      <div className="ui-page ui-page-narrow">
        <PageHeader
          trail={[{ label: 'Me', to: '/me' }, { label: 'Account settings' }]}
          title="Account settings"
        />
        <p className="ui-note" role="status">
          Accounts are not configured in this build. Progress stays on this device.
        </p>
      </div>
    );
  }

  return (
    <div className="ui-page ui-page-narrow">
      <PageHeader
        trail={[{ label: 'Me', to: '/me' }, { label: 'Account settings' }]}
        title="Account settings"
        description="Your name, your password, and how to leave."
      />

      <p className="ui-note" role="status">
        Signed in as {user?.email}.{' '}
        {pendingEmail
          ? `Check ${pendingEmail} to confirm the new address. Your current email stays until then.`
          : 'Email confirmed.'}
      </p>

      <div aria-live="polite">{saved ? <p className="ui-note">{saved}</p> : null}</div>

      <section className="ui-section" aria-labelledby="account-name-title">
        <h2 className="ui-section-title" id="account-name-title">
          Display name
        </h2>
        <p className="ui-note">The name shown in the top bar and in the app.</p>
        <form className="ui-inline-form" onSubmit={saveName} noValidate>
          <label className="sr-only" htmlFor="account-name">
            Display name
          </label>
          <input
            id="account-name"
            value={name}
            autoComplete="name"
            onChange={(event) => {
              setName(event.target.value);
              setNameMessage(null);
            }}
            aria-invalid={Boolean(nameMessage)}
            aria-describedby={nameMessage ? 'account-name-error' : undefined}
            disabled={busy === 'name'}
          />
          <button type="submit" className="ui-btn ui-btn-primary" disabled={busy === 'name'}>
            {busy === 'name' ? 'Saving…' : 'Save name'}
          </button>
        </form>
        {nameMessage ? (
          <p className="auth-error" id="account-name-error" role="alert">
            {nameMessage}
          </p>
        ) : null}
      </section>

      <section className="ui-section" aria-labelledby="account-password-title">
        <h2 className="ui-section-title" id="account-password-title">
          Password
        </h2>
        <form className="ui-inline-form" onSubmit={savePassword} noValidate>
          <label className="sr-only" htmlFor="account-current-password">
            Current password
          </label>
          <input
            id="account-current-password"
            type="password"
            autoComplete="current-password"
            value={passwordCurrent}
            onChange={(event) => {
              setPasswordCurrent(event.target.value);
              setPasswordMessage(null);
            }}
            placeholder="Current password"
            disabled={busy === 'password'}
          />
          <label className="sr-only" htmlFor="account-password">
            New password
          </label>
          <input
            id="account-password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setPasswordMessage(null);
            }}
            placeholder="New password"
            aria-invalid={Boolean(passwordMessage)}
            aria-describedby={passwordMessage ? 'account-password-error' : 'account-password-hint'}
            disabled={busy === 'password'}
          />
          <label className="sr-only" htmlFor="account-confirm-password">
            Confirm new password
          </label>
          <input
            id="account-confirm-password"
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => {
              setConfirmPassword(event.target.value);
              setPasswordMessage(null);
            }}
            placeholder="Confirm new password"
            aria-describedby="account-password-hint"
            disabled={busy === 'password'}
          />
          <button type="submit" className="ui-btn ui-btn-secondary" disabled={busy === 'password'}>
            {busy === 'password' ? 'Saving…' : 'Change password'}
          </button>
        </form>
        <p className="auth-hint" id="account-password-hint">
          At least 8 characters.
        </p>
        {passwordMessage ? (
          <p className="auth-error" id="account-password-error" role="alert">
            {passwordMessage}
          </p>
        ) : null}
      </section>

      <section className="ui-section" aria-labelledby="account-email-title">
        <h2 className="ui-section-title" id="account-email-title">
          Email
        </h2>
        <p className="ui-note">
          The address on this account is {user?.email}. A new address only takes over
          after you open the link sent to it.
        </p>
        <form className="ui-inline-form" onSubmit={saveEmail} noValidate>
          <label className="sr-only" htmlFor="account-email-current">
            Current password for email change
          </label>
          <input
            id="account-email-current"
            type="password"
            autoComplete="current-password"
            value={emailCurrent}
            onChange={(event) => {
              setEmailCurrent(event.target.value);
              setEmailMessage(null);
            }}
            placeholder="Current password"
            disabled={busy === 'email'}
          />
          <label className="sr-only" htmlFor="account-email">
            New email
          </label>
          <input
            id="account-email"
            value={email}
            autoComplete="email"
            onChange={(event) => {
              setEmail(event.target.value);
              setEmailMessage(null);
            }}
            placeholder="New email"
            aria-invalid={Boolean(emailMessage)}
            aria-describedby={emailMessage ? 'account-email-error' : undefined}
            disabled={busy === 'email'}
          />
          <button type="submit" className="ui-btn ui-btn-secondary" disabled={busy === 'email'}>
            {busy === 'email' ? 'Saving…' : 'Change email'}
          </button>
        </form>
        {emailMessage ? (
          <p className="auth-error" id="account-email-error" role="alert">
            {emailMessage}
          </p>
        ) : null}
      </section>

      <section className="ui-section" aria-labelledby="account-actions-title">
        <h2 className="ui-section-title" id="account-actions-title">
          Your data and sessions
        </h2>
        <div className="ui-inline-form">
          <button
            type="button"
            className="ui-btn ui-btn-outline"
            onClick={downloadExport}
            disabled={busy === 'export'}
          >
            {busy === 'export' ? 'Exporting…' : 'Export my data'}
          </button>
          <button
            type="button"
            className="ui-btn ui-btn-outline"
            onClick={signOutHere}
            disabled={busy === 'signout'}
          >
            {busy === 'signout' ? 'Signing out…' : 'Sign out'}
          </button>
          <button
            type="button"
            className="ui-btn ui-btn-outline"
            onClick={signOutEverywhere}
            disabled={busy === 'signout'}
          >
            Sign out everywhere
          </button>
        </div>
        {sessionError ? (
          <p className="auth-error" role="alert">
            {sessionError}
          </p>
        ) : null}
      </section>

      <section className="ui-section" aria-labelledby="account-delete-title">
        <h2 className="ui-section-title" id="account-delete-title">
          Delete account
        </h2>
        <p className="ui-note">
          This removes the account, its profile and every Mind chat with it. It cannot
          be undone. Type {user?.email} and your current password to confirm.
        </p>
        <div className="ui-inline-form">
          <label className="sr-only" htmlFor="account-delete-email">
            Your email
          </label>
          <input
            id="account-delete-email"
            value={confirmEmail}
            autoComplete="off"
            onChange={(event) => {
              setConfirmEmail(event.target.value);
              setDeleteError(null);
            }}
            placeholder={user?.email || 'your email'}
            className="account-delete-email"
            disabled={busy === 'delete'}
          />
          <label className="sr-only" htmlFor="account-delete-password">
            Current password for deletion
          </label>
          <input
            id="account-delete-password"
            type="password"
            autoComplete="current-password"
            value={deletePassword}
            onChange={(event) => {
              setDeletePassword(event.target.value);
              setDeleteError(null);
            }}
            placeholder="Current password"
            disabled={busy === 'delete'}
          />
          <button
            type="button"
            className="ui-btn ui-btn-secondary"
            onClick={remove}
            disabled={busy === 'delete'}
          >
            {busy === 'delete' ? 'Deleting…' : 'Delete account'}
          </button>
        </div>
        {deleteError ? (
          <p className="auth-error" id="account-delete-error" role="alert">
            {deleteError}
          </p>
        ) : null}
      </section>
    </div>
  );
}
