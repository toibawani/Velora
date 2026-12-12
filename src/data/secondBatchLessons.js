/**
 * A second batch of lessons, one per field that already had a curriculum but
 * no page for this Atlas topic. They live here rather than in five long files
 * so the batch can be read, checked and removed as a unit.
 *
 * Each is keyed to an Atlas topic name exactly: Sovereignty, Rivers, Metaphor,
 * Time, Mauryan Empire. The curriculum file that owns the subject pushes the
 * matching module, so the resolver finds them without a new alias.
 */

export const POLITICS_EXTRA = {
  id: 'extra-sovereignty',
  title: 'Power and the state',
  intro: 'One more idea the field cannot do without.',
  topics: [
    {
      id: 'sovereignty',
      title: 'Sovereignty',
      kicker: 'The claim that makes a border more than a line on a map',
      minutes: 14,
      reviewed: false,
      story:
        'In 1576 a French lawyer named Jean Bodin published a book about the state and gave a name to a problem that every government faces. Who, inside a country, has the final word? Not the last word in every argument, but the word that cannot be appealed. Bodin called it sovereignty, and he argued that a state without it is not a state at all but a collection of factions waiting to be picked apart. The claim sounds academic until it meets a real dispute. A court orders a government to release a prisoner. The government refuses. Either the court can enforce its order or it cannot, and the answer decides whether the country is governed by law or by whoever holds the police. Sovereignty is the name for that final answer, and most political arguments are about who gets to give it. The word is also used for a claim about a people rather than a state, which is why the same term can appear on both sides of a conflict.',
      sections: [
        {
          heading: 'The idea in one sentence',
          body:
            'Sovereignty is the claim that a state answers to no higher authority inside its own territory. It has two faces. Internally, it means the state is the final arbiter of law within its borders. Externally, it means other states are not entitled to tell it what to do inside those borders. Both faces are legal fictions in the sense that they are maintained by agreement and force rather than found in nature, and both have to be paid for. Every treaty, every border post and every seat at the United Nations is a payment towards the claim.',
        },
        {
          heading: 'Bodin, Hobbes and the problem of the last word',
          body:
            'Bodin wrote during the French wars of religion, when competing noble factions and religious leagues made the country ungovernable. His solution was a single source of authority that could not be divided. Thomas Hobbes made the same move in 1651 with a different argument: people escape the war of all against all by authorising a sovereign to act for them, and the sovereign\'s power is justified because the alternative is worse, and its [[legitimacy]] rests on that fear rather than on any claim about the divine. Neither man was a democrat. Both were answering the same question, and the question has not gone away. A constitution that divides power between a president, a parliament and a court is a deliberate refusal of Bodin\'s single last word: it creates several last words and then sets them against each other on purpose.',
        },
        {
          heading: 'Where the claim breaks',
          body:
            'Sovereignty is not absolute, even where it is claimed. A state that borrows in another currency gives up control of its interest rates. A state that joins a customs union accepts limits on its tariffs. A state that signs a human rights treaty lets a foreign court review its conduct. Each of these is a voluntary limit, and each is politically contested as a loss of sovereignty. The interesting case is when the limit is not voluntary. A powerful state can pressure a weaker one through sanctions, aid conditions or military presence, and the weaker state still has formal sovereignty while having little real choice. International lawyers describe this gap between formal equality and actual power as one of the field\'s central problems, and no formula closes it. The gap is visible in the way small states use international institutions. A country with little military power can still sue, vote, publish and form alliances, and those tools sometimes work. They work because other states find it useful to maintain a system in which a claim has weight even when the claimant is weak. That is not idealism. It is a long-term interest in predictability, and it is the reason a rule can survive even when the powerful could break it at low cost.',
        },
        {
          heading: 'Worked example: who decides a border dispute',
          body:
            'Two states claim the same valley. Each says the other is violating its sovereignty. Take the dispute through the layers. First, is there a treaty? If yes, the text decides what was agreed, and a court such as the International Court of Justice can interpret it. Second, if there is no treaty or the text is ambiguous, what does long occupation and administration show? International law gives weight to effective control, which is a polite way of saying that possession matters. Third, can the court\'s judgment be enforced? The court has no police. Enforcement depends on the Security Council, where a permanent member can veto, or on the parties deciding that compliance costs less than defiance. Fourth, what happens if they refuse? The dispute continues, and the legal finding becomes a resource in a political fight rather than an end to it. Each step tests a different part of the sovereignty claim, and the last one shows that law without an enforcer is a strong argument rather than a command.',
        },
        {
          heading: 'The mistake: sovereignty means a country can do anything',
          body:
            'The common mistake is to hear "sovereign state" and conclude that whatever happens inside the border is nobody else\'s business. That reading suits governments and misdescribes the system. Sovereignty has never protected a state from consequences, only from a superior legal authority. Genocide, aggression and crimes against humanity are treated as limits on what a sovereign may do, and the institutions that enforce them are weak but real. The opposite mistake is equally common: that because the limits exist, sovereignty is dead. It is not. Borders are still enforced, citizens are still deported, and states still refuse inspections. The truth is that sovereignty is a strong default that can be overridden at a cost, not an absolute right.',
        },
        {
          heading: 'Why the argument keeps returning',
          body:
            'The European Union is the clearest test. Member states pool authority in a commission, a parliament and a court, and the arrangement is neither a federation nor an alliance. Supporters call it shared sovereignty, which is a real practice and a clever phrase. Critics call it a transfer of power to people nobody elected, which is also a real problem. Brexit was fought almost entirely on this ground, and the arguments on both sides were arguments about what the word should mean. Elsewhere the stakes are sharper. A state that cannot control its own territory, tax its own population or decide its own disputes is called a failed state, and the label is contested because it is usually applied from outside by people who are not doing the failing.',
        },
        {
          heading: 'What is not settled',
          body:
            'Three questions remain open. Whether international law genuinely limits sovereignty or merely describes what powerful states choose to do is a disagreement between lawyers and political scientists that has lasted a century. Whether a people has a right to secede when its state denies it a voice is a live question in international law, answered differently in Kosovo, Catalonia and Scotland. And whether sovereignty can be shared in a way that is accountable is the unfinished business of the European project. None of these has a settled answer, and anyone who offers one is selling a position as a fact.',
        },
      ],
      connections: [
        'The history of the Westphalian settlement in 1648 is where the modern map of sovereign states is usually dated from.',
        'Constitutionalism is the internal answer to sovereignty: it divides the last word on purpose.',
        'International law is the external test, and its weakness is the reason sovereignty still matters.',
      ],
      uncertainty:
        'Whether international law really constrains sovereignty, when secession is legitimate, and whether pooled sovereignty can be democratic are all contested. The definitions are contested too, which is part of the difficulty.',
      career:
        'Diplomacy, international law, constitutional drafting and any policy job that crosses a border depend on knowing who has the last word and who only claims it.',
      sources: [
        {
          label: 'Stanford Encyclopedia of Philosophy, Sovereignty',
          url: 'https://plato.stanford.edu/entries/sovereignty/',
        },
        {
          label: 'Wikipedia, Sovereignty (Bodin, Hobbes and the Westphalian system)',
          url: 'https://en.wikipedia.org/wiki/Sovereignty',
        },
        {
          label: 'Wikipedia, International Court of Justice (jurisdiction and enforcement)',
          url: 'https://en.wikipedia.org/wiki/International_Court_of_Justice',
        },
      ],
    },
  ],
};

export const GEOGRAPHY_EXTRA = {
  id: 'extra-caves',
  title: 'Water underground',
  intro: 'The landscape that is built by being dissolved.',
  topics: [
    {
      id: 'caves',
      title: 'Caves',
      kicker: 'A hole in the rock that water made by taking it away',
      minutes: 14,
      reviewed: false,
      story:
        'In 1940 four teenagers followed their dog into a hole in the hills of southern France and found a gallery of painted animals. The cave at Lascaux is dated to roughly 17,000 to 21,000 years ago, and the paintings are among the best evidence of what people were doing before writing. The cave itself is older still, and it was made by a process that has nothing to do with people. Rain fell on a [[limestone]] hillside, picked up carbon dioxide from the soil, and became a weak acid. Over hundreds of thousands of years that acid dissolved the rock along cracks and carried the calcium away in solution. The empty space is the negative of the stone that left. A cave is not a hole that water flowed through, and a [[karst]] landscape is what the surface looks like when the process has been at work for a long time. It is a hole that water took away, molecule by molecule.',
      sections: [
        {
          heading: 'Limestone and weak acid',
          body:
            'Most large caves form in [[limestone]], a rock made mainly of calcium carbonate, which is the same material as chalk and seashells. Rain is naturally slightly acidic because it dissolves carbon dioxide from the air, and it becomes more acidic as it passes through soil, where decaying plants add more. The acid reacts with calcium carbonate and converts it into calcium bicarbonate, which dissolves in water. The reaction is reversible, which is the key to everything that follows. Where water flows and carries the bicarbonate away, rock is removed. Where water evaporates or loses carbon dioxide, the reaction runs backwards and calcium carbonate is deposited again. One reaction, two directions, and the whole landscape is built from the difference.',
        },
        {
          heading: 'How a passage grows',
          body:
            'Water finds the smallest crack, because that is where it can move. It widens the crack by dissolving the walls, which lets more water through, which widens it further. The feedback is the same shape as the one that makes a river bend. Most of the growth happens at the water table, where the water is in contact with the rock for longest, and the result is often a network of horizontal passages rather than a single tunnel. When the land rises or the water table falls, the passages drain and a new level forms below. That is why many cave systems have several stacked floors, and why a cave that is dry today may have been full of water in the past. The shape records the history of the water table. A passage that is now a dry upper gallery and a wet lower one is not two caves. It is one cave at two moments, and the vertical distance between them is a measure of how far the water table has fallen.',
        },
        {
          heading: 'Stalactites, stalagmites and a very slow clock',
          body:
            'A cave that drains begins to decorate itself. Water dripping from the roof loses carbon dioxide to the cave air, becomes less able to hold the dissolved carbonate, and deposits a ring of calcite where the drop hangs. Over centuries the ring becomes a spike, and the spike becomes a stalactite. Water that falls to the floor deposits another ring there, and the pile grows upward as a stalagmite. When the two meet, the column is called a pillar. Growth rates are typically a fraction of a millimetre a year for a [[speleothem]], so a metre-tall formation can be tens of thousands of years old. That slowness is what makes them useful: the layers inside record the chemistry of the water at the time, and the oxygen isotopes in the calcite track temperature and rainfall.',
        },
        {
          heading: 'Worked example: dating a stalagmite',
          body:
            'A stalagmite is a layered record, so read it like one. Take a cross-section and count the visible bands, which usually represent annual growth but not always. Sample thin layers from bottom to top. Measure uranium and thorium isotopes: uranium-238 decays to thorium-230 with a half-life of about 75,000 years, and because the calcite takes up uranium but almost no thorium when it forms, the ratio gives the age since each layer was deposited. Plot age against depth and check that the order is consistent. Then measure oxygen isotopes in the same layers. A shift toward heavier oxygen often indicates a drier or cooler period, depending on the region. Finally compare the record with an independent one, such as a nearby lake core or an ice core. If two records from different archives agree, the conclusion is strong. If they disagree, the disagreement is the interesting result.',
        },
        {
          heading: 'Life in the dark',
          body:
            'Caves are not empty. Some animals live their whole lives in them and have lost eyes and pigment, because both cost energy and neither is useful in permanent darkness. Others use caves for part of the year, as roosts or hibernation sites, and depend on the cave for protection from weather and predators. Microbes live in the rock and in the water, and some get their energy from chemical reactions rather than sunlight. That last point matters beyond the cave: a community that runs on chemistry rather than light shows that life does not need the Sun directly, which is relevant to the search for life elsewhere. It also makes caves a place where an oil spill or a change in groundwater can do damage that is invisible from the surface.',
        },
        {
          heading: 'The mistake: caves are random holes',
          body:
            'The first mistake is to think a cave is a random void. Its shape is determined by the rock, the joints, the water table and the direction of flow, and a trained eye can read the sequence. The second is to think that the formations are permanent. A stalactite grows for millennia and can be broken by a single careless visitor, and many caves are now closed or routed to protect them. The third is to treat groundwater as a separate subject. A cave system is a plumbing network, and what enters it at a sinkhole can appear in a spring kilometres away. Pollution that vanishes underground has not vanished; it has been stored or moved, and the timetable is not visible from the surface. A spring that runs clear for decades can carry a plume that entered a crack twenty years earlier, which is why tracing groundwater is an exercise in delayed evidence. The cave is the place where that delay becomes visible, if anyone is looking.',
        },
        {
          heading: 'What is not settled',
          body:
            'The dating of cave art is argued, because the paintings themselves are hard to date directly and the charcoal or calcite associated with them may be older or younger than the painting. The origins of some cave systems are also debated: dissolution is the standard explanation, but some passages fit a model in which water flowed under pressure from below. And the microbial communities are so poorly sampled that the estimate of how much of the deep biosphere is known is closer to a guess than a measurement. The caves themselves are not mysterious. They are a chemical process running slowly in the dark, and that is strange enough.',
        },
      ],
      connections: [
        'The rivers lesson is the surface version of the same water, and a cave is what happens when it goes underground.',
        'The chemistry of acids and bases explains both the dissolving and the depositing, which is one reaction run in two directions.',
        'Archaeology and palaeontology use caves as archives, because they preserve material that the open air destroys.',
      ],
      uncertainty:
        'The age of cave art, the origin of some deep passages, and the size of the cave microbial biosphere are all uncertain. Dating depends on material that may not belong to the painting.',
      career:
        'Hydrology, environmental monitoring, tourism, archaeology and conservation all meet underground, and each depends on reading a cave correctly.',
      sources: [
        {
          label: 'USGS, Karst aquifers and cave formation',
          url: 'https://www.usgs.gov/centers/water-resources/science/karst-aquifers',
        },
        {
          label: 'Wikipedia, Cave (formation, speleothems and cave life)',
          url: 'https://en.wikipedia.org/wiki/Cave',
        },
        {
          label: 'Wikipedia, Lascaux (the 1940 discovery and the paintings)',
          url: 'https://en.wikipedia.org/wiki/Lascaux',
        },
      ],
    },
  ],
};

export const LITERATURE_EXTRA = {
  id: 'extra-metaphor',
  title: 'Figures of speech',
  intro: 'The smallest machine in a poem.',
  topics: [
    {
      id: 'metaphor',
      title: 'Metaphor',
      kicker: 'The lie that tells a truth faster than the truth could',
      minutes: 14,
      reviewed: false,
      story:
        'In 1946 George Orwell wrote that political language is designed to make lies sound truthful and murder respectable. He did not say it plainly. He said it with a metaphor about language being designed, as if words were furniture, and the metaphor is why the sentence is remembered. A literal version would be accurate and forgettable. This is the puzzle of [[metaphor]]: it is false on its face and useful in practice. When Shakespeare calls the road a ribbon of moonlight, the road is not a ribbon and the sentence is not a mistake. The comparison borrows the qualities of one thing to describe another, and the borrowing happens faster than any explanation could.',
      sections: [
        {
          heading: 'The mechanics in one example',
          body:
            'Take "the argument was a war". The words are ordinary and the sentence is false. Call it a [[conceptual metaphor]] and the mechanism becomes easier to see: no one was hurt, no territory changed hands. What the sentence does is map a structure. A war has sides, attacks, defences, casualties and a winner. An argument has positions, objections, concessions and a conclusion. The metaphor invites the reader to carry the second structure onto the first, and the carry is selective: nobody thinks the argument had soldiers. That selectivity is the interesting part. A metaphor is not a comparison of everything to everything; it is a set of invitations, and the reader decides which ones to accept. This is why the same metaphor can be illuminating to one reader and misleading to another.',
        },
        {
          heading: 'Not a decoration',
          body:
            'The older textbooks treated metaphor as ornament, a way of making an idea pretty. Cognitive linguists George Lakoff and Mark Johnson argued in 1980 that it is closer to the opposite: much of ordinary thought is structured by metaphor, and the metaphors are so common that they stop looking like metaphors. We talk about time as money (spend it, save it, waste it), about theories as buildings (foundations, frameworks, collapse), and about understanding as sight (I see what you mean). Each of these carries assumptions. If an argument is a building, then it can collapse, and a collapse sounds more final than a disagreement. The metaphor is doing logical work, and the work can be examined. The test is simple to state and hard to apply: remove the metaphor and ask what claim is left. If the claim is unaffected, the comparison was decoration. If the claim changes, the comparison was part of the argument and deserves to be assessed like one.',
        },
        {
          heading: 'Where a metaphor goes wrong',
          body:
            'A metaphor fails when the carried structure contradicts the thing being described. Calling a disease a battle gives patients a role, an enemy and a victory, which can help some people and harm others: those who do not recover have, on that framing, lost. Susan Sontag argued in Illness as Metaphor (1978) that the military language around cancer added fear and blame without adding understanding. The failure is not that the metaphor is false. All metaphors are false. The failure is that the borrowed structure imports an implication that the writer did not intend and cannot control. A good metaphor is not one that is true; it is one whose implications are the ones you want.',
        },
        {
          heading: 'Metaphor in science, where it can mislead',
          body: 'Science has to describe things nobody can see, so it borrows constantly. The atom was a plum pudding, then a solar system, then a cloud of probability. Each model was useful and each was retired, and the retirement is the interesting part. A metaphor directs attention, and what it directs attention away from becomes invisible until someone builds an instrument that shows it. The gene as a blueprint is the standard modern example: a blueprint specifies a building exactly, while a gene specifies a protein under conditions that the cell controls. A reader who takes the blueprint literally expects one gene to mean one trait, and is surprised by a single gene with several effects. Richard Lewontin and others criticised the metaphor for exactly this reason. The lesson is not to avoid metaphor in science. It is to know which parts of the comparison are load-bearing and to drop it when the measurements stop fitting.',
        },
        {
          heading: 'Worked example: unpacking two lines',
          body:
            'Take two descriptions of old age. "The evening of life" borrows from a day: light fading, work ending, rest coming. It is gentle and it implies a natural cycle that everyone passes through. "The last chapter" borrows from a book: a story with an author, a plot and a final page. It implies meaning and completion, and it also implies that someone wrote it. A third, "the scrap heap", borrows from a factory: worn-out objects, no further use. Each is a metaphor for the same stage of life, and each carries a different judgement. Reading them side by side is the exercise. Ask what is borrowed, what is left behind, and what the borrowing makes you feel before you have decided whether to agree. That is what close reading of a figure actually is, and it can be learned. The exercise also works backwards. When a writer reaches for a comparison, the choice is a clue to what they think the subject is like, and the clue is often clearer than the argument that follows it. A politician who calls a policy a burden has told you something before the sentence ends.',
        },
        {
          heading: 'The mistake: metaphor is just decoration, or just lying',
          body:
            'The first mistake is to think that because a metaphor is not literally true it is optional. Try to remove metaphor from an explanation and you will usually find another one underneath. The second is to think that any vivid comparison is a good one. Vividness and accuracy are different virtues, and a comparison can be memorable and wrong. The third is to confuse metaphor with [[simile]]. A simile says one thing is like another and keeps the distance; a metaphor says it is the other and closes the distance. That difference is not trivial, because the closed version is harder to argue with, which is exactly why it is persuasive.',
        },
        {
          heading: 'What is not settled',
          body:
            'Why metaphor works at all is still argued. One account says it is a compressed comparison and the mind unpacks it. Another says it is a mapping between conceptual structures, which is why some metaphors feel natural and others do not. A third, from literary study, says the effect depends on context and convention, so no general theory will capture it. Each account predicts something different about how a reader will react to a new comparison, and the predictions have not been tested at the scale that would settle the question. That is part of why the debate lasts. The disagreement is not academic for people who build language systems: a machine that treats metaphor as a literal falsehood will fail on ordinary speech, and one that treats every comparison as equally valid will produce nonsense. How human readers choose which implications to carry is not fully understood, and that is the open question.',
        },
      ],
      connections: [
        'The sonnet lesson shows metaphor doing structural work inside a fixed form.',
        'Philosophy of language asks what a sentence means when it is not literally true, which is this lesson\'s question in another vocabulary.',
        'Psychology studies how framing changes judgement, and a metaphor is a frame in one sentence.',
      ],
      uncertainty:
        'Why some metaphors feel natural and others forced is not explained by any single theory. The boundary between a dead metaphor and an ordinary word is a matter of convention rather than a test.',
      career:
        'Writing, editing, advertising, law and teaching all use this material. So does any argument that wants to be remembered.',
      sources: [
        {
          label: 'Wikipedia, Metaphor (definition, simile and conceptual metaphor)',
          url: 'https://en.wikipedia.org/wiki/Metaphor',
        },
        {
          label: 'Stanford Encyclopedia of Philosophy, Metaphor',
          url: 'https://plato.stanford.edu/entries/metaphor/',
        },
        {
          label: 'Wikipedia, Illness as Metaphor (Sontag, 1978)',
          url: 'https://en.wikipedia.org/wiki/Illness_as_Metaphor',
        },
      ],
    },
  ],
};

export const PHILOSOPHY_EXTRA = {
  id: 'extra-time',
  title: 'Time and change',
  intro: 'The question that gets harder the longer you look at it.',
  topics: [
    {
      id: 'time',
      title: 'Time',
      kicker: 'The thing you measure with a clock, and cannot find',
      minutes: 14,
      reviewed: false,
      story:
        'In 1908 the philosopher J. M. E. McTaggart published an argument that time does not exist. It was not a joke and it was not a paradox in the cheap sense. He distinguished two ways of ordering events. One orders them as past, present and future. The other orders them as earlier and later, without saying which is now. Then he argued that the first ordering is contradictory, because every event is past, present and future at different times, and the second ordering cannot generate change without the first. Therefore time is unreal. Most philosophers think the argument fails. Almost none think it is trivial, and the fact that a century of work has not produced agreement is a fair measure of how strange the subject is.',
      sections: [
        {
          heading: 'Two ways to order events',
          body:
            'The A-series is the tensed order: some events are past, some present, some future, and which is which changes. The B-series is the tensed-free order: event X is earlier than event Y, full stop, and that relation never changes. McTaggart\'s argument is that the B-series cannot be the whole story, because a world with only earlier-and-later would have no now and therefore no change. But the A-series, he claimed, is contradictory, because an event cannot be past and present at once. The standard reply is that it is past at one time and present at another, which is exactly what a tensed order means. McTaggart saw that reply and rejected it as circular, since it uses time to explain time. Whether that is a fatal objection or a misunderstanding is still debated.',
        },
        {
          heading: 'Presentism and eternalism',
          body:
            'One family of views says only the present exists. The past is gone and the future is not yet, so the only things that are real are the things that are now. This is [[presentism]], and it matches how most people talk. The other family says past, present and future are equally real, and the present is simply where a particular observer is located. This is eternalism, sometimes called the [[block universe]], and it follows naturally from relativity. If simultaneity depends on the observer, then a fact about what is happening now is not absolute, and a universe with one moving present becomes hard to state without choosing a privileged frame. Eternalism is the view most physicists assume, often without arguing for it.',
        },
        {
          heading: 'What relativity actually says',
          body:
            'Special relativity does not say that time is an illusion. It says that the time between two events depends on the observer\'s motion relative to them, and that there is no universal now. Two events that are simultaneous for one observer can be ordered differently for another, provided no signal could pass between them. This is not a trick of measurement; clocks really do run at different rates, and the effect is measured in GPS satellites every day. What relativity removes is the idea of a single global present. It does not remove local time, [[causality]] or the difference between earlier and later inside a [[light cone]]. The block universe is one interpretation of the mathematics, not a theorem forced by it. The practical side is worth stating because it is easy to miss. A clock is not a window on a universal flow; it is a physical system whose repetitions are counted. The second is defined by the vibration of caesium atoms, and the definition is chosen because the atoms are identical everywhere and the transition is sharp. Optical clocks now lose less than a second in the age of the universe. That precision is what makes the relativity measurable: two clocks at different heights run at different rates, and the difference is now large enough to detect across a single flight of stairs. Time is not only a philosophical puzzle. It is the most precisely measured quantity in science, and the precision is what turned a thought experiment into an engineering fact.',
        },
        {
          heading: 'Worked example: the twin paradox, carefully',
          body:
            'Two twins, one stays on Earth, one travels to a star at 0.8 times the speed of light and returns. The travelling twin ages less, and the asymmetry is not a paradox once the trip is described properly. The stay-at-home twin has one inertial frame. The traveller has two, one outbound and one inbound, and turning round changes frames. The time elapsed on a clock is the length of its path through spacetime, and different paths between the same two events have different lengths. This is exactly like two cars taking different routes between two towns: both arrive, and the odometers disagree. The twin who turns round takes the shorter path through time, which is why the result is not symmetrical. The calculation, with the Lorentz factor for 0.8 c equal to 1.667, gives the traveller about 60 percent of the stay-at-home twin\'s elapsed time for the round trip. The numbers are simple. The conceptual point is that time is a path length, not a universal ticking.',
        },
        {
          heading: 'The mistake: time is a river that carries everything',
          body:
            'The river metaphor is so common that it feels like a description. It implies a thing called time that flows, and that everything is carried along by it. But a flow needs a rate, and a rate is already a change in time, so the metaphor explains nothing. Augustine saw the difficulty in the fourth century and said that if nobody asks him what time is, he knows, and if someone asks, he does not. The second mistake is to think that because relativity makes time relative, anything goes. It does not. Order within a light cone is absolute, cause precedes effect, and the mathematics is strict. What is lost is only the global present, which is a specific and narrow casualty.',
        },
        {
          heading: 'What is not settled',
          body:
            'Whether the block universe is the right interpretation of relativity, or whether a tensed view can be made consistent with it, is an open question in metaphysics and physics alike. The arrow of time is a second open problem. The laws of physics are almost symmetric in time, yet the world has a clear direction: eggs break and do not unbreak. The standard explanation points to the low-entropy condition of the early universe, but why the universe began in that state is not explained by the same laws. A third question is whether time is fundamental or emerges from something deeper, as some approaches to quantum gravity suggest. A lesson that claimed to answer any of these would be overreaching, and the honest state of the subject is that the questions are better stated than they were a century ago and no closer to settled. That is not a failure. It is what a hard question looks like when it is taken seriously, and it is the reason the subject still attracts people who like their problems unfinished.',
        },
      ],
      connections: [
        'The physics lessons on relativity are the technical side of this argument.',
        'Thermodynamics supplies the arrow of time, and entropy is the reason there is one.',
        'The philosophy of mind asks whether the experience of time passing can be explained by a physical account.',
      ],
      uncertainty:
        'Whether the block universe is correct, why time has an arrow, and whether time is fundamental are all open. Interpretations of relativity differ, and no experiment yet chooses between them. What can be checked is the mathematics, and it has survived every test so far.',
      career:
        'Physics, metrology, navigation and any system that depends on precise timing, from GPS to financial settlement, rest on the practical side of this material.',
      sources: [
        {
          label: 'Stanford Encyclopedia of Philosophy, Time',
          url: 'https://plato.stanford.edu/entries/time/',
        },
        {
          label: 'Wikipedia, Philosophy of space and time (presentism and eternalism)',
          url: 'https://en.wikipedia.org/wiki/Philosophy_of_space_and_time',
        },
        {
          label: 'Wikipedia, Twin paradox (the relativistic calculation)',
          url: 'https://en.wikipedia.org/wiki/Twin_paradox',
        },
      ],
    },
  ],
};

export const HISTORY_EXTRA = {
  id: 'extra-mauryan',
  title: 'Empires of the subcontinent',
  intro: 'One more empire, and the evidence problem it leaves.',
  topics: [
    {
      id: 'mauryan-empire',
      title: 'Mauryan Empire',
      kicker: 'An empire that left its laws on stone',
      minutes: 15,
      reviewed: false,
      story:
        'In 1837 a British official named James Prinsep worked out how to read a script that had been carved on rocks and pillars across India for two thousand years. The inscriptions were orders, and they were issued in the name of a king called Devanampiya Piyadasi, beloved of the gods, of pleasant appearance. Prinsep and others identified him with Ashoka, the Mauryan emperor whose story was known from Buddhist texts. The identification turned scattered stones into a political programme. Here was a ruler who had carved his own version of his reign into the landscape, in public, in a language ordinary people could hear. It is one of the rare cases in ancient history where a state speaks to us in its own words rather than through the account of a later admirer or enemy, and the words are more interesting than the legend.',
      sections: [
        {
          heading: 'From Magadha to an empire',
          body:
            'The Mauryas began in Magadha, in the eastern Ganges plain, where a kingdom had been building for two centuries. Chandragupta Maurya took the throne around 321 BCE, according to the traditional chronology, and expanded west into the Indus region as the Nanda dynasty fell. Greek sources, including Megasthenes, an ambassador at his court, describe a large standing army and a highly organised administration. Chandragupta\'s son Bindusara held the empire together, and Ashoka, who came to the throne around 268 BCE, inherited most of the subcontinent. The empire at its height covered an area comparable to modern India without the north-east and the far south, and it was governed from a capital at Pataliputra, near modern Patna, whose wooden palisade was described by Megasthenes and has been partly excavated.',
        },
        {
          heading: 'Kalinga and the turn',
          body:
            'Ashoka\'s thirteenth rock edict describes a war against Kalinga, on the eastern coast, in which many thousands were killed and deported. The numbers are the king\'s own and are not independently checkable. What matters is what he says next: he was moved by remorse, and he turned from conquest to what he called dhamma, the word [[dhamma]], which can mean law, duty or teaching, and which he never defines as a single doctrine. The edicts instead list practices: respect for parents and teachers, generosity to brahmins and ascetics, tolerance between religious groups, and humane treatment of servants and animals. He appointed officials to spread the policy and to report on it. Whether this was a genuine conversion, a political strategy after a costly war, or both at once is the central argument about him, and the evidence does not settle it.',
        },
        {
          heading: 'What the edicts are and are not',
          body:
            'The [[edicts|edict]] are inscriptions on rock faces, polished stone pillars and cave walls, in Prakrit written in [[brahmi|brahmi]], with versions in Greek and Aramaic at the western edges of the empire. They are not a chronicle. They do not give a year-by-year account, they do not name Ashoka directly in every version, and they were composed to be heard and remembered rather than archived. They are also not a legal code: they do not list offences or punishments. They are a royal statement of values, repeated across the territory so that a traveller would meet the king\'s voice in the landscape. Reading them as though they were a constitution or a newspaper is the common error. Reading them as propaganda alone is also too simple, because the practices they recommend can be checked against archaeology, and some of them show up in the record.',
        },
        {
          heading: 'Worked example: what a pillar can tell you',
          body:
            'Take one of the polished sandstone pillars. Step one: read the edict and note what it commands. Step two: note where it stands. A pillar on a trade route reaches a different audience from one in a capital, and the distribution of the edicts is evidence about how the empire communicated. Step three: examine the stone. The pillars were quarried at Chunar, near Varanasi, and moved hundreds of kilometres, which requires transport, labour and an organisation that can plan. Step four: look for the Mauryan polish, a lustre produced by a technique not fully reproduced. Step five: compare the message with the archaeology of the same period. If an edict recommends care for animals, does the bone record change? If it recommends tolerance, do settlements show mixed populations? Each answer is partial, and together they turn a text into a claim about a state.',
        },
        {
          heading: 'Decline, and the problem with the story',
          body:
            'The empire did not outlast Ashoka by much. His successors held parts of it, and the last Mauryan king was killed around 185 BCE by a general who founded the Shunga dynasty. The usual explanation is a combination of succession disputes, the cost of holding a huge territory and the rise of regional powers. That explanation is a list, not a mechanism, and the sources are thin. The Buddhist texts that give the fullest narrative were written centuries later, by people with a religious interest in Ashoka as a model king. The Puranic king lists give names and reign lengths that historians treat with caution. The result is a period where the outline is clear and the causes are guesswork. A related problem is the word empire itself. The Mauryan state issued edicts across a huge area, but an edict at a rock face in the south-west does not prove a governor, a garrison or a tax collector. Historians therefore distinguish a core territory, where administration is visible, from a sphere of influence, where the claim is acknowledged without being enforced. That distinction is not a technicality. It decides whether the Mauryas were an early state of a modern kind or a network of alliances around a powerful capital, and the answer changes how their achievement is described. This is not unusual in ancient history, but the Mauryas are a good case for noticing how much of a standard narrative is inference.',
        },
        {
          heading: 'The mistake: Ashoka invented non-violence',
          body:
            'Ashoka did not invent ahimsa, and he did not abolish the death penalty, though one edict gives condemned prisoners three days to prepare. He was not a Buddhist emperor in the sense of making Buddhism the state religion, and his dhamma was deliberately broader than any one sect. The opposite mistake is to dismiss the edicts as pure public relations. A ruler who spends years carving the same message across a continent is doing something, even if the motive is reputation. The useful question is not whether Ashoka was sincere, which cannot be answered, but what the inscriptions did: who could hear them, what behaviour they rewarded, and how they shaped the idea of kingship that later rulers inherited.',
        },
        {
          heading: 'What is not settled',
          body:
            'The chronology is debated, with some scholars moving the start of the dynasty and Ashoka\'s accession by decades. The extent of direct Mauryan control outside the Ganges core is uncertain, because an edict at the edge can mean administration or diplomacy. The Kalinga casualty figures are unverifiable. And the question of how much of Ashoka\'s policy was implemented rather than proclaimed is exactly the kind of question that archaeology can sometimes answer and has not yet answered. The edicts are a rare and valuable voice. They are not a transcript of the empire, and treating them as one is the mistake this lesson is meant to prevent.',
        },
      ],
      connections: [
        'The Indus lesson is the earlier half of the same story: a civilisation whose words are lost, and an empire whose words survive.',
        'The political science lesson on sovereignty asks who has the final word, which is the question an edict answers in public.',
        'The history of religion in India begins with the interaction between Ashoka\'s dhamma and the Buddhist community that remembered him.',
      ],
      uncertainty:
        'The chronology, the real extent of Mauryan control, the Kalinga figures and the degree to which the edicts were implemented are all uncertain. The later Buddhist accounts are not contemporary.',
      career:
        'Archaeology, epigraphy, museum work and heritage policy all rest on reading objects like these, and on being clear about what they cannot say.',
      sources: [
        {
          label: 'Wikipedia, Ashoka (the edicts, Kalinga and the dhamma policy)',
          url: 'https://en.wikipedia.org/wiki/Ashoka',
        },
        {
          label: 'Wikipedia, Edicts of Ashoka (locations, languages and content)',
          url: 'https://en.wikipedia.org/wiki/Edicts_of_Ashoka',
        },
        {
          label: 'Wikipedia, Maurya Empire (Chandragupta, Megasthenes and the administration)',
          url: 'https://en.wikipedia.org/wiki/Maurya_Empire',
        },
      ],
    },
  ],
};
