import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import PageHeader from '../components/PageHeader';
import { DESTINATIONS } from '../navigation';

export default function NotFound() {
  return (
    <div className="ui-page ui-page-narrow">
      <PageHeader title="That page is not here" description="The address may be wrong, or the page may have moved." />
      <p>
        <Link className="ui-btn ui-btn-secondary" to={DESTINATIONS[0].path}>
          Go to Home <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </p>
    </div>
  );
}
