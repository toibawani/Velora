export const DEEP_ADVANCED_A = {
  id: 'extra-advanced-physics-a',
  title: 'Advanced Physics: Vacuum and Fields',
  intro:
    'Six lessons on the strange physics of emptiness, measurement and the limits of the particle picture.',
  topics: [
    {
      id: 'the-casimir-effect',
      title: 'The Casimir Effect',
      kicker: 'Advanced Physics',
      minutes: 21,
      reviewed: false,
      story:
        'In 1948, the Dutch physicist Hendrik Casimir was thinking about the force between two uncharged metal plates in vacuum. Classical physics says there is no force: the plates carry no net charge, and empty space has nothing to push with. Casimir calculated that quantum mechanics changes the answer. Between two perfectly conducting plates, only those vibrations of the [[electromagnetic field]] whose wavelengths fit between the plates can exist. Each allowed mode carries a minimum [[zero-point energy]] of half a quantum. The modes that are excluded from the gap press on the outside but not the inside, and the plates are pushed together. The predicted pressure is tiny. For plates one micrometre apart it is about 1.3 thousandths of a pascal, roughly the weight of a grain of sand on a table. In 1997, Steve Lamoreaux measured the effect in a laboratory and found agreement within a few percent. A force from empty space had become a measured fact.',
      sections: [
        {
          heading: 'Empty space is full of field modes',
          body:
            'A classical field at rest looks like nothing. A [[quantum field]] is different. Each of its independent vibration patterns behaves like a harmonic oscillator, and every oscillator has a lowest energy level above zero. The lowest state is the [[vacuum state]], yet it still contains these half-quanta. In the language of particles, this uncertainty is often described as [[virtual particles|virtual particle]], but the picture is misleading. Nothing is being created and destroyed in a hidden movie. The field simply has fluctuations that cannot be switched off, and the fluctuations have measurable effects.\n\nWhen a boundary is introduced, the field must obey conditions there. A real metal plate is not a perfect conductor at all frequencies, but for microwaves and longer wavelengths it reflects almost perfectly. The electric field parallel to the surface must nearly vanish at the metal. This [[boundary condition]] removes modes that would not vanish at both plates. The gaps between allowed modes are set by the separation: only wavelengths that fit a whole number of half-waves across the gap survive. The vacuum inside the cavity is therefore different from the vacuum outside, and the difference has an energy that depends on the plate separation.',
        },
        {
          heading: 'Why a conductor attracts a conductor',
          body:
            'A formal calculation sums the zero-point energies inside and outside the plates, then takes the difference. The result is finite and negative, meaning the energy drops as the plates move closer. The force is the derivative of energy with distance, and it is attractive. For two ideal parallel plates of area A separated by distance d, the force is F = (pi squared h-bar c A) / (240 d to the fourth). The h-bar and c make clear that the effect is both quantum and relativistic. There is no mass, no charge and no temperature in the formula.\n\nThe same physics appears between a plate and a sphere, between two spheres, and between an atom and a surface. For real materials the ideal formula gets corrections. Metals are transparent to very high frequencies, so the boundary condition only holds below the plasma frequency. At zero temperature and large distance, the force transitions to a weaker power law governed by the [[dispersion force]] between fluctuating dipoles, which is the retarded van der Waals interaction. Experiments around the world measure these transitions and use them to test the electromagnetic properties of thin films.',
        },
        {
          heading: 'Worked example: the pressure at one micrometre',
          body:
            'Take the ideal formula for pressure, P = pi squared h-bar c / (240 d to the fourth). Use h-bar = 1.055 times 10^-34 joule-seconds, c = 3.00 times 10^8 metres per second, and d = 1.0 times 10^-6 metres. First compute h-bar c: 1.055 times 10^-34 times 3.00 times 10^8 equals 3.16 times 10^-26 joule-metres. Multiply by pi squared, about 9.87, and divide by 240 to get 1.30 times 10^-27. Now divide by d to the fourth, which is 10^-24. The result is 1.30 times 10^-3 pascals.\n\nThat pressure is about 13 microbars, comparable to the radiation pressure of sunlight on a mirror. It is small for plates a micrometre apart because the force falls as the fourth power of distance. Halve the gap to 500 nanometres and the pressure rises by sixteen times, to about 0.021 pascals. Reduce it to 50 nanometres and the pressure reaches about 21 pascals, large enough to bend thin membranes. This strong distance dependence makes the effect negligible for machine parts at millimetre gaps and important in micro- and nano-electromechanical devices, where designers must account for it to avoid parts sticking together.',
        },
        {
          heading: 'The experiment that found it',
          body:
            'Lamoreaux used a torsion pendulum with one plate attached to a tungsten sphere and the other to a flat quartz plate. The sphere-plate geometry avoids the problem of keeping two large plates perfectly parallel. A piezoelectric stack moved the plates while the twist of the pendulum measured the force. The measurement separated the Casimir force from electrostatic patches, which are tiny residual charges that can be larger than the effect. Later experiments by Umar Mohideen and Anushree Roy in 1998 used an atomic force microscope cantilever and spherical lens to confirm the distance dependence. The Decca group in 2003 and 2005 pushed precision to better than one percent and tested the temperature dependence.\n\nThe results agree with quantum electrodynamics after including the real optical response of the metals, not just the ideal formula. That agreement matters because alternatives to the standard calculation predict different forces. Some modified gravity scenarios, extra dimensions and dark energy models predict short-range corrections. Casimir measurements place some of the tightest laboratory limits on those corrections at micrometre distances. The effect is also measured between a single atom and a surface and inside microcavities.',
        },
        {
          heading: 'How to think about the negative energy',
          body:
            'A common worry: does the Casimir effect prove that empty space has negative energy? The energy difference between the inside and outside is negative relative to the unbounded vacuum, but the absolute zero-point energy is not physical. Physics measures energy differences, and in general relativity the absolute density of vacuum energy would couple to gravity. Observational cosmology gives a very small value for that density, about 5.7 times 10^-10 joules per cubic metre, while a naive field theory sum gives an enormous number. The Casimir calculation does not solve that problem. It only shows that boundaries change the spectrum of modes and that the change produces a measurable force.\n\nIt helps to compare with radiation pressure. Light inside a box pushes on the walls. In the Casimir case there is no light in the classical sense, only the lowest quantum fluctuations. The net force comes from the imbalance of mode densities. If you place the plates in a thermal [[thermal bath]] at temperature T, the force changes because the outside bath adds real photons. At room temperature and distances under a micrometre the thermal correction is small; at larger separations and high temperatures it becomes important. This thermal Casimir force was measured and matches theory.',
        },
        {
          heading: 'The dynamical Casimir effect and real photons',
          body:
            'If the vacuum really contains virtual oscillations, then moving a mirror fast enough should turn some of them into real photons. This is the dynamical Casimir effect, predicted by Gerald Moore in 1970. To see it, a mirror must move at a noticeable fraction of the speed of light, which is hard for a solid. In 2011, a group led by Christopher Wilson built a superconducting circuit whose effective electrical length changed rapidly, mimicking a moving mirror at a fraction of light speed. They detected microwave photons produced from the vacuum, with the expected statistics.\n\nThe demonstration connects several fields. It shows that the particle content of a state depends on how the observer or the boundary moves. The same mathematics appears in the Unruh effect and in Hawking radiation from black holes, where the vacuum of a freely falling observer looks warm to an accelerated one. In all three cases, the choice of which modes count as particles is tied to the state of motion or the geometry of spacetime. The Casimir effect is the static, laboratory-sized relative of these more dramatic predictions.',
        },
        {
          heading: 'Why the force matters in technology',
          body:
            'At the nanoscale, surfaces are never truly separate. Two gold-coated surfaces a few tens of nanometres apart feel an attraction comparable to other forces in microdevices. In microelectromechanical systems, such as accelerometers, resonators and switches, this attraction can make moving parts stick together, a failure called stiction. Designers model the Casimir and van der Waals forces alongside electrostatic forces to choose gaps and coatings that avoid it.\n\nThe force can also be useful. Researchers use it to calibrate force sensors at short distances and to study the properties of thin films and metamaterials. A material with unusual optical properties in the infrared can change the sign of the force, producing repulsion between plates in a fluid, although true repulsion in vacuum remains difficult and controversial. In 2017, a collaboration reported a repulsive Casimir force in a fluid with a metamaterial, an example of how engineering the spectrum of allowed modes can control the resulting force.\n\nQuantum optics benefits as well. Cavity experiments with mirrors and atoms need precise control of vacuum fluctuations, and the shift of atomic levels near surfaces, the Lamb shift of a different geometry, depends on the same physics. What looked like a philosophical footnote in 1948 is now a routine tool in the design of small machines and a precision test of quantum field theory.',
        },
        {
          heading: 'The open question: what sets the absolute vacuum energy?',
          body:
            'The Casimir effect measures changes in vacuum energy. It cannot measure the total. The total, if general relativity is right, gravitates, and cosmology measures its sum to be tiny compared with naive field theory estimates. This is the [[cosmological constant problem]]. Some physicists hope that a future theory of quantum gravity will explain why the vacuum energy is almost zero, or why it has the small positive value seen in dark energy. Others suspect that vacuum energy does not gravitate the way matter does, or that only differences are physical in a way that general relativity does not yet express.\n\nA second open question is the behaviour of the force at very short distances. Real metals have surface roughness and finite electron screening. Below about ten nanometres, the ideal boundary condition fails and the force depends on atomic structure, with contributions from van der Waals and chemical interactions that are hard to separate. Experiments with atomically smooth surfaces and cold atoms study this regime.\n\nWhat is settled is remarkable enough. Two uncharged objects in a vacuum attract each other because empty space between them holds fewer quantum modes than the space outside. The prediction came from a short calculation, the measurement came half a century later, and the agreement now tests the foundations of physics.',
        },
      ],
      connections: [
        'Quantum field theory: the Casimir force is a direct consequence of quantising the electromagnetic field and imposing boundaries.',
        'Black hole physics: Hawking radiation and the dynamical Casimir effect share the idea that moving boundaries or changing geometry turn vacuum modes into real particles.',
        'Nanotechnology: microdevice designers must include quantum vacuum forces when gaps fall below a few tens of nanometres.',
      ],
      uncertainty:
        'The Casimir effect is measured and agrees with quantum electrodynamics. How the absolute vacuum energy gravitates, the cosmological constant problem, remains open.',
      career:
        'Precision force measurements, quantum optics and microdevice engineering use Casimir calculations, and the topic trains physicists in field theory and experimental design.',
      sources: [
        { label: 'Wikipedia, "Casimir effect"', url: 'https://en.wikipedia.org/wiki/Casimir_effect' },
        { label: 'Wikipedia, "Zero-point energy"', url: 'https://en.wikipedia.org/wiki/Zero-point_energy' },
        { label: 'Wikipedia, "Van der Waals force"', url: 'https://en.wikipedia.org/wiki/Van_der_Waals_force' },
      ],
    },
  ],
};
