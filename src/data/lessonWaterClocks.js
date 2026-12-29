export const DEEP_ANCIENT_F = {
  id: 'extra-ancient-engineering-f',
  title: 'Ancient Engineering: Ancient Water Clocks',
  intro:
    'Before mechanical clocks, people measured [[time]] with water. Clepsydras, or [[water]] clocks, were used for thousands of years to regulate courts, temples and daily life.',
  topics: [
    {
      id: 'ancient-water-clocks',
      title: 'Ancient Water Clocks',
      kicker: 'Ancient Engineering',
      minutes: 19,
      reviewed: false,
      story:
        'In ancient Athens, a water clock measured the time allowed for speeches in court. If a speaker ran out of time, the water ran out, and he had to stop. The device was simple: a vessel with a hole in the bottom, filled with water. As the water drained, the level dropped, and a float or a marker showed how much time had passed. The Greeks called it a clepsydra, meaning water thief. Water clocks were used across the ancient world, from Egypt to China, and they were the most accurate timekeepers available for over two thousand years.',
      sections: [
        {
          heading: 'How a water clock works',
          body:
            'The simplest water clock is an [[outflow]] clepsydra. A vessel is filled with water and has a small hole near the bottom. Water flows out at a roughly constant rate, and the falling water level indicates elapsed time. A scale on the side of the vessel shows the hours. The rate depends on the size of the hole and the [[pressure]] of the water, which decreases as the level drops. This makes the clock nonlinear: the first hour drains faster than the last.\\n\\nA more accurate design is the [[inflow]] clepsydra. Water drips into a vessel at a constant rate, and the rising water level indicates elapsed time. Because the inflow rate is constant and the vessel has a uniform cross-section, the level rises linearly. This gives a more accurate measure of time. The inflow clepsydra was used in Greek and Roman courts and in Chinese astronomy.',
        },
        {
          heading: 'The problem of constant flow',
          body:
            'The main challenge in water clock design is keeping the flow rate constant. In an outflow clock, the pressure decreases as the water level drops. The flow rate follows Torricelli\'s law: the speed of the outflow is proportional to the square root of the height of the water above the hole. As the height decreases, the speed decreases, and the [[clock]] runs slow.\\n\\nGreek engineers solved this problem with a constant-head device. Water was fed into the clock vessel from a larger reservoir at a constant level. A float valve maintained the level in the clock vessel, so the [[pressure]] at the outlet hole stayed constant. This made the flow rate constant and the clock linear. The constant-head clepsydra was the most accurate water [[clock]] of the ancient world.\\n\\nChinese engineers developed a different solution. They used a chain of vessels, each feeding the next, to smooth out the flow. The first vessel had a large opening, and the last had a small one. The chain acted as a filter, and the final flow was nearly constant.',
        },
        {
          heading: 'Worked example: how long does a vessel take to drain',
          body:
            'Suppose a cylindrical [[vessel]] has a radius of ten centimetres and a hole of one centimetre radius at the bottom. The vessel is filled to a height of fifty centimetres. How long does it take to drain?\\n\\nUsing Torricelli\'s law, the time to drain is proportional to the square root of the height. The exact formula involves the ratio of the vessel\'s cross-section to the hole\'s cross-section. The vessel\'s area is pi times ten squared, or about three hundred and fourteen square centimetres. The hole\'s area is pi times one squared, or about three point one four square centimetres. The ratio is one hundred to one.\\n\\nThe drain time is roughly the ratio times the square root of twice the height divided by [[gravity]]. With height fifty centimetres and gravity nine hundred and eighty centimetres per second squared, the square root of twice height over gravity is the square root of one hundred over nine hundred and eighty, or about zero point three two seconds. Times the ratio of one hundred gives about thirty-two seconds. In practice, the time is longer because of friction and the shape of the hole. A real vessel might take a minute or two to drain.',
        },
        {
          heading: 'Water clocks in daily life',
          body:
            'Water clocks regulated many aspects of ancient life. In courts, they limited speaking time. In temples, they regulated the schedule of rituals. In astronomy, they measured the intervals between celestial events. In medicine, they timed the pulse. In the military, they coordinated watches.\\n\\nThe most famous water clock was the Tower of the Winds in Athens, built around 50 BC. It was an octagonal tower with a water clock inside and a wind vane on top. The water clock drove a mechanism that displayed the time on a dial. The tower also had sundials on each face, so the time could be read by day or night. It is the oldest known building designed as a clock.\\n\\nIn China, water clocks were used for astronomy and administration. The Han dynasty built elaborate water clocks with gears and automata. The most famous is the cosmic engine built by Su Song in 1092, which was a water-driven astronomical clock tower. It displayed the time, the positions of the Sun and Moon, and the phases of the planets. The tower was destroyed, but its design survives in a treatise.',
        },
        {
          heading: 'The transition to mechanical clocks',
          body:
            'Water clocks were eventually replaced by mechanical clocks. The key invention was the escapement, a mechanism that releases energy in small, regular steps. The escapement was developed in medieval Europe, probably in the thirteenth century. It allowed clocks to be powered by a falling weight rather than by water, and to be much more compact.\\n\\nThe transition was gradual. Water clocks and mechanical clocks coexisted for centuries. Water clocks were still used in some courts and temples into the eighteenth century. They were reliable and did not need the skilled maintenance that mechanical clocks required.\\n\\nThe legacy of water clocks is in the language. The word clock comes from the Latin clocca, meaning bell, but the concept of measuring time with a regular process comes from the water clock. The idea of a constant rate, essential to all timekeeping, was first achieved with water.',
        },
        {
          heading: 'Why water clocks matter',
          body:
            'Water clocks were the first machines that measured an abstract quantity, time, with a physical process. They required an understanding of fluid dynamics, of pressure and flow, and of the relationship between volume and time. They were also the first machines that could be set and left to run, without human intervention.\\n\\nThe water clock is a reminder that the measurement of time is a technology, not a natural fact. Before clocks, time was measured by the Sun and the seasons. The water clock made time portable and personal. You could carry a small clepsydra and know how long a speech had lasted. This changed the way people thought about time and about the division of the day.\\n\\nToday, water clocks are studied by historians of technology and by engineers interested in fluid mechanics. Some have been rebuilt and are on display in museums. They show the ingenuity of ancient engineers, who built accurate timekeepers with nothing but water and a hole. The water clock is a reminder that measuring time is a technology, not a natural fact. Its principles of constant flow and feedback control appear in modern process engineering.',
        },
      ],
      connections: [
        'Physics: water clocks apply Torricelli\'s law and the principles of fluid pressure.',
        'Engineering: the constant-head device is an early example of automatic control.',
        'History: water clocks regulated courts, temples and daily life for millennia.',
      ],
      uncertainty:
        'The exact designs of many water clocks are unknown, and their accuracy varied widely.',
      career:
        'Historians of technology and fluid engineers study water clocks, and the field connects ancient history with modern control theory.',
      sources: [
        { label: 'Wikipedia, "Water clock"', url: 'https://en.wikipedia.org/wiki/Water_clock' },
        { label: 'Wikipedia, "Clepsydra"', url: 'https://en.wikipedia.org/wiki/Clepsydra' },
        { label: 'Wikipedia, "Tower of the Winds"', url: 'https://en.wikipedia.org/wiki/Tower_of_the_Winds' },
      ],
    },
  ],
};
