export const REPLACES = 'physics/electric-potential';

export const GLOSSARY = [
  {
    term: 'electric potential',
    definition:
      'The electric potential energy per unit charge at a point, measured in joules per coulomb, or volts.',
  },
  {
    term: 'potential difference',
    definition:
      'The difference in electric potential between two points. It is what a voltmeter measures and what people usually mean by voltage.',
  },
  {
    term: 'volt',
    definition:
      'The unit of potential difference. One volt is one joule per coulomb, so a charge of one coulomb moving through one volt gains or loses one joule.',
  },
  {
    term: 'coulomb',
    definition:
      'The unit of electric charge. One coulomb is a large amount of charge; a current of one ampere moves one coulomb per second.',
  },
  {
    term: 'joule',
    definition:
      'The unit of energy. One joule is the energy needed to lift a small apple about one metre, or one watt of power for one second.',
  },
  {
    term: 'electronvolt',
    definition:
      'The energy gained by one electron when it is accelerated through one volt. It equals about 1.60 x 10^-19 joules.',
  },
  {
    term: 'capacitor',
    definition:
      'A device that stores charge and electric potential energy on two conducting plates separated by an insulator.',
  },
  {
    term: 'capacitance',
    definition:
      'The charge a capacitor stores per volt, written C = Q/V and measured in farads.',
  },
  {
    term: 'farad',
    definition:
      'The unit of capacitance. One farad is one coulomb per volt, and is so large that most capacitors are measured in microfarads or nanofarads.',
  },
  {
    term: 'dielectric',
    definition:
      'An insulating material placed between capacitor plates. It polarizes in the electric field and increases the capacitance by a factor called the dielectric constant.',
  },
  {
    term: 'electromotive force',
    definition:
      'The energy supplied per unit charge around a circuit by a source such as a battery or generator, often called emf. Around a changing magnetic field it is more useful than a single voltage.',
  },
];

const lesson = {
  id: 'electric-potential',
  title: 'Electric Potential',
  kicker: 'Voltage is energy per charge, not a kind of pressure',
  minutes: 16,
  replaces: 'physics/electric-potential',
  story:
    'A motorcycle battery and a car battery can both be labelled 12 volts. Connect either one to the right bulb and it lights; connect it to a starter motor and the result may be very different. The car battery can deliver far more energy, even though the voltage is identical. That difference is the first clue that voltage is not a tank of energy and not a kind of pressure. It is a measure of how much energy each unit of charge gains or loses between two points. OpenStax makes the point with a 12.0 V motorcycle battery moving 5,000 coulombs and a 12.0 V car battery moving 60,000 coulombs: the energies are 6.00 x 10^4 joules and 7.20 x 10^5 joules. Same voltage, twelve times the charge, twelve times the energy.',
  sections: [
    {
      heading: 'Joules per coulomb',
      body:
        '[[Electric potential]] is potential energy per unit charge. If a charge q has electric potential energy PE, the potential at that point is V = PE/q. The unit is the [[joule]] per [[coulomb]], which has its own name: the [[volt]]. One volt is one joule per coulomb. A 9 volt battery gives 9 joules of energy to each coulomb that passes through it, in principle; a 230 volt mains supply gives 230 joules per coulomb. A kettle drawing 10 amperes from a 230 volt supply moves 10 coulombs a second, which is 2,300 joules a second, or 2.3 kilowatts.\n\nThe familiar word voltage means [[potential difference]], the difference in potential between two points. It is always a comparison. OpenStax states this plainly: whenever a voltage is quoted, it is understood to be the difference between two points. A battery\'s voltage is the difference between its terminals, and the choice of which point to call zero volts is arbitrary.'
    },
    {
      heading: 'Only differences push and pull',
      body:
        'Because only differences are measurable, a single absolute voltage means little. A bird sitting on one high-voltage power line is not touching the ground and not touching a second wire at a very different potential. Both feet are at nearly the same potential, so there is almost no potential difference across the bird and therefore almost no current through it. A person who touches the line while standing on the ground is part of a path between two very different potentials, and that is dangerous. The bird example is a consequence of the definition, not a special exception.\n\nA car struck by lightning is often described as safe for the same reason. The metal body is a conductor; the current travels along the outside, and the people inside sit in a region where the potential difference is small. The physics is about routes and differences, not about the car being insulated from the ground.'
    },
    {
      heading: 'The electronvolt: a small unit for small charges',
      body:
        'An electron carries about 1.60 x 10^-19 coulombs. Accelerate one electron through a potential difference of 1 volt, and it gains 1.60 x 10^-19 joules. That is a tiny amount, so particle physicists use the {{electronvolt}} instead of the joule. One electronvolt is the energy given to a fundamental charge accelerated through 1 volt. The Large Hadron Collider has accelerated protons to 6.8 trillion electronvolts each, which works out at about 1.1 microjoules, roughly the energy of a raindrop falling a millimetre.\n\nThe scaling is simple. An electron accelerated through 50 volts gets 50 electronvolts. A particle with twice the charge passing through 100 volts gets 200 electronvolts. OpenStax uses exactly these examples. The electronvolt is not a new kind of energy; it is a convenient bookkeeping unit tied to voltage and charge.'
    },
    {
      heading: 'Where capacitors keep energy',
      body:
        'A [[capacitor]] stores electric charge on two conductors separated by an insulator. The charge Q it holds is proportional to the voltage V, and the constant of proportionality is [[capacitance]]: Q = CV. Capacitance is measured in [[farad|farads]], one coulomb per volt. A one-farad capacitor is enormous in ordinary electronics, so real components are often measured in microfarads, nanofarads or picofarads.\n\nA capacitor\'s energy is not QV but half of QV. OpenStax derives this from the average voltage during charging and gives three equivalent forms: E = QV/2 = CV^2/2 = Q^2/(2C). The factor of one half matters. Because the energy grows with the square of voltage, doubling the voltage on a fixed capacitor stores four times the energy. That is why camera flashes and defibrillators charge capacitors to high voltages and then release the energy quickly. A defibrillator delivering 400 joules from a 10,000 volt capacitor needs 8.00 microfarads, according to OpenStax\'s worked example.'
    },
    {
      heading: 'Geometry and the dielectric',
      body:
        'Capacitance is set by shape. For two parallel plates of area A separated by distance d, C = epsilon0 A / d. Larger plates store more charge at the same voltage; plates closer together store more because their attraction is stronger. OpenStax calculates that one square metre of plate separated by one millimetre gives 8.85 nanofarads. That is why a true farad requires a very large area or a very small gap.\n\nInserting a [[dielectric]] between the plates raises the capacitance by the dielectric constant, kappa. The insulator polarizes: charges inside it shift slightly, reducing the field for a given charge on the plates and therefore reducing the voltage. Since C = Q/V, a smaller voltage for the same charge means a larger capacitance. OpenStax notes that water has a relatively large dielectric constant of about 80. The dielectric also sets a practical voltage limit: above a material\'s dielectric strength it breaks down and conducts.'
    },
    {
      heading: 'A worked example: charging a flash capacitor',
      body:
        'A camera flash contains a 100 microfarad capacitor charged to 300 volts. How much energy does it store?\n\nConvert microfarads: 100 microfarads = 100 x 10^-6 farads = 1.00 x 10^-4 farads. Use E = CV^2/2. V squared is 300 x 300 = 90,000 volts squared. Multiply by C: 1.00 x 10^-4 x 90,000 = 9 joules. Divide by 2: E = 4.5 joules. If the same capacitor were charged to 600 volts, the energy would be four times larger, 18 joules, because the voltage is squared. The calculation uses only the definition of capacitance and the energy formula from OpenStax.\n\nCompare that with the car battery example from the opening: 60,000 coulombs through 12 volts gives 7.20 x 10^5 joules, far more energy than the flash. The battery has a low voltage but moves a huge total charge over time; the capacitor has a high voltage but stores only a small amount of charge. Voltage alone cannot tell you how much energy is available.'
    },
    {
      heading: 'Where the potential picture runs out',
      body:
        'For static charges, electric potential is path-independent: the work needed to move a charge between two points does not depend on the route. That is why a single potential can be assigned to each point. Britannica notes the condition: unless the unit charge crosses a changing magnetic field, its potential at a given point does not depend on the path taken.\n\nA changing magnetic field breaks the simple picture. It produces an electric field that curls, and going around a loop can return you to the same point with a different accumulated energy per charge. A single voltage around the loop is then not well defined. That is why a transformer is better described by an induced [[electromotive force]] than by one potential difference across its terminals. The physics is settled; the language in textbooks and classrooms sometimes hides the distinction, which is why it remains a common source of confusion.'
    },
  ],
  connections: [
    'Electric fields: the field is the slope of the potential; equipotential lines are perpendicular to field lines.',
    'Circuits: current, resistance and power are built from potential difference and charge flow.',
    'Magnetism: changing magnetic fields produce circulating electric fields, so voltage becomes an induced emf.',
    'Energy: capacitors store energy in the electric field; defibrillators and flash lamps release it quickly.',
  ],
  uncertainty:
    'Electric potential and capacitance are well understood. The open questions are practical: how to insulate higher voltages without breakdown, how dielectrics behave under extreme fields and temperatures, and how to teach the difference between a potential difference and an induced emf in circuits with changing magnetic fields.',
  career:
    'Electrical engineers, power-system engineers, battery and capacitor designers, electronics technicians and medical-device engineers use these ideas every day when they specify insulation, select components or read a voltmeter.',
  sources: [
    {
      label: 'OpenStax College Physics 2e, 19.1 Electric Potential Energy: Potential Difference',
      url: 'https://openstax.org/books/college-physics-2e/pages/19-1-electric-potential-energy-potential-difference',
    },
    {
      label: 'OpenStax College Physics 2e, 19.5 Capacitors and Dielectrics',
      url: 'https://openstax.org/books/college-physics-2e/pages/19-5-capacitors-and-dielectrics',
    },
    {
      label: 'OpenStax College Physics 2e, 19.7 Energy Stored in Capacitors',
      url: 'https://openstax.org/books/college-physics-2e/pages/19-7-energy-stored-in-capacitors',
    },
    {
      label: 'Encyclopaedia Britannica, "Electric potential"',
      url: 'https://www.britannica.com/science/electric-potential',
    },
  ],
};

export default lesson;
