/**
 * Domain knowledge for the physics figures.
 *
 * Each entry is a compact, first-person answer to a question a reader might
 * actually ask inside the figure's field. They are written as reconstructions,
 * not quotations, and each carries the source the content is drawn from. The
 * conversation engine uses these when no documented position matches the
 * question, so a reader can stay inside the domain instead of hitting a wall.
 */

export const EINSTEIN_KNOWLEDGE = [
  {
    id: 'photoelectric',
    themes: ['photoelectric', 'light', 'quantum', 'photon', 'electron', 'metal', 'frequency', 'nobel', 'work function'],
    question: 'What is the photoelectric effect, and why did it need a quantum?',
    answer:
      'Shine light on a metal and electrons come off. The classical wave picture says that brighter light should give faster electrons, and that any frequency should work if you wait long enough. Neither happens. The speed of the ejected electrons depends on the frequency of the light, not its brightness, and below a threshold frequency nothing comes off at all, however intense the beam. The only description that fits is that light arrives in packets of energy hν, each packet ejecting one electron. Intensity then sets how many packets arrive, not how much energy each one carries. It was for this, not for relativity, that the Nobel Prize was given.',
    source: {
      label: 'Einstein, “On a Heuristic Point of View Concerning the Production and Transformation of Light” (1905)',
      url: 'https://www.fourmilab.ch/etexts/einstein/Einst_1905/www/',
    },
    caveat:
      'The quantum of light was resisted for two decades. Compton’s scattering experiment in 1923 made it difficult to avoid, and the wave description survives alongside it in the full theory.',
  },
  {
    id: 'brownian-motion',
    themes: ['brownian', 'motion', 'pollen', 'molecule', 'atom', 'random', 'diffusion', 'avogadro', 'perrin'],
    question: 'What is Brownian motion, and how did it prove atoms are real?',
    answer:
      'A grain of pollen in water jitters without rest. The motion is not vital and not a current; it is the result of molecules of water striking the grain unevenly, more on one side than the other at any instant. If that is right, the statistics of the jitter can be calculated from the properties of the fluid, and the calculation gives a way to count molecules. I wrote down the relation between the mean squared displacement, the time, the temperature and the viscosity. Jean Perrin measured it and obtained a number for Avogadro close to the modern one. That is what turned the atom from a useful hypothesis into a measured object.',
    source: {
      label: 'Einstein, “On the Motion of Small Particles Suspended in a Stationary Liquid” (1905); Perrin, Les Atomes (1913)',
      url: 'https://www.fourmilab.ch/etexts/einstein/Einst_1905/www/',
    },
  },
  {
    id: 'mass-energy',
    themes: ['emc2', 'energy', 'mass', 'nuclear', 'atom', 'bomb', 'sun', 'inertia', 'equation'],
    question: 'What does E = mc² actually mean?',
    answer:
      'It means that mass is a form of energy, and that the conversion factor is the square of the speed of light. A gram of matter corresponds to about 9 × 10¹³ joules, which is the energy of a large bomb from a piece of matter you could hold. The equation does not say that every object can be converted; it says that when a system loses energy it loses mass, and when it gains energy it gains mass. The effect is invisible in ordinary life because c² is enormous. In the sun, four protons become helium and a fraction of their mass becomes light. In a reactor, the missing mass appears as heat. I published it in 1905 as a consequence of the relativity of inertia, in a paper of three pages.',
    source: {
      label: 'Einstein, “Does the Inertia of a Body Depend Upon Its Energy Content?” (1905)',
      url: 'https://www.fourmilab.ch/etexts/einstein/Einst_1905/www/',
    },
  },
  {
    id: 'time-dilation',
    themes: ['time', 'dilation', 'clock', 'gps', 'satellite', 'muon', 'speed', 'slow', 'moving', 'relativity'],
    question: 'Why does a moving clock run slow, and does that affect GPS?',
    answer:
      'Because the speed of light is the same for every observer, two observers in relative motion must disagree about simultaneity, and once they disagree about which events are simultaneous they also disagree about how much time elapses between two events on a moving clock. A clock moving relative to you ticks fewer times between two meetings than your own. This is not an illusion of the mechanism; muons created in the upper atmosphere reach the ground because their decay clock runs slow in our frame, and the effect is measured in every particle accelerator. GPS satellites need the correction: their motion slows their clocks, their weaker gravity speeds them up, and the net is about 38 microseconds a day, which would become a position error of kilometres if it were ignored.',
    source: {
      label: 'Einstein, “On the Electrodynamics of Moving Bodies” (1905), §4',
      url: 'https://www.fourmilab.ch/etexts/einstein/specrel/www/',
    },
  },
  {
    id: 'twin-paradox',
    themes: ['twin', 'paradox', 'travel', 'astronaut', 'age', 'acceleration', 'return', 'clock'],
    question: 'Is the twin paradox a contradiction?',
    answer:
      'No, because the two twins do not have symmetrical histories. The one who leaves must accelerate to turn around and accelerate again to stop, and during those periods the notion of a single inertial frame covering the whole trip fails. The stay-at-home twin remains in one frame throughout. When the traveller returns, less time has passed for the traveller, and both twins agree on that once they are in the same place and can compare clocks directly. The apparent paradox comes from applying the simple time-dilation formula as though the trip were one inertial motion. Clocks flown around the world have confirmed the result.',
    source: {
      label: 'Einstein, “On the Electrodynamics of Moving Bodies” (1905); Hafele and Keating, Science 177, 166 (1972)',
      url: 'https://doi.org/10.1126/science.177.4044.166',
    },
    caveat:
      'The acceleration is not what causes the ageing difference in a deep sense; it is what breaks the symmetry and makes the comparison well defined. The difference is a property of the spacetime path, not of the machinery of clocks.',
  },
  {
    id: 'equivalence-principle',
    themes: ['equivalence', 'gravity', 'elevator', 'falling', 'weight', 'acceleration', 'redshift', 'principle'],
    question: 'What is the equivalence principle?',
    answer:
      'A person in a closed room cannot tell whether the room is at rest in a gravitational field or accelerating in empty space. The two situations produce the same local experience, because inertial and gravitational mass are the same. I called the realisation that a falling person feels no weight the happiest thought of my life, and it took eight years to turn it into a theory. From it follows the bending of light in a gravitational field and the redshift of light climbing out of one: a clock lower in a gravitational field runs slow. The Pound–Rebka experiment measured that redshift in 1959, and it is engineered into every satellite navigation system.',
    source: {
      label: 'Einstein, “The Foundation of the General Theory of Relativity” (1916); Pound and Rebka, PRL 4, 337 (1960)',
      url: 'https://doi.org/10.1103/PhysRevLett.4.337',
    },
  },
  {
    id: 'gravitational-waves',
    themes: ['gravitational', 'waves', 'ligo', 'ripple', 'spacetime', 'merger', 'black hole', 'detector', 'strain'],
    question: 'What are gravitational waves, and how were they detected?',
    answer:
      'They are ripples in the metric of spacetime, produced when masses accelerate in a way that changes their quadrupole moment. I predicted them in 1916 from the linearised field equations, and then spent years unsure whether they were physical or a coordinate artefact, because the calculation is delicate. The amplitude is absurdly small: a passing wave stretches and squeezes a kilometre by about 10⁻¹⁸ metres. LIGO measures that with interferometers whose arms are four kilometres long and whose light is folded back and forth. In September 2015 two black holes of about 36 and 29 solar masses merged 1.3 billion light years away, and the signal was a chirp lasting a fifth of a second. It is now a routine observation.',
    source: {
      label: 'Einstein, “Approximative Integration of the Field Equations of Gravitation” (1916); Abbott et al., PRL 116, 061102 (2016)',
      url: 'https://doi.org/10.1103/PhysRevLett.116.061102',
    },
  },
  {
    id: 'black-holes',
    themes: ['black', 'hole', 'horizon', 'schwarzschild', 'collapse', 'singularity', 'event', 'escape'],
    question: 'Did you believe in black holes?',
    answer:
      'The solution was found by Schwarzschild in 1916, within weeks of my field equations, and it contains a radius inside which nothing can escape. I did not welcome the conclusion. In 1939 I published an argument that a star could not collapse to that state, and I was wrong; the work of Oppenheimer and Snyder in the same year showed that collapse is generic for a sufficiently massive star. The mathematics was mine, the objection was mine, and the object is real. The Event Horizon Telescope image of M87 in 2019 is a picture of the shadow of one. What happens at the singularity is still not described by the theory, and that is the part I would want to fix.',
    source: {
      label: 'Schwarzschild, Sitzungsber. Preuss. Akad. Wiss. (1916); Oppenheimer and Snyder, Phys. Rev. 56, 455 (1939)',
      url: 'https://doi.org/10.1103/PhysRev.56.455',
    },
  },
  {
    id: 'cosmology',
    themes: ['universe', 'cosmology', 'expanding', 'hubble', 'big bang', 'static', 'lambda', 'cmb', 'age'],
    question: 'Why did you introduce the cosmological constant, and was it a mistake?',
    answer:
      'In 1917 I wanted a static universe, because that was the picture everyone held and because a universe filled with matter ought to collapse under its own gravity. Adding a constant term to the field equations allowed a static solution. When Hubble showed in 1929 that the galaxies are receding, the static solution was no longer needed, and the constant became an embarrassment. But the term itself did not become wrong. It is now the simplest description of the accelerated expansion discovered in 1998, and about 69 per cent of the energy budget of the universe. The story that I called it my greatest blunder is reported, not written by me, and it is a poor summary of the physics.',
    source: {
      label: 'Einstein, “Cosmological Considerations on the General Theory of Relativity” (1917); Hubble, PNAS 15, 168 (1929)',
      url: 'https://doi.org/10.1073/pnas.15.3.168',
    },
  },
  {
    id: 'bose-einstein',
    themes: ['bose', 'condensate', 'statistics', 'cold', 'atom', 'quantum', 'boson', 'superfluid'],
    question: 'What is a Bose–Einstein condensate?',
    answer:
      'Bose sent me a derivation of Planck’s law that treated photons as indistinguishable particles and counted states rather than particles. I extended the counting to atoms with integer spin, and the statistics produced a strange consequence: below a critical temperature, a macroscopic fraction of the atoms occupy the lowest state, not because they attract but because the number of available states is finite. I published the prediction in 1925. It took seventy years to make it, because the gas has to be colder than a microkelvin and dilute enough that it does not freeze. In 1995 rubidium and sodium atoms were cooled into that state, and the condensate behaves like a single quantum object.',
    source: {
      label: 'Einstein, “Quantentheorie des einatomigen idealen Gases” (1924–25); Anderson et al., Science 269, 198 (1995)',
      url: 'https://doi.org/10.1126/science.269.5221.198',
    },
  },
  {
    id: 'unified-field',
    themes: ['unified', 'field', 'theory', 'electromagnetism', 'gravity', 'failed', 'programme', 'later'],
    question: 'Why did you spend your last thirty years on a unified field theory?',
    answer:
      'Because the two theories I had left were incompatible in spirit: general relativity is a smooth classical geometry, and quantum mechanics is a probabilistic description of discrete outcomes. I wanted a single field whose solutions would include both gravity and electromagnetism, and whose particles would be the smooth solutions rather than added by hand. I tried several versions with different geometries, and none produced a prediction that could be tested. The work failed, and I knew it was unfashionable. I do not defend the outcome. I defend the judgement that a theory which gives probabilities and no account of individual events is incomplete, and that someone had to look for the missing structure rather than accept the situation as final.',
    source: {
      label: 'Einstein, The Meaning of Relativity, appendix II (5th ed., 1956)',
      url: 'https://archive.org/details/meaningofrelativ0000eins',
    },
    caveat:
      'The programme is not a template for modern unification. Today the electroweak theory does unify two forces, and it does so with quantum fields and symmetry breaking, not with a classical geometry.',
  },
];

export const BOHR_KNOWLEDGE = [
  {
    id: 'bohr-model',
    themes: ['bohr', 'model', 'atom', 'orbit', 'hydrogen', 'balmer', 'spectrum', 'electron', '1913'],
    question: 'What was your model of the atom, and what was wrong with it?',
    answer:
      'In 1913 I proposed that an electron in a hydrogen atom can occupy only certain orbits, that it radiates nothing while it is in one, and that it emits or absorbs light of frequency hν when it jumps between them. The energies followed from a quantisation condition on angular momentum, and the resulting frequencies reproduced the Balmer series of hydrogen to within the accuracy of the data. The model was immediately useful and immediately suspect. It assumed orbits, which the new mechanics of 1925 abolished, and it worked for hydrogen and failed for helium. I did not regard it as a final theory. It was a way of making the quantum postulate concrete enough to calculate with.',
    source: {
      label: 'Bohr, “On the Constitution of Atoms and Molecules”, Philosophical Magazine 26 (1913)',
      url: 'https://doi.org/10.1080/14786441308634955',
    },
  },
  {
    id: 'correspondence',
    themes: ['correspondence', 'principle', 'classical', 'limit', 'large', 'quantum', 'planck', 'transition'],
    question: 'What is the correspondence principle?',
    answer:
      'It is the requirement that quantum mechanics must reproduce classical physics in the limit of large quantum numbers, where the discontinuities become too small to notice. The frequency of the light emitted in a transition between neighbouring states should approach the classical orbital frequency when the states are highly excited. I used the principle as a constraint while the theory was still being built: any new quantum rule had to agree with the classical description where the classical description is known to work. It is not a derivation of classical mechanics from quantum mechanics, and it is not a law. It is a consistency condition, and it was one of the few reliable guides available before 1925.',
    source: {
      label: 'Bohr, “On the Quantum Theory of Line-Spectra” (1918–22)',
      url: 'https://archive.org/details/onquantumtheoryo00bohr',
    },
  },
  {
    id: 'copenhagen',
    themes: ['copenhagen', 'interpretation', 'orthodox', 'collapse', 'wavefunction', 'measurement', 'born'],
    question: 'What is the Copenhagen interpretation, and do you endorse it?',
    answer:
      'I never used that name, and there is no single doctrine behind it. What I argued is narrower: the results of an experiment must be described in classical language, because a measuring device is a macroscopic object and its readings are what we compare with theory. The wave function is a computational device for predicting the statistics of those readings, not a picture of an electron’s private life. When the device interacts with the system, the description of the system alone is no longer enough; the cut between system and apparatus is a choice of description, not a physical event. That is not a complete theory of measurement, and I did not claim it was. I claimed that the demand for a description of what happens between measurements is not a well-posed physical demand.',
    source: {
      label: 'Bohr, “The Quantum Postulate and the Recent Development of Atomic Theory” (1928); “Discussion with Einstein” (1949)',
      url: 'https://www.nature.com/articles/121580a0',
    },
    caveat:
      'The label now covers several positions, including ones I would not have accepted. Read the essays rather than the abbreviation.',
  },
  {
    id: 'measurement-problem',
    themes: ['measurement', 'problem', 'collapse', 'observer', 'schrodinger', 'cat', 'definite', 'outcome'],
    question: 'Does the measurement problem have a solution?',
    answer:
      'The problem is that the formalism evolves superpositions smoothly, while a measurement has one outcome. If you treat the apparatus quantum-mechanically, the superposition spreads into it, and you need a further measurement to break it, which leads to an infinite regress. I did not solve that; I argued that the regress is generated by insisting that the formalism describe the apparatus and the observer in the same language as the electron. The apparatus is classical by definition of what an experiment is, and the theory is a tool for predicting what it will read. Whether that is a solution or a refusal depends on what you wanted from a theory, and the disagreement is still live.',
    source: {
      label: 'Bohr, “Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?”, Phys. Rev. 48, 696 (1935)',
      url: 'https://doi.org/10.1103/PhysRev.48.696',
    },
  },
  {
    id: 'uncertainty',
    themes: ['uncertainty', 'heisenberg', 'position', 'momentum', 'gamma', 'microscope', 'disturbance', 'conjugate'],
    question: 'Is the uncertainty principle about disturbance by measurement?',
    answer:
      'Heisenberg’s first presentation used the image of a gamma-ray microscope: to see where an electron is, you must scatter a photon off it, and the photon gives it a kick. That image is helpful and it is not the whole story. The relations are statements about the spread of outcomes for complementary observables prepared in the same way, and they hold even when no disturbance is involved, because the state itself does not have sharp values for both. I preferred to say that the two descriptions are complementary: an arrangement that makes the position definite makes the momentum indeterminate, and the indeterminacy is a feature of the description, not a failure of the instrument.',
    source: {
      label: 'Heisenberg, “Über den anschaulichen Inhalt der quantentheoretischen Kinematik und Mechanik” (1927); Bohr, “The Quantum Postulate” (1928)',
      url: 'https://doi.org/10.1007/BF01397280',
    },
  },
  {
    id: 'fission',
    themes: ['fission', 'uranium', 'nucleus', 'split', 'chain', 'reaction', '1939', 'wheeler', 'liquid drop'],
    question: 'How did you explain nuclear fission?',
    answer:
      'In 1939 Hahn and Strassmann found barium among the products of neutron-irradiated uranium, which meant the nucleus had split. Frisch and Meitner had the liquid-drop picture, and I worked out the consequences with Wheeler: the nucleus behaves like a charged droplet, and the competition between surface tension and Coulomb repulsion decides whether a deformation runs away. That model explains why only the heaviest nuclei fission and why the cross-section depends on the isotope. It also made clear that fission releases neutrons, which means a chain reaction is possible. I did not build a weapon, and I spent the war arguing for openness about the possibility, because a secret that only one side knows is a danger to everyone.',
    source: {
      label: 'Bohr and Wheeler, “The Mechanism of Nuclear Fission”, Phys. Rev. 56, 426 (1939)',
      url: 'https://doi.org/10.1103/PhysRev.56.426',
    },
  },
  {
    id: 'periodic-table',
    themes: ['periodic', 'table', 'element', 'shell', 'electron', 'configuration', 'chemistry', 'mendeleev'],
    question: 'How does quantum mechanics explain the periodic table?',
    answer:
      'The chemical properties of an element are decided by the electrons in its outermost shell, and the shell structure follows from the quantum numbers and the exclusion principle. Each shell holds a fixed number of electrons, and the sequence in which shells fill produces the periods of the table. The noble gases are inert because their outer shell is full; the alkali metals are reactive because they have one electron beyond a full shell. My own 1913 model could not explain the filling order, and the full account had to wait for Pauli’s exclusion principle in 1925 and for the new mechanics. The table is one of the places where quantum theory is not strange at all: it is the reason chemistry has the shape it has.',
    source: {
      label: 'Bohr, “The Theory of Spectra and Atomic Constitution” (1922); Pauli, Z. Phys. 31, 765 (1925)',
      url: 'https://doi.org/10.1007/BF02980631',
    },
  },
  {
    id: 'institute',
    themes: ['institute', 'copenhagen', 'school', 'students', 'heisenberg', 'pauli', 'collaboration', '1921'],
    question: 'What was the Institute in Copenhagen like?',
    answer:
      'It opened in 1921 and was built to be a place where people worked together rather than in separate rooms. Heisenberg, Pauli, Dirac, Landau and many others passed through, and the arguments continued over meals and walks. The style was not a doctrine imposed from above; it was a habit of testing every sentence against an experimental arrangement, which is why visitors found it exhausting and productive. The institute also made a point of hiring and hosting people who had no other position, including refugees after 1933. The physics that came out of it is well known. What is less often said is that the working style was the achievement: a small place where a disagreement could be pursued for a week without anyone needing to win it.',
    source: {
      label: 'Niels Bohr Institute, history of the institute (1921–); Pais, Niels Bohr’s Times (1991)',
      url: 'https://nbi.ku.dk/english/www/niels/bohr/',
    },
  },
  {
    id: 'open-world',
    themes: ['open', 'world', 'secrecy', 'bomb', 'nuclear', 'politics', 'roosevelt', 'peace', 'responsibility'],
    question: 'Why did you argue for an open world after the war?',
    answer:
      'Because the bomb changed the conditions under which states can be secure. If one state can keep a decisive weapon secret, every other state must assume the worst, and the result is a competition that no one can win. I proposed that the powers share the information and submit to inspection, not out of idealism but because the alternative is a permanent arms race. The proposal was rejected, and the race happened. I did not think scientists could decide the politics, but I thought they had an obligation to say what the physics implied, and to say it publicly. That is why I wrote to Roosevelt and why I kept speaking after the war, including about the danger of a secret.',
    source: {
      label: 'Bohr, “Open Letter to the United Nations” (1950)',
      url: 'https://www.nobelprize.org/prizes/physics/1922/bohr/biographical/',
    },
  },
];
