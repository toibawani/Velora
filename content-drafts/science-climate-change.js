export const REPLACES = 'physics/climate-change';

export const GLOSSARY = [
  {
    term: 'climate change',
    definition:
      'A long-term shift in the Earth’s climate, including average temperature, rainfall, ice cover and sea level.',
  },
  {
    term: 'greenhouse effect',
    definition:
      'The process by which gases in the atmosphere trap heat radiating from Earth and slow its loss to space.',
  },
  {
    term: 'greenhouse gas',
    definition:
      'A gas that absorbs infrared radiation from Earth’s surface and re-radiates some of it back down.',
  },
  {
    term: 'carbon dioxide',
    definition:
      'A gas released by burning coal, oil and gas, and by some natural processes. It is a major long-lived greenhouse gas.',
  },
  {
    term: 'methane',
    definition:
      'A strong greenhouse gas produced by wetlands, livestock, landfills, rice farming and leaks from fossil fuel production.',
  },
  {
    term: 'nitrous oxide',
    definition:
      'A potent greenhouse gas released by fertiliser use, burning fossil fuels and burning vegetation.',
  },
  {
    term: 'chlorofluorocarbon',
    definition:
      'A synthetic industrial gas once used in refrigerants and spray cans. It is not found in nature and is a greenhouse gas.',
  },
  {
    term: 'water vapor',
    definition:
      'Water in gas form. It is the most abundant greenhouse gas, but it is treated as a feedback rather than a direct cause of warming.',
  },
  {
    term: 'feedback',
    definition:
      'A process that amplifies or reduces a change. Warming raises water vapour and can add further warming.',
  },
  {
    term: 'solar irradiance',
    definition:
      'The amount of energy Earth receives from the Sun. Measurements show no net increase since 1880.',
  },
  {
    term: 'ice core',
    definition:
      'A cylinder of ice drilled from an ice sheet or glacier. Trapped air bubbles record past atmospheric composition.',
  },
  {
    term: 'ocean acidification',
    definition:
      'The drop in ocean pH caused by seawater absorbing carbon dioxide from the atmosphere.',
  },
  {
    term: 'isotope',
    definition:
      'A form of an element with a different number of neutrons. Carbon isotopes can reveal whether CO₂ came from fossil fuels or natural sources.',
  },
];

const lesson = {
  id: 'climate-change',
  title: 'Climate Change',
  kicker: 'The science is clear; the future is a choice',
  minutes: 19,
  replaces: 'physics/climate-change',
  story:
    'Earth’s climate has warmed and cooled many times without any human help. Over the last 800,000 years, ice cores show eight cycles of ice ages and warmer periods, driven mainly by small changes in Earth’s orbit. That history is real, and it is why the current warming is easy to dismiss in a casual conversation. Then the details turn the other way. The present warming is happening far faster than the average rate after an ice age. Carbon dioxide from human activity is rising about 250 times faster than it did from natural sources after the last Ice Age. The Sun’s energy reaching Earth has not shown a net increase since 1880, yet global temperature has risen markedly over the same period. NASA puts the conclusion plainly: Earth is warming, and human activity is the principal cause. The interesting question is not whether the greenhouse effect is real, but how we can be so sure what has changed, and what remains genuinely uncertain.',
  sections: [
    {
      heading: 'A blanket that makes life possible',
      body:
        'About half of the sunlight that reaches Earth’s atmosphere passes through the air and clouds to the surface. The surface absorbs it and radiates it back upward as infrared heat. About 90 percent of that heat is absorbed by [[greenhouse gases|greenhouse gas]] and re-radiated, slowing its escape to space. The natural [[greenhouse effect]] is why the planet is warm enough for liquid water and life. The problem is not the blanket itself. It is that people have been making the blanket thicker.\n\nNASA lists five key greenhouse gases: [[carbon dioxide]], [[methane]], [[nitrous oxide]], [[chlorofluorocarbons|chlorofluorocarbon]] and [[water vapor]]. They do not act identically. Carbon dioxide is released by burning fossil fuels and by deforestation, and it stays in the atmosphere for a long time. Methane comes from wetlands, landfills, rice farming, livestock digestion and manure, and from leaks in fossil fuel production and transport. Nitrous oxide comes from fertilisers, burning fossil fuels and burning vegetation. CFCs are entirely industrial. Water vapour is the most abundant greenhouse gas, but NASA treats it as a [[feedback]] rather than a direct cause: a warmer ocean puts more water vapour into the air, which adds more warming.',
    },
    {
      heading: 'How we know: ice, rocks, rings and satellites',
      body:
        'The evidence is not one thermometer in one city. NASA points to natural archives and modern instruments. [[Ice cores|ice core]] from Greenland, Antarctica and tropical mountain glaciers contain bubbles of ancient air that show how climate responded to greenhouse gas levels. Tree rings, ocean sediments, coral reefs and layers of sedimentary rock add other records. Modern satellites and instruments measure temperatures, ice, sea level and radiation across the whole planet.\n\nOne finding from these records is especially striking. Current warming is occurring roughly ten times faster than the average rate of warming after an ice age. The carbon dioxide increase from human activity is also far faster than the natural increase after the last Ice Age. Scientists can tell that the extra carbon dioxide came from human activity because the atmosphere has a distinctive [[isotope]] fingerprint. The IPCC’s Sixth Assessment Report, cited by NASA, states that human influence on the warming of the climate system has evolved from theory to established fact since systematic assessments began in the 1970s.\n\nNo single measurement carries the whole case. Thermometers measure air temperature, satellites measure radiation and ice, tide gauges and altimeters measure sea level, and ocean floats measure heat content. These are different instruments looking at different parts of the same system. When surface warming, ocean warming, ice-sheet loss, glacier retreat, earlier snowmelt, rising sea level and ocean chemistry all point in the same direction, the simplest explanation is a shared cause. The pattern also matches what greenhouse gases do: they warm the lower atmosphere and surface while allowing the upper atmosphere to cool.',
    },
    {
      heading: 'What the numbers show',
      body:
        'NASA’s evidence page collects several independent measurements. Global average surface temperature has risen about 2 degrees Fahrenheit, or 1 degree Celsius, since the late nineteenth century. Most of that warming happened in the past 40 years. The top 100 metres of the ocean have warmed by about 0.67 degrees Fahrenheit, or 0.33 degrees Celsius, since 1969, and Earth stores about 90 percent of the extra energy in the ocean.\n\nThe ice is shrinking. Between 1993 and 2019, the Greenland ice sheet lost an average of 279 billion tons of ice per year, and Antarctica lost about 148 billion tons per year. Glaciers are retreating almost everywhere, including in the Alps, Himalayas, Andes, Rockies, Alaska and Africa. Spring snow cover in the Northern Hemisphere has decreased over five decades and snow is melting earlier.\n\nThe seas are rising. Global sea level rose about 8 inches, or 20 centimetres, in the last century. The rate in the last two decades is nearly double the last century’s rate and is accelerating slightly. The ocean is also becoming more acidic: surface water acidity has increased by about 30 percent since the Industrial Revolution because the ocean absorbs carbon dioxide. The process is called [[ocean acidification]]. In recent decades the ocean has taken up between 20 and 30 percent of human carbon dioxide emissions, roughly 7.2 to 10.8 billion metric tons per year. That slows warming but changes ocean chemistry.',
    },
    {
      heading: 'Why it is not the Sun',
      body:
        'A common objection is that the Sun must be responsible. The Sun does vary, and solar changes have helped drive past climate shifts, including the Little Ice Age, when lower solar activity combined with increased volcanic activity. But the pattern since 1880 does not fit solar forcing. Total [[solar irradiance]] has followed its natural 11-year cycle with no net increase since 1880, while global temperature has risen sharply.\n\nThere is a second clue in the atmosphere’s vertical structure. If a more active Sun were warming the planet, scientists would expect warmer temperatures throughout the atmosphere. Instead, the upper atmosphere has cooled while the surface and lower atmosphere have warmed. That is what greenhouse gases do: they slow heat loss from the lower atmosphere. Climate models that include solar irradiance changes cannot reproduce the observed temperature trend over the past century or more without also including the rise in greenhouse gases. The Sun has not stopped mattering; it simply does not explain the trend.',
    },
    {
      heading: 'Measuring ice loss in real terms',
      body:
        'Large numbers are easy to read and hard to feel. Take NASA’s ice-sheet averages. Greenland lost 279 billion tons of ice per year for the period 1993 to 2019. Over 26 years, that is about 7.25 trillion tons of ice. Antarctica lost about 148 billion tons per year over the same period, or roughly 3.85 trillion tons. Together that is about 11.1 trillion tons, though the exact total depends on the start and end dates used.\n\nNow compare with sea level. The ocean has absorbed about 90 percent of the extra heat, and warming water expands. Melting land ice adds water to the ocean, while melting sea ice does not raise sea level in the same way because it is already floating. The loss of ice sheets and glaciers therefore matters differently from the loss of Arctic sea ice. A single year’s number is already huge; the total over decades is what drives the slow rise that coastal cities must plan for.',
    },
    {
      heading: 'The future is a range, not a number',
      body:
        'The evidence page calls the warming unequivocal and identifies human activity as the principal cause. The causes page quotes the IPCC’s finding that human influence is the principal driver of many observed changes across the atmosphere, ocean, cryosphere and biosphere. That does not mean every detail is settled. The future depends on how much greenhouse gas people emit and on how the Earth system responds.\n\nWater vapour is one clear feedback: warming raises evaporation, more water vapour enters the atmosphere, and that adds further warming. Other processes can amplify or damp warming in different regions. The regional pattern matters as much as the global average: some places warm faster, some dry out, and some face heavier rain. The pages read here establish the direction and cause of recent change; they do not remove uncertainty about the size and local shape of future change.',
    },
    {
      heading: 'Choices in a warming world',
      body:
        '[[climate change|Climate change]] is not only a debate about numbers. It affects floods, droughts, heatwaves, crop yields, water supplies, coastlines and ecosystems. NASA reports that record high temperature events in the United States have increased while record low events have decreased since 1950, and that intense rainfall events have increased. The ocean’s absorption of carbon dioxide changes its chemistry, with consequences for coral reefs and shell-forming life. A warmer atmosphere can hold more water, so some places get both longer dry spells and heavier downpours.\n\nThese are physical facts, not policy conclusions. What to do about them is a social choice: reduce emissions, adapt infrastructure, protect coastlines, change agriculture, or argue about who should pay. Science can tell you how the greenhouse effect works and what has already changed. It cannot make the political and ethical decisions for you.',
    },
  ],
  connections: [
    'Physics: the greenhouse effect is about how infrared radiation is absorbed and re-radiated by gases.',
    'Chemistry: carbon dioxide, methane, nitrous oxide and ocean acidification connect atmospheric chemistry to seawater.',
    'Biology: warming shifts habitats, growing seasons and the timing of life cycles.',
    'Economics and policy: emissions, energy systems and adaptation are collective choices built on the physical evidence.',
  ],
  uncertainty:
    'The evidence that Earth is warming and that human greenhouse gas emissions are the principal cause is established across independent measurements. The exact size and regional pattern of future change remain uncertain because they depend on emissions, feedbacks and how the climate system responds.',
  career:
    'Climate scientists, glaciologists, oceanographers, atmospheric chemists and data analysts collect and check the evidence. Engineers, planners, farmers and policy analysts use it to prepare for risks and reduce emissions.',
  sources: [
    {
      label: 'NASA Science, "Evidence"',
      url: 'https://science.nasa.gov/climate-change/evidence/',
    },
    {
      label: 'NASA Science, "The Causes of Climate Change"',
      url: 'https://science.nasa.gov/climate-change/causes/',
    },
    {
      label: "Intergovernmental Panel on Climate Change: AR6 Synthesis Report Headline Statements",
      url: "https://www.ipcc.ch/report/ar6/syr/resources/spm-headline-statements/",
    },
  ],
};

export default lesson;
