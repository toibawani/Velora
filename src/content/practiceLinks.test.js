/**
 * Every practice link points at a game that exists and a lesson that exists.
 *
 * A table like this is easy to write and easy to rot: a game id renamed in the
 * hub leaves a button that opens nothing, and a lesson title changed leaves a
 * key nobody can reach.
 */
import { CURRICULUM } from '../data/curriculum';
import { slugify } from '../data/atlasResolution';
import { CLASSIC_GAMES } from '../screens/Games';
import { BRAIN_GAMES } from '../components/BrainGames';
import { PHYSICS_SIMULATIONS } from '../components/PhysicsSimulations';
import { PRACTICE_LINKS, practiceFor } from './practiceLinks';

const gameIds = () => {
  const classic = CLASSIC_GAMES.filter((game) => game.type !== 'simulation').map((game) => game.id);
  const sims = PHYSICS_SIMULATIONS.map((sim) => `sim-${sim.id}`);
  const relativity = CLASSIC_GAMES.filter((game) => game.type === 'simulation').map((game) => game.id);
  return new Set([...classic, ...relativity, ...BRAIN_GAMES.map((game) => game.id), ...sims]);
};

const lessonSlugs = () =>
  new Set(
    Object.values(CURRICULUM).flatMap((curriculum) =>
      (curriculum.modules || []).flatMap((module) =>
        (module.topics || []).map((topic) => slugify(topic.title))
      )
    )
  );

test('every practice target is a real game or simulation', () => {
  const ids = gameIds();
  const missing = Object.entries(PRACTICE_LINKS)
    .filter(([, target]) => !ids.has(target.gameId))
    .map(([key, target]) => `${key} -> ${target.gameId}`);
  expect(missing).toEqual([]);
});

test('every practice link names a lesson that exists', () => {
  const slugs = lessonSlugs();
  const orphans = Object.keys(PRACTICE_LINKS).filter((key) => !slugs.has(key));
  expect(orphans).toEqual([]);
});

test('every link explains why it is worth opening', () => {
  const thin = Object.entries(PRACTICE_LINKS)
    .filter(([, target]) => !target.label || !target.why || target.why.length < 20)
    .map(([key]) => key);
  expect(thin).toEqual([]);
});

test('a lesson title resolves to its link, and an unknown title to nothing', () => {
  expect(practiceFor('Motion')?.gameId).toBe('sim-newton');
  expect(practiceFor('Gravitation')?.gameId).toBe('sim-orbit');
  expect(practiceFor('A lesson that does not exist')).toBeNull();
});
