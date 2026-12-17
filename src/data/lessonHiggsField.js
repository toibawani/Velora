export const DEEP_ADVANCED_H = {
  id: 'extra-advanced-physics-h',
  title: 'Advanced Physics: The Higgs Field',
  intro:
    'The invisible field that fills the universe and gives mass to the particles that make up matter.',
  topics: [
    {
      id: 'the-higgs-field',
      title: 'The Higgs Field',
      kicker: 'Advanced Physics',
      minutes: 22,
      reviewed: false,
      story:
        'In the autumn of 1964, three separate groups realised that a hidden field could be the reason the weak force is weak. Philip Anderson had already seen the idea in superconductivity. Peter Higgs in Edinburgh wrote two papers, and Francois Englert and Robert Brout in Brussels published shortly before him. Their proposal did not look like matter at all. It was a field with a strange potential shaped like the bottom of a wine bottle, with a ring of lowest points and a hump in the middle. The field settles somewhere on that ring, and the direction of settling breaks a symmetry, a process called [[spontaneous symmetry breaking]]. The W and Z bosons that carry the weak force acquire mass by moving through the field, while the [[photon]] stays massless. Fifty years later, on 4 July 2012, the ATLAS and CMS experiments at the Large Hadron Collider announced they had found a new particle at about 125 gigaelectronvolts. It was the [[higgs boson]], the smallest ripple of the field that fills all of space.',
      sections: [
        {
          heading: 'A field that is not zero in empty space',
          body:
            'Every [[quantum field]] has a lowest energy state. For the electromagnetic field that state is zero everywhere, so empty space has no electric or magnetic field. The Higgs field is different because its energy is lowest not at zero, but at a nonzero value. At the centre of the bottle-bottom potential the field is at a high slope, unstable like a ball on a hilltop. The field rolls into the valley and picks a direction on the circle of minima. The magnitude of the field in the vacuum is not a free parameter of the theory; it is fixed by the measured masses of the W and Z bosons, about 246 gigaelectronvolts when written as a vacuum expectation value.\n\nA field with a nonzero value in the vacuum sounds like magic, but it is measured indirectly every time we study weak interactions. The Fermi coupling constant, known precisely from muon decay, is related to that value. In the early universe, when temperatures were above about 100 gigaelectronvolts, the field sat at the symmetric centre of the potential. As the universe cooled, the [[electroweak symmetry]] broke, the field rolled into the valley, and the weak bosons became heavy. This cosy picture is now standard, although the dynamics of that transition are not directly observed.',
        },
        {
          heading: 'The mechanism: mass from a continuous interaction',
          body:
            'In the underlying [[gauge symmetry]], the weak force and electromagnetism are two faces of one force. Gauge invariance normally forbids a mass term for the force carriers, because adding mass by hand destroys the symmetry. The [[higgs mechanism]] solves this because the vacuum itself is not symmetric. Interactions with the nonzero background field act like a drag on the W and Z bosons and stop them from propagating freely. The photon stays massless because it corresponds to the unbroken symmetry direction around the valley, along which the potential is flat.\n\nFermions get mass in a different way. The [[standard model]] includes Yukawa couplings, interactions between the Higgs field and the left-handed and right-handed fermion fields. When the Higgs field takes its vacuum value, each fermion behaves as if it has a mass proportional to its coupling strength. The top quark, with mass about 173 gigaelectronvolts, couples almost 1, and the electron, 0.511 megaelectronvolts, couples about one part in 350,000. Nobody knows why the couplings take these values. They are among the fifteen or so numbers that the standard model accepts without explanation.',
        },
        {
          heading: 'Worked example: the W and Z masses from the vacuum value',
          body:
            'The masses of the weak bosons are fixed by the gauge couplings and the Higgs vacuum value v. In the standard model, m_W = g v / 2, where g is the weak coupling constant measured in electron-proton scattering and beta decay, about 0.653. Using m_W = 80.4 gigaelectronvolts gives v = 2 m_W / g = 160.8 / 0.653 = 246 gigaelectronvolts.\n\nThe Z boson mass follows from the same value and the mixing of weak and electromagnetic couplings: m_Z = m_W / cos(theta_W), where theta_W is the weak mixing angle. The measured m_Z is 91.19 gigaelectronvolts, so cos(theta_W) = 80.4 / 91.19 = 0.882, giving theta_W of about 28 degrees. The same vacuum value gives the Fermi constant through a different combination: G_F / (hbar c)^3 = 1 / (sqrt(2) v^2). Inserting v = 246 gigaelectronvolts and the known conversion factor gives G_F = 1.166 times 10^-5 inverse gigaelectronvolts squared, which agrees with muon lifetime measurements. A single number links beta decay, the W mass and the Z mass. That consistency is why physicists trusted the mechanism before they found the boson.',
        },
        {
          heading: 'The boson, and the hunt for it',
          body:
            'A ripple in the field is a Higgs boson. Its mass is not predicted by the mechanism, because the curvature of the potential near the vacuum is a free parameter. The mass could have been anywhere from a few gigaelectronvolts to several hundred. This made the search hard, because the production rate falls quickly above about 140 gigaelectronvolts and because the Higgs decays in many ways, none of them dominant enough to be easy.\n\nIn July 2012, both ATLAS and CMS saw a narrow bump at about 126 gigaelectronvolts in the two-photon channel and in the four-lepton channel. The two-photon signal is especially clean because the decay runs through a virtual loop of top quarks or W bosons. By 2013 the properties measured were consistent with the standard model scalar. In 2013 Higgs and Englert shared the Nobel Prize. Later measurements confirmed couplings to the tau lepton, to bottom quarks, to top quarks through production, and to W and Z pairs. In 2018 the CMS and ATLAS collaborations observed the decay to a bottom quark pair, a hard mode drowned in background. The Higgs also decays to b quarks about 58 percent of the time, to W pairs about 21 percent, and to gluons about 8 percent.',
        },
        {
          heading: 'Why ordinary matter owes its mass to it, but not all of it',
          body:
            'Here is a fact that surprises many readers. About 99 percent of the mass of a proton comes not from the Higgs field but from the strong force binding its quarks. The quarks themselves do get mass from the Higgs, but their masses are only a few megaelectronvolts each, while the proton is 938 megaelectronvolts. If the Higgs coupling vanished, quarks and electrons would become massless, and atoms would not hold together in the way they do. The proton would still be heavy, but the electron orbit would change, and matter as we know it would not exist.\n\nMore precisely, the electron mass sets the size of atoms. If the electron mass were much smaller, atoms would be larger and weaker, and chemistry would be very different. If the top quark mass were much larger or the Higgs much heavier, the standard model could predict instabilities of the vacuum on long time scales. These sensitivities are why some physicists ask whether the values are set by selection or coincidence, a question about the fine-tuning of the universe rather than about the mechanism itself.',
        },
        {
          heading: 'The vacuum may not be guaranteed stable',
          body:
            'A subtle feature of the Higgs potential is that quantum corrections from the top quark drive the potential down at very high energy. The measured Higgs mass of 125 gigaelectronvolts puts the standard model in a strange place: the potential turns over at around 10^10 to 10^11 gigaelectronvolts, inside the window of validity of the theory. In other words, our vacuum could be metastable, a long-lived shallow well separated by a huge barrier from a deeper minimum. The lifetime depends on the exact top quark mass, and it is enormously longer than the age of the universe for central values. This is the [[false vacuum]] scenario, and it connects the Higgs field to the physics of the early universe and to inflation.\n\nNew physics beyond the standard model could cut off the running of the couplings before the potential turns over. Supersymmetry, extra dimensions and axion-like fields all change the story. So far, no partner particles have appeared at the LHC, and precision measurements of the Higgs and top masses are the most direct handle on this question. The 125 gigaelectronvolt value sits, as far as anyone can tell, exactly near the edge of stability. Whether that is a hint or a coincidence is an open question.',
        },
        {
          heading: 'What remains unknown',
          body:
            'We still do not know what sets the form of the Higgs potential. The standard model simply postulates the bottle-bottom shape. We do not know whether there is one Higgs doublet or several, as supersymmetry predicts, or whether the Higgs is made of smaller constituents in some deeper theory. The coupling to the electron, required by the Yukawa structure, is far too small to have been measured directly until very recently, and only through rare Higgs decays have experiments begun to approach it. Precision Higgs physics, at future colliders and through measurements at the LHC, is now a major research programme.\n\nNor does the Higgs field explain dark matter or dark energy. It is not the source of the [[cosmological constant]], and its contribution to the vacuum energy is many orders of magnitude away from the observed [[dark energy]] density. It gives mass to the known particles, explains why the weak force has a short range, and makes the existence of stable, structured atoms possible. Those are mighty claims for a field nobody has seen directly, known only through the particle that ripples in it.',
        },
      ],
      connections: [
        'Quantum field theory: the Higgs mechanism is a worked example of spontaneous symmetry breaking in a gauge theory.',
        'Cosmology: the electroweak transition and the stability of the Higgs vacuum shape early-universe physics.',
        'Particle experiments: Higgs couplings test the standard model and probe physics at energies beyond direct reach.',
      ],
      uncertainty:
        'The Higgs boson and its standard-model couplings are well measured. The origin of the potential, the stability of the vacuum and the tiny Yukawa couplings remain unexplained.',
      career:
        'Experimental particle physicists at colliders, neutrino and dark-matter detectors, and theorists working on the hierarchy problem and early-universe transitions.',
      sources: [
        { label: 'Wikipedia, "Higgs mechanism"', url: 'https://en.wikipedia.org/wiki/Higgs_mechanism' },
        { label: 'Wikipedia, "Higgs boson"', url: 'https://en.wikipedia.org/wiki/Higgs_boson' },
        { label: 'Standard Model, Electroweak Theory and the Higgs Mechanism, PDG Review', url: 'https://pdg.lbl.gov/' },
      ],
    },
  ],
};
