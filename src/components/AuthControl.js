import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { SignOut, UserCircle } from '@phosphor-icons/react';
import { useAuth } from '../auth/AuthContext';

/**
 * The account control in the top bar.
 *
 * Signed out it is the two things a newcomer needs: Sign in, and Create
 * account. Offering only "Sign in" leaves a first-time reader hunting for the
 * way in. Signed in it is the initial on a paper tint, and opening it shows the
 * name the reader chose, Account settings and Log out. Escape, a click outside
 * and a navigation all close it, because a menu that stays open over the page
 * is a bug people blame on the page.
 */
export default function AuthControl() {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        wrapRef.current?.querySelector('button')?.focus();
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!user) {
    return (
      <div className="ui-signedout">
        <Link to="/login" className="ui-signin">
          Sign in
        </Link>
        <Link to="/signup" className="ui-btn ui-btn-primary ui-signup-link">
          Create account
        </Link>
      </div>
    );
  }

  const name = user.displayName || user.email || 'Reader';
  const initial = name.trim().charAt(0).toUpperCase();

  const logOut = async () => {
    setPending(true);
    try {
      await signOut();
      navigate('/', { replace: true });
    } catch (error) {
      setPending(false);
    }
  };

  return (
    <div className="ui-account" ref={wrapRef}>
      <button
        type="button"
        className="ui-avatar"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Account menu for ${name}`}
        onClick={() => setOpen((value) => !value)}
      >
        {initial}
      </button>
      {open ? (
        <div className="ui-account-menu" role="menu">
          <p className="ui-account-name">
            <strong>{name}</strong>
            <span className="ui-account-email">{user.email}</span>
          </p>
          <Link role="menuitem" to="/me/account" className="ui-account-item">
            <UserCircle size={18} aria-hidden="true" /> Account settings
          </Link>
          <button
            type="button"
            role="menuitem"
            className="ui-account-item"
            onClick={logOut}
            disabled={pending}
          >
            <SignOut size={18} aria-hidden="true" /> {pending ? 'Logging out…' : 'Log out'}
          </button>
        </div>
      ) : null}
    </div>
  );
}
