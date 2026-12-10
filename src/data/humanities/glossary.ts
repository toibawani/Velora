/**
 * Difficult words from the literature, political science and geography lessons.
 *
 * The other four fields each carry a glossary beside their content. These three
 * fields arrive later and share one file, because the words they need overlap:
 * a lesson on constitutions and a lesson on the state both lean on
 * {{sovereignty}}, and two files defining it twice is the drift the one-lookup
 * rule exists to prevent. <GlossaryTerm> reads this file through the same
 * lookup as the other four, so a tap behaves identically wherever a reader met
 * the word.
 *
 * The contract is the one the earlier glossaries set: a definition a reader can
 * finish inside the sentence they left, 30 to 400 characters, ending in a full
 * stop. Terms carry no apostrophes, because the inline markup in
 * <GlossaryTerm> only recognises letters, spaces, hyphens and slashes, and a
 * term that cannot be marked up is a term nobody can tap.
 *
 * `see` chains a word to the simpler one it rests on, followed one level deep.
 */

export interface GlossaryEntry {
  /** Matches what is written inside {{double braces}} in the lesson text. */
  term: string;
  definition: string;
  /** A simpler term to point at, when this one rests on another. */
  see?: string;
}

const TERMS: GlossaryEntry[] = [
  // --- Literature: the machinery of verse --------------------------------
  {
    term: 'iambic pentameter',
    definition:
      'A line of ten syllables in five pairs, with the beat landing on the second syllable of each pair: da-DUM da-DUM da-DUM da-DUM da-DUM. English falls into it easily, which is why it became the default line for four centuries of plays and poems.',
    see: 'quatrain',
  },
  {
    term: 'quatrain',
    definition:
      'A group of four lines that rhymes as a unit. Three quatrains plus a closing couplet is the English sonnet; two quatrains make the eight-line octave of the Italian one.',
  },
  {
    term: 'volta',
    definition:
      'The turn: the line where a sonnet stops doing one thing and starts doing another. In an Italian sonnet it usually arrives at line nine; in an English one it can wait for the final couplet. The word is Italian for a turning.',
  },
  {
    term: 'petrarchan',
    definition:
      'The Italian sonnet shape that Francesco Petrarca fixed in the fourteenth century: eight lines rhyming abbaabba, then six that rhyme cdecde or cdcdcd. English poets imported it in the 1530s and immediately began bending it.',
    see: 'volta',
  },
  {
    term: 'free indirect style',
    definition:
      'Narration that reports a character’s thoughts in the narrator’s voice, without quotation marks or “she thought”. The reader hears the character and the narrator at once, which is why it is the standard tool for irony in the novel.',
  },
  {
    term: 'epistolary',
    definition:
      'Told through letters, diaries or documents rather than a narrator looking back. Samuel Richardson’s Pamela (1740) and Clarissa (1748) made the form a bestseller, and it survives in novels built from emails and messages.',
    see: 'free indirect style',
  },
  {
    term: 'novella',
    definition:
      'A prose fiction too long to be a short story and too short to be a novel, roughly 20,000 to 50,000 words. Conrad’s Heart of Darkness and Kafka’s The Metamorphosis are novellas, and both are tighter for it.',
  },
  {
    term: 'hamartia',
    definition:
      'The mistake that starts a tragedy. Aristotle’s word means missing a mark, not a moral defect, which is why Oedipus is undone by not knowing who he is rather than by being wicked.',
    see: 'catharsis',
  },
  {
    term: 'catharsis',
    definition:
      'The relief Aristotle says tragedy produces by working pity and fear through to the end. He never explains the mechanism, and two thousand years of argument have not agreed on one, which is why the word is still quoted more often than defined.',
  },
  {
    term: 'peripeteia',
    definition:
      'The reversal of fortune inside a plot: the moment an action produces the opposite of what the actor intended. The messenger who comes to reassure Oedipus about his parentage is the standard example.',
    see: 'anagnorisis',
  },
  {
    term: 'anagnorisis',
    definition:
      'The recognition: the moment a character learns what the audience already knew. Aristotle pairs it with peripeteia, and the strongest tragedy puts both in the same line of dialogue.',
  },
  {
    term: 'blank verse',
    definition:
      'Unrhymed iambic pentameter: ten syllables a line with five beats, no rhyme at the ends. It is close enough to English speech to carry an argument and formal enough to lift it, which is why Shakespeare used it for anyone with power and prose for anyone without.',
    see: 'iambic pentameter',
  },
  {
    term: 'quarto',
    definition:
      'A small printed book, made from sheets folded twice, about the size of a modern paperback. Shakespeare’s plays reached print in quartos during his lifetime, some of them badly, which is why the same play can survive in two different texts.',
    see: 'first folio',
  },
  {
    term: 'first folio',
    definition:
      'The 1623 collected edition of Shakespeare’s plays, assembled by two of his fellow actors. It printed thirty-six plays, eighteen of them for the first time, and without it half the canon would have been lost.',
    see: 'quarto',
  },
  {
    term: 'unity of effect',
    definition:
      'Edgar Allan Poe’s rule for short fiction: every sentence should serve one intended impression on the reader. It explains why a story can carry a single feeling at full strength where a novel has to move between several.',
    see: 'epiphany',
  },
  {
    term: 'epiphany',
    definition:
      'The moment of sudden understanding a character reaches, often at the end of a story. James Joyce used the word for the ordinary object that reveals a whole life, and it is now the standard ending for a modern short story.',
    see: 'unity of effect',
  },
  {
    term: 'radif',
    definition:
      'In a ghazal, the word or short phrase repeated at the end of every couplet, after the rhyme. English readers often notice the radif first because it is the one thing translation keeps: in a ghazal with the radif “even the rain”, every couplet ends with those words.',
    see: 'qafiya',
  },
  {
    term: 'qafiya',
    definition:
      'The rhyme that comes immediately before the radif in a ghazal, shared by both lines of the first couplet and by the second line of every couplet after it. The pattern of rhyme then repeated phrase is what makes a ghazal audible.',
    see: 'radif',
  },
  {
    term: 'matla',
    definition:
      'The opening couplet of a ghazal, the one place where both lines carry the rhyme and the radif. It sets the pattern the rest of the poem has to keep, which is why it is often the most quoted couplet in the poem.',
    see: 'radif',
  },
  {
    term: 'magical realism',
    definition:
      'Fiction that reports impossible events in the same flat tone as the weather, and whose characters accept them. The magic is not explained or doubted, which is what separates it from fantasy, where a system of rules is built for it.',
    see: 'boom',
  },
  {
    term: 'boom',
    definition:
      'The explosion of Latin American fiction in the 1960s and 1970s that carried García Márquez, Vargas Llosa, Cortázar and Fuentes into translation and world readership. It is a publishing event as much as a literary one.',
    see: 'magical realism',
  },

  // --- Political science: power, legitimacy, procedure --------------------
  {
    term: 'patriarchy',
    definition:
      'A social order in which positions of authority are held by men by default. The word describes a structure, not a conspiracy: it holds whether or not any individual man intends to keep it, which is why it survives arguments about individuals.',
    see: 'intersectionality',
  },
  {
    term: 'intersectionality',
    definition:
      'Kimberlé Crenshaw’s argument that disadvantages do not simply add up. A Black woman facing discrimination is not experiencing racism plus sexism but a combined position that neither law nor analysis built a category for, and courts have dismissed claims for exactly that reason.',
    see: 'patriarchy',
  },
  {
    term: 'sovereignty',
    definition:
      'The claim that a state answers to no higher authority inside its own territory. It is a legal fiction that has to be maintained: every treaty, border and seat at the United Nations is a payment towards it.',
    see: 'legitimacy',
  },
  {
    term: 'legitimacy',
    definition:
      'The belief that a ruler has the right to rule, held by enough people that obedience does not need to be forced every time. Max Weber named three sources: tradition, charisma, and legal rules.',
    see: 'social contract',
  },
  {
    term: 'social contract',
    definition:
      'The idea that political obligation rests on an agreement rather than on birth or divine right. Hobbes, Locke and Rousseau each imagined a different bargain, and the differences are what modern arguments about the state are still made of.',
    see: 'legitimacy',
  },
  {
    term: 'monopoly of violence',
    definition:
      'Weber’s test of a state: only it may use physical force legitimately within a territory. Police, courts and prisons are the ordinary form; a militia that answers to no one is the failure of the test.',
    see: 'sovereignty',
  },
  {
    term: 'failed state',
    definition:
      'A state that keeps its seat at the United Nations and loses the thing the seat was for: control of its territory, a working tax system, and a court that decides disputes. The label is contested, because it is usually applied from outside.',
  },
  {
    term: 'diplomatic immunity',
    definition:
      'The rule, written down in the 1961 Vienna Convention, that a diplomat may not be arrested or prosecuted in the country they are posted to. It exists so that a government cannot pressure a messenger, and it is withdrawn by sending the person home as persona non grata.',
    see: 'persona non grata',
  },
  {
    term: 'persona non grata',
    definition:
      'Latin for an unwelcome person: the formal declaration that a diplomat is no longer acceptable and must leave. It needs no reason and no trial, which is why expulsions come in pairs and are read as a message rather than a legal finding.',
    see: 'diplomatic immunity',
  },
  {
    term: 'batna',
    definition:
      'Your best alternative to a negotiated agreement, the term Roger Fisher and William Ury gave it in 1981. It is what you would do if talks failed, and it sets the real floor of any deal: no agreement is worth more than your next best option.',
    see: 'social contract',
  },
  {
    term: 'federalism',
    definition:
      'A constitution that divides power between a central government and regional ones, each with its own authority that the other cannot simply abolish. The regional units are not local offices of the centre; they are governments in their own right.',
    see: 'devolution',
  },
  {
    term: 'devolution',
    definition:
      'Handing powers to a regional body by ordinary law, which can be taken back the same way. Scotland, Wales and Northern Ireland have devolved institutions inside a state that remains legally unitary, which is why it is not federalism.',
    see: 'federalism',
  },
  {
    term: 'quasi-federal',
    definition:
      'Kenneth Wheare’s description of a constitution that is federal in form but centralised in practice, with strong central powers over the states. He applied it to India, and the word is a judgement about how the system works rather than about what it says.',
    see: 'federalism',
  },
  {
    term: 'sortition',
    definition:
      'Choosing officials by lottery rather than election. Athens filled most of its council and courts this way, and it is the one democratic device that cannot be bought, which is why it keeps being proposed again.',
  },
  {
    term: 'polyarchy',
    definition:
      'Robert Dahl’s word for the real thing that passes for democracy: repeated elections, opposition that can win, and freedoms of speech and association wide enough for that to mean something. He invented it because “democracy” was being used for systems that had none of it.',
    see: 'legitimacy',
  },
  {
    term: 'oligarchy',
    definition:
      'Rule by a small group. Aristotle used it for rule by the rich in their own interest, as against aristocracy, which he reserved for rule by the few he thought best qualified.',
  },
  {
    term: 'constitutionalism',
    definition:
      'The doctrine that government power is limited by rules that the government cannot change at will. A constitution without it is a description of how power is arranged, not a limit on it.',
    see: 'entrenchment',
  },
  {
    term: 'judicial review',
    definition:
      'The power of a court to strike down a law for exceeding the constitution. The United States established it in Marbury v. Madison in 1803; India wrote it into the basic structure doctrine in 1973.',
    see: 'constitutionalism',
  },
  {
    term: 'entrenchment',
    definition:
      'Writing a rule so that changing it takes more than an ordinary majority. Entrenchment is what turns a promise into a constraint, and its cost is that a bad rule is also hard to remove.',
    see: 'constitutionalism',
  },
  {
    term: 'basic structure',
    definition:
      'The Indian doctrine that Parliament may amend the Constitution but not destroy its essential features, such as judicial review and free elections. The Supreme Court set it out in Kesavananda Bharati in 1973.',
    see: 'judicial review',
  },
  {
    term: 'parliamentary sovereignty',
    definition:
      'The British rule that Parliament may pass any law it likes, and no court may set one aside. It is the opposite arrangement to a written constitution with judicial review, and it is why the United Kingdom has no single constitutional document.',
    see: 'constitutionalism',
  },
  {
    term: 'first-past-the-post',
    definition:
      'An election where the candidate with the most votes wins, whether or not they have a majority. It produces clear governments and throws away the votes of everyone who backed a loser in that seat.',
    see: 'tactical voting',
  },
  {
    term: 'proportional representation',
    definition:
      'Any system that gives a party a share of seats close to its share of votes, usually by electing several members from a larger district. It tends to produce coalitions, because few parties win a majority alone.',
    see: 'duverger law',
  },
  {
    term: 'duverger law',
    definition:
      'Maurice Duverger’s observation that single-member districts with plurality voting tend towards two parties, while proportional systems tend towards several. It is a tendency, not a law, and the exceptions are instructive.',
    see: 'first-past-the-post',
  },
  {
    term: 'gerrymandering',
    definition:
      'Drawing electoral boundaries to favour one party. The name comes from Elbridge Gerry, whose Massachusetts district in 1812 was said to look like a salamander, and it is why boundary commissions exist.',
    see: 'first-past-the-post',
  },
  {
    term: 'tactical voting',
    definition:
      'Voting for a candidate you do not most want, because the one you do want cannot win in your seat. The need for it is a property of the counting rule, not of the voter.',
    see: 'first-past-the-post',
  },

  // --- Geography: water, wind, ice, cities ------------------------------
  {
    term: 'plateau',
    definition:
      'A large area of high, mostly flat ground with steep edges, lifted by a collision or built by lava rather than left behind by erosion. A plateau is a region, not a feature: the Tibetan Plateau is about four times the size of France.',
    see: 'orogeny',
  },
  {
    term: 'flood basalt',
    definition:
      'Lava that pours out of long cracks rather than a single cone, spreading in sheets over hundreds of thousands of square kilometres. The Deccan Traps in India are flood basalt about two kilometres thick in places, and they erupted around the time the dinosaurs died out.',
    see: 'plateau',
  },
  {
    term: 'tidal range',
    definition:
      'The height difference between high and low tide at one place. It is a few centimetres in parts of the Mediterranean and about sixteen metres in the Bay of Fundy, because the shape of a coastline amplifies what the Moon starts.',
    see: 'spring tide',
  },
  {
    term: 'spring tide',
    definition:
      'The twice-monthly big tide at new and full moon, when the Sun and Moon pull along the same line and their effects add. It is called spring from the old sense of the word meaning to rise, not from the season.',
    see: 'neap tide',
  },
  {
    term: 'neap tide',
    definition:
      'The twice-monthly small tide at the quarter moons, when the Sun and Moon pull at right angles and their effects partly cancel. The range is roughly half that of a spring tide.',
    see: 'spring tide',
  },
  {
    term: 'tidal bore',
    definition:
      'A wave that travels up a river when an incoming tide meets the current. The Qiantang in China has one that is watched by crowds, and the Severn in England had one strong enough to be discussed for power generation.',
    see: 'tidal range',
  },
  {
    term: 'orogeny',
    definition:
      'The process that builds a mountain range, usually by the collision of two plates or by volcanic activity above a sinking plate. The word is Greek for mountain birth, and the range keeps growing for millions of years after the collision starts.',
    see: 'isostasy',
  },
  {
    term: 'isostasy',
    definition:
      'The balance in which a mountain range floats on the denser rock beneath it, the way a block of wood floats in water. The range has a deep root, so removing weight from the top makes the whole mass rise, which is why eroded mountains can still stand tall.',
    see: 'orogeny',
  },
  {
    term: 'lapse rate',
    definition:
      'The rate at which air cools as it rises, about 6.5 degrees Celsius per kilometre while it is dry. It is the reason a mountain has a snowline and a treeline at all: height does the work of latitude.',
    see: 'orographic rainfall',
  },
  {
    term: 'glof',
    definition:
      'A glacial lake outburst flood: the sudden release of water when a lake held back by ice or a loose moraine dam gives way. It arrives with little warning and carries boulders and debris, which is why it is a hazard far downstream of the mountain.',
    see: 'moraine',
  },
  {
    term: 'discharge',
    definition:
      'The volume of water a river carries past a point each second, measured in cubic metres per second. It is width times mean depth times speed, and it is the number that makes two rivers comparable.',
    see: 'thalweg',
  },
  {
    term: 'thalweg',
    definition:
      'The line of deepest and fastest water down a river channel. It wanders from bank to bank, and where it swings outward it cuts the bank away, which is how a bend starts to bend harder.',
    see: 'meander',
  },
  {
    term: 'meander',
    definition:
      'A loop in a river’s course. Water runs fastest on the outside of the bend and slowest on the inside, so the outside erodes and the inside silts up, and the loop grows until the river cuts it off.',
    see: 'oxbow lake',
  },
  {
    term: 'oxbow lake',
    definition:
      'The crescent of water left behind when a river abandons a meander loop and takes the shortcut. It silts up over decades, and its shape on a floodplain is a record of where the channel used to run.',
    see: 'meander',
  },
  {
    term: 'braided channel',
    definition:
      'A river that splits around bars of its own sediment into several shifting channels. It happens where the load is heavy and the banks are loose, and the channels move every flood.',
    see: 'discharge',
  },
  {
    term: 'itcz',
    definition:
      'The Intertropical Convergence Zone: the band near the equator where the trade winds from north and south meet and rise. It migrates with the seasons, and where it arrives, the rain arrives.',
    see: 'orographic rainfall',
  },
  {
    term: 'orographic rainfall',
    definition:
      'Rain forced out of air that has to climb a mountain. The air cools as it rises, its water condenses, and the far side of the range is left dry, which is why deserts sit behind mountains.',
    see: 'rain shadow',
  },
  {
    term: 'rain shadow',
    definition:
      'The dry side of a mountain range. Air that has already dropped its water on the windward slope descends, warms, and holds on to what is left, so the leeward slope gets a fraction of the rain.',
    see: 'orographic rainfall',
  },
  {
    term: 'ablation',
    definition:
      'Everything that removes ice from a glacier: melting, calving into the sea, evaporation, and snow blown away. A glacier grows when accumulation beats ablation and shrinks when the balance tips.',
    see: 'equilibrium line',
  },
  {
    term: 'equilibrium line',
    definition:
      'The height on a glacier where last year’s snowfall equals last year’s melt. Everything above it is gaining ice, everything below it is losing ice, and the line moves up or down with the climate.',
    see: 'ablation',
  },
  {
    term: 'firn',
    definition:
      'Old snow that has been pressed into a dense, granular state but is not yet glacier ice. Firn is the stage between a snowfield and a river of ice, and it still has air in it.',
    see: 'ablation',
  },
  {
    term: 'moraine',
    definition:
      'Rock and gravel carried by a glacier and dropped where it melts. A ridge across a valley marks where the ice stopped, and a line of debris down the middle marks where two glaciers joined.',
    see: 'ablation',
  },
  {
    term: 'permafrost',
    definition:
      'Ground that has stayed below freezing for at least two years. It holds soil together in the Arctic, and when it thaws the ground sinks, the roads buckle and the carbon inside it becomes available to rot.',
    see: 'ablation',
  },
  {
    term: 'gentrification',
    definition:
      'The arrival of wealthier residents in a poor neighbourhood, and the rent rise that follows. Ruth Glass coined the word in 1964 for what was happening in Islington, and the pattern has since been found in most large cities.',
    see: 'bid-rent',
  },
  {
    term: 'bid-rent',
    definition:
      'The most a household or business will pay for a site at a given distance from the centre. Rent curves for shops, housing and farming have different slopes, and where they cross is where the land use changes.',
    see: 'gentrification',
  },
  {
    term: 'central place',
    definition:
      'A town whose main job is supplying the farms and villages around it. Walter Christaller argued in 1933 that these towns space themselves in a hexagonal pattern, because each one serves a trade area bounded by how far people will travel.',
    see: 'rank-size rule',
  },
  {
    term: 'primate city',
    definition:
      'A city several times larger than the second city in its country, and dominant in politics, finance and culture. Bangkok and Lima are examples, and the pattern is common where one port or capital took everything.',
    see: 'rank-size rule',
  },
  {
    term: 'rank-size rule',
    definition:
      'The rough pattern in which a country’s second city is half the size of its first, the third a third, and so on. It is a description of a mature urban system, not a target any planner set.',
    see: 'primate city',
  },
  {
    term: 'urban heat island',
    definition:
      'The few degrees of extra warmth a city holds compared with its surrounding countryside, from dark surfaces, trapped heat and the loss of shade and evaporation. It is why city nights stay warm after the fields have cooled.',
    see: 'bid-rent',
  },
  {
    term: 'informal settlement',
    definition:
      'Housing built outside planning law, often without secure title, water or drainage. The people living there are not outside the economy, which is the part the word “slum” usually gets wrong.',
    see: 'gentrification',
  },
];

/** Throws at import on a duplicate, the way the other four glossaries do. */
export const GLOSSARY: Record<string, GlossaryEntry> = TERMS.reduce((all, entry) => {
  if (all[entry.term]) throw new Error(`humanities glossary: "${entry.term}" is defined twice`);
  return { ...all, [entry.term]: entry };
}, {} as Record<string, GlossaryEntry>);

export const GLOSSARY_TERMS = Object.keys(GLOSSARY);

/** Lower-cased lookup, because prose capitalises a term at the start of a sentence. */
export const lookupTerm = (term: string): GlossaryEntry | undefined =>
  GLOSSARY[String(term || '').trim().toLowerCase()];
