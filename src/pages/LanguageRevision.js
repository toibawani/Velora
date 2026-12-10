import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { findLanguage } from '../languages/registry';
import { loadLanguageProgress, wordsDueForReview, updateWordReview, loadMistakes } from '../languages/progress';
import { speechSupported, availableVoice, speak } from '../languages/audio';
import '../styles/Languages.css';

export default function LanguageRevision() {
  const { langId } = useParams();
  const lang = findLanguage(langId);
  const [pack, setPack] = useState(null);
  const [due, setDue] = useState([]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!lang || lang.status !== 'available') return;
    import(`../languages/packs/${langId}.json`).then((m) => setPack(m.default || m)).catch(() => {});
    setDue(wordsDueForReview(langId));
  }, [langId, lang]);

  if (!lang) return <div className="ui-page"><p>Unknown language.</p></div>;

  const current = due[index];
  const mistakes = loadMistakes(langId);

  const answer = (remembered) => {
    if (!current) return;
    updateWordReview(langId, current.word, remembered);
    setRevealed(false);
    setIndex((i) => i + 1);
  };

  return (
    <div className="ui-page" dir="ltr" lang={lang.isoCode}>
      <PageHeader title="Revision" description="Practise the words that need you most." />
      <p className="lang-back"><Link to={`/languages/${langId}`}>Back to path</Link></p>
      <section className="ui-section">
        <p>{due.length} word(s) due for review. {mistakes.length} recorded mistake(s).</p>
      </section>
      {current ? (
        <section className="ui-section lang-step-card">
          <p className="lang-target" dir="auto">{current.word}</p>
          {current.translit ? <p className="lang-translit">{current.translit}</p> : null}
          {speechSupported() && availableVoice(lang.speechLocale) ? (
            <button type="button" className="lang-audio-btn" onClick={() => speak(current.word, lang.speechLocale)}>
              Hear
            </button>
          ) : null}
          {revealed ? <p className="lang-english">{current.meaning}</p> : (
            <button type="button" className="lang-primary-btn" onClick={() => setRevealed(true)}>Reveal</button>
          )}
          {revealed ? (
            <div className="lang-row" style={{ marginTop: '1rem' }}>
              <button type="button" onClick={() => answer(false)}>Again</button>
              <button type="button" className="lang-primary-btn" onClick={() => answer(true)}>I knew it</button>
            </div>
          ) : null}
        </section>
      ) : (
        <section className="ui-section">
          <p className="lang-quiet">Nothing is due right now. Come back later.</p>
        </section>
      )}
    </div>
  );
}