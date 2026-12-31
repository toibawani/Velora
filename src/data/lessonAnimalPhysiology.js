export const BIOLOGY_ANIMAL_PHYSIOLOGY = {
  id: 'extra-animal-physiology',
  title: 'Animal Physiology',
  intro: 'How bodies stay alive: the chemistry and control systems that keep an animal running.',
  topics: [
    {
      id: 'animal-physiology',
      title: 'Animal Physiology',
      kicker: 'The operating system of a body',
      minutes: 15,
      reviewed: false,
      story:
        'Claude Bernard, a French physiologist working in the 1850s, kept noticing that the internal environment of animals stayed remarkably constant even when the outside world changed wildly. The temperature of a mammal\'s blood barely moved whether the animal was in a desert or a snowstorm. He called it the milieu intérieur — the internal sea — and argued it was the condition of free life: a body that could not regulate itself could not survive in a changing world. Walter Cannon later named the property [[homeostasis]] and showed it was achieved by feedback loops, not static balance. Physiology is the study of how all of this works — how an [[organism]] turns food, oxygen and water into motion, thought and reproduction while keeping its chemistry steady.',
      sections: [
        {
          heading: 'Homeostasis: stability through feedback',
          body:
            'Every animal is a chemical system that must stay within narrow limits to function. Blood pH must stay near 7.4; blood sugar must stay between roughly 70 and 110 milligrams per decilitre; body temperature in humans must stay near 37 degrees Celsius. Deviations are dangerous — a pH drop of a few tenths can kill. Homeostasis maintains these limits through negative feedback loops: a sensor detects a deviation, a control centre compares it to a set point, and an effector corrects it. When blood sugar rises, the pancreas releases [[insulin]]; when it falls, it releases glucagon. When temperature rises, sweat glands activate and blood vessels dilate, dumping heat through evaporation. When it falls, shivering [[muscle]] generates heat and blood vessels constrict to keep warm blood near the core. The loops are continuous and automatic — you do not decide to shiver, your hypothalamus does it for you.',
        },
        {
          heading: 'Metabolism: the energy budget',
          body:
            'All life runs on energy, and [[metabolism]] is the set of chemical reactions that capture, transform and spend it. Catabolic reactions break molecules down to release energy — glucose is oxidised to CO2 and water, releasing the energy stored in its bonds. Anabolic reactions use that energy to build molecules — proteins, fats, DNA. The sum of all these reactions is metabolism, and its baseline cost — the energy needed just to stay alive at rest — is the basal metabolic rate. Metabolic rate scales with body size in a predictable way: small animals have higher mass-specific metabolic rates because they lose heat faster. This is why a mouse eats constantly and a whale can go weeks between meals, and why [[endotherms|endotherm]] pay a huge energy cost for warm bodies while [[ectotherms|ectotherm]] spend almost nothing on temperature regulation.',
        },
        {
          heading: 'Thermoregulation: warm versus cold blood',
          body:
            'Temperature is the most obvious physiological divide in animals. [[endotherms|Endotherm]]s — mammals and birds — generate their own heat through metabolism, mostly in brown fat and shivering [[muscle]], and can stay active in freezing conditions. The cost is enormous — roughly ten times the energy of an ectotherm of the same size —: a human at rest burns most of their energy just staying warm. [[ectotherms|Ectotherm]]s — reptiles, amphibians, fish — let their body temperature follow the environment, basking in sun or hiding in shade to control it. Ectothermy is cheap — a lizard can survive on a fraction of the food a mammal needs — but it means activity shuts down when cold. Some animals straddle the line: tuna and some sharks are regionally endothermic, keeping muscles warm for sustained swimming; hibernating mammals drop their metabolic rate to near-zero. The choice between warm and cold blood is one of the deepest trade-offs in animal [[evolution]].',
        },
        {
          heading: 'The organ systems',
          body:
            'An animal body is a federation of [[organ system]]s, each handling one aspect of survival. The digestive system breaks food into molecules the body can absorb — from mouth to stomach to intestine. The circulatory system moves those molecules: blood carries oxygen from lungs to tissues and waste back. The respiratory system exchanges gases — oxygen in, carbon dioxide out. The nervous system coordinates everything: [[neurons|neuron]]s carry signals from sense organs to a central processor and back to [[muscle]] and glands. The endocrine system broadcasts slower chemical messages through [[hormones|hormone]]s — adrenaline for emergencies, insulin for fuel management, thyroid hormone for metabolic rate. The excretory system filters blood and expels nitrogenous waste. Each system depends on the others — a heart attack is a circulatory failure, but it cascades through every system it starves.',
        },
        {
          heading: 'Physiology across species',
          body:
            'The same physiological problems have many solutions. Fish extract oxygen from water through gills; air-breathers use lungs. Some snakes can go months between meals by slowing their metabolism; hummingbirds must eat every few minutes because their flight muscles demand constant fuel. The diving reflex lets seals and humans hold their breath for minutes by slowing the heart and shunting blood to the brain and heart. Camels concentrate urine to survive desert dehydration; kangaroo rats never drink water at all, making it metabolically from food. Each [[species]] is a different answer to the same questions — how to get oxygen, how to manage water, how to regulate temperature, how to fuel movement — and comparative physiology shows that the answers are constrained by physics and chemistry but flexible within those limits.',
        },
        {
          heading: 'Physiology and evolution',
          body:
            'Physiology is where [[evolution]] becomes visible in the body. The whale\'s flipper is a modified arm; the giraffe\'s long neck is an exaggerated vertebral column; the human appendix is a vestigial gut section. Physiological traits are [[adaptations|adaptation]] — the high haemoglobin of high-altitude populations, the lactose tolerance that evolved with dairying, the heat tolerance of desert peoples. But physiology also constrains evolution: you cannot evolve gills if your body plan routes air through lungs; you cannot evolve antifreeze proteins without the right biochemical machinery. Physiological limits — maximum body temperature, maximum metabolic rate, maximum dive depth — are the boundaries within which evolution operates. Studying physiology is therefore studying both what bodies can do and what they cannot become. The practical stakes are high: heart disease, diabetes and kidney failure are all failures of homeostatic control, and sports science, diving medicine and conservation biology all depend on understanding how physiology responds to stress, temperature, altitude and exertion. A whale that dives a kilometre, a camel that goes weeks without water and a human that runs a marathon are all running the same feedback loops at different scales. Physiology also explains limits: no animal can exceed certain metabolic rates, dive depths or temperature tolerances, and those ceilings are the walls that [[evolution]] bumps against when environments change. Understanding those walls — and the flexibility within them — is how physiologists predict which animals will cope with a hotter, faster-changing planet. That predictive power — from clinical medicine to conservation — is what makes physiology one of the most practical sciences in biology — from the clinic to the field, physiology translates the chemistry of life into predictions we can act on.',
        },
      ],
      connections: [
        'Homeostasis keeps internal chemistry stable through feedback loops.',
        'Metabolism sets the energy budget that constrains everything else.',
        'Endothermy buys activity at a high energy cost; ectothermy saves energy but limits activity.',
        'Organ systems are interdependent — failure cascades.',
      ],
      uncertainty:
        'The relative importance of hormonal versus neural control in different behaviours is still being mapped, and the degree to which physiology is genetically fixed versus environmentally plastic varies enormously between traits and species. Whether homeostasis is best understood as a set point or a range is also debated.',
      career:
        'Physiologists work in medicine, sports science, conservation and research — from understanding heart disease to designing diving equipment to tracking how climate change affects animal metabolism.',
      sources: [
        { label: 'Wikipedia, "Homeostasis"', url: 'https://en.wikipedia.org/wiki/Homeostasis' },
        { label: 'Wikipedia, "Metabolism"', url: 'https://en.wikipedia.org/wiki/Metabolism' },
        { label: 'Wikipedia, "Thermoregulation"', url: 'https://en.wikipedia.org/wiki/Thermoregulation' },
        { label: 'Wikipedia, "Comparative physiology"', url: 'https://en.wikipedia.org/wiki/Comparative_physiology' },
      ],
    },
  ],
};
