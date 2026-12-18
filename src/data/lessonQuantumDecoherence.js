export const DEEP_ADVANCED_G = {
  id: 'extra-advanced-physics-g',
  title: 'Advanced Physics: Decoherence',
  intro:
    'Why quantum superpositions die in the open air, and how the environment hides the quantum world from us.',
  topics: [
    {
      id: 'quantum-decoherence',
      title: 'Quantum Decoherence',
      kicker: 'Advanced Physics',
      minutes: 20,
      reviewed: false,
      story:
        'In 1970, the German physicist Heinz-Dieter Zeh published a short and almost unread paper with an unfashionable claim. The mystery of quantum measurement, he argued, may not need new physics at the moment of measurement at all. Every real object sits in a bath of light, air and stray fields, and every one of those encounters carries a little information about where the object is. A [[superposition]] of two positions leaks that information into the surroundings within fantastically short times. The two branches stop [[interfering|interference]] because the environment has, in effect, looked. Zeh called the effect [[decoherence]]. In the 1980s Wojciech Zurek at Los Alamos turned the idea into a quantitative theory, and in the 1990s experiments with atoms in cavities watched superpositions fade exactly as predicted. Decoherence does not explain why one outcome appears. It explains why the quantum weirdness disappears so quickly that almost nobody notices it.',
      sections: [
        {
          heading: 'The density matrix, and what a lost off-diagonal means',
          body:
            'A pure quantum state is written as a [[wavefunction]], or more generally as a [[state vector]] in a [[hilbert space]]. When you do not know the state exactly, but hold a probability for each possibility, the bookkeeping object is the [[density matrix]]. For a two-state system, its diagonal entries are the probabilities of finding the system in each state, and its off-diagonal entries measure the [[coherence]] between them. An off-diagonal entry is what lets two paths interfere and produce fringes.\n\nNow couple the system to an environment with many degrees of freedom, such as a swarm of air molecules or a bath of cavity photons. The joint state starts as a product, then becomes [[entangled|entanglement]]. If you write only the density matrix of the system and trace out the environment, the off-diagonal entries shrink. In simple models they fall exponentially, as exp(-t / tau), where tau is the decoherence time. The diagonal entries do not change in these models. The system still has a 50 percent chance of being found in either position, but the two alternatives no longer interfere when they are brought back together. Classical-looking probability has replaced quantum amplitude.',
        },
        {
          heading: 'How the environment measures without knowing',
          body:
            'The environment does not have to be an observer with a notebook. A single air molecule that bounces off a dust grain leaves with a momentum that depends on where the grain was. Scatter a photon off an atom and the photon direction encodes the atom position, which is exactly the [[which-path information]] that destroys interference in a double-slit experiment. The more particles scatter, the more orthogonal the environmental states become, and the faster the off-diagonal terms vanish.\n\nThe theory names the states that survive this process. They are called pointer states, or more formally the result of [[environment-induced superselection]]. A pointer state is a state that the environment can continue to distinguish without disturbing it much, like a compass needle that settles to north while vibrations die away. Position is usually robust for heavy objects, because collisions localise position and leave momentum uncertain. Energy eigenstates are robust for atoms in a weak radiation bath. This is why macroscopically different states look classical, and superpositions of them are nowhere to be seen.',
        },
        {
          heading: 'Worked example: a fading pattern of fringes',
          body:
            'Take a two-slit experiment with a single particle in an equal superposition of two paths, and let the off-diagonal density matrix element be r. The intensity on the screen is I(x) = 1 + r cos(phi(x)) in suitable units, so the fringe visibility is simply r. Suppose the particle is an electron with r = 0.95 after one nanosecond, and the decoherence time is tau = 3.3 nanoseconds. After ten nanoseconds the coherence has fallen to exp(-10 / 3.3) = exp(-3.03) = 0.048. The fringes are now less than 5 percent deep and almost invisible against noise.\n\nThat number is why the double-slit experiment with electrons works only in a very clean vacuum. An electron in ordinary air loses coherence in a tiny fraction of a second because it scatters air molecules and thermal photons constantly. A dust grain a micrometre across carries about 10^9 atoms and feels millions of collisions per second in air, so any superposition of two positions dies in perhaps 10^-30 seconds or faster. Even in interplanetary space, scattered sunlight and microwave photons set a finite decoherence time. The universe is a very leaky box.',
        },
        {
          heading: 'The experiments that watched coherence die',
          body:
            'In 1996, a group led by Serge Haroche in Paris put a Rydberg atom in a superposition of two states, sent it through a superconducting cavity, and measured the resulting interference. By tuning the cavity to contain a controlled number of photons, they could make the atom entanglement with the field, and they watched the interference fringes shrink as the photon number rose. The pattern matched the predicted loss of coherence almost exactly. Haroche shared the 2012 Nobel Prize in Physics for this line of work, which also included counting photons without destroying them.\n\nOther experiments followed. Matter-wave interferometry with molecules as large as 60 or even 2,000 atoms, led by Anton Zeilinger and Markus Arndt, shows interference surviving for a few milliseconds when the environment is carefully emptied, and fading rapidly when gas pressure rises. Cavity optomechanics pushes a micrometre-scale drum into a superposition and measures its coherence time. Everywhere the rule holds: coherence fades at a rate set by the coupling to the surroundings, and the theory predicts the rate.',
        },
        {
          heading: 'Why the disappearance is not a measurement in itself',
          body:
            'A common mistake is to say that decoherence explains the collapse. It does not. The joint system and environment still obey the linear [[wavefunction]] equation, so the full state remains a superposition of two branches, one in which the outcome is A and one in which the outcome is B. Decoherence only makes the branches orthogonal in the environment. Why one branch is experienced, and why the [[born rule]] probabilities apply to it, belongs to the [[measurement problem]], which decoherence reframes but does not solve.\n\nThe practical value is enormous anyway. Decoherence tells us which question to ask: not what collapses the wave, but how a macroscopic system behaves when it is entangled with a hot, messy world. Zurek suggested that the universe itself selects a [[pointer state]] basis through this interaction, and that the classical approximation arises as a limiting case. Some researchers, including Zurek, argue that this explains the emergence of classical objectivity without adding any extra postulate. Others hold that it sharpens the puzzle of how to understand the resulting branches.',
        },
        {
          heading: 'Decoherence is the enemy of quantum computers',
          body:
            'A quantum bit stores its information in a fragile phase between two states. Any coupling to the neighborhood carries that phase away. Superconducting qubits must be cooled to millikelvin temperatures and shielded from infrared light and stray magnetic fields. Trapped ions sit in a vacuum better than one part in a trillion, and their motion is cooled with lasers. Even then, coherence times are measured in milliseconds to seconds for the best qubits, while a useful calculation needs millions of logic operations.\n\nThe response is [[quantum error correction]]. Instead of building one perfect qubit out of one physical system, engineers spread a logical qubit across many physical qubits and measure parity checks that detect errors without reading the stored value. Some errors are bit flips and some are phase flips, and decoherence causes both. In 2023 and 2024, experiments with surface codes on superconducting and trapped-ion processors demonstrated logical qubits whose error rate drops as the code grows, a landmark. Decoherence moved from a philosophical nuisance to a central engineering constraint.',
        },
        {
          heading: 'The deeper open question: what counts as classical?',
          body:
            'Decoherence depends on a split between system and environment, and different splits give different pictures. A full treatment in terms of [[decoherent histories]] avoids picking a moment of measurement and asks which sets of histories are consistent. This framework, developed by Griffiths, Omnes, Gell-Mann and Hartle, has its own subtle issues, especially when the number of possibilities becomes large.\n\nA related puzzle is that the universe began in a low-entropy state, which is why the arrow of time points forward at all. Some physicists, including Zeh, suspect that the same initial condition that made the early universe smooth is responsible for the classical look of the world today. Others study how decoherence works when the environment is not Markovian, when it remembers past interactions, as in many real solids and biological systems. Research on exciton coherence in photosynthesis, once claimed as evidence of quantum biology, has largely turned out to be consistent with classical energy transfer plus short-lived electronic coherence, a caution against over-reading beautiful data.\n\nWhat stands is a robust piece of physics: open quantum systems lose phase information at calculable rates, the environment selects a preferred set of states, and the resulting world looks classical for a very good reason. The quantum world did not stop being strange. It just stopped advertising itself.',
        },
      ],
      connections: [
        'Quantum measurement: decoherence explains the loss of interference, while the selection of one outcome remains the measurement problem.',
        'Quantum computing: error correction exists because qubits inevitably entangle with their surroundings.',
        'Statistical mechanics: the same physics links the arrow of time, entropy and the classical appearance of the world.',
      ],
      uncertainty:
        'Decoherence rates and pointer-state selection are well tested. Whether decoherence alone solves the measurement problem, and how to derive Born rule probabilities, are still debated.',
      career:
        'Quantum hardware engineers, atomic physicists and theorists in open quantum systems use decoherence models to design qubits and interpret experiments.',
      sources: [
        { label: 'Wikipedia, "Quantum decoherence"', url: 'https://en.wikipedia.org/wiki/Quantum_decoherence' },
        { label: 'Stanford Encyclopedia of Philosophy, "The Role of Decoherence in Quantum Mechanics"', url: 'https://plato.stanford.edu/entries/qm-decoherence/' },
        { label: 'Schlosshauer, "Decoherence, the measurement problem, and interpretations of quantum mechanics", Rev. Mod. Phys. 76 (2005)', url: 'https://doi.org/10.1103/RevModPhys.76.1267' },
      ],
    },
  ],
};
