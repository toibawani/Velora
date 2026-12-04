import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import FieldCover from '../components/covers/FieldCover';
import { findField } from '../data/learnTree';
import '../styles/Learn.css';

/** A small motif per discipline, so a field page has rhythm without decoration. */
const Motif = ({ index }) => (
  <svg viewBox="0 0 120 80" className="discipline-motif" aria-hidden="true">
    {index % 3 === 0 ? (
      <>
        {[12, 22, 32].map((r) => (
          <circle key={r} cx="60" cy="40" r={r} fill="none" stroke="var(--line-strong)" />
        ))}
      </>
    ) : index % 3 === 1 ? (
      <>
        <path d="M14 60 44 24l24 20 26-30" fill="none" stroke="var(--line-strong)" strokeWidth="1.2" />
        <circle cx="94" cy="14" r="3" fill="var(--ink-2)" />
      </>
    ) : (
      <>
        <path d="M14 26h92M14 40h92M14 54h92" stroke="var(--line-strong)" />
      </>
    )}
  </svg>
);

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
      <ul className="discipline-tiles">
        {field.disciplines.map((discipline, index) => (
          <li key={discipline.id}>
            <Link to={`/learn/${field.id}/${discipline.id}`} className="discipline-tile">
              <Motif index={index} />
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
