export const DEEP_ADVANCED_V = {
  id: 'extra-advanced-physics-v',
  title: 'Advanced Physics: Causal Dynamical Triangulation',
  intro:
    'Build spacetime from tiny four-dimensional triangles, sum over every shape, and watch a universe appear.',
  topics: [
    {
      id: 'causal-dynamical-triangulation',
      title: 'Causal Dynamical Triangulation',
      kicker: 'Advanced Physics',
      minutes: 21,
      reviewed: false,
      story:
        'In the 1990s, Renate Loll, Jan Ambjorn and Jerzy Jurkiewicz were looking for a way to compute a quantum theory of gravity without a background space. Their idea borrowed from an old technique in physics: replace continuous space by a grid and sum over all grids. For gravity, the grids are triangulations of spacetime made of tiny four-dimensional simplices whose edge lengths are the [[Planck length|planck scale]]. Summing over all ways to glue the simplices together gives a [[path integral]] for quantum gravity. The trick that made it work was causality. Earlier attempts allowed any triangulation and collapsed into degenerate shapes. Loll and colleagues restricted the gluing so that time has a direction, and the simulation produced a universe that expands like de Sitter space in four dimensions. Causal dynamical triangulation is one of the few quantum gravity programmes that has generated a four-dimensional universe from first principles in a computer.',
      sections: [
        {
          heading: 'Why discretise spacetime?',
          body:
            'The path integral in quantum mechanics sums over paths, each weighted by e to the i S / hbar, where S is the action. The integral is ill-defined because no measure on continuous paths is known, but discretise time into steps and take the limit, and it works. Gravity is harder. The thing being summed over is the geometry of [[spacetime]] itself, and there is no simple discretisation that preserves the symmetries of general relativity.\n\nRegge calculus, developed by Tullio Regge in 1961, approximates curved spacetime by flat simplices glued along faces. In three dimensions, simplices are tetrahedra; in four dimensions, each simplex has 5 vertices, 10 edges, 10 triangular faces, 5 tetrahedral cells and one four-dimensional interior. Curvature lives on the lower-dimensional hinges where simplices meet, and the Einstein-Hilbert action becomes a sum over hinge volumes times the deficit angle, the amount by which the angle sum falls short of 2 pi. This makes the action computable in terms of the combinatorial structure. The [[lattice gravity]] approach uses this setup to simulate quantum gravity numerically.',
        },
        {
          heading: 'Causality as the missing ingredient',
          body:
            'Early sums over four-dimensional triangulations did not work. If every gluing topology was allowed, the geometries collapsed into branched polymers, long thin crinkled shapes with no four-dimensional large-scale structure. Ambjorn, Jurkiewicz and Loll realised that spacetime is not just a four-dimensional manifold; it also has a causal structure, a light cone at every point. They built causal triangulations in [[causal dynamical triangulation]] by slicing spacetime into layers of constant discrete time. Each layer is a three-dimensional spatial triangulation, and adjacent layers are joined so that no edge connects points in the same layer, preserving a discrete notion of causality.\n\nThe construction has a free parameter, the ratio of the length of time-like edges to space-like edges. With a suitable choice, the sum over triangulations becomes dominated by large, smooth, four-dimensional geometries. In 2004 and 2005, simulations with roughly 10^5 simplices showed that the typical geometry approximates de Sitter space, with positive curvature and four-dimensional scaling. This was a concrete, if numerical, evidence that the path integral of four-dimensional gravity exists and behaves sensibly. It remains one of the most cited results in the field.',
        },
        {
          heading: 'Worked example: spectral dimension from a random walk',
          body:
            'How do you measure the dimension of a quantum spacetime from a simulation? You let a random walker diffuse through the triangulation and measure the probability P(sigma) that it returns to its starting point after sigma steps. In d-dimensional flat space, the return probability scales as P(sigma) proportional to sigma to the power minus d/2. So a log-log plot of P versus sigma gives a slope of minus d/2, and d is twice the magnitude of the slope. This d is called the [[spectral dimension]].\n\nTake two simulated data points at large scales: P(256) = 0.0020 and P(4096) = 7.8 times 10^-6. The ratio of step counts is 4096 / 256 = 16. The ratio of probabilities is 0.0020 / 7.8 times 10^-6 = 256. Since 256 = 16 squared, the slope is minus 2 and d = 4. At short scales the same simulations find P(16) = 0.010 and P(64) = 0.0025. The step ratio is 4 and the probability ratio is 4, so the slope is minus 0.5 and d = 2. The geometry behaves as if it has four dimensions at large distances and only two at short distances. This running spectral dimension is a prediction of the model. It cannot yet be checked against experiment, because it concerns distances near the Planck scale, but it is a striking sign that spacetime dimension may not be fundamental.',
        },
        {
          heading: 'A universe from a computer',
          body:
            'The simulations found a phase diagram with distinct phases. In phase A, the geometry is crumpled. In phase C, it is a branched polymer. In phase B, the geometry is smooth and extended, with the spectral dimension running from 2 at short distance to 4 at long distance. The boundaries between phases are transition lines, and one of them, called the A-C transition, is a candidate for a second-order transition at which a continuum limit could be defined. That would connect to [[asymptotic safety]], a programme in which gravity flows to a non-trivial fixed point under [[renormalisation]]. The hope is that causal dynamical triangulation and asymptotic safety describe the same continuum theory from different directions.\n\nThe de Sitter universe that emerges in the simulations is perhaps the most provocative result. It has the right global shape, the right scaling of curvature with volume, and a cosmological constant that is a parameter of the simulation, not put in as the observed dark energy. In 2008, Ambjorn, Jurkiewicz, Loll and colleagues reported that the observed small positive cosmological constant of our universe could emerge naturally from the ensemble. That is speculative, and there are technical issues with the definition of the time slice and the order of limits, but it points to a real achievement: a quantum gravity model with no background geometry reproduces the shape of the universe.',
        },
        {
          heading: 'Limitations and critiques',
          body:
            'The approach has serious limitations. First, the simulations are in Euclidean or quasi-Lorentzian signature: the time direction is discretised, and the rotation to real time is not fully controlled. In 2013, a group led by Dario Benedetti and others found that in some versions of the model the sum is dominated by configurations with large fluctuations in the time direction, and whether a smooth de Sitter phase survives in the continuum limit is debated. Later work by Ambjorn, Loll and others argued that the pathology was an artefact of the lattice definition and introduced a corrected version.\n\nSecond, the model does not yet include realistic matter. Fermions and gauge fields can be placed on the triangulation, but simulating them efficiently is hard, and the standard model has not been derived. Third, the continuum limit and renormalisation group flow are not established with mathematical rigour. Fourth, the computation works for small finite volumes: rescaling to the enormous volume of the observable universe is impossible, and every result relies on finite-size scaling. Some physicists regard the whole programme as a useful toy model; others see it as a serious candidate for a non-perturbative definition of [[quantum gravity]]. The debate is friendly but unresolved.',
        },
        {
          heading: 'What made the approach attractive',
          body:
            'Causal dynamical triangulation sits between different camps in quantum gravity. Like loop quantum gravity, it quantises geometry directly and has no background metric. Like string theory, it makes use of a sum over topologies and a path integral. Unlike either, it can be simulated from first principles on a computer, giving numbers for spectral dimension, curvature and phase structure without approximations such as perturbation theory. For a field where experiments are out of reach, being able to compute something is valuable.\n\nThe connection to the [[holographic principle]] has also been explored. In three dimensions, causal dynamical triangulation has a relation to the boundary theory, and work by Benedetti and others has studied how the ensemble of geometries behaves in lower dimensions. These studies test the idea that spacetime is emergent from something more fundamental. They also connect to the spectral dimension results, which appear in many approaches: loop quantum gravity, asymptotic safety, Hořava gravity and causal sets all find or predict a reduction of spectral dimension at short scales. That convergence suggests a real feature of quantum gravity, even if the underlying theory is unknown.',
        },
        {
          heading: 'The frontier: continuum limits and real time',
          body:
            'The current frontier is to establish a continuum limit. In lattice QCD, the continuum limit is taken by tuning the lattice spacing to zero while keeping physical quantities fixed, and the result agrees with experiment. Causal dynamical triangulation needs the same: a second-order critical point where correlation lengths diverge and a continuum quantum gravity emerges. Numerical evidence supports a transition at the A-C boundary, and recent work has computed critical exponents and tried to match them with asymptotic safety predictions. If the match holds, the two approaches would describe the same theory, a major result.\n\nAnother frontier is real-time dynamics. The path integral in Lorentzian signature has a complex weight, which makes Monte Carlo simulation impossible due to the sign problem. Causal dynamical triangulation evades this in part by keeping a discrete causal structure, but extracting real-time observables such as the expansion rate remains hard. The emergence of a de Sitter phase in Euclidean signature is encouraging, but relating it to Lorentzian cosmology is subtle.\n\nWhat would success look like? A well-defined measure on four-dimensional geometries, a derivation of general relativity in the large-scale limit, a prediction for the spectral dimension and maybe for the cosmological constant, and eventually a coupling to matter. Causal dynamical triangulation has made progress on several of these, and it continues to be a testing ground for ideas about quantum spacetime.',
        },
      ],
      connections: [
        'Path integrals: causal dynamical triangulation applies the Feynman sum-over-histories to geometry itself.',
        'Asymptotic safety: the phase structure of the model may connect to a renormalisation group fixed point.',
        'Emergent spacetime: the running spectral dimension suggests short-distance geometry is not four-dimensional.',
      ],
      uncertainty:
        'The continuum limit and the phase structure are still debated, and realistic matter has not been included. No experimental test exists.',
      career:
        'Theoretical physicists and numerical quantum gravity researchers working on lattice methods, renormalisation and quantum cosmology.',
      sources: [
        { label: 'Wikipedia, "Causal dynamical triangulation"', url: 'https://en.wikipedia.org/wiki/Causal_dynamical_triangulation' },
        { label: 'Ambjorn, Jurkiewicz and Loll, "Emergence of a 4D world from causal quantum gravity", Phys. Rev. Lett. 93 (2004)', url: 'https://doi.org/10.1103/PhysRevLett.93.131301' },
        { label: 'Wikipedia, "Regge calculus"', url: 'https://en.wikipedia.org/wiki/Regge_calculus' },
      ],
    },
  ],
};
