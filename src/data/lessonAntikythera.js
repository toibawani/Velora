export const DEEP_ANCIENT_E = {
  id: 'extra-ancient-engineering-e',
  title: 'Ancient Engineering: The Antikythera Gear System',
  intro:
    'A corroded lump of bronze found in a shipwreck turned out to be the oldest known analogue [[mathematics]]. Its gears computed the positions of the Sun, Moon and planets, and predicted eclipses.',
  topics: [
    {
      id: 'the-antikythera-gear-system',
      title: 'The Antikythera Gear System',
      kicker: 'Ancient Engineering',
      minutes: 22,
      reviewed: false,
      story:
        'In 1901, divers found a shipwreck off the Greek island of Antikythera. Among the cargo was a lump of corroded bronze that nobody recognised. It sat in a museum for months before someone noticed that it contained gears. The device, now called the Antikythera mechanism, dates to around 100 BC. It is the most complex piece of engineering from the ancient world, and nothing like it appears again for over a thousand years. When X-ray tomography finally revealed its internal structure in the 2000s, researchers found thirty-seven gears, including a differential gear that was not seen again until the nineteenth century. The mechanism computed astronomical positions and predicted eclipses. It was, in effect, a mechanical computer.',
      sections: [
        {
          heading: 'What the mechanism does',
          body:
            'The Antikythera mechanism is a box of [[bronze]] gears driven by a single input knob. When you turn the knob, the gears rotate and move pointers on dials on the front and back. The front dial shows the position of the Sun and Moon in the zodiac. The back dials show the phase of the Moon, the timing of eclipses, and a [[calendar]] of athletic games. The mechanism is a model of the heavens, built in metal.\\n\\nThe input is a date. The output is the state of the sky on that date. The [[gear]]s encode the mathematical relationships between the motions of the Sun, Moon and planets. The Greeks knew these relationships from centuries of observation. The mechanism turns the mathematics into motion. It is an analogue computer: the answer is read from the position of a pointer, not from a digital display.',
        },
        {
          heading: 'The gears inside',
          body:
            'The mechanism contains at least thirty gears, and possibly more that have been lost to corrosion. The largest gear has two hundred and twenty-three teeth. The [[gear]] ratios encode [[astronomy]] cycles. The most important is the Metonic cycle, a period of nineteen years after which the phases of the Moon repeat on the same days of the year. The mechanism uses a gear train with a ratio of two hundred and thirty-five to nineteen to track this cycle.\\n\\nThe mechanism also uses a differential gear, a device that adds or subtracts two rotations. The differential is used to compute the synodic month, the time between new moons, which varies because the Moon\'s orbit is elliptical. The differential combines the mean motion of the Moon with a correction for the elliptical orbit. This is a sophisticated piece of mathematics, implemented in bronze.\\n\\nThe gears are cut by hand, with triangular teeth. The workmanship is precise but not perfect. Some teeth are uneven, and the gears have been repaired at least once. The mechanism was used for decades before it was lost in a shipwreck.',
        },
        {
          heading: 'How the [[eclipse]] prediction works',
          body:
            'The back of the mechanism has a dial that predicts [[eclipse]]s. Eclipses occur when the Sun, Earth and Moon align, and this happens in cycles. The most important cycle is the Saros, a period of about eighteen years and eleven days after which eclipses repeat. The mechanism tracks the Saros cycle with a spiral dial that has two hundred and twenty-three divisions, matching the two hundred and twenty-three synodic months in a Saros cycle.\\n\\nWhen the pointer reaches a division marked with a glyph, an eclipse is predicted. The glyph indicates whether it is a solar or lunar eclipse, and whether it is total or partial. The mechanism does not predict where the eclipse will be visible. It only predicts when one will occur. This was enough for ancient astronomers, who wanted to know whether an eclipse was coming, not where to stand to see it.\\n\\nThe eclipse dial is a remarkable achievement. It compresses centuries of astronomical observation into a mechanical device. The Greeks did not need a computer to predict eclipses. They had tables. But the mechanism made the tables portable and visual. You could turn a knob and see the next eclipse coming.',
        },
        {
          heading: 'Worked example: the Metonic cycle ratio',
          body:
            'The Metonic cycle is nineteen years long. In that time, there are two hundred and thirty-five synodic months. The gear ratio that tracks this is two hundred and thirty-five to nineteen.\\n\\nSuppose the input gear turns once per year. After nineteen turns, the Moon phase gear has turned two hundred and thirty-five times. The ratio is two hundred and thirty-five divided by nineteen, which equals twelve point three six eight. This is close to the number of synodic months in a year, twelve point three six eight. The match is not exact, but it is close enough for a calendar.\\n\\nThe mechanism also tracks the Callippic cycle, which is four Metonic cycles, or seventy-six years. This cycle corrects the small error in the Metonic cycle. The Callippic gear has a ratio that refines the prediction. The mechanism uses multiple cycles, each correcting the last, to achieve accuracy over long periods.',
        },
        {
          heading: 'Who built it and why',
          body:
            'The mechanism was probably built in Rhodes or Syracuse, two centres of Greek astronomy and engineering. Archimedes, who lived in Syracuse, is often associated with complex mechanisms, but the mechanism postdates him by about a century. The likely builder is a craftsman working in the tradition of Hipparchus, the astronomer who discovered the precession of the equinoxes.\\n\\nThe purpose of the mechanism is debated. It may have been a teaching tool, a demonstration of astronomical knowledge, or a religious device. It may have been used to predict the dates of games and festivals, which were tied to the lunar calendar. It may have been a luxury object for a wealthy patron. Whatever its purpose, it required a deep understanding of [[astronomy]] and a high level of mechanical skill.\\n\\nThe mechanism was found on a ship that was carrying cargo from the eastern Mediterranean to Rome. It may have been a gift for a Roman collector, or it may have been part of a shipment of scientific instruments. The ship also carried statues and other luxury goods, suggesting that the mechanism was valued as an object of art as well as science.',
        },
        {
          heading: 'Why nothing like it survived',
          body:
            'The Antikythera mechanism is unique. No other complex gear mechanism from the ancient world has survived. This does not mean that others did not exist. The Greeks and Romans built many machines, and most were made of bronze, which corrodes. Wood rots. Iron rusts. Only objects that were buried or lost in shipwrecks survive, and most of those are unrecognised.\\n\\nThe mechanism also required a specific combination of skills: astronomy, mathematics and metalworking. These skills were rare, and they were concentrated in a few cities. When those cities declined, the knowledge was lost. The Roman world had plenty of engineers, but they focused on roads, aqueducts and military machines, not on astronomical computers.\\n\\nThe mechanism was rediscovered in the twentieth century, but its significance was not understood until the 2000s. X-ray tomography and surface imaging revealed the gear trains and inscriptions that earlier researchers could not see. The inscriptions, which are in ancient Greek, describe the dials and their functions. They are the oldest surviving technical manual.',
        },
        {
          heading: 'The legacy of the mechanism',
          body:
            'The Antikythera mechanism influenced later engineers. The gear trains in medieval astronomical clocks, such as the one at Strasbourg Cathedral, use similar principles. The differential gear, rediscovered in the nineteenth century, is used in car transmissions. The idea of encoding mathematical relationships in mechanical motion is the basis of analogue computing.\\n\\nToday, the mechanism is studied with modern imaging techniques. Researchers have built working replicas, both physical and digital. The replicas confirm that the mechanism works as intended, but they also reveal its limitations. The gears are not precise enough for long-term accuracy, and the mechanism would have needed regular adjustment.\\n\\nThe mechanism is a reminder that ancient technology was more sophisticated than we often assume. The Greeks built a mechanical computer two thousand years before the electronic computer. The knowledge was lost, but the device survived, and it tells us that the ancient world was capable of extraordinary engineering.',
        },
      ],
      connections: [
        'Astronomy: the mechanism encodes the cycles of the Sun, Moon and planets.',
        'Mathematics: gear ratios implement astronomical cycles as fractions.',
        'Engineering: the differential gear is a sophisticated mechanical device.',
      ],
      uncertainty:
        'The exact origin and purpose of the mechanism are unknown, and some gears may be missing.',
      career:
        'Historians of science, archaeologists and mechanical engineers study the mechanism, and it connects ancient astronomy with modern computing.',
      sources: [
        { label: 'Wikipedia, "Antikythera mechanism"', url: 'https://en.wikipedia.org/wiki/Antikythera_mechanism' },
        { label: 'Wikipedia, "Differential (mechanical device)"', url: 'https://en.wikipedia.org/wiki/Differential_(mechanical_device)' },
        { label: 'Wikipedia, "Saros (astronomy)"', url: 'https://en.wikipedia.org/wiki/Saros_(astronomy)' },
      ],
    },
  ],
};
