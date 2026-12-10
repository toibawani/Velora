import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { findLanguage } from '../languages/registry';
import { loadLanguageProgress, saveLanguageProgress, markLessonComplete, isLessonComplete } from '../languages/progress';
import { speak, speechSupported, availableVoice } from '../languages/audio';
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
    setCorrect(id === exercise.answerId);
  };

  const checkBuild = () => {
    setChecked(true);
    const ok =
      built.length === exercise.answerIds.length &&
      built.every((id, i) => id === exercise.answerIds[i]);
    setCorrect(ok);
  };

  const checkReadAloud = () => {
    setChecked(true);
    const normalized = text.trim().toLowerCase();
    setCorrect(exercise.acceptedVariants.map((v) => v.toLowerCase()).includes(normalized));
  };

  const checkDialogue = (id) => {
    setPicked(id);
    setChecked(true);
    setCorrect(id === exercise.answerId);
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
  };

  if (!lang || !lesson) {
    return <div className="ui-page"><p>Loading lesson…</p></div>;
  }

  const showTranslit = mode !== 'hidden';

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