import React from 'react';
import { Link } from 'react-router-dom';
import { CaretRight } from '@phosphor-icons/react';
import PropTypes from 'prop-types';

/**
 * One list row: the whole row is the link, at least 48px tall, hairline below,
 * chevron on the right. Lists are rows, not cards.
 */
export default function ListRow({ to, onClick, title, note, meta, disabled = false }) {
  const content = (
    <>
      <span className="ui-row-text">
        <span className="ui-row-title">{title}</span>
        {note ? <span className="ui-row-note">{note}</span> : null}
      </span>
      <span className="ui-row-side">
        {meta ? <span className="ui-row-meta">{meta}</span> : null}
        {to || onClick ? <CaretRight size={16} aria-hidden="true" /> : null}
      </span>
    </>
  );

  if (to && !disabled) {
    return (
      <Link className="ui-row" to={to}>
        {content}
      </Link>
    );
  }

  if (onClick && !disabled) {
    return (
      <button type="button" className="ui-row" onClick={onClick}>
        {content}
      </button>
    );
  }

  return <div className="ui-row is-static">{content}</div>;
}

ListRow.propTypes = {
  to: PropTypes.string,
  onClick: PropTypes.func,
  title: PropTypes.string.isRequired,
  note: PropTypes.string,
  meta: PropTypes.node,
  disabled: PropTypes.bool,
};
