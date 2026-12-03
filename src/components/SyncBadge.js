import React, { useEffect, useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import {
  getAccountSyncState,
  retryAccountSync,
  subscribeAccountSync,
} from '../backend/accountSync';

/** Says out loud when a write has not reached the account yet. */
export default function SyncBadge() {
  const { user, backendEnabled } = useAuth();
  const [state, setState] = useState(getAccountSyncState);

  useEffect(() => {
    if (!backendEnabled || !user) return undefined;
    return subscribeAccountSync(setState);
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
  return null;
}
