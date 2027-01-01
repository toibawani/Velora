export const REPLACES = 'deep-dives/the-great-filter';

export const GLOSSARY = [
  {
    term: 'fermi paradox',
    definition:
      'The contradiction between the apparent likelihood of intelligent life elsewhere in the universe and the absence of any detected evidence for it.',
  },
  {
    term: 'great filter',
    definition:
      'Robin Hanson’s name for one or more highly improbable steps that prevent most habitable worlds from producing detectable, space-faring civilisations.',
  },
  {
    term: 'drake equation',
    definition:
      'A formula that estimates the number of detectable intelligent civilisations in the galaxy by multiplying factors for star formation, planets, life and civilisation lifetime.',
  },
  {
    term: 'seti',
    definition:
      'The Search for Extraterrestrial Intelligence: scientific projects that listen or look for signals or other signs of technology beyond Earth.',
  },
  {
    term: 'abiogenesis',
    definition:
      'The natural origin of life from non-living chemistry. Nobody has observed it happening in a laboratory or in nature.',
  },
  {
    term: 'eukaryote',
    definition:
      'An organism whose cells have a membrane-enclosed nucleus and other internal compartments. Plants, animals and fungi are eukaryotes.',
  },
  {
    term: 'prokaryote',
    definition:
      'A single-celled organism without a membrane-enclosed nucleus, such as a bacterium or archaeon.',
  },
  {
    term: 'existential risk',
    definition:
      'A risk that could annihilate Earth-originating intelligent life or permanently and drastically curtail its future potential.',
  },
  {
    term: 'von neumann probe',
    definition:
      'A hypothetical self-replicating spacecraft that could travel to other star systems, mine material and build copies of itself.',
  },
  {
    term: 'observation selection effect',
    definition:
      'The bias that arises because observers can only observe situations in which observers exist. Earth is not a random sample of planets.',
  },
  {
    term: 'zoo hypothesis',
    definition:
      'The idea that extraterrestrial civilisations exist but deliberately avoid contacting or revealing themselves to us.',
  },
];

const lesson = {
  id: 'the-great-filter',
  title: 'The Great Filter',
  kicker: 'The silence of the night sky as a clue to our past or our future',
  minutes: 21,
  replaces: 'deep-dives/the-great-filter',
  story:
    'In the summer of 1950, Enrico Fermi was talking with colleagues at Los Alamos about flying saucers and interstellar travel. The conversation drifted, and then Fermi asked what became the most famous lunch question in science: “Where is everybody?” His reasoning was blunt. The Earth is about 4.5 billion years old. The Milky Way is about 100,000 light-years across and contains roughly 100 billion stars. Even at one hundredth of the speed of light, a civilisation could cross the galaxy in about 10 million years, which is short compared with the age of the stars. If technological life were common, somebody should have arrived long ago. The economist Robin Hanson later gave the puzzle a name: the [[great filter]]. Somewhere between a habitable planet and a galaxy full of expanding civilisations there must be a bottleneck so improbable that it almost never gets crossed. The philosopher Nick Bostrom added the uncomfortable question. Is the filter behind us, already passed by life on Earth? Or is it ahead of us, waiting for us?',
  sections: [
    {
      heading: 'The question and the equation',
      body:
        'The [[fermi paradox]] comes in two broad forms. Why has Earth not been visited? And why is there no evidence of extraterrestrial intelligence at all? Britannica traces the question to a 1950 conversation among Fermi, Edward Teller, Emil Konopinski and Herbert York, and notes that Fermi suggested three possibilities: interstellar travel may be impossible; civilisations may decide it is not worth the effort; or technological civilisations may not last long enough.\n\nFermi’s rough reasoning anticipated the [[drake equation]], which tries to estimate the number N of civilisations in the galaxy that could communicate with us: N equals the star-formation rate multiplied by the fraction of stars with planets, the number of suitable planets per system, the fraction where life develops, the fraction where life becomes intelligent, the fraction where intelligence develops technology, and the average lifetime of such civilisations. The first factors are reasonably constrained; the later ones are guesses. Britannica gives an illustration. With a star-formation rate of 10 per year, a planet factor of 0.1 and generous later factors, N might be 10,000. If each of the life, intelligence and technology fractions is only 0.01, then their product is one in a million and N falls to about 0.001. That difference is the whole mystery in a single equation. The arithmetic is easy; the probabilities are unknown.',
    },
    {
      heading: 'What a filter is and is not',
      body:
        'Bostrom calls the great filter a probability barrier. It consists of one or more highly improbable evolutionary transitions that are necessary for an Earth-like planet to produce an intelligent civilisation visible to us. The idea is not that a physical wall floats in space. It is that the galaxy has had billions of years and billions of chances, and yet we see no evidence of a civilisation. Somewhere the odds must be very small.\n\nThe filter could be one giant step or a chain of moderately unlikely steps. Bostrom compares it to having billions of rolls of a die and getting no visible success. If each step is moderately improbable, the product can still be astronomically small. The filter is therefore a way of organising ignorance. It does not tell us which step is improbable. It tells us that, given the apparent scale of the universe, some step in the chain from chemistry to galactic settlement must be far less likely than naïve optimism assumes.\n\nThe [[zoo hypothesis]] offers a different escape: perhaps the aliens are out there and are hiding. Bostrom sets that aside, arguing that if civilisations are numerous, at least one would probably expand. He notes that self-replicating [[von Neumann probes|von Neumann probe]] travelling at one-tenth the speed of light could colonise the galaxy in a couple of million years. But he admits the zoo hypothesis cannot be ruled out conclusively. That is important. A filter is not the only possible answer to the silence.',
    },
    {
      heading: 'Candidates behind us',
      body:
        'If the filter is behind us, then some step in Earth’s past was extremely improbable. Bostrom suggests two criteria for a good candidate: the step happened only once, and it took a very long time even after the conditions for it existed. Traits such as flight, sight, photosynthesis and limbs evolved repeatedly, so they are poor candidates; evolution can find them again. But the origin of [[abiogenesis]] is different. No one has observed life arising from non-living chemistry. Attempts to make life in the laboratory have produced simple amino acids but not a self-replicating cell. The oldest confirmed microfossils are about 3.5 billion years old, with tentative evidence a few hundred million years earlier, and there is no evidence of life before 3.8 billion years ago.\n\nOther candidates are equally striking. It took about 1.8 billion years for [[prokaryote]]s to evolve into [[eukaryote]]s, and as far as we know that transition happened only once. The rise of multicellular organisms and sexual reproduction also took immense time and may have been singular. If one of those steps is the filter, then intelligent life is rare, and we are unusual survivors.\n\nA caution follows immediately. We have only one example of life’s history, so we cannot rerun Earth and measure the probability. The fact that something took a long time is suggestive, not conclusive. A long delay can mean the step was improbable, or it can mean the step required a particular combination of circumstances that simply took time to assemble.',
    },
    {
      heading: 'Candidates ahead of us',
      body:
        'If the filter is ahead, then civilisations like ours arise often, but almost all of them destroy themselves or fail before they can spread. Bostrom calls this an [[existential catastrophe|existential risk]]. For a risk to qualify as a plausible filter, it is not enough that it could kill humanity. It must plausibly destroy almost every sufficiently advanced civilisation. A random asteroid or supervolcano is a poor filter, because some worlds would get lucky and escape; those lucky civilisations would still expand.\n\nTechnological risks are better candidates because they may be discovered by almost every advanced civilisation and may cause disaster almost universally. Bostrom lists nuclear war, a genetically engineered superbug, environmental disaster, asteroid impact, wars using advanced nanotechnology, superintelligent artificial intelligence with destructive goals, high-energy physics experiments, and a permanent totalitarian regime protected by surveillance and mind-control technology. He adds that new risks may exist that we have not yet thought of.\n\nThis is the dark side of the filter argument. If civilisations regularly arise and regularly die before spreading, then our own survival is not guaranteed. We are at the stage of discovering powerful technologies. A filter ahead of us would mean that passing through this stage is the hard part. Bostrom’s conclusion is uncomfortable: we should hope the filter is behind us, because if it is ahead, we still have to face it.',
    },
    {
      heading: 'Why finding life on Mars would be bad news',
      body:
        'The most counterintuitive part of Bostrom’s argument concerns the search for simple life. Many people would be thrilled to discover bacteria on Mars. Bostrom says that if life arose independently on Mars as well as Earth, then life is probably common across the galaxy. That would eliminate the origin of life as the bottleneck. If the origin of life is easy, then the filter must lie later in the chain, which means more of the filter is likely still ahead of us.\n\nThe more complex the life we find, the worse the news. Finding simple bacteria would push the filter later than [[abiogenesis]]. Finding fossils of complex animals would show that many steps are not as improbable as we feared, and would shift the probability of a future filter higher still. Bostrom imagines the headline and the public reaction: most readers would celebrate, not understanding the implication. Dead rocks and lifeless sand, by contrast, would keep alive the hope that the improbable step is already in our past.',
    },
    {
      heading: 'Worked example: how sensitive is the estimate?',
      body:
        'Britannica’s version of the Drake equation gives a neat arithmetic demonstration. The first part, star formation multiplied by the fraction of stars with habitable planets, is about 10 times 0.1, or 1 per year. Suppose a technological civilisation lasts L years and the fractions for life, intelligence and technology multiply to F. Then N is roughly 1 times F times L.\n\nIf we are optimistic and set F to 1 and L to 10,000 years, then N equals 10,000. If we are pessimistic and set each of the three fractions to 0.01, so F equals 0.000001, and L equals 1,000 years, then N equals 0.001. The entire difference between a crowded galaxy and a lonely one sits in three factors that nobody knows how to measure.\n\nBritannica also offers a simpler illustration based on time. The genus Homo has existed for about 3 million years, and technological radio communication for little more than a century; the ratio of those times is roughly one part in 26,000. If a civilisation’s window for detectable technology were similarly brief, lots of intelligent species could have existed and still be silent now. The arithmetic does not prove anything about aliens. It shows why a single number can be made to support almost any conclusion by adjusting the unknown factors.',
    },
    {
      heading: 'Criticisms and the limits of the argument',
      body:
        'The great filter is not a tested scientific theory. It is a framework for organising possibilities. Critics point out that the Drake equation multiplies guesses, that we know almost nothing about the probability of intelligence, and that Earth is a single case. Bostrom himself acknowledges that evolutionary biology cannot yet calculate the probability of intelligent life from first principles. The filter rests on the premise that technological civilisations would expand, and on the assumption that we would notice them. Both are plausible but not certain.\n\nThere are many other proposed resolutions to the Fermi paradox. Britannica lists limits on interstellar travel, short civilisation lifetimes, the filter itself, the possibility that we are listening wrong, and predator species that avoid broadcasting their location. Some astronomers argue that [[SETI]] has scarcely begun. Britannica notes that Jill Tarter and colleagues compared judging the search from small projects to judging whether fish exist by dipping a glass into the ocean. The silence may be partly a measurement problem rather than a cosmic verdict.\n\nThere is also an [[observation selection effect]]. Any observer who asks “why did life arise on my planet?” is necessarily on a planet where life arose. Our experience is not a random sample of worlds. That makes intuitive probability arguments treacherous. The filter is a useful map of possible bottlenecks, but it is not a settled account of the universe.',
    },
    {
      heading: 'What remains unknown and why it matters',
      body:
        'The central unknowns are stark. Does life exist elsewhere? If so, is it simple, complex, or technological? How common are habitable planets? How long do technological civilisations last? Would a space-faring civilisation choose to expand or stay home? Is the galaxy silent because life is rare, because intelligence is rare, because technology destroys itself, or because we have not listened long enough or in the right way? None of these questions is currently answered.\n\nThe consequences of the answer would be enormous. If the filter is behind us, intelligent life may be exceptionally rare, and the future of the human species may be unusually open. If the filter is ahead, the same evidence that says we are not alone in having evolved also says that civilisations do not usually survive their technological adolescence. That is why Bostrom’s essay is at once a meditation on aliens and a warning about ourselves.\n\nThe practical lesson is not to pick the scariest option. It is to notice which parts of the filter question are empirically testable and which are speculation. Mars probes, Europa missions, better telescopes and more systematic SETI can test whether life is common. They cannot by themselves tell us how likely it is that a civilisation survives its own inventions. That part depends on choices and institutions, which are more within human control than the silence of the stars.',
    },
  ],
  connections: [
    'Astronomy: the Fermi paradox depends on the scale and age of the Milky Way.',
    'Evolution: candidate filters include the origin of life, eukaryotes, multicellularity and sexual reproduction.',
    'Risk policy: existential risks are the leading candidates for a filter ahead of us.',
    'Philosophy of science: observation selection effects complicate any argument from our own existence.',
  ],
  uncertainty:
    'The Fermi paradox is real, but the great filter is a speculative framework proposed by Robin Hanson and developed by Nick Bostrom. We do not know whether the filter is behind or ahead of us, whether technological civilisations expand or hide, or whether simple life exists elsewhere. The probabilities in the Drake equation remain largely guesses.',
  career:
    'Astrobiologists, planetary scientists, SETI researchers, evolutionary biologists and risk analysts work on pieces of this problem. The skills range from telescope observation and signal processing to evolutionary theory and careful probabilistic reasoning.',
  sources: [
    {
      label: 'Encyclopaedia Britannica, “Fermi paradox”',
      url: 'https://www.britannica.com/science/Fermi-paradox',
    },
    {
      label: 'Nick Bostrom, “Where Are They? Why I Hope the Search for Extraterrestrial Life Finds Nothing”',
      url: 'https://nickbostrom.com/papers/where-are-they',
    },
  ],
};

export default lesson;
