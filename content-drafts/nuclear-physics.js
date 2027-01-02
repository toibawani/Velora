export const REPLACES = 'science/nuclear-physics';

export const GLOSSARY = [
  {
    term: 'nuclear physics',
    definition:
      'The field of physics that studies the components and behaviour of atomic nuclei.',
  },
  {
    term: 'proton',
    definition:
      'A positively charged particle found in the nucleus of every atom.',
  },
  {
    term: 'neutron',
    definition:
      'A particle with no electric charge, found in the nucleus alongside protons.',
  },
  {
    term: 'nucleon',
    definition:
      'A collective name for the protons and neutrons inside a nucleus.',
  },
  {
    term: 'isotope',
    definition:
      'Variants of an element that have the same number of protons but different numbers of neutrons.',
  },
  {
    term: 'radioactivity',
    definition:
      'The spontaneous emission of particles or energy from an unstable nucleus.',
  },
  {
    term: 'alpha decay',
    definition:
      'A type of radioactive decay that emits an alpha particle: a helium-4 nucleus with two protons and two neutrons.',
  },
  {
    term: 'beta decay',
    definition:
      'A type of radioactive decay in which the nucleus emits an electron (or a positron). The electron is created at the instant of decay.',
  },
  {
    term: 'gamma ray',
    definition:
      'High-energy electromagnetic radiation emitted from an excited nucleus.',
  },
  {
    term: 'half-life',
    definition:
      'The time it takes for half of the unstable atoms in a sample to decay.',
  },
];

const lesson = {
  id: 'nuclear-physics',
  title: 'Nuclear Physics',
  kicker: 'Why splitting a heavy nucleus releases energy',
  minutes: 17,
  replaces: 'science/nuclear-physics',
  story:
    'In December 1938 the chemists Otto Hahn and Fritz Strassmann bombarded uranium with neutrons and looked for a heavy product. Instead they found barium, an element far lighter than uranium. Lise Meitner, who had worked with Hahn for decades, and her nephew Otto Frisch explained the result in January 1939: the uranium nucleus had split roughly in half. Frisch named the process "fission", by analogy with the fission of living cells, and their estimate of the energy released was about 200 MeV. Nuclear physics had entered a new era.',
  sections: [
    {
      heading: 'What the nucleus is made of',
      body:
        'The nucleus of an atom contains [[protons|proton]] and [[neutrons|neutron]], collectively called [[nucleons|nucleon]]. Protons carry positive charge; neutrons carry none. The number of protons defines the element, and the number of neutrons decides which [[isotope]] of that element it is.\n\nOpenStax describes a nucleus as something like a tightly packed ball of nucleons. Protons repel one another through the electric force, and that repulsion grows very strong at nuclear distances. What holds the nucleus together is the strong nuclear force, which is about 100 times more attractive than the repulsive electric force over that range. It is also very short-ranged: its strength falls to zero when nucleons are only a few femtometres apart. If nucleons are pushed too close, the force turns repulsive, so nucleons behave a little like ball bearings.'
    },
    {
      heading: 'Radioactive decay and radiation types',
      body:
        'Some nuclei are unstable and change spontaneously. This process is [[radioactivity]]. The three main types are [[alpha|alpha decay]], [[beta|beta decay]] and [[gamma|gamma ray]].\n\nOpenStax notes that the three were distinguished by how they behaved in a magnetic field: alpha rays are deflected one way and beta rays the other way, showing that alphas are positive and betas are negative, while gamma rays are not deflected because they are uncharged. Beta radiation was identified as emission of electrons by 1902. Those electrons do not sit inside the nucleus; they are created at the instant of decay.\n\nThe types differ greatly in penetration. OpenStax lists alpha particles as stopped by a sheet of paper or a few centimetres of air. Beta particles need a thin aluminium plate or tens of centimetres of tissue. Gamma rays may need several centimetres of lead or metres of concrete. All three types can ionise atoms, which is how radiation detectors and inexpensive personal radiation monitors work.'
    },
    {
      heading: 'Alpha decay and the uranium series',
      body:
        'In alpha decay the nucleus emits a helium-4 nucleus, so the daughter has two fewer protons and two fewer neutrons than the parent. OpenStax gives this as a general rule: look in the periodic table for the element two places lower.\n\nA familiar example is uranium-238, which decays by alpha emission to thorium-234. The half-life of uranium-238 is about 4.5 billion years, which is why it survives in rocks and is used for dating the oldest minerals. The decay chain continues through several daughter nuclei until it reaches a stable isotope of lead.'
    },
    {
      heading: 'Half-life',
      body:
        'The [[half-life]] of a radioactive substance is the time needed for half of the unstable atoms in a sample to decay. After two half-lives, one quarter of the sample remains. After n half-lives, the surviving fraction is (1/2)^n.\n\nTake a worked example. Cobalt-60 has a half-life of about 5.3 years. Start with 10 grams. After 5.3 years there are 5 grams; after 10.6 years, 2.5 grams; after 15.9 years, three half-lives, 1.25 grams remain.\n\nOpenStax uses the same exponential law for carbon-14, which has a half-life of 5730 years. Living tissue keeps taking in carbon, but after an organism dies the carbon-14 decays away. Comparing the remaining amount with a modern sample gives an age. The method is most accurate for samples younger than about 50 to 60 thousand years, because older samples contain too little carbon-14 left to measure.'
    },
    {
      heading: 'Binding energy: why both fission and fusion release energy',
      body:
        'The key quantity is binding energy per nucleon: the energy that must be supplied to pull a nucleus apart, divided by its number of nucleons. OpenStax shows that binding energy per nucleon is highest for medium-mass nuclei, around 8.6 MeV per nucleon near mass number 120, and lower for both light and very heavy nuclei — about 7.6 MeV per nucleon near mass number 240.\n\nThat curve explains two opposite processes. When a very heavy nucleus splits into medium-mass pieces, the products are more tightly bound, so mass is converted into energy. OpenStax estimates that about 1 MeV per nucleon, roughly 240 MeV per fission, is released in this way. When two very light nuclei join to make a heavier one, the product is again more tightly bound and energy is released. Both fission and fusion move nuclei toward the middle of the curve.'
    },
    {
      heading: 'Fission and the chain reaction',
      body:
        'Nuclear fission is the splitting of a heavy nucleus into lighter pieces. In a typical reaction, a neutron is absorbed by uranium-235, which becomes unstable uranium-236 and splits into two fragments plus two or three neutrons.\n\nOpenStax gives the example n + U-235 → Ba-142 + Kr-91 + 3 n. Because each fission can release neutrons, a self-sustaining chain reaction is possible when more than one neutron on average goes on to cause another fission. Whether that happens depends on how many neutrons are produced and how easily the nuclide fissions. Fission is also statistical: the same nuclide can produce a whole range of different fragment pairs, each with its own probability.'
    },
    {
      heading: 'Fusion in the Sun and on Earth',
      body:
        'Nuclear fusion is the joining of light nuclei into a heavier one. The easiest reaction to achieve on Earth uses two heavy isotopes of hydrogen: deuterium (one proton and one neutron) and tritium (one proton and two neutrons). They form helium-4 and release a neutron and 17.59 MeV of energy.\n\nOpenStax points out a surprising fact about the Sun. Bringing nuclei close enough to fuse needs temperatures on the order of 100 million kelvin, which is hotter than the core of the Sun. Solar fusion happens because of quantum tunnelling: there is a small probability that nuclei pass through the barrier. On Earth, researchers try to reach those temperatures in tokamaks, which confine hot plasma with magnetic fields, or with inertial confinement, which crushes small fuel pellets with lasers. The ITER project in France is building a tokamak to test the feasibility of fusion power.'
    },
    {
      heading: 'A worked example: energy from fission',
      body:
        'The average fission of a uranium-235 nucleus releases about 200 MeV. One MeV equals 1.60 x 10^-13 joules, so one nucleus releases about 200 x 1.60 x 10^-13 = 3.2 x 10^-11 joules.\n\nHow many nuclei are in a gram? One mole of uranium-235 has a mass of 235 grams and contains about 6.02 x 10^23 nuclei. OpenStax calculates that 1.00 kilogram of uranium-235 contains about 2.56 x 10^24 nuclei, so one gram contains about 2.56 x 10^21. Multiplying: 2.56 x 10^21 x 3.2 x 10^-11 ≈ 8.2 x 10^10 joules.\n\nThat is the energy from fissioning all the uranium-235 in one gram of the metal. OpenStax compares the kilogram case, 8.21 x 10^13 joules, with about 14,000 barrels of crude oil or 600,000 gallons of gasoline. One gram is one thousandth of that. The lesson is not that the numbers are large; it is that a very small mass stores a very large amount of energy.'
    },
    {
      heading: 'What remains unknown',
      body:
        'The details of fission dynamics, the limits of the island of stability, and the practical challenges of fusion remain active research areas. Open questions include how to breed fuel in reactors, how to handle long-lived radioactive waste, and whether commercial fusion will ever produce net positive energy.\n\nHalf-life predictions are well measured for many isotopes, but theoretical models still have uncertainties for exotic nuclei far from stability. Fusion requires temperature, density and confinement time to meet the Lawson criterion, and achieving that in a steady state remains hard.'
    },
    {
      heading: 'Career connections',
      body:
        'Nuclear engineers design and operate nuclear power plants, work on fusion research, or develop medical imaging and radiotherapy techniques. Health physicists monitor radiation safety in hospitals, laboratories and industry. Medical physicists calibrate machines that use isotopes or radiation beams.\n\nThe work needs knowledge of quantum mechanics, thermodynamics and radiation protection, as well as careful attention to safety and regulation.'
    },
  ],
  connections: [
    'Quantum mechanics: nuclear behaviour, including fusion tunnelling, is inherently quantum.',
    'Thermodynamics: energy release and heat transfer in reactors.',
    'Particle physics: fission and fusion produce isotopes and elements.',
  ],
  uncertainty:
    'Half-life predictions are well measured for many isotopes, but theoretical models still have uncertainties for exotic nuclei. Fusion requirements (temperature, confinement time, density) must meet the Lawson criterion, and achieving it in a steady state remains a challenge.',
  career:
    'Nuclear engineer, health physicist, radiation safety officer, fusion researcher, medical physicist. The work combines physics, engineering and safety regulation.',
  sources: [
    {
      label: 'OpenStax College Physics 2e, 31.1 Nuclear Radioactivity',
      url: 'https://openstax.org/books/college-physics-2e/pages/31-1-nuclear-radioactivity',
    },
    {
      label: 'OpenStax College Physics 2e, 31.3 Substructure of the Nucleus',
      url: 'https://openstax.org/books/college-physics-2e/pages/31-3-substructure-of-the-nucleus',
    },
    {
      label: 'OpenStax College Physics 2e, 31.4 Nuclear Decay and Conservation Laws',
      url: 'https://openstax.org/books/college-physics-2e/pages/31-4-nuclear-decay-and-conservation-laws',
    },
    {
      label: 'OpenStax College Physics 2e, 31.5 Half-Life and Activity',
      url: 'https://openstax.org/books/college-physics-2e/pages/31-5-half-life-and-activity',
    },
    {
      label: 'OpenStax College Physics 2e, 32.5 Fusion',
      url: 'https://openstax.org/books/college-physics-2e/pages/32-5-fusion',
    },
    {
      label: 'OpenStax College Physics 2e, 32.6 Fission',
      url: 'https://openstax.org/books/college-physics-2e/pages/32-6-fission',
    },
    {
      label: 'Wikipedia, "Nuclear fission"',
      url: 'https://en.wikipedia.org/wiki/Nuclear_fission',
    },
  ],
};

export default lesson;
