import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { CURIOUS_TERMS, DICTIONARY_SUBJECTS } from '../data/dictionary';
import { KEYS, readValue, writeValue } from '../utils/storage';

const SUBJECT_NAME = Object.fromEntries(DICTIONARY_SUBJECTS.map((subject) => [subject.id, subject.name]));

export default function DictionaryEntry() {
  const { termId } = useParams();
  const term = CURIOUS_TERMS.find((entry) => entry.id === termId);

  useEffect(() => {
    if (!term) return;
    const recent = readValue(KEYS.RECENT_TERMS, []);
    const list = Array.isArray(recent) ? recent.filter((id) => id !== term.id) : [];
    writeValue(KEYS.RECENT_TERMS, [term.id, ...list].slice(0, 30));
  }, [term]);

  if (!term) {
    return (
      <div className="ui-page ui-page-narrow">
        <PageHeader title="That term is not here" />
        <p>
          <Link className="ui-btn ui-btn-secondary" to="/dictionary">
            Back to Dictionary
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="ui-page ui-page-narrow">
      <PageHeader
        trail={[{ label: 'Dictionary', to: '/dictionary' }, { label: term.term }]}
        title={term.term}
        description={term.tagline}
      />
      <article className="ui-entry">
        <p className="ui-meta">{SUBJECT_NAME[term.subject] || term.subject}</p>
        <p className="ui-entry-body">{term.explanation}</p>
        {term.example ? (
          <section>
            <h2>In use</h2>
            <p>{term.example}</p>
          </section>
        ) : null}
        {term.source ? (
          <section>
            <h2>Source</h2>
            <p>
              {term.sourceUrl ? (
                <a href={term.sourceUrl} target="_blank" rel="noreferrer noopener">
                  {term.source}
                </a>
              ) : (
                term.source
              )}
            </p>
          </section>
        ) : null}
      </article>
    </div>
  );
}
