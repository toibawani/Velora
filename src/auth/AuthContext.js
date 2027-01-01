import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { backendEnabled, supabase, supabaseProjectHost } from '../backend/supabaseClient';
import { BASENAME } from '../utils/basePath';
import { setStorageNamespace } from '../utils/storage';
import { clearProfile, getProfile, saveProfile } from '../utils/localProfile';

/**
 * Who is signed in.
 *
 * Supabase owns the session; this provider only mirrors it into React. There is
 * no custom token, cookie, password or crypto code in this file: signUp,
 * signInWithPassword, signOut, resetPasswordForEmail and updateUser are SDK
 * calls, and onAuthStateChange is the only source of truth for a change.
 *
 * `ready` stays false until the first session read has resolved, so a
 * signed-in reload never flashes the login page and a sign-out never flashes
 * protected content.
 *
 * An unverified account is signed in as far as Supabase is concerned, but
 * `user.emailVerified` is false and the router keeps it on /verify-email. The
 * gate is enforced here and again by the API, which only trusts a token whose
 * user Supabase will confirm.
 *
 * When the build has no Supabase URL and key, accounts are unavailable and
 * `backendEnabled` is false; the router says so instead of pretending.
 */
const AuthContext = createContext(null);

export const AUTH_ERROR = {
  BAD_CREDENTIALS: 'bad_credentials',
  UNVERIFIED: 'unverified',
  RATE_LIMITED: 'rate_limited',
  NETWORK: 'network',
  PROVIDER_DISABLED: 'provider_disabled',
  CURRENT_PASSWORD: 'current_password_wrong',
  EMAIL_EXISTS: 'email_exists',
  UNKNOWN: 'unknown',
};

/** A thrown auth error carries a code so a page can choose its own words. */
export class AuthError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

/**
 * The origin an email link should return to.
 *
 * By default this is wherever the app is open. That is right on a deployed
 * site and wrong the moment somebody reads email on a phone: a link built from
 * `localhost` or `127.0.0.1` points at the phone itself, and the browser says
 * the site cannot be reached. REACT_APP_APP_ORIGIN lets a deployment or a
 * LAN test pin the address to something every device can resolve. It is
 * scheme + host (+ port) only; the path is added per link.
 */
export const authOrigin = () => {
  const configured = String(process.env.REACT_APP_APP_ORIGIN || '')
    .trim()
    .replace(/\/+$/, '');
  if (configured) {
    try {
      const url = new URL(configured);
      if (url.protocol === 'http:' || url.protocol === 'https:') return url.origin;
    } catch {
      // A malformed value is a configuration mistake, not a reason to break
      // every sign-in; fall back to the address the app is on.
    }
  }
  if (typeof window === 'undefined') return '';
  return window.location.origin;
};

/**
 * An absolute link for an email to come back to.
 *
 * Built from BASENAME rather than PUBLIC_URL: in development PUBLIC_URL is
 * "/", and concatenating that with "/auth/callback" produces a URL with a
 * double slash, which Supabase will not match against the redirect allow list.
 */
const absoluteUrl = (path) => {
  const origin = authOrigin();
  if (!origin) return undefined;
  return `${origin}${BASENAME === '/' ? '' : BASENAME}${path}`;
};

/**
 * The API lives at the origin root (Vercel functions, and the local dev server),
 * not under the Pages subpath, so this is never prefixed with PUBLIC_URL.
 */
const API_ROOT = '/api';

/**
 * Supabase's errors are for developers. These are for people, and the two
 * sign-in failures deliberately read the same so the form cannot be used to
 * ask which addresses have accounts.
 */
const classify = (error) => {
  if (process.env.NODE_ENV !== 'production' && error) console.error('[auth]', error);
  const status = error?.status;
  const code = String(error?.code || '');
  const message = String(error?.message || '');
  if (code === 'email_not_confirmed' || /email not confirmed/i.test(message)) {
    return new AuthError(AUTH_ERROR.UNVERIFIED, 'Confirm your email before signing in.');
  }
  if (
    code === 'user_already_exists' ||
    code === 'email_exists' ||
    /already registered|already exists/i.test(message)
  ) {
    return new AuthError(AUTH_ERROR.EMAIL_EXISTS, 'That email already has an account.');
  }
  if (status === 429 || code === 'over_email_send_rate_limit' || /rate limit/i.test(message)) {
    return new AuthError(AUTH_ERROR.RATE_LIMITED, 'Too many attempts. Wait a minute and try again.');
  }
  if (/fetch|network/i.test(message) && !status) {
    // "Check your connection" is wrong when the connection is fine and the
    // project is gone; the notice above the form names the host instead.
    return new AuthError(AUTH_ERROR.NETWORK, 'Could not reach the sign-in service. Try again.');
  }
  return new AuthError(AUTH_ERROR.BAD_CREDENTIALS, 'Email or password is wrong.');
};

const readSession = async () => {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(!backendEnabled);
  /**
   * null until a probe answers, then whether the configured project is there.
   *
   * This exists because configuration and reachability are different failures:
   * a `.env` pointing at a deleted or paused project is "set up" and still
   * cannot sign anyone in. It is deliberately only a notice — a reader who is
   * signed in and offline must not be locked out of their own notes.
   */
  const [backendReachable, setBackendReachable] = useState(null);
  /**
   * Whether the project has Google OAuth switched on.
   *
   * null until the settings call answers. This matters because signInWithOAuth
   * leaves the app as a full-page redirect: if the provider is disabled, the
   * reader is dropped on a raw Supabase JSON error with no way back. The
   * button is hidden when the answer is a definite no, and the provider call
   * is guarded in case the settings probe failed.
   */
  const [googleEnabled, setGoogleEnabled] = useState(null);
  /**
   * Pending email change: the user requested a new email but hasn't confirmed
   * it yet. Until confirmation, the current email stays active.
   */
  const [pendingEmail, setPendingEmail] = useState(null);
  // Read inside hydrate without making it a dependency of the auth listener.
  const pendingEmailRef = useRef(null);
  useEffect(() => {
    if (!backendEnabled) return undefined;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    fetch(`${process.env.REACT_APP_SUPABASE_URL}/auth/v1/health`, {
      signal: controller.signal,
      headers: { apikey: process.env.REACT_APP_SUPABASE_ANON_KEY },
    })
      .then((response) => setBackendReachable(response.ok))
      .catch(() => setBackendReachable(false))
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  useEffect(() => {
    if (!backendEnabled) return undefined;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    fetch(`${process.env.REACT_APP_SUPABASE_URL}/auth/v1/settings`, {
      signal: controller.signal,
      headers: { apikey: process.env.REACT_APP_SUPABASE_ANON_KEY },
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (data?.external) {
          setGoogleEnabled(Boolean(data.external.google));
        }
      })
      .catch(() => {
        // Unknown is not the same as disabled: keep the button and let the
        // provider answer. The guard below still catches a definite no.
      })
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  /**
   * Turn a Supabase session into the shape the app reads.
   *
   * The display name comes from the profiles row, which the database creates
   * with a trigger on signup. The upsert is a fallback for a project where that
   * migration has not been applied yet; it is never an authorization decision.
   */
  const hydrate = useCallback(async (session) => {
    if (!session?.user) {
      setUser(null);
      setStorageNamespace(null);
      return;
    }

    const authUser = session.user;
    const fallbackName =
      authUser.user_metadata?.display_name || authUser.email?.split('@')[0] || 'Reader';
    let displayName = fallbackName;

    if (backendEnabled) {
      const { data } = await supabase
        .from('profiles')
        .select('id, display_name')
        .eq('id', authUser.id)
        .maybeSingle();
      if (data?.display_name) {
        displayName = data.display_name;
      } else {
        await supabase
          .from('profiles')
          .upsert({ id: authUser.id, display_name: fallbackName }, { onConflict: 'id' });
      }
    }

    // Scope every local key to this account before any screen reads one.
    setStorageNamespace(authUser.id);
    // A pending change is only a label: the address on the account is the one
    // Supabase confirmed. Writing the new address here before confirmation
    // would show a mailbox the user does not own yet, and marking the account
    // unverified would lock them out of the app while they wait.
    if (pendingEmailRef.current && authUser.email === pendingEmailRef.current) {
      pendingEmailRef.current = null;
      setPendingEmail(null);
    }
    setUser({
      id: authUser.id,
      email: authUser.email || null,
      displayName,
      // Phone accounts are not supported, so an email confirmation is the only
      // proof of ownership this app accepts.
      emailVerified: Boolean(authUser.email_confirmed_at || authUser.confirmed_at),
    });
    saveProfile(displayName);
  }, []);

  useEffect(() => {
    if (!backendEnabled) return undefined;
    let active = true;

    readSession()
      .then((session) => hydrate(session))
      .catch((error) => {
        if (process.env.NODE_ENV !== 'production') console.error('[auth] session read failed', error);
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setReady(true);
      });

    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      // Supabase asks that this callback not await other auth calls; the
      // deferred hydrate keeps it out of the SDK's own update cycle.
      window.setTimeout(() => {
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
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { display_name: displayName },
        // The confirmation link lands on the callback, which exchanges the code
        // and then decides where to go.
        emailRedirectTo: absoluteUrl('/auth/callback'),
      },
    });
    if (error) throw classify(error);
    // With confirmation on, Supabase returns a user but no session. Either way
    // the caller shows "check your email"; the address is never confirmed here.
    return { needsVerification: !data.session };
  }, []);

  const resendVerification = useCallback(async (email) => {
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
      options: { emailRedirectTo: absoluteUrl('/auth/callback') },
    });
    if (error) throw classify(error);
  }, []);

  const signIn = useCallback(async ({ email, password }) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw classify(error);
    if (data.user && !data.user.email_confirmed_at && !data.user.confirmed_at) {
      throw new AuthError(AUTH_ERROR.UNVERIFIED, 'Confirm your email before signing in.');
    }
  }, []);

  const signInWithGoogle = useCallback(async (next) => {
    if (googleEnabled === false) {
      throw new AuthError(
        AUTH_ERROR.PROVIDER_DISABLED,
        'Google sign-in is not enabled for this project. Use your email and password.'
      );
    }
    const redirect = next && next.startsWith('/') && !next.startsWith('//') ? next : '/home';
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: absoluteUrl('/auth/callback'),
        queryParams: { next },
      },
    });
    if (error) throw classify(error);
    return redirect;
  }, [googleEnabled]);

  const signOut = useCallback(async (options) => {
    if (backendEnabled) {
      const { error } = await supabase.auth.signOut(options);
      if (error) {
        if (error.code === 'invalid_grant') throw new AuthError(AUTH_ERROR.UNKNOWN, 'Session expired. Sign in again.');
        throw new AuthError(AUTH_ERROR.UNKNOWN, 'Could not sign out. Try again.');
      }
    }
    pendingEmailRef.current = null;
    setPendingEmail(null);
    setStorageNamespace(null);
    setUser(null);
  }, []);

  /** Re-prove the signed-in password without changing anything. */
  const verifyPassword = useCallback(
    async (currentPassword) => {
      if (!user) throw new AuthError(AUTH_ERROR.UNKNOWN, 'Sign in first.');
      const { error } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: currentPassword,
      });
      if (error) {
        throw new AuthError(AUTH_ERROR.CURRENT_PASSWORD, 'Current password is wrong.');
      }
    },
    [user]
  );

  /**
   * Every row this account owns, as a JSON blob the browser downloads.
   * The endpoint takes only the bearer token; it reads the user id from it.
   */
  const exportData = useCallback(async () => {
    const session = await readSession();
    if (!session?.access_token) {
      throw new AuthError(AUTH_ERROR.UNKNOWN, 'Sign in again, then export.');
    }
    let response;
    try {
      response = await fetch(`${API_ROOT}/data-export`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
    } catch (error) {
      throw new AuthError(AUTH_ERROR.NETWORK, 'Could not reach the server. Try again.');
    }
    if (!response.ok) {
      throw new AuthError(AUTH_ERROR.UNKNOWN, 'The export could not be made. Try again.');
    }
    return response.blob();
  }, []);
  // signOut everywhere: supabase.auth.signOut({ scope: 'global' }) signs out
  // from all sessions. Pass { scope: 'global' } to sign out everywhere.
  const signOutEverywhere = useCallback(async () => {
    if (backendEnabled) {
      const { error } = await supabase.auth.signOut({ scope: 'global' });
      if (error) throw new AuthError(AUTH_ERROR.UNKNOWN, 'Could not sign out everywhere. Try again.');
    }
    setStorageNamespace(null);
    setUser(null);
  }, []);

  const requestPasswordReset = useCallback(async (email) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: absoluteUrl('/reset-password'),
    });
    // Rate limiting is the only failure worth surfacing; anything else would
    // answer the question the form must not answer.
    if (error && classify(error).code === AUTH_ERROR.RATE_LIMITED) throw classify(error);
  }, []);

  const updatePassword = useCallback(
    async (currentPassword, password) => {
      if (!user) throw new AuthError(AUTH_ERROR.UNKNOWN, 'Open the link from your email first.');
      // Verify the current password before changing it.
      const { error: verifyError } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: currentPassword,
      });
      if (verifyError) {
        throw new AuthError(AUTH_ERROR.CURRENT_PASSWORD, 'Current password is wrong.');
      }
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        throw new AuthError(AUTH_ERROR.UNKNOWN, 'That password could not be saved. Try again.');
      }
    },
    [user]
  );

  /**
   * Set a new password from a recovery link.
   *
   * The recovery link carries its own session, so there is no current password
   * to prove. This is separate from updatePassword(), which re-checks the old
   * password before changing it on the account page.
   */
  const setNewPassword = useCallback(
    async (password) => {
      if (!user) throw new AuthError(AUTH_ERROR.UNKNOWN, 'Open the link from your email first.');
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        throw new AuthError(AUTH_ERROR.UNKNOWN, 'That password could not be saved. Try again.');
      }
    },
    [user]
  );

  const updateEmail = useCallback(
    async (email, currentPassword) => {
      if (!user) throw new AuthError(AUTH_ERROR.UNKNOWN, 'Sign in first.');
      // Verify the current password before changing the email.
      const { error: verifyError } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: currentPassword,
      });
      if (verifyError) {
        throw new AuthError(AUTH_ERROR.CURRENT_PASSWORD, 'Current password is wrong.');
      }
      const { error } = await supabase.auth.updateUser({ email });
      if (error) {
        throw new AuthError(AUTH_ERROR.UNKNOWN, 'That email could not be saved. Try again.');
      }
      // Supabase sends a verification email to the new address; the old
      // session stays alive until the user confirms the new email.
      // Until confirmation, the current email stays active.
      pendingEmailRef.current = email;
      setPendingEmail(email);
    },
    [user]
  );

  const updateDisplayName = useCallback(
    async (displayName) => {
      if (!user) throw new AuthError(AUTH_ERROR.UNKNOWN, 'Sign in first.');
      const { error: profileError } = await supabase
        .from('profiles')
        .upsert({ id: user.id, display_name: displayName }, { onConflict: 'id' });
      if (profileError) {
        throw new AuthError(AUTH_ERROR.UNKNOWN, 'That name could not be saved. Try again.');
      }
      // Kept in step so a later signup on another device greets correctly.
      await supabase.auth.updateUser({ data: { display_name: displayName } });
      setUser((current) => (current ? { ...current, displayName } : current));
      saveProfile(displayName);
    },
    [user]
  );

  /**
   * Delete the account through the server, never from the browser.
   *
   * The endpoint takes no user id: it verifies the bearer token and deletes the
   * user that token belongs to, with the service role key that only the server
   * holds. Profiles and chats go with it by cascade.
   */
  const deleteAccount = useCallback(async (password) => {
    const session = await readSession();
    const token = session?.access_token;
    if (!token) throw new AuthError(AUTH_ERROR.UNKNOWN, 'Sign in again, then delete the account.');

    let response;
    try {
      response = await fetch(`${API_ROOT}/delete-account`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        // The server checks this itself; a token alone cannot delete.
        body: JSON.stringify({ password }),
      });
    } catch (error) {
      throw new AuthError(AUTH_ERROR.NETWORK, 'Could not reach the server. Try again.');
    }
    if (!response.ok) {
      throw new AuthError(AUTH_ERROR.UNKNOWN, 'The account could not be deleted. Try again.');
    }

    await supabase.auth.signOut().catch(() => {});
    pendingEmailRef.current = null;
    setPendingEmail(null);
    setStorageNamespace(null);
    clearProfile();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      ready,
      backendEnabled,
      backendReachable,
      googleEnabled,
      projectHost: supabaseProjectHost,
      signUp,
      resendVerification,
      signIn,
      signInWithGoogle,
      signOut,
      signOutEverywhere,
      requestPasswordReset,
      updatePassword,
      setNewPassword,
      updateDisplayName,
      updateEmail,
      verifyPassword,
      exportData,
      pendingEmail,
      deleteAccount,
    }),
    [
      user,
      ready,
      backendReachable,
      googleEnabled,
      signUp,
      resendVerification,
      signIn,
      signInWithGoogle,
      signOut,
      signOutEverywhere,
      requestPasswordReset,
      updatePassword,
      setNewPassword,
      updateDisplayName,
      updateEmail,
      verifyPassword,
      exportData,
      pendingEmail,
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

/**
 * A redirect target is a path in this app or it is nothing.
 *
 * `//evil.example` and `https://evil.example` are both rejected, which is the
 * whole point: an open redirect is a phishing page wearing this site's address.
 */
export const safeReturnPath = (value, fallback = '/home') => {
  if (typeof value !== 'string' || value.length === 0 || value.length > 500) return fallback;
  if (!value.startsWith('/') || value.startsWith('//')) return fallback;
  if (/[\s\\]/.test(value)) return fallback;
  return value;
};
