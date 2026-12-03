import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ListRow from '../components/ListRow';
import { findField } from '../data/learnTree';

export default function LearnField() {
  const { fieldId } = useParams();
  const field = findField(fieldId);

  if (!field) return <Navigate to="/learn" replace />;

  // A level with one child is skipped, but the breadcrumb keeps the name.
  if (field.disciplines.length === 1) {
    return <Navigate to={`/learn/${field.id}/${field.disciplines[0].id}`} replace />;
  }

  const trail = [{ label: 'Learn', to: '/learn' }, { label: field.label }];

  return (
    <div className="ui-page">
      <PageHeader title={field.label} description={field.description} trail={trail} />
      {field.writtenCount === 0 ? (
        <p className="ui-empty-note">Nothing written here yet.</p>
      ) : null}
      <ul className="ui-list">
        {field.disciplines.map((discipline) => (
          <li key={discipline.id}>
            <ListRow
              to={`/learn/${field.id}/${discipline.id}`}
              title={discipline.name}
              note={discipline.description}
              meta={`${discipline.writtenCount} of ${discipline.topicCount} topics written`}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
