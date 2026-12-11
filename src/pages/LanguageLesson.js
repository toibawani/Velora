import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { findLanguage } from '../languages/registry';
import { buildLexicon, lessonWords } from '../languages/steps/lexicon';
import { checkStep, answerLabel, isGraded } from '../languages/steps/engine';
import {
  easeWordForLanguage,
  introduceWords,
  loadState,
  markLessonDone,
  recordWordAnswer,
  resumeAt,
  saveResume,
} from '../languages/tutor/store';
import { startSession, recordCheck, proceed, reveal, isFinished, sessionProgress, currentId } from '../languages/tutor/session';
import { playWord, audioAvailable, NO_AUDIO_MESSAGE } from '../languages/tutor/audio';
import { toPersianNumber } from '../languages/tutor/numerals';
import { tone } from '../languages/tutor/sound';
import { Fa, WordAudioButton } from '../components/languages/Fa';
import { EXERCISES } from '../components/languages/Exercises';
import '../styles/persian-type.css';
import '../styles/Languages.css';
import '../styles/LanguagesTutor.css';


export function findLesson(pack, lessonId) {
  for (const unit of pack?.units || []) {
    const lesson = (unit.lessons || []).find((item) => item.id === lessonId);
    if (lesson) return { lesson, unit };
  }
  return { lesson: null, unit: null };
}

export function nextLessonAfter(pack, lessonId) {
  const flat = [];
  for (const unit of pack?.units || []) for (const lesson of unit.lessons || []) flat.push({ lesson, unit });
  const at = flat.findIndex((entry) => entry.lesson.id === lessonId);
  return at >= 0 ? flat[at + 1] || null : null;
}

function Skeleton() {
  return (
    <div className="lt-focus" aria-busy="true">
      <div className="lt-skeleton lt-skeleton-line" />
      <div className="lt-skeleton lt-skeleton-block" />
      <div className="lt-skeleton lt-skeleton-line short" />
    </div>
  );
}

export default function LanguageLesson() {
  const { langId, lessonId } = useParams();
  const navigate = useNavigate();
  const lang = findLanguage(langId);
  const [pack, setPack] = useState(null);
  const [missing, setMissing] = useState(false);
  const [session, setSession] = useState(null);
  const [value, setValue] = useState(null);
  const [phase, setPhase] = useState('start');
  const [startAt, setStartAt] = useState(0);
  const [translit, setTranslitMode] = useState('always');
  const [sound, setSound] = useState(false);
  const [notYet, setNotYet] = useState(false);
  const [flag, setFlag] = useState('');
  const continueRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    if (!lang || lang.status !== 'available') return;
    let alive = true;
    import(`../languages/packs/${langId}.json`)
      .then((module) => {
        if (!alive) return;
        const loaded = module.default || module;
        const { lesson } = findLesson(loaded, lessonId);
        if (!lesson) {
          setMissing(true);
          return;
        }
        setPack(loaded);
        const state = loadState(langId);
        setTranslitMode(state.translit || 'always');
        setSound(Boolean(state.sound));
        setStartAt(resumeAt(state, lessonId));
      })
      .catch(() => alive && setMissing(true));
    return () => {
      alive = false;
    };
  }, [langId, lessonId, lang]);

  const lexicon = useMemo(() => (pack ? buildLexicon(pack) : []), [pack]);
  const entry = useMemo(() => (pack ? findLesson(pack, lessonId) : { lesson: null, unit: null }), [pack, lessonId]);
  const lesson = entry.lesson;
  const steps = useMemo(() => lesson?.steps || [], [lesson]);
  const byId = useMemo(() => new Map(steps.map((step) => [step.id, step])), [steps]);
  const step = session ? byId.get(currentId(session)) : null;

  useEffect(() => {
    if (phase !== 'drill' || !lesson) return;
    saveResume(langId, lesson.id, session.index, steps.length);
  }, [phase, langId, lesson, session, steps.length]);

  const begin = (at = 0) => {
    if (lesson.curiosity?.title) headingRef.current?.focus();
    setSession(startSession(steps, at));
    setValue(null);
    setPhase('drill');
  };

  const submit = useCallback(
    (response) => {
      if (!step) return;
      let result;
      if (step.type === 'say') {
        const rating = response;
        const correct = rating === 'up' || rating === 'keep';
        result = { correct, answerText: answerLabel(step), why: '' };
      } else {
        result = checkStep(step, response);
      }
      setSession((previous) => recordCheck(previous, result));
      if (step.wordId) recordWordAnswer(langId, step.wordId, result.correct);
      if (!result.correct && result.revealed) return;
      // A tone confirms a right answer. Nothing sounds on a miss.
      if (result.correct) tone('check', sound);
      window.setTimeout(() => continueRef.current?.focus({ preventScroll: true }), 30);
    },
    [step, langId, sound]
  );

  const settle = (next) => {
    setSession(next);
    setValue(null);
    if (isFinished(next)) {
      markLessonDone(langId, lesson);
      introduceWords(langId, lessonWords(lesson, lexicon));
      setPhase('done');
      tone('done', sound);
    }
  };

  const onContinue = () => settle(proceed(session));

  // A teach card or a trace has nothing to check. One tap moves on.
  const onSkip = () => settle(proceed({ ...session, result: { correct: true } }));

  const onReveal = () => {
    if (!step) return;
    setSession((previous) => reveal(previous, { ...step, target: answerLabel(step), why: step.why || step.question?.why }));
    if (step.wordId) recordWordAnswer(langId, step.wordId, false);
  };

  // Keyboard: 1-4 pick, Enter checks or continues, Space plays.
  useEffect(() => {
    if (phase !== 'drill' || !step) return undefined;
    const onKey = (event) => {
      const typing = ['INPUT', 'TEXTAREA'].includes(event.target?.tagName) || event.target?.isContentEditable;
      if (typing) return;
      if (event.key === 'Enter') {
        event.preventDefault();
        if (session.result) onContinue();
        else if (isGraded(step)) submit(value);
        return;
      }
      if (event.key === ' ' && !event.target.closest('button')) {
        event.preventDefault();
        playWord({ id: step.wordId, target: step.audioText || step.target });
        return;
      }
      if (/^[1-4]$/.test(event.key) && step.options) {
        const option = step.options[Number(event.key) - 1];
        if (option && !session.result) setValue(option.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!lang) return <div className="ui-page"><p>Unknown language.</p></div>;
  if (missing) {
    return (
      <div className="lt-focus">
        <p>That lesson is not in this course.</p>
        <Link className="lt-secondary" to={`/languages/${langId}`}>Back to the path</Link>
      </div>
    );
  }
  if (!pack || !lesson) return <Skeleton />;

  const close = () => navigate(`/languages/${langId}`);

  const flagStep = async () => {
    if (!step) return;
    const item =
      step.target || step.audioText || step.targetWord || step.answer || step.question?.prompt || step.prompt || '';
    const line = `lang=${langId} lesson=${lessonId} step=${step.id} type=${step.type} item=${item}`;
    try {
      await navigator.clipboard.writeText(line);
      setFlag('Copied');
    } catch {
      setFlag('Select and copy: ' + line);
    }
    window.setTimeout(() => setFlag(''), 4000);
  };

  if (phase === 'start') {
    const resumable = startAt > 0 && !loadState(langId).lessons?.[lessonId]?.done;
    return (
      <div className="lt-focus lt-start">
        <header className="lt-focus-bar">
          <button type="button" className="lt-close" onClick={close} aria-label="Close lesson">Close</button>
        </header>
        <main className="lt-start-main">
          <p className="lt-kicker">
            {entry.unit?.title} · Draft
          </p>
          <h1 className="lt-start-title">{lesson.title}</h1>
          <p className="lt-start-can">{lesson.canDo}</p>
          <p className="lt-start-meta">
            {lesson.minutes} min · {steps.length} steps · {lesson.cefr}
          </p>
          {lesson.curiosity ? (
            <p className="lt-start-why">{lesson.curiosity.story}</p>
          ) : null}
          <div className="lt-start-actions">
            <button type="button" className="lt-primary" onClick={() => begin(resumable ? startAt : 0)}>
              {resumable ? `Resume at step ${toPersianNumber(startAt + 1)}` : 'Start'}
            </button>
            {resumable ? (
              <button type="button" className="lt-link" onClick={() => begin(0)}>
                Start from the beginning
              </button>
            ) : null}
          </div>
          <p className="lt-note">
            Draft content, not yet checked by a native speaker.
            {audioAvailable() ? '' : ` ${NO_AUDIO_MESSAGE}`}
          </p>
          <p className="lt-note">
            Voice recordings are being added to this course. Read the transliteration and say the words aloud.
          </p>
          <p className="lt-note"><Link to={`/languages/${langId}/alphabet`}>Open the alphabet</Link></p>
        </main>
      </div>
    );
  }

  if (phase === 'done') {
    const words = lessonWords(lesson, lexicon);
    const next = nextLessonAfter(pack, lesson.id);
    return (
      <div className="lt-focus lt-done">
        <main className="lt-done-main">
          <p className="lt-kicker">Lesson finished</p>
          <h1 className="lt-done-title">{lesson.title}</h1>
          <div className="lt-keepsake">
            {words.slice(0, 1).map((word) => (
              <div key={word.id} className="lt-keepsake-word">
                <Fa className="lt-big">{word.target}</Fa>
                <span className="lt-translit">{word.translit}</span>
                <span className="lt-meaning">{word.english}</span>
              </div>
            ))}
          </div>
          <h2 className="lt-section-title">Words from this lesson</h2>
          <ul className="lt-word-list">
            {words.map((word) => (
              <li key={word.id} className="lt-word-row">
                <Fa>{word.target}</Fa>
                <span className="lt-translit">{word.translit}</span>
                <span className="lt-word-en">{word.english}</span>
                <WordAudioButton word={word} label="Hear" />
              </li>
            ))}
          </ul>
          <section className="lt-check" aria-label="Self check">
            <p className="lt-check-q">Can you now {lesson.canDo.replace(/^You can /i, '').replace(/[.?]$/, '')}?</p>
            <div className="lt-row">
              <button type="button" className="lt-secondary" onClick={() => setNotYet(false)} aria-pressed={!notYet}>
                Yes
              </button>
              <button type="button" className="lt-secondary" onClick={() => setNotYet(true)} aria-pressed={notYet}>
                Not yet
              </button>
            </div>
            {notYet ? (
              <p className="lt-note">
                Those words come back sooner.{' '}
                <button
                  type="button"
                  className="lt-link"
                  onClick={() => {
                    words.forEach((word) => easeWordForLanguage(langId, word.id));
                    navigate(`/languages/${langId}/warm-up`);
                  }}
                >
                  Warm them up now
                </button>
              </p>
            ) : null}
          </section>
          {lesson.curiosity ? (
            <section className="lt-worth">
              <h2 className="lt-section-title">Worth knowing</h2>
              <p>{lesson.curiosity.story}</p>
            </section>
          ) : null}
          <div className="lt-done-actions">
            {next ? (
              <Link className="lt-primary" to={`/languages/${langId}/lessons/${next.lesson.id}`}>
                Next: {next.lesson.title}
              </Link>
            ) : (
              <Link className="lt-primary" to={`/languages/${langId}`}>Back to the path</Link>
            )}
            <Link className="lt-link" to={`/languages/${langId}`}>Course home</Link>
          </div>
        </main>
      </div>
    );
  }

  const pickedOption =
    !session.result?.correct && typeof value === 'string' && Array.isArray(step.options)
      ? step.options.find((option) => option.id === value)
      : null;
  const willReturn = !session.result?.correct && !session.result?.revealed ? session.queue.includes(step.id) : false;
  const Component = EXERCISES[step.type];
  const graded = isGraded(step);
  const progress = sessionProgress(session);
  const queuePosition = Math.min(session.index + 1, session.queue.length);

  return (
    <div className="lt-focus">
      <header className="lt-focus-bar">
        <button type="button" className="lt-close" onClick={close} aria-label="Close lesson">Close</button>
        <div
          className="lt-progress"
          role="progressbar"
          aria-label="Lesson progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
        >
          <span className="lt-progress-fill" style={{ width: `${Math.max(4, progress * 100)}%` }} />
        </div>
        <span className="lt-count">
          {toPersianNumber(queuePosition)} / {toPersianNumber(session.queue.length)}
        </span>
      </header>

      <main className="lt-main" ref={headingRef} tabIndex={-1} data-step-type={step?.type || ''}>
        {Component ? (
          <Component
            key={`${step.id}-${session.index}`}
            step={step}
            value={value}
            onChange={setValue}
            locked={Boolean(session.result)}
            result={session.result}
            showTranslit={translit}
            onComplete={(response) => submit(response || value)}
            onSelfCheck={() => submit(true)}
          />
        ) : (
          <p>This step type is not supported yet.</p>
        )}
        <div className="lt-live" aria-live="polite">
          {session.result ? (
            <div className={`lt-feedback ${session.result.correct ? 'is-right' : 'is-miss'}`}>
              <p className="lt-feedback-lead">
                {session.result.correct ? 'That is right.' : session.result.revealed ? 'Here is the answer.' : 'Not this one.'}
              </p>
              {!session.result.correct && pickedOption ? (
                <p className="lt-feedback-picked">
                  You chose {pickedOption.target}
                  {pickedOption.english ? ` — ${pickedOption.english}` : ''}.
                </p>
              ) : null}
              {!session.result.correct && session.result.answerText ? (
                <p className="lt-feedback-answer">
                  {session.result.answerText}
                </p>
              ) : null}
              {session.result.why ? (
                <p className="lt-feedback-why">
                  {session.result.why}
                  {willReturn ? ' It will come back once more before the end.' : ' That was its last turn in this lesson.'}
                </p>
              ) : null}
              <button type="button" className="lt-link lt-flag" onClick={flagStep}>
                Flag this step
              </button>
              {flag ? <p className="lt-note lt-flag-note">{flag}</p> : null}
            </div>
          ) : null}
        </div>
      </main>

      <footer className="lt-actions">
        {session.result ? (
          <button type="button" className="lt-primary lt-wide" onClick={onContinue} ref={continueRef}>
            Continue
          </button>
        ) : graded ? (
          <div className="lt-action-row">
            <button type="button" className="lt-link" onClick={onReveal}>
              I don&rsquo;t know
            </button>
            <button
              type="button"
              className="lt-primary"
              onClick={() => submit(value)}
              disabled={value === null || value === undefined || (Array.isArray(value) && value.length === 0)}
            >
              Check
            </button>
          </div>
        ) : (
          <button type="button" className="lt-primary lt-wide" onClick={onSkip}>
            Continue
          </button>
        )}
      </footer>
    </div>
  );
}
