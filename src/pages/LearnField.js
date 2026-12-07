import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import FieldCover from '../components/covers/FieldCover';
import { findField } from '../data/learnTree';
import '../styles/Learn.css';

export default function LearnField() {
  const { fieldId } = useParams();
  const field = findField(fieldId);

  if (!field) return <Navigate to="/learn" replace />;

  if (field.disciplines.length === 1) {
    return <Navigate to={`/learn/${field.id}/${field.disciplines[0].id}`} replace />;
  }

  return (
    <div className="ui-page field-page">
      <nav className="reader-trail" aria-label="Breadcrumb">
        <Link to="/learn">Learn</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{field.label}</span>
      </nav>

      <header className="field-banner">
        <div className="field-banner-cover">
          <FieldCover fieldId={field.id} label={field.label} />
        </div>
        <div className="field-banner-copy">
          <h1>{field.label}</h1>
          <p>{field.description}</p>
          <p className="field-banner-count">
            {field.writtenCount} of {field.topicCount} topics written
          </p>
        </div>
      </header>

      <h2 className="section-label">Disciplines</h2>
      <ul className="discipline-list">
        {field.disciplines.map((discipline) => (
          <li key={discipline.id}>
            <Link to={`/learn/${field.id}/${discipline.id}`} className="discipline-row">
              <span className="discipline-name">{discipline.name}</span>
              <span className="discipline-note">{discipline.description}</span>
              <span className="discipline-count">
                {discipline.writtenCount} of {discipline.topicCount} written
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
