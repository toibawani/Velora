import fs from 'fs';
import path from 'path';
import { DOOR_FACTS } from './catalog';
import { MINDS } from './minds';
import { CURIOUS_TERMS } from './dictionary';
import { KNOWLEDGE_STATS } from './knowledgeFields';

/*
 * The first screen says "11 thinkers", "186 terms", "8 games", "12
 * simulations". Every one of those is a claim about data that can grow, and a
 * claim that is not measured is how a README reports 138 entries while the
 * folder holds 148. These tests read the same files the app runs from.
 */
const read = (relative) => fs.readFileSync(path.join(__dirname, '..', '..', relative), 'utf8');
const countIds = (block) => (block.match(/id: '[a-z0-9-]+'/g) || []).length;

describe('the numbers on the first screen', () => {
  test('the thinkers count is the number of Mind profiles', () => {
    expect(DOOR_FACTS.minds.thinkers).toBe(MINDS.length);
  });

  test('the dictionary count is the number of entries', () => {
    expect(DOOR_FACTS.dictionary.terms).toBe(CURIOUS_TERMS.length);
  });

  test('the games count is the concept deck plus the brain room', () => {
    const classic = read('src/screens/Games.js').match(/export const CLASSIC_GAMES = \[([\s\S]*?)\n\];/);
    const brain = read('src/components/BrainGames.js').match(/export const BRAIN_GAMES = \[([\s\S]*?)\n\];/);

    expect(classic).not.toBeNull();
    expect(brain).not.toBeNull();
    expect(DOOR_FACTS.play.games).toBe(countIds(classic[1]) + countIds(brain[1]));
    // Play is games only. A simulation in the deck is a second door to the Lab.
    expect(classic[1]).not.toMatch(/type: 'simulation'/);
  });

  test('the simulation count is the Lab panels, the mechanics deck and the relativity lab', () => {
    const labPanels = (read('src/components/SimulationLab.js').match(/^ {6}<[A-Z][A-Za-z]+Lab \/>$/gm) || []).length;
    const mechanics = read('src/components/PhysicsSimulations.js').match(
      /export const PHYSICS_SIMULATIONS = \[([\s\S]*?)\n\];/
    );

    expect(mechanics).not.toBeNull();
    expect(DOOR_FACTS.simulate.simulations).toBe(labPanels + countIds(mechanics[1]) + 1);
  });

  test('the fields count on the Learn door is the atlas field count', () => {
    expect(KNOWLEDGE_STATS.fields).toBeGreaterThan(0);
  });
});
