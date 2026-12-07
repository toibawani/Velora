import React from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import BlackHoleMastery from '../components/BlackHoleMastery';
import PhilosophyDeepRead from '../components/PhilosophyDeepRead';
import HistoryDeepRead from '../components/HistoryDeepRead';
import ComputerScienceDeepRead from '../components/ComputerScienceDeepRead';

const READS = {
  'black-holes': { title: 'Black holes', Component: BlackHoleMastery },
  'philosophy-core': { title: 'Philosophy: the big questions', Component: PhilosophyDeepRead },
  'history-core': { title: 'History: the long view', Component: HistoryDeepRead },
  'cs-core': { title: 'Computer science', Component: ComputerScienceDeepRead },
};

/**
 * Multi-level reads.
 *
 * A deep read is not one lesson: it has levels. It keeps its own page rather
 * than being forced into the lesson reader, and the topic that named it links
 * here with the level it meant.
 */
export default function DeepReadPage() {
  const { readId } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const read = READS[readId];

  if (!read) {
    return (
      <div className="ui-page ui-page-narrow">
        <PageHeader title="That read is not here" />
        <p>
          <Link className="ui-btn ui-btn-secondary" to="/learn">
            Back to Learn
          </Link>
        </p>
      </div>
    );
  }

  const { Component } = read;
  return (
    <div className="ui-page ui-full" data-reader="deep-read">
      {/* The reader renders the H1 itself, under its eyebrow, so the page header
        * is the breadcrumb only. Passing the title here printed it twice. */}
      <PageHeader trail={[{ label: 'Learn', to: '/learn' }, { label: read.title }]} />
      <Component onBack={() => navigate(-1)} initialLevelId={params.get('level') || undefined} />
    </div>
  );
}
