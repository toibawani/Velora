export const DEEP_ADVANCED_K = {
  id: 'extra-advanced-physics-k',
  title: 'Advanced Physics: The Landauer Principle',
  intro:
    'Forgetting costs energy. The rule that sets the minimum heat of erasing one bit connects computing to thermodynamics.',
  topics: [
    {
      id: 'the-landauer-principle',
      title: 'The Landauer Principle',
      kicker: 'Advanced Physics',
      minutes: 21,
      reviewed: false,
      story:
        'In 1961, Rolf Landauer at IBM published a short paper with a title that sounded like an accounting note: Irreversibility and heat generation in the computing process. He asked where the heat in a computer actually comes from. A switch changes state, a wire charges, a transistor amplifies, and all of this dissipates energy, but those effects could in principle be made reversible. Landauer found a step that cannot: erasing one bit of information and resetting a memory to a known state. A bit is a choice between two possibilities. Erasing it reduces the number of possibilities from two to one, which lowers the [[entropy]] of the memory. The [[second law of thermodynamics]] requires the surroundings to gain at least as much entropy, and the smallest heat that can deposit is k T ln 2, where k is the [[boltzmann constant]] and T is temperature. At room temperature that is about 2.8 times 10^-21 joules per bit. It seems tiny, yet it is a hard floor under all digital technology.',
      sections: [
        {
          heading: 'A bit is physical, and so is forgetting',
          body:
            'Claude Shannon defined one [[bit]] as the information gained when a choice among two equally likely alternatives is resolved. The unit is abstract, but every device that holds a bit uses a physical system: a capacitor charge, a magnetic domain, a transistor voltage, an electron spin. Erasing means forcing that system into a fixed state regardless of which state it was in. In logical terms, the operation maps two input states to one output state: 0 maps to 0, and 1 maps to 0. Two input histories, one output. The map is many-to-one, so it cannot be reversed from the output alone.\n\nIn the microscopic laws, time evolution is reversible. If you know the exact state of all particles, you can run the dynamics backwards. A genuinely irreversible process must therefore hide information somewhere, typically in the environment. Landauer argued that the erasure step dissipates at least k T ln 2 per bit into the surroundings, because the entropy of the memory falls by k ln 2 and the total entropy cannot fall. Heat Q = k T ln 2 flows into the bath, raising its entropy by Q/T = k ln 2. The memory falls by the same amount. The books balance. This rule is now called the [[landauer principle]].',
        },
        {
          heading: 'Worked example: how small is the limit?',
          body:
            'Take T = 300 kelvin and k = 1.381 times 10^-23 joules per kelvin. Then k T = 4.142 times 10^-21 joules, and ln 2 = 0.6931, so k T ln 2 = 2.871 times 10^-21 joules per bit. Erasing a 1 gigabyte memory, which holds about 8 times 10^9 bits, would release at least 2.3 times 10^-11 joules, roughly the energy of a single slow air molecule. Modern flash memory takes about 10^-16 to 10^-17 joules per cell to program, five orders of magnitude above the Landauer floor. Transistors switching in a processor dissipate around 10^-16 to 10^-18 joules per operation depending on size and voltage.\n\nBut the comparison must be careful. The Landauer cost is only for logical erasure. Charging wires and transistors is irreversible in current designs and costs far more. Reversible computing tries to avoid the gap by never erasing. Running a current computer at the [[landauer limit]] is not a matter of better manufacturing. It requires changing the logic so that every operation keeps enough information to be undone. That is possible in principle, and reversible logic gates such as the Fredkin gate and the Toffoli gate have been built, but the overhead in memory and time is large. At very low temperature the limit falls. At 4 kelvin, k T ln 2 is 3.8 times 10^-23 joules, and at 0.1 kelvin it is 9.5 times 10^-25 joules. This matters for superconducting and quantum electronics, where the walls are tiny but the switching energies are not.',
        },
        {
          heading: 'Maxwell demon and the price of information',
          body:
            'Landauer work grew out of a long argument about a tiny imaginary being. In 1867 James Clerk Maxwell imagined a tiny [[demon|maxwell demon]] that watches molecules in a box and opens a small door to sort fast molecules to one side and slow ones to the other. That would heat one side and cool the other, apparently violating the second law. Leo Szilard formalized the idea in 1929 with a one-particle engine. The resolution, argued by Leon Brillouin, Denis Gabor and then Landauer and Charles Bennett, is that the demon must gather and store information about the molecules. When its memory is full, it must erase bits to keep working, and each erasure costs k T ln 2. The heat dumped in the erasure more than compensates the cooling it achieved.\n\nThe argument makes information a physical quantity with thermodynamic consequences. It does not matter whether the demon is conscious or mechanical. Any device in a cycle must return to its starting state. If its memory ends different from how it started, it has changed the universe in a way that must be accounted for. The Landauer cost is the accounting. There is a large literature on the exact assumptions. Some papers question whether the cost applies when the memory is not in equilibrium with the bath, or when the erasure is done adiabatically. The consensus is that [[logical irreversibility]] costs at least k T ln 2 in the idealised limit, and that any apparent exception moves the cost somewhere else.',
        },
        {
          heading: 'The experiments that measured erasure heat',
          body:
            'Testing Landauer directly took decades because 10^-21 joules is tiny compared with noise. In 2012, a team led by Eric Lutz in Stuttgart published an experiment in Nature using a single colloidal particle held in an optical tweezer as a one-bit memory. Two potential wells represented 0 and 1. The particle started in one well, and a tilted laser potential erased the bit by forcing it into the other well. When the erasure was slow and nearly reversible, the heat produced approached k T ln 2 from above, and the probability distribution matched the theoretical bound.\n\nSince then, several groups have measured erasure in electronic circuits, nanomagnets, superconducting systems and single-electron devices. Experiments with nanomagnets at room temperature by Hong and colleagues in 2016 measured heat per bit consistent with Landauer within uncertainty. In 2018, researchers at CEA and others tested erasure with feedback and at different speeds, tracing the tradeoff between speed and dissipation. Slower erasure costs less, in agreement with finite-time thermodynamics. The results support the principle as a bound, not merely a conjecture, though no experiment can prove a limit valid for all possible devices.',
        },
        {
          heading: 'Why real computers are far from the floor',
          body:
            'A modern data centre uses about 10^-18 to 10^-16 joules per logic operation, and a large fraction goes to moving data and cooling rather than to logical irreversibility. The gap to k T ln 2 is enormous, which is why [[reversible computing]] is a research subject rather than a product. Even if every transistor were reversible, the energy needed to communicate, clock and maintain memory against errors would remain. Error correction itself erases syndrome bits and costs Landauer-like heat per bit corrected.\n\nQuantum computing has a different relation to the principle. Qubits and quantum gates are unitary and reversible in their ideal description, so no Landauer cost is incurred by the logic. Measurement and reset erode the advantage. A superconducting qubit reset in a few microseconds dumps energy into the cold bath, and the cooling cost to remove that heat at room temperature, divided by the efficiency of refrigeration, dominates the wall-plug energy. At the scale of a million qubits, the heat load is an engineering constraint. The Landauer bound at millikelvin is tiny, but the refrigerator is not.',
        },
        {
          heading: 'Information, gravity and the holographic bound',
          body:
            'Landauer ties information to entropy at a given energy and temperature. A more general bound comes from black hole physics. [[The Bekenstein bound|bekenstein bound]] limits the information that can fit in a region to something proportional to its surface area and energy, and the [[holographic principle]] suggests that the ultimate description of a volume of space lives on its boundary. These results, from Jacob Bekenstein and Stephen Hawking in the 1970s and from Gerard t Hooft and Leonard Susskind in the 1990s, suggest that information is fundamental to physics and that space itself may be built from it.\n\nThe Landauer principle plays a role in these arguments. If information is destroyed, entropy or area bounds are violated. Black hole evaporation appears to destroy the information that fell in, which led to the black hole information paradox. Most physicists now expect that the information comes back out in subtle correlations, consistent with unitarity. The Landauer principle is the everyday, laboratory-sized example of the same idea: logical erasure is not a cheap abstract step. It is a physical event that leaves a trace in the world.',
        },
        {
          heading: 'The open edges',
          body:
            'Three questions remain active. First, what is the correct cost of erasure in small systems far from equilibrium, where fluctuations matter and the bound becomes a distribution rather than a single number? Fluctuation theorems, such as the Jarzynski equality, relate the average work to free energy differences, and refinements of Landauer for finite-time and finite-size protocols are measured in single-molecule experiments.\n\nSecond, can reversible computing scale to practical machines? Adiabatic circuits, superconducting reversible logic and optical computing have all been proposed. The obstacles are memory density, clocking and the need for garbage collection. Researchers estimate that reversible computing could cut energy per operation by orders of magnitude for specific applications, but nobody has built a general machine that beats conventional CMOS by a wide margin.\n\nThird, does the principle need modification when the memory is entangled with other systems, as in a quantum computer? Work on quantum Landauer principles suggests that erasing quantum information, including correlations, costs at least k T ln 2 per qubit under suitable conditions, with subtleties about the erasure map and the reference system. Since quantum error correction produces lots of discarded syndrome information, the thermodynamics of erasure could matter for future large-scale machines.\n\nWhat began as an engineer asking where the heat in a computer comes from became a bridge between information theory, statistical mechanics and gravitation. The next time a file is deleted, a small amount of entropy is paid into the physical world. The price is about 2.8 times 10^-21 joules per bit at room temperature, and no engineering can undercut it.',
        },
      ],
      connections: [
        'Thermodynamics: Landauer cost is a direct consequence of the second law and the link between entropy and information.',
        'Computer engineering: reversible computing and low-power electronics are shaped by the limit on erasing bits.',
        'Black hole physics: Bekenstein-Hawking entropy and the holographic principle extend the same logic to spacetime.',
      ],
      uncertainty:
        'The Landauer bound is experimentally supported in several systems. Exact costs for fast, finite, fluctuating quantum erasure remain an active research area.',
      career:
        'Computer architects, condensed matter experimentalists, quantum hardware engineers and statistical physicists working on nonequilibrium systems.',
      sources: [
        { label: 'Wikipedia, "Landauer principle"', url: 'https://en.wikipedia.org/wiki/Landauer%27s_principle' },
        { label: 'Landauer, "Irreversibility and heat generation in the computing process", IBM J. Res. Dev. 5 (1961)', url: 'https://doi.org/10.1147/rd.53.0183' },
        { label: 'Bennett, "The thermodynamics of computation: a review", Int. J. Theor. Phys. 21 (1982)', url: 'https://doi.org/10.1007/BF02084158' },
      ],
    },
  ],
};
