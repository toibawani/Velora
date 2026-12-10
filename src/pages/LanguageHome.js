import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findLanguage } from '../languages/registry';
import { isLessonComplete, inferLevel, loadLanguageProgress, wordsDueForReview } from '../languages/progress';
import { speechSupported, availableVoice, speak } from '../languages/audio';
import '../styles/Languages.css';

const LEVEL_DESC = {
  A0: 'Recognition and formulaic phrases.',
  A1: 'Simple isolated phrases and sentences.',
  A2: 'Short connected sentences on familiar topics.',
  B1: 'Main points of clear standard speech.',
  B2: 'Complex text and interaction.',
  C1: 'Flexible, effective use.',
  C2: 'Mastery.',
};

export default function LanguageHome() {
  const { langId } = useParams();
  const lang = findLanguage(langId);
  const [pack, setPack] = useState(null);

  useEffect(() => {
    if (!lang || lang.status !== 'available') return;
    import(`../languages/packs/${langId}.json`)
      .then((m) => setPack(m.default || m))
      .catch(() => setPack(null));
  }, [langId, lang]);

  if (!lang) return <div className="ui-page"><p>Unknown language.</p></div>;

  if (lang.status !== 'available') {
    return (
      <div className="ui-page" dir="ltr" lang={lang.isoCode}>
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

  const level = inferLevel(langId, pack || { units: [] });
  const progress = loadLanguageProgress(langId);
  const allLessons = (pack?.units || []).flatMap((unit) => unit.lessons || []);
  const completedCount = allLessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length;
  const nextLesson = allLessons.find((lesson) => !progress.completedLessons.includes(lesson.id));
  const progressPercent = allLessons.length ? Math.round((completedCount / allLessons.length) * 100) : 0;

  // Featured word: first word-bank item, else first lesson item.
  let featured = null;
  if (pack?.wordBank?.[0]?.items?.[0]) featured = pack.wordBank[0].items[0];
  else if (allLessons[0]?.items?.[0]) featured = allLessons[0].items[0];

  const savedWords = progress.savedWords || [];
  const dueWords = wordsDueForReview(langId);

  return (
    <div className="ui-page" dir="ltr" lang={lang.isoCode}>
      <header className="lang-hero">
        <p className="lang-hero-eyebrow">{lang.subtitle}</p>
        <h1 className="lang-hero-title">{lang.name}</h1>
        <p className="lang-hero-native" dir="rtl">{lang.nativeName}</p>
        <p className="lang-hero-sentence">{lang.description}</p>

        {featured ? (
          <div className="lang-hero-word">
            <span className="lang-hero-word-target" dir="rtl">{featured.target}</span>
            <div className="lang-hero-word-meta">
              <span className="lang-hero-word-translit">{featured.translit}</span>
              <span className="lang-hero-word-meaning">{featured.english}</span>
            </div>
            {speechSupported() && availableVoice(lang.speechLocale) ? (
              <button
                type="button"
                className="lang-audio-btn"
                onClick={() => speak(featured.target, lang.speechLocale)}
                aria-label="Hear featured word"
              >
                Hear
              </button>
            ) : null}
          </div>
        ) : null}

        <div className="lang-level-row">
          <span className="lang-level">Level {level}</span>
          <span className="lang-progress-text">{LEVEL_DESC[level] || ''}</span>
          <span className="lang-progress-text">
            {completedCount} of {allLessons.length} lessons
          </span>
        </div>
        <div className="lang-progress-bar" role="progressbar" aria-label="Course progress" aria-valuenow={progressPercent} aria-valuemin="0" aria-valuemax="100">
          <span className="lang-progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
        <div className="lang-hero-stats">
          <span><strong>{completedCount}</strong> lessons done</span>
          <span><strong>{savedWords.length}</strong> words saved</span>
          <span><strong>{level}</strong> level</span>
        </div>
      </header>

      {!speechSupported() || !availableVoice(lang.speechLocale) ? (
        <p className="lang-audio-note">
          No {lang.name} voice on this device. Transliteration is shown instead.
        </p>
      ) : null}

      <p className="lang-review-note">
        Content not reviewed by a native speaker. All lessons are drafts.
      </p>

      {nextLesson ? (
        <section className="lang-next" aria-label="Continue learning">
          <span className="lang-next-label">Continue</span>
          <h2 className="lang-next-title">{nextLesson.title}</h2>
          <p className="lang-next-can">{nextLesson.canDo}</p>
          <p className="lang-next-meta">
            {nextLesson.cefr} · {nextLesson.minutes} min
            {isLessonComplete(langId, nextLesson.id) ? ' · Done' : ''}
          </p>
          <div className="lang-next-actions">
            <Link to={`/languages/${langId}/lesson/${nextLesson.id}`} className="lang-primary-btn">
              Continue lesson
            </Link>
          </div>
        </section>
      ) : null}

      {dueWords.length > 0 ? (
        <section className="lang-next" aria-label="Review due words" style={{ marginTop: 'var(--space-4)' }}>
          <span className="lang-next-label">Review</span>
          <h2 className="lang-next-title">{dueWords.length} word{dueWords.length === 1 ? '' : 's'} due for review</h2>
          <p className="lang-next-can">Spaced repetition keeps words in long-term memory.</p>
          <div className="lang-next-actions">
            <Link to={`/languages/${langId}/revision`} className="lang-primary-btn">
              Review now
            </Link>
          </div>
        </section>
      ) : null}

      <div className="lang-quick-links">
        <Link to={`/languages/${langId}/words`} className="lang-chip-btn">
          Common words
        </Link>
        <Link to={`/languages/${langId}/revision`} className="lang-chip-btn">
          Revision{dueWords.length ? ` (${dueWords.length} due)` : ''}
        </Link>
        <Link to={`/languages/${langId}/dictionary`} className="lang-chip-btn">
          Dictionary
        </Link>
        <Link to={`/languages/${langId}/partner`} className="lang-partner-link">
          Talk to your {lang.name} partner
        </Link>
      </div>

      {(pack?.units || []).map((unit, unitIndex) => (
        <section key={unit.id} className="lang-path" aria-label={unit.title}>
          <div className="lang-path-head">
            <div>
              <h2 className="lang-path-title">
                {unitIndex + 1}. {unit.title}
              </h2>
              <p className="lang-path-sub">{unit.subtitle}</p>
              {unit.dialectNote ? <p className="lang-dialect">{unit.dialectNote}</p> : null}
            </div>
            <span className="lang-path-meta">
              {unit.lessons.filter((l) => isLessonComplete(langId, l.id)).length}/
              {unit.lessons.length} done
            </span>
          </div>
          <ul className="lang-lesson-list">
            {unit.lessons.map((lesson, i) => (
              <li key={lesson.id}>
                <Link
                  className={`lang-lesson-row ${isLessonComplete(langId, lesson.id) ? 'is-done' : ''}`}
                  to={`/languages/${langId}/lesson/${lesson.id}`}
                >
                  <span className="lang-lesson-num">{i + 1}</span>
                  <div className="lang-lesson-body">
                    <span className="lang-lesson-name">{lesson.title}</span>
                    <span className="lang-lesson-can">{lesson.canDo}</span>
                  </div>
                  <span className="lang-lesson-state">
                    {isLessonComplete(langId, lesson.id) ? 'Done' : `${lesson.minutes} min`}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {savedWords.length > 0 ? (
        <section className="ui-section" aria-label="Saved vocabulary">
          <h2 className="lang-section-title">Your words</h2>
          <div className="lang-shelf">
            {savedWords.slice(0, 8).map((w) => (
              <div key={w.word} className="lang-word-card">
                <span className="lang-word-card-target">{w.word}</span>
                {w.translit ? <span className="lang-word-card-translit">{w.translit}</span> : null}
                <span className="lang-word-card-meaning">{w.meaning}</span>
                <div className="lang-word-card-foot">
                  <span className="lang-word-card-status">{w.status || 'new'}</span>
                  {speechSupported() && availableVoice(lang.speechLocale) ? (
                    <button
                      type="button"
                      className="lang-audio-btn small"
                      onClick={() => speak(w.word, lang.speechLocale)}
                      aria-label="Hear word"
                    >
                      Hear
                    </button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}