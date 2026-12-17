export const DEEP_ADVANCED_S = {
  id: 'extra-advanced-physics-s',
  title: 'Advanced Physics: Magnetic Monopoles',
  intro:
    'A magnet with only one pole has never been seen. Quantum mechanics and grand unified theories say it could exist.',
  topics: [
    {
      id: 'magnetic-monopoles',
      title: 'Magnetic Monopoles',
      kicker: 'Advanced Physics',
      minutes: 21,
      reviewed: false,
      story:
        'Cut a bar magnet in half and you get two smaller magnets, each with a north and a south pole. Cut again and the same thing happens. No experiment has ever found an isolated magnetic north pole, and Maxwell equations reflect this: the divergence of the magnetic field is zero. In 1931, Paul Dirac asked a different question. Suppose a magnetic monopole did exist, with a [[magnetic charge]] g. Quantum mechanics constrains how the electric and magnetic charges can fit together: their product must be a half-integer multiple of hbar, in suitable units. This condition, called the [[Dirac quantization condition|dirac quantization condition]], explained why electric charge comes in discrete units. It also made a bold prediction: the monopole charge is fixed by the electron charge and the fine-structure constant. The monopole would be a particle with about 68 times the electron charge, and its existence would explain a fact about the world that otherwise looks like an accident.',
      sections: [
        {
          heading: 'The symmetry that Maxwell equations almost have',
          body:
            'Maxwell equations for electric and magnetic fields are almost symmetric. Electric charges produce electric fields; magnetic charges, if they existed, would produce magnetic fields. The equations become fully symmetric under the exchange of electric and magnetic fields if a magnetic charge density and current are added. The reason textbooks say magnetic monopoles do not exist is not a deep principle. It is an experimental fact that no one has found one.\n\nThere is also a mathematical reason for the absence of magnetic charge in the standard formulation. The magnetic field is written as the curl of a vector potential, and the divergence of a curl is always zero. A [[magnetic monopole]] would need a field that radiates outward like an electric field, which has non-zero divergence, and so cannot come from a smooth vector potential everywhere. Dirac showed that a vector potential can describe a monopole if one allows a singular line, the [[dirac string]], running from the monopole to infinity or to another monopole. If the string is unobservable, the quantum phase around it must be a multiple of 2 pi, which gives the quantization condition.',
        },
        {
          heading: 'Worked example: the Dirac charge',
          body:
            'The condition in Gaussian units is e g = n hbar c / 2, where e is the electron charge, g is the magnetic charge, c is the speed of light, and n is an integer. The fine-structure constant is alpha = e squared / (hbar c), about 1/137.036.\n\nSolve for the ratio g / e. From e g = hbar c / 2, divide both sides by e squared: g / e = hbar c / (2 e squared) = 1 / (2 alpha). With alpha = 1/137.036, 2 alpha = 0.014596, and the inverse is 68.5. So the smallest possible magnetic charge is about 68.5 times the electron charge in these units. In SI units the magnetic charge of a Dirac monopole is g_D = h / (2 mu_0 e) or h / e depending on convention, corresponding to about 4.14 times 10^-15 webers or twice that, and it is the same statement translated.\n\nThis is a remarkable number. [[Electric charges|electric charge]] are integers of e, but the monopole charge is not an integer multiple of something simple; it is about 68.5 e in Gaussian units. More importantly, the existence of even one monopole anywhere in the universe would explain why electric charge is quantized. Without a magnetic charge, the quantization of electric charge in the standard model is a property of the gauge group and anomaly cancellation, rather than a deep geometric requirement. Dirac gave it a geometric explanation.',
        },
        {
          heading: 'Monopoles from grand unification',
          body:
            'Dirac monopoles are point particles inserted by hand. In 1974, Gerard t Hooft and Alexander Polyakov independently found that magnetic monopoles appear automatically in theories where a simple gauge group breaks to a smaller one that contains electromagnetism. These are [[t Hooft-Polyakov monopoles|t hooft-polyakov monopole]]. They are smooth, finite-energy solutions with a core size set by the mass scale of the symmetry breaking. In a [[grand unified theory]], where the strong, weak and electromagnetic forces unify around 10^16 gigaelectronvolts, the predicted monopole mass is enormous, roughly the unification scale divided by the fine-structure constant, or about 10^17 gigaelectronvolts. That is close to the Planck mass, far beyond any collider.\n\nThe existence of such monopoles became a crisis for cosmology. A phase transition in the early universe would produce them copiously, about one per horizon volume, which would overclose the universe by many orders of magnitude. This was one of the motivations for inflation, proposed by Alan Guth in 1981: an epoch of exponential expansion dilutes any pre-existing monopoles by an enormous factor. Inflation solves the monopole problem, and the absence of monopoles in our vicinity is evidence that either inflation happened or the grand unified scale is different. The logic shows how a search for missing particles can reshape cosmology.',
        },
        {
          heading: 'The searches: Cabrera, IceCube, MoEDAL',
          body:
            'On 14 February 1982, Blas Cabrera at Stanford reported a candidate event. His detector was a superconducting loop whose current would jump by one quantum if a monopole passed through and left a magnetic flux of one Dirac unit. The loop recorded a jump of about 8 times 10^-15 webers, consistent with a Dirac monopole. No second event was ever seen, and the candidate has never been confirmed. It set the tone for the field: single tantalising events that do not repeat.\n\nLater searches used larger detectors. MACRO under Italy looked for monopoles in cosmic rays and set limits. The Antarctic Muon and Neutrino Detector Array, IceCube, uses strings of photomultiplier tubes in deep ice and searches for the bright Cherenkov light a magnetic monopole would produce. The MoEDAL experiment at the Large Hadron Collider uses plastic nuclear track detectors and is designed to catch heavily ionizing particles including monopoles. Dedicated searches at accelerators look for the magnetic charge to be 1, 2 or 3 Dirac units, because in some models the charge can be a multiple. So far, all searches are null. The limits are now severe for monopoles with masses in a certain window, but the most interesting grand unified monopoles are too heavy to be produced at any collider and too rare to be seen in cosmic rays.',
        },
        {
          heading: 'Monopoles in spin ice: emergent, not fundamental',
          body:
            'In 2010, a group at Oxford and others reported a strange result in spin ice, a material where magnetic moments sit on the corners of tetrahedra and obey local constraints. The excitations of this system behaved exactly like magnetic monopoles. When one spin flips, the tetrahedron it belongs to gets a non-zero total magnetic charge, and the defects can move apart and cost only finite energy. Neutron scattering experiments measured the pinch points in diffuse scattering that are the signature of monopole excitations.\n\nThese are emergent monopoles. They are not fundamental particles of electromagnetism, but excitations of a many-body system that happen to obey the same field equations at long wavelengths. They show that monopole like behaviour is natural in condensed matter, and they are studied for applications in spintronics and quantum computing. Other setups have produced synthetic magnetic monopoles in Bose-Einstein condensates and in photonic crystals. These experiments do not settle whether a fundamental monopole exists, but they show that the mathematics of monopoles is robust and can be realised in different physical systems.',
        },
        {
          heading: 'Why finding one would matter',
          body:
            'If a fundamental monopole were found, it would change physics in several ways. It would show that electric charge is quantized for a geometric reason, that the standard model gauge group is embedded in a larger group, or that the structure of the vacuum has a hidden topology. It would give new evidence for grand unification, and possibly for the unification of gravity with other forces. It would also make magnetic monopole catalysis of [[proton decay]] a live possibility, since some grand unified monopoles can catalyse the decay of protons. Proton decay searches, such as Super-Kamiokande and Deep Underground Neutrino Experiment, have not seen a decay, which constrains some models of monopoles.\n\nConversely, the absence of monopoles is one of the strongest constraints on grand unified theories. Inflation can hide them, but inflation itself is not yet confirmed at the relevant scales, and the search for inflationary gravitational waves is ongoing. The interplay between monopole searches, cosmology and particle theory is a model of how physics works: a beautiful theoretical idea predicts a particle, the search comes up empty, and the emptiness forces the theory to change. Dirac would have approved, even if his prediction was not confirmed in his lifetime.',
        },
        {
          heading: 'The open question: symmetry or accident?',
          body:
            'The deepest question is why one half of the electromagnetic symmetry appears to exist and the other half does not. Electric charges are abundant. Magnetic charges are absent or very rare. Some physicists regard this as a clue that the electric-magnetic duality of Maxwell theory is broken in our vacuum. Others note that the standard model itself contains no magnetic monopoles as fundamental particles, and that any monopole must arise either from a larger gauge group or from something beyond the standard model. The near-symmetry of Maxwell equations may simply be a property of the low-energy effective theory, where magnetic monopoles are confined or too heavy to see.\n\nIn string theory, magnetic monopoles appear naturally as D-branes and solitons, and the electric-magnetic duality becomes a symmetry of the theory known as S-duality. This makes monopoles central to some of the most important dualities in modern theoretical physics. Whether any of these monopoles exist in our universe at an accessible mass is unknown. What is certain is that the Dirac argument turned a symmetry question into a sharp experimental target. The monopole, if it exists, would be a confirmation that the laws of physics are more symmetric than the world we see.',
        },
      ],
      connections: [
        'Gauge theories: monopoles arise as topological solitons when a gauge group breaks to a smaller one.',
        'Cosmology: grand unified monopoles motivate inflation and constrain early-universe phase transitions.',
        'Condensed matter: emergent monopoles in spin ice demonstrate the same mathematics in a material.',
      ],
      uncertainty:
        'No fundamental magnetic monopole has been found. Predictions for their mass and abundance depend on physics beyond the standard model.',
      career:
        'Particle physicists, cosmologists working on early-universe phase transitions and condensed matter experimentalists studying emergent monopoles.',
      sources: [
        { label: 'Wikipedia, "Magnetic monopole"', url: 'https://en.wikipedia.org/wiki/Magnetic_monopole' },
        { label: 'Dirac, "Quantised singularities in the electromagnetic field", Proc. R. Soc. A 133 (1931)', url: 'https://doi.org/10.1098/rspa.1931.0130' },
        { label: 'Wikipedia, "Spin ice"', url: 'https://en.wikipedia.org/wiki/Spin_ice' },
      ],
    },
  ],
};
