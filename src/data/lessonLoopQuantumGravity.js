export const DEEP_ADVANCED_M = {
  id: 'extra-advanced-physics-m',
  title: 'Advanced Physics: Loop Quantum Gravity',
  intro:
    'A theory in which space itself is woven from discrete threads of quantum geometry.',
  topics: [
    {
      id: 'loop-quantum-gravity',
      title: 'Loop Quantum Gravity',
      kicker: 'Advanced Physics',
      minutes: 22,
      reviewed: false,
      story:
        'In 1986, Abhay Ashtekar at Syracuse University rewrote the equations of general relativity in a new set of variables. The metric of space gave way to a connection and a conjugate electric field, variables closer to what particle physicists use for gauge theories. The change looked technical, but it opened a door. Carlo Rovelli and Lee Smolin, and independently Ted Jacobson and Amitaba, found that the natural quantum states of this connection were loops, not point particles. Space became a network. Each edge carries a quantum of area, like a thread in a fabric, and the nodes where threads meet carry quanta of volume. The Planck length stopped being a mathematical scale and became the smallest possible step of space. Thirty-five years on, loop quantum gravity is one of the leading programmes in [[quantum gravity]], though it has made no prediction yet that an experiment can test.',
      sections: [
        {
          heading: 'Background independence and the gauge idea',
          body:
            'Most physics happens on a background stage. Quantum field theory in flat space assumes a fixed Minkowski geometry, and particles are excitations on top of it. Gravity is different because the geometry is itself dynamical. A quantum theory of gravity must be [[background independent|background independence]], meaning it should describe the geometry without assuming a pre-existing one. This is the central demand of [[loop quantum gravity]].\n\nIn the canonical picture, [[spacetime]] is split into spatial slices with the three-metric q_ab and its conjugate momentum. Ashtekar introduced instead a densitised triad E^a_i, related to the spatial metric, and a connection A_a^i whose curvature encodes the gravitational field. The pair resembles the electric field and vector potential of electromagnetism, but the gauge group is SU(2), the same group that describes spin. The constraints of general relativity become a Gauss law (gauge invariance), a diffeomorphism constraint (spatial coordinate invariance) and a Hamiltonian constraint (evolution). The theory is complex and constrained, but the variables make it look like a gauge theory, and gauge theories know how to be quantised.',
        },
        {
          heading: 'Spin networks: the atoms of space',
          body:
            'The quantum states constructed from these variables are called [[spin networks|spin network]]. A spin network is a graph embedded in space, with edges labelled by half-integers representing spin, and nodes where edges meet with labels that satisfy the rules for combining angular momentum. A single edge of spin j in Planck units carries an area that takes discrete values: A = 8 pi gamma l_P squared times sqrt(j (j + 1)), schematically, with details depending on conventions. Here l_P = 1.62 times 10^-35 metres is the Planck length and gamma is the Immirzi parameter, a free constant that can be fixed by matching black hole entropy counting.\n\nBecause the spectrum is discrete, area and volume cannot take arbitrary values. The minimum nonzero area, for the smallest allowed spin assignment, is of order the Planck area times a numerical factor. Space is not a smooth continuum at that scale but a foam of quanta. This is the most distinctive claim of loop quantum gravity: geometry is quantised in the same way that energy levels in an atom are quantised. The discreteness may explain why the big bang singularity is avoided and may leave a subtle signature in the cosmic microwave background, though no confirmed signal exists.',
        },
        {
          heading: 'Worked example: the size of one quantum of area',
          body:
            'The Planck length squared is l_P squared = G hbar / c^3 = 2.61 times 10^-70 square metres. The area gap in loop quantum gravity, using the smallest spin j = 1/2 and the standard Immirzi parameter fixed by black hole entropy, is often quoted as A_min = 4 pi sqrt(3) gamma l_P squared. Taking gamma = 0.2375, the numerical factor is 4 times 3.1416 times 1.732 times 0.2375 = 5.17.\n\nMultiplying by 2.61 times 10^-70 square metres gives 1.35 times 10^-69 square metres. That is absurdly small. A square metre contains about 1 / (1.35 times 10^-69) = 7.4 times 10^68 such patches, and a hydrogen atom cross-section of about 10^-20 square metres would hold some 10^48 patches. The discreteness is utterly irrelevant for ordinary matter and only matters where curvature reaches the [[planck scale|Planck scale]], near black hole singularities or the beginning of the universe.\n\nThis is also the main problem for testing the theory. Any effect of spacetime granularity on light propagation from distant gamma-ray bursts is suppressed by at least one power of the ratio of photon energy to Planck energy, which is smaller than 10^-17 for observable gamma rays. Some models predict accumulation over billions of light years, but calculations show the effect is far below detectability in standard loop quantum gravity. Claims of time delays in Fermi data were scrutinised and did not hold up as a test of the theory.',
        },
        {
          heading: 'Spin foams and the path integral',
          body:
            'Hamiltonian loop quantum gravity describes states on a spatial slice. To get a history, Rovelli, Reisenberger, Baez and others introduced [[spin foams|spin foam]], a two-dimensional complex whose slices are spin networks. A spin foam can be pictured as a Feynman diagram for spacetime: edges and faces carry spin labels, and amplitudes are summed over labels to give a transition amplitude or a partition function. The idea is to avoid a background time by defining a sum over histories directly.\n\nModern models include the Barrett-Crane model and the EPRL model, named after Engle, Pereira, Rovelli and Livine, which impose simplicity constraints so that the foam reduces to general relativity in the classical limit. Whether these models have the correct low-energy limit, with massless gravitons and Newtonian gravity, is still being checked. A surprising connection with group field theory and tensor models has grown, because spin foams can be rewritten as Feynman diagrams of a field theory on groups. This has become a small industry in mathematical physics.\n\nIn loop quantum cosmology, a symmetry-reduced version of the full theory, the big bang is replaced by a bounce. Ashtekar, Pawlowski and Singh showed in 2006 that the quantum equations avoid the singularity and connect a contracting branch to an expanding one. The model predicts a maximum density of about 0.41 times the Planck density, around 10^94 kilograms per cubic metre, far above nuclear density but finite. It is a striking result, although derived in a simplified setting, and it remains to be seen whether it survives in the full theory.',
        },
        {
          heading: 'Black holes and entropy',
          body:
            'Black hole thermodynamics was one of the first places where loop quantum gravity made contact with known physics. In 1996, Rovelli and, independently, Ashtekar with John Baez and Kirill Krasnov, counted the spin network states of a black hole horizon with fixed area. The number of states grew exponentially with area, matching the [[bekenstein-hawking entropy|Bekenstein-Hawking entropy]] formula S = k c cubed A / (4 G hbar), provided the Immirzi parameter gamma was set to a specific value, about 0.2375. This was a genuine success: a microscopic count of horizon degrees of freedom gave the right area law and fixed a free parameter.\n\nHowever, the value of gamma depends on details, and later work showed that different choices of gauge group or matter content change the required value. The success is therefore suggestive rather than conclusive. The theory also gives a picture of the black hole interior as a region where geometry bounces rather than ending in a singularity, an idea studied under the name loop black holes. Whether the information that falls in is eventually returned, as quantum mechanics requires, is still debated, and a complete derivation of Hawking radiation from loop quantum gravity does not exist. The holographic principle is built into the boundary-counting methods, but a full understanding of the black hole information paradox remains open.',
        },
        {
          heading: 'The hard problems',
          body:
            'Loop quantum gravity has several unresolved difficulties. First, the Hamiltonian constraint is hard to solve, and the physical inner product, the definition of probabilities, is not settled. Second, it is not clear that the theory recovers general relativity plus a graviton in the low-energy limit. Showing this would require a coherent semi-classical analysis, and progress is slow. Third, the theory does not include matter in an obvious way. Coupling fermions and gauge bosons to the spin network is possible, but whether the standard model emerges or must be added by hand is unknown.\n\nFourth, there is the question of the cosmological constant. The theory as usually formulated does not explain why the vacuum energy is small; attempts to include a positive cosmological constant use Chern-Simons terms and quantum group deformations, which are technical and not fully understood. Fifth, and most importantly for many physicists, the theory has not produced a single confirmed experimental prediction. Its advocates argue that this is true of all quantum gravity approaches, since the relevant energies are 10^19 gigaelectronvolts, far beyond any collider. Critics, including some string theorists, argue that the lack of a clear route to low-energy physics and the absence of a unified framework for matter are serious weaknesses.\n\nSupporters reply that the theory is a young field, that background independence is a non-negotiable constraint, and that steady progress on black hole entropy, quantum cosmology and the mathematical structure of quantum geometry is real progress. They also note that loop quantum gravity made space discrete instead of assuming it, which is a conceptual gain even before any experiment.',
        },
        {
          heading: 'Where the field stands now',
          body:
            'Loop quantum gravity is a broad international community with annual conferences, dedicated journals and competing versions: the newer EPRL spin foam models, group field theory, the Lorentzian approach of Ashtekar and others, and the deformed quantum group approach of Majid, Fairbairn and others. Recent work looks at entanglement in spin networks, the emergence of emergent geometry from quantum states, and connections to the holographic principle through boundary Hilbert spaces. Some researchers, such as Bianchi and others, have studied how semiclassical geometry can emerge from highly quantum states.\n\nWhat has not changed is the central wager. General relativity is a theory of geometry, and a quantum version of it should quantise geometry itself rather than gravitons on a fixed stage. That wager leads to discrete area and volume, spin networks and spin foams, and the possibility of a bounce where classical physics predicts a singularity. Whether the wager is correct is an open question that only time, and perhaps some future cosmological observation, can settle. For a reader, the value of studying it is that it shows how the deepest assumptions of physics can be questioned in a precise mathematical way.',
        },
      ],
      connections: [
        'General relativity: loop quantum gravity quantises the geometry of general relativity directly.',
        'Black hole thermodynamics: counting spin network states reproduces the Bekenstein-Hawking entropy law.',
        'Cosmology: loop quantum cosmology replaces the big bang singularity with a bounce.',
      ],
      uncertainty:
        'The low-energy limit, the physical inner product and the coupling to matter are not fully established. No experimental signature has been confirmed.',
      career:
        'Theoretical physicists and mathematical physicists working on quantum gravity, black hole entropy and early-universe models.',
      sources: [
        { label: 'Wikipedia, "Loop quantum gravity"', url: 'https://en.wikipedia.org/wiki/Loop_quantum_gravity' },
        { label: 'Rovelli, "Loop Quantum Gravity", Living Reviews in Relativity (2008)', url: 'https://doi.org/10.12942/lrr-2008-5' },
        { label: 'Wikipedia, "Spin network"', url: 'https://en.wikipedia.org/wiki/Spin_network' },
      ],
    },
  ],
};
