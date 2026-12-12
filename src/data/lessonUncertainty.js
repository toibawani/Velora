export const PHYSICS_UNCERTAINTY = {
  id: 'extra-uncertainty',
  title: 'The quantum limit',
  intro: 'Not a statement about clumsy instruments.',
  topics: [
    {
      id: 'uncertainty-principle',
      title: 'Uncertainty Principle',
      kicker: 'Why a particle cannot have a definite position and a definite speed',
      minutes: 17,
      reviewed: false,
      story:
        'In March 1927 Werner Heisenberg sent a paper of about fourteen pages to the Zeitschrift für Physik with a title that sounds like a confession: on the perceptual content of quantum theoretical kinematics and mechanics. In it he argued that the more precisely you know where a particle is, the less precisely you can know its momentum, and that this is not a limitation of instruments but a feature of the world. He illustrated the point with a gamma-ray microscope that kicks the electron it looks at. The illustration made the idea famous and also made it easy to misunderstand: it suggests the particle had a definite position and momentum and the microscope spoiled them. That is the classical picture, and the relation rules it out. The mathematics had in fact been written a few months earlier by Earle Kennard, and the general form came from Howard Robertson in 1929. Heisenberg got the interpretation and the fame, which is not the same thing as the derivation.',
      sections: [
        {
          heading: 'What the relation says',
          body:
            'The formal statement is that the product of the uncertainties in position and momentum is at least about half of the reduced [[Planck constant]], written Δx Δp ≥ ħ/2. The constant is tiny: about 1.05 × 10⁻³⁴ joule-seconds. For a grain of sand, the product of the achievable uncertainties is so many orders of magnitude larger than that floor that the limit is irrelevant. For an electron confined to a region the size of an atom, about 10⁻¹⁰ metres, the [[momentum]] uncertainty is at least ħ/(2Δx) ≈ 5 × 10⁻²⁵ kilogram metres per second, which is a substantial fraction of the momentum an electron has at that scale. This is why an electron in an atom cannot be pictured as a small ball at a definite place: if it were, its momentum would be wildly uncertain, and the energy would not match what spectroscopy measures. The same arithmetic sets the size of the hydrogen atom. Confine the electron to a smaller region and the momentum spread rises, which raises the kinetic energy; let it spread out and the potential energy falls but the kinetic term falls more slowly. The balance gives the Bohr radius, about 5.3 × 10⁻¹¹ metres, which is why atoms are the size they are and why matter does not collapse.',
        },
        {
          heading: 'Why it follows from waves',
          body:
            'A particle in quantum mechanics is described by a [[wavefunction]], and a wave with a very well-defined wavelength is spread out over space. A wave that is sharply localised is built from many wavelengths added together. The wavelength is related to momentum by the [[de Broglie relation]], so a spread in wavelength is a spread in momentum. The narrower the packet in space, the broader the range of wavelengths needed to build it. This is a property of Fourier analysis and it applies to sound and water waves as much as to electrons. You can demonstrate it with a musical note: a pure tone has a precise pitch and seems to have no location in time, while a sharp click has a precise time and no definite pitch. Position and momentum are the same trade-off in a different pair of units. That is why the uncertainty relation survived every attempt to evade it: the evasion would have to break the mathematics of waves. The general statement, from Robertson, applies to any two quantities whose operators do not commute, a property measured by the [[commutator]], and it is written with [[standard deviations|standard deviation]] rather than with vague "errors".',
        },
        {
          heading: 'The measurement story, and why it misleads',
          body:
            'Heisenberg imagined a gamma-ray microscope: to see where an electron is, you bounce a photon off it, and the shorter the wavelength the better the resolution, but the harder the photon kicks the electron and the less you know its momentum. The story is correct as an illustration and it invites a wrong conclusion, that the particle has a definite position and momentum and we merely disturb them by looking. Bell and others showed in the 1960s and after that no theory of that kind can reproduce quantum predictions, and the uncertainty is better understood as a limit on what states can possess, not on what observers can learn. The distinction matters because it decides what kind of world you are describing. In the disturbance picture, the world is classical and our instruments are clumsy. In the quantum picture, the world itself does not assign both values at once, and the experimenter is not to blame. The cleanest demonstration is not a microscope at all. It is a single slit. Narrow the slit and the spread of the beam on the screen widens, because a narrower opening means a broader range of directions, and that is the relation at work with no observer in sight.',
        },
        {
          heading: 'Worked example: a particle in a box',
          body:
            'Put a particle in a one-dimensional box of length L. Its wavefunction must vanish at the walls, so the allowed states are standing waves with wavelengths 2L, L, 2L/3, and so on. The momentum is h divided by wavelength, so the lowest state has momentum magnitude h/(2L), and the uncertainty in momentum is of that order. The position uncertainty is at most L, since the particle is somewhere inside. Multiply them: the product is around h/4, above the ħ/2 floor. The calculation also shows why confinement costs energy: squeeze the box and the wavelength shortens, the momentum rises, and the energy rises with it. That is why a particle cannot sit still at the bottom of a potential well. The lowest possible energy of a harmonic oscillator is not zero but ħω/2, a [[zero-point energy]] that has been measured directly in superconducting circuits. And it is why a white dwarf does not collapse under its own weight until the electrons are forced into a smaller volume than quantum mechanics allows: the resistance is not heat but the [[Fermi pressure]] of particles that cannot all occupy the same state.',
        },
        {
          heading: 'The mistake: uncertainty means the particle is everywhere',
          body:
            'The first mistake is to read "uncertain" as "unknown to us but definite in itself", which is the classical picture the relation rules out. The second is to read it as "the particle is smeared over all space", which is also wrong: a localised state is a superposition of many momenta, not a uniform cloud. The third is to confuse the uncertainty principle with the observer effect in psychology or with noise in measurement. The relation is a statement about the spread of outcomes across many identically prepared systems, not about a single clumsy reading. The fourth is to think it forbids precise knowledge of energy. It does not: energy and time have their own relation, and its interpretation is subtler because time is not an operator in the same way. A vacuum can borrow energy for a short enough interval, and that borrowing is measurable in the Lamb shift. The fifth mistake is to treat the relation as a limit on technology that engineers might beat. They cannot beat it, but they can use it: LIGO\'s detectors inject [[squeezed light]], a state engineered so that the uncertainty in one quantity is reduced at the expense of the other, and the trick improved the sensitivity enough to matter in the detection of gravitational waves.',
        },
        {
          heading: 'Where it shows up in the world',
          body:
            'The relation is not confined to thought experiments. The stability of atoms depends on it, as the calculation above shows. The colour of a flame depends on it, because the energy levels of an atom are broadened by the finite lifetime of the excited state, a relation between energy and time that is the same mathematics. The escape of alpha particles from a nucleus depends on it: a particle without enough energy to clear the barrier can still appear outside it, because its energy is not sharply defined, and the probability of that happening is what makes some nuclei decay in seconds and others in billions of years. Even the mass of a particle is affected: a short-lived particle has an uncertain rest energy, which is why the masses of the heaviest known particles are quoted with wide error bars even when the measurement is precise. Each of these is a different face of the same statement, and none of them requires a human observer.',
        },
        {
          heading: 'What is not settled',
          body:
            'What the uncertainty relation means depends on which interpretation of quantum mechanics you adopt, and that question is open. Whether there is a deeper theory beneath quantum mechanics that restores definite values is being tested: experiments have ruled out a large class of such theories, but not all. The role of the relation in quantum gravity is unclear, because at the Planck scale the usual notions of position and momentum may not survive. And the connection between the uncertainty principle and the arrow of time, if there is one, is speculative. What is not in doubt is the arithmetic: the relation has been confirmed in countless experiments, and every technology that relies on quantum mechanics, from the laser to the transistor, works with it rather than around it. The honest summary is that the limit is real, its meaning is argued, and the argument has produced better experiments than either side expected.',
        },
      ],
      connections: [
        'The superposition lesson explains the wavefunction this relation constrains.',
        'Thermodynamics meets it in the quantum degeneracy pressure that holds up white dwarfs.',
        'The philosophy of physics asks whether the relation describes the world or our knowledge of it.',
      ],
      uncertainty:
        'The interpretation of the relation is open, and so is the question of whether a deeper theory restores definite values. The inequality itself is experimentally settled.',
      career:
        'Quantum optics, metrology, semiconductor design and quantum computing all work with this limit, and precision measurement is largely the art of arranging for it to matter less.',
      sources: [
        {
          label: 'Wikipedia, Uncertainty principle (statement, history and the microscope argument)',
          url: 'https://en.wikipedia.org/wiki/Uncertainty_principle',
        },
        {
          label: 'Feynman Lectures, Vol. I, Chapter 38: The Relation of Wave and Particle Viewpoints',
          url: 'https://www.feynmanlectures.caltech.edu/I_38.html',
        },
        {
          label: 'Wikipedia, Zero-point energy (the harmonic oscillator and its measurement)',
          url: 'https://en.wikipedia.org/wiki/Zero-point_energy',
        },
        {
          label: 'Wikipedia, Squeezed light (the technique used in gravitational-wave detectors)',
          url: 'https://en.wikipedia.org/wiki/Squeezed_coherent_state',
        },
      ],
    },
  ],
};
