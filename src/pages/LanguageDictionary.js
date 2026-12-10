import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { findLanguage } from '../languages/registry';
import { speechSupported, availableVoice, speak } from '../languages/audio';
import '../styles/Languages.css';

function collect(pack) {
  const out = [];
  for (const unit of pack?.units || []) {
    for (const lesson of unit.lessons || []) {
      for (const item of lesson.items || []) out.push(item);
    }
  }
  for (const category of pack?.wordBank || []) {
    for (const item of category.items || []) out.push(item);
  }
  return out;
}

export default function LanguageDictionary() {
  const { langId } = useParams();
  const lang = findLanguage(langId);
  const [pack, setPack] = useState(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!lang || lang.status !== 'available') return;
    import(`../languages/packs/${langId}.json`).then((m) => setPack(m.default || m)).catch(() => {});
  }, [langId, lang]);

  if (!lang) return <div className="ui-page"><p>Unknown language.</p></div>;

  const q = query.trim().toLowerCase();
  const items = collect(pack);
  const results = q
    ? items.filter((item) =>
        [item.target, item.translit, item.english].some((v) => String(v || '').toLowerCase().includes(q))
      )
    : items.slice(0, 30);

  return (
    <div className="ui-page" dir="ltr" lang={lang.isoCode}>
      <PageHeader title="Dictionary" description="Search words in this language." />
      <p className="lang-back"><Link to={`/languages/${langId}`}>Back to path</Link></p>
      <section className="ui-section">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Persian, transliteration or English"
        />
      </section>
      <ul className="lang-item-list">
        {results.map((item, i) => (
          <li key={`${item.id}-${i}`} className="lang-item">
            <div className="lang-item-head">
              <span className="lang-target" dir="auto">{item.target}</span>
              {speechSupported() && availableVoice(lang.speechLocale) ? (
                <button type="button" className="lang-audio-btn small" onClick={() => speak(item.target, lang.speechLocale)}>
                  Hear
                </button>
              ) : null}
            </div>
            {item.translit ? <p className="lang-translit">{item.translit}</p> : null}
            <p className="lang-english">{item.english}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}