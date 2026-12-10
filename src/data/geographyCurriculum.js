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
        {
          id: 'rivers',
          title: 'Rivers',
          kicker: 'Water finding the lowest way down, and rearranging the land to do it',
          minutes: 16,
          story: 'A river is not a line on a map. It is a system with a budget: water in from rain and springs, sediment in from the slopes, and both of them moving towards the sea or towards a basin with no outlet at all. Everything else about a river, its bends, its floods, its delta, follows from that budget and from the ground it crosses. Change the amount of water or the steepness of the slope and the channel answers within a season.',
          sections: [
            {
              heading: 'The budget, and how it is measured',
              body: '{{Discharge}} is the volume of water passing a point each second, and it is width times mean depth times mean speed. A channel 200 metres wide, five metres deep, flowing at 1.5 metres per second carries 1,500 cubic metres every second. The Amazon carries about 209,000, roughly a fifth of all the river water that reaches the oceans. Discharge rises and falls with the season, which is why a river that looks tame in February can take a bridge out in August, and why engineers design for a stated return period rather than for the average.',
            },
            {
              heading: 'Three jobs: erosion, transport, deposition',
              body: 'A river erodes by hydraulic action, the force of water prising rock apart; by abrasion, grinding its own sediment against the bed; by attrition, wearing the sediment itself down; and by solution, dissolving what will dissolve. It carries the load by traction, rolling stones along the bed; by saltation, bouncing grains; in suspension, as the mud that makes a river brown; and in solution. Where it loses speed it drops what it can no longer carry, which is why a floodplain is made of the river’s own former cargo, sorted by size as the water slowed.',
            },
            {
              heading: 'Why rivers bend',
              body: 'A straight channel is unstable. Any small deflection sends the fastest water to the outside of the curve, which erodes that bank and deepens the channel there, so the deflection grows. On the inside, the water slows and drops sand and gravel, making a bar. The result is a {{meander}}, and the fastest water follows the {{thalweg}}, which swings from side to side as the loop tightens. Eventually the neck of a loop is cut through during a flood, the river takes the shortcut, and the abandoned loop is left as an {{oxbow lake}}. Whole floodplains are records of this happening again and again.',
            },
            {
              heading: 'The one idea',
              body: 'A river is a budget of water and sediment working on a slope, and its shape is what that budget produces at that gradient.',
            },
            {
              heading: 'Worked example',
              body: 'Take a channel 200 metres wide and five metres deep with a mean speed of 1.5 metres per second: the discharge is 1,500 cubic metres per second. Now add the flood that doubles the depth to ten metres and raises speed to two metres per second. The new discharge is 4,000 cubic metres per second, nearly three times as much, because two dimensions grew at once. That is why flood estimates fail when they are read off depth alone, and why a river can look only slightly higher and be carrying vastly more water.',
            },
            {
              heading: 'Common mistake',
              body: 'People say water flows to the sea by the shortest path. It flows down the steepest available gradient, which is not the same thing and sometimes points inland: the Okavango ends in the sand of the Kalahari without reaching any ocean, and several rivers run into rift valley lakes that have no outlet. The second mistake is that rivers erode the inside of a bend. They erode the outside, where the water is fastest, and build the inside, where it is slow, which is why the house on the outer bank falls in and the one opposite gains a garden.',
            },
            {
              heading: 'Remember it',
              body: 'Water in, sediment in, slope decides. Three checks: (1) Compute the discharge of a 50 m wide, 2 m deep channel at 1 m/s. (2) Explain why the outside of a bend erodes. (3) Say what a braided channel tells you about the sediment supply.',
            },
            {
              heading: 'Go deeper',
              body: 'Read the Wikipedia article on meanders alongside photographs of the Mamoré in Bolivia, where the loops are visible from space. Then read about the Mississippi delta, which is sinking because the sediment that built it is now trapped behind dams upstream, and compare it with the Ganges-Brahmaputra, which still delivers enough to build islands in the Bay of Bengal. Those two cases contain most of the river management argument.',
            },
            {
              heading: 'Difficult words',
              body: '{{discharge}}: volume per second. {{meander}}: a loop the river made itself. {{oxbow lake}}: the loop left behind. {{braided channel}}: several shifting channels split by the river’s own sediment. {{thalweg}}: the deepest, fastest line.',
            },
          ],
          connections: [
            'Floods are a hazard where the river budget and the human budget meet.',
            'Sediment supply connects rivers to coasts, deltas and fisheries.',
            'Water supply is the physical half of the political argument about rivers.',
          ],
          uncertainty: 'How much of a channel’s shape is set by the water and how much by the sediment is still modelled rather than settled, and the models disagree on rivers with very fine sediment. Whether a river tends towards a single stable meander pattern or is permanently adjusting is argued in the same literature.',
          career: 'Flood defence, dam design, water allocation, delta management and river restoration all start by measuring discharge and sediment, then arguing about what the numbers permit.',
          sources: [
            { label: 'Encyclopaedia Britannica, “River” (erosion, transport and channel form)', url: 'https://www.britannica.com/science/river' },
            { label: 'Wikipedia, “River” (the drainage basin and its processes)', url: 'https://en.wikipedia.org/wiki/River' },
            { label: 'Wikipedia, “Meander” (why a straight channel is unstable)', url: 'https://en.wikipedia.org/wiki/Meander' },
          ],
        },
        {
          id: 'monsoons',
          title: 'Monsoons',
          kicker: 'A season that arrives as a wind reversal',
          minutes: 16,
          story: 'The word comes from the Arabic mawsim, a season, and it was the name sailors gave the winds that reliably reversed at a certain time of year and made the Indian Ocean crossing possible in one direction and then the other. A monsoon is not a rainy season. It is a reversal of the prevailing wind, and the rain is the consequence of what that wind carries and where it is forced to rise.',
          sections: [
            {
              heading: 'Why the wind turns around',
              body: 'Land heats faster than water. Through late spring the Asian landmass becomes far hotter than the Indian Ocean, hot air rises over the land, and pressure falls. Moist air then flows in from the sea to replace it, which is the summer monsoon. In winter the land cools faster than the water, the pressure pattern flips, and dry air flows out from the interior. That much was understood in the seventeenth century. What makes the Asian monsoon so violent is geography: the Tibetan Plateau is a high, hot mass in the middle of the picture, and the Himalayas force the incoming air to climb.',
            },
            {
              heading: 'What the rain needs to happen',
              body: 'Moist air has to rise and cool before it can rain. Air cools at roughly 6.5 degrees Celsius for every kilometre it climbs while it is still dry, and more slowly once water starts condensing, which is why a modest rise is enough. The Western Ghats and the Himalayas supply that rise, so the windward slopes are drenched by {{orographic rainfall}} and the far side is left in a {{rain shadow}}. That is the entire reason Pune is dry while Mumbai floods, and why Tamil Nadu, on the leeward side in summer, waits for the north-east monsoon from October.',
            },
            {
              heading: 'Onset, and the numbers that matter',
              body: 'The summer monsoon normally reaches Kerala around 1 June and withdraws from north-west India through September, and roughly three quarters of India’s annual rainfall arrives in those four months. Mawsynram in Meghalaya, on the southern slope of the Khasi hills, gets about 11,900 millimetres a year, which is nearly twelve metres. When the {{monsoon}} fails, the failure is not a shortage of clouds in general: it is the timing of the onset, the length of the break periods, and whether the rain falls where the crops are.',
            },
            {
              heading: 'The one idea',
              body: 'A monsoon is a seasonal reversal of wind caused by land and sea heating differently, and the rain follows from where that wind is forced to rise.',
            },
            {
              heading: 'Worked example',
              body: 'Follow a parcel of air from the Arabian Sea towards the Western Ghats. It is at about 27 degrees Celsius and near saturation. The Ghats force it up one kilometre, and at the dry rate of 6.5 degrees per kilometre it would reach 20.5 degrees, but water condenses on the way and releases heat, so the real drop is nearer 5 or 6 degrees. It is now colder than the air can hold water at, so it rains on the windward slope. On the far side it descends, warms by compression, and its relative humidity falls, which is why the Deccan gets a fraction of the coast’s rainfall from the same wind.',
            },
            {
              heading: 'Common mistake',
              body: 'People use monsoon as a synonym for rainy season anywhere, then are surprised that the Sahel or northern Australia has one. The mechanism is the same wherever there is a big enough contrast between land and sea. The second mistake is to treat the monsoon as a single event that either happens or does not. It is a season with an onset, active and break spells, and a withdrawal, and a good year can be undone by a two-week break at the wrong moment.',
            },
            {
              heading: 'Remember it',
              body: 'Wind reversal first, rain second. Three checks: (1) Why does the wind turn around between summer and winter? (2) Explain orographic rainfall with the Western Ghats. (3) Name two things that decide whether a monsoon year is good, other than total rainfall.',
            },
            {
              heading: 'Go deeper',
              body: 'Read about the 1877 famine, which followed a monsoon failure in a year when the world was also in a strong El Niño, and then read about how the Walker circulation links the two. For the mechanics, look up the Somali jet, the low-level wind that crosses the equator and carries moisture to India, and the Mascarene High that drives it. Then follow the India Meteorological Department’s own language for onset and break spells, which is more precise than the newspapers.',
            },
            {
              heading: 'Difficult words',
              body: '{{monsoon}}: the seasonal wind reversal, not the rain itself. {{itcz}}: the rain band that moves with the sun. {{orographic rainfall}}: rain forced out of air climbing a slope. {{rain shadow}}: the dry side of a ridge.',
            },
          ],
          connections: [
            'Agriculture and water policy in South Asia are one long argument with this season.',
            'El Niño and the Indian Ocean dipole are the same coupled ocean-atmosphere system seen from elsewhere.',
            'Climate change is shifting the timing of onset, which is a bigger problem than a change in the total.',
          ],
          uncertainty: 'How climate change will alter monsoon rainfall is one of the least settled questions in regional climate science: models agree that total seasonal rain may barely change and disagree about how much of it will arrive in violent bursts. Why the onset date has drifted is also not explained fully.',
          career: 'Forecasting, agricultural planning, reservoir operation, disaster preparedness and insurance all price risk off the monsoon calendar.',
          sources: [
            { label: 'Encyclopaedia Britannica, “Monsoon” (the seasonal wind reversal)', url: 'https://www.britannica.com/science/monsoon' },
            { label: 'Wikipedia, “Monsoon” (the Asian system and its mechanics)', url: 'https://en.wikipedia.org/wiki/Monsoon' },
            { label: 'Wikipedia, “Mawsynram” (the rainfall record and the Khasi hills)', url: 'https://en.wikipedia.org/wiki/Mawsynram' },
          ],
        },
      ],
    },
    {
      id: 'ice-and-cities',
      title: 'Ice and cities',
      intro: 'Two systems that store the past and spend it: a glacier, and a city that keeps the shape of decisions nobody remembers making.',
      topics: [
        {
          id: 'glaciers',
          title: 'Glaciers',
          kicker: 'A river of ice that files the landscape down and leaves the receipts',
          minutes: 16,
          story: 'Snow that survives one summer becomes {{firn}}, and firn that survives enough summers is squeezed into ice so dense that a cubic metre of it weighs about 900 kilograms. Pile enough of that on a slope and it moves, under its own weight, downhill. A glacier is the slowest river most people will ever stand next to, and it is also a bank: snow in, melt out, and the difference is a number that tells you what the climate did.',
          sections: [
            {
              heading: 'The account: accumulation against ablation',
              body: 'A glacier gains mass as snow, avalanches and wind-blown drift, and loses it as melt, calving into water, and sublimation. The loss side is {{ablation}}, and the line where gain equals loss is the {{equilibrium line}}. Above that line the glacier is adding ice; below it, the glacier is spending it, and the ice is flowing downhill precisely because more is arriving than leaving. When the climate warms, the equilibrium line climbs, which shrinks the accumulation area without shrinking the melting area: the imbalance is small in metres per year and enormous in cubic kilometres.',
            },
            {
              heading: 'How something solid moves',
              body: 'Ice deforms. Under its own weight it creeps, fastest at the surface and slowest at the bed, and where meltwater reaches the base it slides as well, which is why summer speeds are higher than winter speeds on the same glacier. Ordinary glaciers move tens to hundreds of metres a year. A few surge, advancing kilometres in months, and then stop for decades, and the mechanism is still being worked out because the observations are rare and the plumbing under the ice is hard to see.',
            },
            {
              heading: 'What it leaves behind',
              body: 'A glacier erodes by plucking blocks of bedrock loose where meltwater gets into cracks, and by dragging its own debris across the bed like sandpaper. The result is a valley with steep sides and a flat floor, a U rather than the V a river cuts, and where the ice met the sea those valleys are drowned as fjords. Everything it drops is {{moraine}}: ridges across a valley where the ice stopped, lines down the middle where two glaciers joined, and boulders carried far from the rock they came from and left standing in a field.',
            },
            {
              heading: 'The one idea',
              body: 'A glacier is a budget of snow in and melt out, and the ice flows because the budget is not balanced at the top.',
            },
            {
              heading: 'Worked example',
              body: 'Take a glacier of 100 square kilometres. It gains 1.2 metres of water equivalent across the whole area in a year and loses 1.5 metres. The net balance is minus 0.3 metres over 100 square kilometres, which is 30 million cubic metres of water, or about 30 million tonnes of ice lost in one year. That is a small number against the ice sheet it belongs to and a large number in a reservoir. Now scale it: one millimetre of global sea level takes about 360 gigatonnes of ice, so a thousand glaciers each losing 30 megatonnes a year is under a tenth of a millimetre. This is why the ice sheets, not the mountain glaciers, set the size of the problem.',
            },
            {
              heading: 'Common mistake',
              body: 'People believe melting sea ice raises sea level. It does not, because sea ice is already floating and already displacing its own weight, exactly as an ice cube does in a glass. What raises sea level is land ice: glaciers, the Greenland ice sheet and Antarctica. The second mistake is that glaciers need extreme cold. They need more snow than they lose, which is why there are glaciers on the equator in the Andes, and why a warmer world can still have a growing glacier where snowfall rises faster than melt.',
            },
            {
              heading: 'Remember it',
              body: 'Snow in, melt out, ice flows. Three checks: (1) What turns snow into firn, and firn into ice? (2) Why does the equilibrium line matter more than the glacier’s length? (3) Explain why calving sea ice does not raise the sea level but calving glaciers do.',
            },
            {
              heading: 'Go deeper',
              body: 'Read the glacier mass balance pages from the National Snow and Ice Data Center, then look up Jakobshavn in Greenland, which has sped up and thinned since the 1990s and is one of the clearest single records. Then read the IPCC’s chapter on the cryosphere for the numbers behind the sea-level estimates, and notice how wide the uncertainty on ice sheets still is compared with the uncertainty on thermal expansion.',
            },
            {
              heading: 'Difficult words',
              body: '{{firn}}: old snow on its way to becoming ice. {{ablation}}: everything that removes ice. {{equilibrium line}}: where gain equals loss. {{moraine}}: the debris a glacier drops. {{permafrost}}: ground frozen for two years or more, which is what a warming Arctic loses first.',
            },
          ],
          connections: [
            'Glaciers are the clearest physical record of a changing climate, which is why they are measured and photographed.',
            'Sea level is a geography topic with a political budget attached to it.',
            'River valleys and glacial valleys are different shapes made by different processes, and reading the shape is how the past is reconstructed.',
          ],
          uncertainty: 'How fast the Greenland and Antarctic ice sheets will lose mass is the largest single uncertainty in sea-level projections, and the models disagree because the processes at the base of an ice sheet happen at a scale nobody can observe directly. Whether a glacier surges are predictable is also unresolved.',
          career: 'Water resource management, hydropower, hazard assessment, sea-level planning and climate adaptation all read glacier mass balance as an early warning.',
          sources: [
            { label: 'Encyclopaedia Britannica, “Glacier” (formation, flow and landforms)', url: 'https://www.britannica.com/science/glacier' },
            { label: 'Wikipedia, “Glacier” (ice sheets, valley glaciers and their movement)', url: 'https://en.wikipedia.org/wiki/Glacier' },
            { label: 'Wikipedia, “Glacier mass balance” (accumulation, ablation and the equilibrium line)', url: 'https://en.wikipedia.org/wiki/Glacier_mass_balance' },
          ],
        },
        {
          id: 'urban-geography',
          title: 'Urban Geography',
          kicker: 'Why the rich live upwind and the shops sit on the corner',
          minutes: 16,
          story: 'A city is a machine for putting things close together, and the price of closeness is rent. That single pressure, competition for accessible land, explains more of a city’s shape than any plan does: who lives near the centre, where the factories went, why the poor are often on the floodplain and the wealthy on the hill, and why a neighbourhood can change character in a decade without a single new building.',
          sections: [
            {
              heading: 'Rent, and the curve that sorts the city',
              body: 'Every use of land will pay a maximum for a site, and that maximum falls with distance from the centre at different rates. Shops, which depend on footfall, bid high near the middle and drop steeply. Housing bids less and falls more slowly, because a household will trade a longer journey for a garden. The {{bid-rent}} curves cross, and where they cross is where the shops stop and the houses begin. Change transport, and the slope of the curves changes: a new motorway flattens the housing curve and pushes the city outwards, which is sprawl described as a line on a graph.',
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
  ],
};
