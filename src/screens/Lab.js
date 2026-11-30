import React, { useState } from 'react';
import PropTypes from 'prop-types';
import SimulationLab from '../components/SimulationLab';
import RelativityLab from '../components/RelativityLab';

/**
 * The Simulate route.
 *
 * Two laboratories live behind this one door. The six numerical experiments are
 * the page itself, and the Relativity Lab opens from a link in its masthead.
 *
 * The Relativity Lab used to be a card in the games grid, which made Play a
 * second door to a laboratory. It is not a game: it has no deck, no score, and
 * nothing about it is a round. So it is opened from the laboratory it belongs
 * to, and Play lists games again.
 */
export default function Lab({ setScreen }) {
  const [view, setView] = useState('experiments');

  if (view === 'relativity') {
    return <RelativityLab onBack={() => setView('experiments')} backLabel="Back to the Lab" />;
  }

  return (
    <SimulationLab
      onBack={() => setScreen('universe')}
      onOpenRelativity={() => setView('relativity')}
    />
  );
}

Lab.propTypes = {
  setScreen: PropTypes.func,
};
