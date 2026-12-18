export const DEEP_BIOLOGY_M = {
  id: 'extra-weird-biology-m',
  title: 'Weird Biology: The Biology of Animal Navigation',
  intro:
    'Many animals cross oceans or continents and return to a precise place. They combine compass senses with a map of position, and the details differ across species.',
  topics: [
    {
      id: 'the-biology-of-animal-navigation',
      title: 'The Biology of Animal Navigation',
      kicker: 'Weird Biology',
      minutes: 23,
      reviewed: false,
      story:
        'A green turtle hatchling leaves a beach and crosses open ocean. A monarch butterfly travels thousands of kilometres to a forest it has never seen. An ant returns in a straight line to its nest. A salmon finds the stream where it hatched. These animals solve two different problems. A [[compass]] tells an animal which way it is facing. A map tells it where it is relative to the goal. Many animals have both, and they combine them with other senses such as smell, sight and memory. The study of how animals find their way is one of the oldest and most active parts of behaviour research.',
      sections: [
        {
          heading: 'Compass and map',
          body:
            'A compass sense gives a heading: north, south, or the direction of the sun or a magnetic field. A map sense gives a position. With a map and a compass, an animal can set a course toward a goal even when it has been carried far off its normal route. Without a map, an animal can still travel in a fixed direction or follow a familiar path.\n\nA simpler method is [[path integration]]. An ant or a rodent tracks the direction and distance of each step from the start. It can then take a direct line home without retracing its route. Path integration needs no map of the whole area, but small errors add up over long distances. Animals often combine path integration with landmarks, so that a familiar view corrects the accumulated error. The 2022 review by Freas and Cheng describes these strategies across sea turtles, butterflies, rats and ants.',
        },
        {
          heading: 'Reading the Earth’s magnetic field',
          body:
            'Earth’s magnetic field has a direction and an angle. The field lines point into or out of the surface at an angle called [[magnetic inclination]], which varies with latitude. The strength of the field also varies, and the pattern is different in different regions. Together, strength and inclination can act as a grid of position. The ability to detect the field is called [[magnetoreception]]. Animals that sense it may use it for both a compass and a [[magnetic map]].\n\nSea turtles are the best-studied case. Hatchlings begin their first ocean crossing with an inherited magnetic map, according to the 2022 review by Lohmann and colleagues. Regional fields act as markers that prompt them to turn at the right places. Older turtles use magnetic information to return to feeding areas and to their natal region. Salmon also imprint on the magnetic field of their home area when young and use it as adults, together with [[olfaction]] for the final approach to their home stream. That return is called [[natal homing]]. Some birds and other animals appear to use magnetic information as well. How the fields are detected is not settled; candidate mechanisms include tiny magnetic particles and light-sensitive proteins, and different animals may use different sensors.',
        },
        {
          heading: 'Sun compass and internal clock',
          body:
            'The sun moves across the sky through the day. At the equator it shifts about 15 degrees per hour, because the Earth turns 360 degrees in 24 hours. An animal that uses the sun as a compass must therefore correct for the time of day. It does so with an internal [[circadian clock]]. The combination is called a [[sun compass]].\n\nMonarch butterflies are a clear example. They use a time-compensated sun compass to set their direction during migration. The clock that provides the time correction sits in their antennae. They can also use polarized light, the pattern of vibration of light in the sky, which reveals the sun’s position even when the sun is behind a cloud. The 2016 review by Reppert and colleagues describes the neural circuits in the brain that combine these cues. A test of the system is to shift an animal’s internal clock by changing its light-dark cycle. If the sun compass is time-compensated, the shift should rotate the animal’s heading by a predictable angle.',
        },
        {
          heading: 'Worked example: how much does a clock error change the heading?',
          body:
            'The sun appears to move 360 degrees in 24 hours. Dividing 360 by 24 gives 15 degrees per hour. Suppose a monarch’s clock is shifted so that the butterfly thinks it is 4 hours later than it is. The butterfly’s expected sun position is 4 times 15, or 60 degrees, ahead of the true position. To keep the same angle relative to the sun, it turns its body by about 60 degrees from the correct heading.\n\nIf the clock is shifted by 6 hours, the predicted heading changes by 6 times 15, which is 90 degrees. If the shift is 1 hour, the error is 15 degrees. Clock-shift experiments on birds and insects have produced changes of the predicted size, which is strong support for a time-compensated sun compass. The calculation is simplified: the sun’s elevation also changes with season and latitude, and animals use more than one cue. Still, it shows why a sun compass without a clock would fail. An animal using an uncorrected sun position would drift further off course as the day went on.',
        },
        {
          heading: 'Stars, smells and landmarks',
          body:
            'Not every animal relies on the sun. Some night-migrating birds use the pattern of stars to choose a direction. In a classic kind of experiment, young birds raised in a planetarium learned a direction from the stars they saw. The result shows that star patterns can set a heading, though birds also use magnetic and other cues.\n\nSalmon use smell to recognise the water of their home stream. Ants use landmarks and path integration. Rats build a sense of place from many cues, and in mammals certain neurons in the hippocampus fire when an animal is in a particular location. These place cells are part of a system that supports a mental map of space. Across species, the same broad tasks are solved with different sensory abilities, which is why the review by Freas and Cheng compares several systems at once.',
        },
        {
          heading: 'The monarch migration',
          body:
            'The eastern North American monarch population travels up to 4,000 kilometres to overwintering sites in Mexico. No single butterfly makes the round trip. The migration is spread across several generations. The butterflies that fly south have never been to the overwintering forest. They rely on inherited direction and on cues that they can sense along the way.\n\nResearch has identified several parts of their toolkit. The time-compensated sun compass provides the main heading. A light-dependent magnetic compass helps when the sky is overcast. The clock in the antennae supplies the time correction for the sun compass. The central complex, a region in the insect brain, contains heading-direction neurons that hold a representation of the butterfly’s direction. Even so, some researchers debate whether monarchs have a full map or use a simpler inherited direction with wind and landmarks. The evidence for full map-based travel is limited, and a simpler model of vector navigation may explain most of the route.',
        },
        {
          heading: 'Why it matters',
          body:
            'Animal navigation matters for conservation. Sea turtles, migratory birds, salmon and monarchs depend on routes that cross many countries and habitats. If a sense is disrupted, a population can decline even when its breeding sites are protected. Light pollution, habitat loss and climate change can all affect the cues that animals use. Researchers also study whether human-made electromagnetic fields interfere with magnetic sensing, though the effects on wild animals are not fully known.\n\nThe topic matters for basic science because it shows how the nervous system combines signals from several senses into one decision. A bird does not have a single navigation centre. It has systems for light, magnetism, smell and memory that interact. Understanding them can also inform robotics and the design of autonomous vehicles. The simpler cases, such as an ant’s path integration, are easier to model and help researchers ask what kinds of computation are needed for a given task.',
        },
        {
          heading: 'What it is not',
          body:
            'Animal navigation is not a single sense or a built-in map of the whole planet. Most animals use several cues, and no animal has been shown to use a map in every situation. A magnetic sense is not a compass only; in sea turtles and some other animals it provides position as well. But the map is built from field patterns and learning, and it can be wrong.\n\nNor is navigation the same as migration. Migration is the long seasonal movement, while navigation is one problem the migrant must solve. Some migrating animals use simple vector navigation, following a fixed direction and correcting with cues; they do not need a full map. And a sense that works in a laboratory does not always explain behaviour in the wild, where wind, weather and experience change the task. Researchers test claims by manipulating cues, displacing animals and comparing outcomes with predictions.',
        },
        {
          heading: 'Open questions',
          body:
            'The mechanism of magnetic sensing in vertebrates is still unknown. Which cells detect the field, and do they use magnetic particles, light-sensitive proteins or something else? How are magnetic maps represented in the brain? How much of navigation is inherited and how much is learned, and how do the two interact?\n\nOther questions concern change. How do animals adjust when the timing of seasons shifts or when their route crosses new barriers? Can populations learn new routes, and how fast? The answers will need both laboratory work on sensory cells and field work on animals in their normal surroundings. Navigation remains a clear case of a behaviour that looks simple, such as a bird flying south, but depends on many systems working together.',
        },
      ],
      connections: [
        'The Biological Role of Circadian Clocks: the sun compass needs an internal clock for time correction.',
        'The Mystery of Animal Migration: navigation is one part of migration, which also depends on timing and physiology.',
        'The Evolution of Bioluminescent Communication: light is used for signals in environments where visual cues are limited.',
      ],
      uncertainty:
        'The sensors for magnetic navigation are not identified with certainty, and the balance between inherited direction and learned maps differs across species.',
      career:
        'Animal behaviour researchers, neurobiologists, ecologists, conservation biologists and oceanographers.',
      sources: [
        { label: 'Freas and Cheng, The Basis of Navigation Across Species (2022)', url: 'https://doi.org/10.1146/annurev-psych-020821-111311' },
        { label: 'Lohmann et al., Magnetic maps in animal navigation (2022)', url: 'https://doi.org/10.1007/s00359-021-01529-8' },
        { label: 'Reppert et al., Neurobiology of Monarch Butterfly Migration (2016)', url: 'https://doi.org/10.1146/annurev-ento-010814-020855' },
      ],
    },
  ],
};
