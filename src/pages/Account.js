import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { useAuth } from '../auth/AuthContext';
import { displayNameSchema, fieldError, passwordSchema } from '../auth/schemas';

export default function Account() {
  const { user, backendEnabled, signOut, updateDisplayName, updatePassword, deleteAccount } = useAuth();
  const [name, setName] = useState(user?.displayName || '');
  const [nameError, setNameError] = useState(null);
  const [nameSaved, setNameSaved] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState(null);
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [confirmEmail, setConfirmEmail] = useState('');
  const [deleteError, setDeleteError] = useState(null);
  const [busy, setBusy] = useState(false);

  const saveName = async (event) => {
    event.preventDefault();
    const message = fieldError(displayNameSchema, name);
    setNameError(message);
    setNameSaved(false);
    if (message) return;
    setBusy(true);
    try {
      await updateDisplayName(name.trim());
      setNameSaved(true);
    } catch (error) {
      setNameError(error.message);
    } finally {
      setBusy(false);
    }
  };

  const savePassword = async (event) => {
    event.preventDefault();
    const message = fieldError(passwordSchema, password);
    setPasswordError(message);
    setPasswordSaved(false);
    if (message) return;
    setBusy(true);
    try {
      await updatePassword(password);
      setPassword('');
      setPasswordSaved(true);
    } catch (error) {
      setPasswordError(error.message);
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    setDeleteError(null);
    if (confirmEmail.trim().toLowerCase() !== (user?.email || '').toLowerCase()) {
      setDeleteError('Type the email on this account to confirm.');
      return;
    }
    setBusy(true);
    try {
      await deleteAccount();
    } catch (error) {
      setDeleteError(error.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="ui-page ui-page-narrow">
      <PageHeader
        trail={[{ label: 'Me', to: '/me' }, { label: 'Account' }]}
        title="Account"
        description="Your name, your password, and how to leave."
      />

      {!backendEnabled ? (
        <p className="ui-note" role="status">
          Accounts are not configured in this build, so there is nothing to manage here. Progress
          stays on this device. See <code>docs/AUTH.md</code> to connect a Supabase project.
        </p>
      ) : (
        <>
          <section className="ui-section">
            <h2 className="ui-section-title">You</h2>
            <p className="ui-note">
              Signed in as {user?.email} — {user?.emailVerified ? 'email confirmed' : 'email not confirmed yet'}.
            </p>
          </section>

          <section className="ui-section">
            <h2 className="ui-section-title">Display name</h2>
            <form className="ui-inline-form" onSubmit={saveName}>
              <label className="sr-only" htmlFor="account-name">
                Display name
              </label>
              <input
                id="account-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? 'account-name-error' : undefined}
              />
              <button type="submit" className="ui-btn ui-btn-primary" disabled={busy}>
                Save
              </button>
            </form>
            {nameError ? (
              <p className="auth-error" id="account-name-error" role="alert">
                {nameError}
              </p>
            ) : null}
            {nameSaved ? <p className="ui-note">Name saved.</p> : null}
          </section>

          <section className="ui-section">
            <h2 className="ui-section-title">Password</h2>
            <form className="ui-inline-form" onSubmit={savePassword}>
              <label className="sr-only" htmlFor="account-password">
                New password
              </label>
              <input
                id="account-password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="New password"
                aria-invalid={Boolean(passwordError)}
                aria-describedby={passwordError ? 'account-password-error' : undefined}
              />
              <button type="submit" className="ui-btn ui-btn-secondary" disabled={busy}>
                Save
              </button>
            </form>
            {passwordError ? (
              <p className="auth-error" id="account-password-error" role="alert">
                {passwordError}
              </p>
            ) : null}
            {passwordSaved ? <p className="ui-note">Password changed.</p> : null}
          </section>

          <section className="ui-section">
            <h2 className="ui-section-title">Sign out</h2>
            <button type="button" className="ui-btn ui-btn-secondary" onClick={signOut} disabled={busy}>
              Sign out
            </button>
          </section>

          <section className="ui-section">
            <h2 className="ui-section-title">Delete account</h2>
            <p className="ui-note">
              This removes your progress, notes, questions, next up list and game results, and the
              account itself. It cannot be undone. Type {user?.email} to confirm.
            </p>
            <div className="ui-inline-form">
              <label className="sr-only" htmlFor="account-confirm">
                Email
              </label>
              <input
                id="account-confirm"
                value={confirmEmail}
                onChange={(event) => setConfirmEmail(event.target.value)}
                placeholder={user?.email || 'your email'}
                aria-describedby={deleteError ? 'account-delete-error' : undefined}
              />
              <button type="button" className="ui-btn ui-btn-secondary" onClick={remove} disabled={busy}>
                Delete account
              </button>
            </div>
            {deleteError ? (
              <p className="auth-error" id="account-delete-error" role="alert">
                {deleteError}
              </p>
            ) : null}
          </section>
        </>
      )}
    </div>
  );
}
