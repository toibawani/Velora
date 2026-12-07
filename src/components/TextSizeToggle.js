import React, { useState } from 'react';
import { TEXT_SIZES, getTextSize, setTextSize } from '../utils/textSize';

/**
 * Three sizes, in the same segmented control the theme switch uses, because
 * they are the same kind of choice: a small set of mutually exclusive looks,
 * each one visible before you pick it.
 */
export default function TextSizeToggle() {
  const [size, setSize] = useState(getTextSize);

  const select = (value) => {
    if (value === size) return;
    setSize(setTextSize(value));
  };

  return (
    <div className="theme-toggle" role="group" aria-label="Reading size">
      {TEXT_SIZES.map((entry) => (
        <button
          key={entry.value}
          type="button"
          className="theme-toggle-segment"
          aria-pressed={size === entry.value}
          aria-label={`Reading size: ${entry.label} (${entry.note})`}
          title={`${entry.label} — ${entry.note}`}
          onClick={() => select(entry.value)}
        >
          <span>{entry.label}</span>
        </button>
      ))}
    </div>
  );
}
