/**
 * CourseText — inline tap-to-define terms for structured courses.
 *
 * Uses the same visual language and accessible interaction contract as
 * GlossaryTerm (real <button>, aria-expanded, Escape closes and returns focus,
 * outside click dismisses, bottom sheet on small screens), checking the course
 * glossary first and falling back to the app-wide GlossaryTerm lookup.
 */
import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { lookupCourseTerm } from '../data/courses/glossary';
import { lookupTerm as lookupGlobalTerm } from './GlossaryTerm';
import '../styles/GlossaryTerm.css';

export const resolveCourseTerm = (term) => {
  const key = String(term || '').trim().toLowerCase();
  if (!key) return undefined;
  return lookupCourseTerm(key) || lookupGlobalTerm(key);
};

export function CourseTerm({ term, children }) {
  const entry = resolveCourseTerm(term);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const popoverRef = useRef(null);
  const panelId = useId();

  const chained = entry?.see ? resolveCourseTerm(entry.see) : undefined;
  const text = entry?.definition;
  const label = children || entry?.term || term;

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      close();
      buttonRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, close]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (popoverRef.current?.contains(event.target)) return;
      if (buttonRef.current?.contains(event.target)) return;
      close();
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown, { passive: true });
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
    };
  }, [open, close]);

  if (!text) {
    return <>{children || term}</>;
  }

  return (
    <span className="gt-root">
      <button
        type="button"
        ref={buttonRef}
        className={`gt-trigger ${open ? 'gt-trigger-open' : ''}`}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`Define ${entry?.term || term}`}
        onClick={() => setOpen((wasOpen) => !wasOpen)}
      >
        <span className="gt-dotted" aria-hidden="true">
          {label}
        </span>
      </button>

      {open && (
        <span
          id={panelId}
          ref={popoverRef}
          className="gt-popover"
          role="note"
          aria-label={entry?.term || term}
        >
          <span className="gt-popover-term">{entry?.term || term}</span>
          <span className="gt-popover-body">{text}</span>
          {chained && (
            <span className="gt-popover-see">
              Related: <strong>{chained.term}</strong> — {chained.definition}
            </span>
          )}
        </span>
      )}
    </span>
  );
}

CourseTerm.propTypes = {
  term: PropTypes.string.isRequired,
  children: PropTypes.node,
};

// Matches [[term]], [[shown text|term-key]], and `inline code` segments.
const INLINE_TOKEN = /\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]|`([^`]+)`/g;

/**
 * Renders prose containing [[term]] / [[display|term-key]] tap-to-define words
 * and `inline code` spans. Deduplicates underlines per section when `seen` is
 * passed so a term isn't underlined five times in the same paragraph.
 */
export function renderCourseInline(text, seen) {
  if (typeof text !== 'string') return text;
  if (!text.includes('[[') && !text.includes('`')) return text;

  const already = seen || new Set();
  const pattern = new RegExp(INLINE_TOKEN.source, 'g');
  const nodes = [];
  let lastIndex = 0;
  let key = 0;
  let match = pattern.exec(text);

  while (match !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const [, first, second, inlineCode] = match;
    if (inlineCode !== undefined) {
      nodes.push(
        <code key={`c-${key++}`} className="crs-inline-code">
          {inlineCode}
        </code>
      );
    } else {
      const display = first.trim();
      const termKey = (second ? second.trim() : first.trim()).toLowerCase();
      if (already.has(termKey)) {
        nodes.push(display);
      } else {
        already.add(termKey);
        nodes.push(
          <CourseTerm key={`t-${key++}`} term={termKey}>
            {display}
          </CourseTerm>
        );
      }
    }
    lastIndex = match.index + match[0].length;
    match = pattern.exec(text);
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export default function CourseText({ text, seen }) {
  return <>{renderCourseInline(text, seen)}</>;
}

CourseText.propTypes = {
  text: PropTypes.string,
  seen: PropTypes.instanceOf(Set),
};
