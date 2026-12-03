import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { backendEnabled, supabase } from '../backend/supabaseClient';
import { clearProfile, getProfile, saveProfile } from '../utils/localProfile';

/**
 * Who is signed in.
 *
 * Supabase owns the session; this provider only mirrors it into React. There is
 * no custom token, cookie or password code in this file: signUp, signIn,
 * signOut, reset and update are SDK calls, and onAuthStateChange is the only
 * source of truth. Until the first session read resolves, `ready` is false so
 * no screen can flash protected content or the login page.
 *
 * When the build has no Supabase URL and key, accounts are unavailable. The
 * provider reports `backendEnabled: false` and the router lets the local build
 * run; docs/AUTH.md says how to configure a project.
 */
const AuthContext = createContext(null);

const redirectTo = (path) => {
  if (typeof window === 'undefined') return undefined;
  return `${window.location.origin}${process.env.PUBLIC_URL || ''}${path}`;
};

const genericAuthError = (error) => {
  if (process.env.NODE_ENV !== 'production') console.error('[auth]', error);
  return new Error('Email or password is wrong.');
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(!backendEnabled);

  const hydrate = useCallback(async (session) => {
    if (!session?.user) {
      setUser(null);
      return;
    }
    const authUser = session.user;
    let displayName =
      authUser.user_metadata?.display_name || authUser.email?.split('@')[0] || 'Reader';

    if (backendEnabled) {
      const { data } = await supabase
        .from('profiles')
        .select('user_id, display_name')
        .eq('user_id', authUser.id)
        .maybeSingle();
      if (data?.display_name) {
        displayName = data.display_name;
      } else if (authUser.user_metadata?.display_name) {
        // The trigger may not exist on a new project; creating the row here is
        // a convenience, never an authorization decision.
        await supabase
          .from('profiles')
          .upsert({ user_id: authUser.id, display_name: displayName }, { onConflict: 'user_id' });
      }
    }

    setUser({
      id: authUser.id,
      email: authUser.email || null,
      displayName,
      emailVerified: Boolean(authUser.email_confirmed_at),
    });
    // Keep the local name in step so a signed-out reload is not anonymous.
    saveProfile(displayName);
  }, []);

  useEffect(() => {
    if (!backendEnabled) return undefined;
    let active = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!active) return;
        hydrate(data.session).finally(() => {
          if (active) setReady(true);
        });
      })
      .catch((error) => {
        if (process.env.NODE_ENV !== 'production') console.error('[auth] session read failed', error);
        if (active) {
          setUser(null);
          setReady(true);
        }
      });

    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      // Supabase asks that the callback not await other auth calls.
      setTimeout(() => {
        if (!active) return;
        hydrate(session).finally(() => {
          if (active) setReady(true);
        });
      }, 0);
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, [hydrate]);

  const signUp = useCallback(async ({ displayName, email, password }) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { display_name: displayName },
        emailRedirectTo: redirectTo('/verify-email'),
      },
    });
    if (error) throw error;
  }, []);

  const signIn = useCallback(async ({ email, password }) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw genericAuthError(error);
  }, []);

  const signInWithGoogle = useCallback(async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: redirectTo('/home') },
    });
    if (error) throw genericAuthError(error);
  }, []);

  const signOut = useCallback(async () => {
    if (backendEnabled) await supabase.auth.signOut();
    setUser(null);
  }, []);

  const resetPassword = useCallback(async (email) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: redirectTo('/reset-password'),
    });
    if (error) throw error;
  }, []);

  const updatePassword = useCallback(async (password) => {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw new Error('That password could not be saved. Try again.');
  }, []);

  const updateDisplayName = useCallback(
    async (displayName) => {
      if (!user) throw new Error('Sign in first.');
      const { error } = await supabase.auth.updateUser({ data: { display_name: displayName } });
      if (error) throw new Error('That name could not be saved. Try again.');
      const { error: profileError } = await supabase
        .from('profiles')
        .upsert({ user_id: user.id, display_name: displayName }, { onConflict: 'user_id' });
      if (profileError) throw new Error('That name could not be saved. Try again.');
      setUser({ ...user, displayName });
      saveProfile(displayName);
    },
    [user]
  );

  const deleteAccount = useCallback(async () => {
    const { data, error } = await supabase.functions.invoke('delete-account', { method: 'POST' });
    if (error || data?.error) throw new Error('The account could not be deleted. Try again.');
    await supabase.auth.signOut();
    clearProfile();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      ready,
      backendEnabled,
      signUp,
      signIn,
      signInWithGoogle,
      signOut,
      resetPassword,
      updatePassword,
      updateDisplayName,
      deleteAccount,
    }),
    [
      user,
      ready,
      signUp,
      signIn,
      signInWithGoogle,
      signOut,
      resetPassword,
      updatePassword,
      updateDisplayName,
      deleteAccount,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = { children: PropTypes.node };

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}

/** The name to show for the local (no backend configured) build. */
export const localDisplayName = () => getProfile()?.name || null;
