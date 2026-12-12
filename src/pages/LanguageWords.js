import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findLanguage } from '../languages/registry';
import { buildLexicon } from '../languages/steps/lexicon';
import { BOXES, isDue, isSolid } from '../languages/steps/leitner';
import { loadState, dueForLanguage } from '../languages/tutor/store';
import { Fa, WordAudioButton } from '../components/languages/Fa';
import '../styles/persian-type.css';
import '../styles/Languages.css';
import '../styles/LanguagesTutor.css';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'due', label: 'Due' },
  { id: 'solid', label: 'Solid' },
];

export default function LanguageWords() {
  const { langId } = useParams();
  const lang = findLanguage(langId);
  const [pack, setPack] = useState(null);
  const [state, setState] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (!lang || lang.status !== 'available') return;
    let alive = true;
    import(`../languages/packs/${langId}.json`).then((module) => {
      if (!alive) return;
      setPack(module.default || module);
      setState(loadState(langId));
    });
    return () => {
      alive = false;
    };
  }, [langId, lang]);

  const lexicon = useMemo(() => (pack ? buildLexicon(pack) : []), [pack]);
  const words = useMemo(() => {
    if (!state) return [];
    return Object.entries(state.words || {})
      .map(([id, word]) => ({ id, word, entry: lexicon.find((item) => item.id === id) }))
      .filter((item) => item.entry)
      .sort((first, second) => (first.word.dueAt || 0) - (second.word.dueAt || 0));
  }, [state, lexicon]);
  const due = useMemo(() => (state ? dueForLanguage(state, Date.now(), 10) : []), [state]);

  if (!lang) return <div className="ui-page"><p>Unknown language.</p></div>;

  if (!pack || !state) {
    return (
      <div className="ui-page" aria-busy="true">
        <div className="lt-skeleton lt-skeleton-line" />
        <div className="lt-skeleton lt-skeleton-block" />
      </div>
    );
  }

  const visible = words.filter(({ word }) => {
    if (filter === 'due') return isDue(word);
    if (filter === 'solid') return isSolid(word);
    return true;
  });

  return (
    <div className="ui-page lt-words">
      <p className="lt-kicker">{lang.name}</p>
      <h1 className="lt-home-title">Your words</h1>
      <p className="lt-home-numbers">
        {words.length} learned
        <span className="lt-dot-sep">·</span>
        {words.filter(({ word }) => isSolid(word)).length} solid
        {due.length ? (
          <>
            <span className="lt-dot-sep">·</span>
            {due.length} due now
          </>
        ) : null}
      </p>

      {due.length ? (
        <p className="lt-warmup-line">
          <Link className="lt-primary lt-small" to={`/languages/${langId}/warm-up`}>Start a warm-up</Link>
        </p>
      ) : null}

      <div className="lt-filters" role="group" aria-label="Filter words">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`lt-chip ${filter === item.id ? 'is-active' : ''}`}
            onClick={() => setFilter(item.id)}
            aria-pressed={filter === item.id}
          >
            {item.label}
          </button>
        ))}
      </div>

      {visible.length ? (
        <ul className="lt-word-list">
          {visible.map(({ id, word, entry }) => (
            <li key={id} className="lt-word-row">
              <div className="lt-word-main">
                <Fa>{entry.target}</Fa>
                <span className="lt-translit">{entry.translit}</span>
                <span className="lt-word-en">{entry.english}</span>
              </div>
              <div className="lt-word-side">
                <span className="lt-boxes" aria-label={`Box ${word.box} of ${BOXES}`}>
                  {Array.from({ length: BOXES }).map((_, index) => (
                    <span key={index} className={`lt-box ${index < word.box ? 'is-filled' : ''}`} />
                  ))}
                </span>
                {isDue(word) ? <span className="lt-due">Due</span> : null}
                <WordAudioButton word={{ id, target: entry.target }} label="Hear" />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="lt-note">
          {filter === 'all'
            ? 'No words yet. Finish a lesson and its words land here.'
            : `Nothing ${filter} right now.`}
        </p>
      )}

      <p className="lt-note">
        <Link to={`/languages/${langId}`}>Back to the course</Link>
        <span className="lt-dot-sep">·</span>
        <Link to={`/languages/${langId}/dictionary`}>Dictionary</Link>
      </p>
    </div>
  );
}
