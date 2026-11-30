import React from 'react';
import PropTypes from 'prop-types';
import { CURIOUS_TERMS } from '../data/dictionary';
import { KNOWLEDGE_FIELDS, KNOWLEDGE_STATS } from '../data/knowledgeFields';
import { fieldCoverageByDiscipline } from '../data/atlasResolution';

import '../styles/Splash.css';

SplashScreen.propTypes = { setScreen: PropTypes.func };

const coverCounts = () => ({
  fields: KNOWLEDGE_FIELDS.length,
  disciplines: KNOWLEDGE_STATS.disciplines,
  topics: KNOWLEDGE_STATS.topics,
  written: KNOWLEDGE_FIELDS.reduce(
    (sum, field) => sum + fieldCoverageByDiscipline(field).written,
    0
  ),
});

function CoverPlate() {
  return (
    <svg
      className="splash-plate-art"
      viewBox="0 0 260 220"
      role="img"
      aria-label="Line drawing of nested arches around a disc, crossed by a horizon"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.9">
        <path d="M26 204V108C26 52 72 16 130 16s104 36 104 92v96" />
        <path d="M54 204V112c0-42 34-70 76-70s76 28 76 70v92" />
        <path d="M54 140h152" opacity="0.5" />
        <circle cx="130" cy="112" r="40" />
        <circle cx="130" cy="112" r="22" fill="currentColor" opacity="0.14" />
        <circle cx="130" cy="112" r="22" />
        <path d="M130 10v14M130 202v12M82 112H58M202 112h-24" opacity="0.55" />
        <path d="M78 192h104" strokeWidth="2" />
      </g>
      <g fill="currentColor">
        <circle cx="130" cy="10" r="3.5" />
        <circle cx="44" cy="140" r="3" />
        <circle cx="216" cy="140" r="3" />
      </g>
    </svg>
  );
}

function SplashScreen({ setScreen }) {
  const counts = coverCounts();

  return (
    <div className="splash">
      <div className="splash-cover">
        <header className="splash-topbar">
          <span className="splash-imprint">First edition</span>
          <span className="splash-edition">No account needed · local-first</span>
        </header>

        <div className="splash-layout">
          <section className="splash-statement" aria-labelledby="splash-title">
            <p className="vl-kicker">A reference book for curious people</p>

            <h1 id="splash-title" className="splash-wordmark">VELORA</h1>

            <p className="splash-tagline">
              Learn what stays with you. Structured lessons, a sourced dictionary, and short
              experiments built around understanding rather than recall for its own sake.
            </p>

            <div className="splash-actions">
              <button type="button" className="vl-btn splash-start" onClick={() => setScreen('profile')}>
                Start learning
              </button>
              <button type="button" className="vl-btn vl-btn--quiet" onClick={() => setScreen('landing')}>
                Look around first
              </button>
            </div>

            <p className="splash-footer">
              No account needed, no email, no password. Everything you write stays in this
              browser unless you sign in from Settings.
            </p>
          </section>

          <aside className="splash-colophon" aria-label="Edition colophon and live inventory">
            <figure className="splash-plate">
              <CoverPlate />
              <figcaption className="splash-plate-caption">
                <span>Fig. 01</span>
                <span>Atlas &amp; Lexicon</span>
              </figcaption>
            </figure>

            <div className="splash-index">
              <p className="splash-index-label">Inside this edition</p>
              <dl className="splash-index-list">
                <div>
                  <dt>Fields</dt>
                  <dd>{String(counts.fields).padStart(2, '0')}</dd>
                </div>
                <div>
                  <dt>Disciplines</dt>
                  <dd>{counts.disciplines}</dd>
                </div>
                <div>
                  <dt>Atlas topics</dt>
                  <dd>{counts.topics}</dd>
                </div>
                <div>
                  <dt>Written lessons</dt>
                  <dd>{counts.written}</dd>
                </div>
                <div>
                  <dt>Dictionary entries</dt>
                  <dd>{CURIOUS_TERMS.length}</dd>
                </div>
              </dl>
              <p className="splash-index-note">
                Counted directly from the curriculum and dictionary data.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default SplashScreen;
