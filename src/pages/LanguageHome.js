import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { findLanguage } from '../languages/registry';
import { loadLanguageProgress } from '../languages/progress';
import AudioButton from '../components/AudioButton';
import '../styles/Languages.css';

export default function LanguageHome() {
  const { langId } = useParams();
  const lang = findLanguage(langId);
  const [pack, setPack] = useState(null);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [draftOpen, setDraftOpen] = useState(false);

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
        <PageHeader title={lang.name} description={lang.description} />
        <p className="lang-coming-note">{lang.comingSoonNote || 'Coming soon.'}</p>
        <Link to="/languages">Back to languages</Link>
      </div>
    );
  }

  const progress = loadLanguageProgress(langId);
  const allLessons = (pack?.units || []).flatMap((unit) => unit.lessons || []);
  const completed = new Set(progress.completedLessons);
  const nextLesson = allLessons.find((lesson) => !completed.has(lesson.id)) || allLessons[0];
  const currentUnit =
    (pack?.units || []).find((unit) =>
      (unit.lessons || []).some((lesson) => lesson.id === nextLesson?.id)
    ) || (pack?.units || [])[0];

  const learnedWords = progress.savedWords || [];
  const ghostSlots = Array.from({ length: Math.max(8, learnedWords.length + 4) });

  const startLabel = completed.size === 0 ? 'Start with your first word' : `Continue: ${nextLesson?.title}`;

  return (
    <div className="ui-page lang-home" dir="ltr" lang={lang.isoCode}>
      <section className="lang-hero-word" aria-label="First word">
        <button
          type="button"
          className="lang-hero-tap"
          onClick={() => setHeroRevealed((v) => !v)}
          aria-expanded={heroRevealed}
        >
          <span className="lang-hero-script">سلام</span>
          <span className="lang-hero-translit">salām</span>
          {heroRevealed ? <span className="lang-hero-meaning">hello</span> : <span className="lang-hero-hint">tap to reveal</span>}
        </button>
        <p className="lang-hero-promise">One friendly word at a time. By the end you can read دوست.</p>
        <div className="lang-hero-actions">
          <Link to={`/languages/${langId}/lesson/${nextLesson?.id}`} className="lang-primary-btn">
            {startLabel}
          </Link>
          <AudioButton text="سلام" locale={lang.speechLocale} label="Hear سلام" />
        </div>
      </section>

      <section className="lang-path" aria-label="Your path">
        <h2 className="lang-section-title">Your path</h2>
        {currentUnit ? (
          <div className="lang-unit-current">
            <div className="lang-unit-head">
              <span className="lang-unit-native">{currentUnit.nativeTitle || currentUnit.title}</span>
              <span className="lang-unit-english">{currentUnit.title}</span>
            </div>
            <p className="lang-unit-teaser">{currentUnit.summary}</p>
            <ol className="lang-stops">
              {(currentUnit.lessons || []).map((lesson, index) => {
                const done = completed.has(lesson.id);
                const suggested = lesson.id === nextLesson?.id;
                const nodeLabel = lesson.nodeLabel || lesson.items?.[0]?.target || lesson.title.slice(0, 2);
                return (
                  <li key={lesson.id} className={`lang-stop ${done ? 'is-done' : ''} ${suggested ? 'is-suggested' : ''}`}>
                    <Link to={`/languages/${langId}/lesson/${lesson.id}`} className="lang-stop-link">
                      <span className="lang-stop-node" dir="auto">{nodeLabel}</span>
                      <span className="lang-stop-title">{lesson.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        ) : null}
        <details className="lang-chapters">
          <summary>Other chapters</summary>
          {(pack?.units || [])
            .filter((unit) => unit.id !== currentUnit?.id)
            .map((unit) => (
              <div key={unit.id} className="lang-chapter">
                <span className="lang-chapter-native" dir="auto">{unit.nativeTitle || unit.title}</span>
                <div>
                  <strong>{unit.title}</strong>
                  <p>{unit.summary}</p>
                </div>
              </div>
            ))}
        </details>
      </section>

      <section className="lang-shelf" aria-label="Your words">
        <h2 className="lang-section-title">Your words</h2>
        <div className="lang-shelf-grid">
          {learnedWords.map((word, index) => (
            <div key={`${word.word}-${index}`} className="lang-tile">
              <span dir="auto">{word.word}</span>
            </div>
          ))}
          {ghostSlots.map((_, index) => (
            <div key={`ghost-${index}`} className="lang-tile lang-tile-ghost" aria-hidden="true" />
          ))}
        </div>
        {learnedWords.length === 0 ? <p className="lang-quiet">Words you learn will collect here.</p> : null}
      </section>

      <section className="lang-partner-card" aria-label="Practice partner">
        <h2>Practice with a patient partner</h2>
        <p>No one is watching.</p>
        <Link to={`/languages/${langId}/partner`} className="lang-primary-btn lang-secondary-btn">
          Try a guided first chat
        </Link>
      </section>

      <div className="lang-chip-row">
        <button type="button" className="lang-chip-btn" onClick={() => setDraftOpen(true)}>
          Draft content
        </button>
        <Link to={`/languages/${langId}/words`} className="lang-chip-btn">
          Word bank
        </Link>
        <Link to={`/languages/${langId}/revision`} className="lang-chip-btn">
          Revision
        </Link>
        <Link to={`/languages/${langId}/dictionary`} className="lang-chip-btn">
          Dictionary
        </Link>
      </div>

      {draftOpen ? (
        <div className="lang-sheet" role="dialog" aria-modal="true" aria-label="Draft notice">
          <div className="lang-sheet-card">
            <p>{pack?.reviewNote || lang.reviewNote}</p>
            <button type="button" className="lang-primary-btn" onClick={() => setDraftOpen(false)}>
              Close
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}