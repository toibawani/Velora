export const DEEP_ADVANCED_J = {
  id: 'extra-advanced-physics-j',
  title: 'Advanced Physics: False Vacuum Decay',
  intro:
    'Our vacuum may be only a local minimum of the energy. If so, one day a bubble could rewrite physics at the speed of light.',
  topics: [
    {
      id: 'false-vacuum-decay',
      title: 'False Vacuum Decay',
      kicker: 'Advanced Physics',
      minutes: 21,
      reviewed: false,
      story:
        'In 1977, Sidney Coleman wrote a paper that turned a technical problem in quantum field theory into an image of cosmic doom. Imagine a potential energy landscape with two valleys. Our universe sits in the higher one, a [[false vacuum]], which looks empty and stable but is not the true lowest state. Quantum mechanics allows the field to tunnel through the barrier into the deeper valley. The process is called [[vacuum decay]]. Because the new phase has lower energy, its bubble grows; the wall of the bubble accelerates outward, converting space at nearly the speed of light. Inside, the laws of particle physics would be different. Coleman and Frank De Luccia calculated the decay rate in 1980, including gravity, and found that gravity can even stabilise a false vacuum. The question for us is whether the [[higgs field]] sits in such a false vacuum. The measured masses suggest that it might, with a lifetime vastly longer than the age of the universe, or perhaps not at all.',
      sections: [
        {
          heading: 'A hill, a valley and a deeper valley',
          body:
            'Consider a scalar field phi with potential V(phi). Suppose V has a local minimum at phi = 0 with energy density epsilon, and a deeper minimum at phi = v with lower energy. Classically, a field sitting at phi = 0 stays there forever. Quantum mechanically, the field can fluctuate. To make a bubble of the true phase, a region of radius R must pay a surface energy proportional to 4 pi R squared times the wall tension sigma, while gaining volume energy proportional to (4 pi / 3) R cubed times epsilon.\n\nThe energy of the bubble is therefore negative for large enough R, and positive for small R. The critical radius where the two terms balance is R = 3 sigma / epsilon. Bubbles smaller than this collapse; bubbles larger than this grow without limit, with the wall accelerating towards the speed of light. Quantum tunnelling produces bubbles through [[bubble nucleation]] at a small rate per unit volume and time, and the calculation of that rate is the content of Coleman-Deluccia. The Euclidean path integral gives a [[bounce solution]], a sphere in imaginary time, and the decay rate per volume is roughly A exp(-B), where B is the Euclidean action of the bounce.',
        },
        {
          heading: 'Worked example: why the decay takes so long',
          body:
            'The exponential factor controls everything. Suppose the bounce action is B = S_E / hbar = 500. Then exp(-B) = exp(-500) = 10^-217. Multiply by a prefactor with dimensions of inverse volume and time, typically fermis to the minus four times inverse fermis, about 10^-4 inverse cubic fermi-seconds. In cubic metres, a fermi is 10^-15 metres, so a cubic fermi is 10^-45 cubic metres. The rate per unit volume becomes about 10^-4 times 10^-217 / 10^-45, or 10^-176 events per cubic metre per second. The observable universe has volume about 4 times 10^80 cubic metres and has existed for about 4 times 10^17 seconds. The expected number of bubbles is then 10^-176 times 4 times 10^80 times 4 times 10^17, still about 10^-77. Nothing happens.\n\nNow change the parameters so the action is only 100. Then exp(-100) = 3.7 times 10^-44, and the expected number over the same volume and time becomes about 10^45 times larger, roughly 10^38 events. The same theory becomes instantly unstable. This extreme sensitivity is why statements about the stability of the vacuum require precise measurements of the top quark and Higgs masses and careful calculation.',
        },
        {
          heading: 'What the standard model says about our vacuum',
          body:
            'The Higgs potential at the measured masses has the form V = -mu squared phi squared / 2 + lambda phi to the fourth / 4, with the minimum fixed by the vacuum expectation value 246 gigaelectronvolts. The quartic coupling lambda at the electroweak scale is about 0.13, inferred from the Higgs mass 125 gigaelectronvolts. Quantum corrections from the top quark, whose Yukawa coupling is about 1, drive lambda down as the energy scale rises, while the Higgs itself and gauge bosons push it up. The top quark wins at high energy.\n\nA three-loop calculation indicates that lambda runs to zero and then negative around 10^10 to 10^11 gigaelectronvolts, depending on the top mass. Beyond that scale the potential turns down, so our electroweak vacuum is a false vacuum. The bounce action connecting our vacuum to the deeper one is huge for central values, giving a lifetime around 10^100 years or more, vastly longer than the 1.4 times 10^10 years of cosmic history. However, the top quark mass is known to about 0.5 gigaelectronvolts in the relevant scheme and the Higgs mass to about 0.1 gigaelectronvolt. The world may sit uncomfortably close to the boundary between stability and decay. New physics at high energies could change the running and remove the instability, which is one reason theorists watch precision measurements so closely.',
        },
        {
          heading: 'Gravity changes the bounce',
          body:
            'When Coleman and De Luccia added general relativity, they found two effects. First, the bubble wall and the false vacuum energy curve spacetime, modifying the bounce action. Second, a positive false vacuum energy is like a cosmological constant, and a large enough value can suppress bubble nucleation or, in some cases, prevent it entirely. In de Sitter space, the horizon and the expansion of space can hold the field in place. For very flat potentials, gravity can even make a would-be decaying vacuum stable.\n\nThe same machinery is used in inflation. In many models, the inflaton field sits in a false vacuum or slow-roll region and later decays, reheating the universe. Eternal inflation is the runaway version: in a landscape with many false vacua, some regions keep inflating while others tunnel to lower energy and become bubble universes. Our universe could be one such bubble. If so, the bubble walls are far beyond the observable horizon, and we cannot see them. The [[cosmological constant]] arises as a sum over the vacua selected by this process, which is one motivation for the string landscape and anthropic arguments.',
        },
        {
          heading: 'The laboratory analogue and the supercooled water picture',
          body:
            'A familiar analogy is supercooled liquid water. Below zero degrees Celsius, water can stay liquid for a while if nothing triggers freezing. The liquid is metastable, like a false vacuum. A dust particle or a shock can trigger nucleation, and ice spreads through the sample at a finite speed. The liquid had a choice between two phases, and the transition went through a barrier. A bubble chamber works in the same way: a charged particle leaves a trail of ions that seeds bubbles in a superheated liquid.\n\nIn [[quantum field theory]], the bubble is seeded by quantum fluctuations rather than dust, but the energetics are similar. The key difference is that the field fills space itself, so an expanding bubble of true vacuum destroys the old phase rather than a material inside it. Cosmology does not provide a dust particle to trigger the decay, which is why the quantum rate is the entire story. There are also analogues in condensed matter, such as metastable phases in ferroelectrics and superfluid helium, where bubble nucleation rates can be measured and compared with the same bounce techniques.',
        },
        {
          heading: 'False vacuum decay and the early universe',
          body:
            'In the hot early universe, temperatures were high enough to keep the Higgs field near the symmetric point of its potential. As the universe cooled through about 100 gigaelectronvolts, the field rolled into the present minimum. This electroweak phase transition is a region where false vacuum decay and thermal nucleation meet. Whether the transition was a smooth crossover or a first-order transition with bubble nucleation depends on physics beyond the standard model, especially the Higgs mass. For the measured 125 gigaelectronvolt value, the standard model predicts a smooth crossover. Extensions such as supersymmetry or additional Higgs fields can make it first order, which would produce gravitational waves at the millihertz to hertz frequencies that pulsar timing arrays and space-based interferometers could detect. In 2023, pulsar timing arrays reported evidence for a stochastic gravitational wave background, though supermassive black holes are the leading source. A first-order electroweak transition remains a target for future observatories.\n\nA broader lesson is that phase transitions in the early universe can leave relics. Cosmic strings, monopoles and domain walls form when symmetries break and different regions choose incompatible directions. Inflation dilutes any such relics unless they form at the end of inflation, so their absence constrains models. The false vacuum picture ties particle physics to cosmology in a way that can be tested, at least indirectly.',
        },
        {
          heading: 'Open questions: is our vacuum false, and does it matter?',
          body:
            'The standard model alone suggests a metastable Higgs vacuum, but the conclusion depends on assumptions. The top quark mass measured at colliders is in a scheme that must be converted to the parameter in the potential, and the conversion has uncertainties. Higher-order corrections and unknown physics at the Planck scale can shift the result. If new particles couple to the Higgs, the running changes. So the honest answer is that we do not know whether our vacuum will decay.\n\nIf it is metastable, the numbers give a lifetime so long that it is irrelevant for any human question, though the calculation is a reminder that our existence depends on a subtle balance. Some physicists also ask whether the universe could have started in a true vacuum and been driven into a false one by inflation. Others study the decay of a false vacuum in de Sitter space, where the horizon area and entropy enter through the [[bekenstein bound]] type arguments and where the decay rate may be tied to the holographic principle. These are research frontiers, not settled results.\n\nThe idea has a strange beauty. The deepest feature of the world, the state of empty space, may be only provisional. Quantum mechanics allows it to tunnel, but the barrier, the volume and the age of the universe combine to keep the bubble away. That is not a promise of permanence, only a statement about probabilities, and probabilities in quantum field theory are what physicists are good at calculating.',
        },
      ],
      connections: [
        'Higgs physics: precision measurements of the Higgs and top masses determine whether the electroweak vacuum is stable or metastable.',
        'Inflation and the multiverse: eternal inflation and bubble universes use the same tunnelling mathematics.',
        'Condensed matter: supercooled liquids and bubble chambers show metastability and nucleation in everyday systems.',
      ],
      uncertainty:
        'Whether the measured standard model vacuum is truly metastable depends on top mass and high-energy physics. The decay rate in de Sitter space and its quantum gravity corrections remain active research.',
      career:
        'Particle theorists, early-universe cosmologists and gravitational-wave astronomers working on phase transitions and vacuum stability.',
      sources: [
        { label: 'Wikipedia, "False vacuum decay"', url: 'https://en.wikipedia.org/wiki/False_vacuum_decay' },
        { label: 'Coleman, "Fate of the false vacuum: Semiclassical theory", Phys. Rev. D 15 (1977)', url: 'https://doi.org/10.1103/PhysRevD.15.2929' },
        { label: 'Coleman and De Luccia, "Gravitational effects on and of vacuum decay", Phys. Rev. D 21 (1980)', url: 'https://doi.org/10.1103/PhysRevD.21.3305' },
      ],
    },
  ],
};
