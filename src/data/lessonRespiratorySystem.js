export const HUMAN_RESPIRATORY_SYSTEM = {
  id: 'extra-respiratory-system',
  title: 'Respiratory System',
  intro: 'The gas exchange engine: how lungs turn air into the oxygen every cell needs.',
  topics: [
    {
      id: 'respiratory-system',
      title: 'Respiratory System',
      kicker: 'The engine of breathing',
      minutes: 15,
      reviewed: false,
      story:
        'You breathe about 20,000 times a day — roughly 10 million litres of air over a lifetime — and most of it is automatic. The respiratory system is the only [[organ system]] that interfaces directly with the outside world on every breath, bringing oxygen in and expelling carbon dioxide, the waste product of [[metabolism]]. Every cell in the body depends on this delivery — without oxygen, [[metabolism]] stops within minutes. It is also the system most exposed to damage: every pollutant, pathogen and irritant in the air passes through it first. Yet it is remarkably efficient — the lungs extract about 25% of the oxygen in each breath, compared to a fraction of a percent in most vertebrates.',
      sections: [
        {
          heading: 'The anatomy of breathing',
          body:
            'Air enters through the nose or mouth — the nose filters, warms and humidifies it through hairs and mucous membranes. It travels down the trachea (windpipe), a tube reinforced with C-shaped cartilage rings that keeps it open, then branches into two bronchi — one to each lung. The bronchi divide into smaller bronchioles, ending in clusters of tiny air sacs called alveoli. Each lung contains about 300-500 million alveoli, giving the lungs a total surface area of roughly 70 square metres — the size of a tennis court — folded into the chest cavity. The alveoli are wrapped in capillaries; this is where gas exchange happens. Surrounding the lungs is the pleura — a double membrane that reduces friction during breathing — and the diaphragm, a dome-shaped [[muscle]] that does most of the work — the only skeletal muscle that contracts continuously throughout life.',
        },
        {
          heading: 'The mechanics of breathing',
          body:
            'Breathing is a mechanical pump driven by the diaphragm and intercostal muscles between the ribs. When the diaphragm contracts, it flattens and moves downward; the intercostal muscles lift the ribs up and out. Both actions increase chest volume, creating negative pressure that draws air in — inspiration. When the muscles relax, the chest recoils, pressure rises, and air is pushed out — expiration. Quiet breathing is mostly passive: exhaling requires no muscle effort, just elastic recoil. Forced breathing — during exercise or distress — recruits accessory muscles in the neck, shoulders and abdomen. The mechanics are so reliable that they continue during sleep, anaesthesia and even coma — controlled by the brainstem\'s respiratory centres — part of the [[nervous system]], which monitor blood CO2 levels and adjust rate and depth accordingly.',
        },
        {
          heading: 'Gas exchange at the alveoli',
          body:
            'Gas exchange happens by diffusion — molecules moving from high to low concentration across the alveolar-capillary membrane. The membrane is extremely thin — about 0.5 micrometres — and moist, allowing oxygen to dissolve and diffuse into the blood while carbon dioxide diffuses out. The blood arriving at the lungs is oxygen-poor and CO2-rich; after passing through the alveolar capillaries it is oxygen-rich and CO2-poor. This blood then travels to the heart and out to the body. The efficiency depends on surface area, membrane thinness and blood flow matching — all three are maximised in the lungs but can be compromised by disease: emphysema destroys alveolar walls, reducing surface area; pneumonia fills alveoli with fluid, blocking diffusion; pulmonary fibrosis thickens the membrane, slowing exchange.',
        },
        {
          heading: 'Oxygen transport and the Bohr effect',
          body:
            'Oxygen does not dissolve well in blood plasma — only about 1.5% of the oxygen carried is dissolved; the rest is bound to haemoglobin in red blood cells. Haemoglobin is a protein with four iron-containing heme groups, each binding one oxygen molecule — so one haemoglobin carries four oxygens. The binding is cooperative and reversible: haemoglobin picks up oxygen in the lungs (high oxygen, low CO2) and releases it in tissues (low oxygen, high CO2). This is the Bohr effect — CO2 and acidity reduce haemoglobin\'s oxygen affinity, so oxygen is released exactly where metabolism is highest. Carbon dioxide is transported differently: about 70% as bicarbonate ions (CO2 + water → carbonic acid → bicarbonate + H+), 23% bound to haemoglobin, 7% dissolved. The bicarbonate system is also the blood\'s main pH buffer.',
        },
        {
          heading: 'Control of breathing',
          body:
            'Breathing is unusual among [[organ systems|organ system]] in that it has both automatic and voluntary control. The automatic control is in the brainstem — the medulla oblongata and pons contain respiratory centres that monitor blood CO2 (via pH of cerebrospinal fluid), oxygen and lung stretch. When CO2 rises, the centres increase breathing rate and depth to blow off excess; when it falls, breathing slows. This is why holding your breath eventually forces you to breathe — not from lack of oxygen but from CO2 buildup. The voluntary control is in the cortex — you can override the automatic system to speak, sing, hold your breath or hyperventilate — but only for a limited time before CO2 forces a breath. The dual control explains both the reflexive gasping of a drowning person and the trained control of a free diver.',
        },
        {
          heading: 'Respiration across species',
          body:
            'Different animals solve gas exchange differently. Fish use gills — thin filaments where water flows past blood vessels, extracting oxygen dissolved in water (about 1% of air\'s oxygen concentration). Insects use tracheae — a network of tubes that deliver oxygen directly to cells, no blood needed. Birds have the most efficient system: air flows through their lungs in one direction during both inhalation and exhalation, with air sacs acting as bellows — this is why birds can fly at altitudes that would kill mammals. Some animals go further: the bar-headed goose\'s haemoglobin has a higher oxygen affinity than any other bird, letting it cross the Himalayas; the naked mole rat can survive 18 minutes without oxygen by switching to fructose metabolism. The human lung is impressive but not unique — it is one solution among many, shaped by our terrestrial, high-metabolism lifestyle. The lung\'s design reflects [[evolution]]\'s compromises: it is excellent for air breathing but terrible for water breathing — which is why drowning kills so fast, and why fish cannot simply walk onto land. The respiratory system also illustrates a general principle of [[evolution]]: structures are modified for their environment, not designed from scratch — the lung is a modified swim bladder, the diaphragm a modified muscle sheet, and every [[adaptation]] carries the history of its ancestors in its form. Respiratory failure is uniquely lethal because oxygen debt cannot be postponed — the brain dies within minutes without it — which is why ventilators, oxygen therapy and lung transplantation represent some of medicine\'s most dramatic interventions. Breathing is also the only physiological process that is both fully automatic and fully voluntary — you cannot choose to stop your heart, but you can hold your breath, and the struggle between those two controls is a window into how the [[nervous system]] prioritises survival over intention. Every breath is thus a negotiation between automatic reflex and conscious choice — and the fact that we can talk, sing and hold our breath at all is a measure of how much cortical control evolution has layered onto this ancient brainstem circuit.',
        },
      ],
      connections: [
        'The diaphragm does most of the work; exhaling is mostly passive.',
        'Alveoli provide massive surface area for diffusion.',
        'Haemoglobin carries oxygen; the Bohr effect targets delivery.',
        'Breathing is automatically controlled by CO2, voluntarily by cortex.',
      ],
      uncertainty:
        'The exact mechanisms of altitude acclimatisation — how the body senses and responds to low oxygen over days and weeks — are still being mapped, and the long-term consequences of air pollution on lung development are an active research area.',
      career:
        'Pulmonologists, respiratory therapists, anaesthesiologists and critical care specialists study the respiratory system — from asthma and COPD to mechanical ventilation to altitude medicine.',
      sources: [
        { label: 'Wikipedia, "Respiratory system"', url: 'https://en.wikipedia.org/wiki/Respiratory_system' },
        { label: 'Wikipedia, "Alveolus"', url: 'https://en.wikipedia.org/wiki/Alveolus' },
        { label: 'Wikipedia, "Haemoglobin"', url: 'https://en.wikipedia.org/wiki/Hemoglobin' },
        { label: 'Wikipedia, "Respiration (physiology)"', url: 'https://en.wikipedia.org/wiki/Respiration_(physiology)' },
      ],
    },
  ],
};
