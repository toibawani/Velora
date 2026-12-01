/**
 * The numbers the first screen writes next to a door.
 *
 * They are plain numbers here rather than imports because the alternative is
 * pulling the dictionary, the Mind profiles and five game engines into the
 * bundle a stranger downloads first. A number written by hand is a claim, so
 * src/data/catalog.test.js measures every one of them against the file it comes
 * from and fails the build when they disagree.
 *
 * The written-topic count is deliberately not here: the atlas resolver already
 * answers it, so the screen asks the resolver instead of repeating the answer.
 */
export const DOOR_FACTS = {
  minds: { thinkers: 11 },
  dictionary: { terms: 186 },
  play: { games: 8 },
  simulate: { simulations: 12 },
};
