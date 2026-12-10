import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findLanguage } from '../languages/registry';
import { loadLanguageProgress, saveLanguageProgress, markLessonComplete, isLessonComplete } from '../languages/progress';
import { speak, speechSupported, availableVoice, speakVariation, hasMultipleVoices } from '../languages/audio';
import '../styles/Languages.css';

/* ---------- Legacy exercise card (items/exercises format) ---------- */

function LegacyExerciseCard({ exercise, lang, showTranslit }) {
  const [picked, setPicked] = useState(null);
  const [built, setBuilt] = useState([]);
  const [text, setText] = useState('');
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);

  const checkListen = (id) => { setPicked(id); setChecked(true); setCorrect(id === exercise.answerId); };
  const checkBuild = () => {
    setChecked(true);
    const ok = built.length === exercise.answerIds.length && built.every((id, i) => id === exercise.answerIds[i]);
    setCorrect(ok);
  };
  const checkReadAloud = () => {
    setChecked(true);
    const normalized = text.trim().toLowerCase();
    setCorrect(exercise.acceptedVariants.map((v) => v.toLowerCase()).includes(normalized));
  };
  const checkDialogue = (id) => { setPicked(id); setChecked(true); setCorrect(id === exercise.answerId); };

  if (exercise.type === 'listen_pick') {
    return (
      <div className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        <p className="lang-exercise-prompt">{exercise.prompt}</p>
        <button type="button" className="lang-audio-btn" onClick={() => speak(exercise.audioText, lang.speechLocale)} disabled={!speechSupported() || !availableVoice(lang.speechLocale)}>Play audio</button>
        {exercise.audioTranslit && showTranslit ? <p className="lang-translit">{exercise.audioTranslit}</p> : null}
        <div className="lang-options">
          {exercise.options.map((opt) => (
            <button key={opt.id} type="button" className={`lang-option ${picked === opt.id ? 'is-picked' : ''}`} onClick={() => !checked && checkListen(opt.id)} disabled={checked}>
              <span className="lang-target" dir="auto">{opt.target}</span>
              {showTranslit && opt.translit ? <span className="lang-translit">{opt.translit}</span> : null}
              <span className="lang-english">{opt.english}</span>
            </button>
          ))}
        </div>
        {checked && <p className={`lang-feedback ${correct ? 'ok' : 'no'}`}>{correct ? 'Yes — ' : 'Here is how it works — '}{exercise.explanation}</p>}
      </div>
    );
  }
  if (exercise.type === 'build_sentence') {
    return (
      <div className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        <p className="lang-exercise-prompt">{exercise.prompt}</p>
        <p className="lang-english">{exercise.english}</p>
        <div className="lang-built">
          {built.map((id, i) => { const tok = exercise.tokens.find((t) => t.id === id); return tok ? <span key={`${id}-${i}`} className="lang-chip" dir="auto">{tok.target}</span> : null; })}
        </div>
        <div className="lang-token-pool">
          {exercise.tokens.map((tok) => (
            <button key={tok.id} type="button" className="lang-chip-btn" onClick={() => !checked && setBuilt((prev) => [...prev, tok.id])} disabled={checked}>
              <span dir="auto">{tok.target}</span>
              {showTranslit && tok.translit ? <span className="lang-translit">{tok.translit}</span> : null}
            </button>
          ))}
        </div>
        {!checked && (
          <div className="lang-row">
            <button type="button" onClick={() => setBuilt([])}>Clear</button>
            <button type="button" className="lang-primary-btn" onClick={checkBuild} disabled={built.length === 0}>Check</button>
          </div>
        )}
        {checked && <p className={`lang-feedback ${correct ? 'ok' : 'no'}`}>{correct ? 'Yes — ' : 'Here is how it works — '}{exercise.explanation}</p>}
      </div>
    );
  }
  if (exercise.type === 'match') {
    return (
      <div className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        <p className="lang-exercise-prompt">{exercise.prompt}</p>
        <ul className="lang-match-list">
          {exercise.pairs.map((pair) => (
            <li key={pair.id} className="lang-match-row">
              <span className="lang-target" dir="auto">{pair.target}</span>
              {showTranslit && pair.translit ? <span className="lang-translit">{pair.translit}</span> : null}
              <span className="lang-english">{pair.english}</span>
            </li>
          ))}
        </ul>
        <p className="lang-feedback ok">{exercise.explanation}</p>
      </div>
    );
  }
  if (exercise.type === 'read_aloud') {
    return (
      <div className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        <p className="lang-exercise-prompt">{exercise.prompt}</p>
        <p className="lang-target" dir="auto">{exercise.target}</p>
        {showTranslit && exercise.translit ? <p className="lang-translit">{exercise.translit}</p> : null}
        <p className="lang-english">{exercise.english}</p>
        <button type="button" className="lang-audio-btn" onClick={() => speak(exercise.target, lang.speechLocale)} disabled={!speechSupported() || !availableVoice(lang.speechLocale)}>Hear it</button>
        <div className="lang-row">
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type what you heard" dir={lang.dir} style={{ flex: 1, minWidth: 0, minHeight: 40, padding: '0 12px', border: '1px solid var(--line)', borderRadius: 4, background: 'var(--raised)', color: 'var(--ink)', fontFamily: 'var(--font-sans)' }} />
          <button type="button" className="lang-primary-btn" onClick={checkReadAloud} disabled={checked || !text.trim()}>Check</button>
        </div>
        {checked && <p className={`lang-feedback ${correct ? 'ok' : 'no'}`}>{correct ? 'Yes — ' : 'Here is how it works — '}{exercise.explanation}</p>}
      </div>
    );
  }
  if (exercise.type === 'dialogue_complete') {
    return (
      <div className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        <p className="lang-exercise-prompt">{exercise.prompt}</p>
        <p className="lang-context">{exercise.context}</p>
        {exercise.lines.map((line) => (
          <div key={line.speaker + line.target} className="lang-dialogue-line">
            <strong>{line.speaker}:</strong>{' '}
            <span dir="auto">{line.target}</span>
            {showTranslit && line.translit ? <span className="lang-translit"> ({line.translit})</span> : null}
            <span className="lang-english"> — {line.english}</span>
          </div>
        ))}
        <div className="lang-options">
          {exercise.options.map((opt) => (
            <button key={opt.id} type="button" className={`lang-option ${picked === opt.id ? 'is-picked' : ''}`} onClick={() => !checked && checkDialogue(opt.id)} disabled={checked}>
              <span className="lang-target" dir="auto">{opt.target}</span>
              {showTranslit && opt.translit ? <span className="lang-translit">{opt.translit}</span> : null}
              <span className="lang-english">{opt.english}</span>
            </button>
          ))}
        </div>
        {checked && <p className={`lang-feedback ${correct ? 'ok' : 'no'}`}>{correct ? 'Yes — ' : 'Here is how it works — '}{exercise.explanation}</p>}
      </div>
    );
  }
  if (exercise.type === 'letter_connect') {
    return (
      <div className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        <p className="lang-exercise-prompt">{exercise.prompt}</p>
        <p className="lang-target" dir="auto">{exercise.targetWord}</p>
        {showTranslit && exercise.translit ? <p className="lang-translit">{exercise.translit}</p> : null}
        <p className="lang-english">{exercise.english}</p>
        <div className="lang-letters">
          {exercise.letters.map((letter) => (
            <span key={letter.char} className="lang-letter-chip">
              <span dir="auto">{letter.char}</span> {letter.name}
            </span>
          ))}
        </div>
        <p className="lang-feedback ok">{exercise.explanation}</p>
      </div>
    );
  }
  if (exercise.type === 'sound_rhythm') {
    return (
      <div className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        <p className="lang-exercise-prompt">{exercise.prompt}</p>
        {exercise.verseTarget ? <p className="lang-target" dir="auto">{exercise.verseTarget}</p> : null}
        {exercise.verseTranslit && showTranslit ? <p className="lang-translit">{exercise.verseTranslit}</p> : null}
        <div className="lang-rhythm">
          {exercise.pattern.map((p, i) => (
            <span key={i} className={`lang-syllable ${p.kind}`}>{p.syllable}</span>
          ))}
        </div>
        <p className="lang-feedback ok">{exercise.explanation}</p>
      </div>
    );
  }
  return null;
}

/* ---------- Step-based lesson player ---------- */

function StepView({ step, lang, showTranslit }) {
  const [picked, setPicked] = useState(null);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [built, setBuilt] = useState([]);
  const [text, setText] = useState('');

  if (!step) return null;

  if (step.type === 'hook') {
    return (
      <section className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        <p className="lang-note" style={{ fontSize: 'var(--text-18)', fontStyle: 'italic' }}>{step.text}</p>
        {step.persian ? <p className="lang-target" dir="auto" style={{ marginTop: 'var(--space-3)' }}>{step.persian}</p> : null}
      </section>
    );
  }

  if (step.type === 'see') {
    return (
      <section className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        {step.title ? <h3 className="lang-section-title">{step.title}</h3> : null}
        <ul className="lang-item-list">
          {(step.items || []).map((item, i) => (
            <li key={i} className="lang-item">
              <div className="lang-item-head">
                <span className="lang-target" dir="auto">{item.target}</span>
                {speechSupported() && availableVoice(lang.speechLocale) ? (
                  <button type="button" className="lang-audio-btn small" onClick={() => speak(item.target, lang.speechLocale)} aria-label="Hear">🔊</button>
                ) : null}
              </div>
              {showTranslit && item.translit ? <p className="lang-translit">{item.translit}</p> : null}
              <p className="lang-english">{item.english}</p>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  if (step.type === 'hear') {
    return (
      <section className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        {step.title ? <h3 className="lang-section-title">{step.title}</h3> : null}
        <p className="lang-target" dir="auto">{step.target}</p>
        {showTranslit && step.translit ? <p className="lang-translit">{step.translit}</p> : null}
        {step.english ? <p className="lang-english">{step.english}</p> : null}
        {speechSupported() && availableVoice(lang.speechLocale) ? (
          <div className="lang-row" style={{ flexWrap: 'wrap' }}>
            <button type="button" className="lang-audio-btn" onClick={() => speak(step.target, lang.speechLocale)}>Hear it</button>
            {hasMultipleVoices(lang.speechLocale) ? (
              <>
                <button type="button" className="lang-audio-btn" onClick={() => speak(step.target, lang.speechLocale, { voiceIndex: 1 })}>Another speaker</button>
                <button type="button" className="lang-audio-btn" onClick={() => speakVariation(step.target, lang.speechLocale, 3)}>Hear 3 times</button>
              </>
            ) : null}
          </div>
        ) : null}
        <p className="lang-note" style={{ marginTop: 'var(--space-2)' }}>
          {hasMultipleVoices(lang.speechLocale)
            ? 'Listening to several speakers builds real-world understanding.'
            : 'This device provides one Persian voice, so multi-speaker practice is not available here. Transliteration is shown instead.'}
        </p>
      </section>
    );
  }

  if (step.type === 'say') {
    const accepted = step.acceptedVariants || [];
    const check = () => {
      setChecked(true);
      const normalized = text.trim().toLowerCase();
      setCorrect(accepted.map((v) => v.toLowerCase()).includes(normalized));
    };
    return (
      <section className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        {step.title ? <h3 className="lang-section-title">{step.title}</h3> : null}
        <p className="lang-target" dir="auto">{step.target}</p>
        {showTranslit && step.translit ? <p className="lang-translit">{step.translit}</p> : null}
        {step.english ? <p className="lang-english">{step.english}</p> : null}
        {speechSupported() && availableVoice(lang.speechLocale) ? (
          <button type="button" className="lang-audio-btn" onClick={() => speak(step.target, lang.speechLocale)}>Hear it</button>
        ) : null}
        <div className="lang-row">
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type the word" dir={lang.dir} style={{ flex: 1, minWidth: 0, minHeight: 40, padding: '0 12px', border: '1px solid var(--line)', borderRadius: 4, background: 'var(--raised)', color: 'var(--ink)', fontFamily: 'var(--font-sans)' }} />
          <button type="button" className="lang-primary-btn" onClick={check} disabled={checked || !text.trim()}>Check</button>
        </div>
        {accepted.length ? <p className="lang-note" style={{ marginTop: 'var(--space-2)' }}>Accepted: {accepted.join(', ')}</p> : null}
        {checked && <p className={`lang-feedback ${correct ? 'ok' : 'no'}`}>{correct ? 'Yes — ' : 'Here is how it works — '}{step.explanation}</p>}
      </section>
    );
  }

  if (step.type === 'build') {
    const tiles = step.tiles || [];
    const answerIds = step.answerIds || [];
    const check = () => {
      setChecked(true);
      const ok = built.length === answerIds.length && built.every((id, i) => id === answerIds[i]);
      setCorrect(ok);
    };
    return (
      <section className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        {step.title ? <h3 className="lang-section-title">{step.title}</h3> : null}
        {step.prompt ? <p className="lang-exercise-prompt">{step.prompt}</p> : null}
        <div className="lang-built">
          {built.map((id, i) => { const t = tiles.find((x) => x.id === id); return t ? <span key={`${id}-${i}`} className="lang-chip" dir="auto">{t.target}</span> : null; })}
        </div>
        <div className="lang-token-pool">
          {tiles.map((t) => (
            <button key={t.id} type="button" className="lang-chip-btn" onClick={() => !checked && setBuilt((prev) => [...prev, t.id])} disabled={checked}>
              <span dir="auto">{t.target}</span>
              {showTranslit && t.translit ? <span className="lang-translit">{t.translit}</span> : null}
            </button>
          ))}
        </div>
        {!checked && (
          <div className="lang-row">
            <button type="button" onClick={() => setBuilt([])}>Clear</button>
            <button type="button" className="lang-primary-btn" onClick={check} disabled={built.length === 0}>Check</button>
          </div>
        )}
        {checked && <p className={`lang-feedback ${correct ? 'ok' : 'no'}`}>{correct ? 'Yes — ' : 'Here is how it works — '}{step.explanation}</p>}
      </section>
    );
  }

  if (step.type === 'pick') {
    const options = step.options || [];
    const check = (id) => { setPicked(id); setChecked(true); setCorrect(id === step.answerId); };
    return (
      <section className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        {step.title ? <h3 className="lang-section-title">{step.title}</h3> : null}
        {step.prompt ? <p className="lang-exercise-prompt">{step.prompt}</p> : null}
        <div className="lang-options">
          {options.map((opt) => (
            <button key={opt.id} type="button" className={`lang-option ${picked === opt.id ? 'is-picked' : ''}`} onClick={() => !checked && check(opt.id)} disabled={checked}>
              {opt.target ? <span className="lang-target" dir="auto">{opt.target}</span> : null}
              {showTranslit && opt.translit ? <span className="lang-translit">{opt.translit}</span> : null}
              {opt.english ? <span className="lang-english">{opt.english}</span> : null}
            </button>
          ))}
        </div>
        {checked && <p className={`lang-feedback ${correct ? 'ok' : 'no'}`}>{correct ? 'Yes — ' : 'Here is how it works — '}{step.explanation}</p>}
      </section>
    );
  }

  if (step.type === 'match') {
    return (
      <section className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        {step.title ? <h3 className="lang-section-title">{step.title}</h3> : null}
        {step.prompt ? <p className="lang-exercise-prompt">{step.prompt}</p> : null}
        <ul className="lang-match-list">
          {(step.pairs || []).map((pair, i) => (
            <li key={i} className="lang-match-row">
              <span className="lang-target" dir="auto">{pair.target}</span>
              {showTranslit && pair.translit ? <span className="lang-translit">{pair.translit}</span> : null}
              <span className="lang-english">{pair.english}</span>
            </li>
          ))}
        </ul>
        {step.explanation ? <p className="lang-feedback ok">{step.explanation}</p> : null}
      </section>
    );
  }

  if (step.type === 'trace') {
    return (
      <section className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        {step.title ? <h3 className="lang-section-title">{step.title}</h3> : null}
        {step.target ? <p className="lang-target" dir="auto">{step.target}</p> : null}
        {showTranslit && step.translit ? <p className="lang-translit">{step.translit}</p> : null}
        {step.english ? <p className="lang-english">{step.english}</p> : null}
        {step.letters ? (
          <div className="lang-letters">
            {step.letters.map((l, i) => (
              <span key={i} className="lang-letter-chip">
                <span dir="auto">{l.char || l}</span> {l.name || ''}
              </span>
            ))}
          </div>
        ) : null}
        {step.explanation ? <p className="lang-feedback ok">{step.explanation}</p> : null}
      </section>
    );
  }

  if (step.type === 'mini_dialogue') {
    const options = step.options || [];
    const check = (id) => { setPicked(id); setChecked(true); setCorrect(id === step.answerId); };
    return (
      <section className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        {step.title ? <h3 className="lang-section-title">{step.title}</h3> : null}
        {step.context ? <p className="lang-context">{step.context}</p> : null}
        {(step.lines || []).map((line, i) => (
          <div key={i} className="lang-dialogue-line">
            <strong>{line.speaker}:</strong>{' '}
            <span dir="auto">{line.target}</span>
            {showTranslit && line.translit ? <span className="lang-translit"> ({line.translit})</span> : null}
            <span className="lang-english"> — {line.english}</span>
          </div>
        ))}
        <div className="lang-options">
          {options.map((opt) => (
            <button key={opt.id} type="button" className={`lang-option ${picked === opt.id ? 'is-picked' : ''}`} onClick={() => !checked && check(opt.id)} disabled={checked}>
              <span className="lang-target" dir="auto">{opt.target}</span>
              {showTranslit && opt.translit ? <span className="lang-translit">{opt.translit}</span> : null}
              <span className="lang-english">{opt.english}</span>
            </button>
          ))}
        </div>
        {checked && <p className={`lang-feedback ${correct ? 'ok' : 'no'}`}>{correct ? 'Yes — ' : 'Here is how it works — '}{step.explanation}</p>}
      </section>
    );
  }

  if (step.type === 'keepsake') {
    return (
      <section className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        {step.title ? <h3 className="lang-section-title">{step.title}</h3> : null}
        {step.text ? <p className="lang-note" style={{ fontSize: 'var(--text-18)' }}>{step.text}</p> : null}
        {step.words && step.words.length ? (
          <ul className="lang-item-list" style={{ marginTop: 'var(--space-3)' }}>
            {step.words.map((w, i) => (
              <li key={i} className="lang-item">
                <span className="lang-target" dir="auto">{w.target}</span>
                {showTranslit && w.translit ? <span className="lang-translit"> {w.translit}</span> : null}
                <span className="lang-english"> — {w.english}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    );
  }

  // fallback: render raw
  return (
    <section className="lang-exercise" dir="ltr" lang={lang.isoCode}>
      <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-12)' }}>
        {JSON.stringify(step, null, 2)}
      </pre>
    </section>
  );
}

/* ---------- Main component ---------- */

export default function LanguageLesson() {
  const { langId, lessonId } = useParams();
  const lang = findLanguage(langId);
  const [lesson, setLesson] = useState(null);
  const [mode, setMode] = useState('always');
  const [notFound, setNotFound] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [step, setStep] = useState('learn');

  useEffect(() => {
    if (!lang || lang.status !== 'available') return;
    import(`../languages/packs/${langId}.json`)
      .then((m) => {
        const p = m.default || m;
        let found = null;
        for (const unit of p.units || []) {
          const candidate = (unit.lessons || []).find((l) => l.id === lessonId);
          if (candidate) { found = candidate; break; }
        }
        if (found) setLesson(found);
        else setNotFound(true);
      })
      .catch(() => setNotFound(true));
    const progress = loadLanguageProgress(langId);
    setMode(progress.translitMode || 'always');
  }, [langId, lessonId, lang]);

  const handleComplete = () => {
    markLessonComplete(langId, lessonId);
  };

  if (!lang) return <div className="ui-page"><p>Unknown language.</p></div>;
  if (notFound) {
    return (
      <div className="ui-page" dir="ltr" lang={lang.isoCode}>
        <p>Lesson not found.</p>
        <p className="lang-back"><Link to={`/languages/${langId}`}>Back to path</Link></p>
      </div>
    );
  }
  if (!lesson) {
    return <div className="ui-page"><p>Loading lesson…</p></div>;
  }

  const showTranslit = mode !== 'hidden';
  const hasSteps = Array.isArray(lesson.steps) && lesson.steps.length > 0;

  if (hasSteps) {
    const steps = lesson.steps;
    const current = steps[stepIndex];
    const isLast = stepIndex === steps.length - 1;
    return (
      <div className="lang-lesson-shell" dir="ltr" lang={lang.isoCode}>
        <header className="lang-lesson-head">
          <h1 className="lang-lesson-title">{lesson.title}</h1>
          <p className="lang-lesson-cando">{lesson.canDo}</p>
          <div className="lang-lesson-meta">
            <span>{lesson.cefr}</span>
            <span>{lesson.minutes} min</span>
            <span>Step {stepIndex + 1} of {steps.length}</span>
            <label className="lang-toggle">
              <input
                type="checkbox"
                checked={showTranslit}
                onChange={(e) => {
                  const next = e.target.checked ? 'always' : 'hidden';
                  setMode(next);
                  saveLanguageProgress(langId, { translitMode: next });
                }}
              />
              Show transliteration
            </label>
          </div>
        </header>

        {lesson.curiosity ? (
          <section className="lang-curiosity" style={{ marginBottom: 'var(--space-4)' }}>
            <h2>{lesson.curiosity.title}</h2>
            <p>{lesson.curiosity.story}</p>
          </section>
        ) : null}
        <nav className="lang-step-nav" aria-label="Lesson steps">
          <button type="button" className="lang-step-btn" onClick={() => setStepIndex((i) => Math.max(0, i - 1))} disabled={stepIndex === 0}>
            Previous
          </button>
          <span className="lang-step-btn is-active" style={{ cursor: 'default' }}>
            {current?.title || `Step ${stepIndex + 1}`}
          </span>
          {!isLast ? (
            <button type="button" className="lang-step-btn" onClick={() => setStepIndex((i) => Math.min(steps.length - 1, i + 1))}>
              Next
            </button>
          ) : null}
        </nav>

        <StepView key={stepIndex} step={current} lang={lang} showTranslit={showTranslit} />

        {isLast ? (
          <section className="ui-section" style={{ marginTop: 'var(--space-6)' }}>
            <button type="button" className="lang-complete-btn" onClick={handleComplete}>
              {isLessonComplete(langId, lessonId) ? 'Completed' : 'Mark lesson complete'}
            </button>
            <p className="lang-back" style={{ marginTop: '1rem' }}>
              <Link to={`/languages/${langId}`}>Back to path</Link>
            </p>
          </section>
        ) : null}
      </div>
    );
  }

  // Legacy (items + exercises)
  return (
    <div className="lang-lesson-shell" dir="ltr" lang={lang.isoCode}>
      <header className="lang-lesson-head">
        <h1 className="lang-lesson-title">{lesson.title}</h1>
        <p className="lang-lesson-cando">{lesson.canDo}</p>
        <div className="lang-lesson-meta">
          <span>{lesson.cefr}</span>
          <span>{lesson.minutes} min</span>
          <label className="lang-toggle">
            <input
              type="checkbox"
              checked={showTranslit}
              onChange={(e) => {
                const next = e.target.checked ? 'always' : 'hidden';
                setMode(next);
                saveLanguageProgress(langId, { translitMode: next });
              }}
            />
            Show transliteration
          </label>
        </div>
      </header>

      <nav className="lang-step-nav" aria-label="Lesson steps">
        <button type="button" className={`lang-step-btn ${step === 'learn' ? 'is-active' : ''}`} onClick={() => setStep('learn')}>1. Learn</button>
        <button type="button" className={`lang-step-btn ${step === 'practice' ? 'is-active' : ''}`} onClick={() => setStep('practice')}>2. Practice</button>
        <button type="button" className={`lang-step-btn ${step === 'finish' ? 'is-active' : ''}`} onClick={() => setStep('finish')}>3. Finish</button>
      </nav>

      {step === 'learn' && lesson.curiosity ? (
        <section className="lang-curiosity">
          <h2>{lesson.curiosity.title}</h2>
          <p>{lesson.curiosity.story}</p>
        </section>
      ) : null}
      {step === 'learn' && lesson.reviewed ? <p className="lang-reviewed">Reviewed by a native speaker.</p> : null}
      {step === 'learn' && lesson.registerNote ? <p className="lang-note">{lesson.registerNote}</p> : null}
      {step === 'learn' && lesson.culturalNote ? <p className="lang-note">{lesson.culturalNote}</p> : null}
      {step === 'learn' ? <p className="lang-note">Tip: listen, repeat out loud, then check the transliteration if needed.</p> : null}

      {step === 'learn' && (
        <section className="ui-section" aria-label="Vocabulary">
          <h2 className="lang-section-title">Learn these words</h2>
          <ul className="lang-item-list">
            {(lesson.items || []).map((item) => (
              <li key={item.id} className="lang-item">
                <div className="lang-item-head">
                  <span className="lang-target" dir="auto">{item.target}</span>
                  <button type="button" className="lang-audio-btn small" onClick={() => speak(item.target, lang.speechLocale)} disabled={!speechSupported() || !availableVoice(lang.speechLocale)} aria-label="Hear pronunciation">🔊</button>
                </div>
                {showTranslit && item.translit ? <p className="lang-translit">{item.translit}</p> : null}
                <p className="lang-english">{item.english}</p>
                {item.register && item.register !== 'both' ? <p className="lang-register">{item.register === 'spoken' ? 'Spoken' : 'Formal'}</p> : null}
                {item.spoken ? <p className="lang-variant">Spoken: <span dir="auto">{item.spoken.target}</span>{showTranslit && item.spoken.translit ? ` (${item.spoken.translit})` : ''}</p> : null}
                {item.formal ? <p className="lang-variant">Formal: <span dir="auto">{item.formal.target}</span>{showTranslit && item.formal.translit ? ` (${item.formal.translit})` : ''}</p> : null}
                {item.reviewed ? <p className="lang-reviewed">Reviewed by a native speaker.</p> : null}
                {item.etymology ? <p className="lang-etymology">Etymology: {item.etymology}</p> : null}
                {item.literalGloss ? <p className="lang-gloss">Literal: {item.literalGloss}</p> : null}
              </li>
            ))}
          </ul>
        </section>
      )}

      {step === 'practice' && (
        <section className="ui-section" aria-label="Exercises">
          <h2 className="lang-section-title">Practice</h2>
          {(lesson.exercises || []).map((ex) => (
            <LegacyExerciseCard key={ex.id} exercise={ex} lang={lang} showTranslit={showTranslit} />
          ))}
        </section>
      )}

      {step === 'finish' && (
        <section className="ui-section">
          <button type="button" className="lang-complete-btn" onClick={handleComplete}>
            {isLessonComplete(langId, lessonId) ? 'Completed' : 'Mark lesson complete'}
          </button>
          <p className="lang-back" style={{ marginTop: '1rem' }}>
            <Link to={`/languages/${langId}`}>Back to path</Link>
          </p>
        </section>
      )}
    </div>
  );
}