export const DEEP_ADVANCED_X = {
  id: 'extra-advanced-physics-x',
  title: 'Advanced Physics: The Firewall Paradox',
  intro:
    'Quantum mechanics says information cannot be lost. General relativity says nothing special happens at a horizon. The two claims collide in a wall of fire.',
  topics: [
    {
      id: 'the-firewall-paradox',
      title: 'The Firewall Paradox',
      kicker: 'Advanced Physics',
      minutes: 22,
      reviewed: false,
      story:
        'In 2012, four physicists, Ahmed Almheiri, Donald Marolf, Joseph Polchinski and James Sully, published a paper with a blunt title: Black Holes: Complementarity or Firewalls? They argued that three plausible assumptions cannot all be true. The first is unitarity: quantum information is never destroyed, so a black hole must evaporate in a way that preserves it. The second is that quantum field theory is valid outside a black hole, so the horizon looks smooth and empty to a falling observer. The third is that entanglement obeys a rule called monogamy. If the first two hold, the late [[hawking radiation]] must be maximally entangled with the early radiation, and the third then forbids it from also being entangled with the interior. A smooth horizon requires that entanglement. The contradiction suggests that at the horizon, a high-energy curtain called a [[firewall]] burns anything that falls in. The conflict, known as the [[firewall paradox]], has driven a decade of work on [[quantum gravity]] and the information problem.',
      sections: [
        {
          heading: 'The three assumptions that clash',
          body:
            'The argument starts with a black hole that forms from matter and then evaporates by Hawking radiation. Unitarity of quantum mechanics means the final state of the radiation must contain all the information that went into the black hole. So the radiation cannot be exactly thermal; its density matrix must have subtle correlations that encode the infalling matter. Gerard t Hooft and Leonard Susskind, with collaborators, had proposed [[black hole complementarity]]: the information is not destroyed, and an observer outside sees it in the radiation, while an observer who falls in sees a smooth horizon. The two descriptions are complementary, not contradictory, because no single observer can see both.\n\nThe AMPS argument sharpens this. Consider the radiation emitted in the early stage, before about half the black hole has evaporated. Call this early radiation R. A late Hawking particle, call it E, emitted after the half-way point, must carry information about what fell in, so it must be entangled with R in a way that restores the purity of the radiation. Now consider the interior partner B of E inside the black hole, forced by the requirement that the horizon is smooth (the vacuum is entangled across the horizon). The particle E should be entangled with B. Quantum entanglement obeys [[monogamy|monogamy of entanglement]]: if E is maximally entangled with R, it cannot also be maximally entangled with B. One of the three claims must fail.',
        },
        {
          heading: 'Why the paradox is more than a puzzle',
          body:
            'Each of the three claims is supported by strong physics. Unitarity is the core of quantum mechanics and is protected by the [[no-cloning theorem]] and the possibility of reconstructing the past from the future. The validity of quantum field theory outside black holes is supported by all observations, and the equivalence principle says a freely falling observer should not feel anything special at an [[event horizon]]. Monogamy of entanglement is a theorem for qubits and a general property of quantum states.\n\nA firewall is the failure of the second claim. If the horizon is not smooth, a falling observer meets a wall of Planck-scale energy and is destroyed before crossing. The AMPS paper itself leaned toward the conclusion that a firewall forms after the Page time, the time at which the black hole has emitted half its entropy. Before that, the radiation is too small to carry all the information, and no firewall is forced. This tension suggests that the paradox is about the late-time evaporation and the causal structure of the black hole interior. A firewall would violate the equivalence principle, since the horizon would become a physical surface. It would also be a serious problem for the ER = EPR conjecture, which requires smooth geometry from entanglement.',
        },
        {
          heading: 'Worked example: the Page time of a solar-mass black hole',
          body:
            'The Bekenstein-Hawking entropy of a black hole of mass M is S = k_B times the horizon area in Planck units divided by four. For a Schwarzschild black hole, the radius is r_s = 2 G M / c squared and the area is A = 4 pi r_s squared = 16 pi G squared M squared / c to the fourth. The number of bits of entropy is S / (k_B ln 2) = A / (4 l_P squared ln 2).\n\nPut M equal to the Sun: M = 1.989 times 10^30 kilograms. The Schwarzschild radius is 2 times 6.674 times 10^-11 times 1.989 times 10^30 / (2.998 times 10^8) squared = 2953 metres. The area is 4 pi times 2953 squared = 1.096 times 10^8 square metres. With l_P squared = 2.61 times 10^-70 square metres, the bit count is 1.096 times 10^8 / (4 times 2.61 times 10^-70 times 0.693) = 1.51 times 10^77 bits. Hawking radiation from a solar-mass black hole is mostly photons and neutrinos at a temperature of about 6 times 10^-8 kelvin, and its evaporation time is roughly 10^67 years. The Page time, when the emitted entropy reaches half the initial entropy, is about half the evaporation time, around 10^67 years. No astrophysical black hole formed in our universe has reached its Page time. The firewall debate is therefore about principle, not observation.',
        },
        {
          heading: 'Proposed escapes from the paradox',
          body:
            'Physicists have proposed many ways out. One is that a firewall does form, but only after the Page time, and the horizon is not smooth for old black holes. Another is that the early radiation R is not really independent of the late particle E: the two are parts of a single non-local quantum state, so monogamy does not apply in the way assumed. This is the essence of ER = EPR, where the entanglement between early radiation and interior passes through a wormhole that changes the geometry.\n\nA third escape uses [[quantum error correction]]. In the [[holographic|holographic principle]] picture, the interior of the black hole is encoded in the boundary radiation in a highly non-local way, similar to a logical qubit encoded in many physical qubits. Late radiation is entangled with early radiation, but the entanglement does not imply that E is a simple partner of B. The state can be arranged so that both unitarity and a smooth horizon hold, in a way that no local observer can see. A fourth escape is the idea of soft hair, proposed by Hawking, Perry and Strominger in 2016: black holes carry a huge amount of soft quantum hair at the horizon that stores information and resolves the paradox without a firewall. A fifth is that the black hole interior is not a smooth region described by quantum field theory in the usual way, and a more non-local theory is needed. None of these ideas is proven. Each has problems, and the debate is ongoing.',
        },
        {
          heading: 'Replica wormholes and the Page curve',
          body:
            'In 2019 and 2020, major progress came from the island formula. Work by Geoff Penington, and by Ahmed Almheiri, Netta Engelhardt, Donald Marolf and colleagues, computed the entropy of Hawking radiation using the replica trick. They found that for late times, the entropy is given by the minimum of two contributions: the naive Hawking calculation, which rises forever, and a contribution from a surface near the horizon, called an entanglement island, which gives a falling curve. The resulting [[page curve]] is exactly what unitarity requires. The calculations used replica wormholes, Euclidean wormholes that connect copies of the geometry.\n\nThis was a triumph for the semiclassical gravity programme. It showed that the unitary Page curve is consistent with low-energy gravity plus a suitable rule for computing entropy. But it also sharpened the firewall debate. The island formula suggests that the interior of an old black hole is encoded in the radiation in a global, non-local way. It does not tell us what an infalling observer experiences at the horizon. Some researchers argue the island calculation supports complementarity and smooth horizons. Others argue it reinforces the suspicion that local description breaks down near the horizon. The tension has not disappeared; it has moved to a more precise level.',
        },
        {
          heading: 'What the controversy reveals',
          body:
            'The firewall paradox has clarified how the information problem is connected to the structure of spacetime. It shows that the naive picture of a black hole as a smooth horizon plus unitary evaporation plus local quantum physics cannot be all true. One must give. This is a rare situation in theoretical physics: a clean logical conflict among principles that are each supported by experiments in ordinary settings. The resolution will tell us which principle breaks in quantum gravity.\n\nThe debate has also produced a suite of ideas that are now standard: monogamy of entanglement applies to all quantum states, black hole complementarity is not a complete answer, holographic codes capture how interior information is protected, and the Page curve is a consistency check for any theory of quantum gravity. It has brought together particle physicists, cosmologists and quantum information researchers. For a reader, the lasting lesson is that black holes are not just exotic objects. They are the cleanest laboratory for the conflict between gravity and quantum theory, and the firewall is the sharpest form of that conflict.',
        },
        {
          heading: 'What a resolution would need to explain',
          body:
            'A full resolution must specify what happens to an observer falling into an old black hole, how the information escapes, and why the horizon looks smooth from the outside while the radiation is nearly thermal. It must be consistent with the equivalence principle and with the no-cloning theorem. It should explain whether there is a fundamental limit on how much can be known about the interior, and how semiclassical gravity emerges from a microscopic theory. Proposals under consideration include non-local effects in quantum gravity, a reformulation of quantum mechanics itself, and holographic dualities in which the interior is never a separate place but a way of describing the radiation.\n\nWhat would count as a test? Direct observation of a firewall is impossible for astrophysical black holes, because they are too cold and too old. Laboratory analogues, such as acoustic black holes in Bose-Einstein condensates and optical analogues, probe the kinematics of horizons but not the quantum gravity content. The most likely guide is theoretical consistency: a calculation that yields the Page curve, smooth horizons and local physics from a single framework. So far, none has done all three beyond doubt. The firewall remains the most vivid statement of the information problem, and the question of what replaces the horizon is still open.',
        },
      ],
      connections: [
        'Information paradox: the firewall is the sharpest formulation of the conflict between unitarity and smooth horizons.',
        'Holography: quantum error correction and replica wormholes are the main tools used to address the paradox.',
        'Quantum information: monogamy of entanglement and no-cloning constrain any proposed resolution.',
      ],
      uncertainty:
        'No consensus exists on whether firewalls form. The island formula explains the Page curve, but the experience of an infalling observer remains unresolved.',
      career:
        'Theoretical physicists in quantum gravity, string theory and quantum information, and philosophers of physics studying spacetime and information.',
      sources: [
        { label: 'Wikipedia, "Firewall paradox"', url: 'https://en.wikipedia.org/wiki/Firewall_paradox' },
        { label: 'Almheiri, Marolf, Polchinski and Sully, "Black holes: complementarity or firewalls?", JHEP 02 (2013)', url: 'https://arxiv.org/abs/1207.3123' },
        { label: 'Wikipedia, "Black hole information paradox"', url: 'https://en.wikipedia.org/wiki/Black_hole_information_paradox' },
      ],
    },
  ],
};
