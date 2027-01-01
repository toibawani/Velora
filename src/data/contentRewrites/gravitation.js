export const GRAVITATION_REWRITE = {
  id: "gravitation",
  title: "Gravitation",
  kicker: "The same fall that drops an apple keeps the Moon in orbit",
  minutes: 15,
  reviewed: true,
  story: "An apple falls. So does the Moon, continuously, which is why it never arrives. That shift in viewpoint is the step Isaac Newton took in the 1660s and published in the Principia in 1687. Before Newton, falling was thought to be a local tendency of heavy bodies toward the centre of the Earth, while celestial bodies moved in perfect circles or were carried by spheres. Newton asked a single question that dissolved the boundary between heaven and Earth: what if the Moon is constantly falling toward Earth, but moving sideways so fast that it keeps missing? The answer needed a law. Every mass attracts every other mass with a force that grows with both masses and falls off with the square of the distance between them. That one statement, with his laws of motion, explained the apple, the tides, the planets and the comets as different examples of one rule.",
  sections: [
    {
      heading: "The question behind the fall",
      body: "Aristotle taught that heavy objects seek the centre of the universe and light objects rise, and that the heavens were made of a different substance that moved in perfect circles. This picture was coherent and useful for describing everyday experience; it was also wrong about the sky. Nicolaus Copernicus placed the Sun at the centre in 1543, and Johannes Kepler used Tycho Brahe's careful observations to describe how the planets actually move. Kepler found that orbits are ellipses, that a line from Sun to planet sweeps equal areas in equal times, and that the square of the orbital period is proportional to the cube of the average distance. Those patterns were empirical rules; Kepler did not know what forced them. Galileo Galilei showed that falling bodies accelerate at the same rate regardless of mass and that a moving object keeps moving unless something acts on it, which undermined both Aristotelian physics and the old explanation of orbits as natural circular motion. Newton connected these results with his three laws of motion and one law of universal [[gravity]], turning rules into a mechanism.",
      heading2: null
    },
    {
      heading: "The inverse-square law",
      body: "Newton's law of universal gravitation says that the attraction between two point masses is proportional to the product of the masses and inversely proportional to the square of the distance between them: F = G m1 m2 / r squared, where G is a universal constant. The inverse square comes from geometry. The influence of a body spreads over a sphere whose area grows as the square of the radius, so at twice the distance it is spread over four times the area. Combined with Newton's second law, F = ma, the law explains why near Earth all objects fall with nearly the same acceleration: the gravitational [[force]] on a heavier object is larger, but its [[inertia]] is larger by exactly the same factor, so the acceleration is unchanged. The same [[newton]] law explains why the Moon's acceleration toward Earth is much smaller than an apple's. The Moon is about sixty Earth radii away, so the attraction is about one part in 3,600. Its orbital motion can be checked against that number, and the rough agreement was one of the first convincing successes of the new physics.",
      heading2: null
    },
    {
      heading: "Worked example: weighing the Earth",
      body: "Newton's law contains G, but Newton himself never measured it. Doing so in a laboratory requires measuring an attraction between objects small enough to handle, which is extremely weak. Henry Cavendish achieved it in 1798 using a torsion balance: a horizontal rod with small lead balls at its ends hung from a fine wire, with two large lead spheres placed nearby. The tiny gravitational pull twisted the wire, and the twist was measured by a light beam reflected from a mirror. From the deflection Cavendish could work out the density of the Earth, which was his stated goal, and hence the value of G once the constant was defined. The measurement was a landmark because it showed that gravity is truly universal: the same attraction that keeps planets in orbit also acts between lumps of metal in a room. It also gave a way to weigh any body whose gravity you can measure. If you know G and the acceleration at Earth's surface, the mass of the Earth follows from a short calculation. The result is about 6 times 10 to the 24th kilograms.",
      heading2: null
    },
    {
      heading: "The theory of orbits",
      body: "Newton's laws turn Kepler's empirical rules into consequences for an inverse-square attraction. A planet feels a force toward the Sun, so it accelerates toward the Sun; because it also moves sideways, the path bends into a conic section. When the speed is below [[escape velocity]], the path is an ellipse or circle; at exactly escape velocity it is a parabola; above it, a hyperbola. The [[kepler's laws]] that described planetary data become theorems derived from the force law. The same analysis explains comets, which return on long ellipses, and artificial satellites, which follow the same rules at low altitude. It also explains [[tidal force]]: the Moon pulls more strongly on the near side of Earth than on the far side, stretching the oceans into two bulges. The Sun contributes as well, and the combination produces spring and neap tides. The laws even predicted new planets: irregularities in Uranus's orbit pointed to an unseen body, and Neptune was found close to the predicted position in 1846, which was a striking success for gravitational calculation.",
      heading2: null
    },
    {
      heading: "Einstein's deeper account",
      body: "Newton's gravity works extremely well, but it has a conceptual problem. It describes a force that acts instantly across any distance, and it does not say what sets the speed of that action. Albert Einstein's [[general relativity]], completed in 1915, replaced the force with geometry. Mass and energy curve [[spacetime]], and freely falling bodies follow the straightest possible paths in that curved geometry, called [[geodesic]] paths. An apple falls because the path it follows curves toward Earth; the Moon orbits because the geometry near Earth and Sun is curved in a way that bends its path into an orbit. This is not just a different picture of the same numbers. General relativity predicts small corrections to Newtonian orbits, such as the slow precession of Mercury's perihelion, which Newton's law does not explain. It predicts that light bends near a massive body, observed during the 1919 solar eclipse, and that clocks run slower deeper in a gravitational field, which is why satellite navigation systems must correct for both [[gravity]] and motion to stay accurate.",
      heading2: null
    },
    {
      heading: "Evidence and everyday consequences",
      body: "Modern tests of gravity are precise. Torsion-balance experiments and lunar laser ranging confirm the inverse-square behaviour to high accuracy. Gravitational lensing, where a cluster of galaxies bends light from objects behind it, maps invisible mass and provided early evidence for dark matter. [[Redshift]] of light climbing out of a gravitational well was measured in the laboratory by Pound and Rebka in 1959. In 2015 the LIGO detectors observed gravitational waves from two merging black holes, a prediction of general relativity made almost a century earlier. The waves are ripples in spacetime produced by accelerating masses, and their detection opened a new kind of astronomy. Closer to home, the Global Positioning System would drift by kilometres per day without relativistic corrections, because each satellite's clock ticks at a different rate from clocks on the ground. Gravity also shapes daily life long before any of this: it sets the pressure of the atmosphere, the weight of water in a dam, and the cost of lifting every payload into orbit.",
      heading2: null
    },
    {
      heading: "Misunderstandings",
      body: "The first mistake is thinking that gravity pulls things down. Down is simply the direction toward Earth's centre locally. The second is that gravity needs air or an atmosphere. It does not; a feather and a hammer fall together in a vacuum, as demonstrated on the Moon in 1971. The third is that astronauts float because there is no gravity in space. At the height of the International Space Station gravity is still about ninety percent as strong as at the surface. They float because they and their station are falling around Earth together. The fourth is that orbits are powered by some outward force balancing gravity. No engine works in orbit; the satellite keeps moving because no force is needed to maintain velocity, and gravity bends the path. The fifth is that [[weight]] and mass are the same thing. Mass is a property of the object; weight is the gravitational force on it and depends on where it is. A person has the same mass on the Moon but about one sixth of the weight.",
      heading2: null
    },
    {
      heading: "What is not settled",
      body: "Gravity is the least understood of the fundamental interactions at small scales. General relativity describes it beautifully at large scales, and quantum field theory describes the other forces, but the two frameworks have not been combined into a tested quantum theory of gravity. Physicists disagree about how to do it; string theory, loop quantum gravity and other approaches all remain candidates without direct experimental confirmation. Dark matter and dark energy are inferred from gravitational effects, yet their nature is unknown. At galactic scales, the observed rotation of galaxies and the bending of light suggest that most of the mass is not ordinary matter, and the accelerating expansion of the universe suggests a [[spacetime]] energy that no one has identified. Modified gravity theories try to explain some of these observations without unseen matter, and they currently fit the data less well than the standard picture. None of this changes how Newton's law works for a satellite or a bridge; it marks where the next accepted physics has to begin.",
      heading2: null
    },
    {
      heading: "Check yourself",
      body: "Three checks. One: if you triple the distance between two masses, what happens to the gravitational force? It falls to one ninth, because the law is inverse square. Two: why does the Moon not fall straight into Earth? It is falling toward Earth all the time, but its sideways velocity carries it around the curve of its orbit so it keeps missing the surface. Three: what did general relativity add to Newton's picture? It replaced the instantaneous force with curved [[spacetime]], so gravity is geometry, and it predicts small effects that Newton's law does not, including the bending of light and gravitational waves. If a question is hard to answer in your own words, go back to the relevant paragraph and explain it aloud to an imaginary classmate. Then write a short calculation using the inverse-square law: at twice the distance, a force of 100 newtons becomes 25 newtons. Being able to do that small sum matters more than memorising the constant G."
    },
    {
      heading: "Where to go next",
      body: "Read the lessons on [[escape velocity]] and [[kepler's laws]] next, because they turn the ideas here into quantitative tools. The [[general relativity]] and [[spacetime]] reads explain how curved geometry replaces a force, and [[event horizon]] shows what happens when the curvature becomes extreme near a black hole. The [[tidal force]] lesson links the Moon and the oceans. If you want to compare Newton and Einstein directly, read the sources below: the OpenStax chapter gives a careful school-level statement of the law, while the Stanford Encyclopedia entry places the Principia in its historical and philosophical context. The Cavendish experiment page shows how a very weak effect was made measurable. Try the pendulum or free-fall simulation in the physics lab afterwards and check its outputs against the formulas, since a calculation you have checked yourself is easier to trust."
    }
  ],
  connections: [
    "Gravity is the same interaction on Earth and in the solar system.",
    "Escape velocity and satellite orbits follow from the inverse-square law.",
    "General relativity replaces gravitational force with the geometry of spacetime."
  ],
  uncertainty: "A quantum theory of gravity has not been tested. Dark matter and dark energy are inferred but unidentified. The unified description of gravity with the other forces is incomplete.",
  career: "Physicists, astronomers, aerospace engineers, geodesists and satellite systems engineers all apply gravitational physics.",
  sources: [
    { label: "OpenStax College Physics 2e, 6.5 Newton's Universal Law of Gravitation", url: "https://openstax.org/books/college-physics-2e/pages/6-5-newtons-universal-law-of-gravitation" },
    { label: "Stanford Encyclopedia of Philosophy, Newton's Philosophiae Naturalis Principia Mathematica", url: "https://plato.stanford.edu/entries/newton-principia/" },
    { label: "Wikipedia, Cavendish experiment (1798)", url: "https://en.wikipedia.org/wiki/Cavendish_experiment" }
  ]
};
