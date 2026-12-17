export const DEEP_ADVANCED_B = {
  id: 'extra-advanced-physics-b',
  title: 'Advanced Physics: Accelerated Observers',
  intro:
    'What an accelerating observer sees in empty space, and why the answer changes our understanding of particles and horizons.',
  topics: [
    {
      id: 'the-unruh-effect',
      title: 'The Unruh Effect',
      kicker: 'Advanced Physics',
      minutes: 20,
      reviewed: false,
      story:
        'In 1976, the Canadian physicist William Unruh asked a simple question. What does the quantum [[vacuum]] look like to an observer who accelerates steadily through it? The answer surprised almost everyone. A detector carried by the accelerating observer does not stay silent. It clicks as if it were sitting in a warm bath of radiation at a temperature proportional to the acceleration. The temperature is tiny for ordinary accelerations: at ten metres per second squared, roughly one g, it is about 4 times 10^-20 kelvin. No laboratory will measure that soon. Yet the formula is simple and universal: T = h-bar a / (2 pi k_B c). That is the [[unruh effect]]. It is not caused by a hot gas or by radiation from distant stars. It comes from the definition of what counts as a particle when the observer changes speed.',
      sections: [
        {
          heading: 'Particles depend on the observer',
          body:
            'In classical physics, a field is just a value at each point and an observer can sample it without changing it. In [[quantum field]] theory, a field is made of oscillators, and particles are the units of excitation of those oscillators. To say how many particles there are, you must choose a set of modes and a time coordinate. A freely falling, or inertial, observer uses one choice, called the Minkowski [[vacuum]]. Everything looks empty to that observer.\n\nAn observer who accelerates steadily forever uses a different time coordinate. Their path in [[spacetime]] is a hyperbola, not a straight line, and the region of spacetime they can ever receive signals from is a wedge bounded by a [[rindler horizon]]. The natural modes for that observer are defined with respect to a time coordinate that changes differently across the wedge. The transformation between the inertial modes and the accelerating modes mixes positive and negative frequencies. A state that has no particles in the inertial description contains particles in the accelerating description. The vacuum itself looks warm.\n\nThe effect is kinematic, not dynamical. Nothing pushes on the detector. The detector is a physical device with its own energy levels, and empty space appears to it as a thermal [[thermal bath]] at the Unruh temperature. For an [[electron]] accelerated to enormous energy in a particle accelerator, the temperature is still far below anything measurable. This is why the effect remained theoretical for decades.',
        },
        {
          heading: 'The formula and its meaning',
          body:
            'The Unruh temperature is T_U = h-bar a / (2 pi k_B c). Put in the constants: h-bar = 1.055 times 10^-34 joule-seconds, c = 3.00 times 10^8 metres per second, k_B = 1.381 times 10^-23 joules per kelvin, and a = 9.81 metres per second squared. The numerator is 1.035 times 10^-33, and the denominator is 2 pi times 1.381 times 10^-23 times 3.00 times 10^8, about 2.60 times 10^-14. The ratio is about 3.97 times 10^-20 kelvin. That is twenty orders of magnitude below the 2.7 kelvin of the cosmic microwave background.\n\nTo get a temperature of one kelvin, the acceleration must be about 2.5 times 10^20 metres per second squared. That is far beyond any machine. The effect becomes important near black holes. A freely falling observer sees no horizon and no particles. An observer hovering at fixed distance above a black hole must accelerate to stay in place, and the acceleration grows near the horizon. The Unruh temperature then approaches the [[hawking radiation|Hawking temperature]] of the black hole, and the Rindler horizon becomes the black hole horizon. This connection, made quantitative by Unruh and by Paul Davies in 1975, is one of the deepest links in theoretical physics.',
        },
        {
          heading: 'The equivalence principle at work',
          body:
            'The equivalence principle says that a uniform acceleration is locally indistinguishable from a uniform gravitational field. If an accelerating observer sees a warm vacuum, then an observer held fixed in a gravitational field sees a related effect. For a uniform gravitational field, the temperature at a height is fixed by the local acceleration. Near a black hole, the surface gravity sets the Hawking temperature. The mathematics uses the same machinery: a thermal spectrum arises when a quantum field is restricted to the region accessible to a particular class of observers.\n\nThe simplest way to derive the temperature uses Euclidean time. In quantum field theory, switching to imaginary time turns thermal averages into periodic path integrals, with a period equal to beta times h-bar, where beta is one over k_B T. Near a Rindler horizon, the Euclidean geometry of the accelerating observer spacetime is a cone rather than a flat plane unless periodicity is imposed. Avoiding a sharp tip at the horizon fixes that period. Reproducing the ordinary flat geometry forces exactly the Unruh temperature. The condition is not an extra assumption about matter. It is a regularity condition on the geometry seen in imaginary time.\n\nThis calculation is short, which makes the result hard to escape. The temperature is not a small correction that could be removed by a better model. Any quantum field theory with a well-behaved vacuum must see it.',
        },
        {
          heading: 'Worked example: acceleration needed for one kelvin',
          body:
            'Start with T = h-bar a / (2 pi k_B c). Solve for a: a = 2 pi k_B c T / h-bar. Set T = 1 kelvin. The numerator is 2 times pi times 1.381 times 10^-23 times 3.00 times 10^8 times 1, which is about 2.60 times 10^-14. Divide by h-bar, 1.055 times 10^-34. The result is about 2.47 times 10^20 metres per second squared.\n\nCompare with the gravitational acceleration at the surface of a neutron star. For a neutron star with mass 1.4 solar masses and radius 10 kilometres, the Newtonian acceleration is G M / R squared. G is 6.67 times 10^-11, M is 2.8 times 10^30 kilograms, and R squared is 10^8, giving about 1.9 times 10^12 metres per second squared. The corresponding Unruh temperature is about 7.5 times 10^-9 kelvin, or a few nanokelvin, still extremely cold. For a black hole, the surface gravity near the event horizon is larger, and a solar mass black hole has a Hawking temperature of about 6 times 10^-8 kelvin. Only the most extreme accelerations approach a kelvin, which is why the effect is visible conceptually in black hole physics and not in an ordinary laboratory.',
        },
        {
          heading: 'The connection to the Davies-Unruh effect and cosmology',
          body:
            'Paul Davies and William Unruh also studied an observer moving in a straight line at constant speed for a finite time, changing from one velocity to another. During the period of acceleration, the observer sees radiation and the vacuum state alters. A uniformly accelerated observer has a horizon, but a transient acceleration does not. The difference reveals how the particle content depends on the whole history of the detector.\n\nIn cosmology, a related effect appears in de Sitter space, the spacetime of a universe with a positive cosmological constant. An observer in de Sitter space is surrounded by a horizon, and the vacuum has a temperature of about 10^-30 kelvin for our dark energy density. This Gibbons-Hawking temperature is tiny but conceptually important. It means that even in an accelerating universe with no black holes, the vacuum looks thermal to an observer who can receive signals only from within their horizon. Some theorists use this to study the thermodynamics of the cosmic horizon and dark energy.\n\nThese effects do not add radiation to the universe that distant observers could detect. A [[photon]] detector falling freely in the same region registers nothing. The thermal character belongs to the restricted description available to the accelerated or horizon-bound observer. If an accelerated detector radiates, the energy comes from whatever acceleration mechanism drives it, not from nowhere. Conservation laws are safe.',
        },
        {
          heading: 'Why no one has measured it directly',
          body:
            'Direct measurement needs a detector that accelerates with enormous proper acceleration while staying isolated from ordinary thermal radiation. The required accelerations are many orders of magnitude beyond what can be built for macroscopic bodies. Electrons in intense laser fields reach high instantaneous accelerations, but they are not stable detectors of a thermal bath. Proposed schemes use squeezed light, superconducting qubits, Bose-Einstein condensates or circular accelerators to look for an analogue effect rather than the fundamental one.\n\nA 2020s proposal by Barbara Soda and collaborators suggested that a circular orbit might produce a related temperature signature for internal energy levels. The idea remains debated because a circular path is not the uniform hyperbola of the original calculation. A 2022 experiment by Jefferson and colleagues used a Bose-Einstein condensate and analogue gravity to observe a thermal spectrum near a synthetic horizon. Analogue experiments do not prove the exact Unruh effect for a real detector, but they test the mathematics in a controllable system.\n\nIndirect evidence comes from black holes. The Hawking temperature is derived with the same method, and observations of black hole images and gravitational waves are consistent with general relativity. Yet Hawking radiation itself has not been observed directly either. Both effects share the same theoretical base, and that base is tested by the consistency of quantum field theory in curved spacetime.',
        },
        {
          heading: 'Objections and reinterpretations',
          body:
            'Some physicists question whether the Unruh effect is physical in a stronger sense. The standard reading says that an accelerating detector really does register particles. The response is that an accelerating detector also gets excited by its interaction with the vacuum even if the thermal interpretation is debated, and the excitation probability agrees with the thermal form. The effect is not merely a change of words. The detector has internal energy levels, and the vacuum can cause a real transition.\n\nAnother subtlety is the definition of an accelerating detector. A rigid rod cannot accelerate uniformly in relativity; different points along the rod need different accelerations to keep constant proper distance. A realistic detector is a small quantum system with a clock, and its internal dynamics matter. Authors such as Detlev Buchholz, Jochen Ebrahimi and others argued that the standard idealised detector is a useful limit, while the irreducibly quantum nature of the detector cannot be ignored. This remains an active discussion in the foundations of quantum field theory.\n\nThe broader lesson is that notions of particle and emptiness are relative to the observer frame in a way classical physics does not prepare us for. Unruh turned that subtlety into a precise formula, and the formula changed how physicists think about horizons, black holes and the quantum vacuum.',
        },
        {
          heading: 'The open question: is there a deeper reason?',
          body:
            'The Unruh and Hawking effects both follow from quantum field theory on a fixed curved or accelerating background. They describe a quantum field but do not quantise gravity. A full theory of quantum gravity may replace the fixed geometry with dynamical degrees of freedom, and then the horizon is no longer a fixed boundary. Does the Unruh effect survive in that theory? What is the vacuum state of spacetime itself? These questions connect to the black hole information paradox and to the firewall debate.\n\nThere is also the question of whether the effect can ever be tested with real detectors at accessible energies by using relativistic motion with very high gamma factors. Some proposals estimate that an acceleration of 10^26 metres per second squared occurs for electrons in ultra-intense laser fields, giving a temperature far below detectability but with measurable spin-flip corrections. Experimentalists continue to look for analogue systems where the effect is larger and controllable.\n\nWhat is established is the mathematics and its link to Hawking radiation. Empty space is not empty in an observer-independent way. The content of the vacuum is tied to the way an observer divides spacetime into space and time. The Unruh effect makes that fact exact.',
        },
      ],
      connections: [
        'Black holes: the Unruh temperature near a horizon matches the Hawking temperature, joining acceleration to black hole radiation.',
        'General relativity: the equivalence principle links uniform acceleration with gravity, so an accelerating vacuum looks thermal.',
        'Quantum information: horizon physics and the Unruh effect feed into debates about information loss and the firewall paradox.',
      ],
      uncertainty:
        'The Unruh effect is a robust prediction of quantum field theory in flat spacetime and underpins Hawking radiation. It has not been measured directly, and its fate in quantum gravity is unknown.',
      career:
        'Relativistic quantum information, black hole astrophysics and analogue gravity experiments are research areas built on the Unruh effect.',
      sources: [
        { label: 'Wikipedia, "Unruh effect"', url: 'https://en.wikipedia.org/wiki/Unruh_effect' },
        { label: 'Wikipedia, "Hawking radiation"', url: 'https://en.wikipedia.org/wiki/Hawking_radiation' },
        { label: 'Wikipedia, "Rindler coordinates"', url: 'https://en.wikipedia.org/wiki/Rindler_coordinates' },
      ],
    },
  ],
};
