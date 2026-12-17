import React from 'react';
import { Link } from 'react-router-dom';
import { LANGUAGES } from '../languages/registry';
import '../styles/Languages.css';

export default function LanguagesPage() {
  return (
    <div className="ui-page">
      <header className="lang-hero">
        <p className="lang-hero-eyebrow">Velora Languages</p>
        <h1 className="lang-hero-title">Learn a language, from first sounds to poetry.</h1>
        <p className="lang-hero-sentence">
          A quiet way to learn. No scores, no streaks, no pressure. One lesson at a time, with a
          conversation partner when you are ready.
        </p>
      </header>

      <section aria-label="Languages" className="ui-section">
        <ul className="lang-list">
          {LANGUAGES.map((lang) => (
            <li key={lang.id}>
              {lang.status === 'available' ? (
                <Link className="lang-list-row" to={`/languages/${lang.id}`}>
                  <div>
                    <span className="lang-list-name">{lang.name}</span>
                    <span className="lang-list-native">{lang.nativeName}</span>
                    <p className="lang-list-note">{lang.description}</p>
                  </div>
                  <span className="lang-list-state">Open</span>
                </Link>
              ) : (
                <div className="lang-list-row" style={{ cursor: 'default' }}>
                  <div>
                    <span className="lang-list-name">{lang.name}</span>
                    <span className="lang-list-native">{lang.nativeName}</span>
                    <p className="lang-list-note">{lang.description}</p>
                    {lang.comingSoonNote ? (
                      <p className="lang-coming-note">{lang.comingSoonNote}</p>
                    ) : null}
                  </div>
                  <span className="lang-list-state">Coming soon</span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>

      <p className="lang-review-note">
        All language content is written by the VELORA team and has not been reviewed by a native
        speaker yet. Treat it as a draft.
      </p>
    </div>
  );
}