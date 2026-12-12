/**
 * Space science lessons outside the black hole deep read.
 *
 * Stars first: the object that made the elements in the reader's body, and the
 * one whose distance is hardest to measure.
 */
export const SPACE_SCIENCE_CURRICULUM = {
  title: 'Space Science',
  modules: [
    {
      id: 'astronomy',
      title: 'Astronomy',
      intro: 'What is out there, and how anyone knows.',
      topics: [
        {
          id: 'stars',
          title: 'Stars',
          kicker: 'A controlled explosion that has been running for billions of years',
          minutes: 15,
          reviewed: false,
          story:
            'In late 2019 the star Betelgeuse dimmed. It is a red supergiant in Orion, bright enough to be obvious in a winter sky, and over a few months it lost about two thirds of its brightness. Astronomers had never watched it do that. The internet, which had been told for years that Betelgeuse might explode, decided the moment had come. It had not. By 2020 the star was bright again, and the cause turned out to be dust: a cloud of material the star had thrown off cooled and blocked some of its own light. The episode is a good introduction to stars, because it shows both how much is known and how fast a confident story can outrun the data. A star is not a steady lamp. It is a balance of forces that can wobble, and the wobble is where the physics shows.',
          sections: [
            {
              heading: 'A star is a balance, not a fire',
              body:
                'A star begins as a cloud of gas and dust called a [[nebula]], and gravity does the rest. As the cloud contracts, it heats. When the centre reaches about ten million kelvin, hydrogen nuclei have enough energy to overcome their mutual repulsion and [[fuse|fusion]] into helium. Each fusion event releases a small amount of energy, and the total is enormous because there are so many events. The energy pushes outward. Gravity pulls inward. A star spends most of its life with those two forces almost exactly matched, which is why it can shine steadily for billions of years. The match is not passive. If the core produces more energy, it expands and cools, which slows the fusion; if it produces less, it contracts and heats, which speeds it up. A star is a thermostat, and the setting is its own mass.',
            },
            {
              heading: 'Why mass decides everything',
              body:
                'A more massive star has more gravity, so its core must be hotter to hold itself up, so fusion runs faster, so it burns through its fuel sooner. The relationship is steep. A star ten times the mass of the Sun can be thousands of times more luminous and live only a few million years, while a star a tenth of the Sun\'s mass can last trillions. The Sun is middle-aged at 4.6 billion years and has about 5 billion left on its main sequence. This is why the bright blue stars in a young cluster are the first to die, and why a cluster\'s colour tells you its age: the brightest surviving blue star marks how long the group has existed. The observer is reading a clock made of stars.',
            },
            {
              heading: 'How a distance gets measured',
              body:
                'To say a star is bright, you need to know how far away it is, and distance is the hardest measurement in astronomy. The first rung is parallax: as Earth moves around the Sun, a nearby star appears to shift against the background, and the size of that shift gives the distance by simple geometry. The Gaia mission has measured parallaxes for more than a billion stars with extraordinary precision. Beyond a few thousand light years the shift becomes too small, so astronomers use standard candles: objects whose true brightness is known, such as a particular kind of variable star or a supernova of a known type. Comparing apparent brightness with known brightness gives the distance. Each rung is calibrated by the one below it, and an error at the bottom propagates all the way up. That is why the distance to a distant galaxy can be uncertain even when the measurement itself is precise.',
            },
            {
              heading: 'Redshift, and the light that tells you what a star is made of',
              body:
                'A star\'s spectrum is a bar code. Each element absorbs specific wavelengths, so the dark lines in a spectrum say which elements are present. In 1868 Norman Lockyer saw a line in the Sun\'s spectrum that matched no known element and named it helium, after the Greek word for the Sun. It was found on Earth decades later. The same technique gives motion. When a star or galaxy moves away, its lines shift toward longer wavelengths, which is called [[redshift]]. The shift measures speed along the line of sight, not distance directly, but because the universe expands, a galaxy\'s redshift is a rough distance indicator. This is how Hubble showed in 1929 that galaxies recede, and it is how the expansion of the universe was discovered from light alone.',
            },
            {
              heading: 'Worked example: the Sun\'s fuel budget',
              body:
                'The Sun converts about 600 million tonnes of hydrogen into helium every second, and in doing so loses about 4 million tonnes of mass as energy. The numbers sound impossible, so check the arithmetic. The Sun\'s mass is about 2 times 10 to the 30 kilograms. If it fused all of its hydrogen, and it cannot because only the core is hot enough, the energy released would be about 0.7 percent of the mass times the speed of light squared. That is roughly 10 to the 44 joules, and the Sun radiates about 4 times 10 to the 26 watts, so the full budget would last about 3 times 10 to the 17 seconds, or ten billion years. The Sun fuses only the hydrogen in its core, which is about a tenth of its mass, and it is already halfway through, which is why the estimate lands near 5 billion years remaining. The point of the calculation is not the exact number. It is that the lifetime of a star follows from its mass and a conversion factor, and both can be checked.',
            },
            {
              heading: 'The mistake: a star is not a ball of fire',
              body:
                'Fire is a chemical reaction that needs oxygen and releases energy by rearranging molecules. The Sun has almost no oxygen in its core and no chemical burning at all; it is a nuclear reactor held together by gravity. The mistake matters because it leads to wrong expectations. A fire goes out when the fuel is used up. A star changes as it exhausts its hydrogen: it swells, cools, and eventually sheds its outer layers or collapses, depending on its mass. The second common mistake is that a star is a solid object with a surface. It has no surface in the ordinary sense, only a layer where the gas becomes opaque enough that light escapes from it. The "edge" you see is a change in transparency, not a boundary.',
            },
            {
              heading: 'What is still argued',
              body:
                'Three questions are open. The first is how massive a star can be. The theoretical limit is somewhere around 150 to 300 solar masses, but the evidence is thin because such stars are rare and short-lived. The second is how the first stars formed. They would have been made almost entirely of hydrogen and helium, with no metals to cool the gas, and the models predict very massive stars and a different pattern of supernovae. The James Webb Space Telescope was partly built to look for them. The third is how often stars have planets, and what fraction of those planets could hold liquid water. The answer has moved from "rare" to "common" in thirty years, and the [[exoplanet]] count is now in the thousands. Whether any of them hosts life is a question the current instruments cannot answer, and saying so is more honest than a guess dressed as a conclusion.',
            },
          ],
          connections: [
            'The chemistry lesson on hydrocarbons is a story of carbon, which was made in stars and scattered by their deaths.',
            'The black holes deep read picks up where this lesson stops, at the collapse of a massive star.',
            'Plate tectonics on Earth is powered partly by heat from radioactive decay, which is the same nuclear physics that runs a star.',
          ],
          uncertainty:
            'The upper mass limit for stars, the nature of the first stars, and the fraction of planets that could support life are all open. Distances beyond the parallax range carry uncertainties that are hard to reduce.',
          career:
            'Astronomy, instrument engineering, data science and space mission planning all depend on the measurements described here, and most of the work is calibration rather than discovery.',
          sources: [
            {
              label: 'NASA, Stars (life cycle and fusion)',
              url: 'https://science.nasa.gov/universe/stars/',
            },
            {
              label: 'Wikipedia, Betelgeuse (the 2019-2020 dimming and the dust explanation)',
              url: 'https://en.wikipedia.org/wiki/Betelgeuse',
            },
            {
              label: 'Wikipedia, Parallax (the distance ladder and Gaia)',
              url: 'https://en.wikipedia.org/wiki/Parallax',
            },
          ],
        },
      ],
    },
  ],
};
