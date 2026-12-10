import React, { useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { ArrowLeftIcon as ArrowLeft, SearchIcon as Search } from '../components/MindIcons';
import { MINDS, PLANNED_MINDS, WOMEN_COLLECTION } from '../minds/roster';
import { listMindChats } from '../minds/chatStore';
import { useAuth } from '../auth/AuthContext';
import '../styles/Minds.css';

/**
 * Minds browse page: the shelf of reconstructions, the reader's recent
 * conversations, group tabs, and search.
 *
 * Rows are typographic on purpose — a monogram, a name, dates and a domain, no
 * portraits. A Mind is a reconstruction, and the design says so before the
 * reader has to read the footnote. The monogram is initials, not a fake face.
 */

const GROUP_ORDER = [
  'Scientists & Inventors',
  'Philosophers & Thinkers',
  'Writers & Poets',
  'Artists & Musicians',
  'Psychologists',
  'Revolutionaries & Reformers',
  'Spiritual & Religious Thinkers',
  'Political & Historical Leaders',
  'Mathematicians & Logicians',
  'Explorers & Adventurers',
];

const initials = (name) =>
  String(name || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

function MindCard({ mind, onOpen }) {
  return (
    <button type="button" className="minds-card" onClick={() => onOpen(mind.slug)}>
      <span className="minds-card-monogram" aria-hidden="true">
        {initials(mind.name)}
      </span>
      <span className="minds-card-name">{mind.name}</span>
      <span className="minds-card-dates">{mind.dates}</span>
      <span className="minds-card-groups">{mind.groups.join(' · ')}</span>
      {mind.tagline ? <span className="minds-card-tagline">{mind.tagline}</span> : null}
      {mind.mode === 'text' ? (
        <span className="minds-card-mode">Guided readings, not impersonation</span>
      ) : null}
    </button>
  );
}

MindCard.propTypes = {
  mind: PropTypes.object.isRequired,
  onOpen: PropTypes.func.isRequired,
};

function MindsBrowse({ onOpen, onExit }) {
  const { user } = useAuth();
  const [group, setGroup] = useState('all');
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState([]);

  const groups = useMemo(() => {
    const present = new Set(MINDS.flatMap((m) => m.groups));
    return ['all', ...GROUP_ORDER.filter((g) => present.has(g)), 'women'];
  }, []);

  useEffect(() => {
    let alive = true;
    listMindChats(user?.id)
      .then((entries) => {
        if (!alive) return;
        const withMinds = entries
          .map((entry) => ({
            ...entry,
            mind: MINDS.find((mind) => mind.slug === entry.slug),
          }))
          .filter((entry) => entry.mind);
        setRecent(withMinds.slice(0, 4));
      })
      .catch(() => {
        if (alive) setRecent([]);
      });
    return () => {
      alive = false;
    };
  }, [user?.id]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    // A dossier that has not been fact-checked does not go on the shelf. It can
    // still be opened by a direct link until the roster matches, but the browse
    // page never advertises it; the check script and graph test keep the two in
    // step.
    return MINDS.filter((mind) => mind.verified !== false).filter((mind) => {
      if (group === 'women' && !(mind.collections || []).includes(WOMEN_COLLECTION)) return false;
      if (group !== 'all' && group !== 'women' && !mind.groups.includes(group)) return false;
      if (!q) return true;
      const haystack = [mind.name, mind.dates, mind.tagline, mind.domain, ...mind.groups]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [group, query]);

  const continuation = recent[0] && visible[0]?.slug !== recent[0].slug ? recent[0] : null;

  const groupLabel = (g) =>
    g === 'women' ? 'Women Who Changed History' : g === 'all' ? 'Everyone' : g;

  return (
    <main className="minds-page">
      <header className="minds-header">
        <button type="button" className="minds-back" onClick={onExit}>
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" /> Back
        </button>
        <p className="minds-kicker">Velora Minds</p>
        <h1>Conversations with the past</h1>
        <p className="minds-lead">
          Reconstructions of historical thinkers, built from their own writings and the historical
          record. Each one knows its own period, argues as that person argued, and says plainly what
          it cannot know.
        </p>
      </header>

      {continuation ? (
        <p className="minds-continue">
          Continue with{' '}
          <button type="button" className="minds-continue-link" onClick={() => onOpen(continuation.slug)}>
            {continuation.mind.name}
          </button>
        </p>
      ) : null}

      <div className="minds-controls">
        <div className="minds-search">
          <Search size={15} strokeWidth={1.5} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search names, fields, themes"
            aria-label="Search minds"
          />
        </div>
        <div className="minds-tabs" role="tablist" aria-label="Browse by group">
          {groups.map((g) => (
            <button
              key={g}
              type="button"
              role="tab"
              aria-selected={group === g}
              className={`minds-tab ${group === g ? 'is-active' : ''}`}
              onClick={() => setGroup(g)}
            >
              {groupLabel(g)}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="minds-empty">No minds match that yet.</p>
      ) : (
        <ul className="minds-grid">
          {visible.map((mind) => (
            <li key={mind.slug}>
              <MindCard mind={mind} onOpen={onOpen} />
            </li>
          ))}
        </ul>
      )}

      <p className="minds-footnote">
        Each Mind is a reconstruction based on their writings and the historical record. Not the
        real person. Only lines from the verified list are quoted; everything else is paraphrase.
        {' '}
        {PLANNED_MINDS.length > 0
          ? `${MINDS.length} are built; ${PLANNED_MINDS.length} more are on the roster, each waiting for a dossier.`
          : null}
      </p>
    </main>
  );
}

MindsBrowse.propTypes = {
  onOpen: PropTypes.func.isRequired,
  onExit: PropTypes.func.isRequired,
};

export default MindsBrowse;
