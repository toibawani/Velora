import React, { useEffect, useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import {
  markLocalMergeHandled,
  mergeLocalIntoAccount,
  needsLocalMerge,
} from '../backend/accountSync';

/**
 * One dialog, once per account, on a device that already has progress.
 *
 * Add merges this device's notes, questions, next up, game results and progress
 * into the account (the server upserts, so a larger best score and the newest
 * note win). Skip records the decision and keeps the account's own copy. The
 * dialog never blocks the page behind it for more than a moment.
 */
export default function MergePrompt() {
  const { user, backendEnabled } = useAuth();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!backendEnabled || !user) return;
    setOpen(needsLocalMerge(user.id));
  }, [backendEnabled, user]);

  if (!open || !user) return null;

  const add = async () => {
    setBusy(true);
    await mergeLocalIntoAccount(user.id);
    setBusy(false);
    setOpen(false);
  };

  const skip = () => {
    markLocalMergeHandled(user.id);
    setOpen(false);
  };

  return (
    <div className="ui-dialog-backdrop" role="presentation">
      <div className="ui-dialog" role="dialog" aria-modal="true" aria-labelledby="merge-title">
        <h2 id="merge-title">Progress on this device</h2>
        <p>
          We found progress on this device. Add it to your account? Your notes, questions, next up
          list, game results and reading progress will be merged in.
        </p>
        <div className="ui-dialog-actions">
          <button type="button" className="ui-btn ui-btn-primary" onClick={add} disabled={busy}>
            {busy ? 'Adding…' : 'Add'}
          </button>
          <button type="button" className="ui-btn ui-btn-secondary" onClick={skip} disabled={busy}>
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
