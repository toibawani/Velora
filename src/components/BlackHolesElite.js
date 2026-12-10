import React from 'react';
import PropTypes from 'prop-types';

import { Atom } from '@phosphor-icons/react/dist/csr/Atom';
import { Planet as Orbit } from '@phosphor-icons/react/dist/csr/Planet';
import { UserCheck } from '@phosphor-icons/react/dist/csr/UserCheck';
import '../styles/BlackHolesElite.css';

/**
 * BlackHolesElite - elite-tier black hole content: discovery story, lab access,
 * and masterclass entry points for advanced learners.
 */

BlackHolesElite.propTypes = { onExploreMasterclass: PropTypes.shape({"onExploreMasterclass": PropTypes.func}), onOpenLab: PropTypes.shape({"onOpenLab": PropTypes.func}) };

function BlackHolesElite({ onExploreMasterclass, onOpenLab }) {
  const sections = [
    {
      title: 'The Story of How We Discovered Black Holes',
      expert: 'Based on Einstein\'s General Relativity (1915)',
      content:
        'Karl Schwarzschild predicted black holes mathematically in 1916, but we didn\'t actually observe one until 2019 with the Event Horizon Telescope.',
      facts: [
        'First real image: M87*, 55 million light-years away',
        'Mass: 6.5 billion suns',
        'Event Horizon size: 42 million km across',
      ],
    },
    {
      title: 'Why This Matters for Your Future',
      expert: 'Career connection',
      content:
        'Understanding black holes leads to careers in astrophysics, theoretical physics, and space agencies like NASA, ESA, and ISRO.',
      facts: [
        'Astrophysicist salary: $100K-$200K+',
        'Research opportunities at top universities',
        'Contribute to mankind\'s understanding of reality',
      ],
    },
  ];

  return (
    <div data-testid="black-holes-elite" className="black-holes-elite">
      {sections.map((section, idx) => (
        <div key={idx} className="elite-section">
          <div className="section-header">
            <h3 className="section-title">{section.title}</h3>
            <span className="section-expert"><UserCheck size={13} aria-hidden="true" style={{ verticalAlign: '-2px', marginRight: 5 }} />{section.expert}</span>
          </div>

          <p className="section-content">{section.content}</p>

          <div className="facts-list">
            {section.facts.map((fact, i) => (
              <div key={i} className="fact-item">
                <span className="fact-icon">→</span>
                <span className="fact-text">{fact}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="elite-cta">
        <p>Ready to go deeper into gravitational physics?</p>
        <div className="elite-cta-buttons">
          <button
            className="cta-button"
            onClick={onExploreMasterclass}
          >
            <Orbit size={15} aria-hidden="true" style={{ verticalAlign: '-2px', marginRight: 6 }} />Explore Full Black Holes Masterclass →
          </button>
          <button
            className="cta-button secondary"
            onClick={onOpenLab}
          >
            <Atom size={15} aria-hidden="true" style={{ verticalAlign: '-2px', marginRight: 6 }} />Launch Relativity Simulation Lab →
          </button>
        </div>
      </div>
    </div>
  );
}

export default BlackHolesElite;