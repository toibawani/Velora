import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ListRow from '../components/ListRow';
import { findLanguage } from '../languages/registry';
import { isLessonComplete, inferLevel, loadLanguageProgress } from '../languages/progress';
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
  const progress = loadLanguageProgress(langId);
  const allLessons = (pack?.units || []).flatMap((unit) => unit.lessons || []);
  const completedCount = allLessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length;
  const nextLesson = allLessons.find((lesson) => !progress.completedLessons.includes(lesson.id));
  const progressPercent = allLessons.length ? Math.round((completedCount / allLessons.length) * 100) : 0;

  return (
    <div className="ui-page" dir={lang.dir} lang={lang.isoCode}>
      <PageHeader title={`${lang.name} — ${lang.nativeName}`} description={lang.description} />
      <section className="ui-section lang-hero">
        <div className="lang-level-row">
          <span className="lang-level">Level: {level}</span>
          <span className="lang-progress-text">{completedCount} of {allLessons.length} lessons complete</span>
        </div>
        <div className="lang-progress-bar" role="progressbar" aria-valuenow={progressPercent} aria-valuemin="0" aria-valuemax="100">
          <span className="lang-progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
        <p className="lang-review-note">
          Content not reviewed by a native speaker. All lessons are drafts.
        </p>
        {!speechSupported() || !availableVoice(lang.speechLocale) ? (
          <p className="lang-audio-note">
            No {lang.name} voice on this device. Transliteration is shown instead.
          </p>
        ) : null}
      </section>
      {nextLesson ? (
        <section className="ui-section lang-next">
          <h2>Next step</h2>
          <Link to={`/languages/${langId}/lesson/${nextLesson.id}`} className="lang-next-link">
            {nextLesson.title} — {nextLesson.canDo}
          </Link>
        </section>
      ) : null}
      <section className="ui-section lang-quick-links">
        <Link to={`/languages/${langId}/words`} className="lang-chip-btn">
          Common words (word bank)
        </Link>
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