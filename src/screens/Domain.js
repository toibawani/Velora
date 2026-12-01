import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import { ArrowRight, Gamepad2, Microscope } from 'lucide-react';
import {
  DOMAINS,
  DOMAIN_BY_ID,
  collectArguments,
  collectMinds,
  collectTerms,
  collectTopics,
  domainTermTotal,
  nearestWritten,
} from '../data/domains';
import { DOOR_FACTS } from '../data/catalog';
import '../styles/Domain.css';

/**
 * A domain page: one subject, in the order a reader needs it.
 *
 * What it is, where to start, what is still argued about here, and what else the
 * library holds. Every list on it is read from data rather than written into the
 * markup: the topics from the atlas resolver, the arguments from Mind positions
 * with their citations, the terms from the dictionary. A page that cannot fill a
 * section says so instead of showing a decorative placeholder.
 */
const SUBJECT_BY_FIELD = { science: 'physics', philosophy: 'philosophy', history: 'history' };

export default function Domain({
  domainId,
  setScreen,
  setSelectedSubject,
  onOpenLesson,
  onOpenDeepRead,
}) {
  const domain = DOMAIN_BY_ID[domainId] || DOMAINS[0];

  const { written, unwritten } = useMemo(() => collectTopics(domain), [domain]);
  const liveArguments = useMemo(() => collectArguments(domain), [domain]);
  const minds = useMemo(() => collectMinds(domain), [domain]);
  const terms = useMemo(() => collectTerms(domain), [domain]);
  const termTotal = useMemo(() => domainTermTotal(domain), [domain]);

  const start = written[0] || null;
  const total = written.length + unwritten.length;

  const openEntry = (entry) => {
    const { resolution } = entry;
    if (resolution.kind === 'lesson') {
      setSelectedSubject?.(resolution.subject);
      onOpenLesson?.(resolution.subject, resolution.topicId);
      return;
    }
    if (resolution.kind === 'deep-read') {
      setSelectedSubject?.(SUBJECT_BY_FIELD[domain.fieldId] || 'physics');
      onOpenDeepRead?.(resolution.readId, resolution.levelId);
    }
  };

  return (
    <div className="domain-page">
      <div className="domain-shell">
        <nav className="domain-crumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <button type="button" onClick={() => setScreen('universe')}>Home</button>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <button type="button" onClick={() => setScreen('atlas')}>The atlas</button>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <span aria-current="page">{domain.label}</span>
            </li>
          </ol>
        </nav>

        <header className="domain-hero">
          <p className="domain-kicker">Domain</p>
          <h1>{domain.label}</h1>
          <div className="domain-sentences">
            {domain.sentences.map((sentence) => (
              <p key={sentence}>{sentence}</p>
            ))}
          </div>

          <div className="domain-hero-foot">
            {start ? (
              <button type="button" className="domain-start" onClick={() => openEntry(start)}>
                <span>
                  <small>Start here</small>
                  {start.resolution.title}
                </span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            ) : (
              <p className="domain-empty">Nothing in {domain.label} is written yet.</p>
            )}

            <dl className="domain-counts">
              <div>
                <dt>written</dt>
                <dd>{written.length} of {total}</dd>
              </div>
              <div>
                <dt>thinkers</dt>
                <dd>{minds.length}</dd>
              </div>
              <div>
                <dt>terms</dt>
                <dd>{termTotal}</dd>
              </div>
            </dl>
          </div>
        </header>

        <section className="domain-section" aria-labelledby="domain-topics">
          <h2 id="domain-topics">Topics in {domain.label}</h2>
          <p className="domain-section-note">
            Written topics open on one click. A topic with nothing behind it yet points at the
            nearest written one in the same discipline, so the trail never stops at a title.
          </p>

          <ol className="domain-topic-list">
            {written.map((entry) => (
              <li key={`${entry.disciplineId}-${entry.topic}`}>
                <button type="button" className="domain-topic is-written" onClick={() => openEntry(entry)}>
                  <span className="domain-topic-body">
                    <span className="domain-topic-name">{entry.resolution.title}</span>
                    <span className="domain-topic-meta">
                      {entry.discipline} · {entry.module}
                    </span>
                  </span>
                  <span className="domain-topic-status">
                    {entry.resolution.kind === 'deep-read' ? 'deep read' : 'read'}
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </button>
              </li>
            ))}
          </ol>

          {unwritten.length > 0 && (
            <>
              <h3 className="domain-subhead">Listed, not written yet</h3>
              <ul className="domain-topic-list domain-topic-list--unwritten">
                {unwritten.map((entry) => {
                  const nearest = nearestWritten(entry, written);
                  return (
                    <li key={`${entry.disciplineId}-${entry.topic}`}>
                      {nearest ? (
                        <button
                          type="button"
                          className="domain-topic is-unwritten"
                          onClick={() => openEntry(nearest)}
                          aria-label={`${entry.topic}, not written yet. Read ${nearest.resolution.title} instead`}
                        >
                          <span className="domain-topic-body">
                            <span className="domain-topic-name">{entry.topic}</span>
                            <span className="domain-topic-meta">
                              not written yet · nearest written: {nearest.resolution.title}
                            </span>
                          </span>
                          <span className="domain-topic-status">
                            Read instead
                            <ArrowRight size={15} aria-hidden="true" />
                          </span>
                        </button>
                      ) : (
                        <span className="domain-topic is-unwritten" aria-label={`${entry.topic}, not written yet`}>
                          <span className="domain-topic-body">
                            <span className="domain-topic-name">{entry.topic}</span>
                            <span className="domain-topic-meta">not written yet</span>
                          </span>
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </section>

        <section className="domain-section" aria-labelledby="domain-arguments">
          <h2 id="domain-arguments">Three live arguments</h2>
          <p className="domain-section-note">
            Each of these is a documented position from a Mind profile in this domain, with the
            source the profile cites and the objection it records against itself.
          </p>

          <div className="domain-argument-grid">
            {liveArguments.map(({ mind, position }) => (
              <article key={`${mind.id}-${position.id}`} className="domain-argument">
                <p className="domain-argument-holder">
                  {mind.name} <span>{mind.dates}</span>
                </p>
                <h3>{position.title}</h3>
                <p className="domain-argument-claim">{position.claim}</p>
                <p className="domain-argument-cite">
                  <a href={position.citation.url} target="_blank" rel="noreferrer noopener">
                    {position.citation.label}
                  </a>
                </p>
                <details className="domain-argument-objection">
                  <summary>The objection it records</summary>
                  <p>{position.tension}</p>
                </details>
              </article>
            ))}
          </div>
        </section>

        <section className="domain-section domain-split" aria-labelledby="domain-sims">
          <div>
            <h2 id="domain-sims">Simulations</h2>
            {domain.simulations ? (
              <>
                <p>
                  {DOOR_FACTS.simulate.simulations} simulated systems across the Lab:{' '}
                  six numerical models, the five mechanics experiments, and the Relativity Lab.
                  Each one prints the equation it solves and the assumptions it makes.
                </p>
                <button type="button" className="domain-link" onClick={() => setScreen('lab')}>
                  <Microscope size={16} aria-hidden="true" /> Open Simulate
                </button>
              </>
            ) : (
              <p className="domain-empty">
                No simulation is filed under {domain.label.toLowerCase()} yet. The Lab holds
                numerical models in physics only, and a chemistry simulation written to look
                convincing would be worse than none.
              </p>
            )}
          </div>

          <div>
            <h2 id="domain-games">Games</h2>
            <p>
              {DOOR_FACTS.play.games} short games built from the whole atlas. The deck is not yet
              filed by subject, so this is the full set rather than a {domain.label} subset.
            </p>
            <button type="button" className="domain-link" onClick={() => setScreen('games')}>
              <Gamepad2 size={16} aria-hidden="true" /> Open Play
            </button>
          </div>
        </section>

        <section className="domain-section" aria-labelledby="domain-minds">
          <h2 id="domain-minds">Minds in {domain.label}</h2>
          {minds.length === 0 ? (
            <p className="domain-empty">No profile is filed under {domain.label} yet.</p>
          ) : (
            <ul className="domain-mind-list">
              {minds.map((mind) => (
                <li key={mind.id}>
                  <button type="button" className="domain-mind" onClick={() => setScreen('dialogues')}>
                    <span className="domain-mind-initials" aria-hidden="true">{mind.portrait}</span>
                    <span className="domain-mind-body">
                      <span className="domain-mind-name">{mind.name} <small>{mind.dates}</small></span>
                      <span className="domain-mind-discipline">{mind.discipline}</span>
                    </span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="domain-section" aria-labelledby="domain-terms">
          <h2 id="domain-terms">
            Dictionary{domain.id === 'computer-science' ? ', filed under mathematics' : ''}
          </h2>
          {domain.id === 'computer-science' && (
            <p className="domain-section-note">
              The dictionary files nothing under computer science yet. These mathematics entries
              are the nearest, and they are labelled as such rather than relabelled.
            </p>
          )}
          {terms.length === 0 ? (
            <p className="domain-empty">No terms filed under {domain.label} yet.</p>
          ) : (
            <>
              <dl className="domain-terms">
                {terms.map((term) => (
                  <div key={term.id}>
                    <dt>{term.term}</dt>
                    <dd>{term.tagline}</dd>
                  </div>
                ))}
              </dl>
              <button type="button" className="domain-link" onClick={() => setScreen('dictionary')}>
                All {termTotal} terms in the dictionary
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </>
          )}
        </section>

        <footer className="domain-foot">
          <button type="button" className="domain-link" onClick={() => setScreen('atlas')}>
            ← Back to the atlas
          </button>
        </footer>
      </div>
    </div>
  );
}

Domain.propTypes = {
  domainId: PropTypes.string,
  setScreen: PropTypes.func,
  setSelectedSubject: PropTypes.func,
  onOpenLesson: PropTypes.func,
  onOpenDeepRead: PropTypes.func,
};
