export const BIOLOGY_PLANT_PHYSIOLOGY = {
  id: 'extra-plant-physiology',
  title: 'Plant Physiology',
  intro: 'How plants make food, move water, and respond to their world without a brain.',
  topics: [
    {
      id: 'plant-physiology',
      title: 'Plant Physiology',
      kicker: 'The chemistry of being a plant',
      minutes: 15,
      reviewed: false,
      story:
        'In 1771, a priest named Joseph Priestley sealed a mouse and a sprig of mint in a jar with a burning candle. The candle went out; the mouse would have suffocated — except the mint kept producing something that revived the air, and the mouse survived. Priestley had discovered photosynthesis without knowing it: plants take in carbon dioxide and give out oxygen, and that exchange is the reason animals can breathe. His experiment, crude as it was, established the foundational fact of plant physiology — that plants are not passive scenery but active chemical engines that transform the atmosphere itself — and made possible every breath of oxygen we have ever taken.',
      sections: [
        {
          heading: 'Photosynthesis: the core process',
          body:
            'Photosynthesis converts light energy into chemical energy. In two stages — the light-dependent reactions in the thylakoid membranes and the Calvin cycle in the stroma — a plant splits water, captures CO2, and produces glucose and oxygen. The light reactions use chlorophyll to capture photons and generate ATP and NADPH, the energy currency and electron carrier of the cell. The Calvin cycle uses that energy to fix carbon into sugar. The overall equation is deceptively simple: 6CO2 + 6H2O + light → C6H12O6 + 6O2. But the machinery inside is one of evolution\'s most elegant solutions, involving hundreds of proteins arranged in photosystems that split water and shuttle electrons with quantum efficiency — and it runs on energy that has travelled 150 million kilometres from the Sun — the most remote power source any organism uses.',
        },
        {
          heading: 'How water moves',
          body:
            'Water travels from roots to leaves through the [[xylem]], and the force is [[transpiration]] — evaporation from leaf pores. As water evaporates, it pulls the column of water in the xylem upward, like a syringe being pulled from the top. The column stays intact because water molecules stick to each other (cohesion) and to the xylem walls (adhesion). This is why a thirty-metre tree can lift water without a pump: the energy comes from the sun, not from the plant. The process is astonishingly efficient — a large oak can transpire hundreds of litres of water a day, most of which is just passing through to the atmosphere.',
        },
        {
          heading: 'Sugar transport: phloem',
          body:
            'Sugar made in leaves travels downward through the [[phloem]] by a process called translocation — the plant\'s equivalent of a circulatory system, except the "blood" is sugar water and the pump is osmotic pressure rather than a heart. The mechanism is pressure flow: sugars are loaded into phloem cells by active transport, raising the pressure inside; water follows by osmosis; the resulting pressure gradient pushes the sugar solution toward roots, stems and fruits where it is unloaded. This is why aphids can tap into phloem with their stylets and drink pure sugar water — they are literally sipping the plant\'s bloodstream. The flow can go in either direction depending on where the sugar is needed: from leaves to fruit in summer, from leaves to roots in autumn — and even from old leaves back into the stem as the season turns.',
        },
        {
          heading: 'Plant hormones and responses',
          body:
            'Plants have no nerves or brain, but they respond to their environment through hormones — chemical signals that coordinate growth and development. [[auxin]] controls cell elongation and phototropism (bending toward light); [[gibberellin]] promotes stem growth and seed germination; [[ethylene]] ripens fruit and triggers leaf fall; [[abscisic acid]] promotes dormancy and drought response; cytokinin promotes cell division. No single hormone acts alone: auxin and cytokinin together determine whether a bud grows or stays dormant, and the ratios between them — not their absolute levels — often matter more than the levels themselves. These hormones interact in networks — auxin and cytokinin together control branching, for instance — and they allow plants to respond to light, gravity, touch and stress without a nervous system. The Venus flytrap\'s response to touch is mediated by electrical signals and calcium waves, mechanisms convergent with animal nervous systems — a plant "nervous system" built from the same ionic toolkit — proof that complex behaviour does not require a brain — only chemistry, physics and time.',
        },
        {
          heading: 'The C4 and CAM solutions',
          body:
            'The standard photosynthetic pathway — C3 — works well in cool, moist conditions but wastes energy in heat and drought because the enzyme RuBisCO grabs oxygen instead of CO2 when temperatures rise. Two alternative [[photosynthetic|photosynthesis]] pathways evolved to fix this. C4 plants, like maize and sugarcane, first fix carbon into a four-carbon compound in mesophyll cells, then release it in bundle-sheath cells where RuBisCO works — a spatial separation that concentrates CO2 and suppresses photorespiration. CAM plants, like cacti and pineapples, separate the processes in time: stomata open at night to take in CO2, which is stored as malic acid, then released to the Calvin cycle during the day when stomata are closed. Both are solutions to the same problem — getting enough carbon without losing too much water — and both evolved independently multiple times, which is why they are textbook examples of convergent evolution — the same solution discovered independently by unrelated lineages facing the same heat and drought.',
        },
        {
          heading: 'Nutrients and mineral nutrition',
          body:
            'Plants need more than light, water and CO2. They require seventeen essential mineral elements: macronutrients like nitrogen, phosphorus and potassium in large amounts, and micronutrients like iron, zinc and boron in trace amounts. Nitrogen is the most limiting — it is needed for proteins and chlorophyll but is often scarce in soil, which is why farmers add fertiliser and why legumes form root nodules with nitrogen-fixing bacteria. Potassium regulates water balance and enzyme activity; phosphorus is part of DNA and ATP; calcium builds cell walls. Deficiencies produce characteristic symptoms — yellowing leaves for nitrogen, purple tints for phosphorus — which is why plant pathology is partly a chemistry problem. The same elements that limit wild plants limit crops, and fertiliser has been the single most important input in the history of agriculture — and also its largest environmental cost, since excess nitrogen and phosphorus run off into waterways and create dead zones.',
        },
        {
          heading: 'Stress responses',
          body:
            'Plants cannot move, so they must tolerate what comes. Drought triggers abscisic acid, which closes stomata and slows growth. Salt stress — common in coastal and irrigated soils — causes ion toxicity that plants counter with ion transporters and compatible solutes. Heat stress denatures proteins, and plants respond by producing heat-shock proteins that protect cellular machinery. Cold stress can freeze water inside cells, and plants use antifreeze proteins and change membrane composition to survive temperatures that would kill most animals. Pathogen attack triggers a systemic acquired resistance — a kind of plant immune memory — the plant "remembers" the attack and responds faster next time — mediated by salicylic acid, the same compound related to aspirin. These responses are not conscious, but they are sophisticated enough to make plants remarkably resilient — a single stressed leaf can trigger defensive compounds throughout the whole plant within hours.',
        },
      ],
      connections: [
        'Photosynthesis links plants to the atmosphere and food webs.',
        'Transpiration connects plant physiology to climate.',
        'Plant hormones coordinate growth without a nervous system.',
        'Stress responses reveal how plants survive without mobility.',
      ],
      uncertainty:
        'The signalling networks that coordinate plant responses are only partly mapped. How plants "decide" when to flower, when to shed leaves, or when to die is still being worked out at the molecular level.',
      career:
        'Plant physiologists work in agriculture, climate science, and biotechnology — improving crop yields, developing drought-resistant varieties, and understanding how plants respond to environmental change.',
      sources: [
        { label: 'Wikipedia, "Photosynthesis"', url: 'https://en.wikipedia.org/wiki/Photosynthesis' },
        { label: 'Wikipedia, "Transpiration"', url: 'https://en.wikipedia.org/wiki/Transpiration' },
        { label: 'Wikipedia, "Plant hormone"', url: 'https://en.wikipedia.org/wiki/Plant_hormone' },
        { label: 'Wikipedia, "Joseph Priestley and photosynthesis"', url: 'https://en.wikipedia.org/wiki/Joseph_Priestley' },
      ],
    },
  ],
};
