import React, { useEffect, useRef, useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import {
  getAccountSyncState,
  retryAccountSync,
  subscribeAccountSync,
} from '../backend/accountSync';

const SAVED_FLASH_MS = 2500;

/**
 * Says out loud what happened to a write.
 *
 * Three states, and none of them guesses: "Saving" while the outbox is not
 * empty, "Saved" for a moment after it drains, and "Not saved to your account
 * yet" with a retry when the last push failed. A write that stays local is
 * never presented as saved.
 */
export default function SyncBadge() {
  const { user, backendEnabled } = useAuth();
  const [state, setState] = useState(getAccountSyncState);
  const [saved, setSaved] = useState(false);
  const previousPending = useRef(getAccountSyncState().pending);

  useEffect(() => {
    if (!backendEnabled || !user) return undefined;
    let timer = null;
    const unsubscribe = subscribeAccountSync((next) => {
      const drained = previousPending.current > 0 && next.pending === 0 && !next.error;
      previousPending.current = next.pending;
      setState(next);
      if (drained) {
        setSaved(true);
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => setSaved(false), SAVED_FLASH_MS);
      }
    });
    return () => {
      unsubscribe();
      if (timer) clearTimeout(timer);
    };
  }, [backendEnabled, user]);

  if (!backendEnabled || !user) return null;

  if (state.error) {
    return (
      <p className="ui-sync" role="status">
        Not saved to your account yet.{' '}
        <button type="button" className="ui-textlink" onClick={retryAccountSync}>
          Try again
        </button>
      </p>
    );
  }
  if (state.pending > 0) {
    return (
      <p className="ui-sync" role="status">
        Saving to your account…
      </p>
    );
  }
  if (saved) {
    return (
      <p className="ui-sync" role="status">
        Saved to your account.
      </p>
    );
  }
  return null;
}
