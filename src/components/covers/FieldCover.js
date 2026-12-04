import React from 'react';
import PropTypes from 'prop-types';
import './covers.css';

/**
 * The six field covers.
 *
 * Each is line work plus one accent mark, drawn in a 4:5 box and seeded only by
 * the field id, so the same field is the same drawing on every render and every
 * device. Colours come from CSS: the field tint for the ground, ink for lines,
 * ember for the single accent. No images, no randomness at render.
 */

const TINTS = {
  science: '--tint-sand',
  philosophy: '--tint-sage',
  history: '--tint-clay',
  'political-science': '--tint-slate',
  geography: '--tint-butter',
  literature: '--tint-stone',
};

/** A small deterministic wobble, so a curve looks drawn rather than printed. */
const wobble = (index) => Math.sin(index * 12.9898) * 0.5;

const Line = ({ children, ...rest }) => (
  <g fill="none" stroke="var(--cover-ink)" strokeWidth="1.1" strokeLinecap="round" {...rest}>
    {children}
  </g>
);

const Motif = ({ fieldId, variant }) => {
  if (fieldId === 'science') {
    return variant === 'a' ? (
      <>
        <Line>
          {[34, 58, 82, 106, 130, 154, 178].map((r, index) => (
            <circle key={r} cx={200 + wobble(index) * 6} cy="250" r={r} opacity={0.5 - index * 0.045} />
          ))}
        </Line>
        <circle cx="200" cy="250" r="7" fill="var(--cover-ember)" />
        <path d="M200 120v260" stroke="var(--cover-ink)" strokeWidth="0.8" opacity="0.35" />
      </>
    ) : (
      <>
        <Line>
          {[42, 70, 98, 126, 154, 182].map((r, index) => (
            <ellipse key={r} cx="200" cy="250" rx={r} ry={r * 0.62} opacity={0.5 - index * 0.05} />
          ))}
        </Line>
        <circle cx="318" cy="212" r="6" fill="var(--cover-ember)" />
      </>
    );
  }

  if (fieldId === 'philosophy') {
    return variant === 'a' ? (
      <>
        <Line>
          <circle cx="170" cy="250" r="92" opacity="0.6" />
          <circle cx="232" cy="250" r="92" opacity="0.6" />
        </Line>
        <path d="M201 178a92 92 0 0 1 0 144 92 92 0 0 1 0-144Z" fill="var(--cover-ember)" opacity="0.16" />
        <path d="M201 178a92 92 0 0 0 0 144" stroke="var(--cover-ember)" strokeWidth="1.4" fill="none" />
      </>
    ) : (
      <>
        <Line>
          <circle cx="200" cy="210" r="88" opacity="0.6" />
          <circle cx="200" cy="292" r="88" opacity="0.45" />
        </Line>
        <circle cx="200" cy="251" r="4" fill="var(--cover-ember)" />
      </>
    );
  }

  if (fieldId === 'history') {
    return variant === 'a' ? (
      <>
        <Line>
          {[150, 176, 202, 228, 254, 280, 306, 332].map((y, index) => (
            <path
              key={y}
              d={`M60 ${y} C 130 ${y - 6 + wobble(index) * 4}, 250 ${y + 6}, 340 ${y - 2}`}
              opacity={0.55 - index * 0.04}
            />
          ))}
        </Line>
        <rect x="238" y="222" width="14" height="14" fill="var(--cover-ember)" />
      </>
    ) : (
      <>
        <Line>
          {[0, 1, 2, 3, 4].map((row) => (
            <rect key={row} x={70 + row * 6} y={150 + row * 42} width={260 - row * 12} height="26" opacity={0.5 - row * 0.06} />
          ))}
        </Line>
        <path d="M96 300h208" stroke="var(--cover-ember)" strokeWidth="2" />
      </>
    );
  }

  if (fieldId === 'political-science') {
    const nodes = [
      [130, 180],
      [270, 170],
      [200, 250],
      [120, 320],
      [290, 310],
      [205, 360],
    ];
    return variant === 'a' ? (
      <>
        <Line>
          <path d="M130 180 200 250 270 170 290 310 205 360 120 320 130 180" opacity="0.5" />
          <path d="M200 250 120 320M200 250 290 310M200 250 205 360M130 180 270 170" opacity="0.5" />
        </Line>
        {nodes.map(([cx, cy], index) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r={index === 2 ? 7 : 4}
            fill={index === 2 ? 'var(--cover-ember)' : 'var(--cover-ink)'}
          />
        ))}
      </>
    ) : (
      <>
        <Line>
          <path d="M110 200h180M110 260h180M110 320h180" opacity="0.45" />
          <circle cx="110" cy="200" r="3.5" fill="var(--cover-ink)" />
          <circle cx="290" cy="260" r="3.5" fill="var(--cover-ink)" />
        </Line>
        <circle cx="200" cy="320" r="6" fill="var(--cover-ember)" />
      </>
    );
  }

  if (fieldId === 'geography') {
    return variant === 'a' ? (
      <>
        <Line>
          {[40, 72, 104, 136, 168, 200].map((r, index) => (
            <path
              key={r}
              d={`M${200 - r} 300 C ${200 - r} ${220 - r * 0.4}, ${200 + r} ${220 - r * 0.4}, ${200 + r} 300`}
              opacity={0.5 - index * 0.05}
            />
          ))}
        </Line>
        <path d="M200 232v96" stroke="var(--cover-ember)" strokeWidth="1.6" />
        <circle cx="200" cy="232" r="4" fill="var(--cover-ember)" />
      </>
    ) : (
      <>
        <Line>
          {[60, 84, 108, 132, 156].map((r, index) => (
            <circle key={r} cx="200" cy="260" r={r} opacity={0.45 - index * 0.05} />
          ))}
        </Line>
        <path d="M60 360h280" stroke="var(--cover-ember)" strokeWidth="1.6" />
      </>
    );
  }

  // literature
  return variant === 'a' ? (
    <>
      <Line>
        {[0, 1, 2, 3, 4, 5].map((line) => (
          <path
            key={line}
            d={`M80 ${170 + line * 28} C 140 ${164 + line * 28}, 250 ${176 + line * 28}, 320 ${168 + line * 28}`}
            opacity={0.55 - line * 0.06}
          />
        ))}
      </Line>
      <path d="M80 340c60-14 140-2 240-12" stroke="var(--cover-ember)" strokeWidth="2" fill="none" />
    </>
  ) : (
    <>
      <Line>
        <path d="M100 150c0 120 200 40 200 180" opacity="0.5" />
        <path d="M130 150c0 100 170 60 170 160" opacity="0.35" />
      </Line>
      <path d="M270 360c-30 6-50 2-70-10" stroke="var(--cover-ember)" strokeWidth="2" fill="none" />
    </>
  );
};

Motif.propTypes = { fieldId: PropTypes.string.isRequired, variant: PropTypes.oneOf(['a', 'b']) };

export default function FieldCover({ fieldId, variant = 'a', className = '', label }) {
  const tint = TINTS[fieldId] || '--tint-stone';
  return (
    <div
      className={`cover ${className}`}
      style={{ '--cover-tint': `var(${tint})`, '--cover-ink': 'var(--tint-ink)', '--cover-ember': 'var(--ember)' }}
      data-field={fieldId}
      role="img"
      aria-label={label ? `${label} cover` : undefined}
      aria-hidden={label ? undefined : 'true'}
    >
      <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="cover-svg">
        <rect width="400" height="500" fill="var(--cover-tint)" />
        <g className="cover-layer cover-layer-back">
          <Motif fieldId={fieldId} variant={variant} />
        </g>
        <g className="cover-layer cover-layer-front" />
      </svg>
    </div>
  );
}

FieldCover.propTypes = {
  fieldId: PropTypes.string.isRequired,
  variant: PropTypes.oneOf(['a', 'b']),
  className: PropTypes.string,
  label: PropTypes.string,
};
