import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Translate } from '@phosphor-icons/react';
import FieldCover from '../components/covers/FieldCover';
import GlossaryText from '../components/GlossaryText';
import { useAuth } from '../auth/AuthContext';
import { getLastLesson, getLessonProgress } from '../utils/resumePath';
import { getNotes } from '../utils/topicNotes';
import { getShelf } from '../utils/shelf';
import { reviewStatusFor } from '../utils/explainReview';
import { ALL_TOPICS, LEARN_FIELDS, routeForLesson, suggestedTopic } from '../data/learnTree';
import { CURIOUS_TERMS } from '../data/dictionary';
import { PHYSICS_SIMULATIONS } from '../components/PhysicsSimulations';
import { KEYS, readValue } from '../utils/storage';
import { FLAGSHIP, isFieldLive } from '../config/flagship';
import { isFeatureEnabled } from '../config/features';
import { BLACK_HOLE_LEVELS } from '../data/blackholes';
import FirstTopicQuestion from '../components/FirstTopicQuestion';
import { isFirstTopicQuestionPending } from '../utils/firstTopicQuestion';
import '../styles/home.css';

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

/** An excerpt from the flagship itself, not a different lesson. */
const flagshipExcerpt = () => {
  const level = BLACK_HOLE_LEVELS[0];
  if (!level) return null;
  return { title: `${level.number}. ${level.title}`, text: level.intro, to: FLAGSHIP.topicPath };
};

const simulation =
  PHYSICS_SIMULATIONS.find((item) => FLAGSHIP.simulationPath.endsWith(`sim-${item.id}`)) || null;
const liveFields = LEARN_FIELDS.filter((field) => isFieldLive(field.id));
const developmentFields = LEARN_FIELDS.filter((field) => !isFieldLive(field.id));

const SimulationPreview = () => (
  <svg viewBox="0 0 260 120" className="sim-preview" aria-hidden="true">
    <rect width="260" height="120" fill="var(--raised-2)" />
    <circle cx="130" cy="62" r="3" fill="var(--ink-2)" />
    <ellipse cx="130" cy="62" rx="86" ry="42" fill="none" stroke="var(--line-strong)" />
    <ellipse cx="130" cy="62" rx="52" ry="26" fill="none" stroke="var(--line-strong)" />
    <path d="M214 62c0 10-38 18-84 18s-84-8-84-18" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" />
    <circle cx="214" cy="62" r="4" fill="var(--accent-primary)" />
  </svg>
);

export default function Home() {
  const { user } = useAuth();
  const last = getLastLesson();
  const events = progressEvents();
  const returning = Boolean(last) || events.length > 0 || getNotes().length > 0;
  const word = dayWord();
  const sample = flagshipExcerpt();
  const shelf = getShelf();
  const now = new Date();
  const dueCount = shelf.filter((entry) => reviewStatusFor(entry, now).due).length;

  const resume = last ? routeForLesson(last.subject, last.topicId) : null;
  const percent = last ? getLessonProgress(last.subject, last.topicId) || 0 : 0;
  const resumeField = resume ? fieldForRoute(resume.to) : null;
  const suggestion = suggestedTopic(() => false);
  const [askFirstQuestion, setAskFirstQuestion] = useState(isFirstTopicQuestionPending);

  return (
    <div className="home">
      {askFirstQuestion ? (
        <FirstTopicQuestion onDone={() => setAskFirstQuestion(false)} />
      ) : null}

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

        <div className="hero-aside">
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
          {simulation ? (
            <figure className="sim">
              <SimulationPreview />
              <figcaption>
                <Link to={`/practice/games/sim-${simulation.id}`}>{simulation.label}</Link>
                <span className="sim-note">Change one quantity and watch what follows.</span>
              </figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      {returning ? (
        <section className="continue-card" aria-labelledby="continue-title">
          {resume && resumeField ? (
            <>
              <div className="continue-cover">
                <FieldCover fieldId={resumeField.id} variant="a" />
              </div>
              <div className="continue-body">
                <p className="eyebrow">Continue</p>
                <h2 id="continue-title">{resume.title}</h2>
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
              <h2 id="continue-title">Pick up something new</h2>
              <p className="continue-context">
                You have written notes, but no open lesson. The library is one click away.
              </p>
              <Link className="ui-btn ui-btn-primary" to="/learn">
                Go to Learn
              </Link>
            </div>
          )}
        </section>
      ) : null}

      {shelf.length > 0 ? (
        <section className="home-section" aria-labelledby="shelf-title">
          <div className="section-head">
            <h2 id="shelf-title">Things you can explain</h2>
            <Link to="/me/shelf" className="section-more">
              Your shelf
            </Link>
          </div>
          {dueCount > 0 ? (
            <p className="ui-shelf-due">
              <Link className="ui-textlink" to="/me/shelf">
                {dueCount === 1
                  ? 'One explanation is ready to try again'
                  : `${dueCount} explanations are ready to try again`}
              </Link>
            </p>
          ) : null}
          <ul className="ui-list">
            {shelf.slice(0, 3).map((entry) => (
              <li key={entry.id}>
                {entry.route ? (
                  <Link to={entry.route} className="ui-row">
                    <span className="ui-row-text">
                      <span className="ui-row-title">{entry.title}</span>
                      <span className="ui-row-note">{entry.question}</span>
                    </span>
                  </Link>
                ) : (
                  <span className="ui-row is-static">
                    <span className="ui-row-text">
                      <span className="ui-row-title">{entry.title}</span>
                      <span className="ui-row-note">{entry.question}</span>
                    </span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="home-section" aria-labelledby="fields-title">
        <div className="section-head">
          <h2 id="fields-title">Contents</h2>
          <Link to="/learn" className="section-more">
            All of Learn
          </Link>
        </div>
        <ul className="toc">
          {liveFields.map((field, index) => (
            <li key={field.id}>
              <Link to={`/learn/${field.id}`} className="toc-row">
                <span className="toc-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="toc-name">{field.label}</span>
                <span className="toc-count">
                  {field.writtenCount} of {field.topicCount} written
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {developmentFields.length > 0 ? (
          <p className="toc-dev">
            In development:{' '}
            {developmentFields.map((field, index) => (
              <React.Fragment key={field.id}>
                {index > 0 ? ', ' : ''}
                {field.label}
              </React.Fragment>
            ))}
            .
          </p>
        ) : null}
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

      <section className="home-section dialogue-row" aria-labelledby="dialogues-title">
        <div>
          <h2 id="dialogues-title">Dialogues</h2>
          <p>Thinkers talking through one question at a time, with the transcript beside them.</p>
        </div>
        <Link className="ui-textlink" to="/learn/dialogues">
          Listen in
        </Link>
      </section>

      {isFeatureEnabled('languages') ? (
        <section className="home-section dialogue-row" aria-labelledby="languages-title">
          <div>
            <h2 id="languages-title">Languages</h2>
            <p>Learn a language, from first sounds to poetry. Persian is ready; more are coming.</p>
          </div>
          <Link className="ui-textlink" to="/languages">
            Open <Translate size={14} aria-hidden="true" />
          </Link>
        </section>
      ) : null}
    </div>
  );
}
