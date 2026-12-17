export const DEEP_ADVANCED_R = {
  id: 'extra-advanced-physics-r',
  title: 'Advanced Physics: The Cosmic Neutrino Background',
  intro:
    'Nearly four hundred neutrinos from the first second of the universe pass through your body every cubic centimetre, every second. Nobody has seen them yet.',
  topics: [
    {
      id: 'the-cosmic-neutrino-background',
      title: 'The Cosmic Neutrino Background',
      kicker: 'Advanced Physics',
      minutes: 21,
      reviewed: false,
      story:
        'In 1930, Wolfgang Pauli suggested a tiny neutral particle to explain missing energy in beta decay. Enrico Fermi named it the neutrino, and it took twenty-six years to detect one. In the 1950s, physicists studying the young universe realised that neutrinos must have filled space just as photons did. Today that relic sea, the [[cosmic neutrino background]], is the second most abundant particle population in the universe after the photons of the [[cosmic microwave background]]. About 336 neutrinos and antineutrinos occupy every cubic centimetre, with energies around 0.17 millielectronvolts. Their temperature is 1.95 kelvin. They stream through the Earth almost without a trace. No detector has ever captured a single one of them, and yet their existence is one of the most robust predictions in cosmology.',
      sections: [
        {
          heading: 'A relic sea from the first second',
          body:
            'In the hot early universe, weak interactions kept neutrinos in thermal equilibrium with electrons, positrons and photons. At a temperature of about 1 megaelectronvolt, around one second after the [[big bang]], the weak interaction became too slow to keep up with the expansion. The neutrinos decoupled: they stopped scattering and began to free-stream. Their remaining thermal distribution was set at that moment, with a temperature of roughly 10^10 kelvin.\n\nShortly afterwards, electrons and positrons annihilated, heating the photons but not the decoupled neutrinos. The photon temperature therefore rose relative to the neutrino temperature by a factor of (11/4) to the power one third. Since photons today have a temperature of 2.725 kelvin, the [[relic neutrinos|relic neutrino]] should have a temperature of 2.725 times (4/11) to the one third, which is 1.95 kelvin. This is a prediction of the standard thermal history. It does not depend on any property of neutrinos except that they decoupled before electron-positron annihilation and were light enough to stay relativistic at that time. If they were heavier, the story changes, which is one way the background constrains neutrino masses.',
        },
        {
          heading: 'Worked example: temperature, energy and number density',
          body:
            'Start with the photon temperature T_gamma = 2.725 kelvin. The ratio r = (4/11) to the one third. Compute 4/11 = 0.3636, and its cube root is about 0.7138. Multiply: T_nu = 2.725 times 0.7138 = 1.945 kelvin, often quoted as 1.95 kelvin.\n\nThe mean energy of a massless fermion in a thermal bath at temperature T is about 3.15 k T, where k = 8.617 times 10^-5 electronvolts per kelvin. With T = 1.945 kelvin, k T = 1.676 times 10^-4 electronvolts, so the typical neutrino energy is about 5.3 times 10^-4 electronvolts. The number density of one species of massless neutrino plus its antiparticle after decoupling is 3/4 of the photon number density times (T_nu / T_gamma) cubed, with the photon density 2 zeta(3) / pi squared times (k T_gamma / hbar c) cubed, which comes to 411 photons per cubic centimetre. The factor is (3/4) times the ratio cubed, so each neutrino species with its antiparticle contributes (3/4) times 0.3636 times 411 = 0.2727 times 411 = 112 particles per cubic centimetre. For the three active flavours, electron, muon and tau, the total is about 336 neutrinos and antineutrinos per cubic centimetre. That density is enormous for such light particles: it is comparable to the number of photons in the cosmic microwave background and vastly larger than the density of atoms in the intergalactic medium.',
        },
        {
          heading: 'Are the relic neutrinos massive?',
          body:
            'The discovery of [[neutrino oscillation]] in 1998 changed the picture. Neutrinos change flavour as they travel, which requires at least two of them to have non-zero masses. The mass differences measured are tiny: the solar splitting is about 7.5 times 10^-5 square electronvolts, giving a difference around 0.0087 electronvolts, and the atmospheric splitting is about 2.5 times 10^-3 square electronvolts, giving around 0.05 electronvolts. The absolute scale is not fixed by oscillations. Laboratory experiments give upper limits. The KATRIN tritium decay experiment reported a limit on the effective electron neutrino mass of about 0.45 electronvolts in 2025, and cosmology constrains the sum of the three masses to below roughly 0.1 electronvolts counting the standard model plus minimal assumptions.\n\nThe relic neutrinos have energies around 1.7 times 10^-4 electronvolts from the thermal bath. If the lightest neutrino has a mass below about 10^-4 electronvolts, many relic neutrinos would still be relativistic today. If the masses are heavier, as oscillation data prefer for at least one state, the relic particles are non-relativistic and slow, clustering in the gravitational wells of galaxies and clusters. This clustering would increase their local density near Earth and make them slightly easier to catch. The distinction between relativistic and non-relativistic relic neutrinos is a key target for future detectors.',
        },
        {
          heading: 'How to catch a neutrino that is almost invisible',
          body:
            'A relic neutrino has an energy of around 10^-4 electronvolts, far too low to trigger the usual inverse beta decay reaction used in reactor and solar neutrino detectors, which needs energies above 1.8 megaelectronvolts. The proposed method is different. A nucleus of tritium can absorb a relic neutrino and turn into a helium-3 ion and an electron, releasing an energy equal to the neutrino mass plus the small kinetic energy, if the neutrino is heavy enough. The PTOLEMY project, led by physicists in Italy and the United States, plans to use a large tritium target and a tiny cryogenic detector to look for the electron from this capture. The expected rate is of order a few events per year per gram of tritium, even with the local enhancement from clustering, so the challenge is background rejection at the level of parts in 10^18 or better.\n\nOther ideas use coherent scattering, where a neutrino transfers a tiny momentum kick to a whole nucleus, or the weak magnetic moment of neutrinos. None of these experiments has reported a detection. A detection would measure not just the background but its effect: the density and polarization of relic neutrinos may have imprinted a small wiggle on the cosmic microwave background at the level of 10^-6 in temperature and polarization, and future surveys such as CMB-S4 and LiteBIRD aim to reach that precision. If they do, the cosmic neutrino background will have been detected through its gravitational and weak effects long before any direct capture.',
        },
        {
          heading: 'What the relic sea tells us about the universe',
          body:
            'The number of neutrino species affects the expansion rate in the early universe. More neutrino species makes the universe expand faster at fixed temperature, which changes the production of helium and deuterium during [[nucleosynthesis]] and shifts the damping scale of cosmic microwave background anisotropies. Planck and other experiments measure the effective number of neutrino species, N_eff, to be 2.99 plus or minus 0.17, in excellent agreement with the standard model prediction of 3.044. The small excess above 3 comes from subtle effects of neutrino oscillations and finite-temperature corrections. This measurement confirms that the universe contained the predicted relativistic neutrino background at one second after the big bang.\n\nIf a fourth light neutrino existed, it would change N_eff and the light element abundances. A [[sterile neutrino]], hypothetical and heavier than the active states, could mix with them and alter the picture. Oscillation anomalies once suggested such a state, but more data have not confirmed it. The cosmic neutrino background therefore provides a laboratory for testing neutrino physics and the thermal history of the universe at once. It also connects to the [[baryon asymmetry]] through lepton asymmetry: a large neutrino-antineutrino asymmetry would change the nucleosynthesis yields, and current data allow only a small asymmetry, of order a few percent at most.',
        },
        {
          heading: 'The mystery of the masses and the cosmic web',
          body:
            'Massive neutrinos behave differently from photons. At early times they are relativistic, then they slow and cluster. Because they free-stream over large distances while relativistic, they wash out small-scale structure, suppressing the growth of matter fluctuations on scales below the free-streaming length. The effect is small for the measured mass differences but sensitive to the absolute mass scale. Cosmological surveys of galaxy clustering and weak gravitational lensing therefore put the tightest bounds on the sum of neutrino masses, with the DESI 2024 results and Planck data giving limits around 0.07 to 0.1 electronvolts depending on the cosmological model.\n\nThe origin of neutrino mass is not explained by the standard model. In the simplest extension, a heavy right-handed neutrino partners each light neutrino, and the see-saw mechanism makes the light masses small because the heavy partner is very heavy. That heavy partner would have been produced in the early universe and its decays could have created the matter-antimatter asymmetry through leptogenesis. If so, the same physics that explains neutrino masses also explains why there is matter in the universe. Relic neutrinos are therefore a window onto two of the biggest open problems in particle physics.',
        },
        {
          heading: 'A background waiting for its moment',
          body:
            'The cosmic neutrino background is a striking example of a prediction that is certain and invisible. Every independent line of evidence, from the expansion rate of the early universe, from light element abundances, from the cosmic microwave background, and from neutrino oscillation experiments, agrees that the relic sea exists with the density and temperature calculated above. Yet no direct observation exists. The properties of neutrinos, their masses, their mixing angles and their possible asymmetry, decide the details. For the next decade, the field is preparing both direct detection experiments and precision cosmology to look at the oldest light and the oldest matter in the universe.\n\nIt is worth pausing on the picture. One second after the big bang, neutrinos stopped interacting with the rest of the universe. Since then they have travelled freely, cooling as space expanded, passing through stars, planets and us. Each cubic centimetre around you holds hundreds of them. They are the oldest matter in existence, older than the atoms in your body and older than the first stars. A single capture would be a message from that moment, and a measurement of a temperature and density set before the first second of the cosmic story.',
        },
      ],
      connections: [
        'Cosmology: the relic neutrino density and temperature are fixed by the same decoupling physics that sets the photon background.',
        'Neutrino physics: oscillation masses, the see-saw mechanism and laboratory limits shape what the background can be.',
        'Structure formation: massive neutrinos suppress small-scale clustering and are constrained by galaxy surveys.',
      ],
      uncertainty:
        'The background is predicted with high confidence but has not been detected directly. The absolute neutrino masses and the mass ordering remain unknown.',
      career:
        'Cosmologists, neutrino experimentalists and particle theorists working on early-universe physics and low-energy detectors.',
      sources: [
        { label: 'Wikipedia, "Cosmic neutrino background"', url: 'https://en.wikipedia.org/wiki/Cosmic_neutrino_background' },
        { label: 'Wikipedia, "Neutrino"', url: 'https://en.wikipedia.org/wiki/Neutrino' },
        { label: 'Planck Collaboration, "Planck 2018 results. VI. Cosmological parameters", Astron. Astrophys. 641 (2020)', url: 'https://doi.org/10.1051/0004-6361/201833910' },
      ],
    },
  ],
};
