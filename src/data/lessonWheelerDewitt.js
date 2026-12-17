export const DEEP_ADVANCED_L = {
  id: 'extra-advanced-physics-l',
  title: 'Advanced Physics: The Wheeler-DeWitt Equation',
  intro:
    'An equation for the quantum state of the whole universe, in which time does not appear.',
  topics: [
    {
      id: 'the-wheeler-dewitt-equation',
      title: 'The Wheeler-DeWitt Equation',
      kicker: 'Advanced Physics',
      minutes: 22,
      reviewed: false,
      story:
        'In 1967, John Wheeler and Bryce DeWitt tried to quantise the whole of general relativity. Wheeler was the restless Princeton cosmologist who later gave black holes their name and popularised the phrase it from bit. DeWitt was the methodical physicist who had already worked on the canonical formulation of gravity. They sliced spacetime into space at each moment, wrote down the Hamiltonian that generates motion from one slice to the next, and then did what quantum mechanics always does: turn the conjugate variables into operators. The result was the [[wheeler-dewitt equation]], written H Psi = 0. There is a problem. The Hamiltonian constraint of general relativity says that the total energy is zero, so the equation contains no time derivative of the state. Time has vanished from the fundamental law. This is the [[problem of time]], one of the deepest puzzles in theoretical physics, and it remains unsolved.',
      sections: [
        {
          heading: 'How gravity became a constrained system',
          body:
            'The canonical version of general relativity was set up by Richard Arnowitt, Stanley Deser and Charles Misner in 1959. They split four-dimensional [[spacetime]] into three-dimensional spatial slices stacked along a time coordinate, with a lapse function that says how fast clocks tick between slices and a shift vector that says how the slices are dragged sideways. The spatial metric is the dynamical variable. Its conjugate momentum is a combination of the extrinsic curvature, which measures how the slice bends in time.\n\nNot all choices of lapse and shift are physical. They are coordinate freedoms, and the theory has four constraints at each point of space: a momentum constraint that generates spatial coordinate changes, and a Hamiltonian constraint that generates evolution along time. Classically these constraints hold for every solution. Quantisation faces a choice. One path, called reduced phase space quantisation, solves the constraints first and then quantises the remaining degrees of freedom. The other, [[canonical quantum gravity]] in the Wheeler-DeWitt style, quantises first and imposes the constraints as operator conditions on the quantum state. The Wheeler-DeWitt approach takes this second path, and that is where the trouble starts.',
        },
        {
          heading: 'The equation and its missing time',
          body:
            'In the Wheeler-DeWitt approach, the state of the universe is a functional Psi of the three-dimensional spatial geometry, written h_ij(x), and of any matter fields. Wheeler called the space of all spatial geometries superspace, a name later reused for something else in particle physics. The Hamiltonian constraint becomes an operator equation, roughly the square of the functional derivative with respect to the metric plus curvature terms, acting on Psi, equals zero. Schematically it looks like a wave equation without a time coordinate.\n\nThe classical constraints are interpreted by Dirac as generators of gauge transformations. In gravity, evolution along the time coordinate is a gauge transformation, so the quantum state must be annihilated by the generator. What we would call time evolution is therefore encoded as a constraint, not as a Schrodinger equation. The state Psi, a kind of [[wavefunction]], is sometimes called the [[wavefunction of the universe]]. It does not evolve with time because the slicing choice is arbitrary. Observers and clocks, if they appear at all, must emerge from correlations within the state. Some researchers see this as a bug. Others see it as the correct relational picture: time exists only relative to physical systems, as in the Page-Wootters mechanism from 1983.',
        },
        {
          heading: 'Worked example: a mini-superspace model with a clock',
          body:
            'Full superspace is infinite-dimensional and staggeringly hard, so physicists study toy models called [[minisuperspace]]. Take a homogeneous, isotropic universe with scale factor a and a scalar field phi with potential V(phi). The Wheeler-DeWitt equation reduces to an ordinary differential equation. In a simplified form it is (1/a^p) d/da (a^p dPsi/da) minus (d^2 Psi / dphi^2) plus (2 a^6 V(phi) / something) Psi = 0, with constants set by units.\n\nIn the region where the potential dominates, the equation looks like a wave equation in the variables a and phi, with a and phi behaving like spacetime coordinates. The scale factor plays the role of a timelike variable because its kinetic term has the opposite sign to that of ordinary matter fields. Now suppose there is a clock field with a simple linear potential. A wave packet solution can be written Psi(a, phi, chi) approximately exp(i k chi) times a function of a and phi, where chi is the clock field. The relative phase between two values of a now varies with chi, and an observer who uses chi as clock sees apparent evolution in a. Time has reappeared as a correlation between the geometry and the clock.\n\nThis toy calculation shows both the promise and the limits. Time emerges relationally, yet the wavefunction gives probabilities only at the level of the Born rule applied to correlations. In minisuperspace, the bounce and no-boundary proposals by Hawking and Hartle describe the origin of the universe as a quantum transition from a Euclidean geometry to a Lorentzian one. The equation sets the stage, but boundary conditions pick the solution.',
        },
        {
          heading: 'Criticisms and the operator ordering problem',
          body:
            'The Wheeler-DeWitt equation is not a rigorously defined equation. Products of operators at the same point diverge, and the kinetic term requires choosing an ordering of the metric and its derivative so that the operator is self-adjoint and Hermitian. Different orderings lead to different equations, and they can even change the sign of a term proportional to the scalar curvature. There are infinitely many such choices. In loop quantum gravity, a related constraint operator can be built more rigorously because the geometry is quantised on a spin network, but even there a physical inner product and the correct anomaly-free algebra are hard problems.\n\nA second criticism is the choice of variable. The spatial metric is positive definite, so the Wheeler-DeWitt equation is not hyperbolic in the same way as an ordinary wave equation. The contour of integration and the inner product need definition. Some authors use conformal variables to isolate the true degrees of freedom. Others argue that the whole approach is the wrong way to quantise gravity, because it starts with a split of spacetime that quantum gravity might dissolve.\n\nCritiques also come from the problem of predictions. If the universe has a single wavefunction and no external time, how do we define probabilities for observations? The Page-Wootters mechanism and decoherent histories, along with relativistic quantum information ideas, offer partial answers. None has been confirmed by experiment, because quantum gravity effects are far below current reach.',
        },
        {
          heading: 'The no-boundary proposal and cosmological questions',
          body:
            'With Jim Hartle, Hawking proposed in 1983 that the wavefunction of the universe is given by a path integral over compact Euclidean four-geometries with no boundary. The idea was to explain the initial conditions of the universe without an external starting point. In the saddle-point approximation, a four-sphere joins onto a Lorentzian de Sitter-like expansion, naturally producing a universe that grows and cools. The proposal fits the old picture in which the [[cosmological constant]] is small and positive, which dark energy later suggested is true.\n\nThe no-boundary wavefunction makes probabilistic statements, such as the prediction that the cosmic microwave background should be nearly but not perfectly uniform, with a spectrum of fluctuations. Hawking and others argued that the proposal predicts a low-entropy early universe and hence an arrow of time. Critics, including Roger Penrose and later Carlo Rovelli and others, have pointed out mathematical and conceptual problems, including the complex nature of the saddles and the sensitivity to the choice of contour. In 2018, a group including Jean-Luc Lehners and Neil Turok published a critique of the tunnelling and no-boundary proposals, and the debate continues. What is clear is that the Wheeler-DeWitt framework gives a language for such questions, even if the answers are tentative.',
        },
        {
          heading: 'What the problem of time teaches us',
          body:
            'The problem of time is a symptom of a tension between two pillars of modern physics. Quantum mechanics treats time as an external background in which states evolve. General relativity makes time part of the dynamical geometry, and diffeomorphism invariance means the split into space and time is not fundamental. When gravity is quantised, the background clock disappears. Either time is emergent, a bookkeeping device derived from correlations, or quantum gravity modifies the rules in a way that restores a preferred time, which would break the spirit of relativity.\n\nApproaches differ. loop quantum gravity keeps the constraints and works on a discrete quantum geometry. Causal dynamical triangulation builds spacetime from simplices and sums over histories. Emergent spacetime programmes, including AdS/CFT and tensor network ideas, try to derive geometry from entanglement. String theory has its own description in which the worldsheet provides a time coordinate in perturbation theory, with subtleties in the non-perturbative regime. No approach has a complete, testable answer.\n\nSome physicists, notably those in quantum foundations, suspect the answer lies in how quantum mechanics itself should be reformulated. Others expect a breakthrough only when a full quantum theory of gravity is available. For now, the Wheeler-DeWitt equation remains a powerful pointer. It tells us that the deepest equation of quantum cosmology may not resemble a wave equation in time, and that our everyday sense of time might be a relation between parts of a timeless state.',
        },
        {
          heading: 'Why this matters beyond philosophy',
          body:
            'The equation has practical descendants in quantum cosmology. Loop quantum cosmology, developed by Martin Bojowald, Abhay Ashtekar and others, uses the techniques of loop quantum gravity to modify the Wheeler-DeWitt equation near the big bang. The result is a bounce: the universe contracts to a small but nonzero size and then expands, replacing the singularity. The prediction is not yet tested, but it shows how the problems of the Wheeler-DeWitt equation motivate concrete models with observable consequences in the cosmic microwave background, such as power suppression at large angular scales. So far, observations do not clearly select any of these models.\n\nThe equation is also central to the black hole singularity problem. Quantum effects may halt collapse, and modified equations in symmetry-reduced settings suggest a bounce inside black holes. Whether these proposals survive full quantum gravity is open. They illustrate a general lesson: when time disappears from the fundamental equation, the places where classical physics breaks down, the big bang and black holes, become the places where quantum gravity might show its hand.',
        },
      ],
      connections: [
        'Quantum gravity: the Wheeler-DeWitt equation is the starting point of canonical approaches, including loop quantum gravity.',
        'Philosophy of time: the problem of time connects to relational and emergent theories of time.',
        'Cosmology: no-boundary and tunnelling wavefunctions try to explain the initial conditions of the universe.',
      ],
      uncertainty:
        'The equation is not rigorously defined in full gravity, and its operator ordering and inner product are unresolved. Whether time is emergent or fundamental is an open question in quantum gravity.',
      career:
        'Quantum gravity theorists, mathematical physicists working on canonical gravity and quantum cosmology, and cosmologists studying early-universe boundary conditions.',
      sources: [
        { label: 'Wikipedia, "Wheeler-DeWitt equation"', url: 'https://en.wikipedia.org/wiki/Wheeler%E2%80%93DeWitt_equation' },
        { label: 'Wikipedia, "Problem of time"', url: 'https://en.wikipedia.org/wiki/Problem_of_time' },
        { label: 'DeWitt, "Quantum theory of gravity. I. The canonical theory", Phys. Rev. 160 (1967)', url: 'https://doi.org/10.1103/PhysRev.160.1113' },
      ],
    },
  ],
};
