import React, { useCallback, useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { MINDS } from '../minds/roster';
import MindsBrowse from './MindsBrowse';
import MindChat from './MindChat';
import '../styles/Minds.css';

/**
 * Velora Minds screen.
 *
 * A screen in the app's own navigation, with its own URL space on top:
 * /minds is the browse page, /minds/<slug> is a conversation. The path is
 * read on mount (deep links work) and kept in sync with pushState as the
 * user moves between minds. BASE honours the GitHub Pages subpath.
 */

const BASE = (process.env.PUBLIC_URL || '').replace(/\/$/, '');

function slugFromPath() {
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/\/minds(?:\/([a-z0-9-]+))?\/?$/);
  if (!match) return null;
  return match[1] || '';
}

function mindsUrl(slug) {
  return slug ? `${BASE}/minds/${slug}` : `${BASE}/minds`;
}

function MindsApp({ initialSlug, onExit }) {
  const [slug, setSlug] = useState(() => initialSlug || '');
  const firstSync = useRef(true);

  // Deep link or back/forward navigation.
  useEffect(() => {
    const onPop = () => {
      const next = slugFromPath();
      if (next != null) setSlug(next);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Keep the URL honest. First run replaces (the URL already says this);
  // user navigation pushes so the back button works inside Minds.
  useEffect(() => {
    if (typeof window === 'undefined' || !window.history?.pushState) return;
    const url = mindsUrl(slug || null);
    if (window.location.pathname === url) {
      firstSync.current = false;
      return;
    }
    if (firstSync.current) {
      firstSync.current = false;
      window.history.replaceState(null, '', url);
    } else {
      window.history.pushState(null, '', url);
    }
  }, [slug]);

  const openMind = useCallback((next) => setSlug(next), []);
  const backToBrowse = useCallback(() => setSlug(''), []);

  // A slug that is not a live mind (planned, typo, or stale link) falls back
  // to the browse page rather than a dead end.
  const mind = slug ? MINDS.find((m) => m.slug === slug) : null;
  if (slug && !mind) {
    return <MindsBrowse onOpen={openMind} onExit={onExit} />;
  }
  if (mind) {
    return <MindChat key={mind.slug} mind={mind} onBack={backToBrowse} />;
  }
  return <MindsBrowse onOpen={openMind} onExit={onExit} />;
}

MindsApp.propTypes = {
  initialSlug: PropTypes.string,
  onExit: PropTypes.func.isRequired,
};

export default MindsApp;
