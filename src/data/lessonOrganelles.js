export const BIOLOGY_ORGANELLES = {
  id: 'extra-organelles',
  title: 'Organelles',
  intro: 'The specialised structures inside a cell: how each organelle does its job.',
  topics: [
    {
      id: 'organelles',
      title: 'Organelles',
      kicker: 'The factories inside the cell',
      minutes: 15,
      reviewed: false,
      story:
        'In 1898 a student of Camillo Golgi noticed dark-staining structures near the nucleus of nerve cells — he called them the "internal apparatus" and later the Golgi apparatus. He had discovered one of the cell\'s most important organelles without realising it. Organelles — the specialised structures inside eukaryotic cells — were once invisible, discovered only through stains, electron microscopy and biochemical fractionation. Each organelle has a specific function: the nucleus controls the cell, the endoplasmic reticulum folds proteins, the Golgi packages them, mitochondria produce energy, lysosomes digest waste. Together they turn the cell from a bag of chemicals into a coordinated factory — the smallest unit of life that can maintain itself, reproduce and evolve.',
      sections: [
        {
          heading: 'The nucleus: the control centre',
          body:
            'The nucleus is the largest organelle in most eukaryotic cells — a membrane-bound compartment that contains the cell\'s DNA. It is surrounded by a double membrane (the nuclear envelope) with pores that regulate what enters and exits. Inside, DNA is organised into chromosomes — long molecules of DNA wrapped around proteins called histones. The nucleus controls the cell by regulating gene expression: it transcribes DNA into messenger RNA, which exits through the nuclear pores to be translated into proteins by ribosomes. The nucleolus — a dense region inside the nucleus — produces ribosomal RNA and assembles ribosomes. The nucleus is not just a storage vault for DNA — it is the cell\'s command centre, deciding which genes are turned on, which proteins are made, and when the cell grows, divides or dies.',
        },
        {
          heading: 'The endoplasmic reticulum: the folding factory',
          body:
            'The endoplasmic reticulum (ER) is a network of membranes continuous with the nuclear envelope. It comes in two forms: rough ER (studded with ribosomes) and smooth ER (no ribosomes). Rough ER synthesises proteins — ribosomes attached to its surface produce proteins that are inserted into the ER membrane or released into its lumen (the internal space). The ER folds and modifies these proteins — adding sugar molecules, checking for errors — before sending them to the Golgi apparatus. Smooth ER synthesises lipids (fats, steroids) and detoxifies harmful substances — it is especially abundant in liver cells, which process drugs and toxins. The ER is thus a dual-purpose organelle: rough ER makes proteins, smooth ER makes lipids and cleans up. Its extensive membrane network gives the cell a large surface area for these synthetic activities.',
        },
        {
          heading: 'The Golgi apparatus: the packaging centre',
          body:
            'The Golgi apparatus — named after Camillo Golgi, who discovered it in 1898 — is a stack of flattened, membrane-bound compartments called cisternae. It receives proteins and lipids from the ER, modifies them further (adding sugars, phosphate groups), sorts them by destination, and packages them into vesicles for transport. Proteins destined for secretion are packaged into vesicles that fuse with the cell membrane and release their contents outside the cell; proteins destined for other organelles are packaged into vesicles that deliver them to the right location; proteins destined for the membrane itself are inserted into the membrane. The Golgi is thus the cell\'s post office — it receives, processes, sorts and ships the cell\'s products. Without it, proteins would accumulate in the ER and the cell would be unable to secrete, communicate or maintain its membrane.',
        },
        {
          heading: 'Mitochondria: the powerhouses',
          body:
            'Mitochondria are the cell\'s energy producers — they generate ATP (adenosine triphosphate), the molecule that powers cellular work. Each mitochondrion has a double membrane: the outer membrane is smooth, the inner membrane is folded into cristae (increasing surface area for energy production). Inside is the matrix, where the Krebs cycle (citric acid cycle) occurs; on the inner membrane, the electron transport chain produces ATP through oxidative phosphorylation. Mitochondria have their own DNA and ribosomes — evidence of their endosymbiotic origin from ancient bacteria. They are not static organelles: they fuse, divide and move within the cell, and their number varies with the cell\'s energy demands — muscle cells have thousands, while skin cells have few. Mitochondrial dysfunction is linked to many diseases — neurodegeneration, metabolic disorders, ageing — making them a major focus of medical research.',
        },
        {
          heading: 'Lysosomes and peroxisomes: the cleanup crew',
          body:
            'Lysosomes are membrane-bound organelles containing digestive enzymes — they break down waste materials, worn-out organelles and engulfed pathogens through autophagy ("self-eating") and phagocytosis ("cell-eating"). Lysosomes maintain an acidic interior (pH ~4.5-5) that activates their enzymes; if the membrane ruptures, the enzymes would digest the cell itself — which is why lysosomal storage diseases (where enzymes are missing or defective) cause severe damage. Peroxisomes are smaller organelles that contain enzymes for breaking down fatty acids and detoxifying hydrogen peroxide — they are especially abundant in liver and kidney cells. Together, lysosomes and peroxisomes are the cell\'s cleanup crew — they maintain cellular hygiene by recycling worn-out components and neutralising toxins. Without them, waste would accumulate and the cell would choke on its own debris.',
        },
        {
          heading: 'Ribosomes and other structures',
          body:
            'Ribosomes are the cell\'s protein factories — tiny particles of RNA and protein that translate messenger RNA into proteins. They are not membrane-bound organelles but are essential structures: free ribosomes in the cytoplasm make proteins for internal use, while bound ribosomes on the rough ER make proteins for export or membrane insertion. Other structures include the cytoskeleton (microtubules, microfilaments, intermediate filaments — providing shape and movement), centrioles (organising microtubules during cell division), cilia and flagella (whip-like structures for movement), and vacuoles (membrane-bound sacs for storage — large in plant cells for water and nutrients, small in animal cells). Each structure has a specific role, and their coordination is what makes the cell a functional unit rather than a collection of parts.',
        },
      ],
      connections: [
        'The nucleus controls gene expression and protein production.',
        'The ER folds proteins; the Golgi packages and ships them.',
        'Mitochondria produce ATP through oxidative phosphorylation.',
        'Lysosomes and peroxisomes maintain cellular hygiene.',
      ],
      uncertainty:
        'The exact mechanisms of organelle biogenesis — how new organelles are formed — are still being studied, and the roles of some organelles (like peroxisomes) in disease are not fully understood. The coordination between organelles — how they communicate and respond to cellular stress — is an active research area.',
      career:
        'Cell biologists, molecular biologists and medical researchers study organelles — from understanding organelle function to developing treatments for lysosomal and mitochondrial diseases to investigating organelle dynamics in cancer.',
      sources: [
        { label: 'Wikipedia, "Organelle"', url: 'https://en.wikipedia.org/wiki/Organelle' },
        { label: 'Wikipedia, "Mitochondrion"', url: 'https://en.wikipedia.org/wiki/Mitochondrion' },
        { label: 'Wikipedia, "Endoplasmic reticulum"', url: 'https://en.wikipedia.org/wiki/Endoplasmic_reticulum' },
        { label: 'Wikipedia, "Golgi apparatus"', url: 'https://en.wikipedia.org/wiki/Golgi_apparatus' },
      ],
    },
  ],
};
