import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { findLanguage } from '../languages/registry';
import { buildLexicon } from '../languages/steps/lexicon';
import { checkStep, answerLabel, isGraded } from '../languages/steps/engine';
import { dueForLanguage, loadState, recordWordAnswer, saveResume } from '../languages/tutor/store';
import { buildWarmupSteps } from '../languages/tutor/warmup';
import { startSession, recordCheck, proceed, isFinished, sessionProgress, currentId } from '../languages/tutor/session';
import { EXERCISES } from '../components/languages/Exercises';
import '../styles/persian-type.css';
import '../styles/Languages.css';
import '../styles/LanguagesTutor.css';

export default function LanguageWarmup() {
  const { langId } = useParams();
  const navigate = useNavigate();
  const lang = findLanguage(langId);
  const [pack, setPack] = useState(null);
  const [steps, setSteps] = useState([]);
  const [session, setSession] = useState(null);
  const [value, setValue] = useState(null);
  const continueRef = useRef(null);

  useEffect(() => {
    if (!lang || lang.status !== 'available') return;
    let alive = true;
    import(`../languages/packs/${langId}.json`).then((module) => {
      if (!alive) return;
      const loaded = module.default || module;
      const lexicon = buildLexicon(loaded);
      const due = dueForLanguage(loadState(langId), Date.now(), 10);
      const built = buildWarmupSteps(due, lexicon, 10);
      setPack(loaded);
      setSteps(built);
      setSession(built.length ? startSession(built) : null);
    });
    return () => {
      alive = false;
    };
  }, [langId, lang]);

  const byId = useMemo(() => new Map(steps.map((step) => [step.id, step])), [steps]);
  const step = session ? byId.get(currentId(session)) : null;
  const graded = step ? isGraded(step) : false;

  if (!lang) return <div className="ui-page"><p>Unknown language.</p></div>;
  if (!pack) {
    return (
      <div className="lt-focus" aria-busy="true">
        <div className="lt-skeleton lt-skeleton-line" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="lt-focus lt-empty">
        <p className="lt-kicker">Warm-up</p>
        <h1 className="lt-start-title">Nothing is due right now</h1>
        <p className="lt-start-can">
          Words come back when their box says so: today, tomorrow, three days, a week, three weeks.
        </p>
        <div className="lt-start-actions">
          <Link className="lt-primary" to={`/languages/${langId}`}>Back to the course</Link>
          <Link className="lt-link" to={`/languages/${langId}/words`}>See your words</Link>
        </div>
      </div>
    );
  }

  if (isFinished(session)) {
    return (
      <div className="lt-focus lt-empty">
        <p className="lt-kicker">Warm-up finished</p>
        <h1 className="lt-start-title">{steps.length} words seen again</h1>
        <p className="lt-start-can">Those that were easy moved up a box. The hard ones come back sooner.</p>
        <div className="lt-start-actions">
          <Link className="lt-primary" to={`/languages/${langId}`}>Back to the course</Link>
        </div>
      </div>
    );
  }

  const submit = (response) => {
    const result = checkStep(step, response);
    setSession((previous) => recordCheck(previous, result));
    if (step.wordId) recordWordAnswer(langId, step.wordId, result.correct);
    window.setTimeout(() => continueRef.current?.focus({ preventScroll: true }), 30);
  };

  const onContinue = () => {
    const next = proceed(session);
    setSession(next);
    setValue(null);
    saveResume(langId, 'warm-up', next.index, steps.length);
  };

  const Component = EXERCISES[step.type];
  const progress = sessionProgress(session);

  return (
    <div className="lt-focus">
      <header className="lt-focus-bar">
        <button type="button" className="lt-close" onClick={() => navigate(`/languages/${langId}`)} aria-label="Close warm-up">
          Close
        </button>
        <div className="lt-progress" role="progressbar" aria-label="Warm-up progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
          <span className="lt-progress-fill" style={{ width: `${Math.max(4, progress * 100)}%` }} />
        </div>
        <span className="lt-count">{session.index + 1} / {session.queue.length}</span>
      </header>
      <main className="lt-main">
        {Component ? (
          <Component
            key={`${step.id}-${session.index}`}
            step={step}
            value={value}
            onChange={setValue}
            locked={Boolean(session.result)}
            result={session.result}
            showTranslit="always"
            onComplete={(response) => submit(response || value)}
          />
        ) : null}
        <div className="lt-live" aria-live="polite">
          {session.result ? (
            <div className={`lt-feedback ${session.result.correct ? 'is-right' : 'is-miss'}`}>
              <p className="lt-feedback-lead">
                {session.result.correct ? 'Still there.' : 'Here is the answer.'}
              </p>
              {!session.result.correct ? <p className="lt-feedback-answer">{session.result.answerText || answerLabel(step)}</p> : null}
              {session.result.why || step.why ? <p className="lt-feedback-why">{session.result.why || step.why}</p> : null}
            </div>
          ) : null}
        </div>
      </main>
      <footer className="lt-actions">
        {session.result ? (
          <button type="button" className="lt-primary lt-wide" onClick={onContinue} ref={continueRef}>Continue</button>
        ) : (
          <div className="lt-action-row">
            <button type="button" className="lt-link" onClick={() => submit(null)}>I don&rsquo;t know</button>
            <button
              type="button"
              className="lt-primary"
              onClick={() => submit(value)}
              disabled={!graded || value === null || (Array.isArray(value) && value.length === 0)}
            >
              Check
            </button>
          </div>
        )}
      </footer>
    </div>
  );
}
