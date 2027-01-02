export const REPLACES = 'science/polarization';

export const GLOSSARY = [
  {
    term: 'polarization',
    definition:
      'The geometrical orientation of the oscillations of a transverse wave, such as light or a radio wave. For light, the direction is usually given by the electric field.',
  },
  {
    term: 'polarized light',
    definition:
      'Light in which the electric field oscillates in a single plane or follows a regular pattern, rather than in random orientations.',
  },
  {
    term: 'unpolarized light',
    definition:
      'Light in which the electric field oscillates in all possible planes perpendicular to the direction of travel, with no preferred direction.',
  },
  {
    term: 'Malus\' law',
    definition:
      'The intensity of polarized light after passing through a polarizing filter is I = I0 cos^2 θ, where I0 is the intensity of the polarized light before the filter and θ is the angle between its polarization direction and the filter\'s axis.',
  },
  {
    term: 'Brewster\'s angle',
    definition:
      'The angle of incidence at which light reflected from a transparent surface is completely polarized. It satisfies tan θb = n2/n1.',
  },
  {
    term: 'birefringence',
    definition:
      'The property of some crystals, such as calcite, that splits an incoming light ray into two rays with perpendicular polarizations and slightly different paths.',
  },
  {
    term: 'polarizing filter',
    definition:
      'A sheet or crystal whose axis transmits one component of the electric field and blocks the perpendicular component. Polaroid sheets are made from long aligned molecules.',
  },
  {
    term: 'quarter-wave plate',
    definition:
      'An optical device that introduces a phase shift of a quarter wavelength between two polarization components, converting linearly polarized light to circularly polarized light and back.',
  },
  {
    term: 'half-wave plate',
    definition:
      'An optical device that introduces a phase shift of half a wavelength between two polarization components, rotating the direction of linearly polarized light.',
  },
  {
    term: 'scattering',
    definition:
      'The process by which light or other radiation is deflected by particles or irregularities in a medium. Scattered light is often partially polarized.',
  },
];

const lesson = {
  id: 'polarization',
  title: 'Polarization',
  kicker: 'Why sunglasses reduce glare',
  minutes: 14,
  replaces: 'science/polarization',
  story:
    'In 1669 the Danish scientist Rasmus Bartholin looked through a crystal of Iceland spar, a form of calcite, and saw a double image. The crystal split each ray of light into two rays that followed slightly different paths. This was double refraction, or birefringence, and it was one of the strangest optical facts of the age. Two centuries later the study of such crystals helped build the wave theory of light and the idea that light waves have a direction of oscillation. That direction is what we now call polarization.',
  sections: [
    {
      heading: 'Transverse waves and polarization',
      body:
        'Light is a transverse wave: its electric and magnetic fields oscillate perpendicular to the direction of travel. In unpolarized light, such as sunlight or light from a lamp, the electric field swings in all directions in the plane perpendicular to the beam.\n\n[[Polarization]] is the orientation of that oscillation. Wikipedia defines it as a property of transverse waves that specifies the geometrical orientation of the oscillations. By convention, the polarization direction of a light wave is given by its electric field.\n\nA [[polarizing filter]] has an axis. It passes the component of the electric field along that axis and absorbs or blocks the rest. OpenStax explains that Polaroid sheets are made of long molecules aligned in one direction, so the sheet behaves like a set of many parallel slits. When unpolarized light passes through one filter, the transmitted light is polarized along the filter axis and its intensity drops to about half.'
    },
    {
      heading: 'Malus\' law',
      body:
        'When polarized light meets a second filter, called an analyzer, the transmitted intensity follows [[Malus\' law]]: I = I0 cos^2 θ. Here I0 is the intensity of the polarized light before the analyzer, and θ is the angle between the light\'s polarization direction and the analyzer\'s axis.\n\nThe law comes from geometry. The analyzer transmits only the component of the electric field along its axis, which is E cos θ. Intensity goes as the square of the field amplitude, so the transmitted intensity goes as cos^2 θ. OpenStax states the same result and notes the two extremes: when the axes are parallel, all the light passes; when they are crossed at 90 degrees, none does.\n\nA useful check is the average value of cos^2 θ over all angles, which is 1/2. That is why a single filter halves the intensity of unpolarized light: the incoming beam contains equal components in every direction.'
    },
    {
      heading: 'A worked example: two filters and a calculator',
      body:
        'Unpolarized light with intensity I0 passes through a first filter. The transmitted light is polarized along the first axis, and its intensity is I0/2.\n\nNow place a second filter at 30 degrees to the first. Use Malus\' law with I0 replaced by the intensity arriving at the second filter. Then I = (I0/2) cos^2 30° = (I0/2) x (√3/2)^2 = (I0/2) x (3/4) = 3 I0/8, or 0.375 I0.\n\nIf the second filter were turned to 90 degrees, cos^2 90° = 0 and no light would pass. Rotate it further to 180 degrees and the intensity returns to I0/2.\n\nA third filter placed between two crossed filters can even increase the light that gets through. Put the first and third filters at 90 degrees to each other and the middle filter at 45 degrees to both. After the first filter the intensity is I0/2. After the middle filter it is I0/2 x cos^2 45° = I0/4. After the third filter it is I0/4 x cos^2 45° = I0/8, or 0.125 I0, which is more than the zero that passed with only two filters. Each filter changes the polarization direction of what it passes, so the chain does not cancel out.\n\nThese results assume ideal filters: each passes only one polarization and absorbs nothing else. Real Polaroid sheets come close for visible light, but not exactly.'
    },
    {
      heading: 'Brewster\'s angle and glare',
      body:
        'Reflection can also polarize light. At a particular angle of incidence, light reflected from a transparent surface is completely polarized. OpenStax calls this [[Brewster\'s angle]] and gives the rule tan θb = n2/n1, where n1 is the medium the light travels in and n2 is the index of refraction of the reflecting surface. For light going from air (n ≈ 1) to glass (n ≈ 1.5), the formula gives about 56 degrees.\n\nAt that angle the reflected light is polarized parallel to the surface. Reflected light from water or a wet road is also strongly polarized, mostly parallel to the surface. Polarizing sunglasses are built with a vertical transmission axis so they block that horizontally polarized glare. OpenStax notes that the effect is useful on snow as well as on water, and that photographers use polarizing filters to darken a blue sky and increase the contrast of clouds.'
    },
    {
      heading: 'Birefringence and wave plates',
      body:
        'Some crystals split light into two rays with perpendicular polarizations. Wikipedia describes [[birefringence]] as double refraction, seen strongly in calcite, where one ray is deflected more than the other. A crystal cut to the right thickness can delay one polarization component relative to the other, and this is the basis of [[wave plates|quarter-wave plate]].\n\nA [[half-wave plate]] introduces a phase shift of half a wavelength between the two components, which rotates the direction of linearly polarized light. A [[quarter-wave plate]] introduces a quarter-wavelength shift and converts linear polarization into circular polarization, and the reverse. Circularly polarized light is used in some 3-D cinema systems so that each eye receives its own image. Wave plates are cut from birefringent crystals to a precise thickness, so their effect depends on wavelength and they are usually designed for one colour of light.\n\nLiquid crystals are another practical case. OpenStax describes how a liquid crystal can rotate the polarization of light by 90 degrees, and how applying a voltage switches that rotation off. A screen built from polarizers and liquid-crystal cells can then block or pass light pixel by pixel.'
    },
    {
      heading: 'Scattering and the sky',
      body:
        'Light scattered by small particles is often polarized. Sunlight scattered by air molecules is partially polarized, which is why a polarizing filter can darken the sky. OpenStax notes that scattering from smoke or dust can also polarize light, and that measuring scattered polarization can help identify the material doing the scattering.\n\n[[Scattering]] by molecules much smaller than the wavelength is called Rayleigh scattering. Wikipedia explains that its strength depends strongly on wavelength, roughly as the inverse fourth power. Blue light is therefore scattered more than red light. When the Sun is high, blue light reaches your eye from all parts of the sky. When the Sun is low, its light travels through more air, much of the blue is scattered out of the beam, and the direct sunlight that arrives looks red. Rayleigh scattering is elastic: the scattered light keeps the wavelength of the incoming light, and only its direction and polarization change. The sky is a large demonstration of wave behaviour that includes polarization.'
    },
    {
      heading: 'What remains unknown',
      body:
        'The exact mechanisms of some advanced optical materials, the limits of polarization-based encoding in fibre optics, and how biological systems detect and use polarization are active areas of research. Some insects, for example, use patterns of polarized skylight for navigation.\n\nIn measurements, the precision of polarization data depends on the quality of the polarizer and the stability of the light source. Some materials depolarize light partially, and the degree of polarization can depend on wavelength in ways that simple models do not capture. Real light is often only partly polarized, and measuring the degree of polarization needs care with the detector and the optics around it.'
    },
    {
      heading: 'Career connections',
      body:
        'Optical engineers design lenses, filters and imaging systems. Photonics researchers develop devices that generate, transmit and detect light. Display engineers work on liquid-crystal screens that switch polarization with electric fields. Astronomers measure polarized light from stars and clouds to map magnetic fields.\n\nThe work combines theory, experiment and device design, and it overlaps with electrical engineering, materials science and physics.'
    },
  ],
  connections: [
    'Optics: lenses, mirrors and fibre optics all rely on wave behaviour.',
    'Waves: polarization is a property of transverse waves, so it links light, radio and earthquake waves.',
    'Astronomy: polarized light from stars and galaxies reveals magnetic fields.',
  ],
  uncertainty:
    'The precision of polarization measurements depends on the quality of the polarizer and the stability of the light source. Some materials depolarize light partially, and the degree of polarization can be wavelength-dependent in ways not captured by simple models.',
  career:
    'Optical engineer, photonics researcher, display engineer, astronomer, remote-sensing specialist. The work combines theory, experimentation and device design.',
  sources: [
    {
      label: 'OpenStax College Physics 2e, 27.8 Polarization',
      url: 'https://openstax.org/books/college-physics-2e/pages/27-8-polarization',
    },
    {
      label: 'Wikipedia, "Polarization (waves)"',
      url: 'https://en.wikipedia.org/wiki/Polarization_(waves)',
    },
    {
      label: 'Wikipedia, "Birefringence"',
      url: 'https://en.wikipedia.org/wiki/Birefringence',
    },
    {
      label: 'Wikipedia, "Waveplate"',
      url: 'https://en.wikipedia.org/wiki/Waveplate',
    },
    {
      label: 'Wikipedia, "Rayleigh scattering"',
      url: 'https://en.wikipedia.org/wiki/Rayleigh_scattering',
    },
  ],
};

export default lesson;
