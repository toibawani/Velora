export const DEEP_ADVANCED_T = {
  id: 'extra-advanced-physics-t',
  title: 'Advanced Physics: The Planck Epoch',
  intro:
    'The first 10^-44 seconds of the universe, where gravity and quantum mechanics meet and physics runs out.',
  topics: [
    {
      id: 'the-planck-epoch',
      title: 'The Planck Epoch',
      kicker: 'Advanced Physics',
      minutes: 21,
      reviewed: false,
      story:
        'In 1899, Max Planck noticed that the constants of nature could be combined into a unique set of length, time, mass and temperature. His units depended on nothing human: the speed of light, the gravitational constant and the quantum of action alone. Sixty years later, physicists realised that at those scales the smooth geometry of spacetime should dissolve into quantum fluctuations. The first 5.39 times 10^-44 seconds of the universe is called the [[planck epoch]]. At that time, the entire observable universe was smaller than the Planck length, or perhaps the concept of size had no meaning yet. Temperatures were around 10^32 kelvin. Every known theory of physics breaks down at that scale, because no one has a complete theory that combines general relativity and quantum mechanics. The Planck epoch is the boundary of knowledge. Everything we can calculate about the early universe starts just after it.',
      sections: [
        {
          heading: 'Natural units and the scale where gravity becomes quantum',
          body:
            'Planck built his units by dimensional analysis. The [[planck scale]] is the scale at which the Compton wavelength of a mass, hbar / (M c), equals its Schwarzschild radius, 2 G M / c squared. Quantum uncertainty spreads a particle over its Compton wavelength, while gravity confines it inside its horizon if it is too dense. Setting the two equal gives the Planck mass M_P = sqrt(hbar c / G) = 2.18 times 10^-8 kilograms, about 1.22 times 10^19 gigaelectronvolts. A flea egg is roughly 10^-8 kilograms, so the Planck mass is tiny by human standards but enormous by particle standards.\n\nFrom the Planck mass follow the Planck length l_P = sqrt(hbar G / c cubed) = 1.62 times 10^-35 metres, the [[planck time]] t_P = l_P / c = 5.39 times 10^-44 seconds, and the Planck temperature T_P = M_P c squared / k = 1.42 times 10^32 kelvin. These are the scales of the Planck epoch. Below the Planck length, no experiment can resolve structure, because probing shorter distances needs higher-energy photons, and at Planck energy the photon wavelength is comparable to its own gravitational radius. This is not a limitation of telescopes. It is a limitation of the concept of a smooth metric in quantum gravity.',
        },
        {
          heading: 'Worked example: the Planck time and temperature from constants',
          body:
            'Take hbar = 1.055 times 10^-34 joule-seconds, G = 6.674 times 10^-11 cubic metres per kilogram per second squared, and c = 2.998 times 10^8 metres per second. First compute hbar G = 1.055 times 10^-34 times 6.674 times 10^-11 = 7.04 times 10^-45. Divide by c cubed, which is (2.998 times 10^8) cubed = 2.695 times 10^25. The result is 2.61 times 10^-70 square metres, which is the Planck length squared.\n\nTake the square root: l_P = sqrt(2.61) times 10^-35 = 1.616 times 10^-35 metres. Divide by c to get the Planck time: t_P = 1.616 times 10^-35 / 2.998 times 10^8 = 5.39 times 10^-44 seconds. To get the Planck temperature, compute the Planck energy E_P = hbar c / l_P = 1.055 times 10^-34 times 2.998 times 10^8 / 1.616 times 10^-35 = 1.956 times 10^9 joules. One electronvolt is 1.602 times 10^-19 joules, so E_P = 1.22 times 10^28 electronvolts = 1.22 times 10^19 gigaelectronvolts. Divide by the Boltzmann constant in electronvolts per kelvin, 8.617 times 10^-5: T_P = 1.22 times 10^28 / 8.617 times 10^-5 = 1.42 times 10^32 kelvin. These numbers are exact up to the choice of constants and define the scale of the epoch.',
        },
        {
          heading: 'Quantum foam and the breakdown of spacetime',
          body:
            'John Wheeler argued in the 1950s that at the Planck scale the geometry of space should fluctuate violently, forming what he called [[quantum foam]]. In Wheeler picture, the smooth curved space of general relativity is replaced by a bubbling topology of tiny wormholes and handle-like structures, each of size l_P and lifetime t_P. There is no direct evidence for the picture, and it is not derivable from a complete theory. But the reasoning is simple: the uncertainty principle says a region of size l_P cannot have a sharply defined energy for longer than t_P, and gravity couples to energy, so a region of size l_P cannot have a sharply defined geometry for longer than t_P.\n\nIn [[loop quantum gravity]], this picture is made precise: area and volume are quantised, with minimum nonzero values. In [[string theory]], short-distance structure is replaced by extended objects, and the uncertainty principle is modified to a stringy uncertainty relation that smears space more gently. In causal dynamical triangulation, space is built from discrete simplices and the short-distance spectral dimension reduces to around two. These are different answers to the same question: what replaces smooth space at the Planck scale? None is experimentally confirmed, because the scale is 16 orders of magnitude below the reach of the most powerful colliders and 15 orders of magnitude below the resolution of any microscope.',
        },
        {
          heading: 'What happened during the Planck epoch?',
          body:
            'The honest answer is that no one knows. The epoch is defined as the period up to t_P, but to describe it one needs a theory that treats spacetime itself as quantum. In such a theory, standard cosmology may not apply: the universe may have emerged from a quantum state, a bounce, a tunnelling event, or a process with no before. The classical Friedmann equations have a big bang singularity at time zero, which signals that the equations fail. Quantum cosmology tries to replace the singularity with a quantum description. The Hartle-Hawking no-boundary proposal imagines a compact Euclidean geometry instead of a boundary. Loop quantum cosmology predicts a bounce, with a maximum density around the Planck density. String gas cosmology and pre-big-bang scenarios offer other ideas. None has observational confirmation.\n\nWhat is clear is what the Planck epoch sets up. If [[cosmic inflation|inflation]] happened, it began somewhere around 10^-36 seconds, long after the Planck epoch, by which time the universe had cooled to maybe 10^28 kelvin. The [[grand unified|grand unified theory]] epoch, where the strong and electroweak forces may have been unified, lies around 10^16 gigaelectronvolts, or 10^-35 seconds, still vastly above collider energies. Baryogenesis must have occurred at some stage, creating the small excess of matter over antimatter that we measure as the [[baryon asymmetry]]. The Planck epoch is the background condition for all of this, the initial state from which all later history evolves.',
        },
        {
          heading: 'The Planck relics and cosmology constraints',
          body:
            'If Planck-scale objects were created in the early universe, they could survive to today. Black hole remnants of order the Planck mass are one idea. The universe expands and cools, so a Planck-mass object would be a dark matter candidate if it survived. But a black hole that small would evaporate quickly via Hawking radiation, unless it is a stable remnant in a theory where evaporation stops at the Planck scale. Another idea is that cosmic strings or other topological defects from the Planck or a grand unified epoch could have left signals in the cosmic microwave background or gravitational waves. Searches for such defects have so far found nothing, which places constraints on the physics of early-universe phase transitions.\n\nEven the cosmic microwave background fluctuation spectrum is a window. The nearly scale-invariant spectrum of temperature fluctuations, with spectral index 0.965, agrees with the predictions of simple inflation. The amplitude of the fluctuations is about 10^-5. If there were a characteristic Planck-scale cutoff in the power spectrum, it might appear at very high multipoles, but no such cutoff has been seen. The absence of detectable signatures means that the Planck scale is hidden from us in cosmology as well as in colliders.',
        },
        {
          heading: 'What a quantum gravity theory would need to explain',
          body:
            'A complete theory of the Planck epoch would need to answer several questions. How does the universe begin? Why is its entropy so low in the early universe, which is what allows the arrow of time to exist? How are the initial conditions for inflation set? Why is there four-dimensional spacetime with three spatial dimensions and one time dimension? What happened to the information about any matter before the Planck epoch, if there was such matter? These questions connect to deep problems in the philosophy of physics as well as to mathematics.\n\nCandidates include string theory, loop quantum gravity, causal dynamical triangulation, asymptotic safety and group field theory. Each has advantages. String theory gives a unified framework with matter and gravity, but its non-perturbative definition is incomplete. Loop quantum gravity gives a concrete quantum geometry, but coupling matter and recovering general relativity are open. Causal dynamical triangulation can generate a four-dimensional de Sitter universe from simple rules, but only in highly restricted settings. Asymptotic safety proposes that gravity is well behaved at high energies under renormalisation, with a finite number of parameters, but a proof is missing. No candidate has a complete derivation of the Planck epoch, and no experiment decides between them.',
        },
        {
          heading: 'Why the first 10^-44 seconds matters',
          body:
            'One might think the Planck epoch is too short and too far away to matter. In one sense that is right: no observation reaches it. In another sense it is the opposite. The low-entropy initial state of the universe, the fact that matter and antimatter are unbalanced by one part in 10^9, the origin of the density fluctuations that became galaxies, and the existence of a four-dimensional macroscopic spacetime are all features of the initial conditions. They may have been set in the Planck epoch or shortly after. Understanding them requires understanding quantum gravity, which is the missing piece of twenty-first-century physics.\n\nThe Planck epoch is a reminder of the limits of science as well as its power. Physics can describe the universe from 10^-36 seconds to today with impressive precision, and there is a consistent story for how the elements formed and the cosmic microwave background was released. Before 10^-44 seconds, the equations break down. A reader should hold both facts together: the early universe is known in surprising detail, and its very beginning remains unexplained. That is not a failure. It is the frontier, and the frontier is where the interesting work waits.',
        },
      ],
      connections: [
        'Quantum gravity: the Planck scale sets the energy where a theory of quantum gravity is required.',
        'Cosmology: inflation, baryogenesis and the initial conditions of the universe follow the Planck epoch.',
        'Natural units: Planck length, time and temperature are defined from fundamental constants alone.',
      ],
      uncertainty:
        'No experiment reaches the Planck scale. The physics of the Planck epoch and the origin of the initial state of the universe remain unknown.',
      career:
        'Theoretical physicists in quantum gravity, string theory, loop quantum gravity and quantum cosmology, and philosophers of physics.',
      sources: [
        { label: 'Wikipedia, "Planck units"', url: 'https://en.wikipedia.org/wiki/Planck_units' },
        { label: 'Wikipedia, "Chronology of the universe"', url: 'https://en.wikipedia.org/wiki/Chronology_of_the_universe' },
        { label: 'Wikipedia, "Quantum foam"', url: 'https://en.wikipedia.org/wiki/Quantum_foam' },
      ],
    },
  ],
};
