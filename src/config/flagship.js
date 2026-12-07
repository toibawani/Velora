/**
 * The one field with enough real, finished content to lead with.
 *
 * Chosen from the audit, not from preference: black holes is the only subject
 * with eight complete levels and sixty-one entries written against a schema,
 * with sources and an uncertainty note at every level. Science's curriculum has
 * more topics but many are still titles; the dictionary is broad rather than
 * deep. Leading with the complete thing is honest, and it gives a new reader
 * one path instead of a shelf of half-built ones.
 *
 * `fields` lists every field the flagship path touches, so the home screen can
 * mark the rest as "in development" rather than presenting an empty field as
 * live. Change this constant, not the screens, when another field earns it.
 */
export const FLAGSHIP = {
  id: 'black-holes',
  field: 'science',
  discipline: 'physics',
  title: 'Black holes',
  kicker: 'Eight levels, from the first photograph to the information paradox',
  summary:
    'A long read in eight levels, each with the evidence behind it, what is still argued, and the places the mathematics stops being intuitive.',
  topicPath: '/deep/black-holes',
  // The orbital-mechanics simulation is the closest verified one: it shows why
  // a falling body and an orbiting body are the same motion. It has an
  // assumptions note, and the long read says where Newtonian orbits stop being
  // a good description.
  simulationPath: '/practice/games/sim-orbit',
  reflectionPrompt:
    'What changed in how you think about an event horizon, and which part are you still unsure about?',
};

/** Fields with real, complete content today. Everything else is in development. */
export const LIVE_FIELDS = ['science', 'philosophy', 'history'];

export const isFieldLive = (fieldId) => LIVE_FIELDS.includes(fieldId);
