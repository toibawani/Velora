import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MagnifyingGlass } from '@phosphor-icons/react';
import PageHeader from '../components/PageHeader';
import ListRow from '../components/ListRow';
import { LEARN_FIELDS } from '../data/learnTree';

/** Every topic with its full path, so a search result says where it lives. */
const FLAT = LEARN_FIELDS.flatMap((field) =>
  field.disciplines.flatMap((discipline) =>
    discipline.modules.flatMap((module) =>
      module.topics.map((topic) => ({
        topic,
        field,
        discipline,
        module,
        path: `${field.label} / ${discipline.name} / ${module.name}`,
        to: `/learn/${field.id}/${discipline.id}/${topic.slug}`,
      }))
    )
  )
);

export default function LearnIndex() {
  const [query, setQuery] = useState('');
  const trimmed = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (trimmed.length < 2) return null;
    return FLAT.filter(
      (item) =>
        item.topic.title.toLowerCase().includes(trimmed) ||
        item.discipline.name.toLowerCase().includes(trimmed) ||
        item.field.label.toLowerCase().includes(trimmed)
    ).slice(0, 40);
  }, [trimmed]);

  return (
    <div className="ui-page">
      <PageHeader
        title="Learn"
        description="Six fields, in the order they are written. Open one to see what is there."
      >
        <div className="ui-search">
          <MagnifyingGlass size={18} aria-hidden="true" />
          <label className="sr-only" htmlFor="learn-search">
            Search every topic
          </label>
          <input
            id="learn-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search every topic"
            autoComplete="off"
          />
        </div>
      </PageHeader>

      {results ? (
        <section aria-label="Search results" className="ui-section">
          {results.length === 0 ? (
            <p className="ui-empty-note">Nothing matches that.</p>
          ) : (
            <ul className="ui-list">
              {results.map((item) => (
                <li key={`${item.discipline.id}-${item.topic.slug}`}>
                  <ListRow
                    to={item.to}
                    title={item.topic.title}
                    note={item.path}
                    meta={item.topic.status === 'written' ? 'Written' : 'Not written yet'}
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : (
        <section aria-label="Fields" className="learn-index">
          <ul className="learn-index-list">
            {LEARN_FIELDS.map((field, index) => (
              <li key={field.id}>
                <Link
                  to={`/learn/${field.id}`}
                  className="learn-index-row"
                  data-field-id={field.id}
                  data-written-count={field.writtenCount}
                  data-topic-count={field.topicCount}
                >
                  <span className="learn-index-num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="learn-index-body">
                    <span className="learn-index-name">{field.label}</span>
                    <span className="learn-index-note">{field.description}</span>
                  </span>
                  <span className="learn-index-meta">
                    {field.writtenCount > 0
                      ? `${field.writtenCount} written of ${field.topicCount}`
                      : 'In development'}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
