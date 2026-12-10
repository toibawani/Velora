import React, { useState } from 'react';
import {
  dismissFirstTopicQuestion,
  submitFirstTopicFeedback,
  FEEDBACK_MAX,
} from '../utils/firstTopicQuestion';
import '../styles/home.css';

/**
 * One optional question, once, after the first finished topic.
 * Dismissible, plain, and it never sits between the reader and the lesson.
 */
export default function FirstTopicQuestion({ onDone }) {
  const [value, setValue] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const finish = () => {
    if (typeof onDone === 'function') onDone();
  };

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    await submitFirstTopicFeedback(value);
    setBusy(false);
    setSent(true);
    finish();
  };

  const dismiss = () => {
    dismissFirstTopicQuestion();
    finish();
  };

  if (sent) return null;

  return (
    <section className="first-question" aria-labelledby="first-question-title">
      <p className="eyebrow">One question</p>
      <h2 id="first-question-title">What did you come here to learn, and did you find it?</h2>
      <form onSubmit={submit}>
        <label htmlFor="first-question-body" className="sr-only">
          Your answer
        </label>
        <textarea
          id="first-question-body"
          value={value}
          maxLength={FEEDBACK_MAX}
          onChange={(event) => setValue(event.target.value)}
          rows={3}
          placeholder="A sentence is enough."
        />
        <div className="first-question-actions">
          <button type="submit" className="ui-btn ui-btn-primary" disabled={busy || !value.trim()}>
            {busy ? 'Sending…' : 'Send'}
          </button>
          <button type="button" className="ui-btn ui-btn-secondary" onClick={dismiss} disabled={busy}>
            Not now
          </button>
        </div>
      </form>
    </section>
  );
}
