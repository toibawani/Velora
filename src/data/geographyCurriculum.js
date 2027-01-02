import { GEOGRAPHY_EXTRA } from './secondBatchLessons';
// Human-written curriculum for VELORA. Geography had 55 Atlas topics and no
// curriculum at all. These lessons sit at the Atlas topic names, so a tap on
// Rivers or Monsoons opens the read instead of a page about an empty field.
export const GEOGRAPHY_CURRICULUM = {
  name: 'Geography',
  description: 'The water, wind, ice and cities that decide where things can happen.',
  modules: [
    {
      id: 'physical-systems',
      title: 'Physical systems',
      intro: 'Two flows that shape more of the inhabited world than anything else: a river and a season.',
      topics: [
        { id: "rivers", title: "Rivers", kicker: "Water finding the lowest way down, and rearranging the land to do it", minutes: 16,
        story: "A river is not a line on a map. It is a system with a budget: water in from rain and springs, sediment in from the slopes, and both of them moving towards the sea or towards a basin with no outlet at all. Everything else about a river, its bends, its floods, its delta, follows from that budget and from the ground it crosses. Change the amount of water or the steepness of the slope and the channel answers within a season.",
        sections: [
          { heading: "The budget, and how it is measured", body: "{{Discharge}} is the volume of water passing a point each second, and it is width times mean depth times mean speed. A channel 200 metres wide, five metres deep, flowing at 1.5 metres per second carries 1,500 cubic metres every second. The Amazon carries about 209,000, roughly a fifth of all the river water that reaches the oceans. Discharge rises and falls with the season, which is why a river that looks tame in February can take a bridge out in August, and why engineers design for a stated return period rather than for the average." },
          { heading: "Three jobs: erosion, transport, deposition", body: "A river erodes by [[hydraulic|hydraulic]] action, the force of water prising rock apart; by abrasion, grinding its own sediment against the bed; by attrition, wearing the sediment itself down; and by solution, dissolving what will dissolve. It carries the load by traction, rolling stones along the bed; by saltation, bouncing grains; in suspension, as the mud that makes a river brown; and in solution. Where it loses speed it drops what it can no longer carry, which is why a floodplain is made of the river’s own former cargo, sorted by size as the water slowed." },
          { heading: "Why rivers bend", body: "A straight channel is unstable. Any small deflection sends the fastest water to the outside of the curve, which erodes that bank and deepens the channel there, so the deflection grows. On the inside, the water slows and drops sand and gravel, making a bar. The result is a {{meander}}, and the fastest water follows the {{thalweg}}, which swings from side to side as the loop tightens. Eventually the neck of a loop is cut through during a flood, the river takes the shortcut, and the abandoned loop is left as an {{oxbow lake}}. Whole floodplains are records of this happening again and again." },
          { heading: "The one idea", body: "A river is a budget of water and sediment working on a slope, and its shape is what that budget produces at that gradient." },
          { heading: "Worked example", body: "Take a channel 200 metres wide and five metres deep with a mean speed of 1.5 metres per second: the discharge is 1,500 cubic metres per second. Now add the flood that doubles the depth to ten metres and raises speed to two metres per second. The new discharge is 4,000 cubic metres per second, nearly three times as much, because two dimensions grew at once. That is why flood estimates fail when they are read off depth alone, and why a river can look only slightly higher and be carrying vastly more water." },
          { heading: "Common mistake", body: "People say water flows to the sea by the shortest path. It flows down the steepest available gradient, which is not the same thing and sometimes points inland: the Okavango ends in the sand of the Kalahari without reaching any ocean, and several rivers run into rift valley lakes that have no outlet. The second mistake is that rivers erode the inside of a bend. They erode the outside, where the water is fastest, and build the inside, where it is slow, which is why the house on the outer bank falls in and the one opposite gains a garden." },
          { heading: "Remember it", body: "Water in, sediment in, slope decides. Three checks: (1) Compute the discharge of a 50 m wide, 2 m deep channel at 1 m/s. (2) Explain why the outside of a bend erodes. (3) Say what a braided channel tells you about the sediment supply." },
          { heading: "Go deeper", body: "Read the Wikipedia article on meanders alongside photographs of the Mamoré in Bolivia, where the loops are visible from space. Then read about the Mississippi delta, which is sinking because the sediment that built it is now trapped behind dams upstream, and compare it with the Ganges-Brahmaputra, which still delivers enough to build islands in the Bay of Bengal. Those two cases contain most of the river management argument." },
          { heading: "Difficult words", body: "{{discharge}}: volume per second. {{meander}}: a loop the river made itself. {{oxbow lake}}: the loop left behind. {{braided channel}}: several shifting channels split by the river’s own sediment. {{thalweg}}: the deepest, fastest line." },
          { heading: "How much rock a river moves", body: "Rivers move rock slowly, but they do most of the work. Britannica states that rivers are 100 times more effective than coastal erosion at carrying rock debris to the sea. Their sediment delivery lowers the land by an average of 30 centimetres every 9,000 years. At that rate all the relief on the continents could be worn down in about 25 million years.\n\nSolid particles travel in two ways: as bed load along the bottom and as suspended load carried in the water. Globally, suspended load is perhaps two and a half times the dissolved load. Well over half of the suspended load ends up at river mouths as delta and estuary sediment.\n\nA few rivers carry a huge share. About one quarter of all suspended load comes down the Ganges-Brahmaputra and the Huang He (Yellow River), which together deliver some 4.5 billion tons a year. The Yangtze, Indus, Amazon and Mississippi deliver between roughly 350 million and 500 million tons each. For the Huang He, that equals about 3,090 tons lost per square kilometre each year. A river's dissolved load is not lost on the way: it adds to the salt of the sea." },
          { heading: "Cut banks, point bars and oxbow lakes", body: "A river bends because slow erosion and fast deposition work side by side. On the outside of a bend, water moves faster and cuts into the bank. The steep outer edge is a cut bank. On the inside, water is slower and drops sand and gravel to build a point bar.\n\nA spiral motion called helicoidal flow drives this. Water sweeps along the bed from the outer bank to the inner bank, then returns near the surface toward the outside. That carries dense eroded grains to the inside and leaves the outside bare. The result feeds itself: a deeper bend speeds up the outer bank, which deepens the bend.\n\nThe sediment cut from one bend tends to land on the point bar of the next bend downstream. Over time the loops grow until the river cuts through the narrow neck and abandons the old bend. The crescent-shaped lake left behind is an oxbow lake. Floods slowly fill it with fine, organic-rich mud. In 1926 Albert Einstein suggested that the Earth's rotation could give one bank a slight edge in speed and start the process." },
        ],
        connections: ["Floods are a hazard where the river budget and the human budget meet.", "Sediment supply connects rivers to coasts, deltas and fisheries.", "Water supply is the physical half of the political argument about rivers."],
        uncertainty: "How much of a channel’s shape is set by the water and how much by the sediment is still modelled rather than settled, and the models disagree on rivers with very fine sediment. Whether a river tends towards a single stable meander pattern or is permanently adjusting is argued in the same literature.",
        career: "Flood defence, dam design, water allocation, delta management and river restoration all start by measuring discharge and sediment, then arguing about what the numbers permit.",
        sources: [
          { label: "Encyclopaedia Britannica, “River” (erosion, transport and channel form)", url: "https://www.britannica.com/science/river" },
          { label: "Wikipedia, “River” (the drainage basin and its processes)", url: "https://en.wikipedia.org/wiki/River" },
          { label: "Wikipedia, “Meander” (why a straight channel is unstable)", url: "https://en.wikipedia.org/wiki/Meander" },
        ] },
        { id: "monsoons", title: "Monsoons", kicker: "A season that arrives as a wind reversal", minutes: 16,
        story: "The word comes from the Arabic mawsim, a season, and it was the name sailors gave the winds that reliably reversed at a certain time of year and made the Indian Ocean crossing possible in one direction and then the other. A monsoon is not a rainy season. It is a reversal of the prevailing wind, and the rain is the consequence of what that wind carries and where it is forced to rise.",
        sections: [
          { heading: "Why the wind turns around", body: "Land heats faster than water. Through late spring the Asian landmass becomes far hotter than the Indian Ocean, hot air rises over the land, and pressure falls. Moist air then flows in from the sea to replace it, which is the summer monsoon. In winter the land cools faster than the water, the pressure pattern flips, and dry air flows out from the interior. That much was understood in the seventeenth century. What makes the Asian monsoon so violent is geography: the Tibetan Plateau is a high, hot mass in the middle of the picture, and the Himalayas force the incoming air to climb." },
          { heading: "What the rain needs to happen", body: "Moist air has to rise and cool before it can rain. Air cools at roughly 6.5 degrees Celsius for every kilometre it climbs while it is still dry, and more slowly once water starts condensing, which is why a modest rise is enough. The Western Ghats and the Himalayas supply that rise, so the windward slopes are drenched by {{orographic rainfall}} and the far side is left in a {{rain shadow}}. That is the entire reason Pune is dry while Mumbai floods, and why Tamil Nadu, on the leeward side in summer, waits for the north-east monsoon from October." },
          { heading: "Onset, and the numbers that matter", body: "The summer monsoon normally reaches Kerala around 1 June and withdraws from north-west India through September, and roughly three quarters of India’s annual rainfall arrives in those four months. Mawsynram in Meghalaya, on the southern slope of the Khasi hills, gets about 11,900 millimetres a year, which is nearly twelve metres. When the {{monsoon}} fails, the failure is not a [[shortage|shortage]] of clouds in general: it is the timing of the onset, the length of the break periods, and whether the rain falls where the crops are." },
          { heading: "The one idea", body: "A monsoon is a seasonal reversal of wind caused by land and sea heating differently, and the rain follows from where that wind is forced to rise." },
          { heading: "Worked example", body: "Follow a parcel of air from the Arabian Sea towards the Western Ghats. It is at about 27 degrees Celsius and near saturation. The Ghats force it up one kilometre, and at the dry rate of 6.5 degrees per kilometre it would reach 20.5 degrees, but water condenses on the way and releases heat, so the real drop is nearer 5 or 6 degrees. It is now colder than the air can hold water at, so it rains on the windward slope. On the far side it descends, warms by compression, and its relative humidity falls, which is why the Deccan gets a fraction of the coast’s rainfall from the same wind." },
          { heading: "Common mistake", body: "People use monsoon as a synonym for rainy season anywhere, then are surprised that the Sahel or northern Australia has one. The [[mechanism|mechanism]] is the same wherever there is a big enough contrast between land and sea. The second mistake is to treat the monsoon as a single event that either happens or does not. It is a season with an onset, active and break spells, and a withdrawal, and a good year can be undone by a two-week break at the wrong moment." },
          { heading: "Remember it", body: "Wind reversal first, rain second. Three checks: (1) Why does the wind turn around between summer and winter? (2) Explain orographic rainfall with the Western Ghats. (3) Name two things that decide whether a monsoon year is good, other than total rainfall." },
          { heading: "Go deeper", body: "Read about the 1877 famine, which followed a monsoon failure in a year when the world was also in a strong El Niño, and then read about how the Walker circulation links the two. For the mechanics, look up the Somali jet, the low-level wind that crosses the equator and carries moisture to India, and the Mascarene High that drives it. Then follow the India Meteorological Department’s own [[language|language]] for onset and break spells, which is more precise than the newspapers." },
          { heading: "Difficult words", body: "{{monsoon}}: the seasonal wind reversal, not the rain itself. {{itcz}}: the rain band that moves with the sun. {{orographic rainfall}}: rain forced out of air climbing a slope. {{rain shadow}}: the dry side of a ridge." },
          { heading: "A wind that turns twice a year", body: "A true monsoon reverses with the seasons. It blows for about six months from the northeast and about six months from the southwest. The strongest systems sit over South Asia, Africa, Australia and the Pacific coast of Central America. Other places, such as the Gulf Coast of the United States and central Europe, show some monsoonal habits, but Britannica says true monsoons do not occur there.\n\nThe engine is the difference between land and sea. Land heats and cools faster than water, so in summer a hot low-pressure area forms over land and draws moist air in from the sea. In winter the land cools, pressure rises over it, and dry air flows out toward the ocean. The summer monsoon therefore arrives with rising, converging air and rain. The winter monsoon brings sinking, spreading air and drought.\n\nFor India the heat source sits over the Plateau of Tibet and the eastern foothills of the Himalayas. The winter heat sink is the Siberian High. The southwest monsoon runs from about mid-June to early October and brings roughly three quarters of India's yearly rain. In 2022 unusually heavy monsoon rain and melting glaciers caused severe floods in Pakistan. El Nino can make the monsoon erratic and cut summer rainfall." },
          { heading: "The wettest place on record", body: "Mawsynram is a town in the East Khasi Hills of Meghalaya, north-eastern India, about 69 kilometres from Shillong and 15 kilometres west of Cherrapunji. It lies at about 1,400 metres. It is often called the wettest place on Earth. Its average yearly rainfall is given as 11,872 millimetres, with data from 1950 to 2000 showing 12,393 millimetres. In 1985, according to Guinness World Records, it received 26,000 millimetres in a year. On 17 June 2022 it recorded 1,003.2 millimetres in 24 hours.\n\nWhy there? Moist winds from the Bay of Bengal are squeezed into a narrow zone over the Khasi Hills. The hills run east to west, across the path of the wind, so the air is forced up, cools and drops its water as rain. During the monsoon that lift is almost continuous.\n\nThe rains arrive at different times across the region. In India, 1 June is taken as the onset date because the monsoon reaches Kerala then. The northeast monsoon from October to December supplies 50 to 60 percent of Tamil Nadu's rain. In East Asia the summer rain belt is called Meiyu in China, Jangma in Korea and Bai-u in Japan." },
        ],
        connections: ["Agriculture and water policy in South Asia are one long argument with this season.", "El Niño and the Indian Ocean dipole are the same coupled ocean-atmosphere system seen from elsewhere.", "Climate change is shifting the timing of onset, which is a bigger problem than a change in the total."],
        uncertainty: "How climate change will alter monsoon rainfall is one of the least settled questions in regional climate science: models agree that total seasonal rain may barely change and disagree about how much of it will arrive in violent bursts. Why the onset date has drifted is also not explained fully.",
        career: "Forecasting, agricultural planning, reservoir operation, disaster preparedness and insurance all price risk off the monsoon calendar.",
        sources: [
          { label: "Encyclopaedia Britannica, “Monsoon” (the seasonal wind reversal)", url: "https://www.britannica.com/science/monsoon" },
          { label: "Wikipedia, “Monsoon” (the Asian system and its mechanics)", url: "https://en.wikipedia.org/wiki/Monsoon" },
          { label: "Wikipedia, “Mawsynram” (the rainfall record and the Khasi hills)", url: "https://en.wikipedia.org/wiki/Mawsynram" },
        ] },
      ],
    },
    {
      id: 'water-and-height',
      title: 'Water and height',
      intro: 'High flat ground, and the sea moving twice a day across every coast in the world.',
      topics: [
        {
          id: 'plateaus',
          title: 'Plateaus',
          kicker: 'High ground that is flat because something lifted it',
          minutes: 15,
          story: 'A plateau is what happens when a large piece of the Earth’s surface is raised without being crumpled. The result is ground that stands thousands of metres above the sea and still looks like a table for hundreds of kilometres. Tibet is the extreme case: about two and a half million square kilometres at an average height near 4,500 metres, which is a country-sized piece of the planet pushed upward.',
          sections: [
            {
              heading: 'Two ways to build one',
              body: 'Most plateaus come from uplift. Where two plates collide, the crust thickens, and thick crust floats higher on the mantle because of {{isostasy}}: the crust beneath Tibet is roughly twice its normal thickness, so it stands roughly twice as high as ordinary crust would. The other route is volcanic: {{flood basalt}} pours out of long fissures and builds a broad, layered {{plateau}} of its own. The Deccan Traps in western India are the standard example, roughly half a million square kilometres of lava up to about two kilometres thick, erupted around the same time as the end of the dinosaurs.',
            },
            {
              heading: 'Flat on top, steep at the edge',
              body: 'A plateau has a sharp edge because the uplift is bounded by faults or by the line where the crust steps down. That edge is where the drama is. Rivers cutting into soft horizontal layers produce the stepped country of mesas and buttes, which is what the Colorado Plateau looks like: the Grand Canyon is the Colorado River sawing through a stack of flat-lying rocks that were lifted as one block. Nothing in the canyon’s layers is tilted, which is how a reader can tell uplift from folding with no more than a photograph.',
            },
            {
              heading: 'Why a plateau changes the weather',
              body: 'A plateau the size of Tibet heats and cools like a continent sitting in the middle of the atmosphere, and it forces the monsoon winds to rise over its southern rim. That combination is why the plateau is treated as a driver of the Asian monsoon rather than a bystander. The height also decides what can live there: the {{lapse rate}} drops the temperature about 6.5 degrees per kilometre, so Lhasa sits at the same latitude as Cairo and has the climate of a cold mountain town. Thin air, intense sun and frost at night are the ordinary conditions of a high plateau.',
            },
            {
              heading: 'The one idea',
              body: 'A plateau is broad high ground raised as a block or built by lava, and its height comes from thick crust floating in balance.',
            },
            {
              heading: 'Worked example',
              body: 'Estimate the Deccan Traps by multiplying area by thickness: 500,000 square kilometres at an average of two kilometres gives about one million cubic kilometres of lava. That is a number worth carrying around, because it is large enough to explain why the eruption is discussed as a possible contributor to a mass extinction, and it shows how a plateau is a volume of rock rather than a shape on a map. Now do the same for Tibet’s uplift: it is not a volume added, it is a volume thickened, which is why the plateau has a root and rises when erosion removes weight.',
            },
            {
              heading: 'Common mistake',
              body: 'People picture a plateau as a flat mountain and expect it to be small. The Tibetan Plateau is about four times the area of France, and the Colorado Plateau covers parts of four American states, so the scale is regional and the map is the wrong size to see it. The second mistake is to think a plateau is always high in absolute terms. The definition is relative: ground can be a plateau at 300 metres if it stands above its surroundings, and some plateaus are barely above sea level.',
            },
            {
              heading: 'Remember it',
              body: 'Uplift or lava, flat top, steep edge. Three checks: (1) Why does thick crust stand high? (2) What makes a canyon’s flat layers evidence of uplift? (3) Why does a plateau the size of Tibet affect the monsoon?',
            },
            {
              heading: 'Go deeper',
              body: 'Read about the Colorado Plateau and the argument over when it was lifted, which is a live dispute because the river’s history and the rock’s history disagree. Then read about the Deccan Traps and the end-Cretaceous extinction, where the honest position is that a large impact and a large eruption happened close together in time and the argument is about which did how much. For the human side, read how the Tibetan Plateau’s altitude shapes farming, grazing and settlement.',
            },
            {
              heading: 'Difficult words',
              body: '{{plateau}}: broad elevated flat ground. {{flood basalt}}: lava spread in sheets from fissures. {{isostasy}}: the float that holds a thickened crust high. {{lapse rate}}: the cooling of rising air.',
            },
          ],
          connections: [
            'Mountains and plateaus are the same collision seen at different scales.',
            'The Tibetan Plateau is the reason the monsoon has the strength it has.',
            'A canyon cuts a plateau, so rivers and plateaus are read together.',
          ],
          uncertainty: 'When the Colorado Plateau was uplifted is still disputed, with estimates spread across tens of millions of years, because the evidence from the rocks and the evidence from the river do not agree. How much of Tibet’s height comes from crustal thickening and how much from the mantle pushing from below is also modelled rather than settled.',
          career: 'Mineral and hydrocarbon exploration, hydropower, high-altitude engineering, tourism and hazard planning all read plateau geology directly.',
          sources: [
            { label: 'Encyclopaedia Britannica, “Plateau” (formation and landforms)', url: 'https://www.britannica.com/science/plateau-landform' },
            { label: 'Wikipedia, “Plateau” (uplift, volcanism and dissection)', url: 'https://en.wikipedia.org/wiki/Plateau' },
            { label: 'Wikipedia, “Deccan Traps” (the flood basalt province and its age)', url: 'https://en.wikipedia.org/wiki/Deccan_Traps' },
          ],
        },
        {
          id: 'tides',
          title: 'Tides',
          kicker: 'Two bulges of water that the planet turns through',
          minutes: 15,
          story: 'The Moon does not pull the sea up like a bucket on a rope. It pulls the near side of the Earth slightly more than the middle and the far side slightly less, and that difference stretches the ocean into two bulges, one facing the Moon and one facing away. The Earth turns through those bulges every day, which is why the sea comes in twice, about twelve and a half hours apart, at almost every coast.',
          sections: [
            {
              heading: 'Why there are two tides, not one',
              body: 'Gravity weakens with distance, so the Moon pulls hardest on the water nearest it and least on the water farthest away. The whole Earth is also being pulled, so what matters is the difference. The near side is pulled away from the Earth’s centre and the far side is left behind, and the result is a pair of bulges on opposite sides. A place on the coast passes under both bulges in one rotation, giving two high tides in roughly 24 hours 50 minutes, which is the lunar day. That is why high tide arrives about 50 minutes later each day.',
            },
            {
              heading: 'Springs and neaps, and what the coast does to them',
              body: 'The Sun pulls too, with about half the Moon’s effect. At new and full moon the two line up and their pulls add, giving a {{spring tide}}, named from the old word for rising rather than from the season. At the quarter moons they pull at right angles and partly cancel, giving a {{neap tide}} with roughly half the range. The {{tidal range}} then depends on the shape of the coast: the Bay of Fundy reaches about sixteen metres because the bay’s length resonates with the tide, while the Mediterranean is nearly tideless because it is almost closed. Every coast has its own answer, which is why tide tables are local documents.',
            },
            {
              heading: 'What the tide does to the Earth',
              body: 'Tidal friction slows the planet and pushes the Moon away. The day is lengthening by roughly two milliseconds per century, which is why leap seconds exist, and the Moon is receding at about 3.8 centimetres a year, measured by firing lasers at reflectors left by the Apollo missions. The same friction locked the Moon’s rotation so that it keeps one face towards us. Closer to home, tides mix estuaries, expose mudflats twice a day for wading birds, and in a few places arrive as a {{tidal bore}} travelling up a river, as on the Qiantang in China.',
            },
            {
              heading: 'The one idea',
              body: 'Tides are the stretch of the ocean by the Moon’s gravity, and the coast decides how big that stretch looks.',
            },
            {
              heading: 'Worked example',
              body: 'Work out when the second high tide comes. A lunar day is 24 hours 50 minutes, and two high tides fit in it, so they are 12 hours 25 minutes apart. If high tide is at 06:00 today, tomorrow’s first high tide is at about 06:50, and the pattern drifts by nearly an hour a day for the whole month. That single number explains why a tide table is not a fixed schedule, and why a harbour with a shallow entrance has a different usable window every day.',
            },
            {
              heading: 'Common mistake',
              body: 'People say the Moon pulls the sea towards it, which explains one bulge and leaves the other one unexplained. The far-side bulge is the part that needs the differential argument, and it is the part most explanations skip. The second mistake is to assume the tide is the same everywhere on a coast: the range can change by metres across a bay, and an amphidromic point, where there is almost no tide at all, can sit in the middle of a sea.',
            },
            {
              heading: 'Remember it',
              body: 'Two bulges, 12 hours 25 minutes, coast decides the size. Three checks: (1) Why is there a high tide on the side facing away from the Moon? (2) What is the range difference between spring and neap? (3) Why does high tide arrive later each day?',
            },
            {
              heading: 'Go deeper',
              body: 'Read a tide table for a coast you know and find the spring and neap dates without being told, which is the fastest way to see the lunar month in the data. Then read about the Bay of Fundy and resonance, and about the amphidromic points of the North Sea. For the long view, read about the laser ranging to the Moon’s reflectors, which measures the recession directly rather than inferring it.',
            },
            {
              heading: 'Difficult words',
              body: '{{tidal range}}: the height between high and low. {{spring tide}}: the big tide when Sun and Moon line up. {{neap tide}}: the small tide at the quarters. {{tidal bore}}: a wave running up a river on the incoming tide.',
            },
          ],
          connections: [
            'The Moon and its orbit belong to astronomy, and tidal locking is the same physics as the tides here.',
            'Estuaries and mudflats are ecosystems timed by the tide, which is biogeography.',
            'Tidal power is an energy resource with a schedule nobody can change.',
          ],
          uncertainty: 'How much of the tide at a given coast comes from resonance, from the shape of the sea floor and from the deep ocean is computed with models rather than measured directly, and the models are sensitive to details nobody can map everywhere. Predicting a storm surge on top of a tide is harder still, which is why coastal flood warnings are probabilistic.',
          career: 'Port operations, coastal engineering, flood forecasting, tidal energy and marine ecology all work to a tide table, and all of them have to know how uncertain it is.',
          sources: [
            { label: 'Encyclopaedia Britannica, “Tide” (the two bulges and the lunar month)', url: 'https://www.britannica.com/science/tide' },
            { label: 'Wikipedia, “Tide” (spring and neap tides, range and resonance)', url: 'https://en.wikipedia.org/wiki/Tide' },
            { label: 'Wikipedia, “Tidal acceleration” (the lengthening day and the receding Moon)', url: 'https://en.wikipedia.org/wiki/Tidal_acceleration' },
          ],
        },
      ],
    },
    {
      id: 'ice-and-cities',
      title: 'Ice and cities',
      intro: 'Two systems that store the past and spend it: a glacier, and a city that keeps the shape of decisions nobody remembers making.',
      topics: [
        { id: "glaciers", title: "Glaciers", kicker: "Rivers of ice that store three-quarters of the world’s fresh water", minutes: 18,
        story: "A glacier looks still. It is not. It is a mass of ice so heavy that it bends under its own weight and creeps downhill like a river with no water in it. In places Greenland’s ice is nearly two miles thick, and its weight has pressed the land beneath it well below sea level. Parts of the West Antarctic Ice Sheet rest on bedrock up to 1.5 miles below the sea. The numbers get stranger. Glacier ice stores about three-quarters of all the [[fresh water|freshwater]] on Earth, or roughly 69 percent according to the USGS. If all land ice melted, scientists estimate the seas would rise about 70 metres, or 230 feet. Britannica’s article puts the same figure as up to 70 metres. A glacier is not just scenery. It is a slow-moving reservoir and a force that can reshape a continent.",
        sections: [
          { heading: "What counts as a glacier", body: "Britannica defines a [[glacier]] as any large mass of perennial ice that originates on land by the recrystallisation of snow or other solid precipitation and shows evidence of past or present flow. The definition has fuzzy edges. A snow patch that survives one season is not very different from a small glacier, except in size. One international group has recommended that persisting snow and ice masses larger than 0.1 square kilometres, about 0.04 square miles, be counted as glaciers.\n\nGlaciers are usually grouped into three families. [[Ice sheets|ice sheet]] spread continuously outward in all directions and are continent-sized, as in Antarctica and Greenland; smaller versions are [[ice caps|ice cap]]. Mountain glaciers are confined by a valley or path that directs their flow. At the foot of mountains, some spread onto level ground as [[piedmont glaciers|piedmont glacier]]; where glacial ice reaches the ocean, it can form floating [[ice shelves|ice shelf]]. A large complex of mountain glaciers is called an [[ice field]]. Almost all of the world’s glacier ice — about 99 percent — sits in the Antarctic and Greenland ice sheets." },
          { heading: "From snowflake to blue ice", body: "Glaciers begin with snowfall. When winter snow accumulates faster than summer melting can remove it, the snow piles up. The weight of later snow buries and compresses earlier layers. Air pockets are squeezed out, and the grains recrystallise into denser ice. Given enough time, the mass becomes thick enough to move downhill under gravity.\n\nThe colour of the ice tells a story. USGS notes that dense glacier ice often appears blue. White ice still contains many tiny air bubbles. Old glacier ice can last a very long time: in some Canadian Arctic ice caps, ice at the base is over 100,000 years old. North America’s longest glacier is Alaska’s Bering Glacier, about 127 miles or 204 kilometres long, and Antarctic ice shelves can calve icebergs over 50 miles or 80 kilometres long. Glaciers are found at almost all latitudes, even near the Equator in Ecuador, Kenya, Uganda and New Guinea, though only at high altitude." },
          { heading: "The budget: accumulation versus ablation", body: "A glacier grows or shrinks according to its [[mass balance]]. [[Accumulation]] is the income: mainly snowfall, though other solid precipitation can add mass. [[Ablation]] is the outgo: melting, runoff and the breaking off of icebergs where ice reaches the sea. If accumulation exceeds ablation, the glacier grows. If ablation exceeds accumulation, it shrinks. If the two balance, the glacier stays roughly the same size.\n\nThat budget depends on local climate. Warmer air, stronger sunshine, less snowfall or more rain instead of snow can all tip the balance. USGS notes that during the current warmer climate, glaciers can retreat at a rate easily measured on a yearly scale. A glacier is therefore a slow climate record and a fast warning system: it responds to changes in temperature and precipitation, but with a lag that can last years or centuries." },
          { heading: "Why glaciers reshape landscapes", body: "Glaciers erode the land as they move. They pick up rock and sediment, drag it along the valley floor and deposit it elsewhere. The USGS calls a glacier a frozen river: like a river, it flows downhill, erodes the landscape and moves material through the water cycle. The results range from scratched bedrock and steep valleys to ridges and mounds of debris left behind when ice melts. The USGS notes that many lakes, including the Great Lakes, and many valleys were carved out by ancient glaciers, and that moving ice can push or drag sediment like a gigantic bulldozer.\n\nGlaciers also carry and release water. Unlike a river, a glacier stores its water for seasons, decades or millennia, then releases it slowly through melt. That makes glaciers important to downstream rivers, farms and cities. In dry mountain regions, meltwater from snow and ice can be a major part of summer water supply. The same storage makes them vulnerable: once a glacier is gone, the reservoir does not refill on a human timescale." },
          { heading: "A feedback machine", body: "Glaciers do not merely respond to climate; they can influence it. Britannica points to the high [[albedo]] of dry snow. Snow reflects far more sunlight than most other surfaces, so when an ice sheet expands, it can send more solar radiation back to space and help cool the planet. A thicker and wider ice sheet also reaches higher into the atmosphere, where lower temperatures can produce more [[orographic precipitation]] as snow. That also encourages growth. These are feedback mechanisms: changes that reinforce themselves.\n\nOther processes work in the opposite direction. Portions of an ice sheet called [[ice streams|ice stream]] can move rapidly outward, perhaps because of a thick layer of wet, deformable material beneath the ice. If an ice stream speeds up and thins, or if an ice shelf collapses and removes the buttress that slowed the inland ice, more ice can reach the ocean. Scientists agree that the world’s ice cover and climate are in a delicate balance." },
          { heading: "Earth’s water, measured in a thousand litres", body: "The USGS gives a simple set of shares. Of all the water on Earth, about 97.2 percent is in the oceans and inland seas. About 2.1 percent is frozen in glaciers. About 0.6 percent is in groundwater and soil moisture. The rest — less than 1 percent each — is in the atmosphere, lakes, rivers and living things.\n\nImagine all Earth’s water as 1,000 litres. Then about 972 litres would be ocean water. About 21 litres would be glacier ice. About 6 litres would be groundwater and soil moisture combined. The remaining 1 litre would cover the atmosphere, lakes, rivers and living things. The point is that glaciers are the second-largest store of water on the planet and the largest store of fresh water. They hold roughly three-quarters of the freshwater, while liquid fresh water in lakes and rivers is a tiny share. The loss of glacier ice therefore matters far beyond the view from a mountain trail." },
          { heading: "Ice ages and the limits of the record", body: "Glaciers have expanded and shrunk many times. USGS notes that during the last [[ice age]], about 20,000 years ago, ice extended deep into Europe and over Canada and into the northern United States, covered almost one-third of the land, and lowered sea level by about 400 feet (122 metres). Britannica records that the causes of the ice-age fluctuations are still not completely understood. Changes in the heat Earth receives from the Sun, caused by shifts in Earth’s orbit, match the timing of major advances and retreats on long timescales. But the ice sheets themselves contain instability mechanisms that may have amplified the changes.\n\nEven the total volume of glacier ice is uncertain. USGS says there is still some uncertainty about the full volume of glaciers and ice caps, while giving the same approximate 70 metres of sea-level rise if all melted. Local effects can differ: glaciers periodically advance or retreat as snow accumulation and melt vary. What is clear is that a glacier is a slow, heavy, responsive system, and its budget is being changed by a warming climate." },
        ],
        connections: ["Climate: glaciers are sensitive records of temperature and snowfall, and their high albedo can slow or speed warming.", "Water supply: meltwater from mountain glaciers feeds rivers and farms far downstream.", "Landforms: glacial erosion and deposition shape valleys, coastlines and plains.", "Sea level: melting land ice adds water to the ocean, while melting floating sea ice does not raise sea level in the same way."],
        uncertainty: "The basic physics of glacier formation, flow and mass balance is well established. The exact total volume of glacier ice, the causes of some ice-age cycles and the future behaviour of fast-moving ice streams remain uncertain.",
        career: "Glaciologists, hydrologists, climate scientists, geographers and water-resource planners study glaciers. Fieldwork, satellite imagery, ice cores and computer models all contribute.",
        sources: [
          { label: "Encyclopaedia Britannica, \"Glacier\"", url: "https://www.britannica.com/science/glacier" },
          { label: "U.S. Geological Survey, \"Glaciers and Icecaps\"", url: "https://www.usgs.gov/water-science-school/science/glaciers-and-icecaps" },
          { label: "National Snow and Ice Data Center: Glaciers", url: "https://nsidc.org/learn/parts-cryosphere/glaciers" },
          { label: "U.S. Geological Survey: How would sea level change if all glaciers melted?", url: "https://www.usgs.gov/faqs/how-would-sea-level-change-if-all-glaciers-melted" },
        ] },
        {
          id: 'urban-geography',
          title: 'Urban Geography',
          kicker: 'Why the rich live upwind and the shops sit on the corner',
          minutes: 16,
          story: 'A city is a machine for putting things close together, and the price of closeness is rent. That single pressure, competition for accessible land, explains more of a city’s shape than any plan does: who lives near the centre, where the factories went, why the poor are often on the floodplain and the wealthy on the hill, and why a neighbourhood can change character in a decade without a single new building.',
          sections: [
            {
              heading: 'Rent, and the curve that sorts the city',
              body: 'Every use of land will pay a maximum for a site, and that maximum falls with distance from the centre at different rates. Shops, which depend on footfall, bid high near the middle and drop steeply. Housing bids less and falls more slowly, because a household will trade a longer trip for a garden. The {{bid-rent}} curves cross, and where they cross is where the shops stop and the houses begin. Change transport, and the slope of the curves changes: a new motorway flattens the housing curve and pushes the city outwards, which is sprawl described as a line on a graph.',
            },
            {
              heading: 'Four models, one argument',
              body: 'The Chicago school produced three classic descriptions and each one was a correction of the last. Burgess drew concentric rings in 1925, with a business core, a zone of transition and rings of housing by income. Hoyt proposed sectors in 1939, because cities grow along transport lines like wedges of cake. Harris and Ullman proposed multiple nuclei in 1945, because a modern city has several centres, an airport, a university, an industrial estate, and land use organises around each. Christaller, working in southern Germany in 1933, asked a different question entirely: why towns of different sizes are spaced the way they are, and answered with {{central place}} hexagons.',
            },
            {
              heading: 'The city as a heat and water machine',
              body: 'Replace soil and trees with tarmac and roofs and two things change immediately. Water runs off instead of soaking in, so the same rainfall produces a higher, faster flood peak downstream. And the surface stores heat, so the city stays several degrees warmer than the fields around it, which is the {{urban heat island}}. Both effects are strongest at night and in calm weather, and both are worse in the poor parts of a city where there is least shade and most hard surface, which is why heat deaths follow income.',
            },
            {
              heading: 'The one idea',
              body: 'A city’s shape is competition for accessible land, and every change in transport redraws that competition.',
            },
            {
              heading: 'Worked example',
              body: 'Use the rank-size rule as a check on a country’s urban system. If the largest city has 20 million people, the rule predicts a second city of 10 million, a third of about 6.7 million and a fourth of 5 million. When a country’s second city is a tenth the size of its first, the rule fails and the pattern has a name instead: a {{primate city}}. Bangkok and Lima are examples, and the reason is usually that one port or one capital captured the functions that would otherwise have spread.',
            },
            {
              heading: 'Common mistake',
              body: 'People describe urbanisation as a rich-world story and picture suburbs. Most future urban growth is in Asia and Africa, and a large share of it is in {{informal settlement}}s built outside planning law: about a billion people, including roughly a million in Dharavi, a district of roughly two square kilometres inside Mumbai. The second mistake is to treat {{gentrification}} as a matter of taste, of coffee shops and bicycles. It is a rent process: Ruth Glass named it in 1964 for what was happening in Islington, and the mechanism is that wealthier arrivals raise the value of the land under everyone, including the people who cannot pay it.',
            },
            {
              heading: 'Remember it',
              body: 'Rent, transport, and who can afford the difference. Three checks: (1) Why do shops outbid housing in the centre? (2) What does a flat bid-rent curve do to city size? (3) Explain the urban heat island in terms of what replaced what.',
            },
            {
              heading: 'Go deeper',
              body: 'Read Burgess on the concentric zone and then read the criticisms, because the model describes Chicago in 1925 and is taught everywhere as if it described everywhere. Then read about the urban heat island measurement in a city you know, which is usually a map of tree cover. For the rent argument in full, Alonso’s work on location and land use is the origin, and it is more readable than its reputation.',
            },
            {
              heading: 'Difficult words',
              body: '{{bid-rent}}: the most a use will pay for a site. {{central place}}: a town whose job is serving the area around it. {{urban heat island}}: the extra warmth a city holds. {{gentrification}}: rising rents as wealthier residents arrive. {{rank-size rule}}: the size of the second city compared with the first. {{primate city}}: one city many times larger than the rest.',
            },
          ],
          connections: [
            'Migration is what fills a city, and population geography is the account of it.',
            'Flood risk and heat are physical geography arriving in a built-up place.',
            'Housing policy is where land rent becomes a political argument.',
          ],
          uncertainty: 'Whether a city converges on any of the classic models is disputed, and most modern urban geography treats them as ideal types to argue with rather than descriptions. How much of the urban heat island is preventable at reasonable cost is measured more confidently than it is agreed on.',
          career: 'Urban planning, transport modelling, property analysis, public health and disaster risk all read the same map: who is where, and what it costs them to be there.',
          sources: [
            { label: 'Wikipedia, “Urban geography” (the field and its classic models)', url: 'https://en.wikipedia.org/wiki/Urban_geography' },
            { label: 'Wikipedia, “Concentric zone model” (Burgess, 1925)', url: 'https://en.wikipedia.org/wiki/Concentric_zone_model' },
            { label: 'Wikipedia, “Gentrification” (Ruth Glass and the rent argument)', url: 'https://en.wikipedia.org/wiki/Gentrification' },
          ],
        },
      ],
    },
    {
      id: 'geomorphology',
      title: 'Geomorphology',
      intro: 'The shapes the ground makes, and the balance that keeps them standing.',
      topics: [
        { id: "mountains", title: "Mountains", kicker: "Ground that is rising as fast as it wears away", minutes: 16,
        story: "A mountain range is not a heap of rock that happens to be tall. It is a collision that has not finished, held up by a root of light rock floating in denser rock below, and worn down at the same time as it is pushed up. Everest is a marine limestone summit, which means the top of the world is made of the floor of an ancient sea. That single fact contains the whole argument of the subject.",
        sections: [
          { heading: "How a range is built", body: "Most great ranges are the product of {{orogeny}}: two plates meeting, and one refusing to sink quietly. The Himalaya began when the Indian plate struck Eurasia roughly fifty million years ago and kept going, and it is still rising at a few millimetres a year, which is roughly the rate at which fingernails grow. The Andes are built by an oceanic plate sinking beneath a continent, which melts and feeds volcanoes. Some ranges, such as the Basin and Range in the western United States, are formed by the crust stretching and breaking into blocks that tilt as they rise, which is the opposite of a collision and makes the same kind of mountain." },
          { heading: "Why they do not sink", body: "A mountain range floats. The crust is lighter than the mantle beneath it, so a thick pile of crust sinks into the mantle until the weight balances, exactly as a block of wood settles in water. The result is a deep root beneath every large range, and the balance is called {{isostasy}}. It explains two things that otherwise look odd. Erosion removes weight from the top, and the range rises in response, which is why old, heavily worn mountains can still be high. And a growing ice cap can push a whole landmass down and let it rebound when the ice melts, which is still happening in Scandinavia." },
          { heading: "Height makes its own weather and its own limits", body: "Air cools as it rises at the {{lapse rate}}, about 6.5 degrees Celsius per kilometre while it is dry. A mountain therefore carries the climates of several latitudes stacked on top of each other, and the treeline and the snowline are simply the heights at which the summer temperature stops cooperating. The same lift wrings the water out of the air, so the windward slope is wet and the far side is in a {{rain shadow}}: the Atacama is the driest desert on Earth partly because the Andes have already taken its water. Everything that lives on a mountain is sorted by altitude rather than by distance, which is why a valley can grow rice at the bottom and keep yaks at the top." },
          { heading: "The one idea", body: "A mountain is a balance between uplift and erosion, floating on a root of light rock, and its height is set by both." },
          { heading: "Worked example", body: "Take a coast at 25 degrees Celsius and a peak 3,000 metres above it. Applying 6.5 degrees per kilometre gives a drop of about 19.5 degrees, so the summit is around 5.5 degrees before any wind or sun is considered. Now ask where the snowline is: it sits near the height where summer temperatures hover around freezing, which on this profile is above the summit, so this mountain has no permanent snow. Raise the peak to 5,000 metres and the summit falls to about minus 7.5 degrees, and permanent snow becomes possible. Two numbers, one division, and you have explained why the Himalaya has glaciers and the Appalachians do not." },
          { heading: "Common mistake", body: "People treat old mountains as finished and geologically dead. The Appalachians are worn down and still rising slowly as the crust rebounds, and the Himalaya is being eroded as fast as it grows in places, which is why the two numbers are always quoted together. The second mistake is thinking the highest mountain is the tallest mountain. Everest is highest above sea level at 8,848.86 metres, a figure agreed by China and Nepal in 2020. Mauna Kea rises about 10,200 metres from its base on the sea floor, and Chimborazo’s summit is the farthest point from the Earth’s centre, because the planet bulges at the equator." },
          { heading: "Remember it", body: "Collision, root, lapse rate. Three checks: (1) Why does eroding a mountain make it rise? (2) Compute the temperature drop over 2,000 metres. (3) Explain the difference between the highest and the tallest mountain." },
          { heading: "Go deeper", body: "Read about the India-Eurasia collision and the way GPS now measures the movement of the plates directly, which turned a theory into a rate. Then read about a {{glof}}: a lake held back by ice or a loose moraine that fails, and sends a wall of water down a valley with very little warning. Imja Lake in Nepal is the standard case, and it is why mountain hazard work is mostly engineering now." },
          { heading: "Difficult words", body: "{{orogeny}}: the building of a range. {{isostasy}}: the float that keeps a range standing. {{lapse rate}}: the cooling of rising air. {{rain shadow}}: the dry side of a ridge. {{glof}}: a glacial lake bursting through its dam." },
          { heading: "Roots, rebound and old ice", body: "A mountain range floats on the mantle like an iceberg in water. The idea is called isostasy, a term coined by Clarence Dutton in 1889. Two models came in 1855. George Airy said the crust has the same density everywhere, so higher ground needs a thicker root beneath it. John Henry Pratt said the crust has a fixed depth, and higher areas are made of lighter rock.\n\nFor a mountain 8 kilometres high, the Airy model predicts a root about 32 kilometres deep, roughly five times the height. Most of the thickened crust goes down, not up. This has a visible result. When erosion strips rock from a range, the loss of weight lets the land rise again, so the range keeps lifting as it wears down. The same happens in reverse when heavy sediment is dumped on a basin. Ice does it too. During the last ice age, ice sheets pressed the land down. Around the Baltic Sea and Hudson Bay the ground is still rising after the melt, and old wave-cut cliffs now stand hundreds of metres above the sea." },
          { heading: "The orogenic cycle", body: "Mountain building, or orogeny, comes from plate collision. In one path, an oceanic plate sinks under a continent, as under the Andes. The sinking plate brings earthquakes and volcanoes. A range grows only when the push squeezes the upper plate. When that pressure builds crust from pieces over a long time, geologists call it an accretionary orogen; the North American Cordillera and the Lachlan Orogen of south-east Australia are examples.\n\nIn the other path, two continents meet. The Himalayas have been rising from such a collision for about 65 million years. The crash folds soft rock deep down and cracks hard rock near the surface into thrust sheets. Orogens also form from island arcs hitting a continent, as in Taiwan, and from glancing collisions, as in New Zealand's Southern Alps. Even strike-slip faults can raise hills where the fault bends.\n\nBritannica groups mountains by origin. Fold mountains, such as the Himalayas, come from crumpling crust. Volcanic mountains, such as the Andes, come from erupted rock. Block-fault mountains, such as the Sierra Nevada and the Tetons, rise or tilt along faults. Residual mountains, such as Mount Katahdin, are what erosion leaves behind. Mountains also make their own weather: rising air drops rain on the windward slope, and the leeward side sits in a dry rain shadow." },
        ],
        connections: ["Glaciers live at altitude because of the lapse rate, which is the same arithmetic in another lesson.", "Rivers begin on mountains, and their discharge and sediment load are set by what the slopes deliver.", "Earthquakes follow the faults that build ranges, so the hazard and the landscape come from one process."],
        uncertainty: "How much of a range’s height is set by climate rather than by tectonics is an active argument, and a recent line of work proposes that erosion can speed up uplift by removing weight. The rate at which the Himalaya is rising is measured well and explained less well, because the deep process is inferred rather than seen.",
        career: "Civil engineering in mountain regions, avalanche and landslide forecasting, hydropower, tourism management and climate adaptation all depend on reading the slope and the snowline correctly.",
        sources: [
          { label: "Encyclopaedia Britannica, “Mountain” (formation, climate and landforms)", url: "https://www.britannica.com/science/mountain-landform" },
          { label: "Wikipedia, “Orogeny” (collision, subduction and the building of ranges)", url: "https://en.wikipedia.org/wiki/Orogeny" },
          { label: "Wikipedia, “Isostasy” (why a range has a root and rises when eroded)", url: "https://en.wikipedia.org/wiki/Isostasy" },
        ] },
      ],
    },
  ],
};

GEOGRAPHY_CURRICULUM.modules.push(GEOGRAPHY_EXTRA);
