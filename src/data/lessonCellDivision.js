export const BIOLOGY_CELL_DIVISION = {
  id: 'extra-cell-division',
  title: 'Cell Division',
  intro: 'How one cell becomes two: mitosis, meiosis, and the engine of life.',
  topics: [
    {
      id: 'cell-division',
      title: 'Cell Division',
      kicker: 'The engine of life',
      minutes: 15,
      reviewed: false,
      story:
        'In 1882 a German biologist named Walther Flemming described the process he called mitosis — from the Greek mitos, "thread" — watching chromosomes line up, split and move to opposite ends of the cell. He had discovered how cells reproduce: not by growing and splitting randomly, but by a precise, choreographed process that ensures each daughter cell gets an exact copy of the genetic material. Cell division is the engine of life — it drives growth, repair, reproduction and [[evolution]] itself. Without it, there would be no multicellular organisms, no healing, no reproduction, no diversity. Every cell in your body is the descendant of a single fertilised egg that divided trillions of times — and every one of those divisions was an exercise in precision that, when it goes wrong, produces cancer.',
      sections: [
        {
          heading: 'Why cells divide',
          body:
            'Cells divide for three reasons: growth, repair and reproduction. Growth — a single fertilised egg becomes a trillion-cell human through repeated division. Repair — damaged or dead cells are replaced by division of neighbouring cells (skin heals, liver regenerates, blood cells are constantly replaced). Reproduction — in single-celled organisms, division IS reproduction; in multicellular organisms, specialised cells (gametes) divide to produce offspring. Cells also have a size limit — as a cell grows, its volume increases faster than its surface area, making it harder to exchange nutrients and wastes; division keeps cells small enough to function efficiently. And cells have a lifespan — most cells live days to weeks before being replaced; division ensures a continuous supply of fresh cells. Cell division is thus not just reproduction — it is maintenance, growth and renewal all in one process.',
        },
        {
          heading: 'The cell cycle',
          body:
            'The cell cycle is the sequence of events between one division and the next. It has two main phases: interphase (the long growth period) and mitotic phase (the actual division). Interphase has three sub-phases: G1 (cell grows, organelles duplicate), S (DNA replicates — each chromosome becomes two identical sister chromatids joined at the centromere), and G2 (cell prepares for division — organelles duplicate, proteins synthesised). The mitotic phase — mitosis — has four stages: prophase (chromosomes condense, spindle forms), metaphase (chromosomes line up at the equator), anaphase (sister chromatids separate and move to opposite poles), and telophase (new nuclei form, chromosomes decondense). Cytokinesis — the physical splitting of the cell — follows, producing two daughter cells. The whole cycle takes about 24 hours in human cells, though it varies enormously — from minutes in early embryos to years in neurons.',
        },
        {
          heading: 'Mitosis: precise copying',
          body:
            'Mitosis is the process of nuclear division that produces two genetically identical daughter cells. The key to its precision is the spindle apparatus — a structure made of microtubules that attaches to chromosomes and pulls them apart. During prophase, chromosomes condense from diffuse DNA into visible threads; the nuclear envelope breaks down; the spindle forms. During metaphase, chromosomes line up at the cell\'s equator — a checkpoint that ensures each chromosome is properly attached before proceeding. During anaphase, sister chromatids separate and are pulled to opposite poles by spindle fibres. During telophase, new nuclear envelopes form around each set of chromosomes, which decondense back into DNA. The result is two nuclei, each with an identical set of chromosomes — the cell has made an exact copy of itself. Errors in mitosis — chromosome missegregation — can produce aneuploidy (wrong chromosome number), which is a major cause of cancer and developmental disorders.',
        },
        {
          heading: 'Meiosis: the shuffle',
          body:
            'Meiosis is a special type of cell division that produces gametes — sperm and egg cells — with half the chromosome number. It involves two rounds of division (meiosis I and meiosis II) but only one round of DNA replication, producing four haploid cells from one diploid cell. The key difference from mitosis is [[recombination|recombination]] — during prophase I, homologous chromosomes pair up and exchange genetic material through crossing over, shuffling alleles between them. This generates genetic variation — each gamete is unique, containing a random mix of maternal and paternal alleles. Meiosis also involves independent assortment — chromosomes line up randomly at metaphase I, so each gamete gets a random combination of maternal and paternal chromosomes. The result is that every sperm and egg is genetically unique — the raw material for [[evolution]]. Without meiosis, there would be no sexual reproduction, no genetic variation, and no evolution.',
        },
        {
          heading: 'Regulation and control',
          body:
            'Cell division is tightly regulated by a system of checkpoints and cyclins — proteins that oscillate in concentration through the cell cycle, activating the enzymes (cyclin-dependent kinases) that drive the cycle forward. Checkpoints ensure that division only proceeds when conditions are right: the G1 checkpoint checks cell size and DNA integrity; the G2 checkpoint checks that DNA replication is complete; the metaphase checkpoint ensures all chromosomes are properly attached to the spindle. If a checkpoint fails — DNA damage, incomplete replication, improper attachment — the cycle stops and the cell either repairs the problem or undergoes apoptosis (programmed cell death). This regulation is what prevents cancer: most cells that start dividing abnormally are stopped by checkpoints or destroyed by apoptosis. When regulation fails — mutations in checkpoint genes, overexpression of growth signals — cells divide uncontrollably, producing tumours.',
        },
        {
          heading: 'Cell division in health and disease',
          body:
            'Cell division is essential for life but also a source of disease. Cancer is uncontrolled cell division — mutations in genes that regulate the cell cycle (oncogenes, tumour suppressors) allow cells to divide without checkpoints, producing tumours that invade and metastasize. Developmental disorders — Down syndrome (extra chromosome 21), Turner syndrome (missing X chromosome) — result from errors in meiosis. Aging is partly a failure of cell division — cells have a limited number of divisions (the Hayflick limit) due to telomere shortening; stem cells escape this limit through telomerase. Regenerative medicine aims to harness cell division — stem cell therapy, tissue engineering — to replace damaged tissues. Understanding cell division is thus understanding both the engine of life and the source of its most devastating diseases.',
        },
      ],
      connections: [
        'Cells divide for growth, repair and reproduction.',
        'The cell cycle has interphase (growth) and mitotic phase (division).',
        'Mitosis produces identical cells; meiosis produces unique gametes.',
        'Checkpoints regulate division — their failure produces cancer.',
      ],
      uncertainty:
        'The mechanisms of checkpoint control are still being mapped, and the relationship between cell division, ageing and cancer — why some cells divide forever while others senesce — is an active research area.',
      career:
        'Cell biologists, cancer researchers, developmental biologists and reproductive specialists study cell division — from understanding cancer to developing stem cell therapies to investigating infertility.',
      sources: [
        { label: 'Wikipedia, "Mitosis"', url: 'https://en.wikipedia.org/wiki/Mitosis' },
        { label: 'Wikipedia, "Meiosis"', url: 'https://en.wikipedia.org/wiki/Meiosis' },
        { label: 'Wikipedia, "Cell cycle"', url: 'https://en.wikipedia.org/wiki/Cell_cycle' },
        { label: 'Wikipedia, "Cancer"', url: 'https://en.wikipedia.org/wiki/Cancer' },
      ],
    },
  ],
};
