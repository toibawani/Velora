import React from 'react';
import PropTypes from 'prop-types';
import { NO_OBJECTION_LINE, objectionFor } from '../data/minds/objections';

/**
 * One position's strongest recorded objection, with the reply it can make.
 *
 * The empty branch matters as much as the filled one. This library records an
 * objection only where a real critic and a real source exist, so most positions
 * do not have one yet, and the honest render is a sentence saying so rather than
 * a plausible-sounding critic. That sentence is also the coverage report: a
 * reader can see how much of the library is argued and how much is stated.
 */
function ObjectionBlock({ positionId, compact = false }) {
  const objection = objectionFor(positionId);
  const className = `vm-objection${compact ? ' vm-objection--compact' : ''}`;

  if (!objection) {
    return (
      <p className={`${className} vm-objection--empty`}>
        {NO_OBJECTION_LINE}
      </p>
    );
  }

  return (
    <section className={className} aria-label={`Objection from ${objection.by}`}>
      <p className="vm-objection-kicker">
        Strongest recorded objection <span aria-hidden="true">·</span> {objection.by}
      </p>
      <p className="vm-objection-statement">{objection.statement}</p>
      <p className="vm-objection-reply">
        <strong>The reply open to this position:</strong> {objection.reply}
      </p>
      <a
        className="vm-objection-source"
        href={objection.source.url}
        target="_blank"
        rel="noreferrer noopener"
      >
        {objection.source.label}
      </a>
    </section>
  );
}

ObjectionBlock.propTypes = {
  positionId: PropTypes.string.isRequired,
  compact: PropTypes.bool,
};

export default ObjectionBlock;
