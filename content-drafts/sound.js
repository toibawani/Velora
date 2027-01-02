export const REPLACES = 'science/sound';

export const GLOSSARY = [
  {
    term: 'sound',
    definition:
      'A mechanical wave that travels through a medium such as air, water or a solid. In air it is a longitudinal pressure wave of compressions and rarefactions.',
  },
  {
    term: 'frequency',
    definition:
      'The number of wave cycles per second, measured in hertz (Hz). Higher frequency means higher pitch.',
  },
  {
    term: 'pitch',
    definition:
      'The perceived highness or lowness of a sound, which depends mainly on frequency.',
  },
  {
    term: 'amplitude',
    definition:
      'The maximum variation of a wave from its rest value. For sound in air, a larger pressure amplitude means a louder sound.',
  },
  {
    term: 'loudness',
    definition:
      'The human perception of sound intensity. It depends on amplitude and frequency, and differs between listeners and with age.',
  },
  {
    term: 'wavelength',
    definition:
      'The distance between two corresponding points on a wave, such as two consecutive compressions.',
  },
  {
    term: 'speed of sound',
    definition:
      'The rate at which sound waves travel through a medium. In air at 20 °C, it is about 343 m/s; at 0 °C, about 331 m/s.',
  },
  {
    term: 'Doppler effect',
    definition:
      'The change in observed frequency when the source or the observer moves relative to the medium.',
  },
  {
    term: 'resonance',
    definition:
      'When a system is driven at one of its natural frequencies, the amplitude of oscillation increases sharply.',
  },
  {
    term: 'decibel',
    definition:
      'A logarithmic unit for sound intensity level: β = 10 log10(I/I0), with I0 = 10^-12 W/m^2, the threshold of hearing at 1000 Hz.',
  },
];

const lesson = {
  id: 'sound',
  title: 'Sound',
  kicker: 'What a vibrating string really is',
  minutes: 16,
  replaces: 'science/sound',
  story:
    'In 1636 the French mathematician and music theorist Marin Mersenne published Harmonie universelle, which set out the laws of a vibrating string. Mersenne showed that the frequency of a plucked string depends on its length, its tension and its mass per unit length: shorter, tighter or lighter strings sound higher. The formula for the fundamental frequency is f = (1/2L) x √(F/μ), where L is the length, F is the tension and μ is the mass per unit length. That single result helped turn music into a subject that could be measured.',
  sections: [
    {
      heading: 'Waves and vibrations',
      body:
        '[[Sound]] is a disturbance of matter that is transmitted from its source outward. It is a wave: a vibration that carries energy through a medium without carrying matter along with it.\n\nOpenStax describes how a vibrating string moves the air around it. Small parts of the string\'s energy compress and expand the air, creating slightly higher and lower local pressures. These compressions (high-pressure regions) and rarefactions (low-pressure regions) move out as longitudinal pressure waves with the same frequency as the string. In air and most fluids the wave is longitudinal, because fluids have almost no shear strength, so the particles oscillate back and forth along the direction the wave travels.\n\nWhen the wave reaches an ear, the pressure differences produce a net force on the eardrum. A complicated mechanism converts those vibrations into nerve impulses, which the brain perceives as sound.'
    },
    {
      heading: 'Speed, frequency and wavelength',
      body:
        'The [[frequency]] of a wave is the number of cycles per second, measured in hertz (Hz). Frequency is what we hear as [[pitch|pitch]]. The [[wavelength]] is the distance between two corresponding points on a wave. For any wave, the speed is the product of frequency and wavelength: v = fλ.\n\nOpenStax gives the speed of sound in air as 331 m/s at 0 °C and 343 m/s at 20.0 °C, a change of less than 4%. Speed depends on the medium. In the textbook\'s table, helium at 0 °C is 965 m/s, fresh water at 20 °C is 1480 m/s, and steel is about 5960 m/s. In general, sound travels faster in stiffer materials, and for materials of similar stiffness it travels faster in the less dense one.\n\nBecause v is fixed by the medium, frequency and wavelength trade off. A high note has a short wavelength; a low note has a long one. If sound passes into a new medium and its speed changes while its frequency stays the same, its wavelength must change too.'
    },
    {
      heading: 'Frequency, pitch and middle C',
      body:
        'Human hearing covers roughly 20 Hz to 20,000 Hz, and the upper limit tends to fall with age. Middle C is the reference note most people know best. Wikipedia gives its frequency as about 261.63 Hz in equal temperament tuned to the A440 standard.\n\nA pure tone at one frequency sounds simple, like a sine wave whistled softly. Real instruments produce a fundamental plus higher frequencies called harmonics or overtones. The pattern and strength of those overtones is what makes a violin and a flute playing the same note sound different. Pitch follows the fundamental for most sounds, while the overall pattern produces timbre, the quality of the tone.'
    },
    {
      heading: 'Amplitude, loudness and decibels',
      body:
        'The [[amplitude]] of a sound wave is the size of the pressure variation. A larger amplitude carries more energy and sounds louder, but [[loudness]] is a human judgement, not just a number. In the 1930s Fletcher and Munson measured how loudness depends on frequency. Their paper reported that equal-loudness contours, the curves used to define loudness level in phons, mean that a tone at one frequency needs a different intensity from a tone at another to sound equally loud.\n\nBecause the ear responds to ratios over a huge range, sound level is measured in [[decibel|decibels]]. OpenStax defines the level β = 10 log10(I/I0), where I0 = 10^-12 W/m^2 is the threshold of hearing at 1000 Hz. Table 17.2 of the textbook lists 0 dB as the threshold of hearing, 60 dB as normal conversation, 120 dB as the threshold of pain, and 140 dB as a jet airplane at 30 m with severe pain and damage in seconds.\n\nEach factor of 10 in intensity adds 10 dB. A 90 dB sound is 1000 times as intense as a 60 dB sound. That is why dangerous levels are reached so easily: a rock concert near 120 dB is a million times more intense than a quiet room at 40 dB.'
    },
    {
      heading: 'The Doppler effect',
      body:
        'The [[Doppler effect]] is the change in observed frequency caused by motion of the source or the observer. OpenStax describes the case of a stationary observer and a moving source as f_obs = f_s x v_w / (v_w ± v_s), using the minus sign when the source moves toward the observer and the plus sign when it moves away. For a moving observer and a stationary source, f_obs = f_s x (v_w ± v_obs) / v_w, with the plus sign for motion toward the source.\n\nA worked example from OpenStax makes the size of the effect clear. A train with a 150 Hz horn moves at 35.0 m/s on a day when the speed of sound is 340 m/s. For a person beside the track, the approaching horn is heard at 167 Hz. After the train passes, the receding horn is heard at 136 Hz. The frequency drops as it goes by, which is why a passing siren seems to slide down in pitch.\n\nWhen the source moves at or above the speed of sound, the wavefronts pile up and form a shock wave, heard as a sonic boom. The same effect appears in water waves from a fast boat, where the waves form a V-shaped wake.'
    },
    {
      heading: 'Resonance',
      body:
        'Every object has natural frequencies at which it vibrates easily. When a system is driven at one of those frequencies, [[resonance]] makes the amplitude grow sharply.\n\nMusical instruments use this. The body of a guitar amplifies the strings, and an organ pipe resonates at a frequency set by its length. OpenStax shows a photograph of a glass shattered by a high-intensity sound wave of the same frequency as the glass\'s resonant frequency. The effect is real, but it needs a loud driver, a clean match to the resonance and a glass with weak internal stresses. Resonance is also a warning in engineering: bridges, floors and machine parts can vibrate violently if an engine or a crowd drives them near a natural frequency.'
    },
    {
      heading: 'A worked example: wavelength of middle C',
      body:
        'Middle C has a frequency of about 261.6 Hz. The speed of sound in air at 20 °C is about 343 m/s. Using v = fλ, the wavelength is λ = v/f = 343/261.6 ≈ 1.31 m.\n\nThe same sum for a 440 Hz tone gives λ = 343/440 ≈ 0.78 m. Both numbers show why wavelengths in air are on the scale of a room, while frequencies are in the hundreds per second. It also shows what happens when the air changes: on a cold day at 0 °C the speed is 331 m/s, so the wavelength of middle C shortens slightly to about 1.27 m while the pitch itself stays the same.'
    },
    {
      heading: 'What remains unknown',
      body:
        'The perception of complex sounds, the detection of where a sound comes from, and the exact mechanisms of sounds generated inside the ear are still being studied. Environmental noise, room acoustics and hearing loss are practical concerns that go beyond the idealised models.\n\nHuman loudness and pitch do not follow simple linear scales, and hearing thresholds vary between people and with age, frequency and health. Room acoustics depend on shape, materials and size in ways that are hard to predict without measurement.'
    },
    {
      heading: 'Career connections',
      body:
        'Acoustical engineers design concert halls, recording studios and noise control systems. Audio engineers work in music production and sound reinforcement. Hearing scientists study the ear and the brain. Noise consultants measure and reduce unwanted sound in workplaces and cities.\n\nThe work combines physics, psychology and engineering, and demand is steady in entertainment, architecture and healthcare.'
    },
  ],
  connections: [
    'Waves: the wave equation, speed, frequency and wavelength relationships apply to sound and light.',
    'Music: harmony, timbre and the physics of instruments.',
    'Biology: the mechanics of the ear and the brain\'s processing of sound.',
  ],
  uncertainty:
    'Human perception of loudness and pitch does not follow a simple linear scale. The exact thresholds of hearing vary between individuals and with age, frequency and health. Room acoustics depend on shape, materials and size in ways that are hard to predict without measurement.',
  career:
    'Acoustical engineer, audio engineer, hearing scientist, noise consultant, audio software developer. The work combines measurement, modelling and human-subject testing.',
  sources: [
    {
      label: 'OpenStax College Physics 2e, 17.1 Sound',
      url: 'https://openstax.org/books/college-physics-2e/pages/17-1-sound',
    },
    {
      label: 'OpenStax College Physics 2e, 17.2 Speed of Sound, Frequency, and Wavelength',
      url: 'https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength',
    },
    {
      label: 'OpenStax College Physics 2e, 17.3 Sound Intensity and Sound Level',
      url: 'https://openstax.org/books/college-physics-2e/pages/17-3-sound-intensity-and-sound-level',
    },
    {
      label: 'OpenStax College Physics 2e, 17.4 Doppler Effect and Sonic Booms',
      url: 'https://openstax.org/books/college-physics-2e/pages/17-4-doppler-effect-and-sonic-booms',
    },
    {
      label: 'Fletcher and Munson, "Loudness, Its Definition, Measurement and Calculation", Journal of the Acoustical Society of America 5, 82-108 (1933)',
      url: 'https://doi.org/10.1121/1.1915637',
    },
    {
      label: 'Wikipedia, "Mersenne\'s laws"',
      url: 'https://en.wikipedia.org/wiki/Mersenne%27s_laws',
    },
    {
      label: 'Wikipedia, "C (musical note)"',
      url: 'https://en.wikipedia.org/wiki/C_(musical_note)',
    },
  ],
};

export default lesson;
