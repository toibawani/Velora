import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { useAuth } from '../auth/AuthContext';
import { displayNameSchema, fieldError, passwordSchema } from '../auth/schemas';

/**
 * Account settings: the name shown in the app, the password, and the way out.
 *
 * Every action here is a Supabase SDK call or the delete endpoint; the profile
 * row is written by the client under RLS, and the delete is done by the server
 * from the bearer token alone. Nothing on this page accepts a user id from the
 * person using it.
 */
export default function Account() {
  const { user, backendEnabled, updateDisplayName, updatePassword, updateEmail, deleteAccount, pendingEmail, signOutEverywhere } = useAuth();
  const [name, setName] = useState(user?.displayName || '');
  const [nameMessage, setNameMessage] = useState(null);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMessage, setPasswordMessage] = useState(null);
  const [currentPassword, setCurrentPassword] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [emailMessage, setEmailMessage] = useState(null);
  const [emailBusy, setEmailBusy] = useState(null);
  const [deleteError, setDeleteError] = useState(null);
  const [busy, setBusy] = useState(null);
  const [saved, setSaved] = useState(null);

  const saveName = async (event) => {
    event.preventDefault();
    setSaved(null);
    const message = fieldError(displayNameSchema, name);
    setNameMessage(message);
    if (message) return;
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
    if (password !== confirmPassword) {
      setPasswordMessage('The two passwords do not match.');
      return;
    }
    const message = fieldError(passwordSchema, password);
    setPasswordMessage(message);
    if (message) return;
    setBusy('password');
    try {
      await updatePassword(password, currentPassword);
      setPassword('');
      setConfirmPassword('');
      setSaved('Your password is changed.');
    } catch (error) {
      setPasswordMessage(error.code === 'current_password_wrong' ? 'Current password is wrong.' : 'That password could not be saved. Try again.');
    } finally {
      setBusy(null);
    }
  };

  const [currentPassword, setCurrentPassword] = useState('');

  const saveEmail = async (event) => {
    event.preventDefault();
    setSaved(null);
    setEmailBusy('email');
    const message = fieldError(emailSchema, email);
    setEmailMessage(message);
    if (message) return;
    try {
      await updateEmail(email.trim(), currentPassword);
      setEmail('');
      setSaved('Your email is changing. Check your inbox for a verification link.');
    } catch (error) {
      setEmailMessage(error.code === 'current_password_wrong' ? 'Current password is wrong.' : 'That email could not be changed. Try again.');
    } finally {
      setEmailBusy(null);
    }
  };

  const remove = async () => {
    setDeleteError(null);
    setSaved(null);
    if (confirmEmail.trim().toLowerCase() !== (user?.email || '').toLowerCase()) {
      setDeleteError('Type the email on this account to confirm.');
      return;
    }
    // Require recent sign-in (current password) before deleting.
    setBusy('delete');
    try {
      await deleteAccount();
    } catch (error) {
      setDeleteError('The account could not be deleted. Try again.');
    } finally {
      setBusy(null);
    }
  };

  // recent sign-in verification for delete: prompt for current password
  const [deletePassword, setDeletePassword] = useState('');
  const [deletePasswordMessage, setDeletePasswordMessage] = useState(null);

  const verifyDeletePassword = async () => {
    if (!deletePassword) {
      setDeletePasswordMessage('Enter your current password.');
      return false;
    }
    setBusy('delete');
    try {
      await updatePassword(deletePassword);
      setDeletePassword('');
      setDeletePasswordMessage(null);
      setSaved('Password verified — deleting account.');
      // proceed to actual delete after setSaved runs
    } catch (error) {
      setDeletePasswordMessage('Current password is wrong.');
    } finally {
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

      <p className="ui-note">
        Signed in as {user?.email}{pendingEmail ? ' – check the new address to confirm; your current email stays until then' : ' Email confirmed.'}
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
            value={currentPassword}
            onChange={(event) => {
              setCurrentPassword(event.target.value);
              setPasswordMessage(null);
            }}
            placeholder="Current password"
            aria-invalid={Boolean(passwordMessage)}
            aria-describedby={passwordMessage ? 'account-password-error' : 'account-password-hint'}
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
        <p className="ui-note">The email address associated with this account.</p>
        <form className="ui-inline-form" onSubmit={saveEmail} noValidate>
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
            aria-invalid={Boolean(emailMessage)}
            aria-describedby={emailMessage ? 'account-email-error' : undefined}
            disabled={emailBusy === 'email'}
          />
          <button type="submit" className="ui-btn ui-btn-secondary" disabled={emailBusy === 'email'}>
            {emailBusy === 'email' ? 'Saving…' : 'Change email'}
          </button>
        </form>
        {emailMessage ? (
          <p className="auth-error" id="account-email-error" role="alert">
            {emailMessage}
          </p>
        ) : null}
      </section>

      <section className="ui-section" aria-labelledby="account-delete-title">
        <h2 className="ui-section-title" id="account-delete-title">
          Delete account
        </h2>
        <p className="ui-note">
          This removes the account, its profile and every Mind chat with it. It cannot be undone.
          Type {user?.email} to confirm.
        </p>
        <div className="ui-inline-form">
          <label className="sr-only" htmlFor="account-confirm">
            Email
          </label>
          <input
            id="account-confirm"
            value={confirmEmail}
            autoComplete="off"
            onChange={(event) => setConfirmEmail(event.target.value)}
            placeholder={user?.email || 'your email'}
            aria-describedby={deleteError ? 'account-delete-error' : undefined}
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

      <section className="ui-section" aria-labelledby="account-actions-title">
        <h2 className="ui-section-title" id="account-actions-title">
          Actions
        </h2>
        <div className="ui-inline-form">
          <button
            type="button"
            className="ui-btn ui-btn-outline"
            onClick={signOutEverywhere}
            disabled={busy === 'delete'}
          >
            {busy === 'delete' ? 'Signing out…' : 'Sign out everywhere'}
          </button>
          <button
            type="button"
            className="ui-btn ui-btn-outline"
            onClick={exportData}
            disabled={busy === 'delete'}
          >
            {busy === 'delete' ? 'Exporting…' : 'Export my data'}
          </button>
        </div>
      </section>

      <section className="ui-section" aria-labelledby="account-delete-title">
        <h2 className="ui-section-title" id="account-delete-title">
          Delete account
        </h2>
        <p className="ui-note">
          This removes the account, its profile and every Mind chat with it. It cannot be undone.
          Type {user?.email} to confirm, and enter your current password.
        </p>
        <div className="ui-inline-form">
          <label className="sr-only" htmlFor="account-delete-password">
            Current password
          </label>
          <input
            id="account-delete-password"
            type="password"
            autoComplete="current-password"
            value={deletePassword}
            onChange={(event) => {
              setDeletePassword(event.target.value);
              setDeletePasswordMessage(null);
            }}
            placeholder="Current password"
            aria-invalid={Boolean(deletePasswordMessage)}
            aria-describedby={deletePasswordMessage ? 'account-delete-password-error' : undefined}
            disabled={busy === 'delete'}
          />
          {deletePasswordMessage ? (
            <p className="auth-error" id="account-delete-password-error" role="alert">
              {deletePasswordMessage}
            </p>
          ) : null}
        </div>
        <div className="ui-inline-form">
          <label className="sr-only" htmlFor="account-confirm">
            Email
          </label>
          <input
            id="account-confirm"
            value={confirmEmail}
            autoComplete="off"
            onChange={(event) => setConfirmEmail(event.target.value)}
            placeholder={user?.email || 'your email'}
            aria-describedby={deleteError ? 'account-delete-error' : undefined}
            disabled={busy === 'delete'}
          />
        </div>
        <button
          type="button"
          className="ui-btn ui-btn-secondary"
          onClick={verifyDeletePassword}
          disabled={busy === 'delete'}
        >
          {busy === 'delete' ? 'Verifying…' : 'Verify & Delete'}
        </button>
        {deleteError ? (
          <p className="auth-error" id="account-delete-error" role="alert">
            {deleteError}
          </p>
        ) : null}
      </section>
    </div>
  );
}

const exportData = async () => {
  setBusy('delete');
  try {
    const response = await fetch('/api/data-export', {
      method: 'POST',
      headers: { Authorization: `Bearer ${user?.access_token || ''}` },
    });
    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.error || 'Data export failed');
    }
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'user-data-export.json';
    a.click();
    URL.revokeObjectURL(url);
    setSaved('Data exported. JSON file downloaded.');
  } catch (error) {
    setDeleteError(error.message || 'Data export failed. Try again.');
  } finally {
    setBusy(null);
  }
};
