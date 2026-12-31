import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import { MagnifyingGlass, Moon, Sun } from '@phosphor-icons/react';
import { DESTINATIONS } from '../navigation';
import { useAuth } from '../auth/AuthContext';
import MobileNav from './MobileNav';
import MergePrompt from './MergePrompt';
import SyncBadge from './SyncBadge';
import AuthControl from './AuthControl';
import { startAccountSync } from '../backend/accountSync';
import { useTheme } from '../context/ThemeContext';
import '../styles/app-shell.css';

/* The palette searches every topic and every dictionary term, so importing it
 * at startup put the whole corpus in the main bundle: 1.4 MB parsed before the
 * first paint, for a panel most visits never open. It loads on the first Cmd+K
 * instead, and the corpus moves to its own chunk. */
const CommandPalette = lazy(() => import('./CommandPalette'));

function SidebarLink({ item }) {
  const Icon = item.icon;
  return (
    <NavLink to={item.path} className={({ isActive }) => `ui-nav-link${isActive ? ' is-active' : ''}`}>
      <Icon size={20} weight="regular" aria-hidden="true" />
      <span>{item.label}</span>
    </NavLink>
  );
}

SidebarLink.propTypes = { item: PropTypes.object.isRequired };

const isMac = () =>
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/**
 * The frame every page sits in.
 *
 * Desktop: a fixed 240px sidebar, then a slim top bar with search and the
 * account control. Under 768px the sidebar becomes a top bar and the five
 * destinations move to the bottom, labels always visible.
 */
export default function AppShell() {
  const { user } = useAuth();
  const { resolvedTheme, setTheme } = useTheme();
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const first = useRef(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const shortcut = isMac() ? '⌘K' : 'Ctrl K';

  useEffect(() => {
    if (!user) return undefined;
    return startAccountSync(user);
  }, [user]);

  // Progress sync is only useful inside the signed-in shell. Running it on
  // public pages used to pull the curriculum bundle into the landing page.
  useEffect(() => {
    let stop;
    import('../backend/sync')
      .then((module) => {
        stop = module.initSync();
      })
      .catch(() => {});
    return () => {
      if (typeof stop === 'function') stop();
    };
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      const target = event.target;
      const typing =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if ((event.key === 'k' || event.key === 'K') && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setPaletteOpen(true);
        return;
      }
      if (event.key === '/' && !typing) {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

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
          <Link to="/practice" className="ui-foot-link">Practice</Link>
          <Link to="/me/progress" className="ui-foot-link">Progress</Link>
          <Link to="/me/notes" className="ui-foot-link">Notes</Link>
          <Link to="/me/shelf" className="ui-foot-link">Shelf</Link>
          <Link to="/me/settings" className="ui-foot-link">Settings</Link>
          <SyncBadge />
        </div>
      </aside>

      <div className="ui-column">
        <header className="ui-topbar">
          <NavLink to="/home" className="ui-topbar-wordmark">
            Velora
          </NavLink>
          <button
            type="button"
            className="ui-search-trigger"
            onClick={() => setPaletteOpen(true)}
          >
            <MagnifyingGlass size={18} aria-hidden="true" />
            <span className="ui-search-trigger-label">Search</span>
            <kbd>{shortcut}</kbd>
          </button>
          <div className="ui-topbar-actions">
            <button
              type="button"
              className="ui-icon-btn ui-topbar-search-icon"
              onClick={() => setPaletteOpen(true)}
              aria-label="Search Velora"
            >
              <MagnifyingGlass size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="ui-icon-btn"
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              aria-label={
                resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
              }
              title={resolvedTheme === 'dark' ? 'Light theme' : 'Dark theme'}
            >
              {resolvedTheme === 'dark' ? (
                <Sun size={20} aria-hidden="true" />
              ) : (
                <Moon size={20} aria-hidden="true" />
              )}
            </button>
            <AuthControl />
          </div>
        </header>

        <main id="main" className="ui-main" tabIndex={-1} ref={mainRef}>
          <Outlet />
        </main>
      </div>

      <MobileNav />
      <MergePrompt />
      {paletteOpen ? (
        <Suspense fallback={null}>
          <CommandPalette isOpen onClose={() => setPaletteOpen(false)} />
        </Suspense>
      ) : null}
    </div>
  );
}
