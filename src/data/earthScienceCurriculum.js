/**
 * Earth and environmental science, as lessons a reader opens.
 *
 * The Atlas has listed this discipline since the beginning and it had no
 * written lesson at all. The first one starts where the subject starts: how
 * anyone worked out the age of the planet, and why the man who got it most
 * wrong was not being careless.
 */
export const EARTH_SCIENCE_CURRICULUM = {
  title: 'Earth & Environmental Science',
  modules: [
    {
      id: 'earth-systems',
      title: 'Earth Systems',
      intro: 'The planet as a system of rock, water, air and life.',
      topics: [
        {
          id: 'geology',
          title: 'Geology',
          kicker: 'A planet dated by a rock that fell from the sky',
          minutes: 16,
          reviewed: false,
          story:
            "In 1862 William Thomson, later Lord Kelvin, did a calculation that he thought settled the age of the Earth. He treated the planet as a ball of molten rock cooling in space, measured how fast heat escapes from the surface, and worked out how long it would take to get from white hot to its present temperature. His answer was between twenty and four hundred million years, and he spent the next forty years narrowing it. Charles Darwin read the number and was frightened by it, because the slow work of natural selection needed far more time than Kelvin allowed. Kelvin was not a crank. He was one of the best physicists of the century, and his arithmetic was correct. The premise was wrong, and it was wrong in a way nobody could have seen in 1862: he did not know that the rock itself was being heated from inside by [[radiation]]. The planet had a fire Kelvin had no instrument to detect.",
          sections: [
            {
              heading: 'The problem with a cooling ball',
              body:
                "Kelvin's method depended on two numbers: the temperature inside the Earth and the rate at which heat leaks out of it. He could measure the second at a mine shaft and estimate the first from the increase of temperature with depth. The calculation that followed is straightforward physics, and that is why it was so persuasive. A sphere of hot rock loses heat, the outside cools first, and the temperature gradient near the surface tells you how long the process has been running. But the model assumes the only heat source is the original heat of formation. It also assumes the Earth behaves like a uniform solid, which it does not: the crust and mantle move, and material from the deep interior rises and carries heat with it. Both faults push the estimate in the same direction, making the planet look younger than it is. Kelvin's own numbers drifted downward over the decades, from a hundred million to about twenty, and each revision made the conflict with biology sharper.",
            },
            {
              heading: 'A rock that answers back',
              body:
                "The answer came from a different direction. In 1896 Henri Becquerel found that uranium salts emitted penetrating rays without any outside energy, and Marie and Pierre Curie showed that the energy came from the atoms themselves. Ernest Rutherford, then at McGill, realised what this meant for Kelvin's problem: a rock containing uranium is a slow heater, and the Earth has a great deal of uranium and thorium. In 1904 Rutherford gave a lecture in London at which Kelvin was present. He explained that radioactive decay supplied heat Kelvin had not accounted for, and then, by his own account, joked that Lord Kelvin had limited the age of the Earth provided no new source of heat was discovered, and that the prophet of the nineteenth century had been looking at the wrong source. Kelvin was old and unwell and did not respond. The lesson is not that Kelvin was foolish. It is that a precise calculation is only as good as the list of effects it includes, and that list is limited by what has been discovered.",
            },
            {
              heading: 'Decay as a clock',
              body:
                "Radioactive decay is a clock with a known rate. Each unstable [[isotope]] decays at a rate that does not depend on temperature, pressure or chemistry, because the nucleus does not care about its surroundings. The rate is described by a [[half-life]], the time for half of a sample to change: potassium-40 to argon-40 takes 1.25 billion years, uranium-238 to lead-206 takes 4.47 billion. That makes the method wonderfully direct. Measure the parent and the daughter in a mineral, and the ratio gives the time since the mineral formed. Two things make it harder than it sounds. The first is that a mineral can gain or lose parent or daughter atoms after it forms, which resets the clock or smears it. The second is that some daughter atoms were already present when the mineral formed, so the ratio is not all produced by decay. Geologists handle the first by using minerals that lock atoms in place, such as zircon, and the second by measuring several minerals and plotting the ratios so that the original contamination cancels out. That plot is called an isochron, and when its points fall on a straight line the age is the slope.",
            },
            {
              heading: 'How the Earth got its date',
              body:
                "By the 1950s the method was good enough to try on the Earth itself, and there was a snag: the oldest rocks on the surface are not the oldest material, and the planet recycles its crust. The oldest intact minerals found so far are zircons from the Jack Hills in Western Australia, at about 4.4 billion years, but they are grains inside a younger rock. To date the planet, Clair Patterson at the University of Chicago used a different target: meteorites. If the solar system formed from one cloud, the meteorites and the Earth should have started with the same mixture of lead isotopes, and a lead-lead isochron across several meteorites should give the age of that starting point. In 1953 Patterson reported an age of about 4.55 billion years for the meteorites, and therefore for the Earth. The number has been refined since, and the accepted figure is 4.54 billion years, with an uncertainty of less than one percent. Patterson spent years removing lead contamination from his laboratory, and then spent the rest of his career fighting atmospheric lead, which is a separate story and one worth reading.",
            },
            {
              heading: 'Worked example: reading a half-life',
              body:
                "A mineral crystallised with 1,000 atoms of potassium-40 and no argon-40. Today it holds 750 potassium-40 atoms and 250 argon-40. One step: the missing 250 potassium atoms have become argon, so the ratio of argon to potassium is 250 divided by 750, or one third. Two: the decay equation gives the fraction remaining after n half-lives as one half to the power n, so the fraction remaining is 750 divided by 1,000, or 0.75. Three: solve 0.5 to the power n equals 0.75, which gives n of about 0.415. Four: multiply by the half-life of 1.25 billion years, and the mineral is roughly 520 million years old. Five: state the assumptions. The calculation assumes no argon escaped and no argon was present at the start, which is why real work uses several minerals and an isochron rather than one ratio. The arithmetic is easy. Knowing when it is allowed is the skill.",
            },
            {
              heading: 'The mistake Kelvin made is still made',
              body:
                "The mistake is not believing a wrong number. It is treating a model as complete because its mathematics is clean. Kelvin excluded a heat source he had no reason to suspect, which was reasonable in 1862 and fatal by 1900, when the evidence sat in Becquerel's laboratory. The modern version of the same error appears whenever someone computes a confident answer from a model and does not list what the model leaves out. Climate projections, epidemic forecasts and financial models all carry the same risk, and the honest ones print the assumptions next to the number. A related mistake is the reverse: that because Kelvin was wrong, calculation is useless and intuition is enough. The right conclusion is narrower. A calculation is a map of the effects you know about, and the map has an edge.",
            },
            {
              heading: 'What is still not settled',
              body:
                "The age of the Earth is not in doubt. Several other things in this lesson are. When [[plate tectonics]] began is an open argument: some geologists read the oldest rocks as evidence that crust was already moving 4 billion years ago, others argue that modern-style [[subduction]] with deep slabs and cold crust started later, perhaps around 3 billion years ago, and the evidence is fragmentary because so little of that age survives. How much of the early heat came from radioactive decay, and how much from the impact that formed the Moon, is modelled rather than measured. And the habitability of the planet over its first billion years, including whether liquid water was stable on the surface, depends on an atmosphere we can only reconstruct indirectly. The tools that dated the Earth keep asking questions their inventors did not expect.",
            },
          ],
          connections: [
            'Thermodynamics is the physics Kelvin used, and the same law that made his model work set its limit.',
            'Natural selection needs deep time, which is why biology and geology had to agree before either could be right.',
            'Plate tectonics explains where the oil and coal of the industrial age came from, which is the chemistry lesson on hydrocarbons.',
          ],
          uncertainty:
            'When plate tectonics started, how much early heat came from radioactivity rather than impacts, and whether surface water was stable in the first billion years are all live questions. The age of the Earth itself is not: it is 4.54 billion years, to within about one percent.',
          career:
            'Geology, mining, hydrology, civil engineering and environmental consulting all rest on reading the ground correctly. So does any climate argument that quotes a past temperature.',
          sources: [
            {
              label: 'USGS, The Age of the Earth (geologic time and radiometric dating)',
              url: 'https://pubs.usgs.gov/gip/geotime/age.html',
            },
            {
              label: 'Wikipedia, Clair Patterson (lead-lead dating and the 1953 age of the Earth)',
              url: 'https://en.wikipedia.org/wiki/Clair_Patterson',
            },
            {
              label: 'Wikipedia, Age of the Earth (Kelvin, Rutherford and radiometric dating)',
              url: 'https://en.wikipedia.org/wiki/Age_of_the_Earth',
            },
          ],
        },
      ],
    },
  ],
};

export const getEarthScienceTopic = (topicId) =>
  EARTH_SCIENCE_CURRICULUM.modules
    .flatMap((module) => module.topics.map((topic) => ({ ...topic, moduleTitle: module.title })))
    .find((topic) => topic.id === topicId);
