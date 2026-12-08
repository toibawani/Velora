/**
 * Every difficult word in the history levels, defined once.
 *
 * Same file, same shape and same contract as the physics and philosophy
 * glossaries, because the brief asked for one tooltip system rather than a third
 * one bolted on for this subject. <GlossaryTerm> reads all three files through a
 * single lookup, so a term written as {{feudalism}} in a history level gets the
 * identical control a reader met in the other material.
 *
 * The definitions are written for a reader who has not studied history, and each
 * is short enough to read without losing the sentence they were in. The length
 * bound in glossary.test.ts holds that line: past roughly 400 characters a gloss
 * has stopped being a gloss.
 *
 * `see` chains a term to a simpler one, so reading "historiography" does not
 * require having already read "primary source". Chains are followed one level
 * deep, and a chain that loops or points at nothing fails a test.
 */

export interface GlossaryEntry {
  /** Matches what is written inside {{double braces}} in the level data. */
  term: string;
  definition: string;
  /** A simpler term to point at, when this one rests on another. */
  see?: string;
}

const TERMS: GlossaryEntry[] = [
  // --- The methods, named first so the levels can lean on them -------------
  {
    term: 'primary source',
    definition:
      'A record made at the time by someone who was there or near it - a treaty, a letter, a court transcript, a census, an inscription. It is the closest thing history has to direct evidence, though it is still written by someone with a point of view.',
    see: 'historiography',
  },
  {
    term: 'historiography',
    definition:
      'The study of how history has been written and by whom. Two historians can agree on the same events and disagree sharply about what they mean, often because they read different sources or ask different questions of them.',
  },
  {
    term: 'periodisation',
    definition:
      'The dividing of continuous time into named chunks - classical, medieval, modern - so that a period can be talked about at all. The boundaries are arguments, not facts: what counts as the end of the Middle Ages has been contested for two centuries.',
  },
  {
    term: 'whig history',
    definition:
      'History written as a march of progress, with the present as the goal and the past as stages on the way. The term is used mostly critically now, after historians noticed how many tidy upward arcs turned out to have been tidied.',
    see: 'historiography',
  },
  {
    term: 'humanism',
    definition:
      'A course of study, not a belief about human nature: grammar, rhetoric, history and moral philosophy read through ancient Greek and Latin texts. A humanist in 1500 was a person with that training, and the training was as likely to serve a pope as to criticise one.',
    see: 'primary source',
  },
  // --- Ancient and medieval ------------------------------------------------
  {
    term: 'hieroglyph',
    definition:
      'A picture-sign used in ancient Egyptian writing. It could record a name, a title, or a whole sentence, and scribes had to know hundreds to read it - it was a professional skill, not a code anyone could crack.',
  },
  {
    term: 'polis',
    definition:
      'An independent city-state of ancient Greece, with its own citizens, law, and decisions. Athens and Sparta were two of hundreds, not two halves of one country.',
  },
  {
    term: 'democracy',
    definition:
      'Rule by the many. The Greek version meant something narrower than the modern one: only free adult men were citizens, so at Athens in 400 BCE the electorate was perhaps a fifth of the adult male population and a smaller fraction of everyone.',
    see: 'polis',
  },
  {
    term: 'republic',
    definition:
      'A state without a monarch, in which offices are held by election or lot and held to limits. Rome\'s lasted about five centuries and is the model most later republics were built from or against.',
  },
  {
    term: 'patrician',
    definition:
      'In Rome, a member of an old aristocratic family. Plebeians were everyone else. The distinction mattered legally as well as socially for most of Roman history before a series of reforms closed it.',
  },
  {
    term: 'dynasty',
    definition:
      'A ruling family, and with it the idea that rule passes within one lineage rather than being chosen. Dynasties make succession stable, which is why they are everywhere in imperial history.',
  },
  {
    term: 'feudalism',
    definition:
      'The system of land-for-obligation that organised much of medieval Europe: a lord granted land in return for service, and peasants worked it. Historians now treat it as later and looser than the tidy model once taught.',
    see: 'manorialism',
  },
  {
    term: 'manorialism',
    definition:
      'The everyday economics of a medieval estate, where land, a dependent peasantry, and a lord were bound together on one holding. It is the plainer cousin of feudalism and sometimes the more accurate word.',
    see: 'feudalism',
  },
  {
    term: 'schism',
    definition:
      'A formal split within a body that had been one - the division of Christendom into Catholic and Eastern churches, or the break that produced Protestantism. A schism names a division that already had a single body to divide.',
  },
  {
    term: 'indulgence',
    definition:
      'Originally a remission of a penance a church had imposed. From the late medieval period they were also sold as a way to reduce time owed in purgatory, which is what made them the spark of the Reformation.',
  },
  // --- Early modern and empire ---------------------------------------------
  {
    term: 'absolutism',
    definition:
      'The concentration of power in a monarch not answerable to a standing body. Louis XIV\'s "L\'etat, c\'est moi" is the usual shorthand, though English and Japanese rulers reached comparable centralisation with different institutions.',
  },
  {
    term: 'enlightenment',
    definition:
      'The eighteenth-century movement of writers who treated reason, comparison, and doubt as tools for reform. Its slogan was often that religion had caused the wars and that testing institutions would do better.',
  },
  {
    term: 'colonialism',
    definition:
      'Rule by one country over peoples in another, usually across a sea, for extraction as much as for settlement. The word carries an argument inside it: whether it names a shared experience or one people\'s view of what it did to another is still argued.',
  },
  {
    term: 'imperialism',
    definition:
      'A policy of expanding power over other states, whether by conquest, annexation, or spheres of influence. It is broader than colonialism, which is one means empires have used.',
    see: 'colonialism',
  },
  {
    term: 'suffrage',
    definition:
      'The right to vote. "Universal suffrage" names a specific set of exclusions - property, sex, race, literacy - that were removed at different times in different countries and are still the subject of movements.',
  },
  {
    term: 'appeasement',
    definition:
      'A policy of making concessions to an aggressive power to avoid war, most associated with Britain and France toward Hitler in the 1930s. Whether it was cowardice, a rational reading of unreadable German aims, or diplomacy with no alternative is still argued.',
  },
  {
    term: 'decolonisation',
    definition:
      'The process by which colonies become independent states, largely after 1945. Calling it a single event flatters what were many local struggles against very different empires.',
    see: 'colonialism',
  },
  {
    term: 'containment',
    definition:
      'The post-1945 American policy of keeping Soviet expansion from spreading, whatever the cost. It shaped four decades of alliances, wars, and arms spending and is still debated for what it cost and what it bought.',
  },
  // --- The first cities ----------------------------------------------------
  {
    term: 'cuneiform',
    definition:
      'The wedge-shaped script pressed into wet clay with a cut reed, used across the ancient Near East for three thousand years; the name comes from the Latin for wedge.',
    see: 'primary source',
  },
  {
    term: 'city-state',
    definition:
      'A city that governs itself and the farmland around it, with its own ruler, gods and army, as Uruk and Lagash did before empires swallowed them.',
  },
  {
    term: 'stele',
    definition:
      'An upright stone slab carrying a carved inscription or relief, set up in public to record a treaty, a law or a king’s achievements.',
    see: 'primary source',
  },
  {
    term: 'sexagesimal',
    definition:
      'A number system that counts in sixties rather than tens, inherited from Babylonian astronomy; it is why an hour has sixty minutes and a circle has 360 degrees.',
  },
  {
    term: 'harappan',
    definition:
      'The archaeological name for the Indus valley civilisation and its material, taken from the first site excavated, Harappa, in what is now Punjab.',
    see: 'primary source',
  },
  {
    term: 'seal',
    definition:
      'A small carved stone pressed into clay to leave an image and a short inscription, probably marking ownership, trade or office; the Indus seals carry the undeciphered script.',
  },
  {
    term: 'heterarchy',
    definition:
      'A system in which power is spread among several groups, such as lineages, guilds or assemblies, without one ruler or institution at the top.',
  },
  {
    term: 'monsoon',
    definition:
      'The seasonal wind that brings heavy summer rain to South Asia; its weakening is central to the argument that climate helped end the Indus cities.',
  },
  // --- Empire and the first state -------------------------------------------
  {
    term: 'achaemenid',
    definition:
      'The Persian dynasty founded by Cyrus the Great and ended by Alexander, named after a legendary ancestor; it ruled from the Aegean to the Indus at its height.',
    see: 'satrapy',
  },
  {
    term: 'satrapy',
    definition:
      'A province of the Persian empire governed by a satrap, with its own tribute assessment, garrison and local administration.',
  },
  {
    term: 'trilingual inscription',
    definition:
      'A text carved in three scripts or languages, like Behistun, which let scholars compare known and unknown writing and so decipher cuneiform.',
    see: 'primary source',
  },
  {
    term: 'zoroastrianism',
    definition:
      'The Iranian religion centred on Ahura Mazda and the opposition of truth and lie, which shaped Persian royal ideology without functioning as a simple state church.',
  },
  {
    term: 'oracle bone',
    definition:
      'A cattle shoulder blade or turtle shell heated until it cracked, used by Shang diviners to ask the ancestors a question and read the answer in the fissure.',
    see: 'primary source',
  },
  {
    term: 'mandate of heaven',
    definition:
      'The Zhou doctrine that a ruler governs with heaven’s sanction, which is withdrawn when he misrules, so victory can be read as virtue and defeat as corruption.',
  },
  {
    term: 'legalism',
    definition:
      'The Chinese school of statecraft that trusts published law, fixed punishments and administrative procedure over moral example; it shaped the Qin state.',
  },
  {
    term: 'commandery',
    definition:
      'An administrative province run by appointed officials rather than a hereditary lord, the unit through which the Qin governed their new empire.',
    see: 'legalism',
  },
];

export const GLOSSARY: Record<string, GlossaryEntry> = TERMS.reduce(
  (acc, entry) => {
    // Throwing here rather than overwriting means a duplicate is caught at import
    // time, in every subject, not only when a test happens to run.
    if (acc[entry.term]) {
      throw new Error(`history glossary: "${entry.term}" is defined twice`);
    }
    acc[entry.term] = entry;
    return acc;
  },
  {} as Record<string, GlossaryEntry>
);

export const GLOSSARY_TERMS = TERMS.map((entry) => entry.term);

export const lookupTerm = (term: string): GlossaryEntry | undefined => GLOSSARY[term];