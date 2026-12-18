import React from 'react';
import PageHeader from '../components/PageHeader';
import ListRow from '../components/ListRow';
import { CLASSIC_GAMES } from '../screens/Games';
import { PHYSICS_SIMULATIONS } from '../components/PhysicsSimulations';
import { BRAIN_GAMES } from '../components/BrainGames';

export default function Practice() {
  return (
    <div className="ui-page">
      <PageHeader
        title="Practice"
        description="Short games and simulations built over what the library already explains."
      />

      <section className="ui-section">
        <h2 className="ui-section-title">Games</h2>
        <ul className="ui-list">
          {CLASSIC_GAMES.map((game) => (
            <li key={game.id}>
              <ListRow
                to={`/practice/games/${game.id}`}
                title={game.name}
                note={game.description}
                meta={`${game.itemCount} ${game.itemUnit}`}
              />
            </li>
          ))}
          <li>
            <ListRow
              to="/practice/games/brain"
              title="Brain games"
              note="Connect the concept, true or myth, and explain it back in thirty seconds"
              meta={`${BRAIN_GAMES.length} rounds`}
            />
          </li>
        </ul>
      </section>

      <section className="ui-section">
        <h2 className="ui-section-title">Simulations</h2>
        <ul className="ui-list">
          {PHYSICS_SIMULATIONS.map((simulation) => (
            <li key={simulation.id}>
              <ListRow
                to={`/practice/games/sim-${simulation.id}`}
                title={simulation.label}
                note="Change one quantity and watch the result"
                meta="Interactive"
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
