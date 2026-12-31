export const BIOLOGY_CELL_STRUCTURE = {
  id: 'extra-cell-structure',
  title: 'Cell Structure',
  intro: 'The basic unit of life: what every cell has, and why the details matter.',
  topics: [
    {
      id: 'cell-structure',
      title: 'Cell Structure',
      kicker: 'The architecture of life',
      minutes: 15,
      reviewed: false,
      story:
        'In 1665 Robert Hooke looked at a thin slice of cork under his microscope and saw tiny box-like compartments — he called them "cells" because they reminded him of monastery cells. He had no idea he was looking at the dead walls of plant cells, let alone that cells were the fundamental unit of all life. It took two centuries — Schwann and Schleiden proposing cell theory in 1839, Virchow adding "omnis cellula e cellula" (every cell from a cell) in 1855 — to establish that all living things are made of cells and all cells come from cells. Today we know there are trillions of cells in a human body, each a self-contained chemical factory, and understanding their structure is the foundation of all biology.',
      sections: [
        {
          heading: 'The cell membrane: the boundary',
          body:
            'Every [[cell]] is wrapped in a membrane — a phospholipid bilayer that separates inside from outside. The membrane is not a passive wall: it is a selective barrier that controls what enters and exits. Phospholipids have hydrophilic heads (facing water) and hydrophobic tails (facing each other), forming a bilayer that is impermeable to most molecules. Embedded in it are proteins — channels, pumps, receptors — that allow specific substances through. The membrane is also fluid: its components move laterally, allowing the cell to change shape and merge with other membranes. This fluid mosaic model, proposed by Singer and Nicolson in 1972, revolutionised cell biology — the membrane is a dynamic, functional structure, not a static wall. The membrane\'s selective permeability is what makes the cell a distinct entity — it maintains the internal environment that life requires.',
        },
        {
          heading: 'The cytoplasm and organelles',
          body:
            'Inside the membrane is the cytoplasm — a gel-like substance containing water, proteins, ions and organelles. Organelles are specialised structures that perform specific functions. The nucleus — the largest organelle in eukaryotic cells — contains the DNA and controls the cell\'s activities. The endoplasmic reticulum (ER) — a network of membranes — comes in two types: rough ER (studded with ribosomes, synthesises proteins) and smooth ER (synthesises lipids, detoxifies). The Golgi apparatus — a stack of flattened membranes — modifies, sorts and packages proteins for export. Mitochondria — the "powerhouses" — produce ATP through cellular respiration. Lysosomes — containing digestive enzymes — break down waste and pathogens. Ribosomes — tiny particles of RNA and protein — synthesise proteins. Each organelle is a specialised factory, and their coordination is what makes the cell a living system rather than a bag of chemicals.',
        },
        {
          heading: 'Prokaryotic versus eukaryotic cells',
          body:
            'Cells come in two fundamental types. Prokaryotic cells — bacteria and archaea — have no nucleus; their DNA floats freely in the cytoplasm. They are smaller (typically 1-10 micrometres), simpler, and lack membrane-bound organelles. Eukaryotic cells — plants, animals, fungi, protists — have a nucleus and membrane-bound organelles. They are larger (10-100 micrometres), more complex, and compartmentalise functions into organelles. The distinction is fundamental: prokaryotes are ancient (3.5+ billion years old) and simple; eukaryotes evolved from prokaryotic ancestors about 1.8 billion years ago through endosymbiosis — the engulfment of one prokaryote by another, which became the mitochondria (and chloroplasts in plants). This endosymbiotic origin explains why mitochondria and chloroplasts have their own DNA, their own ribosomes, and divide independently — they are essentially domesticated bacteria living inside eukaryotic cells.',
        },
        {
          heading: 'The cytoskeleton and cell movement',
          body:
            'The cytoskeleton is a network of protein fibres that gives the cell shape, structure and the ability to move. It has three components: microtubules (thick tubes of tubulin, involved in cell division and intracellular transport), microfilaments (thin fibres of actin, involved in cell movement and muscle contraction), and intermediate filaments (medium fibres providing mechanical strength). The cytoskeleton is dynamic — it assembles and disassembles constantly, allowing the cell to change shape, crawl, divide and transport materials. In animal cells, the cytoskeleton also interacts with the extracellular matrix — the network of proteins outside the cell — to coordinate movement and communication. The cytoskeleton is what makes cells active rather than passive — they are not just bags of chemicals but dynamic structures that move, change and respond to their environment.',
        },
        {
          heading: 'Cell structure and function',
          body:
            'Cell structure is not arbitrary — it reflects function. Neurons have long axons and dendrites for transmitting signals; muscle cells are packed with contractile proteins; red blood cells lack nuclei to maximise haemoglobin space; sperm cells have flagella for swimming; egg cells are large to provide nutrients for the embryo. The specialised structures of different cell types are adaptations to their specific roles — the structure-function relationship is one of biology\'s most fundamental principles. Even within a single cell, structure serves function: the nucleus protects DNA, the ER folds proteins, the Golgi packages them, the lysosome digests waste. Understanding cell structure is understanding how life works at the most basic level — the cell is the unit of structure and function in all living things.',
        },
        {
          heading: 'The cell as a system',
          body:
            'A cell is not just a collection of parts — it is a system with emergent properties. The membrane maintains homeostasis; the organelles coordinate metabolism; the cytoskeleton enables movement; the nucleus controls gene expression. These systems interact constantly — the ER sends proteins to the Golgi, the Golgi sends them to the membrane, the membrane releases them; the nucleus makes ribosomes, ribosomes make proteins, proteins build the cell. The cell is also a system in the thermodynamic sense — it maintains order (low entropy) by expending energy, like a refrigerator maintaining cold by consuming electricity. This is why cells are the smallest units of life — they are the smallest systems that can maintain themselves, reproduce and evolve. The cell is not just a building block; it is a self-sustaining system that is the foundation of all biology.',
        },
      ],
      connections: [
        'The cell membrane is a selective barrier — the boundary of life.',
        'Organelles compartmentalise functions into specialised factories.',
        'Prokaryotes are ancient and simple; eukaryotes evolved through endosymbiosis.',
        'Structure serves function — every cellular feature has a purpose.',
      ],
      uncertainty:
        'The exact mechanisms of endosymbiosis — how one prokaryote engulfed another and became a permanent resident — are still being studied, and the origins of the nucleus and other eukaryotic organelles remain debated.',
      career:
        'Cell biologists, molecular biologists and microbiologists study cell structure — from understanding organelle function to developing cell-based therapies to investigating cellular diseases.',
      sources: [
        { label: 'Wikipedia, "Cell"', url: 'https://en.wikipedia.org/wiki/Cell_(biology)' },
        { label: 'Wikipedia, "Cell membrane"', url: 'https://en.wikipedia.org/wiki/Cell_membrane' },
        { label: 'Wikipedia, "Organelle"', url: 'https://en.wikipedia.org/wiki/Organelle' },
        { label: 'Wikipedia, "Endosymbiotic theory"', url: 'https://en.wikipedia.org/wiki/Endosymbiotic_theory' },
      ],
    },
  ],
};
