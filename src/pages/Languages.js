import React from 'react';
import PageHeader from '../components/PageHeader';
import ListRow from '../components/ListRow';
import { LANGUAGES } from '../languages/registry';
import '../styles/Languages.css';

export default function LanguagesPage() {
  return (
    <div className="ui-page">
      <PageHeader
        title="Languages"
        description="A quiet way to learn a language. From first sounds to poetry, and a conversation partner at the end."
      />
      <section aria-label="Languages" className="ui-section">
        <ul className="ui-list">
          {LANGUAGES.map((lang) => (
            <li key={lang.id}>
              <ListRow
                to={lang.status === 'available' ? `/languages/${lang.id}` : undefined}
                title={`${lang.name} — ${lang.nativeName}`}
                note={lang.description}
                meta={lang.status === 'available' ? 'Open' : 'Coming soon'}
              />
              {lang.status === 'coming_soon' && (
                <p className="lang-coming-note">{lang.description}</p>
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