import React, { useState } from 'react';
import PropTypes from 'prop-types';
import SimulationLab from '../components/SimulationLab';
import RelativityLab from '../components/RelativityLab';
import PhysicsSimulations from '../components/PhysicsSimulations';

/**
 * The Simulate route.
 *
 * Three laboratories live behind this one door. The six numerical experiments
 * are the page itself; the Relativity Lab and the five mechanics experiments
 * open from links in its masthead.
 *
 * All three used to have a second entrance. The Relativity Lab was a card in
 * the games grid, and the mechanics lab was reached from a card in Learn's
 * physics page, so Play and Learn both counted as ways into a laboratory. A
 * simulation is not a game and not a chapter: it has no deck, no score, and
 * nothing about it is a page of a subject. So every one of them opens here, and
 * the counter in scripts/by-the-numbers.js fails if either screen imports one
 * again.
 */
export default function Lab({ setScreen }) {
  const [view, setView] = useState('experiments');

  if (view === 'relativity') {
    return <RelativityLab onBack={() => setView('experiments')} backLabel="Back to the Lab" />;
  }

  if (view === 'mechanics') {
    return <PhysicsSimulations onBack={() => setView('experiments')} backLabel="Back to the Lab" />;
  }

  return (
    <SimulationLab
      onBack={() => setScreen('universe')}
      onOpenRelativity={() => setView('relativity')}
      onOpenClassic={() => setView('mechanics')}
    />
  );
}

Lab.propTypes = {
  setScreen: PropTypes.func,
};
