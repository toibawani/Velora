import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { findLanguage } from '../languages/registry';
import { loadLanguageProgress, saveLanguageProgress, markLessonComplete, isLessonComplete, saveWord, recordMistake } from '../languages/progress';
import { speak, speechSupported, availableVoice } from '../languages/audio';
import AudioButton from '../components/AudioButton';
import '../styles/Languages.css';

function translitVisible(mode) {
  if (mode === 'hidden') return false;
  return true;
}

function ExerciseCard({ exercise, lang }) {
  const [picked, setPicked] = useState(null);
  const [built, setBuilt] = useState([]);
  const [text, setText] = useState('');
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);

  const checkListen = (id) => {
    setPicked(id);
    setChecked(true);
    const ok = id === exercise.answerId;
    setCorrect(ok);
    if (!ok) recordMistake(lang.id, { lessonId: exercise.id, type: 'listen_pick', target: exercise.audioText });
  };

  const checkBuild = () => {
    setChecked(true);
    const ok =
      built.length === exercise.answerIds.length &&
      built.every((id, i) => id === exercise.answerIds[i]);
    setCorrect(ok);
    if (!ok) recordMistake(lang.id, { lessonId: exercise.id, type: 'build_sentence', target: exercise.english });
  };

  const checkReadAloud = () => {
    setChecked(true);
    const normalized = text.trim().toLowerCase();
    const ok = exercise.acceptedVariants.map((v) => v.toLowerCase()).includes(normalized);
    setCorrect(ok);
    if (!ok) recordMistake(lang.id, { lessonId: exercise.id, type: 'read_aloud', target: exercise.target });
  };

  const checkDialogue = (id) => {
    setPicked(id);
    setChecked(true);
    const ok = id === exercise.answerId;
    setCorrect(ok);
    if (!ok) recordMistake(lang.id, { lessonId: exercise.id, type: 'dialogue_complete', target: exercise.context });
  };

  const showTranslit = translitVisible('always');

  if (exercise.type === 'listen_pick') {
    return (
      <div className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        <p className="lang-exercise-prompt">{exercise.prompt}</p>
        <button
          type="button"
          className="lang-audio-btn"
          onClick={() => speak(exercise.audioText, lang.speechLocale)}
          disabled={!speechSupported() || !availableVoice(lang.speechLocale)}
        >
          Play audio
        </button>
        {exercise.audioTranslit && showTranslit ? (
          <p className="lang-translit">{exercise.audioTranslit}</p>
        ) : null}
        <div className="lang-options">
          {exercise.options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`lang-option ${picked === opt.id ? 'is-picked' : ''}`}
              onClick={() => !checked && checkListen(opt.id)}
              disabled={checked}
            >
              <span className="lang-target" dir="auto">{opt.target}</span>
              {showTranslit && opt.translit ? <span className="lang-translit">{opt.translit}</span> : null}
              <span className="lang-english">{opt.english}</span>
            </button>
          ))}
        </div>
        {checked && (
          <p className={`lang-feedback ${correct ? 'ok' : 'no'}`}>
            {correct ? 'Yes — ' : 'Here is how it works — '}{exercise.explanation}
          </p>
        )}
      </div>
    );
  }

  if (exercise.type === 'build_sentence') {
    return (
      <div className="lang-exercise" dir="ltr" lang={lang.isoCode}>
        <p className="lang-exercise-prompt">{exercise.prompt}</p>
        <p className="lang-english">{exercise.english}</p>
        <div className="lang-built">
          {built.map((id, i) => {
            const tok = exercise.tokens.find((t) => t.id === id);
            return tok ? (
              <span key={`${id}-${i}`} className="lang-chip" dir="auto">{tok.target}</span>
            ) : null;
          })}
        </div>
        <div className="lang-token-pool">
          {exercise.tokens.map((tok) => (
            <button
              key={tok.id}
              type="button"
              className="lang-chip-btn"
              onClick={() => !checked && setBuilt((prev) => [...prev, tok.id])}
              disabled={checked}
            >
              <span dir="auto">{tok.target}</span>
              {showTranslit && tok.translit ? <span className="lang-translit">{tok.translit}</span> : null}
            </button>
          ))}
        </div>
        {!checked && (
          <div className="lang-row">
            <button type="button" onClick={() => setBuilt([])}>Clear</button>
            <button type="button" onClick={checkBuild} disabled={built.length === 0}>Check</button>
          </div>
        )}
        {checked && (
          <p className={`lang-feedback ${correct ? 'ok' : 'no'}`}>
            {correct ? 'Yes — ' : 'Here is how it works — '}{exercise.explanation}
          </p>
        )}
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
        <button
          type="button"
          className="lang-audio-btn"
          onClick={() => speak(exercise.target, lang.speechLocale)}
          disabled={!speechSupported() || !availableVoice(lang.speechLocale)}
        >
          Hear it
        </button>
        <div className="lang-row">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type what you heard"
            dir={lang.dir}
          />
          <button type="button" onClick={checkReadAloud} disabled={checked || !text.trim()}>Check</button>
        </div>
        {checked && (
          <p className={`lang-feedback ${correct ? 'ok' : 'no'}`}>
            {correct ? 'Yes — ' : 'Here is how it works — '}{exercise.explanation}
          </p>
        )}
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
            <button
              key={opt.id}
              type="button"
              className={`lang-option ${picked === opt.id ? 'is-picked' : ''}`}
              onClick={() => !checked && checkDialogue(opt.id)}
              disabled={checked}
            >
              <span className="lang-target" dir="auto">{opt.target}</span>
              {showTranslit && opt.translit ? <span className="lang-translit">{opt.translit}</span> : null}
              <span className="lang-english">{opt.english}</span>
            </button>
          ))}
        </div>
        {checked && (
          <p className={`lang-feedback ${correct ? 'ok' : 'no'}`}>
            {correct ? 'Yes — ' : 'Here is how it works — '}{exercise.explanation}
          </p>
        )}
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
        {exercise.verseTarget ? (
          <p className="lang-target" dir="auto">{exercise.verseTarget}</p>
        ) : null}
        {exercise.verseTranslit && showTranslit ? (
          <p className="lang-translit">{exercise.verseTranslit}</p>
        ) : null}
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

function StepLesson({ lang, langId, lessonId, lesson, showTranslit, onBack }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [built, setBuilt] = useState([]);
  const [text, setText] = useState('');
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);

  const steps = lesson.steps || [];
  const current = steps[stepIndex] || {};
  const progressPercent = steps.length ? Math.round(((stepIndex + 1) / steps.length) * 100) : 0;

  useEffect(() => {
    setPicked(null);
    setBuilt([]);
    setText('');
    setChecked(false);
    setCorrect(false);
  }, [stepIndex]);

  const goNext = () => {
    if (stepIndex < steps.length - 1) setStepIndex((i) => i + 1);
  };
  const goPrev = () => {
    if (stepIndex > 0) setStepIndex((i) => i - 1);
  };

  const checkPick = (id, answerId, explanation) => {
    setPicked(id);
    setChecked(true);
    const ok = id === answerId;
    setCorrect(ok);
    if (!ok) recordMistake(langId, { lessonId, type: current.type, target: current.target || current.prompt });
  };

  const renderStep = () => {
    switch (current.type) {
      case 'hook':
        return (
          <section className="ui-section lang-step-card">
            {current.title ? <h2>{current.title}</h2> : null}
            {current.persian ? <p className="lang-target" dir="auto">{current.persian}</p> : null}
            <p>{current.text}</p>
          </section>
        );
      case 'see':
        return (
          <section className="ui-section lang-step-card">
            {current.title ? <h2>{current.title}</h2> : null}
            <ul className="lang-item-list">
              {(current.items || []).map((item, i) => (
                <li key={i} className="lang-item">
                  <span className="lang-target" dir="auto">{item.target}</span>
                  {showTranslit && item.translit ? <span className="lang-translit"> {item.translit}</span> : null}
                  <p className="lang-english">{item.english}</p>
                </li>
              ))}
            </ul>
          </section>
        );
      case 'hear':
        return (
          <section className="ui-section lang-step-card">
            {current.title ? <h2>{current.title}</h2> : null}
            <p className="lang-target" dir="auto">{current.target}</p>
            {showTranslit && current.translit ? <p className="lang-translit">{current.translit}</p> : null}
            <p className="lang-english">{current.english}</p>
            <AudioButton text={current.target} locale={lang.speechLocale} audioPath={current.audioPath} audioUrl={current.audioUrl} />
          </section>
        );
      case 'say':
        return (
          <section className="ui-section lang-step-card">
            {current.title ? <h2>{current.title}</h2> : null}
            <p className="lang-target" dir="auto">{current.target}</p>
            {showTranslit && current.translit ? <p className="lang-translit">{current.translit}</p> : null}
            <p className="lang-english">{current.english}</p>
            <AudioButton text={current.target} locale={lang.speechLocale} audioPath={current.audioPath} audioUrl={current.audioUrl} />
            <div className="lang-row">
              <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type what you heard" />
              <button type="button" onClick={() => { setChecked(true); const n = text.trim().toLowerCase(); const ok = (current.acceptedVariants || [current.target]).map((v) => v.toLowerCase()).includes(n); setCorrect(ok); if (!ok) recordMistake(langId, { lessonId, type: 'say', target: current.target }); }} disabled={checked || !text.trim()}>Check</button>
            </div>
            {checked && (
              <p className={`lang-feedback ${correct ? 'ok' : 'no'}`}>{correct ? 'Yes — ' : 'Close. Here is how it works — '}{current.explanation || ''}</p>
            )}
          </section>
        );
      case 'build':
        return (
          <section className="ui-section lang-step-card">
            {current.title ? <h2>{current.title}</h2> : null}
            <p>{current.prompt}</p>
            <div className="lang-built">
              {built.map((id, i) => {
                const tile = (current.tiles || []).find((t) => t.id === id);
                return tile ? <span key={`${id}-${i}`} className="lang-chip" dir="auto">{tile.target}</span> : null;
              })}
            </div>
            <div className="lang-token-pool">
              {(current.tiles || []).map((tile) => (
                <button key={tile.id} type="button" className="lang-chip-btn" onClick={() => !checked && setBuilt((prev) => [...prev, tile.id])} disabled={checked}>
                  <span dir="auto">{tile.target}</span>
                  {showTranslit && tile.translit ? <span className="lang-translit">{tile.translit}</span> : null}
                </button>
              ))}
            </div>
            {!checked && (
              <div className="lang-row">
                <button type="button" onClick={() => setBuilt([])}>Clear</button>
                <button type="button" onClick={() => { setChecked(true); const ok = built.length === (current.answerIds || []).length && built.every((id, i) => id === current.answerIds[i]); setCorrect(ok); if (!ok) recordMistake(langId, { lessonId, type: 'build', target: current.prompt }); }} disabled={built.length === 0}>Check</button>
              </div>
            )}
            {checked && (
              <p className={`lang-feedback ${correct ? 'ok' : 'no'}`}>{correct ? 'Yes — ' : 'Close. Here is how it works — '}{current.explanation || ''}</p>
            )}
          </section>
        );
      case 'pick':
        return (
          <section className="ui-section lang-step-card">
            {current.title ? <h2>{current.title}</h2> : null}
            <p>{current.prompt}</p>
            <div className="lang-options">
              {(current.options || []).map((opt) => (
                <button key={opt.id} type="button" className={`lang-option ${picked === opt.id ? 'is-picked' : ''}`} onClick={() => !checked && checkPick(opt.id, current.answerId, current.explanation)} disabled={checked}>
                  <span className="lang-target" dir="auto">{opt.target}</span>
                  {showTranslit && opt.translit ? <span className="lang-translit">{opt.translit}</span> : null}
                  <span className="lang-english">{opt.english}</span>
                </button>
              ))}
            </div>
            {checked && (
              <p className={`lang-feedback ${correct ? 'ok' : 'no'}`}>{correct ? 'Yes — ' : 'Close. Here is how it works — '}{current.explanation || ''}</p>
            )}
          </section>
        );
      case 'match':
        return (
          <section className="ui-section lang-step-card">
            {current.title ? <h2>{current.title}</h2> : null}
            <p>{current.prompt}</p>
            <ul className="lang-match-list">
              {(current.pairs || []).map((pair, i) => (
                <li key={i} className="lang-match-row">
                  <span className="lang-target" dir="auto">{pair.target}</span>
                  {showTranslit && pair.translit ? <span className="lang-translit">{pair.translit}</span> : null}
                  <span className="lang-english">{pair.english}</span>
                </li>
              ))}
            </ul>
            {current.explanation ? <p className="lang-feedback ok">{current.explanation}</p> : null}
          </section>
        );
      case 'trace':
        return (
          <section className="ui-section lang-step-card">
            {current.title ? <h2>{current.title}</h2> : null}
            <p className="lang-target" dir="auto">{current.target}</p>
            {showTranslit && current.translit ? <p className="lang-translit">{current.translit}</p> : null}
            <p className="lang-english">{current.english}</p>
            <AudioButton text={current.target} locale={lang.speechLocale} audioPath={current.audioPath} audioUrl={current.audioUrl} />
            {current.explanation ? <p className="lang-feedback ok">{current.explanation}</p> : null}
          </section>
        );
      case 'mini_dialogue':
        return (
          <section className="ui-section lang-step-card">
            {current.title ? <h2>{current.title}</h2> : null}
            <p>{current.prompt}</p>
            <p className="lang-context">{current.context}</p>
            {(current.lines || []).map((line, i) => (
              <div key={i} className="lang-dialogue-line">
                <strong>{line.speaker}:</strong> <span dir="auto">{line.target}</span>
                {showTranslit && line.translit ? <span className="lang-translit"> ({line.translit})</span> : null}
                <span className="lang-english"> — {line.english}</span>
              </div>
            ))}
            <div className="lang-options">
              {(current.options || []).map((opt) => (
                <button key={opt.id} type="button" className={`lang-option ${picked === opt.id ? 'is-picked' : ''}`} onClick={() => !checked && checkPick(opt.id, current.answerId, current.explanation)} disabled={checked}>
                  <span className="lang-target" dir="auto">{opt.target}</span>
                  {showTranslit && opt.translit ? <span className="lang-translit">{opt.translit}</span> : null}
                  <span className="lang-english">{opt.english}</span>
                </button>
              ))}
            </div>
            {checked && (
              <p className={`lang-feedback ${correct ? 'ok' : 'no'}`}>{correct ? 'Yes — ' : 'Close. Here is how it works — '}{current.explanation || ''}</p>
            )}
          </section>
        );
      case 'keepsake':
        return (
          <section className="ui-section lang-step-card">
            {current.title ? <h2>{current.title}</h2> : null}
            <p>{current.text}</p>
            <ul className="lang-item-list">
              {(current.words || []).map((word, i) => (
                <li key={i} className="lang-item">
                  <span className="lang-target" dir="auto">{word.target}</span>
                  {showTranslit && word.translit ? <span className="lang-translit"> {word.translit}</span> : null}
                  <p className="lang-english">{word.english}</p>
                </li>
              ))}
            </ul>
            <p className="lang-quiet">These words are now in Your words.</p>
          </section>
        );
      default:
        return null;
    }
  };

  return (
    <div className="ui-page" dir="ltr" lang={lang.isoCode}>
      <PageHeader title={lesson.title} description={lesson.canDo} />
      <div className="lang-progress-thin" role="progressbar" aria-valuenow={progressPercent} aria-valuemin="0" aria-valuemax="100">
        <span style={{ width: `${progressPercent}%` }} />
      </div>
      <p className="lang-step-count">Step {stepIndex + 1} of {steps.length}</p>
      {renderStep()}
      <div className="lang-row" style={{ marginTop: '1rem' }}>
        <button type="button" onClick={goPrev} disabled={stepIndex === 0}>Back</button>
        {stepIndex < steps.length - 1 ? (
          <button type="button" className="lang-primary-btn" onClick={goNext}>Next</button>
        ) : (
          <button type="button" className="lang-primary-btn" onClick={() => { markLessonComplete(langId, lessonId); (lesson.items || []).forEach((item) => saveWord(langId, { word: item.target, translit: item.translit, meaning: item.english })); (lesson.steps || []).forEach((step) => (step.words || []).forEach((word) => saveWord(langId, { word: word.target, translit: word.translit, meaning: word.english }))); }}>
            {isLessonComplete(langId, lessonId) ? 'Completed' : 'Mark lesson complete'}
          </button>
        )}
        <Link to={`/languages/${langId}`} className="lang-back">Back to path</Link>
      </div>
    </div>
  );
}

export default function LanguageLesson() {
  const { langId, lessonId } = useParams();
  const lang = findLanguage(langId);
  const [lesson, setLesson] = useState(null);
  const [mode, setMode] = useState('always');
  const [step, setStep] = useState('learn');

  useEffect(() => {
    if (!lang || lang.status !== 'available') return;
    import(`../languages/packs/${langId}.json`)
      .then((m) => {
        const p = m.default || m;
        for (const unit of p.units || []) {
          const found = (unit.lessons || []).find((l) => l.id === lessonId);
          if (found) setLesson(found);
        }
      })
      .catch(() => {});
    const progress = loadLanguageProgress(langId);
    setMode(progress.translitMode || 'always');
  }, [langId, lessonId, lang]);

  const handleComplete = () => {
    markLessonComplete(langId, lessonId);
    const items = lesson.items || [];
    items.forEach((item) => {
      saveWord(langId, { word: item.target, translit: item.translit, meaning: item.english });
    });
    if (lesson.steps) {
      lesson.steps.forEach((step) => {
        (step.words || []).forEach((word) => {
          saveWord(langId, { word: word.target, translit: word.translit, meaning: word.english });
        });
      });
    }
  };

  if (!lang || !lesson) {
    return <div className="ui-page"><p>Loading lesson…</p></div>;
  }

  const showTranslit = mode !== 'hidden';

  if (lesson && Array.isArray(lesson.steps) && lesson.steps.length) {
    return <StepLesson lang={lang} langId={langId} lessonId={lessonId} lesson={lesson} showTranslit={showTranslit} />;
  }

  return (
    <div className="ui-page" dir="ltr" lang={lang.isoCode}>
      <PageHeader title={lesson.title} description={lesson.canDo} />
      <nav className="lang-steps" aria-label="Lesson steps">
        <span className="lang-step is-active">1. Learn words</span>
        <span className="lang-step">2. Practice</span>
        <span className="lang-step">3. Complete</span>
      </nav>
      <section className="ui-section lang-lesson-meta">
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
      </section>

      <nav className="lang-steps" aria-label="Lesson steps">
        <button type="button" className={`lang-step ${step === 'learn' ? 'is-active' : ''}`} onClick={() => setStep('learn')}>1. Learn</button>
        <button type="button" className={`lang-step ${step === 'practice' ? 'is-active' : ''}`} onClick={() => setStep('practice')}>2. Practice</button>
        <button type="button" className={`lang-step ${step === 'finish' ? 'is-active' : ''}`} onClick={() => setStep('finish')}>3. Finish</button>
      </nav>

      {step === 'learn' && lesson.curiosity ? (
        <section className="ui-section lang-curiosity">
          <h2>{lesson.curiosity.title}</h2>
          <p>{lesson.curiosity.story}</p>
        </section>
      ) : null}

      {step === 'learn' && lesson.reviewed ? <p className="lang-reviewed">Reviewed by a native speaker.</p> : null}
      {step === 'learn' && lesson.registerNote ? <p className="lang-note">{lesson.registerNote}</p> : null}
      {step === 'learn' && lesson.culturalNote ? <p className="lang-note">{lesson.culturalNote}</p> : null}

      {step === 'learn' && (
      <p className="lang-note">Tip: listen, repeat out loud, then check the transliteration if needed.</p>
      )}
      {step === 'learn' && (
      <section className="ui-section" aria-label="Vocabulary">
        <h2>1. Learn these words</h2>
        <ul className="lang-item-list">
          {lesson.items.map((item) => (
            <li key={item.id} className="lang-item">
              <div className="lang-item-head">
                <span className="lang-target" dir="auto">{item.target}</span>
                <button
                  type="button"
                  className="lang-audio-btn small"
                  onClick={() => speak(item.target, lang.speechLocale)}
                  disabled={!speechSupported() || !availableVoice(lang.speechLocale)}
                  aria-label="Hear pronunciation"
                >
                  🔊
                </button>
              </div>
              {showTranslit && item.translit ? <p className="lang-translit">{item.translit}</p> : null}
              <p className="lang-english">{item.english}</p>
              {item.register && item.register !== 'both' ? (
                <p className="lang-register">{item.register === 'spoken' ? 'Spoken' : 'Formal'}</p>
              ) : null}
              {item.spoken ? (
                <p className="lang-variant">
                  Spoken: <span dir="auto">{item.spoken.target}</span>
                  {showTranslit && item.spoken.translit ? ` (${item.spoken.translit})` : ''}
                </p>
              ) : null}
              {item.formal ? (
                <p className="lang-variant">
                  Formal: <span dir="auto">{item.formal.target}</span>
                  {showTranslit && item.formal.translit ? ` (${item.formal.translit})` : ''}
                </p>
              ) : null}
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
        <h2>2. Practice</h2>
        {lesson.exercises.map((ex) => (
          <ExerciseCard key={ex.id} exercise={ex} lang={lang} />
        ))}
      </section>
      )}

      {step === 'finish' && (
      <section className="ui-section">
        <button type="button" className="lang-complete-btn" onClick={handleComplete}>
          {isLessonComplete(langId, lessonId) ? 'Completed' : 'Mark lesson complete'}
        </button>
        <Link to={`/languages/${langId}`} className="lang-back">Back to path</Link>
      </section>
      )}
    </div>
  );
}