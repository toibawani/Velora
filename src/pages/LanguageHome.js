import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findLanguage } from '../languages/registry';
import { buildLexicon } from '../languages/steps/lexicon';
import {
  loadState,
  adoptLegacyWords,
  courseStats,
  lessonMastery,
  unitMastery,
  daysShownUp,
  dueForLanguage,
  setGoal,
} from '../languages/tutor/store';
import { toPersianNumber } from '../languages/tutor/numerals';
import { audioAvailable, NO_AUDIO_MESSAGE } from '../languages/tutor/audio';
import { Fa } from '../components/languages/Fa';
import '../styles/persian-type.css';
import '../styles/Languages.css';
import '../styles/LanguagesTutor.css';

const GOALS = [5, 10, 15];

function Skeleton() {
  return (
    <div className="lt-home" aria-busy="true">
      <div className="lt-skeleton lt-skeleton-line" />
      <div className="lt-skeleton lt-skeleton-block" />
      <div className="lt-skeleton lt-skeleton-line short" />
      <div className="lt-skeleton lt-skeleton-block" />
    </div>
  );
}

function flatten(pack) {
  const list = [];
  for (const unit of pack.units || []) for (const lesson of unit.lessons || []) list.push({ lesson, unit });
  return list;
}

export default function LanguageHome() {
  const { langId } = useParams();
  const lang = findLanguage(langId);
  const [pack, setPack] = useState(null);
  const [state, setState] = useState(null);
  const [openUnits, setOpenUnits] = useState({});

  useEffect(() => {
    if (!lang || lang.status !== 'available') return;
    let alive = true;
    import(`../languages/packs/${langId}.json`)
      .then((module) => {
        if (!alive) return;
        const loaded = module.default || module;
        const lexicon = buildLexicon(loaded);
        const next = adoptLegacyWords(loadState(langId), lexicon);
        setState(next);
        setPack(loaded);
        const flat = flatten(loaded);
        const firstOpen = flat.find(({ lesson }) => !next.completedLessons.includes(lesson.id));
        if (firstOpen) setOpenUnits({ [firstOpen.unit.id]: true });
      })
      .catch(() => {
        if (alive) setPack(false);
      });
    return () => {
      alive = false;
    };
  }, [langId, lang]);

  const lexicon = useMemo(() => (pack ? buildLexicon(pack) : []), [pack]);
  const flat = useMemo(() => (pack ? flatten(pack) : []), [pack]);
  const upNext = useMemo(
    () => (state ? flat.find(({ lesson }) => !state.completedLessons.includes(lesson.id)) || null : null),
    [flat, state]
  );
  const stats = useMemo(
    () => (state && pack ? courseStats(state, pack, lexicon) : null),
    [state, pack, lexicon]
  );
  const due = useMemo(() => (state ? dueForLanguage(state, Date.now(), 10) : []), [state]);

  if (!lang) return <div className="ui-page"><p>Unknown language.</p></div>;

  if (lang.status !== 'available') {
    return (
      <div className="ui-page">
        <header className="lang-hero">
          <p className="lang-hero-eyebrow">Coming soon</p>
          <h1 className="lang-hero-title">{lang.name}</h1>
          <p className="lang-hero-native" dir="rtl">{lang.nativeName}</p>
          <p className="lang-hero-sentence">{lang.description}</p>
        </header>
        <p className="lang-coming-note">{lang.comingSoonNote || 'Coming soon.'}</p>
        <p className="lang-back"><Link to="/languages">Back to languages</Link></p>
      </div>
    );
  }

  if (!pack || !state || !stats) return <Skeleton />;

  const action = upNext ? upNext.lesson : null;
  const days = daysShownUp(state, 14);
  const unitOf = (unit) => (openUnits[unit.id] ?? false);

  const toggle = (unitId) =>
    setOpenUnits((previous) => ({ ...previous, [unitId]: !previous[unitId] }));

  const changeGoal = (minutes) => {
    setState(setGoal(langId, minutes));
  };

  return (
    <div className="lt-home">
      <header className="lt-home-head">
        <p className="lt-kicker">{lang.subtitle}</p>
        <h1 className="lt-home-title">{lang.name}</h1>
        <p className="lt-home-level">
          Level {state.level || 'A0'} <span className="lt-dot-sep">·</span> about {state.goalMinutes} minutes a day
        </p>
        <div className="lt-home-cta">
          {action ? (
            <Link className="lt-primary" to={`/languages/${langId}/lessons/${action.id}`}>
              {stats.lessonsDone === 0 ? `Start: ${action.title}` : `Continue: ${action.title}`} ·{' '}
              {action.minutes} min
            </Link>
          ) : (
            <Link className="lt-primary" to={`/languages/${langId}/warm-up`}>
              Warm up your words
            </Link>
          )}
        </div>
        <p className="lt-home-numbers">
          {stats.lessonsDone} of {stats.lessonsTotal} lessons
          <span className="lt-dot-sep">·</span>
          <Link to={`/languages/${langId}/words`}>{stats.wordsLearned} words learned</Link>
          <span className="lt-dot-sep">·</span>
          {stats.wordsSolid} solid
        </p>
      </header>

      {due.length > 0 ? (
        <section className="lt-warmup" aria-label="Warm-up">
          <div>
            <p className="lt-kicker">Warm-up</p>
            <p className="lt-warmup-line">
              {due.length} {due.length === 1 ? 'word is' : 'words are'} ready to come back. Two minutes.
            </p>
          </div>
          <Link className="lt-secondary" to={`/languages/${langId}/warm-up`}>
            Begin
          </Link>
        </section>
      ) : null}

      <section className="lt-path" aria-label="The course">
        {(pack.units || []).map((unit) => {
          const done = (unit.lessons || []).filter((lesson) => state.completedLessons.includes(lesson.id)).length;
          const open = unitOf(unit);
          const mastery = unitMastery(state, unit, lexicon);
          return (
            <section key={unit.id} className={`lt-chapter ${open ? 'is-open' : ''}`}>
              <h2 className="lt-chapter-head">
                <button type="button" className="lt-chapter-toggle" onClick={() => toggle(unit.id)} aria-expanded={open}>
                  <span className="lt-emblem" aria-hidden="true">
                    <Fa>{unit.emblem?.target || ''}</Fa>
                  </span>
                  <span className="lt-chapter-text">
                    <span className="lt-chapter-title">{unit.title}</span>
                    <span className="lt-chapter-meta">
                      {done} of {unit.lessons.length} lessons
                      {done === unit.lessons.length ? ' · done' : ''}
                    </span>
                  </span>
                  <span className="lt-chapter-ink" style={{ '--fill': mastery }} aria-hidden="true" />
                  <span className="lt-chevron" aria-hidden="true">{open ? '–' : '+'}</span>
                </button>
              </h2>

              {open ? (
                <div className="lt-stops">
                  <p className="lt-chapter-sub">{unit.subtitle}</p>
                  <ol className="lt-stop-list">
                    {unit.lessons.map((lesson, index) => {
                      const isNext = upNext?.lesson.id === lesson.id;
                      const isDone = state.completedLessons.includes(lesson.id);
                      const saved = state.lessons?.[lesson.id];
                      const resuming = saved && !saved.done && saved.stepIndex > 0;
                      const masteryScore = lessonMastery(state, lesson, lexicon);
                      return (
                        <li key={lesson.id} className={`lt-stop ${isNext ? 'is-next' : ''}`}>
                          <span className="lt-stop-num" aria-hidden="true">{toPersianNumber(index + 1)}</span>
                          <div className="lt-stop-body">
                            <Link className="lt-stop-title" to={`/languages/${langId}/lessons/${lesson.id}`}>
                              {lesson.title}
                            </Link>
                            <p className="lt-stop-meta">
                              {isDone
                                ? 'Done'
                                : resuming
                                  ? `Resumes at step ${toPersianNumber(saved.stepIndex + 1)}`
                                  : isNext
                                    ? 'Up next'
                                    : 'Not started'}
                              {isDone ? null : <span className="lt-dot-sep">·</span>}
                              {isDone ? null : `${lesson.minutes} min`}
                            </p>
                            {isNext ? (
                              <>
                                <p className="lt-stop-can">{lesson.canDo}</p>
                                <Link className="lt-primary lt-small" to={`/languages/${langId}/lessons/${lesson.id}`}>
                                  {resuming ? 'Resume' : 'Start'}
                                </Link>
                              </>
                            ) : null}
                            <span
                              className="lt-stop-ink"
                              style={{ '--fill': masteryScore }}
                              role="img"
                              aria-label={`Mastery ${Math.round(masteryScore * 100)} percent`}
                            >
                              <span />
                            </span>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                  {unit.id === 'sound-and-script' ? (
                    <p className="lt-chapter-foot">
                      <Link to={`/languages/${langId}/alphabet`}>Open the alphabet</Link> to learn the 32 letters.
                    </p>
                  ) : null}
                  {unit.id === 'first-conversations' ? (
                    <p className="lt-chapter-foot">
                      <Link to={`/languages/${langId}/partner`}>Talk with the Persian partner</Link> when these
                      greetings feel automatic.
                    </p>
                  ) : null}
                </div>
              ) : null}
            </section>
          );
        })}
      </section>

      <section className="lt-days" aria-label="Days you showed up">
        <h2 className="lt-section-title">Days you showed up</h2>
        <div className="lt-dots">
          {days.map((day) => (
            <span
              key={day.day}
              className={`lt-day-dot ${day.shown ? 'is-shown' : ''}`}
              title={day.day}
              role="img"
              aria-label={`${day.day}: ${day.shown ? 'you were here' : 'no visit'}`}
            />
          ))}
        </div>
        <p className="lt-note">
          Fourteen days, nothing that resets. Your goal:{' '}
          {GOALS.map((minutes, index) => (
            <React.Fragment key={minutes}>
              {index > 0 ? ', ' : ''}
              <button
                type="button"
                className={`lt-link ${state.goalMinutes === minutes ? 'is-active' : ''}`}
                onClick={() => changeGoal(minutes)}
                aria-pressed={state.goalMinutes === minutes}
              >
                {minutes} min
              </button>
            </React.Fragment>
          ))}
          . It changes this line only.
        </p>
        <p className="lt-note">
          <Link to={`/languages/${langId}/words`}>Your words</Link>
          <span className="lt-dot-sep">·</span>
          <Link to={`/languages/${langId}/dictionary`}>Dictionary</Link>
          <span className="lt-dot-sep">·</span>
          <Link to={`/languages/${langId}/alphabet`}>Alphabet</Link>
        </p>
      </section>

      <footer className="lt-home-foot">
        {!audioAvailable() ? <p className="lt-note">{NO_AUDIO_MESSAGE.replace(/\.$/, '')}.</p> : null}
        <p className="lt-note">
          Written by the VELORA team. Not reviewed by a native speaker yet; every lesson is a draft.
        </p>
      </footer>
    </div>
  );
}
