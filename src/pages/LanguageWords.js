import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findLanguage } from '../languages/registry';
import { speechSupported, availableVoice, speak } from '../languages/audio';
import '../styles/Languages.css';

export default function LanguageWords() {
  const { langId } = useParams();
  const lang = findLanguage(langId);
  const [pack, setPack] = useState(null);
  const [query, setQuery] = useState('');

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
          <p className="lang-hero-native">{lang.nativeName}</p>
        </header>
        <p className="lang-coming-note">{lang.comingSoonNote || 'Coming soon.'}</p>
        <p className="lang-back"><Link to="/languages">Back to languages</Link></p>
      </div>
    );
  }

  const categories = pack?.wordBank || [];
  const q = query.trim().toLowerCase();
  const filteredCategories = categories
    .map((c) => ({
      ...c,
      items: q
        ? (c.items || []).filter((it) =>
            [it.target, it.translit, it.english].some((v) => String(v || '').toLowerCase().includes(q))
          )
        : c.items || [],
    }))
    .filter((c) => (c.items || []).length > 0);

  return (
    <div className="ui-page" dir="ltr" lang={lang.isoCode}>
      <header className="lang-hero">
        <p className="lang-hero-eyebrow">Word bank</p>
        <h1 className="lang-hero-title">Common {lang.name} words</h1>
        <p className="lang-hero-sentence">
          A separate collection. Browse, hear, and save everyday words. These are not lessons.
        </p>
      </header>

      <p className="lang-back"><Link to={`/languages/${langId}`}>Back to learning path</Link></p>

      {!speechSupported() || !availableVoice(lang.speechLocale) ? (
        <p className="lang-audio-note">No {lang.name} voice on this device. Transliteration is shown instead.</p>
      ) : null}

      <div className="lang-dict-search">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Persian, transliteration or English"
          aria-label="Search words"
        />
      </div>

      {filteredCategories.length === 0 ? (
        <p className="lang-coming-note">{categories.length === 0 ? 'No word bank yet.' : 'No matches.'}</p>
      ) : (
        filteredCategories.map((category) => (
          <section key={category.id} className="lang-word-category" aria-label={category.title}>
            <h2>{category.title}</h2>
            {category.description ? <p className="lang-unit-sub">{category.description}</p> : null}
            <div className="lang-shelf">
              {(category.items || []).map((item) => (
                <div key={item.id} className="lang-word-card">
                  <span className="lang-word-card-target">{item.target}</span>
                  {item.translit ? <span className="lang-word-card-translit">{item.translit}</span> : null}
                  <span className="lang-word-card-meaning">{item.english}</span>
                  <div className="lang-word-card-foot">
                    {item.register && item.register !== 'both' ? (
                      <span className="lang-word-card-status">
                        {item.register === 'spoken' ? 'Spoken' : 'Formal'}
                      </span>
                    ) : (
                      <span className="lang-word-card-status">Word</span>
                    )}
                    {speechSupported() && availableVoice(lang.speechLocale) ? (
                      <button
                        type="button"
                        className="lang-audio-btn small"
                        onClick={() => speak(item.target, lang.speechLocale)}
                        aria-label="Hear pronunciation"
                      >
                        Hear
                      </button>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}