export const HUMAN_PHYSIOLOGY = {
  id: 'extra-human-physiology',
  title: 'Human Physiology',
  intro: 'How the human body works: the integrated physiology of a warm-blooded, bipedal, big-brained animal.',
  topics: [
    {
      id: 'physiology',
      title: 'Human Physiology',
      kicker: 'The body in operation',
      minutes: 15,
      reviewed: false,
      story:
        'A human body at rest is running about 37 trillion cells, each performing thousands of chemical reactions per second, while maintaining a temperature of 37 degrees Celsius, a blood pH of 7.4 and a blood sugar level that stays within a narrow band whether you are asleep or running a marathon. This is [[homeostasis]] — the body\'s ability to hold its internal environment constant despite constant external change. Human physiology is the study of how this works: how the [[organ systems|organ system]] coordinate to deliver oxygen, nutrients and energy, how the [[nervous system|nervous system]] and [[endocrine systems|endocrine system]] act as the control network, and how [[metabolism]] converts food into the work of staying alive.',
      sections: [
        {
          heading: 'Homeostasis: the body\'s control system',
          body:
            'Every physiological process is governed by feedback. A sensor detects a change — blood sugar rising, temperature falling, oxygen dropping — a control centre compares it to a set point, and an effector corrects it. This is negative feedback: the response opposes the change. When blood sugar rises after a meal, the pancreas releases [[insulin]], which tells cells to absorb glucose and the liver to store it; when sugar falls, glucagon triggers release. When temperature rises, sweat glands activate and blood vessels dilate; when it falls, shivering begins and vessels constrict. Positive feedback exists too — but only where runaway is wanted: oxytocin during labour, blood clotting during injury. The system is hierarchical — the hypothalamus and brainstem set broad goals, organs execute them, and cells do the chemistry. [[Homeostasis]] is not perfect — it drifts with age, disease and stress — but it is the reason a human can survive from the Arctic to the Sahara.',
        },
        {
          heading: 'Metabolism and energy',
          body:
            'Human [[metabolism]] is the sum of all chemical reactions that build, break down and store energy and molecules. The body runs on ATP — adenosine triphosphate — a molecule that stores energy in its phosphate bonds and releases it when broken. Every cell produces ATP through cellular respiration: glucose + oxygen → CO2 + water + ATP. The body\'s energy budget has three components: basal metabolic rate (energy to stay alive at rest — roughly 60-75% of total), physical activity (10-30%), and food digestion (the thermic effect of feeding, ~10%). Metabolic rate varies with body size, age, sex, temperature and thyroid hormone. Humans are unusual among primates in our high brain-to-body energy ratio — the brain consumes about 20% of resting energy despite being 2% of body mass, a cost paid for by shorter guts and more efficient digestion.',
        },
        {
          heading: 'The circulatory system',
          body:
            'The heart beats about 100,000 times a day, pumping roughly 7,500 litres of blood through a network of vessels over 100,000 kilometres long. Blood is a [[tissue]] — plasma carrying red cells (which carry oxygen via haemoglobin), white cells (which fight infection) and platelets (which clot). The system is double: pulmonary circulation sends blood to the lungs to pick up oxygen and drop carbon dioxide; systemic circulation sends it to the body. Arteries carry blood away from the heart under high pressure; veins return it under low pressure; capillaries — the smallest vessels — are where exchange actually happens. Blood pressure is the force of that flow; hypertension (sustained high pressure) damages vessels over decades and is a leading cause of heart disease and stroke. The circulatory system is the body\'s logistics network — everything else depends on it.',
        },
        {
          heading: 'The respiratory system',
          body:
            'Breathing is mostly automatic, controlled by the brainstem in response to blood CO2 levels — you breathe to keep CO2 in range, not primarily for oxygen. Air enters through the nose or mouth, travels the trachea, and branches through bronchi into bronchioles ending in alveoli — tiny air sacs where gas exchange happens. Each alveolus is wrapped in capillaries; oxygen diffuses into blood, CO2 diffuses out. The lungs have about 300-500 million alveoli with a total surface area of roughly 70 square metres — the size of a tennis court — folded into the chest cavity. The diaphragm, a dome-shaped [[muscle]], does most of the work: it contracts and flattens to draw air in, relaxes to push it out. Respiratory rate, depth and pattern change with exercise, sleep, altitude and disease. The system is astonishingly efficient but also fragile — smoking, pollution and infection can damage the delicate alveolar walls irreversibly.',
        },
        {
          heading: 'Digestion and nutrition',
          body:
            'The digestive system converts food into molecules the body can use. Mechanical breakdown starts in the mouth — teeth grind, saliva begins starch digestion. The stomach churns food into chyme with acid and pepsin. The small intestine — about 6 metres long — is where most absorption happens: bile from the liver emulsifies fats, pancreatic enzymes break down proteins and carbohydrates, and the finger-like villi provide enormous surface area for nutrients to enter the bloodstream. The large intestine absorbs water and forms faeces. The liver — the body\'s largest internal organ — performs hundreds of functions: detoxification, bile production, glycogen storage, protein synthesis, vitamin storage. The pancreas produces insulin and digestive enzymes. Digestion is [[metabolism]] in action — the body literally taking apart food to rebuild itself.',
        },
        {
          heading: 'Integration: how the systems work together',
          body:
            'No organ system works alone. Exercise shows the integration: muscles demand more oxygen, so breathing rate rises; the heart pumps faster to deliver it; blood vessels dilate in working muscles and constrict elsewhere; the nervous system coordinates movement; hormones like adrenaline mobilise energy stores. Digestion similarly requires coordination: eating triggers saliva, stomach acid, pancreatic enzymes, bile release, intestinal motility and blood flow to the gut — all triggered by sight, smell and the first bite. The [[hormone|endocrine system]] provides the slower coordination — insulin managing glucose, thyroid hormone setting metabolic rate, cortisol managing stress. The nervous system provides fast coordination — reflexes, movement, attention. Health is not the function of any single system but the integration of all of them: a heart attack is a circulatory failure, but the damage cascades through every system it starves. The same is true in reverse: kidney failure disrupts blood chemistry, which disrupts heart rhythm, which disrupts brain perfusion. Physiology is the study of these cascades — of how one system\'s failure becomes another\'s crisis, and how the body\'s redundancies sometimes compensate and sometimes do not. Every medical specialty is, at root, applied physiology: cardiology is circulatory control, endocrinology is hormonal feedback, pulmonology is gas exchange, nephrology is fluid and electrolyte balance. The same feedback loops that keep a healthy body stable are the ones whose failure produces disease. Physiology is also the basis of every clinical measurement — blood pressure, heart rate, oxygen saturation, body temperature — each a readout of how well the feedback systems are holding the internal sea steady. In the end it is the study of how a temporary arrangement of atoms maintains itself long enough to think, move and reproduce — and how that arrangement fails.',
        },
      ],
      connections: [
        'Homeostasis keeps internal chemistry stable through feedback loops.',
        'Metabolism converts food into ATP — the energy currency of the cell.',
        'Circulation, respiration and digestion are interdependent logistics.',
        'The nervous and endocrine systems coordinate everything.',
      ],
      uncertainty:
        'The degree to which physiology is genetically fixed versus environmentally plastic varies enormously between traits, and the mechanisms of homeostatic drift with age — why set points shift over decades — are still being mapped. Individual variation in metabolic rate and hormone response is larger than textbooks suggest.',
      career:
        'Physiologists, physicians, exercise scientists, dietitians and biomedical researchers study human physiology — from understanding disease to optimising athletic performance to designing drugs that target specific feedback loops.',
      sources: [
        { label: 'Wikipedia, "Human physiology"', url: 'https://en.wikipedia.org/wiki/Human_physiology' },
        { label: 'Wikipedia, "Homeostasis"', url: 'https://en.wikipedia.org/wiki/Homeostasis' },
        { label: 'Wikipedia, "Metabolism"', url: 'https://en.wikipedia.org/wiki/Metabolism' },
        { label: 'Wikipedia, "Circulatory system"', url: 'https://en.wikipedia.org/wiki/Circulatory_system' },
      ],
    },
  ],
};
