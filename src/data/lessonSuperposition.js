export const PHYSICS_SUPERPOSITION = {
  id: 'extra-superposition',
  title: 'The quantum test',
  intro: 'One experiment that no classical picture survives.',
  topics: [
    {
      id: 'superposition',
      title: 'Superposition',
      kicker: 'One particle, two paths, and a pattern that should not exist',
      minutes: 18,
      reviewed: false,
      story:
        'In 1801 Thomas Young let sunlight through two narrow slits and saw, on the wall behind, a row of bright and dark bands. That was a wave effect, and it was the argument that settled light as a wave for a century. In 1961 Claus Jönsson, working in Tübingen, repeated the experiment with single electrons and saw the same bands. In 1989 Akira Tonomura\'s team at Hitachi did it one electron at a time with a detector that could register each arrival, and recorded the build-up frame by frame. Each electron landed as a single bright dot, the way a particle should. After thousands of dots, the dots had built the bands. No electron had interfered with another electron. Each one, alone, behaved as if it had gone through both slits and interfered with itself. The experiment is easy to describe and impossible to picture, and that gap is the subject.',
      sections: [
        {
          heading: 'What the pattern means',
          body:
            'Put one slit in a barrier and particles pile up in a single broad patch behind it. Open the second slit as well, and the patch becomes a series of stripes: bright where the two routes arrive in step, dark where they arrive out of step. For light this is [[interference]], and it is the behaviour of a wave. The bright bands sit where the difference in path length from the two slits is a whole number of wavelengths; the dark bands sit where it is a half wavelength out. The pattern is a ruler made of light, and it was used in the nineteenth century to measure wavelengths to a fraction of a percent. The surprise is that it happens when the source is turned down until only one particle is in the apparatus at a time. There is no second particle to interfere with. The pattern is built by many separate arrivals, and each arrival lands according to a probability distribution that has the stripes in it. Quantum mechanics describes that distribution with a [[wavefunction]], a complex-valued function whose squared size at a point gives the chance of finding the particle there. When two routes are open, the wavefunctions add before the square is taken, and the addition can cancel. That is what a [[superposition]] is: not a particle in two places at once in the ordinary sense, but a state whose description is a sum of alternatives, and whose observable consequences include interference between them.',
        },
        {
          heading: 'The numbers, and how small the effect is',
          body:
            'The spacing between bright bands is roughly the wavelength times the distance to the screen, divided by the slit separation. For [[electrons|electron]] accelerated through 50 kilovolts, the de Broglie wavelength is about 5.5 picometres, five thousand times smaller than a visible [[photon]]. With slits a micrometre apart and a screen a metre away, the bands are about 5 micrometres apart, which is why the experiment needed fine slits and a sensitive detector and why it waited until 1961. Jönsson used slits about 0.5 micrometres wide, spaced 1 to 2 micrometres apart, and saw the fringes. His apparatus was a copper foil with slits cut by an ion beam, and his detector was photographic film that had to be exposed for minutes. Tonomura\'s version used an electron biprism, a thin charged wire that splits the beam without a physical barrier, and a detector that could count single electrons. The build-up was recorded on video: isolated dots first, then a fringe pattern emerging as the count rose. Nothing in the apparatus knows the pattern in advance. The pattern is a statistical fact about many identical preparations, and it appears in the statistics of single events.',
        },
        {
          heading: 'Measurement changes the answer',
          body:
            'Put a detector at one slit, so that it can tell which route the particle took, and the stripes disappear. The result is two overlapping single-slit patches, exactly as if each particle had gone through one slit. This is not because the detector is clumsy. It is because the two alternatives have become distinguishable in a way that the environment records, and interference requires the alternatives to remain [[coherent|coherence]], meaning their relative phase is stable and unrecorded. The loss is called [[decoherence]], and it happens continuously as a quantum system interacts with its surroundings. A dust grain is never in a visible superposition of two positions for long, because the photons bouncing off it carry the information away. The double slit works only because the electron is isolated enough that no record of its path exists. The modern version of the argument is sharper than Heisenberg\'s microscope: it is not that looking disturbs the particle, but that a record in the environment is enough, whether or not a person reads it. Experiments in the 1990s with interferometers confirmed that the visibility of the fringes falls exactly as the [[which-path information]] becomes available, and that erasing the information can restore the fringes even after the particle has passed the slits.',
        },
        {
          heading: 'Worked example: where the dark bands fall',
          body:
            'Take a laser with wavelength 633 nanometres, two slits 0.20 millimetres apart, and a screen 2.0 metres away. The angle to the first bright band satisfies d sin θ = λ, so sin θ = 633 × 10⁻⁹ / 0.20 × 10⁻³ = 3.17 × 10⁻³. For a small angle, the distance on the screen is L tan θ ≈ L sin θ = 2.0 × 3.17 × 10⁻³ = 6.3 millimetres. The dark bands sit halfway between the bright ones, at about 3.2 millimetres, then 9.5 millimetres, and so on. Now check the particle version. Send electrons one at a time through the same geometry and the probability of landing at a point is proportional to the squared sum of the two path [[amplitudes|probability amplitude]]. Where the paths differ by half a wavelength, the amplitudes cancel and the probability is zero. A particle can be guaranteed not to land at a place that either slit alone would allow, which is the sharpest statement of the strangeness. The calculation is ordinary wave arithmetic. What it describes is a single particle. If you block one slit after the particle has passed, the pattern changes, which is why the experiment is described as a statement about the whole apparatus rather than about the particle alone.',
        },
        {
          heading: 'What superposition is not',
          body:
            'The phrase "in two places at once" is a popular shortening that causes most of the confusion. A superposition is a state vector, and a state vector is not a list of places where the particle secretly is. If it were, a hidden-variable theory would reproduce the pattern only by adding a nonlocal influence, and Bell\'s theorem in 1964 showed that any such theory must give up locality. Experiments from the 1970s onward, culminating in the loophole-free tests of 2015 by groups in Delft, Boulder and Vienna, confirmed the quantum predictions and ruled out local hidden variables. The other common error is to think that superposition applies only to tiny things. It applies to any isolated system, and the reason we do not see it in everyday objects is decoherence, not size. A molecule of about 2,000 atoms has been put in a superposition of two positions in interference experiments, and the record is pushed upward every few years. The boundary is set by how well the system is isolated, and it moves as the experiments improve. Nothing in the theory says where the boundary must be.',
        },
        {
          heading: 'The mistake: the observer creates reality',
          body:
            'The most common mistake is to conclude that a conscious observer is required, and that the universe waits for a mind to look at it. The experiments do not support that reading. A photographic plate, a photomultiplier or a stray photon in the room is enough to destroy the interference, and none of them is conscious. The second mistake is to think the wavefunction is a physical wave in space, like a water wave. It is a mathematical object in a high-dimensional space, and its only direct connection to experiment is through probabilities. The third is to think that because quantum mechanics is probabilistic, it is incomplete or vague. It is the most precisely tested theory in physics: the electron magnetic moment has been measured and calculated to twelve significant figures, and the two agree. A theory that predicts a number to twelve digits is not vague. It is strange, which is a different thing.',
        },
        {
          heading: 'What is not settled',
          body:
            'What a measurement is, and why one outcome occurs, is not agreed. The Copenhagen reading treats the wavefunction as a tool for predicting probabilities and says little about what happens in between. Many-worlds takes the wavefunction as complete and says every outcome occurs in a branch. Pilot-wave theories add a definite position guided by the wavefunction and pay for it with explicit nonlocality. Spontaneous-collapse models add a physical random process and are being tested. All of them agree on every prediction of ordinary quantum mechanics so far, which is why the disagreement is interpretative rather than experimental. The double-slit experiment does not choose between them. It sets the constraint any interpretation must meet: whatever you say is happening, it must produce stripes when the path is unrecorded and no stripes when it is. That is a narrow demand and no picture has yet made it feel obvious. A newer question is whether gravity plays a role: experiments are being built to test whether a mass in superposition collapses faster than an isolated one, and the answer would rule out some models and leave others.',
        },
      ],
      connections: [
        'The uncertainty principle is the same mathematics applied to position and momentum.',
        'Quantum computing uses superposition and interference as resources, not as puzzles.',
        'The philosophy of science uses this experiment as its standard case of theory underdetermined by evidence.',
      ],
      uncertainty:
        'The measurement problem and the correct interpretation are open. The predictions are among the best-tested in physics, so the uncertainty is about what the mathematics means, not about what the apparatus will show.',
      career:
        'Electron microscopy, semiconductor design, quantum computing and precision measurement all depend on this behaviour, and on knowing when it disappears.',
      sources: [
        {
          label: 'Wikipedia, Double-slit experiment (Young, Jönsson, Tonomura)',
          url: 'https://en.wikipedia.org/wiki/Double-slit_experiment',
        },
        {
          label: 'Feynman Lectures, Vol. III, Chapter 1: Quantum Behaviour',
          url: 'https://www.feynmanlectures.caltech.edu/III_01.html',
        },
        {
          label: 'Wikipedia, Quantum decoherence (why everyday objects do not show interference)',
          url: 'https://en.wikipedia.org/wiki/Quantum_decoherence',
        },
        {
          label: 'Wikipedia, Bell test (the 2015 loophole-free experiments)',
          url: 'https://en.wikipedia.org/wiki/Bell_test',
        },
      ],
    },
  ],
};
