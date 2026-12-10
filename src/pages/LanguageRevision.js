import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findLanguage } from '../languages/registry';
import { wordsDueForReview, updateWordReview, loadMistakes } from '../languages/progress';
import { speechSupported, availableVoice, speak } from '../languages/audio';
import '../styles/Languages.css';

export default function LanguageRevision() {
  const { langId } = useParams();
  const lang = findLanguage(langId);
  const [due, setDue] = useState([]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!lang || lang.status !== 'available') return;
    setDue(wordsDueForReview(langId));
  }, [langId, lang]);

  if (!lang) return <div className="ui-page"><p>Unknown language.</p></div>;

  const current = due[index];
  const mistakes = loadMistakes(langId);
  const remaining = Math.max(0, due.length - index);

  const answer = (remembered) => {
    if (!current) return;
    updateWordReview(langId, current.word, remembered);
    setRevealed(false);
    setIndex((i) => i + 1);
  };

  return (
    <div className="ui-page" dir="ltr" lang={lang.isoCode}>
      <header className="lang-hero">
        <p className="lang-hero-eyebrow">Revision</p>
        <h1 className="lang-hero-title">Practise the words that need you most.</h1>
        <p className="lang-hero-sentence">
          {due.length} word{due.length === 1 ? '' : 's'} due for review. {mistakes.length} recorded mistake
          {mistakes.length === 1 ? '' : 's'}.
        </p>
      </header>

      <p className="lang-back"><Link to={`/languages/${langId}`}>Back to path</Link></p>

      {current ? (
        <section className="lang-step-card" aria-label="Review card">
          <p className="lang-progress-text">
            {index + 1} of {due.length} · {remaining} remaining
          </p>
          <p className="lang-target" dir="auto">{current.word}</p>
          {current.translit ? <p className="lang-translit">{current.translit}</p> : null}
          {speechSupported() && availableVoice(lang.speechLocale) ? (
            <button type="button" className="lang-audio-btn" onClick={() => speak(current.word, lang.speechLocale)}>
              Hear
            </button>
          ) : null}
          {revealed ? <p className="lang-english">{current.meaning}</p> : (
            <button type="button" className="lang-primary-btn" onClick={() => setRevealed(true)}>
              Reveal meaning
            </button>
          )}
          {revealed ? (
            <div className="lang-row" style={{ marginTop: 'var(--space-2)', justifyContent: 'center' }}>
              <button type="button" onClick={() => answer(false)}>Again</button>
              <button type="button" className="lang-primary-btn" onClick={() => answer(true)}>I knew it</button>
            </div>
          ) : null}
        </section>
      ) : (
        <section className="ui-section">
          <p className="lang-quiet">Nothing is due right now. Come back later.</p>
          <p className="lang-back" style={{ marginTop: 'var(--space-4)' }}>
            <Link to={`/languages/${langId}/words`}>Browse the word bank</Link>
          </p>
        </section>
      )}
    </div>
  );
}