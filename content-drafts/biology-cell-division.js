export const REPLACES = 'biology/cell-division';

export const GLOSSARY = [
  {
    term: 'cell cycle',
    definition:
      'The ordered sequence of growth, DNA copying and division that produces two daughter cells from one parent cell.',
  },
  {
    term: 'interphase',
    definition:
      'The part of the cell cycle between divisions, including G1, S and G2, when the cell grows and copies its DNA.',
  },
  {
    term: 'mitosis',
    definition:
      'The process that divides the nucleus of a eukaryotic cell into two genetically identical daughter nuclei.',
  },
  {
    term: 'meiosis',
    definition:
      'The division of a germ cell that produces four sex cells, each with half the number of chromosomes of the parent cell.',
  },
  {
    term: 'cytokinesis',
    definition:
      'The physical separation of the cytoplasm into two daughter cells after nuclear division.',
  },
  {
    term: 'chromosome',
    definition:
      'A packaged structure of DNA and proteins that carries genetic information.',
  },
  {
    term: 'chromatid',
    definition:
      'One of two identical copies of a replicated chromosome, joined at the centromere until anaphase.',
  },
  {
    term: 'centromere',
    definition:
      'The constricted region where sister chromatids are joined and where spindle fibres attach.',
  },
  {
    term: 'kinetochore',
    definition:
      'A protein structure at the centromere that binds spindle microtubules and pulls chromosomes during mitosis.',
  },
  {
    term: 'spindle',
    definition:
      'The microtubule apparatus that aligns and separates chromosomes during mitosis.',
  },
  {
    term: 'checkpoint',
    definition:
      'A control point that stops the cell cycle until conditions such as DNA integrity or chromosome attachment are met.',
  },
  {
    term: 'apoptosis',
    definition:
      'Programmed cell death. Cells use it to remove damaged or unnecessary cells.',
  },
  {
    term: 'haploid',
    definition:
      'Having one set of chromosomes, as in human sperm and eggs (23 chromosomes).',
  },
  {
    term: 'diploid',
    definition:
      'Having two matched sets of chromosomes, as in human body cells (46 chromosomes).',
  },
  {
    term: 'binary fission',
    definition:
      'A form of cell division in prokaryotes in which a circular chromosome is copied and the cell splits in two.',
  },
  {
    term: 'genome',
    definition:
      'The complete set of genetic material in a cell or organism.',
  },
  {
    term: 'chromatin',
    definition:
      'The complex of DNA and histone proteins that packages chromosomes inside the nucleus.',
  },
  {
    term: 'nucleosome',
    definition:
      'A bead-like unit of chromatin in which DNA wraps around a core of eight histone proteins.',
  },
];

const lesson = {
  id: 'cell-division',
  title: 'Cell Division',
  kicker: 'Fitting two metres of DNA into a cell, then copying it without a tangle',
  minutes: 20,
  replaces: 'biology/cell-division',
  story:
    'If you laid out all the DNA from one human cell end to end, it would stretch about two metres. Its width is only about two nanometres. The cell itself is roughly ten micrometres across: about 100,000 cells would fit in a line one metre long. So the cell’s nucleus must pack two metres of thread into a space far smaller than the eye can see, while keeping the genes readable and ready to copy. During every division, that packed library is duplicated and then pulled apart so that each daughter cell gets one complete set. Most of the machinery in a dividing cell exists not to make copying fast but to make it accurate. The OpenStax textbook describes the result as an orderly sequence that produces two genetically identical daughter cells. When the accuracy fails, the consequence can be cancer.',
  sections: [
    {
      heading: 'Packing the library',
      body:
        'A cell’s complete DNA is its [[genome]]. In prokaryotes, such as bacteria, the genome is usually a single circular DNA molecule in a region called the nucleoid, and many bacteria also carry small rings called plasmids. In eukaryotes, the genome is split into several linear [[chromosomes|chromosome]] inside the nucleus. Human body cells have 46 chromosomes in 23 pairs: 23 from each biological parent. Human gametes, sperm and eggs, have 23 chromosomes each. A cell with two sets is [[diploid]]; a cell with one set is [[haploid]].\n\nThe DNA does not float loose in the nucleus. It wraps around cores of eight histone proteins to form bead-like [[nucleosomes|nucleosome]], making [[chromatin]]. This first level makes the DNA about seven times shorter than the bare double helix. Nucleosomes coil into a 30-nanometre fibre, which makes the chromosome about 50 times shorter than the extended form. Further proteins pack the chromatin into loops and higher-order structures, while keeping each chromosome in its own region of the nucleus. During cell division, the chromosomes become far more compact, reaching their most condensed state at metaphase.',
    },
    {
      heading: 'The cycle: grow, copy, check, divide',
      body:
        'A dividing human cell runs a cycle of roughly 24 hours: about 11 hours of G1 growth, 8 hours of S phase copying DNA, 4 hours of G2 checking, and about an hour of mitosis. The [[cell cycle]] has two main phases. [[Interphase]] is the long preparation: the cell grows and copies its DNA. The mitotic phase separates the copied DNA and the cytoplasm. Interphase is divided into G1, S and G2. In G1 the cell accumulates the building blocks of DNA and proteins and stores energy. In S phase the DNA is replicated, producing pairs of sister [[chromatids|chromatid]] joined at the [[centromere]]; the centrosome is duplicated too. In G2 the cell replenishes energy, makes proteins needed for chromosome movement and dismantles parts of its cytoskeleton.\n\nNot every cell keeps cycling. Some leave the cycle and enter G0, a quiescent state. They may stay there temporarily until conditions improve, or permanently. OpenStax notes that mature cardiac muscle cells and nerve cells rarely or never divide. Other cells, such as some gut lining cells, divide frequently. The same difference explains why a cut heals quickly in some tissues and slowly in others, and why damage to heart muscle or nerves is so hard to repair.',
    },
    {
      heading: 'Mitosis in five moving stages',
      body:
        'Mitosis, or nuclear division, is divided into prophase, prometaphase, metaphase, anaphase and telophase. These are not fully separate boxes; except for the metaphase-to-anaphase transition, the process is continuous.\n\nIn prophase, chromosomes condense and become visible. The nuclear envelope begins to break down, the nucleolus disappears, centrosomes move toward opposite poles and [[spindle]] microtubules extend between them. In prometaphase, the nuclear envelope fragments further, chromosomes condense more, and a [[kinetochore]] forms at the centromere of each sister chromatid. Spindle microtubules attach to the kinetochores. In metaphase, chromosomes line up on the metaphase plate midway between the poles. Each sister chromatid is attached to a spindle fibre from the opposite pole. In anaphase, cohesin proteins break down and sister chromatids separate. Now each chromatid is called a chromosome, and it is pulled toward its pole. In telophase, chromosomes reach the poles, decondense, and new nuclear envelopes form around them.\n\nAfter nuclear division comes [[cytokinesis]], the separation of the cytoplasm. In animal cells, a contractile ring of actin filaments forms inside the membrane and pulls the cell inward, making a cleavage furrow. In plant cells, Golgi vesicles gather at the metaphase plate and build a cell plate, which grows outward into a new cell wall. The result is two daughter cells, each with the same chromosome number as the parent.',
    },
    {
      heading: 'Checkpoints: the cell’s quality control',
      body:
        'A cell does not divide just because it can. Growth factors, receptors, signal transducers and transcription factors carry stimulatory and inhibitory messages. Encyclopaedia Britannica describes four steps by which a growth factor signal reaches the nucleus and turns on genes for cell division. But the more important safety feature is the set of [[checkpoints|checkpoint]].\n\nThe G1/S checkpoint checks for DNA damage before the cell copies its genome. The G2/M checkpoint checks DNA after copying. The spindle assembly checkpoint monitors the attachment of chromosomes to spindle fibres during metaphase. If damage or misalignment is detected, the cell can be forced into [[apoptosis]], programmed cell death. This is a sensible bargain: better to lose one damaged cell than to pass its errors to two daughters. The p53 protein helps detect DNA abnormalities at the G1 checkpoint. If p53 is mutated, damaged cells can bypass the checkpoint and escape apoptosis, allowing cancer-causing mutations to accumulate. Britannica notes that the genes and proteins that control the cycle can be sabotaged, leading to malignant transformation.',
    },
    {
      heading: 'Mitosis, meiosis and bacterial division are not the same',
      body:
        '[[Mitosis]] produces two genetically identical daughter cells and is used for growth, repair and asexual reproduction. [[Meiosis]] produces four sex cells, each with half the parent cell’s chromosome number, and is needed for sexual reproduction. A human diploid cell has 46 chromosomes; meiosis produces haploid gametes with 23. Fertilisation then restores 46. The independent assortment of 23 pairs gives 2^23, about 8.4 million, combinations before any crossing over is counted.\n\nProkaryotes do not use mitosis. They divide by [[binary fission]]: the circular chromosome is copied and the cell splits. Bacteria can also exchange small DNA loops called plasmids, which is one way antibiotic resistance spreads through a bacterial population. The cell cycle is thus not one universal process. It is a family of mechanisms for copying and separating genetic material, with different versions for bacteria, animals, plants and sex cells.',
    },
    {
      heading: 'Chromosome arithmetic through one division',
      body:
        'Start with one human body cell. Before replication it has 46 chromosomes, each consisting of one DNA molecule. During S phase, each chromosome is copied, so the cell has 46 chromosomes but each now has two identical sister chromatids: 92 chromatids in total. The chromosome number has not doubled, because the two chromatids are still joined at the centromere and count as one chromosome.\n\nAt anaphase, cohesin breaks down and the sister chromatids separate. Each chromatid is now called a chromosome, so the single cell temporarily contains 92 chromosomes. Then cytokinesis divides the cell in two. Each daughter receives 46 chromosomes, one set from each parent, identical to the original cell. The arithmetic looks like bookkeeping, but it is the whole point of the spindle checkpoint: if one chromatid is pulled to the wrong pole, one daughter will have 45 or 47 chromosomes after division. Trisomy 21, an extra copy of chromosome 21, is the commonest viable example and the cause of Down syndrome; it occurs in roughly one in 700 births and the risk rises steeply with maternal age. HeLa cells, taken from Henrietta Lacks in 1951 without her knowledge or consent, are descendants of one cervical tumour and have been used in research ever since. The OpenStax introduction gives another picture: a sea urchin zygote divides into two cells, then four, eight and sixteen after four rounds. After many more rounds, a single fertilised cell becomes a complex animal.',
    },
    {
      heading: 'Counting cells to estimate the clock',
      body:
        'A simple classroom experiment shows how scientists estimate the length of each cell-cycle stage. Look at a tissue sample under a microscope and count 100 cells, recording which stage each one is in. Because a cell is more likely to be caught in a longer stage than a shorter one, the percentage of cells in each stage estimates the share of time the cycle spends there. OpenStax sets out exactly this method using a 24-hour cell cycle.\n\nSuppose 90 of the 100 cells are in interphase, 4 are in prophase, 2 are in metaphase, 2 are in anaphase and 2 are in telophase or cytokinesis. Multiply each percentage by 24 hours. Interphase would take about 21.6 hours; prophase about 0.96 hours, or 58 minutes; metaphase, anaphase and telophase or cytokinesis about 29 minutes each. The numbers are estimates, not stopwatch readings, because the stages are not perfectly discrete and the sample may be biased. Still, the arithmetic makes the main point visible: most of the cycle is preparation, not the dramatic separation of chromosomes. It also explains why most cells in a microscope field are not caught in mitosis. A dividing cell is briefly in the act; a growing cell is there for hours.',
    },
    {
      heading: 'Questions the cell cycle still poses',
      body:
        'The stages of mitosis and the main checkpoints are well described, but many open questions remain. How does a cell decide to stop dividing and enter G0? What signals make some tissues regenerate and others scar? Why do some cancer cells escape checkpoints while others respond to treatment? How is the three-dimensional organisation of the nucleus maintained as chromosomes are copied and moved?\n\nThe history is also recent enough to notice how much was unknown not long ago. Britannica records that the idea of the cell cycle as distinct phases was introduced in 1953 by Alma Howard and Stephen Pelc. The master regulators were described later by Leland Hartwell, Tim Hunt and Paul Nurse, who shared the 2001 Nobel Prize in Physiology or Medicine. Understanding the cell cycle is one of the clearest examples of how basic cell biology becomes medicine. The same machinery that makes life possible is also a target in cancer therapy.',
    },
  ],
  connections: [
    'Genetics: chromosome behaviour during division explains how traits pass from parents to offspring.',
    'Medicine: failures in cell-cycle control are central to cancer, and many cancer drugs target dividing cells.',
    'Development: a single zygote becomes a whole organism through repeated, regulated cell division.',
    'Evolution: meiosis and sexual reproduction create genetic variation, while binary fission and plasmid exchange help bacteria adapt quickly.',
  ],
  uncertainty:
    'The mechanics of mitosis and the main cell-cycle checkpoints are well established. The signals that decide when cells divide, stop or die, and the reasons some damaged cells escape apoptosis, remain active areas of research.',
  career:
    'Cell biologists, geneticists, cancer researchers, doctors and biomedical engineers all work with cell division. The skills range from microscopy and lab experiments to genetics and clinical trials.',
  sources: [
    {
      label: 'Encyclopaedia Britannica, "Cell cycle"',
      url: 'https://www.britannica.com/science/cell-cycle',
    },
    {
      label: 'Encyclopaedia Britannica, "Mitosis"',
      url: 'https://www.britannica.com/science/mitosis',
    },
    {
      label: 'OpenStax, Biology 2e, "10.1 Cell Division"',
      url: 'https://openstax.org/books/biology-2e/pages/10-1-cell-division',
    },
    {
      label: 'OpenStax, Biology 2e, "10.2 The Cell Cycle"',
      url: 'https://openstax.org/books/biology-2e/pages/10-2-the-cell-cycle',
    },
    {
      label: 'Wikipedia, "HeLa" (Henrietta Lacks, 1951, and the consent dispute)',
      url: 'https://en.wikipedia.org/wiki/HeLa',
    },
  ],
};

export default lesson;
