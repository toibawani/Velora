export const BIOLOGY_FOOD_CHAINS = {
  id: 'extra-food-chains',
  title: 'Food Chains & Webs',
  intro: 'Who eats whom: the energy pathways that structure every ecosystem.',
  topics: [
    {
      id: 'food-chains',
      title: 'Food Chains & Webs',
      kicker: 'The pathways of energy',
      minutes: 15,
      reviewed: false,
      story:
        'In 1927 a young British ecologist named Charles Elton published Animal Ecology and introduced the food chain — the idea that organisms are linked by who eats whom, forming a chain from plants to herbivores to carnivores. It was a deceptively simple idea that transformed ecology: it showed that ecosystems are structured by energy flow, not just by species lists. Elton also introduced the pyramid of numbers — the observation that there are always more plants than herbivores, more herbivores than carnivores — which turned out to be a consequence of the [[metabolic|metabolism]] losses at each step. The food chain concept is now the foundation of ecosystem ecology, conservation biology and even agriculture.',
      sections: [
        {
          heading: 'The food chain concept',
          body:
            'A food chain is a linear sequence of organisms where each eats the one below it: grass → grasshopper → bird → hawk. The chain starts with producers — organisms that make their own food through photosynthesis (plants, algae) or chemosynthesis (some bacteria at deep-sea vents). Primary consumers — herbivores — eat producers. Secondary consumers — carnivores that eat herbivores — come next. Tertiary consumers eat secondary consumers, and apex predators sit at the top with nothing above them. Each step is a trophic level — "trophic" means feeding. Food chains are simple models, but real ecosystems are more complex: most organisms eat multiple things and are eaten by multiple things, forming food webs rather than chains. The chain is the idealisation; the web is the reality. Every [[species]] sits at multiple trophic levels simultaneously — a bear eats salmon (a secondary consumer) but also berries (a producer), making it both carnivore and herbivore depending on the meal.',
        },
        {
          heading: 'The pyramid of numbers',
          body:
            'Elton observed that ecosystems have more individuals at lower trophic levels — more plants than herbivores, more herbivores than carnivores. This is the pyramid of numbers, and it reflects the energy losses at each step. But it is not always a perfect pyramid: a single oak tree supports thousands of insects, so the number of individuals can be higher at higher trophic levels in some cases. The more reliable pyramid is the pyramid of biomass — the total mass of organisms at each level — which almost always decreases upward because energy is lost as heat at each step. And the pyramid of energy — the energy flow through each level — is the most fundamental: about 10% of the energy at one level is available to the next, so the top of the pyramid is always narrow.',
        },
        {
          heading: 'The 10% rule and its consequences',
          body:
            'The 10% rule — that only about 10% of energy transfers between trophic levels — is one of ecology\'s most important (and most approximate) principles. It arises because most energy is lost as heat through [[metabolism]], used for movement and maintenance, or excreted as waste. The rule explains several patterns: why food chains are short (3-5 levels max — after that, too little energy remains), why apex predators are rare (there is not enough energy to support many), why [[endotherms|endotherm]]s need more food than [[ectotherms|ectotherm]]s (warm-blooded animals lose more energy as heat), and why human diets matter — eating lower on the food chain (plants rather than meat) is more energy-efficient. The rule is approximate — actual transfer efficiency varies from 5% to 20% — but the principle holds: energy is lost at every step.',
        },
        {
          heading: 'Food webs: the real structure',
          body:
            'Real ecosystems are not chains but webs — networks where each organism eats and is eaten by multiple others. A grasshopper eats grass but is eaten by birds, spiders, lizards and mice. A hawk eats mice and birds but is also eaten by nothing (apex predator). This web structure provides stability: if one food source fails, organisms can switch to others; if one predator disappears, prey populations are held in check by others. The complexity of the web is a measure of the ecosystem\'s resilience — simple webs (Arctic, early successional habitats) are fragile; complex webs (tropical rainforests) are robust. Food webs also reveal indirect effects: wolves in Yellowstone reduced elk populations, which allowed willows to recover, which stabilised riverbanks — a trophic cascade showing how removing one node can reshape the entire web.',
        },
        {
          heading: 'Decomposers and detritivores',
          body:
            'Food chains do not end at apex predators — they continue through decomposition. When organisms die, decomposers — bacteria and fungi — break down their tissues, releasing nutrients back into the environment. Detritivores — earthworms, woodlice, dung beetles — consume dead organic matter directly. These organisms form the detrital food chain — a parallel pathway that recycles nutrients rather than transferring energy upward. Decomposers are the ecosystem\'s recyclers: without them, dead matter would accumulate and nutrients would be locked away. They also close the nutrient cycles — carbon, nitrogen, phosphorus return to the soil and water, making them available for the next generation of producers. The detrital pathway often processes more energy than the grazing pathway — in many forests, most energy flows through decomposers rather than through herbivores.',
        },
        {
          heading: 'Food chains and human impact',
          body:
            'Human activities have dramatically altered food chains. Overfishing has removed apex predators from marine ecosystems, causing trophic cascades — jellyfish blooms, algae overgrowth, ecosystem shifts. Agriculture has simplified food webs — monocultures support fewer species, require more inputs, and are more vulnerable to pests and disease. Invasive species disrupt food chains — introduced predators like cane toads in Australia or lionfish in the Caribbean have decimated native prey. Pollution bioaccumulates up food chains — mercury concentrates in predatory fish, pesticides concentrate in birds of prey. Understanding food chains is essential for conservation: protecting apex predators maintains ecosystem structure, restoring keystone species can reverse trophic cascades, and sustainable harvesting requires knowing where a species sits in the web.',
        },
      ],
      connections: [
        'Food chains are linear models; food webs are the real networks.',
        'The 10% rule explains short chains and rare apex predators.',
        'Decomposers recycle nutrients in the detrital pathway.',
        'Trophic cascades show how removing one species reshapes the web.',
      ],
      uncertainty:
        'The exact efficiency of energy transfer varies widely between ecosystems and trophic levels, and the mechanisms of trophic cascades — when they occur and when they do not — are still being studied. What is clear is that food webs are [[evolutionary|evolution]]ary products: [[predator]] and [[prey]] have shaped each other\'s [[adaptations|adaptation]]s over millions of years, producing the intricate networks we see today. The long-term effects of climate change on food web structure are an active research area.',
      career:
        'Ecologists, conservation biologists, fisheries scientists and agricultural researchers study food chains — from managing fish stocks to designing sustainable agriculture to predicting ecosystem responses to climate change. The food web framework also underlies conservation thinking: protecting a [[species]] means protecting its position in the web — its food sources, its predators, and the [[habitat]] that supports the whole chain. Food web ecology has also entered agriculture: agroecological farming designs farms as ecosystems rather than factories — polycultures instead of monocultures, beneficial insects instead of pesticides, soil biology instead of synthetic fertiliser — recognising that the same energy flows and nutrient cycles that structure wild ecosystems can be harnessed to grow food sustainably. The food chain is thus both a description of nature and a prescription for agriculture — the oldest human technology is, at root, the management of trophic levels. Whether in a rainforest, a farm field or an ocean, the food web remains the master diagram of ecology — the map that shows how energy moves, how [[species]] depend on each other, and how the whole system stays alive.',
      sources: [
        { label: 'Wikipedia, "Food chain"', url: 'https://en.wikipedia.org/wiki/Food_chain' },
        { label: 'Wikipedia, "Food web"', url: 'https://en.wikipedia.org/wiki/Food_web' },
        { label: 'Wikipedia, "Trophic level"', url: 'https://en.wikipedia.org/wiki/Trophic_level' },
        { label: 'Wikipedia, "Trophic cascade"', url: 'https://en.wikipedia.org/wiki/Trophic_cascade' },
      ],
    },
  ],
};
