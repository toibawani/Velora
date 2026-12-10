import React, { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import {
  importLegacyDevice,
  legacyImportFor,
  markLocalMergeHandled,
} from '../backend/accountSync';
import { describeLegacy } from '../utils/legacyImport';

/**
 * The one prompt for data that predates this account.
 *
 * It exists because signing in changes where local data is read from. Every key
 * becomes scoped to the user id, so the old unscoped keys stop being visible the
 * moment the account loads: that is what keeps two accounts apart on one
 * browser, and it is also how a returning reader could sign in and find their
 * notes gone while the notes sat in storage.
 *
 * So the prompt does three things in order:
 *   1. says exactly what it found, family by family, before asking anything;
 *   2. imports on one click, through the same outbox every other write uses;
 *   3. clears the old copy only after the server has confirmed every write, and
 *      says plainly when it has not.
 */
export default function MergePrompt() {
  const { user, backendEnabled } = useAuth();
  const [scan, setScan] = useState(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!backendEnabled || !user) return;
    setScan(legacyImportFor(user.id));
  }, [backendEnabled, user]);

  const summary = useMemo(() => (scan ? describeLegacy(scan) : ''), [scan]);

  if (!scan) return null;

  const add = async () => {
    setBusy(true);
    const outcome = await importLegacyDevice(user.id);
    setBusy(false);
    setResult(outcome);
  };

  const skip = () => {
    markLocalMergeHandled(user.id);
    setScan(null);
  };

  if (result) {
    const added = result.imported.map((entry) => `${entry.count} ${entry.count === 1 ? entry.unit[0] : entry.unit[1]}`);
    return (
      <div className="ui-dialog-backdrop" role="presentation">
        <div className="ui-dialog" role="dialog" aria-modal="true" aria-labelledby="merge-title">
          <h2 id="merge-title">{result.ok ? 'Added to your account' : 'Saved, still sending'}</h2>
          {result.ok ? (
            <p>{added.join(', ')} now belong to your account. The old copy on this device has been removed.</p>
          ) : (
            <p>
              {added.join(', ')} are in your account copy on this device. Your old copy stays here until
              every write reaches the server, so nothing is lost while the connection is poor.
            </p>
          )}
          <div className="ui-dialog-actions">
            <button
              type="button"
              className="ui-btn ui-btn-primary"
              onClick={() => {
                setResult(null);
                setScan(result.ok ? null : legacyImportFor(user.id));
              }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ui-dialog-backdrop" role="presentation">
      <div className="ui-dialog" role="dialog" aria-modal="true" aria-labelledby="merge-title">
        <h2 id="merge-title">Found on this device</h2>
        <p>
          Before you signed in, this browser kept your work locally. Here is what is still here:
          {' '}
          <strong>{summary}</strong>.
        </p>
        <ul className="ui-dialog-list">
          {scan.families.map((family) => (
            <li key={family.id}>
              {family.label}: {family.count} {family.count === 1 ? family.unit[0] : family.unit[1]}
            </li>
          ))}
        </ul>
        {scan.corrupt.length > 0 && (
          <p className="ui-dialog-note">
            {scan.corrupt.length === 1 ? 'One saved item' : `${scan.corrupt.length} saved items`} could not be
            read and will be left untouched.
          </p>
        )}
        <div className="ui-dialog-actions">
          <button type="button" className="ui-btn ui-btn-primary" onClick={add} disabled={busy}>
            {busy ? 'Adding…' : 'Add to my account'}
          </button>
          <button type="button" className="ui-btn ui-btn-secondary" onClick={skip} disabled={busy}>
            Not now
          </button>
        </div>
      </div>
    </div>
  );
}
