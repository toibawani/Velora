import React from 'react';
import PropTypes from 'prop-types';

/**
 * The handful of icons the Minds screens need, drawn here rather than imported.
 *
 * An icon library was one dependency and one version bump for seven shapes.
 * These are plain paths on a 24-unit grid, stroke-only, and they inherit
 * currentColor, so a theme change applies without a second set of assets.
 */
const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
};

const Svg = ({ size = 16, children, ...rest }) => (
  <svg {...base} width={size} height={size} {...rest}>
    {children}
  </svg>
);

Svg.propTypes = { size: PropTypes.number, children: PropTypes.node };

export const ArrowLeftIcon = (props) => (
  <Svg {...props}>
    <path d="M19 12H5" />
    <path d="m11 18-6-6 6-6" />
  </Svg>
);

export const ChevronDownIcon = (props) => (
  <Svg {...props}>
    <path d="m6 9 6 6 6-6" />
  </Svg>
);

export const SendIcon = (props) => (
  <Svg {...props}>
    <path d="M22 2 11 13" />
    <path d="M22 2 15 22l-4-9-9-4Z" />
  </Svg>
);

export const StopIcon = (props) => (
  <Svg {...props}>
    <rect x="6" y="6" width="12" height="12" rx="1" />
  </Svg>
);

export const TrashIcon = (props) => (
  <Svg {...props}>
    <path d="M3 6h18" />
    <path d="M8 6V4h8v2" />
    <path d="M19 6v14H5V6" />
    <path d="M10 11v5M14 11v5" />
  </Svg>
);

export const SearchIcon = (props) => (
  <Svg {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </Svg>
);
