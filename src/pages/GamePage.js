import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ConceptScrabble from '../games/ConceptScrabble';
import QuantumQuiz from '../games/QuantumQuiz';
import DefinitionDuel from '../games/DefinitionDuel';
import KnowledgeChain from '../games/KnowledgeChain';
import BrainGames from '../components/BrainGames';
import RelativityLab from '../components/RelativityLab';
import PhysicsSimulations from '../components/PhysicsSimulations';
import { CLASSIC_GAMES } from '../screens/Games';
import { PHYSICS_SIMULATIONS } from '../components/PhysicsSimulations';

const GAME_COMPONENTS = {
  quiz: QuantumQuiz,
  scrabble: ConceptScrabble,
  chain: KnowledgeChain,
  duel: DefinitionDuel,
  relativity: RelativityLab,
  brain: BrainGames,
};

export default function GamePage() {
  const { gameId } = useParams();
  const navigate = useNavigate();
  // Every game and simulation draws its own Back button. The route used to hand
  // it an empty function, so those buttons existed and did nothing.
  const backToPractice = () => navigate('/practice');
  const simulation = gameId && gameId.startsWith('sim-') ? PHYSICS_SIMULATIONS.find((item) => `sim-${item.id}` === gameId) : null;
  const game = CLASSIC_GAMES.find((item) => item.id === gameId);
  const Component = GAME_COMPONENTS[gameId];

  if (simulation) {
    return (
      <div className="ui-page ui-full">
        <PageHeader trail={[{ label: 'Practice', to: '/practice' }, { label: simulation.label }]} title={simulation.label} />
        <PhysicsSimulations key={simulation.id} defaultSim={simulation.id} onBack={backToPractice} />
      </div>
    );
  }

  if ((!game && gameId !== 'brain') || !Component) {
    return (
      <div className="ui-page ui-page-narrow">
        <PageHeader title="That game is not here" />
        <p>
          <Link className="ui-btn ui-btn-secondary" to="/practice">
            Back to Practice
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="ui-page ui-full">
      <PageHeader
        trail={[{ label: 'Practice', to: '/practice' }, { label: game ? game.name : 'Brain games' }]}
        title={game ? game.name : 'Brain games'}
        description={game ? game.description : 'Connect the concept, true or myth, and explain it back in thirty seconds'}
      />
      <Component onBack={backToPractice} />
    </div>
  );
}
