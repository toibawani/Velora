import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from '@phosphor-icons/react';
import FieldCover from '../components/covers/FieldCover';
import GlossaryText from '../components/GlossaryText';
import { useAuth } from '../auth/AuthContext';
import { getLastLesson, getLessonProgress } from '../utils/resumePath';
import { getNotes } from '../utils/topicNotes';
import { ALL_TOPICS, LEARN_FIELDS, routeForLesson, suggestedTopic } from '../data/learnTree';
import { getTopic } from '../data/curriculum';
import { CURIOUS_TERMS } from '../data/dictionary';
import { CLASSIC_GAMES } from '../screens/Games';
import { PHYSICS_SIMULATIONS } from '../components/PhysicsSimulations';
import { KEYS, readValue } from '../utils/storage';
import { FLAGSHIP, isFieldLive } from '../config/flagship';
import '../styles/home.css';

const TOPICS = LEARN_FIELDS.reduce((total, field) => total + field.topicCount, 0);
const WRITTEN = LEARN_FIELDS.reduce((total, field) => total + field.writtenCount, 0);

const progressEvents = () => {
  const events = readValue(KEYS.PROGRESS_EVENTS, []);
  return Array.isArray(events) ? events : [];
};

const dayWord = () => {
  const days = Math.floor((Date.now() - Date.UTC(2026, 0, 1)) / 86400000);
  return CURIOUS_TERMS[((days % CURIOUS_TERMS.length) + CURIOUS_TERMS.length) % CURIOUS_TERMS.length];
};

const fieldForRoute = (to) => {
  const hit = ALL_TOPICS.find(
    (item) => `/learn/${item.field.id}/${item.discipline.id}/${item.topic.slug}` === to
  );
  return hit ? hit.field : LEARN_FIELDS[0];
};

/** The first written lesson, used for the reading sample on the front page. */
const sampleLesson = () => {
  const hit = ALL_TOPICS.find(
    (item) => item.topic.status === 'written' && item.topic.resolution.kind === 'lesson'
  );
  if (!hit) return null;
  const lesson = getTopic(hit.topic.resolution.subject, hit.topic.resolution.topicId);
  if (!lesson) return null;
  const source = [lesson.story, lesson.sections[0]?.body].filter(Boolean).join(' ');
  const cut = source.length > 330 ? `${source.slice(0, 330).replace(/\s+\S*$/, '')}…` : source;
  return { title: lesson.title, text: cut, to: `/learn/${hit.field.id}/${hit.discipline.id}/${hit.topic.slug}` };
};

const Preview = ({ kind }) => (
  <svg viewBox="0 0 240 120" className="practice-preview" aria-hidden="true">
    <rect width="240" height="120" fill="var(--raised-2)" />
    {kind === 'rings' ? (
      <>
        {[18, 34, 50, 66].map((r) => (
          <circle key={r} cx="120" cy="60" r={r} fill="none" stroke="var(--line-strong)" />
        ))}
        <circle cx="120" cy="60" r="4" fill="var(--ink-2)" />
      </>
    ) : kind === 'grid' ? (
      <>
        {[30, 60, 90, 120, 150, 180, 210].map((x) => (
          <line key={x} x1={x} y1="16" x2={x} y2="104" stroke="var(--line-strong)" />
        ))}
        {[30, 60, 90].map((y) => (
          <line key={y} x1="16" y1={y} x2="224" y2={y} stroke="var(--line-strong)" />
        ))}
      </>
    ) : (
      <>
        <path d="M20 92 70 40l42 30 38-48 70 46" fill="none" stroke="var(--line-strong)" strokeWidth="2" />
        <circle cx="150" cy="22" r="4" fill="var(--ink-2)" />
      </>
    )}
  </svg>
);

export default function Home() {
  const { user } = useAuth();
  const last = getLastLesson();
  const events = progressEvents();
  const returning = Boolean(last) || events.length > 0 || getNotes().length > 0;
  const word = dayWord();
  const sample = sampleLesson();

  const resume = last ? routeForLesson(last.subject, last.topicId) : null;
  const percent = last ? getLessonProgress(last.subject, last.topicId) || 0 : 0;
  const resumeField = resume ? fieldForRoute(resume.to) : null;
  const suggestion = suggestedTopic(() => false);
  const practice = [
    CLASSIC_GAMES[0] && { ...CLASSIC_GAMES[0], kind: 'rings', to: `/practice/games/${CLASSIC_GAMES[0].id}` },
    CLASSIC_GAMES[1] && { ...CLASSIC_GAMES[1], kind: 'grid', to: `/practice/games/${CLASSIC_GAMES[1].id}` },
    PHYSICS_SIMULATIONS[0] && {
      id: PHYSICS_SIMULATIONS[0].id,
      name: PHYSICS_SIMULATIONS[0].label,
      description: 'Change one quantity and watch what follows.',
      kind: 'curve',
      to: `/practice/games/sim-${PHYSICS_SIMULATIONS[0].id}`,
    },
  ].filter(Boolean);

  return (
    <div className="home">
      {returning ? (
        <section className="continue-card" aria-labelledby="continue-title">
          {resume && resumeField ? (
            <>
              <div className="continue-cover">
                <FieldCover fieldId={resumeField.id} variant="a" />
              </div>
              <div className="continue-body">
                <p className="eyebrow">Continue</p>
                <h1 id="continue-title">{resume.title}</h1>
                <p className="continue-context">{resume.context}</p>
                <div className="continue-progress" aria-hidden="true">
                  <span style={{ width: `${Math.max(percent, 3)}%` }} />
                </div>
                <p className="continue-meta">
                  {percent > 0 ? `${Math.round(percent)}% read` : 'Not started'} · On this device
                  {user ? ' and your account' : ''}
                </p>
                <div className="continue-actions">
                  <Link className="ui-btn ui-btn-primary" to={resume.to}>
                    Resume
                  </Link>
                  {suggestion ? (
                    <Link className="ui-btn ui-btn-secondary" to={suggestion.to}>
                      Something else
                    </Link>
                  ) : null}
                </div>
              </div>
            </>
          ) : (
            <div className="continue-body">
              <p className="eyebrow">Continue</p>
              <h1 id="continue-title">Pick up something new</h1>
              <p className="continue-context">
                You have written notes, but no open lesson. The library is one click away.
              </p>
              <Link className="ui-btn ui-btn-primary" to="/learn">
                Go to Learn
              </Link>
            </div>
          )}
        </section>
      ) : (
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Start here · {FLAGSHIP.kicker}</p>
            <h1 id="hero-title">{FLAGSHIP.title}</h1>
            <p className="hero-sentence">{FLAGSHIP.summary}</p>
            <div className="hero-actions">
              <Link className="ui-btn ui-btn-primary" to={FLAGSHIP.topicPath}>
                Read the long read
              </Link>
              <Link className="ui-btn ui-btn-secondary" to={FLAGSHIP.simulationPath}>
                Run the simulation
              </Link>
            </div>
            <ol className="hero-steps">
              <li>Read the piece, one level at a time.</li>
              <li>Run its simulation and change one quantity.</li>
              <li>Answer one reflection question in your notes.</li>
              <li>Your place and progress save as you go.</li>
            </ol>
          </div>

          {sample ? (
            <figure className="excerpt">
              <figcaption>{sample.title}</figcaption>
              <p className="excerpt-body">
                <GlossaryText text={sample.text} limit={1} />
              </p>
              <Link to={sample.to} className="excerpt-link">
                Read the lesson <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </figure>
          ) : null}
        </section>
      )}

      <section className="home-section" aria-labelledby="fields-title">
        <div className="section-head">
          <h2 id="fields-title">Fields</h2>
          <Link to="/learn" className="section-more">
            All of Learn
          </Link>
        </div>
        <ul className="field-grid">
          {LEARN_FIELDS.map((field) => (
            <li key={field.id}>
              <Link to={`/learn/${field.id}`} className="field-tile">
                <FieldCover fieldId={field.id} label={field.label} />
                <span className="field-tile-name">{field.label}</span>
                <span className="field-tile-count">
                  {isFieldLive(field.id)
                    ? `${field.writtenCount} written of ${field.topicCount}`
                    : 'In development'}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-section word-section" aria-labelledby="word-title">
        <p className="eyebrow">From the dictionary</p>
        <h2 id="word-title" className="word-term">
          {word.term}
        </h2>
        <p className="word-tagline">{word.tagline}</p>
        <p className="word-source">{word.source}</p>
        <Link to={`/dictionary/${word.id}`} className="ui-textlink">
          Read the entry
        </Link>
      </section>

      <section className="home-section" aria-labelledby="practice-title">
        <div className="section-head">
          <h2 id="practice-title">Practice</h2>
          <Link to="/practice" className="section-more">
            All of Practice
          </Link>
        </div>
        <ul className="practice-row">
          {practice.map((item) => (
            <li key={item.id}>
              <Link to={item.to} className="practice-card">
                <Preview kind={item.kind} />
                <span className="practice-name">{item.name}</span>
                <span className="practice-desc">{item.description}</span>
                <span className="practice-play">
                  <Play size={14} weight="fill" aria-hidden="true" /> Play
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-section dialogue-row" aria-labelledby="dialogues-title">
        <div>
          <h2 id="dialogues-title">Dialogues</h2>
          <p>Thinkers talking through one question at a time, with the transcript beside them.</p>
        </div>
        <Link className="ui-textlink" to="/learn/dialogues">
          Listen in
        </Link>
      </section>

      <dl className="home-ledger" aria-label="What is here today">
        <div>
          <dt>Topics listed</dt>
          <dd>{TOPICS}</dd>
        </div>
        <div>
          <dt>Written</dt>
          <dd>{WRITTEN}</dd>
        </div>
        <div>
          <dt>Dictionary</dt>
          <dd>{CURIOUS_TERMS.length}</dd>
        </div>
        <div>
          <dt>Games</dt>
          <dd>{CLASSIC_GAMES.length}</dd>
        </div>
      </dl>
    </div>
  );
}
