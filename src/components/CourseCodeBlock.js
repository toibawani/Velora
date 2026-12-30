/**
 * CourseCodeBlock — accessible code snippet with copy button and optional output.
 */
import React, { useId, useState } from 'react';
import PropTypes from 'prop-types';
import { Check, Copy, Terminal } from '@phosphor-icons/react';

export default function CourseCodeBlock({ title, filename, language = 'python', code, output, explanation }) {
  const [copied, setCopied] = useState(false);
  const captionId = useId();
  const label = title || filename || `${language} snippet`;

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(code);
      } else {
        const area = document.createElement('textarea');
        area.value = code;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <figure className="crs-code">
      <div className="crs-code-bar">
        <figcaption id={captionId} className="crs-code-title">
          <span className="crs-code-lang">{filename || language}</span>
          {title ? <span className="crs-code-label">{title}</span> : null}
        </figcaption>
        <button
          type="button"
          className="crs-copy-btn"
          onClick={handleCopy}
          aria-label={copied ? `Copied ${label}` : `Copy ${label}`}
        >
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      <pre
        className="crs-code-pre"
        role="region"
        aria-labelledby={captionId}
        tabIndex={0}
      >
        <code className={`language-${language}`}>{code}</code>
      </pre>

      {output !== undefined && output !== null && output !== '' ? (
        <div className="crs-code-output">
          <div className="crs-code-output-head">
            <Terminal size={13} aria-hidden="true" />
            <span>Output</span>
          </div>
          <pre role="region" aria-label={`Output for ${label}`} tabIndex={0}>
            <code>{output}</code>
          </pre>
        </div>
      ) : null}

      {explanation ? <p className="crs-code-note">{explanation}</p> : null}
    </figure>
  );
}

CourseCodeBlock.propTypes = {
  title: PropTypes.string,
  filename: PropTypes.string,
  language: PropTypes.string,
  code: PropTypes.string.isRequired,
  output: PropTypes.string,
  explanation: PropTypes.string,
};
