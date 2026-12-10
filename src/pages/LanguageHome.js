import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ListRow from '../components/ListRow';
import { findLanguage } from '../languages/registry';
import { isLessonComplete, inferLevel } from '../languages/progress';
import { speechSupported, availableVoice } from '../languages/audio';
import '../styles/Languages.css';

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
      <div className="ui-page" dir={lang.dir} lang={lang.isoCode}>
        <PageHeader title={lang.name} description={lang.description} />
        <p className="lang-coming-note">{lang.comingSoonNote || 'Coming soon.'}</p>
        <Link to="/languages">Back to languages</Link>
      </div>
    );
  }

  const level = inferLevel(langId, pack || { units: [] });

  return (
    <div className="ui-page" dir={lang.dir} lang={lang.isoCode}>
      <PageHeader title={`${lang.name} — ${lang.nativeName}`} description={lang.description} />
      <section className="ui-section">
        <p className="lang-level">Level: {level}</p>
        <p className="lang-review-note">
          Content not reviewed by a native speaker. All lessons are drafts.
        </p>
        {!speechSupported() || !availableVoice(lang.speechLocale) ? (
          <p className="lang-audio-note">
            No {lang.name} voice on this device. Transliteration is shown instead.
          </p>
        ) : null}
      </section>
      <section className="ui-section">
        <Link to={`/languages/${langId}/partner`} className="lang-partner-link">
          Talk to your {lang.name} conversation partner
        </Link>
      </section>
      {(pack?.units || []).map((unit) => (
        <section key={unit.id} className="ui-section" aria-label={unit.title}>
          <h2 className="lang-unit-title">{unit.title}</h2>
          <p className="lang-unit-sub">{unit.subtitle}</p>
          {unit.dialectNote ? <p className="lang-dialect">{unit.dialectNote}</p> : null}
          <ul className="ui-list">
            {unit.lessons.map((lesson) => (
              <li key={lesson.id}>
                <ListRow
                  to={`/languages/${langId}/lesson/${lesson.id}`}
                  title={lesson.title}
                  note={lesson.reviewed ? `${lesson.canDo} · Reviewed by a native speaker` : lesson.canDo}
                  meta={isLessonComplete(langId, lesson.id) ? 'Done' : `${lesson.minutes} min`}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}