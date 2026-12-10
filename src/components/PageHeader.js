import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

/**
 * Breadcrumb, one heading, one line of description. The top of every page.
 *
 * `trail` items are { label, to }; the last one is the current page and is not
 * a link. A page gets one H1 and nothing above it competes with it.
 */
export default function PageHeader({ trail = [], title, description, children }) {
  return (
    <header className="ui-page-head">
      {trail.length > 0 ? (
        <nav className="ui-crumbs" aria-label="Breadcrumb">
          {trail.map((item, index) =>
            item.to && index < trail.length - 1 ? (
              <span key={item.label} className="ui-crumb">
                <Link to={item.to}>{item.label}</Link>
                <span aria-hidden="true"> / </span>
              </span>
            ) : (
              <span key={item.label} className="ui-crumb ui-crumb-current" aria-current="page">
                {item.label}
              </span>
            )
          )}
        </nav>
      ) : null}
      {title ? <h1>{title}</h1> : null}
      {description ? <p className="ui-page-note">{description}</p> : null}
      {children}
    </header>
  );
}

PageHeader.propTypes = {
  trail: PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.string, to: PropTypes.string })),
  /* Optional: a page whose reader renders its own heading (the deep reads) uses
   * the header for its breadcrumb only, so the title appears once. */
  title: PropTypes.string,
  description: PropTypes.string,
  children: PropTypes.node,
};
