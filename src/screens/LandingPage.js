import React from 'react';
import PropTypes from 'prop-types';

import { KNOWLEDGE_FIELDS, KNOWLEDGE_STATS } from '../data/knowledgeFields';
import { fieldCoverageByDiscipline } from '../data/atlasResolution';
import { CURIOUS_TERMS } from '../data/dictionary';
import { BLACK_HOLE_LEVELS, TOTAL_ENTRIES } from '../data/blackholes';
import PageHeader from '../components/ui/PageHeader';
import '../styles/LandingPage.css';

LandingPage.propTypes = { setScreen: PropTypes.func };

function LandingPage({ setScreen }) {
  const fields = KNOWLEDGE_FIELDS.map((field) => {
    const topics = field.disciplines.flatMap((discipline) =>
      discipline.modules.flatMap((moduleItem) => moduleItem.topics)
    );
    const coverage = fieldCoverageByDiscipline(field);
    const status =
      field.id === 'science'
        ? 'flagship'
        : coverage.written === 0
        ? 'outline'
        : 'growing';
    return {
      id: field.id,
      label: field.label,
      total: topics.length,
      written: coverage.written,
      unwritten: coverage.unwritten + coverage.unmapped,
      status,
    };
  });

  const written = fields.reduce((sum, field) => sum + field.written, 0);
  const unwritten = fields.reduce((sum, field) => sum + field.unwritten, 0);
  const emptyFields = fields.filter((field) => field.written === 0);
  const writtenShare = Math.round((written / Math.max(KNOWLEDGE_STATS.topics, 1)) * 100);

  return (
    <div className="landing-shell">
      <PageHeader
        kicker="Catalogue & Inventory"
        title="VELORA"
        onBack={() => setScreen('splash')}
        backLabel="Back to cover"
        actions={
          <button type="button" className="vl-btn" onClick={() => setScreen('profile')}>
            Set up this device
          </button>
        }
      />

      <main className="landing-page">
        <section className="lp-hero" aria-labelledby="lp-hero-title">
          <div className="lp-hero-copy">
            <p className="vl-kicker">Before you begin</p>
            <h2 id="lp-hero-title" className="lp-hero-title">
              Look inside before you start.
            </h2>
            <p className="lp-hero-lede">
              Velora is a reference book for curious people. Every topic is listed from day one.
              The ones with nothing written behind them say so in the index rather than opening a
              half-finished page. Nothing to install, and no account to create.
            </p>
            <div className="lp-hero-actions">
              <button type="button" className="vl-btn" onClick={() => setScreen('profile')}>
                Set up this device
              </button>
              <span className="lp-fine-note">
                Asks only for a display name stored in this browser.
              </span>
            </div>
          </div>

          <aside className="lp-hero-plate" aria-label="Written coverage summary">
            <p className="lp-plate-label">Written so far</p>
            <p className="lp-plate-number">{written}</p>
            <p className="lp-plate-caption">
              of {KNOWLEDGE_STATS.topics} topics listed across {KNOWLEDGE_STATS.fields} fields
            </p>
            <div className="lp-plate-meter" aria-hidden="true">
              <span style={{ width: `${writtenShare}%` }} />
            </div>
            <p className="lp-plate-foot">
              {unwritten} topics are listed and marked as not written yet.
            </p>
          </aside>
        </section>

        <section className="lp-catalogue-spread" aria-label="Inventory and field coverage">
          <div className="lp-inventory" aria-labelledby="inventory-title">
            <div className="lp-section-head">
              <span className="vl-kicker">01 / Whole inventory</span>
              <h2 id="inventory-title" className="vl-heading">
                What exists today
              </h2>
            </div>

            <dl className="lp-inventory-list">
              <div>
                <dt>Atlas topics</dt>
                <dd>
                  <strong>{written}</strong> of {KNOWLEDGE_STATS.topics} written
                </dd>
              </div>
              <div>
                <dt>Dictionary entries</dt>
                <dd>
                  <strong>{CURIOUS_TERMS.length}</strong> sourced terms
                </dd>
              </div>
              <div>
                <dt>Black hole levels</dt>
                <dd>
                  <strong>{BLACK_HOLE_LEVELS.length}</strong> levels, {TOTAL_ENTRIES} entries
                </dd>
              </div>
              <div>
                <dt>Fields with content</dt>
                <dd>
                  <strong>{fields.filter((field) => field.written > 0).length}</strong> of{' '}
                  {KNOWLEDGE_STATS.fields}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lp-fields" aria-labelledby="coverage-title">
            <div className="lp-section-head">
              <span className="vl-kicker">02 / By field</span>
              <h2 id="coverage-title" className="vl-heading">
                Three written, three outlined
              </h2>
            </div>

            <ul className="lp-field-list">
              {fields.map((field, index) => {
                const share = Math.round((field.written / Math.max(field.total, 1)) * 100);
                return (
                  <li key={field.id} className="lp-field-row">
                    <span className="vl-numeral">{String(index + 1).padStart(2, '0')}</span>
                    <span className="lp-field-name">{field.label}</span>
                    <span className="lp-field-status">{field.status}</span>
                    <span className="lp-field-bar" aria-hidden="true">
                      <span style={{ width: `${share}%` }} />
                    </span>
                    <span className="lp-field-count">
                      <strong>{field.written}</strong> / {field.total}
                    </span>
                  </li>
                );
              })}
            </ul>

            <p className="lp-field-note">
              {emptyFields.length > 0
                ? `${emptyFields.map((field) => field.label).join(', ')} are listed in full with no content behind them yet. That is the current state, not a loading error.`
                : 'Every field has content behind it.'}
            </p>
          </div>
        </section>

        <section className="lp-missing vl-field vl-field--ink" aria-labelledby="missing-title">
          <div className="lp-missing-head">
            <span className="vl-kicker">03 / What is not here</span>
            <h2 id="missing-title" className="lp-missing-title">
              The missing pieces are part of the design.
            </h2>
          </div>
          <ul className="lp-missing-list">
            <li>
              <span>No account needed, no email, no password. A display name is stored in this browser.</span>
            </li>
            <li>
              <span>Progress lives in this browser and is lost if you clear site data. Optional sync lives in Settings.</span>
            </li>
            <li>
              <span>No comments, likes, or rankings. There are no fabricated users here.</span>
            </li>
            <li>
              <span>No certificates or credentials. Nothing here claims external accreditation.</span>
            </li>
            <li>
              <span>No lessons in Political Science, Geography, or Literature yet. The topics remain visible so the gap is clear.</span>
            </li>
          </ul>
        </section>

        <section className="lp-final" aria-labelledby="lp-final-title">
          <div className="lp-final-text">
            <span className="vl-kicker">04 / Begin</span>
            <h2 id="lp-final-title" className="lp-final-title">
              Start with a topic, not a tour.
            </h2>
            <p className="lp-final-sub">
              The atlas opens on a written lesson, and the index marks which topics have one.
            </p>
          </div>
          <button type="button" className="vl-btn" onClick={() => setScreen('profile')}>
            Set up this device
          </button>
        </section>

        <footer className="lp-footer">
          <span className="lp-wordmark">VELORA</span>
          <p>Learning is exploration, not memorization.</p>
          <div className="lp-footer-links">
            <button type="button" className="vl-textlink" onClick={() => setScreen('terms')}>
              Terms of Service
            </button>
            <button type="button" className="vl-textlink" onClick={() => setScreen('privacy')}>
              Privacy
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default LandingPage;
