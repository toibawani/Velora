import React, { useId, useState } from 'react';
import PropTypes from 'prop-types';
import { Eye, EyeSlash } from '@phosphor-icons/react';

/**
 * A labelled input with its message directly underneath.
 *
 * The label is real text above the field, never a placeholder standing in for
 * one, so the field still says what it wants after something has been typed.
 * Errors sit in the same spot, announced through aria-live by the form.
 *
 * `reveal` adds a Show/Hide button for passwords: typing a long password into a
 * row of dots on a phone is guesswork, and the alternative people use is
 * picking a shorter one.
 */
export default function Field({
  id,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  autoComplete,
  hint,
  reveal = false,
  inputRef,
  inputMode,
  disabled = false,
  required = true,
}) {
  const [shown, setShown] = useState(false);
  const generatedId = useId();
  const inputId = id || generatedId;
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;
  const resolvedType = reveal ? (shown ? 'text' : 'password') : type;

  return (
    <div className="auth-field">
      <label htmlFor={inputId}>{label}</label>
      <div className={reveal ? 'auth-input-row' : undefined}>
        <input
          id={inputId}
          name={inputId}
          ref={inputRef}
          type={resolvedType}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          autoComplete={autoComplete}
          inputMode={inputMode}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          disabled={disabled}
          required={required}
        />
        {reveal ? (
          <button
            type="button"
            className="auth-reveal"
            onClick={() => setShown((current) => !current)}
            aria-pressed={shown}
            aria-controls={inputId}
            aria-label={shown ? 'Hide password' : 'Show password'}
          >
            {shown ? <EyeSlash size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
          </button>
        ) : null}
      </div>
      {hint && !error ? (
        <p className="auth-hint" id={`${inputId}-hint`}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="auth-error" id={`${inputId}-error`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

Field.propTypes = {
  id: PropTypes.string,
  label: PropTypes.string.isRequired,
  type: PropTypes.string,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onBlur: PropTypes.func,
  error: PropTypes.string,
  autoComplete: PropTypes.string,
  hint: PropTypes.string,
  reveal: PropTypes.bool,
  inputRef: PropTypes.oneOfType([PropTypes.func, PropTypes.shape({ current: PropTypes.any })]),
  inputMode: PropTypes.string,
  disabled: PropTypes.bool,
  required: PropTypes.bool,
};
