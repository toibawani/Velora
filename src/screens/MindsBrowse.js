import React, { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { ArrowLeft, Search } from 'lucide-react';
import { MINDS, WOMEN_COLLECTION } from '../minds/roster';
import '../styles/Minds.css';

/**
 * Minds browse page: group tabs, search, and the Women Who Changed History
 * collection. Rows are typographic on purpose — a name, dates and a domain, no
 * portraits. A Mind is a reconstruction, and the design says so.
 *
 * The old heading was "Talk with the dead", which read as a seance rather than
 * a reading room. The page is about their arguments, not their funerals.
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

function MindCard({ mind, onOpen }) {
  return (
    <button type="button" className="minds-card" onClick={() => onOpen(mind.slug)}>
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
  const [group, setGroup] = useState('all');
  const [query, setQuery] = useState('');

  const groups = useMemo(() => {
    const present = new Set(MINDS.flatMap((m) => m.groups));
    return ['all', ...GROUP_ORDER.filter((g) => present.has(g)), 'women'];
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MINDS.filter((mind) => {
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

  const groupLabel = (g) => (g === 'women' ? 'Women Who Changed History' : g === 'all' ? 'Everyone' : g);

  return (
    <main className="minds-page">
      <header className="minds-header">
        <button type="button" className="minds-back" onClick={onExit}>
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" /> Back
        </button>
        <p className="minds-kicker">Velora Minds</p>
        <h1>Conversations with the past</h1>
        <p className="minds-lead">
          Reconstructions of historical thinkers, built from their own writings and
          the historical record. Each one knows its own period and says plainly
          what it cannot know.
        </p>
      </header>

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
        Each Mind is a reconstruction based on their writings and the historical
        record. Not the real person.
      </p>
    </main>
  );
}

MindsBrowse.propTypes = {
  onOpen: PropTypes.func.isRequired,
  onExit: PropTypes.func.isRequired,
};

export default MindsBrowse;
