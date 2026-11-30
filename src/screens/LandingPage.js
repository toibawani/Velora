import React from 'react';
import PropTypes from 'prop-types';

import { KNOWLEDGE_FIELDS, KNOWLEDGE_STATS } from '../data/knowledgeFields';
import { fieldCoverageByDiscipline } from '../data/atlasResolution';
import { CURIOUS_TERMS } from '../data/dictionary';
import { BLACK_HOLE_LEVELS, TOTAL_ENTRIES } from '../data/blackholes';
import '../styles/LandingPage.css';

LandingPage.propTypes = { setScreen: PropTypes.func };

function LandingPage({ setScreen }) {
  const fields = KNOWLEDGE_FIELDS.map((field, index) => {
    const topics = field.disciplines.flatMap((discipline) =>
      discipline.modules.flatMap((moduleItem) => moduleItem.topics)
    );
    const coverage = fieldCoverageByDiscipline(field);
    const status =
      field.id === 'science'
        ? 'Flagship'
        : coverage.written === 0
        ? 'Outline only'
        : 'Growing';
    return {
      id: field.id,
      label: field.label,
      total: topics.length,
      written: coverage.written,
      status,
      num: String(index + 1).padStart(2, '0'),
    };
  });

  const written = fields.reduce((sum, f) => sum + f.written, 0);
  const total = KNOWLEDGE_STATS.topics;
  const writtenShare = Math.round((written / Math.max(total, 1)) * 100);

  return (
    <div className="lp-shell">
      {/* Banner */}
      <header className="lp-banner" role="banner">
        <button
          type="button"
          className="lp-back"
          onClick={() => setScreen('splash')}
          aria-label="Back to cover"
        >
          ← Cover
        </button>
        <span className="lp-wordmark" aria-hidden="true">VELORA</span>
        <button
          type="button"
          className="lp-banner-cta"
          onClick={() => setScreen('profile')}
        >
          Set up this device
        </button>
      </header>

      <main id="main-content" className="lp-main">

        {/* Hero */}
        <section className="lp-hero" aria-labelledby="lp-title">
          <p className="lp-eyebrow">Catalogue &amp; inventory</p>
          <h1 id="lp-title" className="lp-title">
            Look inside<br />before you start.
          </h1>
          <p className="lp-lede">
            Velora is a reference book for curious people. Every topic is listed
            from day one. The ones with nothing written behind them say so rather
            than opening a half-finished page. No install. No account.
          </p>
          <div className="lp-hero-actions">
            <button
              type="button"
              className="lp-primary-btn"
              onClick={() => setScreen('profile')}
            >
              Set up this device
            </button>
            <span className="lp-fine">
              Asks only for a display name, stored in this browser.
            </span>
          </div>

          <div className="lp-coverage" aria-label="Written coverage">
            <div
              className="lp-coverage-bar"
              role="progressbar"
              aria-valuenow={writtenShare}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span className="lp-coverage-fill" style={{ width: `${writtenShare}%` }} />
            </div>
            <p className="lp-coverage-label">
              <strong>{written}</strong> of {total} topics written
              <span className="lp-coverage-sep" aria-hidden="true"> · </span>
              {total - written} listed, not yet written
            </p>
          </div>
        </section>

        {/* Field table */}
        <section className="lp-table-section" aria-labelledby="lp-table-title">
          <div className="lp-section-rule">
            <span className="lp-section-num" aria-hidden="true">01</span>
            <h2 id="lp-table-title" className="lp-section-title">Coverage by field</h2>
          </div>

          <table className="lp-table" aria-label="Topics written per field">
            <thead>
              <tr>
                <th scope="col" className="lp-th lp-th--num">#</th>
                <th scope="col" className="lp-th lp-th--field">Field</th>
                <th scope="col" className="lp-th lp-th--status">Status</th>
                <th scope="col" className="lp-th lp-th--bar">
                  <span className="sr-only">Coverage</span>
                </th>
                <th scope="col" className="lp-th lp-th--count">Written</th>
              </tr>
            </thead>
            <tbody>
              {fields.map((field) => {
                const pct = Math.round((field.written / Math.max(field.total, 1)) * 100);
                return (
                  <tr key={field.id} className="lp-tr">
                    <td className="lp-td lp-td--num">{field.num}</td>
                    <td className="lp-td lp-td--field">{field.label}</td>
                    <td className="lp-td lp-td--status">{field.status}</td>
                    <td className="lp-td lp-td--bar" aria-hidden="true">
                      <span className="lp-bar-track">
                        <span className="lp-bar-fill" style={{ width: `${pct}%` }} />
                      </span>
                    </td>
                    <td className="lp-td lp-td--count">
                      <strong>{field.written}</strong>
                      <span className="lp-of"> / {field.total}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <dl className="lp-counts">
            <div>
              <dt>Dictionary entries</dt>
              <dd><strong>{CURIOUS_TERMS.length}</strong> sourced terms</dd>
            </div>
            <div>
              <dt>Black hole levels</dt>
              <dd><strong>{BLACK_HOLE_LEVELS.length}</strong> levels, {TOTAL_ENTRIES} entries</dd>
            </div>
            <div>
              <dt>Fields with any content</dt>
              <dd><strong>{fields.filter((f) => f.written > 0).length}</strong> of {KNOWLEDGE_STATS.fields}</dd>
            </div>
          </dl>
        </section>

        {/* Honesty strip */}
        <section className="lp-honesty" aria-labelledby="lp-honesty-title">
          <div className="lp-section-rule">
            <span className="lp-section-num" aria-hidden="true">02</span>
            <h2 id="lp-honesty-title" className="lp-section-title">What is not here</h2>
          </div>
          <ul className="lp-honesty-list">
            <li>No account, no email, no password. A display name lives in this browser.</li>
            <li>Progress is stored in this browser. Clear site data and it is gone. Optional sync lives in Settings.</li>
            <li>No comments, likes, or rankings. No fabricated social proof.</li>
            <li>No certificates. Nothing here claims external accreditation.</li>
            <li>No lessons in Political Science, Geography, or Literature yet. The topics are listed so the gap is clear.</li>
          </ul>
        </section>

        {/* CTA */}
        <section className="lp-cta" aria-labelledby="lp-cta-title">
          <div className="lp-section-rule">
            <span className="lp-section-num" aria-hidden="true">03</span>
            <h2 id="lp-cta-title" className="lp-section-title">Begin</h2>
          </div>
          <p className="lp-cta-body">
            Start with a topic, not a tour. The atlas opens on a written lesson
            and the index marks which topics have one.
          </p>
          <button
            type="button"
            className="lp-primary-btn"
            onClick={() => setScreen('profile')}
          >
            Set up this device
          </button>
        </section>

      </main>

      <footer className="lp-footer">
        <span className="lp-footer-brand">VELORA</span>
        <span className="lp-footer-line">Learning is exploration, not memorization.</span>
        <nav className="lp-footer-nav" aria-label="Legal">
          <button type="button" className="lp-text-link" onClick={() => setScreen('terms')}>Terms</button>
          <button type="button" className="lp-text-link" onClick={() => setScreen('privacy')}>Privacy</button>
        </nav>
      </footer>
    </div>
  );
}

export default LandingPage;
