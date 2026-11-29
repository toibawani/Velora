import PropTypes from 'prop-types';
import React, { useEffect, useRef, useState } from 'react';
import { backendEnabled } from '../backend/supabaseClient';
import {
  cancelAccountDeletion,
  exportMyData,
  fetchDeletionRequest,
  getSessionUser,
  onAuthChange,
  pushConsent,
  requestAccountDeletion,
  sendMagicLink,
  signOut,
} from '../backend/api';
import {
  CONSENT_LOCALES,
  DEFAULT_LOCALE,
  DELETION_PHRASE,
  GRACE_PERIOD_DAYS,
  NOTICE_PURPOSES,
  POLICY_UPDATED,
  confirmationMatches,
  grievanceContact,
} from '../backend/dpdp';
import { markConsentUploaded, readConsent, recordConsent } from '../utils/consent';
import { clearStoredData } from '../utils/storage';
import SyncStatus from './SyncStatus';

/**
 * The account, in Settings.
 *
 * Three rules shape this component:
 *
 *  1. It is not on the way in. Nothing here is reachable from the cover, the
 *     landing page or setup. Reading works without an account.
 *  2. When no backend is configured, the section still renders, because a
 *     Settings page that silently omits a feature is a page that lies by
 *     omission. It says one plain sentence and offers no control.
 *  3. Every failure is a BackendError's message, printed as text. React escapes
 *     it, so an error string from a provider can never become markup.
 *
 * What changed with the DPDP work: a sign-in link is now preceded by the
 * itemised consent notice (what data, which purpose, how long), consent is
 * recorded in this browser before the address is sent anywhere, and the
 * signed-in state carries the two rights the Act gives a person that a static
 * site can actually implement — export, and erasure with a grace period.
 */

const DISABLED_LINE =
  'Accounts are not switched on in this build. Everything here works without one.';

const DATE = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const formatDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'a scheduled date' : DATE.format(date);
};

function AccountSection({ onNavigate }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(backendEnabled);
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);

  const [locale, setLocale] = useState(DEFAULT_LOCALE);
  const [granted, setGranted] = useState(() => readConsent()?.purposes?.filter((p) => p.granted).map((p) => p.id) || []);

  const [confirming, setConfirming] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const [alsoLocal, setAlsoLocal] = useState(true);
  const [deletion, setDeletion] = useState(null);
  const mounted = useRef(true);

  const requiredGranted = NOTICE_PURPOSES.filter((purpose) => purpose.required).every((purpose) =>
    granted.includes(purpose.id),
  );

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (!backendEnabled) return undefined;

    getSessionUser()
      .then((sessionUser) => {
        if (mounted.current) setUser(sessionUser);
      })
      .catch(() => {
        if (mounted.current) setUser(null);
      })
      .finally(() => {
        if (mounted.current) setChecking(false);
      });

    const unsubscribe = onAuthChange((sessionUser) => {
      if (mounted.current) {
        setUser(sessionUser);
        setNotice(null);
      }
    });

    return () => {
      mounted.current = false;
      unsubscribe();
    };
  }, []);

  // A new account: upload the consent record that was written before the link
  // was requested, once. The mark is set only when the write returned a count,
  // so a failed upload is retried on the next render rather than forgotten.
  useEffect(() => {
    if (!user) return;
    const stored = readConsent();
    if (!stored || stored.uploadedAt) return;
    Promise.resolve(pushConsent(stored))
      .then((written) => {
        if (typeof written === 'number' && written > 0) markConsentUploaded(stored);
      })
      .catch(() => {
        // The account screen says nothing about this: the local record is the
        // original, and the privacy page states that the copy is pending.
      });
  }, [user]);

  useEffect(() => {
    if (!user) {
      setDeletion(null);
      return;
    }
    Promise.resolve(fetchDeletionRequest())
      .then((request) => {
        if (mounted.current) setDeletion(request || null);
      })
      .catch(() => {
        if (mounted.current) setDeletion(null);
      });
  }, [user]);

  const togglePurpose = (id) => {
    setGranted((current) =>
      current.includes(id) ? current.filter((purpose) => purpose !== id) : [...current, id],
    );
    setNotice(null);
  };

  const handleSendLink = async (event) => {
    event.preventDefault();
    if (busy) return;
    if (!requiredGranted) {
      setNotice({
        tone: 'error',
        text: 'Tick the account purpose first. Without it there is no lawful basis to send the link.',
      });
      return;
    }

    // Consent is written here, before the address leaves the browser.
    const saved = recordConsent(granted, locale);
    if (!saved.ok) {
      setNotice({ tone: 'error', text: saved.reason });
      return;
    }

    setBusy(true);
    setNotice(null);
    try {
      await sendMagicLink(email);
      setNotice({
        tone: 'info',
        text: `If that address can receive mail, a sign-in link is on its way to ${email.trim()}. Open it on this device to finish signing in. Your consent was recorded on this device and will be attached to the account when you open the link.`,
      });
    } catch (error) {
      setNotice({
        tone: 'error',
        text: error && error.message ? error.message : 'That did not work. Try again.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    if (busy) return;
    setBusy(true);
    setNotice(null);
    try {
      await signOut();
      setUser(null);
      setNotice({ tone: 'info', text: 'Signed out on this device. Progress stays here.' });
    } catch (error) {
      setNotice({
        tone: 'error',
        text: error && error.message ? error.message : 'That did not work. Try again.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleExport = async () => {
    if (busy) return;
    setBusy(true);
    setNotice(null);
    try {
      const data = await exportMyData();
      const blob = new Blob([JSON.stringify(data ?? {}, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'velora-my-data.json';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      setNotice({ tone: 'info', text: 'Your data was downloaded as one JSON file.' });
    } catch (error) {
      setNotice({
        tone: 'error',
        text: error && error.message ? error.message : 'That did not work. Try again.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleConfirmDeletion = async (event) => {
    event.preventDefault();
    if (busy || !confirmationMatches(confirmText)) return;
    setBusy(true);
    setNotice(null);
    try {
      const request = await requestAccountDeletion();
      const cleared = alsoLocal ? clearStoredData() : 0;
      setDeletion(request || { scheduledFor: null });
      setConfirming(false);
      setConfirmText('');
      setNotice({
        tone: 'info',
        text: `Requested. The rows this account holds are erased on ${formatDate(
          request && request.scheduledFor,
        )} unless you cancel first.${
          alsoLocal
            ? ` The ${cleared} saved ${cleared === 1 ? 'item' : 'items'} in this browser were cleared now, and that cannot be undone.`
            : ' The saved items in this browser were left alone.'
        }`,
      });
    } catch (error) {
      setNotice({
        tone: 'error',
        text: error && error.message ? error.message : 'That did not work. Try again.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleCancelDeletion = async () => {
    if (busy) return;
    setBusy(true);
    setNotice(null);
    try {
      await cancelAccountDeletion();
      setDeletion(null);
      setNotice({ tone: 'info', text: 'Deletion cancelled. Nothing was erased.' });
    } catch (error) {
      setNotice({
        tone: 'error',
        text: error && error.message ? error.message : 'That did not work. Try again.',
      });
    } finally {
      setBusy(false);
    }
  };

  const grievance = grievanceContact();

  return (
    <section className="st-section" aria-labelledby="st-account">
      <h2 id="st-account">Account</h2>

      {!backendEnabled && <p className="st-section-note">{DISABLED_LINE}</p>}

      {backendEnabled && checking && (
        <p className="st-section-note" role="status">
          Checking whether this browser is signed in.
        </p>
      )}

      {backendEnabled && !checking && user && (
        <>
          <p className="st-section-note">
            Signed in as {user.email || 'this account'}. Progress is copied to it, so another
            device that signs in with the same address sees the same topics. Notes, questions and
            study minutes are not copied.
          </p>

          <div className="st-account-actions">
            <button type="button" className="st-secondary" onClick={handleExport} disabled={busy}>
              Download my data
            </button>
            <button type="button" className="st-danger" onClick={handleSignOut} disabled={busy}>
              {busy ? 'Working' : 'Sign out'}
            </button>
          </div>

          <SyncStatus />

          <div className="st-danger-zone">
            <h3>Delete my account</h3>

            {deletion ? (
              <>
                <p className="st-section-note" role="status">
                  Erasure requested. The rows are deleted on{' '}
                  {formatDate(deletion.scheduledFor)}. Until then the request can be cancelled and
                  nothing is removed.
                </p>
                <button
                  type="button"
                  className="st-secondary"
                  onClick={handleCancelDeletion}
                  disabled={busy}
                >
                  Keep my account
                </button>
              </>
            ) : confirming ? (
              <form className="st-delete-form" onSubmit={handleConfirmDeletion}>
                <p className="st-section-note">
                  This removes the profile, progress, consent records and any explanations you
                  submitted, and it cannot be undone once the {GRACE_PERIOD_DAYS}-day period ends.
                  A record with no personal data is kept to show that the deletion happened.
                </p>
                <label className="st-label" htmlFor="st-delete-confirm">
                  Type “{DELETION_PHRASE}” to confirm
                </label>
                <input
                  id="st-delete-confirm"
                  className="st-account-input"
                  type="text"
                  value={confirmText}
                  onChange={(event) => setConfirmText(event.target.value)}
                  autoComplete="off"
                  spellCheck="false"
                />
                <label className="st-check">
                  <input
                    type="checkbox"
                    checked={alsoLocal}
                    onChange={(event) => setAlsoLocal(event.target.checked)}
                  />
                  <span>Also clear what is saved in this browser (cannot be undone)</span>
                </label>
                <div className="st-account-actions">
                  <button
                    type="submit"
                    className="st-danger"
                    disabled={busy || !confirmationMatches(confirmText)}
                  >
                    Delete my account
                  </button>
                  <button
                    type="button"
                    className="st-link"
                    onClick={() => {
                      setConfirming(false);
                      setConfirmText('');
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <p className="st-section-note">
                  Erases everything this account holds after a {GRACE_PERIOD_DAYS}-day grace
                  period. Download a copy first if you want to keep your progress.
                </p>
                <button
                  type="button"
                  className="st-danger"
                  onClick={() => setConfirming(true)}
                  disabled={busy}
                >
                  Delete my account
                </button>
              </>
            )}
          </div>
        </>
      )}

      {backendEnabled && !checking && !user && (
        <>
          <p className="st-section-note">
            Optional. An account copies your progress between devices and lets you submit an
            explanation for review. There is no password: you type an address and open the link it
            sends. Reading, games and simulations work without it.
          </p>

          <fieldset className="st-consent">
            <legend>Notice before you sign in</legend>
            <div className="st-consent-locale" role="group" aria-label="Notice language">
              {CONSENT_LOCALES.map((code) => (
                <button
                  key={code}
                  type="button"
                  className={code === locale ? 'st-locale is-current' : 'st-locale'}
                  aria-pressed={code === locale}
                  onClick={() => setLocale(code)}
                >
                  {code === 'en' ? 'English' : 'हिंदी'}
                </button>
              ))}
            </div>

            <p className="st-consent-lede">
              {locale === 'hi'
                ? 'यह सूचना डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम, 2023 के तहत दी जा रही है। नीचे दिया गया प्रत्येक उद्देश्य अलग है और अलग से सहमति मांगता है।'
                : 'This is the notice required by the Digital Personal Data Protection Act, 2023. Each purpose below is separate and needs its own consent. Nothing is ticked for you.'}
            </p>

            {NOTICE_PURPOSES.map((purpose) => (
              <label className="st-consent-option" key={purpose.id}>
                <input
                  type="checkbox"
                  aria-label={purpose.label[locale]}
                  checked={granted.includes(purpose.id)}
                  onChange={() => togglePurpose(purpose.id)}
                />
                <span className="st-consent-body">
                  <strong>
                    {purpose.label[locale]}
                    {purpose.required ? ' (needed for an account)' : ' (optional)'}
                  </strong>
                  <span className="st-consent-line">{purpose.purpose[locale]}</span>
                  <span className="st-consent-line">
                    <span className="st-consent-key">
                      {locale === 'hi' ? 'डेटा' : 'Data'}:
                    </span>{' '}
                    {purpose.data[locale].join(' · ')}
                  </span>
                  <span className="st-consent-line">
                    <span className="st-consent-key">
                      {locale === 'hi' ? 'अवधि' : 'Kept'}:
                    </span>{' '}
                    {purpose.retention[locale]}
                  </span>
                </span>
              </label>
            ))}

            <p className="st-consent-links">
              {locale === 'hi' ? 'पढ़ें' : 'Read the'}{' '}
              {onNavigate ? (
                <button type="button" className="st-link" onClick={() => onNavigate('privacy')}>
                  {locale === 'hi' ? 'गोपनीयता सूचना' : 'Privacy notice'}
                </button>
              ) : (
                <span>{locale === 'hi' ? 'गोपनीयता सूचना' : 'Privacy notice'}</span>
              )}{' '}
              {locale === 'hi' ? 'और' : 'and the'}{' '}
              {onNavigate ? (
                <button type="button" className="st-link" onClick={() => onNavigate('terms')}>
                  {locale === 'hi' ? 'सेवा की शर्तें' : 'Terms of Service'}
                </button>
              ) : (
                <span>{locale === 'hi' ? 'सेवा की शर्तें' : 'Terms of Service'}</span>
              )}
              . {locale === 'hi' ? 'अंतिम अद्यतन' : 'Last updated'} {POLICY_UPDATED}.
            </p>

            <p className="st-consent-withdraw">
              {locale === 'hi'
                ? 'सहमति वापस लेना उतना ही आसान है जितना देना: नीचे दिए गए बॉक्स हटाएं, या बाद में खाता हटाएं।'
                : 'Withdrawing consent is as easy as giving it: untick a box here, or delete the account. A withdrawal is recorded as a new event; the old record is never rewritten.'}
            </p>
          </fieldset>

          <form className="st-account-form" onSubmit={handleSendLink}>
            <label className="st-label" htmlFor="st-account-email">
              Email address
            </label>
            <input
              id="st-account-email"
              className="st-account-input"
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setNotice(null);
              }}
              placeholder="you@example.com"
              aria-describedby={notice ? 'st-account-notice' : undefined}
            />
            <button type="submit" className="st-primary" disabled={busy || !requiredGranted}>
              {busy ? 'Sending the link' : 'Send me a sign-in link'}
            </button>
          </form>
        </>
      )}

      {notice && (
        <p
          className="st-notice-quiet"
          id="st-account-notice"
          role={notice.tone === 'error' ? 'alert' : 'status'}
        >
          {notice.text}
        </p>
      )}

      <p className="st-consent-withdraw">
        {grievance ? (
          <>
            Data queries and grievances: <a href={`mailto:${grievance}`}>{grievance}</a>.
          </>
        ) : (
          <>
            No grievance address is configured in this build, so this page does not print one. Set
            <code> REACT_APP_GRIEVANCE_EMAIL </code> before launch; the Data Protection Board is the
            route if a grievance is not resolved.
          </>
        )}
      </p>
    </section>
  );
}

AccountSection.propTypes = {
  onNavigate: PropTypes.func,
};

AccountSection.defaultProps = {
  onNavigate: null,
};

export default AccountSection;
