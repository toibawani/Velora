export const DEEP_ADVANCED_W = {
  id: 'extra-advanced-physics-w',
  title: 'Advanced Physics: Emergent Spacetime',
  intro:
    'Space and time may not be basic. They may be a pattern woven from entanglement between quantum systems.',
  topics: [
    {
      id: 'emergent-spacetime',
      title: 'Emergent Spacetime',
      kicker: 'Advanced Physics',
      minutes: 22,
      reviewed: false,
      story:
        'In 2009, Mark Van Raamsdonk at the University of British Columbia asked a deceptively simple question in a paper called Building up spacetime with quantum entanglement. Take two copies of a quantum field theory in a highly entangled state, the thermofield double, and ask what geometry they describe. In the gravity dual, the answer is a wormhole connecting two regions. Now reduce the entanglement between the two halves. The wormhole thins, and at zero entanglement the two regions disconnect and space tears apart. Van Raamsdonk concluded that spacetime may be a way of keeping track of which quantum degrees of freedom are entangled with which. The idea, called [[emergent spacetime]], is now central to [[quantum gravity]]. It says that geometry is not the stage on which quantum physics happens. Geometry is a pattern inside quantum physics.',
      sections: [
        {
          heading: 'The clues: area, entropy and entanglement',
          body:
            'The [[holographic principle]] started with black holes. The entropy of a black hole is proportional to the area of its event horizon, not to its volume, with one quarter of a Planck area per unit of entropy in natural units. In 1993, Jacob Bekenstein and others had already linked horizon area to information, and Gerard t Hooft and Leonard Susskind turned this into a general principle: the information in a region of space is bounded by its boundary. In 1997, Juan Maldacena discovered [[ads/cft|AdS/CFT]], a precise duality between gravity in anti-de Sitter space and a quantum field theory on its boundary.\n\nIn AdS/CFT, the area of a surface in the bulk is related to the entanglement entropy of the boundary. The Ryu-Takayanagi formula, proposed in 2006 by Shinsei Ryu and Tadashi Takayanagi, says that the entanglement entropy of a boundary region equals the area of the minimal bulk surface ending on the boundary, divided by four times Newton constant in the appropriate units. This is the same area law as black hole entropy, generalised to arbitrary regions. It strongly suggests that the geometry of the bulk is encoded in the pattern of quantum entanglement on the boundary. Take entanglement away, and the bulk geometry disappears.',
        },
        {
          heading: 'From entanglement to geometry',
          body:
            'The proposal is that in any holographic theory, the connectivity of space is related to [[entanglement entropy]]. Van Raamsdonk argued that the boundary density matrix determines the bulk semiclassical geometry, at least in a coarse-grained sense. Remove enough entanglement between two boundary regions, and a bulk region disconnects from them. This explains why the black hole interior is smooth: the horizon entanglement is enormous, so the geometry behind it is vast. It also explains the [[ER = EPR|er = epr]] conjecture in the same framework, since an entangled pair of black holes is connected by a wormhole, and the wormhole is the geometric expression of the entanglement.\n\nThe connection is not just qualitative. In 2014, Nima Lashkari, Michael McDermott and Mark Van Raamsdonk showed how the equations of motion for the bulk geometry follow from the first law of entanglement thermodynamics in the boundary theory. If you know the modular Hamiltonian of a region, you can compute its contribution to the bulk dynamics. In 2015, work by Aitor Lewkowycz and Maldacena and others extended the relation to black hole interiors. The picture that emerged is that spacetime is a coarse-grained description of entanglement, with the Einstein equations emerging as a thermodynamic equation of state for entanglement, an idea also explored by Ted Jacobson in 1995.',
        },
        {
          heading: 'Worked example: how many bits hold one square metre of space?',
          body:
            'The maximum number of bits in a region is about one bit per four Planck areas, as the [[bekenstein bound]] implies for a black hole. To see the scale, take one square metre of area and divide by four times the Planck area. The Planck length squared is l_P squared = 2.61 times 10^-70 square metres. Four times that is 1.044 times 10^-69 square metres. Dividing one square metre by this gives 9.58 times 10^68, and dividing by ln 2 to convert nats to bits gives about 1.38 times 10^69 bits.\n\nSo a single square metre of holographic boundary can hold at most about 10^69 bits. A sphere the size of the observable universe, with radius 4.4 times 10^26 metres and area 4 pi R squared = 2.4 times 10^54 square metres, would hold at most about 3 times 10^123 bits. That is the highest information capacity of the observable universe in the holographic picture, and it is finite. For comparison, the estimated number of atoms in the observable universe is around 10^80, and the entropy of the cosmic microwave background is about 10^89 k_B, which is far below the holographic maximum. The bound is enormous, but finite, and it ties information directly to area.',
        },
        {
          heading: 'Tensor networks: geometry from qubits',
          body:
            'A concrete model of emergent geometry comes from [[tensor networks|tensor network]]. In a quantum many-body system, the ground state of a gapped local Hamiltonian obeys an area law for entanglement, so its wavefunction can be represented efficiently by a network of tensors. The multi-scale entanglement renormalisation ansatz, or MERA, introduced by Guifre Vidal in 2007, is a network with a hyperbolic structure. The hyperbolic geometry of the tensor network matches the hyperbolic geometry of anti-de Sitter space. Brian Swingle and others proposed in 2012 that MERA is a discretisation of AdS/CFT, with the tensor network size corresponding to the bulk radial direction.\n\nIn 2015, Fernando Pastawski, Beni Yoshida, Daniel Harlow and John Preskill constructed holographic quantum error-correcting codes, networks of perfect tensors that are simultaneously error-correcting codes for the boundary and discrete geometries in the bulk. Their construction explains why bulk information is protected from local boundary errors and how the bulk interior can be reconstructed from the boundary. It connects the holographic principle to [[quantum error correction]], a link that has become one of the most active areas in quantum gravity. Tensor networks, quantum codes and geometry are now studied as different languages for the same structure.',
        },
        {
          heading: 'Other routes to emergent spacetime',
          body:
            'Several other approaches start from different assumptions. Loop quantum gravity quantises the connection directly and finds discrete spin networks; spacetime emerges from the large-scale limit of these networks. Causal dynamical triangulation builds spacetime from simplices and sums over causal triangulations, obtaining four-dimensional de Sitter geometry in simulations. Causal set theory, proposed by Luca Bombelli, Joe Henson and Rafael Sorkin in 1987, takes causal order as fundamental and derives spacetime geometry from a discrete partial order of events. Asymptotic safety treats the metric as fundamental but finds a non-trivial fixed point at high energies where the theory becomes predictive. String theory, through AdS/CFT and matrix models, gives the most concrete examples of emergent geometry, though mostly in anti-de Sitter space.\n\nThere are also proposals in which gravity is emergent from thermodynamics, such as Erik Verlinde 2011 entropic gravity, and proposals from quantum information such as the it from bit idea of John Wheeler. These vary in rigour. Verlinde argued that gravity is an emergent force driven by entropy changes, but the claim that it reproduces galaxy rotation without dark matter is not accepted. Wheeler motto anticipated the modern field by decades but was not a theory. The challenge is to turn the intuition that spacetime is emergent into a precise, predictive framework.',
        },
        {
          heading: 'The problems and the criticisms',
          body:
            'Emergent spacetime faces hard questions. First, most precise results are in AdS space, which has a negative cosmological constant, while our universe has a small positive one. De Sitter holography is much less understood, and the existence of holographic descriptions for de Sitter space is debated. Second, the relation between entanglement and geometry is mostly understood at the level of semiclassical geometry. Identifying the exact microscopic degrees of freedom, and showing that a generic quantum state produces a smooth classical spacetime, is not achieved. Third, the emergent picture faces the problem of reconstructing local physics: if spacetime is emergent from entanglement, why do local quantum field theories work so well at low energies, with Lorentz invariance and a fixed number of dimensions? Some proposed emergent models deform Lorentz invariance at high energies and are tightly constrained by observations of gamma-ray bursts.\n\nFourth, there is a conceptual circle. Holography uses the language of boundary quantum field theory placed in a fixed spacetime. If spacetime itself is emergent, where does the boundary theory live? In AdS/CFT, the boundary is part of the fixed asymptotic geometry, so the duality does not explain the emergence of that geometry. For de Sitter or flat space, there is no known dual in the same sense. These are genuine open issues, not mere technicalities.',
        },
        {
          heading: 'Why the idea keeps growing',
          body:
            'Despite the gaps, the entanglement-first view has organised a huge amount of research. It has produced the Ryu-Takayanagi formula, the ER = EPR conjecture, holographic codes, the island formula for black hole entropy, and new ways to compute entropy in strongly coupled systems. It connects quantum information, condensed matter and quantum gravity in a single language. The observation that spacetime can emerge from a quantum circuit, and that a black hole can be described as a quantum error-correcting code, would have seemed wild twenty years ago and is now a standard tool.\n\nFor a reader, the core claim is simple. Geometry is a coarse-grained way of describing how quantum systems share information. When two systems are entangled, they are connected; when the entanglement dies, the connection dies. The details, the exact dictionary between entanglement and curvature, and the right setting for our universe, are the frontier. Whether or not string theory is the final theory, the lesson from AdS/CFT is that space and time are likely not fundamental. They are what entanglement looks like from the inside.',
        },
      ],
      connections: [
        'Holography: AdS/CFT is the precise setting where bulk geometry is dual to boundary entanglement.',
        'Quantum information: tensor networks and quantum error correction explain how geometry is encoded.',
        'Quantum gravity: loop quantum gravity, causal sets and causal dynamical triangulation each propose a different microscopic origin for spacetime.',
      ],
      uncertainty:
        'The entanglement-geometry link is established in special holographic settings. A general, non-perturbative and de Sitter description of emergent spacetime does not yet exist.',
      career:
        'Quantum gravity theorists, string theorists, quantum information researchers and mathematical physicists working on holography and tensor networks.',
      sources: [
        { label: 'Wikipedia, "Entropic gravity" and emergent gravity background', url: 'https://en.wikipedia.org/wiki/Entropic_gravity' },
        { label: 'Van Raamsdonk, "Building up spacetime with quantum entanglement", Gen. Rel. Grav. 42 (2010)', url: 'https://doi.org/10.1007/s10714-010-1034-0' },
        { label: 'Ryu and Takayanagi, "Holographic derivation of entanglement entropy from AdS/CFT", Phys. Rev. Lett. 96 (2006)', url: 'https://doi.org/10.1103/PhysRevLett.96.181602' },
      ],
    },
  ],
};
