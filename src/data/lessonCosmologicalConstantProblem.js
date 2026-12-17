export const DEEP_ADVANCED_Y = {
  id: 'extra-advanced-physics-y',
  title: 'Advanced Physics: The Cosmological Constant Problem',
  intro:
    'The worst prediction in physics: why the energy of empty space is 120 orders of magnitude smaller than theory suggests.',
  topics: [
    {
      id: 'the-cosmological-constant-problem',
      title: 'The Cosmological Constant Problem',
      kicker: 'Advanced Physics',
      minutes: 22,
      reviewed: false,
      story:
        'In 1917 Albert Einstein added a constant to his equations of general relativity. Without it, his equations described an expanding or contracting universe, and he wanted a static one. The constant, written lambda, acted like a repulsive energy of empty space. Then Alexander Friedmann and Georges Lemaitre found expanding solutions, Edwin Hubble observed the expansion in 1929, and Einstein reportedly called the constant his greatest blunder. In 1998 two teams studying distant supernovae found that the expansion is speeding up, which is exactly what a positive lambda does. The constant came back. But the same constant appears in another calculation, from quantum field theory, where it is about 10^120 times larger than the observed value. This mismatch is the [[cosmological constant problem]], and it is widely considered the worst fine-tuning in physics. The problem is not that we lack a number for lambda. We measure it. The problem is that no one knows why it is so nearly zero, and yet not zero.',
      sections: [
        {
          heading: 'One constant, two theories',
          body:
            'In [[general relativity]], the [[cosmological constant]] is a parameter with the same status as Newton constant. It can be positive, negative or zero. Geometry responds to energy, and the constant is a fixed energy density that does not dilute as space expands. In the Friedmann equation, lambda contributes a term proportional to lambda times the scale factor squared, which causes accelerated expansion when lambda is positive. Observations of supernovae, the cosmic microwave background and galaxy clustering all point to a positive value, with the dark energy density about 5.7 times 10^-10 joules per cubic metre and an equation of state close to minus one.\n\nIn [[quantum field theory]], empty space is not empty. Each field mode has a [[zero-point energy]] of half a quantum, and when you sum these contributions you get a density that depends on the highest energy scale you include. For the known fields with a cutoff at the [[planck scale]], the estimate is about 10^113 joules per cubic metre. Even with a cutoff at the scale of the standard model, the result is enormous. Gravity couples to all energy, so this [[vacuum energy]] should act as a cosmological constant. The two theories therefore predict the same kind of thing, but disagree by roughly 120 orders of magnitude. The calculation is not a fringe claim. It is a direct consequence of the two frameworks, and it has resisted every attempt to cancel it in a natural way.',
        },
        {
          heading: 'Worked example: the fraction of the critical density',
          body:
            'The Friedmann equation relates the expansion rate to the total energy density. The [[critical density]] is the density that makes spatial curvature zero: rho_c = 3 H_0 squared / (8 pi G), where H_0 is the [[hubble constant]]. Take H_0 = 70 kilometres per second per megaparsec. In SI units, one megaparsec is 3.086 times 10^22 metres, so H_0 = 70000 / (3.086 times 10^22) = 2.268 times 10^-18 per second. Then H_0 squared = 5.14 times 10^-36 per second squared. Multiply by 3 and divide by 8 pi G with G = 6.674 times 10^-11: rho_c = 3 times 5.14 times 10^-36 / (8 times 3.1416 times 6.674 times 10^-11) = 1.542 times 10^-35 / 1.677 times 10^-9 = 9.20 times 10^-27 kilograms per cubic metre.\n\nConvert to energy density by multiplying by c squared, 8.988 times 10^16 square metres per second squared: rho_c c squared = 8.27 times 10^-10 joules per cubic metre. Observations give the dark energy density rho_lambda c squared = 5.7 times 10^-10 joules per cubic metre. So Omega_lambda = 5.7 / 8.27 = 0.69. About 69 percent of the total energy budget of the universe is dark energy, with the rest mostly dark matter at about 26 percent and ordinary matter at about 5 percent. This number is one of the most important measured quantities in cosmology, and its agreement with the quantum calculation is zero in any practical sense.',
        },
        {
          heading: 'Why the problem is not just a subtraction',
          body:
            'A reader may wonder why physicists cannot simply subtract the vacuum energy away. In flat-space quantum field theory, they do. The infinite zero-point energy is discarded, and only energy differences are physical. The Casimir effect measures exactly such a difference, and it agrees with experiment. In gravity, however, the absolute value of energy matters. There is no local way to remove a constant from the stress-energy tensor without also changing the gravitational field. Renormalisation, the technique that makes quantum field theory finite, absorbs divergent zero-point energy into a parameter that is then measured. That parameter is the cosmological constant. So the theory predicts a huge contribution to the constant, and we measure a tiny one.\n\nThe mismatch is not a single number squared. Each field contributes with a sign set by its spin: bosons and fermions have opposite signs, so in a supersymmetric theory the leading divergences cancel. Supersymmetry must be broken in our universe, however, and the symmetry is not exact at the scales where the cutoff sits. A broken supersymmetry with a scale of 1 TeV still leaves a vacuum energy thousands of times larger than observed. So supersymmetry softens the problem but does not solve it. This is one reason particle physicists hope for a deeper explanation of why the scale comes out so tiny.',
        },
        {
          heading: 'Weinberg no-go theorem and the fine-tuning',
          body:
            'In 1989, Steven Weinberg wrote a review that shaped the field. He showed that a large class of adjustment mechanisms fail: if the cosmological constant is set dynamically by a field, any mechanism that relaxes it tends to relax it today, even when the universe is old. The argument, known as the Weinberg no-go theorem, is a statement about a cosmological constant that solves the problem too well. Other ideas survive only by evading its assumptions. One is a symmetry that relates the coupling to a shift or scaling, such as [[unimodular gravity]], in which the metric determinant is fixed and the cosmological constant appears as an integration constant rather than a parameter of the action. That makes the problem more natural, but it does not explain the value.\n\nAnother kind of response is the [[anthropic principle]]. In a multiverse where the vacuum energy takes different values in different regions, most regions might have huge values and expand or collapse too fast for galaxies. Observers would then be found only in the rare regions where the value is near zero. The idea has a testable twist: if the value were much larger than about 10^3 times the observed one, structure formation would fail, which explains why it is not enormously larger. Why it takes a value just right for life is a separate question. Anthropic arguments are unverifiable in the ordinary sense, and many physicists regard them as explanatory but not predictive. A controlled multiverse, from [[eternal inflation]] or the [[string landscape]], makes the proposal concrete, though the [[measure problem]] is unresolved.',
        },
        {
          heading: 'Dynamical dark energy and modified gravity',
          body:
            'Another route is to suppose that dark energy is not a constant but a field that evolves. [[Quintessence]] models use a slowly rolling scalar field whose potential energy acts like a cosmological constant while its kinetic energy is small. The coincidence problem then asks why the field happens to resemble dark energy today, when the matter and dark energy densities are comparable. Tracker solutions can arrange this for a wide range of initial conditions, but fine-tuning reappears in the potential. Other proposals modify general relativity at large scales: massive gravity, brane-world models, Galileon theories and massive bigravity among them. Many predict a different growth rate for structure or a different speed for gravitational waves.\n\nMeasurements have closed off this space. The speed of gravitational waves was constrained by the neutron-star merger GW170817 in 2017 to agree with the speed of light to one part in 10^15, which rules out a large class of modified gravity models. The equation of state of dark energy from the Dark Energy Survey and the DESI survey allows only mild evolution, although DESI in 2024 and 2025 reported a hint that the equation of state might vary with time at the two to three sigma level. If confirmed, that would be a major discovery: dark energy would not be a constant. For now, the data are consistent with the simplest option, a genuine cosmological constant.',
        },
        {
          heading: 'The sequestering idea and other recent directions',
          body:
            'There are modern attempts to solve the problem by construction. In 2013, Nima Arkani-Hamed, Andrei Keren-Zur, Diego Pajer and others proposed a model that mixes global and local ingredients to sequester the vacuum energy, cancelling it dynamically while keeping the shape of the potential. Later work by Kaloper and Padilla proposed vacuum energy sequestering as a topological mechanism, and the idea has been developed in several papers. These models are ingenious but face severe constraints from cosmology and gravity tests, and none is established.\n\nA related programme asks why the cosmological constant should be small rather than zero. Classical physics allows any value. A symmetry can forbid a constant, for instance scale invariance, but that symmetry must be broken in a controlled way. The breaking could be tied to the scale of inflation or the electroweak transition. So far the difficulty is that the required breaking is many orders of magnitude smaller than any known scale, and no mechanism naturally produces such a tiny number. The problem is a precision puzzle in the same family as the hierarchy problem, where the Higgs mass is much smaller than the Planck scale.',
        },
        {
          heading: 'What would count as a solution',
          body:
            'A solution would be a principle that produces the observed value, or something close to it, without fine tuning. Candidates include a new symmetry of the vacuum, a dynamical relaxation mechanism, a statistical explanation in a multiverse, or a modification of how gravity couples to vacuum energy. Each would also be a clue about the unification of gravity and quantum theory. Cosmology can help by measuring the equation of state and its possible drift, by testing the equivalence principle and by looking for signs of new light fields.\n\nThe problem is also a useful reminder of what makes theoretical physics hard. It is not that the calculation is unknown. The relevant physics is the best-tested part of the field. The trouble is that two pillars of physics are each internally consistent and disagree about the same number by a factor that defies intuition. Many physicists expect the answer to require a conceptual step as large as the one from the ultraviolet catastrophe to Planck quantization. Until then, the cosmological constant remains a measured fact with an unexplained value, and the problem named after it remains one of the most important open questions in physics.',
        },
      ],
      connections: [
        'Quantum field theory: zero-point energies of all fields contribute to vacuum energy and create the large theoretical value.',
        'Cosmology: the dark energy density, equation of state and expansion history measure the cosmological constant.',
        'Quantum gravity: a framework that explains the small value likely requires new principles about vacuum energy and gravity.',
      ],
      uncertainty:
        'The value is measured to a few percent and is consistent with a constant. The theoretical origin of its smallness and the role of anthropic selection are unresolved.',
      career:
        'Cosmologists, particle theorists, string theorists and observational astronomers working on dark energy surveys and tests of gravity.',
      sources: [
        { label: 'Wikipedia, "Cosmological constant problem"', url: 'https://en.wikipedia.org/wiki/Cosmological_constant_problem' },
        { label: 'Weinberg, "The cosmological constant problem", Rev. Mod. Phys. 61 (1989)', url: 'https://doi.org/10.1103/RevModPhys.61.1' },
        { label: 'Wikipedia, "Cosmological constant"', url: 'https://en.wikipedia.org/wiki/Cosmological_constant' },
      ],
    },
  ],
};
