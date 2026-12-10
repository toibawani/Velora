import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { findLanguage } from '../languages/registry';
import { speechSupported, availableVoice, speak } from '../languages/audio';
import '../styles/Languages.css';

export default function LanguageWords() {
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
      <div className="ui-page" dir={lang.dir} lang={lang.isoCode}>
        <PageHeader title={lang.name} description={lang.description} />
        <p className="lang-coming-note">{lang.comingSoonNote || 'Coming soon.'}</p>
        <Link to="/languages">Back to languages</Link>
      </div>
    );
  }

  const categories = pack?.wordBank || [];

  return (
    <div className="ui-page" dir={lang.dir} lang={lang.isoCode}>
      <PageHeader
        title={`Common ${lang.name} words`}
        description="A separate word bank. Browse, hear, and save everyday words. These are not lessons."
      />
      <p className="lang-back">
        <Link to={`/languages/${langId}`}>Back to learning path</Link>
      </p>
      {!speechSupported() || !availableVoice(lang.speechLocale) ? (
        <p className="lang-audio-note">
          No {lang.name} voice on this device. Transliteration is shown instead.
        </p>
      ) : null}
      {categories.map((category) => (
        <section key={category.id} className="ui-section lang-word-category" aria-label={category.title}>
          <h2 className="lang-unit-title">{category.title}</h2>
          {category.description ? <p className="lang-unit-sub">{category.description}</p> : null}
          <ul className="lang-item-list">
            {category.items.map((item) => (
              <li key={item.id} className="lang-item lang-word-card">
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
                {item.translit ? <p className="lang-translit">{item.translit}</p> : null}
                <p className="lang-english">{item.english}</p>
                {item.register && item.register !== 'both' ? (
                  <p className="lang-register">{item.register === 'spoken' ? 'Spoken' : 'Formal'}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ))}
      {categories.length === 0 ? <p className="lang-coming-note">No word bank yet.</p> : null}
    </div>
  );
}