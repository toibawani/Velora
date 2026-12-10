import React, { useMemo, useState } from 'react';
import { MagnifyingGlass } from '@phosphor-icons/react';
import PageHeader from '../components/PageHeader';
import ListRow from '../components/ListRow';
import { CURIOUS_TERMS, DICTIONARY_SUBJECTS, matchesQuery } from '../data/dictionary';

const SUBJECT_NAME = Object.fromEntries(DICTIONARY_SUBJECTS.map((subject) => [subject.id, subject.name]));

export default function DictionaryList() {
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('all');
  const trimmed = query.trim();

  const terms = useMemo(() => {
    const filtered = CURIOUS_TERMS.filter(
      (term) => (subject === 'all' || term.subject === subject) && (!trimmed || matchesQuery(term, trimmed))
    );
    return filtered.sort((a, b) => a.term.localeCompare(b.term));
  }, [trimmed, subject]);

  const byLetter = useMemo(() => {
    const groups = new Map();
    terms.forEach((term) => {
      if (!groups.has(term.letter)) groups.set(term.letter, []);
      groups.get(term.letter).push(term);
    });
    return [...groups.entries()];
  }, [terms]);

  return (
    <div className="ui-page">
      <PageHeader
        title="Dictionary"
        description={`${CURIOUS_TERMS.length} terms, each with a plain explanation, an example and a source.`}
      >
        <div className="ui-search">
          <MagnifyingGlass size={18} aria-hidden="true" />
          <label className="sr-only" htmlFor="dictionary-search">
            Search the dictionary
          </label>
          <input
            id="dictionary-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a term or an idea"
            autoComplete="off"
          />
        </div>
        <div className="ui-chips" role="group" aria-label="Filter by subject">
          {DICTIONARY_SUBJECTS.filter((item) => item.id === 'all' || CURIOUS_TERMS.some((term) => term.subject === item.id)).map(
            (item) => (
              <button
                key={item.id}
                type="button"
                className={`ui-chip${subject === item.id ? ' is-active' : ''}`}
                aria-pressed={subject === item.id}
                onClick={() => setSubject(item.id)}
              >
                {item.name}
              </button>
            )
          )}
        </div>
      </PageHeader>

      {terms.length === 0 ? (
        <p className="ui-empty-note">Nothing matches that.</p>
      ) : (
        byLetter.map(([letter, entries]) => (
          <section key={letter} className="ui-section" aria-label={`Terms under ${letter}`}>
            <h2 className="ui-letter">{letter}</h2>
            <ul className="ui-list">
              {entries.map((term) => (
                <li key={term.id}>
                  <ListRow
                    to={`/dictionary/${term.id}`}
                    title={term.term}
                    note={term.tagline}
                    meta={SUBJECT_NAME[term.subject] || term.subject}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
