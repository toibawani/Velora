import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { MagnifyingGlass, Command, X } from '@phosphor-icons/react';
import { DESTINATIONS } from '../navigation';
import { ALL_TOPICS, LEARN_FIELDS } from '../data/learnTree';
import { CURIOUS_TERMS, DICTIONARY_SUBJECTS } from '../data/dictionary';
import { useFocusTrap } from '../hooks/useFocusTrap';
import '../styles/CommandPalette.css';

const SUBJECT_NAME = Object.fromEntries(DICTIONARY_SUBJECTS.map((s) => [s.id, s.name]));

const PAGES = [
  ...DESTINATIONS.map((item) => ({ id: item.id, label: item.label, path: 'Page', to: item.path })),
  { id: '/me/progress', label: 'Progress', path: 'Me', to: '/me/progress' },
  { id: '/me/notes', label: 'Notes', path: 'Me', to: '/me/notes' },
  { id: '/me/next-up', label: 'Next up', path: 'Me', to: '/me/next-up' },
  { id: '/me/account', label: 'Account', path: 'Me', to: '/me/account' },
  { id: '/learn/dialogues', label: 'Dialogues', path: 'Learn', to: '/learn/dialogues' },
];

/**
 * The index is ~800 rows, so it is built the first time the palette opens and
 * kept for the session. Nothing here is fetched: it is the same data the
 * screens render.
 */
const buildIndex = () => {
  const fields = LEARN_FIELDS.map((field) => ({
    id: `/learn/${field.id}`,
    group: 'Fields',
    label: field.label,
    path: `${field.writtenCount} of ${field.topicCount} written`,
    to: `/learn/${field.id}`,
  }));
  const topics = ALL_TOPICS.filter((item) => item.topic.status === 'written').map((item) => ({
    id: `/learn/${item.field.id}/${item.discipline.id}/${item.topic.slug}`,
    group: 'Topics',
    label: item.topic.title,
    path: `${item.field.label} / ${item.discipline.name}`,
    to: `/learn/${item.field.id}/${item.discipline.id}/${item.topic.slug}`,
  }));
  const dictionary = CURIOUS_TERMS.map((term) => ({
    id: `/dictionary/${term.id}`,
    group: 'Dictionary',
    label: term.term,
    path: `Dictionary / ${SUBJECT_NAME[term.subject] || term.subject}`,
    to: `/dictionary/${term.id}`,
  }));
  return { Fields: fields, Topics: topics, Dictionary: dictionary, Pages: PAGES };
};

const ORDER = ['Fields', 'Topics', 'Dictionary', 'Pages'];

export default function CommandPalette({ isOpen, onClose, onNavigate }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const indexRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const dialogRef = useRef(null);
  useFocusTrap(isOpen, dialogRef, { onClose });

  if (isOpen && !indexRef.current) indexRef.current = buildIndex();

  const groups = useMemo(() => {
    if (!isOpen || !indexRef.current) return [];
    const normalized = query.trim().toLowerCase();
    return ORDER.map((group) => {
      const pool = indexRef.current[group] || [];
      if (!normalized) {
        // With no query, Pages and Fields are the useful short list; a wall of
        // every topic is not a command palette.
        return group === 'Topics' || group === 'Dictionary' ? null : { group, items: pool.slice(0, 8) };
      }
      const hits = pool.filter(
        (item) =>
          item.label.toLowerCase().includes(normalized) || item.path.toLowerCase().includes(normalized)
      );
      hits.sort((a, b) => {
        const aStarts = a.label.toLowerCase().startsWith(normalized) ? 0 : 1;
        const bStarts = b.label.toLowerCase().startsWith(normalized) ? 0 : 1;
        return aStarts - bStarts || a.label.localeCompare(b.label);
      });
      return hits.length ? { group, items: hits.slice(0, 8) } : null;
    }).filter(Boolean);
  }, [isOpen, query]);

  const flat = useMemo(() => groups.flatMap((group) => group.items), [groups]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return undefined;
    setQuery('');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    const option = listRef.current?.querySelector(`[data-index="${active}"]`);
    if (option && typeof option.scrollIntoView === 'function') {
      option.scrollIntoView({ block: 'nearest' });
    }
  }, [active]);

  if (!isOpen) return null;

  const choose = (item) => {
    if (onNavigate) onNavigate(item.id);
    onClose();
    navigate(item.to);
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((value) => (flat.length ? (value + 1) % flat.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((value) => (flat.length ? (value - 1 + flat.length) % flat.length : 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (flat[active]) choose(flat[active]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    }
  };

  let cursor = -1;
  return (
    <div className="cmdk-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section
        ref={dialogRef}
        className="cmdk"
        role="dialog"
        aria-modal="true"
        aria-label="Search Velora"
        onKeyDown={onKeyDown}
      >
        <div className="cmdk-input-row">
          <MagnifyingGlass size={20} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-activedescendant={flat[active] ? `cmdk-${active}` : undefined}
            aria-autocomplete="list"
            placeholder="Search fields, topics, dictionary, pages"
            aria-label="Search Velora"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
          />
          <button type="button" className="ui-icon-btn" onClick={onClose} aria-label="Close search">
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="cmdk-results" id="cmdk-list" role="listbox" aria-label="Search results" ref={listRef}>
          {flat.length === 0 ? (
            <p className="cmdk-empty">Nothing matches that yet.</p>
          ) : (
            groups.map((group) => (
              <div key={group.group} role="group" aria-label={group.group}>
                <p className="cmdk-group">{group.group}</p>
                {group.items.map((item) => {
                  cursor += 1;
                  const index = cursor;
                  return (
                    <button
                      key={item.id}
                      id={`cmdk-${index}`}
                      data-index={index}
                      type="button"
                      role="option"
                      aria-selected={active === index}
                      className={`cmdk-item${active === index ? ' is-active' : ''}`}
                      onMouseMove={() => setActive(index)}
                      onClick={() => choose(item)}
                    >
                      <span className="cmdk-label">{item.label}</span>
                      <span className="cmdk-path">{item.path}</span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <footer className="cmdk-foot">
          <span>
            <Command size={12} aria-hidden="true" /> K to open
          </span>
          <span>↑↓ move · Enter open · Esc close</span>
        </footer>
      </section>
    </div>
  );
}

CommandPalette.propTypes = {
  isOpen: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
  onNavigate: PropTypes.func,
};
