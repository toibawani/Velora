export const DEEP_ADVANCED_N = {
  id: 'extra-advanced-physics-n',
  title: 'Advanced Physics: The Bekenstein Bound',
  intro:
    'Information is limited by energy, size and the geometry of space. The deepest bound in physics has a simple message: no region can hold unlimited detail.',
  topics: [
    {
      id: 'the-bekenstein-bound',
      title: 'The Bekenstein Bound',
      kicker: 'Advanced Physics',
      minutes: 21,
      reviewed: false,
      story:
        'In 1972, Jacob Bekenstein was a young physicist trying to understand why black holes obey the same laws as thermodynamics. Stephen Hawking had shown that a black hole horizon area never decreases. Bekenstein noticed that this looks like the [[second law|second law of thermodynamics]], with area playing the role of entropy. If so, a black hole would have enormous entropy proportional to its area, not its volume. His mentor John Wheeler was sceptical and posed a challenge: could you destroy entropy by lowering a box of gas into a black hole? Bekenstein answered that a box too large or too heavy cannot be lowered without vanishing into the hole, which led him to a general limit. In 1981 he published the [[bekenstein bound]]: a region of radius R with energy E can hold at most about 2 pi R E / (hbar c ln 2) bits. The bound is independent of nearly all details of the matter inside, and it hints that information is tied to geometry itself.',
      sections: [
        {
          heading: 'Entropy, area and the black hole clue',
          body:
            'In ordinary statistical mechanics, [[entropy]] counts the number of microscopic arrangements consistent with what you can see. A box of gas has entropy proportional to the volume and to the number of particles. If information is finite and physical, there must be a limit on how many bits fit in a region of a given size and energy, just as there is a limit on how many books fit in a room.\n\nBlack holes seemed to break the volume rule. Their entropy, first minimised by Bekenstein and later calculated by Hawking, is S = k c cubed A / (4 G hbar), where A is the [[horizon|event horizon]] area. The constant is k / 4 l_P squared, so a black hole of one square metre horizon area has about 10^69 times k of entropy, or about 10^68 bits. Bekenstein argued that this area law is not an accident. If a black hole has a finite entropy, the entropy of the whole universe has a finite maximum, and a general region should also have a bound.\n\nHawking initially resisted the area interpretation and set out to prove Bekenstein wrong. In 1974 he calculated that a black hole radiates quantum particles at a temperature proportional to hbar c cubed / (G M), the [[hawking temperature]], and he found that the entropy required by the first law of black hole mechanics matches Bekenstein formula. The resistance turned into a celebrated result. The [[bekenstein-hawking entropy]] is now a cornerstone of quantum gravity.',
        },
        {
          heading: 'The bound in its general form',
          body:
            'Bekenstein proposed that for any isolated physical system of total energy E contained in a region with radius R (the radius of the smallest sphere enclosing it), the entropy obeys S <= 2 pi k R E / (hbar c). In bits, since one bit is k ln 2 of entropy, the maximum number is I <= 2 pi R E / (hbar c ln 2). The bound is independent of the details of the system, apart from a possible small correction from self-gravity, which Bekenstein later estimated.\n\nThe reasoning was a thought experiment about lowering a box of entropy towards a black hole. To fit without being crushed or becoming part of the horizon, the box needs an energy and size that satisfy the bound. Bekenstein also used the generalised second law, the postulate that the sum of ordinary entropy outside and area of horizons never decreases. The bound ensures that a box adding entropy to a black hole cannot violate the law. Later derivations by Bousso, Casini, Strominger and others have given a more precise and quantum-information-theoretic formulation, sometimes called the quantum null energy condition or the Bousso bound, in which entropy on a null surface is limited by its area and matter energy flux.',
        },
        {
          heading: 'Worked example: a one kilogram object and a black hole',
          body:
            'Take a one kilogram sphere of radius 1 metre, with energy E = m c squared = 9 times 10^16 joules. The combination hbar c = 3.16 times 10^-26 joule-metres. Then R E / (hbar c) = 1 times 9 times 10^16 / 3.16 times 10^-26 = 2.85 times 10^42. Multiply by 2 pi / ln 2 = 6.283 / 0.6931 = 9.065 to get 2.58 times 10^43 bits. That is the most information a one kilogram, one metre sphere could hold according to the bound. It is unimaginably more than any data storage yet built, yet finite.\n\nNow take a solar-mass black hole. The Schwarzschild radius is r_s = 2 G M / c squared. With M = 1.99 times 10^30 kilograms, G = 6.67 times 10^-11 and c = 3 times 10^8, this gives r_s = 2 times 6.67 times 10^-11 times 1.99 times 10^30 / 9 times 10^16 = 2953 metres, about 3 kilometres. The horizon area is A = 4 pi r_s squared = 4 times 3.1416 times (2953) squared = 1.096 times 10^8 square metres. The number of bits is A c cubed / (4 G hbar ln 2) = A / (4 l_P squared ln 2). Use l_P squared = 2.61 times 10^-70 square metres: 4 times 2.61 times 10^-70 times 0.6931 = 7.24 times 10^-70. Dividing gives 1.096 times 10^8 / 7.24 times 10^-70 = 1.51 times 10^77 bits.\n\nThat is about 10^77 bits for a black hole made from the Sun. The bound for a 1 kg sphere is 10^43 bits, while a black hole of 1 kg would have a radius of 1.5 times 10^-27 metres and only about 10^16 bits? Careful: a 1 kg black hole has horizon area 4 pi (1.5 times 10^-27) squared = 2.8 times 10^-53 square metres, and bits equal area / (4 l_P squared ln 2) = 2.8 times 10^-53 / 7.24 times 10^-70 = 3.9 times 10^16 bits. A black hole is a very compact way to saturate a bound, but its entropy is not larger than the bound for a diffuse object of the same mass and size. Both numbers are finite, and the one kilogram sphere bound is far larger.',
        },
        {
          heading: 'Holography: information lives on the boundary',
          body:
            'The Bekenstein bound scales with area when a system is as compact as it can be without collapsing into a black hole, because then R is proportional to E and the product R E is proportional to area (since E is proportional to radius for a black hole). Gerard t Hooft in 1993 and Leonard Susskind in 1995 turned this observation into the [[holographic principle]]: all the information in a volume of space can be encoded in degrees of freedom on its boundary, one bit per Planck area at most. The world may be a hologram in a precise physical sense, not a metaphor.\n\nThe most concrete realisation is the AdS/CFT correspondence discovered by Juan Maldacena in 1997. Gravity in a region of anti-de Sitter space is equivalent to a quantum field theory living on its boundary, with the boundary theory having one fewer dimension. The correspondence has passed many checks, though it relies on a negative cosmological constant, unlike our universe. The idea that entanglement entropy obeys an area law, as shown in 1993 by Bombelli, Koul, Lee and Sorkin and later by Srednicki, parallels the Bekenstein bound and drives much of the work on quantum gravity and tensor networks. Ryu and Takayanagi found in 2006 that entanglement entropy in a holographic theory is given by the area of a minimal surface, a geometric formula that has become central.',
        },
        {
          heading: 'The black hole information paradox',
          body:
            'If a black hole has entropy proportional to area, what are the microscopic states it counts? Bekenstein-Hawking entropy suggests a huge degeneracy. In 1976 Hawking argued that black hole radiation is exactly thermal, so information about what fell in is destroyed, violating the reversible nature of quantum mechanics. The [[black hole information paradox]] has driven theoretical physics for fifty years. The Bekenstein bound makes it sharper: if information cannot be destroyed, where does it go?\n\nProposed resolutions include remnants, baby universes, and the idea that the radiation contains subtle correlations that only emerge after the Page time. In 2019 and 2020, Page curve calculations by Penington, Almheiri, Engelhardt, Marolf and Maxfield, and later experiments with analog black holes in the lab, showed how entanglement with radiation can begin to decrease after a black hole has evaporated past the halfway point, consistent with unitarity. The Bekenstein bound and the holographic principle are essential ingredients in these island and replica wormhole calculations. None of this is direct observation of an astrophysical black hole, but the theoretical convergence is strong evidence that information is preserved in a quantum theory of gravity.',
        },
        {
          heading: 'Can the bound be tested or violated?',
          body:
            'Bekenstein bound is a theoretical bound with no direct laboratory test, but it constrains physical theories and appears in thought experiments. One challenge is whether ordinary matter can saturate it. A system with entropy S near the bound must be very compact, so a gas of photons or a thermal system at temperature T has S/E ~ 1/T, and the bound requires T R >= hbar c / (2 pi). This is close to the condition that a system be larger than its thermal wavelength, which is satisfied by ordinary matter. Some systems, such as a heated cavity, approach the bound but do not exceed it.\n\nA subtlety is the role of self-gravity. If the energy E is concentrated in a region of size R, the Schwarzschild radius 2 G E / c to the fourth must be smaller than R for the region not to collapse. This condition gives the Bekenstein bound a natural scale: the entropy cannot exceed the black hole entropy for the same energy. Bousso and others have formulated covariant entropy bounds that apply to light sheets in arbitrary spacetimes, avoiding the need for a sphere. These bounds are constraints on the allowable entropy flux and are used in proofs about the generalized second law. In 2021 and later, work by Casini, Grillo and Pontello and others linked the bound to quantum information quantities such as the relative entropy and modular Hamiltonian.\n\nThere are proposals to test related ideas in condensed matter, where entanglement entropy bounds and the area law are measured or simulated. The bound also appears in quantum computing limits: storing n qubits in a region requires energy and space, and although no one is near the bound, it sets an ultimate ceiling on information density. A Planck area holds one [[bit]] at most, and that is the ultimate density limit of the universe.',
        },
        {
          heading: 'Why it matters beyond black holes',
          body:
            'The Bekenstein bound says something remarkable: information, energy and gravity are linked. You cannot pack unlimited information into a small space without paying in energy, and if you pay too much in energy the region collapses into a black hole. The bound is not a limitation of technology. It is a property of the geometry of space in the presence of quantum mechanics and gravity.\n\nFor philosophers, the bound is a case where an idea about a counting problem in thermodynamics turned into a principle of cosmology. For physicists, it is a clue about the microscopic nature of spacetime. The fact that entropy scales with area rather than volume, as Bekenstein and Hawking found, is probably not an accident of black holes. The holographic principle elevates it to a general statement about reality. Bekenstein himself continued to argue that the bound is fundamental, and wrote extensively on its connections to information theory, until his death in 2015. His bound remains, in the words of many obituaries, one of the few genuinely universal laws of physics ever proposed.',
        },
      ],
      connections: [
        'Black hole thermodynamics: horizon entropy and Hawking radiation led to the bound and the information paradox.',
        'Holographic principle: area scaling of information became the foundation of AdS/CFT and modern quantum gravity.',
        'Quantum information: entanglement entropy and quantum error correction appear in black hole evaporation and holography.',
      ],
      uncertainty:
        'The bound is derived in specific settings and its general quantum formulation is still discussed. The microscopic description of black hole entropy is not fully known.',
      career:
        'Theoretical physicists working on black holes, holography, quantum information and gravity, and mathematical physicists studying entropy bounds.',
      sources: [
        { label: 'Wikipedia, "Bekenstein bound"', url: 'https://en.wikipedia.org/wiki/Bekenstein_bound' },
        { label: 'Bekenstein, "Black holes and entropy", Phys. Rev. D 7 (1973)', url: 'https://doi.org/10.1103/PhysRevD.7.2333' },
        { label: 'Wikipedia, "Holographic principle"', url: 'https://en.wikipedia.org/wiki/Holographic_principle' },
      ],
    },
  ],
};
