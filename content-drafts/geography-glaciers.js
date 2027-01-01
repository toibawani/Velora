export const REPLACES = 'geography/glaciers';

export const GLOSSARY = [
  {
    term: 'glacier',
    definition:
      'A large mass of perennial ice that forms on land from snow or solid precipitation and shows evidence of past or present flow.',
  },
  {
    term: 'ice sheet',
    definition:
      'A continent-sized mass of glacial ice that spreads outward in all directions, such as those over Greenland and Antarctica.',
  },
  {
    term: 'ice cap',
    definition:
      'A smaller ice mass that also spreads outward in all directions, usually covering a mountain or island plateau.',
  },
  {
    term: 'ice shelf',
    definition:
      'A floating platform of glacial ice that extends from land out over the ocean.',
  },
  {
    term: 'piedmont glacier',
    definition:
      'A glacier that spreads out on level ground at the foot of a mountain range.',
  },
  {
    term: 'ice field',
    definition:
      'A complex of mountain glaciers that buries much of a mountain range.',
  },
  {
    term: 'accumulation',
    definition:
      'The gain of snow or other solid precipitation to a glacier. It is the income side of the glacier’s mass balance.',
  },
  {
    term: 'ablation',
    definition:
      'The loss of glacier ice through melting, runoff or the breaking off of icebergs.',
  },
  {
    term: 'mass balance',
    definition:
      'The difference between a glacier’s accumulation and ablation. Positive balance means growth; negative means shrinkage.',
  },
  {
    term: 'albedo',
    definition:
      'The fraction of solar radiation a surface reflects. Snow and ice have very high albedo, so they bounce much sunlight back to space.',
  },
  {
    term: 'orographic precipitation',
    definition:
      'Rain or snow caused when moist air is forced upward over higher ground and cools.',
  },
  {
    term: 'ice stream',
    definition:
      'A fast-moving portion of an ice sheet that can carry ice rapidly outward.',
  },
  {
    term: 'ice age',
    definition:
      'A long period when ice sheets and glaciers expand far beyond their present limits.',
  },
  {
    term: 'freshwater',
    definition:
      'Water with low salt content, suitable for drinking and for most land life. Most of Earth’s freshwater is stored as ice.',
  },
];

const lesson = {
  id: 'glaciers',
  title: 'Glaciers',
  kicker: 'Rivers of ice that store three-quarters of the world’s fresh water',
  minutes: 18,
  replaces: 'geography/glaciers',
  story:
    'A glacier looks still. It is not. It is a mass of ice so heavy that it bends under its own weight and creeps downhill like a river with no water in it. In places Greenland’s ice is nearly two miles thick, and its weight has pressed the land beneath it well below sea level. Parts of the West Antarctic Ice Sheet rest on bedrock up to 1.5 miles below the sea. The numbers get stranger. Glacier ice stores about three-quarters of all the [[fresh water|freshwater]] on Earth, or roughly 69 percent according to the USGS. If all land ice melted, scientists estimate the seas would rise about 70 metres, or 230 feet. Britannica’s article puts the same figure as up to 70 metres. A glacier is not just scenery. It is a slow-moving reservoir and a force that can reshape a continent.',
  sections: [
    {
      heading: 'What counts as a glacier',
      body:
        'Britannica defines a [[glacier]] as any large mass of perennial ice that originates on land by the recrystallisation of snow or other solid precipitation and shows evidence of past or present flow. The definition has fuzzy edges. A snow patch that survives one season is not very different from a small glacier, except in size. One international group has recommended that persisting snow and ice masses larger than 0.1 square kilometres, about 0.04 square miles, be counted as glaciers.\n\nGlaciers are usually grouped into three families. [[Ice sheets|ice sheet]] spread continuously outward in all directions and are continent-sized, as in Antarctica and Greenland; smaller versions are [[ice caps|ice cap]]. Mountain glaciers are confined by a valley or path that directs their flow. At the foot of mountains, some spread onto level ground as [[piedmont glaciers|piedmont glacier]]; where glacial ice reaches the ocean, it can form floating [[ice shelves|ice shelf]]. A large complex of mountain glaciers is called an [[ice field]]. Almost all of the world’s glacier ice — about 99 percent — sits in the Antarctic and Greenland ice sheets.',
    },
    {
      heading: 'From snowflake to blue ice',
      body:
        'Glaciers begin with snowfall. When winter snow accumulates faster than summer melting can remove it, the snow piles up. The weight of later snow buries and compresses earlier layers. Air pockets are squeezed out, and the grains recrystallise into denser ice. Given enough time, the mass becomes thick enough to move downhill under gravity.\n\nThe colour of the ice tells a story. USGS notes that dense glacier ice often appears blue. White ice still contains many tiny air bubbles. Old glacier ice can last a very long time: in some Canadian Arctic ice caps, ice at the base is over 100,000 years old. North America’s longest glacier is Alaska’s Bering Glacier, about 127 miles or 204 kilometres long, and Antarctic ice shelves can calve icebergs over 50 miles or 80 kilometres long. Glaciers are found at almost all latitudes, even near the Equator in Ecuador, Kenya, Uganda and New Guinea, though only at high altitude.',
    },
    {
      heading: 'The budget: accumulation versus ablation',
      body:
        'A glacier grows or shrinks according to its [[mass balance]]. [[Accumulation]] is the income: mainly snowfall, though other solid precipitation can add mass. [[Ablation]] is the outgo: melting, runoff and the breaking off of icebergs where ice reaches the sea. If accumulation exceeds ablation, the glacier grows. If ablation exceeds accumulation, it shrinks. If the two balance, the glacier stays roughly the same size.\n\nThat budget depends on local climate. Warmer air, stronger sunshine, less snowfall or more rain instead of snow can all tip the balance. USGS notes that during the current warmer climate, glaciers can retreat at a rate easily measured on a yearly scale. A glacier is therefore a slow climate record and a fast warning system: it responds to changes in temperature and precipitation, but with a lag that can last years or centuries.',
    },
    {
      heading: 'Why glaciers reshape landscapes',
      body:
        'Glaciers erode the land as they move. They pick up rock and sediment, drag it along the valley floor and deposit it elsewhere. The USGS calls a glacier a frozen river: like a river, it flows downhill, erodes the landscape and moves material through the water cycle. The results range from scratched bedrock and steep valleys to ridges and mounds of debris left behind when ice melts. The USGS notes that many lakes, including the Great Lakes, and many valleys were carved out by ancient glaciers, and that moving ice can push or drag sediment like a gigantic bulldozer.\n\nGlaciers also carry and release water. Unlike a river, a glacier stores its water for seasons, decades or millennia, then releases it slowly through melt. That makes glaciers important to downstream rivers, farms and cities. In dry mountain regions, meltwater from snow and ice can be a major part of summer water supply. The same storage makes them vulnerable: once a glacier is gone, the reservoir does not refill on a human timescale.',
    },
    {
      heading: 'A feedback machine',
      body:
        'Glaciers do not merely respond to climate; they can influence it. Britannica points to the high [[albedo]] of dry snow. Snow reflects far more sunlight than most other surfaces, so when an ice sheet expands, it can send more solar radiation back to space and help cool the planet. A thicker and wider ice sheet also reaches higher into the atmosphere, where lower temperatures can produce more [[orographic precipitation]] as snow. That also encourages growth. These are feedback mechanisms: changes that reinforce themselves.\n\nOther processes work in the opposite direction. Portions of an ice sheet called [[ice streams|ice stream]] can move rapidly outward, perhaps because of a thick layer of wet, deformable material beneath the ice. If an ice stream speeds up and thins, or if an ice shelf collapses and removes the buttress that slowed the inland ice, more ice can reach the ocean. Scientists agree that the world’s ice cover and climate are in a delicate balance.',
    },
    {
      heading: 'Earth’s water, measured in a thousand litres',
      body:
        'The USGS gives a simple set of shares. Of all the water on Earth, about 97.2 percent is in the oceans and inland seas. About 2.1 percent is frozen in glaciers. About 0.6 percent is in groundwater and soil moisture. The rest — less than 1 percent each — is in the atmosphere, lakes, rivers and living things.\n\nImagine all Earth’s water as 1,000 litres. Then about 972 litres would be ocean water. About 21 litres would be glacier ice. About 6 litres would be groundwater and soil moisture combined. The remaining 1 litre would cover the atmosphere, lakes, rivers and living things. The point is that glaciers are the second-largest store of water on the planet and the largest store of fresh water. They hold roughly three-quarters of the freshwater, while liquid fresh water in lakes and rivers is a tiny share. The loss of glacier ice therefore matters far beyond the view from a mountain trail.',
    },
    {
      heading: 'Ice ages and the limits of the record',
      body:
        'Glaciers have expanded and shrunk many times. USGS notes that during the last [[ice age]], about 20,000 years ago, ice extended deep into Europe and over Canada and into the northern United States, covered almost one-third of the land, and lowered sea level by about 400 feet (122 metres). Britannica records that the causes of the ice-age fluctuations are still not completely understood. Changes in the heat Earth receives from the Sun, caused by shifts in Earth’s orbit, match the timing of major advances and retreats on long timescales. But the ice sheets themselves contain instability mechanisms that may have amplified the changes.\n\nEven the total volume of glacier ice is uncertain. USGS says there is still some uncertainty about the full volume of glaciers and ice caps, while giving the same approximate 70 metres of sea-level rise if all melted. Local effects can differ: glaciers periodically advance or retreat as snow accumulation and melt vary. What is clear is that a glacier is a slow, heavy, responsive system, and its budget is being changed by a warming climate.',
    },
  ],
  connections: [
    'Climate: glaciers are sensitive records of temperature and snowfall, and their high albedo can slow or speed warming.',
    'Water supply: meltwater from mountain glaciers feeds rivers and farms far downstream.',
    'Landforms: glacial erosion and deposition shape valleys, coastlines and plains.',
    'Sea level: melting land ice adds water to the ocean, while melting floating sea ice does not raise sea level in the same way.',
  ],
  uncertainty:
    'The basic physics of glacier formation, flow and mass balance is well established. The exact total volume of glacier ice, the causes of some ice-age cycles and the future behaviour of fast-moving ice streams remain uncertain.',
  career:
    'Glaciologists, hydrologists, climate scientists, geographers and water-resource planners study glaciers. Fieldwork, satellite imagery, ice cores and computer models all contribute.',
  sources: [
    {
      label: 'Encyclopaedia Britannica, "Glacier"',
      url: 'https://www.britannica.com/science/glacier',
    },
    {
      label: 'U.S. Geological Survey, "Glaciers and Icecaps"',
      url: 'https://www.usgs.gov/water-science-school/science/glaciers-and-icecaps',
    },
    {
      label: "National Snow and Ice Data Center: Glaciers",
      url: "https://nsidc.org/learn/parts-cryosphere/glaciers",
    },
    {
      label: "U.S. Geological Survey: How would sea level change if all glaciers melted?",
      url: "https://www.usgs.gov/faqs/how-would-sea-level-change-if-all-glaciers-melted",
    },
  ],
};

export default lesson;
