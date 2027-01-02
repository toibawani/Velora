export const REPLACES = 'physics/magnetism';

export const GLOSSARY = [
  {
    term: 'magnetism',
    definition:
      'The set of effects produced by magnetic fields, which arise from moving electric charges and from the intrinsic spin of particles such as electrons.',
  },
  {
    term: 'geodynamo',
    definition:
      'The process by which motion in an electrically conducting liquid, such as the Earth outer core, generates and sustains a magnetic field.',
  },
  {
    term: 'magnetic field',
    definition:
      'A region around a magnet, current or changing electric field where magnetic forces act on moving charges and magnetic materials. Its strength is measured in tesla.',
  },
  {
    term: 'tesla',
    definition:
      'The SI unit of magnetic field strength, written T. The Earth\'s field is a few hundredths of a millitesla; an MRI magnet is measured in tesla.',
  },
  {
    term: 'right-hand rule',
    definition:
      'A way to find directions in electromagnetism. Point the right thumb along the current and the fingers curl the way the magnetic field circles a wire.',
  },
  {
    term: 'ferromagnetic',
    definition:
      'Describing materials such as iron, nickel and cobalt whose atomic magnets can align and reinforce one another, producing strong attraction to magnets.',
  },
  {
    term: 'domain',
    definition:
      'A small region in a ferromagnetic material where atomic magnetic moments point the same way. An unmagnetized piece has domains that cancel overall.',
  },
  {
    term: 'Curie temperature',
    definition:
      'The temperature above which a ferromagnetic material loses its spontaneous domain alignment and stops being strongly magnetic. It is about 770 degrees Celsius for iron.',
  },
  {
    term: 'magnetic monopole',
    definition:
      'A hypothetical isolated magnetic pole, a north pole without a south or the reverse. No magnetic monopole has ever been observed.',
  },
  {
    term: 'electromagnet',
    definition:
      'A coil of wire that becomes magnetic when current flows through it. Its field can be switched on and off and strengthened by wrapping the coil around iron.',
  },
  {
    term: 'magnetic resonance imaging',
    definition:
      'A medical imaging method that uses strong magnetic fields and radio waves to interact with hydrogen nuclei in the body and build detailed images without x-rays.',
  },
];

const lesson = {
  id: 'magnetism',
  title: 'Magnetism',
  kicker: 'What a moving charge drags along with it',
  minutes: 16,
  replaces: 'physics/magnetism',
  story:
    'In April 1820, during a lecture in Copenhagen, Hans Christian Ørsted laid a current-carrying wire beside a compass needle and watched the needle swing. Before that, electricity and magnetism were separate subjects. After it, they were two faces of one interaction. OpenStax describes the moment plainly: when Ørsted discovered in 1820 that a current in a wire affected a compass needle, he was not dealing with extremely large currents. A wire carrying a modest current was enough to disturb a nearby compass. The effect was small, but it showed that moving electric charges create magnetic fields, and that magnetic fields push on moving charges.',
  sections: [
    {
      heading: 'Moving charge makes the field',
      body:
        '[[Magnetism]] is associated with [[magnetic field|magnetic fields]] produced by moving electric charges. Britannica lists the possibilities: an electric current in a conductor, charged particles moving through space, or an electron moving in an atomic orbital. Elementary particles such as electrons also have an intrinsic property called spin that is associated with a magnetic moment. A magnetic field exerts forces on magnetic objects and on moving charges.\n\nA magnetic force is different from an electric force in a crucial way. Britannica explains that the magnetic force on a moving charge is at right angles to both the field and the velocity, so it deflects the particle without changing its speed. An electric field can speed a charge up or slow it down along the field direction. That is why magnetic fields are used to bend beams of charged particles into circular paths rather than to accelerate them directly.'
    },
    {
      heading: 'The field around a wire',
      body:
        'The field around a long straight current-carrying wire forms circular loops. The direction is given by the [[right-hand rule]]: point the right thumb along the current, and the fingers curl in the direction of the field. The strength is B = mu0 I / (2 pi r), where I is the current, r is the shortest distance from the wire, and mu0 is the permeability of free space. OpenStax states the formula and applies it: a long straight wire needs a current of about 25 amperes to produce 1.0 x 10^-4 tesla at a distance of 5.0 centimetres, roughly twice the Earth\'s field there.\n\nThe rule of thumb follows directly from the formula. Double the current and the field doubles. Double the distance and the field halves. This is not an inverse-square law because the wire is effectively a line of current, not a point. The field strength is also small by everyday standards: a few amperes at a few centimetres produce fields comparable to the Earth\'s, which is why compasses near power cables can be disturbed.'
    },
    {
      heading: 'Why the Earth has a field',
      body:
        'Earth behaves like a giant magnet because its electrically conducting liquid outer core is moving. Britannica describes the [[geomagnetic dynamo|geodynamo]] as a process in which motion in the core generates electric currents and a magnetic field that combines with the existing field. Heat from the freezing of the liquid core and possibly radioactive decay drives the motion, and the Coriolis force twists the fluid. The result is a mostly dipolar field, like a simple bar magnet, with two poles.\n\nThe geomagnetic field is between about 25 and 65 microtesla at the surface, enough to hold a compass needle against friction and far weaker than a fridge magnet. It reverses every few hundred thousand years on average, and the last full reversal was about 780,000 years ago. A compass needle is a small magnet that aligns with this field. OpenStax calls the Earth\'s field about 5.0 x 10^-5 tesla in its worked example, while Britannica gives about 4 x 10^-5 tesla at the equator. The values differ with location and measurement, but both make the same point: the Earth\'s field is weak compared with a strong laboratory magnet, yet it is strong enough to orient a compass because the needle is delicately balanced and magnetic.'
    },
    {
      heading: 'Domains, iron and the Curie temperature',
      body:
        'Only some materials are strongly magnetic. In [[ferromagnetic]] materials such as iron, nickel and cobalt, the magnetic moments of atoms line up within small regions called [[domain|domains]]. In an unmagnetized piece the domains point in different directions and their fields largely cancel. Apply an external field and the domains can reorient; if the alignment remains when the field is removed, the material has become a permanent magnet. Britannica notes that alloys such as NdFeB can keep their domains aligned and are used to make strong permanent magnets.\n\nHeating destroys the order. Britannica\'s entry on the Curie point gives the critical temperature for iron as about 770 degrees Celsius and for magnetite as about 570 degrees Celsius. Below that temperature, atomic magnets spontaneously align within domains; above it, the alignment is disrupted and only weak paramagnetism remains. Cooling can restore stronger magnetic behavior. This is why a magnet left in a hot vehicle may lose its pull, and why iron loses its ferromagnetism at high temperature. Magnets attract iron because the field induces temporary alignment in the iron; copper and aluminium are not ferromagnetic and do not have domains that respond in the same way.'
    },
    {
      heading: 'From compasses to hospital scanners',
      body:
        'The practical uses of magnetism are enormous. [[Electromagnet|Electromagnets]] appear in motors, relays, loudspeakers, lifting cranes and magnetic recording heads. Britannica describes the force on a current-carrying wire in a magnetic field as the basis of electric motors. A changing magnetic field can also induce a current, which is how generators and transformers work.\n\n[[Magnetic resonance imaging]] is a medical example. OpenStax explains that MRI uses nuclear magnetic resonance: hydrogen nuclei in the body behave like tiny magnets in a strong external field, absorb and re-emit radio waves at a frequency that depends on the field and the tissue, and the resulting signals are used to build images. The scanner\'s main magnet is typically between 1 and 2 tesla over a large volume, according to OpenStax. OpenStax notes that MRI gives detailed images "with none of the hazards of x-rays". The medical name leaves out the word nuclear to avoid confusion with ionizing radiation, and in practice x-rays remain the simpler first choice for many bone breaks, so the two methods complement rather than replace each other.'
    },
    {
      heading: 'Monopoles and the relativistic view',
      body:
        'Cut a bar magnet in half and you get two smaller magnets, each with a north and a south pole. No one has found an isolated magnetic pole, a [[magnetic monopole]]. Britannica says electric field lines can begin and end on a charge, but no equivalent magnetic charge has been found despite many searches. No isolated pole has been found, and in 1931 Paul Dirac showed that if one existed it would explain why charge is quantised. That absence is built into the equations of electromagnetism.\n\nThere is a deeper connection between electricity and magnetism. Britannica describes how Faraday found that a changing magnetic field could produce an electric current, and how Maxwell\'s theory unified the two, showing that electric and magnetic fields travel together as electromagnetic waves. The theory of relativity later showed that what one observer calls a magnetic field can appear partly as an electric field to an observer moving relative to the charges. Magnetism is therefore not a separate force added to electricity; it is part of the same description.'
    },
    {
      heading: 'A worked example: the field beside a cable',
      body:
        'A long straight cable carries 10 amperes. What magnetic field does it produce 2 centimetres away?\n\nUse B = mu0 I / (2 pi r). The value mu0 is 4 pi x 10^-7 tesla metre per ampere. Then mu0/(2 pi) = 2 x 10^-7. Multiply by I = 10 amperes and divide by r = 0.02 metres: B = (2 x 10^-7 x 10) / 0.02 = (2 x 10^-6) / 0.02 = 1.0 x 10^-4 tesla. OpenStax\'s similar example uses 25 amperes at 5 centimetres to get 1.0 x 10^-4 tesla, so the arithmetic here is consistent: moving the point closer and using less current can give the same value.\n\nCompare this with the Earth\'s field, roughly 5 x 10^-5 tesla. The cable\'s field is about twice as strong at that distance. A compass placed near the cable would be noticeably deflected, which is exactly the kind of effect Ørsted saw. Doubling the current to 20 amperes would double the field to 2.0 x 10^-4 tesla; doubling the distance to 4 centimetres would bring it back down by half. The formula gives you both the magnitude and the direction with the right-hand rule.'
    },
  ],
  connections: [
    'Electric currents: a current makes a magnetic field, and a changing magnetic field can induce a current.',
    'Electric potential: changing fields mean a single voltage around a loop is no longer well defined.',
    'Special relativity: electric and magnetic fields are related descriptions of one electromagnetic interaction.',
    'Materials: atomic spin and domains decide whether a substance is ferromagnetic.',
  ],
  uncertainty:
    'Magnetic monopoles have never been observed, and their existence remains open. The detailed flow of Earth\'s liquid outer core and its long-term changes are difficult to predict. The behavior of magnetic materials at extreme fields and temperatures is still an active area of research.',
  career:
    'Electrical and electronics engineers, motor and generator designers, MRI technologists, geophysicists, materials scientists and particle-accelerator physicists all work with magnetic fields.',
  sources: [
    {
      label: 'Encyclopaedia Britannica, "Magnetism"',
      url: 'https://www.britannica.com/science/magnetism',
    },
    {
      label: 'Encyclopaedia Britannica, "Curie point"',
      url: 'https://www.britannica.com/science/Curie-point',
    },
    {
      label: 'OpenStax College Physics 2e, 22.9 Magnetic Fields Produced by Currents: Ampere\'s Law',
      url: 'https://openstax.org/books/college-physics-2e/pages/22-9-magnetic-fields-produced-by-currents-amperes-law',
    },
    {
      label: 'OpenStax College Physics 2e, 22.11 More Applications of Magnetism',
      url: 'https://openstax.org/books/college-physics-2e/pages/22-11-more-applications-of-magnetism',
    },
    {
      label: 'Wikipedia, "Hans Christian Ørsted" (the April 1820 observation)',
      url: 'https://en.wikipedia.org/wiki/Hans_Christian_%C3%98rsted',
    },
    {
      label: 'Wikipedia, "Geomagnetic reversal" (the 780,000 year old Brunhes-Matuyama reversal)',
      url: 'https://en.wikipedia.org/wiki/Geomagnetic_reversal',
    },
    {
      label: 'Wikipedia, "Magnetic monopole" (Dirac, 1931, and the searches since)',
      url: 'https://en.wikipedia.org/wiki/Magnetic_monopole',
    },
  ],
};

export default lesson;
