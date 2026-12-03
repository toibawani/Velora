import React, { useEffect, useRef } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import { DESTINATIONS } from '../navigation';
import { useAuth } from '../auth/AuthContext';
import MobileNav from './MobileNav';
import MergePrompt from './MergePrompt';
import SyncBadge from './SyncBadge';
import { startAccountSync } from '../backend/accountSync';
import '../styles/app-shell.css';

function SidebarLink({ item }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.path}
      className={({ isActive }) => `ui-nav-link${isActive ? ' is-active' : ''}`}
      aria-current={undefined}
    >
      <Icon size={20} weight="regular" aria-hidden="true" />
      <span>{item.label}</span>
    </NavLink>
  );
}

SidebarLink.propTypes = { item: PropTypes.object.isRequired };

/**
 * The frame every signed-in page sits in.
 *
 * Desktop gets the fixed 240px sidebar; under 768px the same five destinations
 * move to the bottom bar. Both render from src/navigation.js, so the two cannot
 * disagree about what the app contains.
 */
export default function AppShell() {
  const { user, signOut } = useAuth();
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const first = useRef(true);

  // Start the account copy when there is a signed-in user. The cleanup stops
  // the outbox timer, so a sign-out does not keep retrying with no owner.
  useEffect(() => {
    if (!user) return undefined;
    return startAccountSync(user);
  }, [user]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const main = mainRef.current;
    if (main) main.focus({ preventScroll: true });
    if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="ui-shell">
      <a className="ui-skip" href="#main">
        Skip to content
      </a>

      <aside className="ui-sidebar" aria-label="Velora">
        <NavLink to="/home" className="ui-wordmark">
          Velora
        </NavLink>
        <nav className="ui-nav" aria-label="Main">
          {DESTINATIONS.map((item) => (
            <SidebarLink key={item.id} item={item} />
          ))}
        </nav>
        <div className="ui-sidebar-foot">
          {user ? (
            <>
              <span className="ui-sidebar-name">{user.displayName}</span>
              <SyncBadge />
              <button type="button" className="ui-textlink" onClick={signOut}>
                Sign out
              </button>
            </>
          ) : null}
        </div>
      </aside>

      <main id="main" className="ui-main" tabIndex={-1} ref={mainRef}>
        <Outlet />
      </main>

      <MobileNav />
      <MergePrompt />
    </div>
  );
}
