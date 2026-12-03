import React from 'react';
import PropTypes from 'prop-types';

/** A quiet placeholder for anything that arrives asynchronously. */
export default function Skeleton({ lines = 3, label = 'Loading' }) {
  return (
    <div className="ui-skeleton" role="status" aria-busy="true" aria-label={label}>
      {Array.from({ length: lines }, (_, index) => (
        <span key={index} className="ui-skeleton-line" />
      ))}
    </div>
  );
}

Skeleton.propTypes = { lines: PropTypes.number, label: PropTypes.string };
