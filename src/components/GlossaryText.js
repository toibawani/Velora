import React, { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { CURIOUS_TERMS } from '../data/dictionary';
import './glossary.css';

const BY_TERM = new Map(
  CURIOUS_TERMS.map((term) => [term.term.toLowerCase(), term]).sort((a, b) => b[0].length - a[0].length)
);

/**
 * Finds a dictionary entry inside a sentence.
 *
 * The content files do not mark their terms, so the reader does the matching:
 * whole words only, longest term first, at most two per paragraph. Nothing is
 * rewritten or injected into the text — a term that is found is drawn as a
 * dotted span with the definition on hover or focus.
 */
const matchTerm = (word) => {
  const clean = word.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
  return clean.length > 3 ? BY_TERM.get(clean) : undefined;
};

function GlossaryWord({ word, entry }) {
  const [open, setOpen] = useState(false);
  const id = `gloss-${entry.id}-${word}`;
  return (
    <span className="gloss">
      <button
        type="button"
        className="gloss-word"
        aria-describedby={open ? id : undefined}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((value) => !value)}
      >
        {word}
      </button>
      {open ? (
        <span className="gloss-card" id={id} role="tooltip">
          <strong>{entry.term}</strong>
          <span>{entry.tagline}</span>
          <Link to={`/dictionary/${entry.id}`}>Dictionary entry</Link>
        </span>
      ) : null}
    </span>
  );
}

GlossaryWord.propTypes = { word: PropTypes.string.isRequired, entry: PropTypes.object.isRequired };

export default function GlossaryText({ text, limit = 2 }) {
  const parts = useMemo(() => {
    const source = String(text || '');
    const pieces = [];
    let found = 0;
    let last = 0;
    const pattern = /[A-Za-z][A-Za-z'-]*/g;
    let match = pattern.exec(source);
    while (match) {
      if (found < limit) {
        const entry = matchTerm(match[0]);
        if (entry) {
          if (match.index > last) pieces.push(source.slice(last, match.index));
          pieces.push({ word: match[0], entry });
          last = match.index + match[0].length;
          found += 1;
        }
      }
      match = pattern.exec(source);
    }
    if (last < source.length) pieces.push(source.slice(last));
    return pieces;
  }, [text, limit]);

  return (
    <>
      {parts.map((part, index) =>
        typeof part === 'string' ? (
          <React.Fragment key={index}>{part}</React.Fragment>
        ) : (
          <GlossaryWord key={`${part.word}-${index}`} word={part.word} entry={part.entry} />
        )
      )}
    </>
  );
}

GlossaryText.propTypes = { text: PropTypes.string, limit: PropTypes.number };
