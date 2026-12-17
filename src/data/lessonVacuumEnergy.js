export const DEEP_ADVANCED_I = {
  id: 'extra-advanced-physics-i',
  title: 'Advanced Physics: Vacuum Energy',
  intro:
    'Empty space has an energy density. The trouble is that no one can explain why it is so small.',
  topics: [
    {
      id: 'vacuum-energy',
      title: 'Vacuum Energy',
      kicker: 'Advanced Physics',
      minutes: 21,
      reviewed: false,
      story:
        'Dark energy was discovered in 1998, when two supernova teams found that distant explosions were dimmer than expected and the expansion of the universe was accelerating. The simplest explanation is a [[constant energy density of empty space|vacuum energy]], the [[cosmological constant]] that Einstein had introduced in 1917 and later called his biggest blunder. But the theory of [[quantum field theory]] says empty space cannot have zero energy. Every field has [[zero-point energy]] that cannot be removed, and summing over all the modes in space gives an enormous number. In 1989 Steven Weinberg wrote a famous review of the problem and concluded that the mismatch was about 120 orders of magnitude. Nobody has solved it. The vacuum energy may be the single most glaring loose end in fundamental physics, and it sits in plain sight in the sky above us.',
      sections: [
        {
          heading: 'Why the vacuum cannot sit still',
          body:
            'Take the simplest [[quantum field]], a massless boson in a box of side L. Its modes have frequencies omega_k = c k, where k is the wave number. Each mode is a harmonic oscillator whose lowest energy is hbar omega_k / 2. Summing that half-quantum over every mode up to some maximum wave number K gives a vacuum energy density that grows like K to the fourth power. A box of 1 cubic metre with a cutoff at the scale of the [[standard model]] would hold an absurd amount of energy. This sum is physically meaningful in some contexts: when boundaries restrict the modes, the difference produces the [[casimir effect]]. But the absolute sum has no natural cutoff, and gravity feels everything, including vacuum energy.\n\nMatter, radiation and vacuum energy all gravitate. The field equations of general relativity respond to total energy density, so a constant vacuum density acts like a cosmological constant. A positive vacuum energy accelerates expansion, because it does not thin out as space grows. Observations of supernovae, the [[cosmic microwave background]] and baryon acoustic oscillations agree that about 69 percent of the energy in the present universe is dark energy with an equation of state close to minus one. The measured energy density is about 5.7 times 10^-10 joules per cubic metre, equivalent to a few protons per cubic kilometre.',
        },
        {
          heading: 'Worked example: the size of the mismatch',
          body:
            'Estimate the vacuum energy density by summing field modes up to the [[planck scale]], where quantum gravity is expected to change the rules. The Planck energy is E_P = sqrt(hbar c^5 / G) = 1.22 times 10^19 gigaelectronvolts = 1.96 times 10^9 joules. The Planck length is l_P = sqrt(hbar G / c^3) = 1.62 times 10^-35 metres. A natural estimate for the density is one Planck energy per Planck volume: (1.96 times 10^9 joules) / (1.62 times 10^-35 metres) cubed.\n\nThe Planck volume is (1.62 times 10^-35)^3 = 4.25 times 10^-105 cubic metres. Dividing gives 0.46 times 10^114 joules per cubic metre, about 10^113 joules per cubic metre. Compare with the observed dark energy density of 5.7 times 10^-10 joules per cubic metre. The ratio is 10^113 / 5.7 times 10^-10, about 1.8 times 10^122. The logarithm base ten is 122.2, close to the deficit of 120 orders of magnitude often quoted; the exact number depends on which cutoff and which fields you count.\n\nA modern quantum field theory with the known particle content and a cutoff just below gravity gives a similar disaster. Cancellations from supersymmetry could soften the divergence, but supersymmetry must be broken in our world, and a breaking scale of 1 TeV still leaves a mismatch of about 60 orders of magnitude. The measurement is one of the most precise in cosmology. The calculation of the absolute value is impossible with current knowledge.',
        },
        {
          heading: 'Cutoffs, running and the possibility of a cancellation',
          body:
            'The naive sum depends on the cutoff, which is a clue that it is not the right question. In [[renormalisation|renormalisation]] of a flat-space quantum field theory, divergent zero-point energy is subtracted and only energy differences are kept. This works beautifully for the Casimir force and for scattering. Gravity, however, couples to absolute energy, and in general relativity there is no adjustment that removes a vacuum term without also changing the gravitational field. Einstein already had a cosmological constant, and quantum corrections shift its value. The problem is not that the calculation is hard. It is that the physics of why the result is so tiny, yet not zero, is unknown.\n\nSeveral proposals exist. Supersymmetry pairs bosons and fermions whose zero-point energies cancel, but it must break, and the residual should be visible unless the scale is tiny. String theory has a vast landscape of possible vacua, with different values of the vacuum energy, and some versions contain no free parameters with which to tune it. Anthropic selection usually enters: carbon-based life needs structure to form, and too large a vacuum energy would prevent galaxy formation. The argument constrains the value to something not vastly larger than observed, but it does not predict it. A symmetry, such as a self-tuning mechanism or a dynamical relaxation, would be more satisfying. None has a complete working model.',
        },
        {
          heading: 'Is dark energy really vacuum energy?',
          body:
            'Observations are consistent with a cosmological constant but do not prove it. The equation of state w, defined as the ratio of pressure to energy density, is precisely minus one for a true vacuum energy. Current constraints from the [[cosmic microwave background]], supernovae and acoustic data sit around w = -1 within a few percent, with a mild preference in some datasets for evolution at low redshift. Proposals include [[quintessence]], a slowly rolling field with w slightly above minus one, modified gravity that mimics acceleration, and models where dark energy is a composite of new physics.\n\nA key puzzle is the coincidence problem: why is the dark energy density comparable to the matter density today, when they scale so differently with expansion? A true constant has no explanation for the timing, and the ratio of dark to ordinary matter happens to be O(1) only in this epoch. Dynamical models with tracker solutions try to arrange the timing, but tend to introduce new fine-tuning. So far, w = -1 is doing well, and the data show no evidence for anything else. The Euclid satellite, the Vera Rubin Observatory and DESI are narrowing the range.',
        },
        {
          heading: 'What the vacuum is not',
          body:
            'It is tempting to think of the vacuum as a sea of virtual particles that pop in and out of existence. The [[virtual particle]] picture is a useful bookkeeping device for Feynman diagrams, not a literal description. What is real is the quantum field in its lowest state, a state that is not a state of zero activity. The field is delocalised, with correlations at all distances. When you move a boundary, you change the spectrum of modes, and the energy changes, which is the Casimir force. When the field sits in curved spacetime, the same state is seen as thermal by an accelerated observer, which is the [[unruh effect]].\n\nIn quantum gravity, the vacuum may not even be a single state. Different phases of the vacuum, such as a high-temperature symmetric phase in the early universe, can have different energies. Transitions between them may proceed by bubble nucleation, as in the [[false vacuum]] scenario. The standard model Higgs field contributes to the vacuum energy density through its potential; the measured Higgs mass and vacuum value give a negative contribution, about minus lambda v^4 / 4, which with v = 246 GeV and lambda = 0.13 gives roughly minus 10^16 joules per cubic metre, about 10^25 times the observed dark energy density. Other contributions are far larger. This is the same puzzle in a different guise.',
        },
        {
          heading: 'Can experiments find the answer?',
          body:
            'Laboratory experiments cannot measure the absolute vacuum energy directly. They measure differences, as in Casimir force measurements and tests of the Lamb shift. Cosmology is the only laboratory where absolute vacuum energy gravitates. The cosmic microwave background temperature is 2.725 kelvin, and its anisotropies at the level of one part in 100,000 give a precise budget of the universe. Future surveys will measure neutrino masses, spatial curvature and the time evolution of dark energy more tightly by factors of ten.\n\nA deeper route is to look for variations in fundamental constants or for signals of a light scalar field, the kind that might drive vacuum decay or act as dark energy. Atomic clocks now compare frequencies to one part in 10^18, and any drift of the fine-structure constant over cosmic time would show up in quasar spectra. So far the constants look constant to the limits of measurement. The absence of new light fields itself constrains many ideas for solving the vacuum energy problem.\n\nWhat would count as success? A derivation of the observed value from a symmetry or a dynamical principle, with no free tuning. Failing that, a proof that the question is ill-posed. Philip Anderson and others have argued that the calculation is being done in the wrong variables, since in a theory that includes gravity the cosmological constant is simply a parameter set by boundary conditions. That may be true, but it does not tell us why the parameter is small. For now, the vacuum energy stands as a measured fact with an unexplained size.',
        },
      ],
      connections: [
        'Cosmology: dark energy is the leading explanation for accelerated expansion and is consistent with a cosmological constant.',
        'Quantum field theory: zero-point energies of fields contribute to vacuum energy and are probed by the Casimir effect.',
        'Quantum gravity: a theory that resolves the vacuum energy problem likely needs to explain the small cosmological constant.',
      ],
      uncertainty:
        'The dark energy density is measured to a few percent. Its interpretation as vacuum energy, and why it is roughly 120 orders of magnitude below naive estimates, are unresolved.',
      career:
        'Cosmologists, string theorists and observational astronomers working on dark energy surveys, gravity tests and precision measurements of fundamental constants.',
      sources: [
        { label: 'Wikipedia, "Vacuum energy"', url: 'https://en.wikipedia.org/wiki/Vacuum_energy' },
        { label: 'Wikipedia, "Cosmological constant problem"', url: 'https://en.wikipedia.org/wiki/Cosmological_constant_problem' },
        { label: 'Weinberg, "The cosmological constant problem", Rev. Mod. Phys. 61 (1989)', url: 'https://doi.org/10.1103/RevModPhys.61.1' },
      ],
    },
  ],
};
