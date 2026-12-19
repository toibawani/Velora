export const DEEP_BIOLOGY_Z = {
  id: 'extra-weird-biology-z',
  title: 'Weird Biology: Cancer as an Evolutionary Process',
  intro:
    'A tumour is a population of cells that evolves inside one body. Mutation, selection and drift shape its growth, its spread and its resistance to treatment.',
  topics: [
    {
      id: 'cancer-as-an-evolutionary-process',
      title: 'Cancer as an Evolutionary Process',
      kicker: 'Weird Biology',
      minutes: 24,
      reviewed: false,
      story:
        'In 1976, Peter Nowell published a short paper that changed how biologists see cancer. He argued that a tumour is not a single mistake frozen in place. It is a population of cells that descends from one ancestor and keeps changing. As cells divide, they pick up random DNA changes. Some changes help a cell grow faster, survive stress or escape the immune system. Those cells leave more descendants, and the tumour shifts over time. This is [[clonal evolution]], the same logic of variation and selection that Darwin applied to species, now acting inside one body. The idea explains why a tumour can return after treatment, why two samples from the same patient can differ, and why a drug that works at first may stop working later.',
      sections: [
        {
          heading: 'A tumour is a population',
          body:
            'A human body contains trillions of cells, and those cells divide many times in a lifetime. Each division copies about three billion base pairs of DNA. The copying machinery is accurate, but not perfect. A [[somatic mutation]] is a change in a body cell that is not passed to children. Most such changes are harmless. Some are repaired. A few land in genes that control growth, repair or death, and give the cell a small advantage.\\n\\nWhen one cell starts to divide when it should not, its descendants form a clone. Over years or decades, that clone can collect more changes, and some of its cells can become better at surviving. Nowell argued that this process is Darwinian: there is variation among cells, some variants leave more offspring, and the trait that spreads is whatever helps the cell in its local environment. The environment is the tissue around it, including immune cells, blood vessels and neighbouring cells. A mutation that helps in one tissue may do nothing in another. Cancer is therefore not one disease but many, each with its own history of selection.',
        },
        {
          heading: 'Mutations and the two-hit rule',
          body:
            'Two kinds of gene dominate the early genetics of cancer. An [[oncogene]] is a gene whose normal product helps the cell grow, and which becomes overactive or altered in a way that pushes growth. Examples include RAS family genes and MYC. A single altered copy is often enough. A [[tumour suppressor gene]] works the other way. It normally slows division, repairs DNA or triggers cell death when something is wrong. Both copies usually need to be lost before the cell escapes control.\\n\\nIn 1971, Alfred Knudson studied retinoblastoma, a rare childhood cancer of the retina. Some children inherited one faulty copy of the RB1 gene from a parent. Others had no family history. Knudson proposed that a cell needs two hits, two lost working copies, to become a cancer cell. In inherited cases, every retinal cell starts with the first hit. In sporadic cases, both hits must happen in the same cell line. This [[two-hit hypothesis]] explained why inherited cases appear earlier and often in both eyes. Decades later, the RB1 gene was cloned, and the idea became a foundation of cancer genetics.',
        },
        {
          heading: 'Worked example: why two hits matter',
          body:
            'Suppose a retinal cell has about two million cells in each eye at the relevant stage, and suppose the chance of a single inactivating hit in RB1 is one in a million per cell. In a child who inherited one faulty copy, every cell already has one hit. The chance that a given cell gets a second hit is one in a million. Across two million cells, the expected number of cells with two hits is 2,000,000 times 0.000001, which is 2. So the model predicts that a tumour is likely, and that more than one eye may be affected.\\n\\nNow take a child with two normal copies. Both hits must strike the same cell line. If each hit has a chance of one in a million, the chance of two hits in one cell is one in a million times one in a million, or one in a trillion. Across two million cells, the expected number is 2,000,000 times 0.000000000001, which is 0.000002. The chance is tiny. Real rates differ and real tumours need other changes as well, but the arithmetic shows the core idea. One inherited hit removes a step, and a rare event becomes likely. This is why family history and age are such strong clues in cancer genetics.',
        },
        {
          heading: 'Branched evolution',
          body:
            'A tumour does not evolve as a single line. It branches. An early change appears in a cell and is passed to all its descendants, forming the trunk of the tree. Later changes appear in some branches and not others. Greaves and Maley described this pattern in 2012 as branched clonal evolution. Two samples taken from different parts of the same tumour may share the early changes but differ in later ones. A sample taken after treatment may carry changes that were rare or absent before.\\n\\nSome mutations are drivers and some are passengers. A [[driver mutation]] gives a cell an advantage and tends to spread. A passenger mutation comes along for the ride and may do nothing. Telling them apart is hard because many mutations are neutral. A tumour with about a billion cells and roughly thirty rounds of division has had plenty of chances to collect changes. Each final cell lineage may carry tens of mutations, while the tumour as a whole carries thousands. Most of the variation sits in subclones that compete, cooperate or simply drift. This variation is the raw material for resistance.',
        },
        {
          heading: 'Worked example: a resistant subclone',
          body:
            'Imagine a tumour of one billion cells, written as 10 raised to the power 9. Suppose one cell in a hundred already carries a change that makes a drug less effective, so the resistant subclone has 10 raised to the power 7 cells. The drug is given and kills 99.9 percent of the susceptible cells. The resistant cells survive, because the drug does not target them. The tumour shrinks, and a scan may show a good response.\\n\\nBut 10 raised to the power 7 cells remain. To grow back to 10 raised to the power 9, the resistant population needs to multiply by 100. Each doubling multiplies it by 2. Seven doublings give 128 times, so about 6.6 doublings are enough. If the cells divide once a day, the tumour can return to its old size in about a week, even though the drug worked well at first. In real patients, growth is slower and the immune system may help, but the logic holds. The treatment did not create the resistant cells. It removed their competitors and gave them the space to grow. That is selection, and it is why combination therapy and early detection matter.',
        },
        {
          heading: 'Hallmarks as a list of problems',
          body:
            'In 2011, Douglas Hanahan and Robert Weinberg reviewed decades of cancer research and organised the field around ten hallmarks and two enabling characteristics. The hallmarks include sustained growth signals, resistance to growth inhibitors, avoidance of cell death, unlimited replication, [[angiogenesis]], invasion and [[metastasis]], reprogrammed metabolism and escape from immune destruction. The enabling characteristics are genomic instability and tumour-promoting inflammation.\\n\\nThe list is useful because it names the jobs a cancer cell must solve. It does not mean that every tumour evolves each trait by selection. Some traits are consequences of others. Genomic instability, for example, is not a goal. It is a failure of repair that creates variation for selection to act on. Some tumours become unstable because they lose a DNA repair gene, and this can speed up their evolution. The [[mutator phenotype]] idea, proposed by Lawrence Loeb in 1974, argued that normal mutation rates are too low to supply all the changes a tumour needs, so cancers must become mutators. Later work showed that selection over billions of cells can achieve a lot even without a mutator, and that instability varies widely between tumours. Both processes occur.',
        },
        {
          heading: 'Angiogenesis, invasion and metastasis',
          body:
            'A small tumour can get oxygen by diffusion from nearby tissue, but diffusion works only over a short distance, roughly a tenth to a few tenths of a millimetre. As a tumour grows beyond about one to two millimetres, its centre becomes low in oxygen. Cells respond by producing signals such as vascular endothelial growth factor, which prompts new blood vessels to grow toward the tumour. This is [[angiogenesis]]. The new vessels are often leaky and disorganised, but they supply oxygen and nutrients and give cells a route into the blood.\\n\\nMetastasis is the spread of cancer cells to a distant site, where they can grow into a new tumour. It is inefficient. A cancer cell must leave the primary tumour, enter a vessel, survive in the blood, leave the vessel at a distant site, settle in a new tissue and grow. Most cells that enter the blood do not succeed. Yet the number of cells a large tumour sheds is huge, so rare successes are enough. The [[tumour microenvironment]] strongly influences each step. Immune cells, fibroblasts, the extracellular matrix and oxygen levels can help or hinder invasion. Paget’s old idea of seed and soil still captures the pattern: some cancers prefer certain organs, partly because the distant tissue provides a hospitable home.',
        },
        {
          heading: 'Treatment selects',
          body:
            'Many cancer drugs kill dividing cells or block a specific molecular target. Both approaches create strong selection. A tumour with billions of cells can contain variants that survive a given drug, even if those variants are rare before treatment. When the drug is stopped, or when a resistant clone takes over, the tumour can return. This is why oncologists combine drugs, switch therapies and monitor for resistance. Resistance can arise through a new mutation in the target, through activation of a bypass pathway, or through changes in drug transport and metabolism.\\n\\nRecent work has also changed how normal tissue is viewed. Martincorena and colleagues sequenced eyelid skin from healthy donors in 2015 and found many clones carrying mutations in cancer genes such as NOTCH1 and TP53. The skin was a patchwork of mutant clones, even though it looked normal. Tomasetti and Vogelstein argued in 2015 that much of the variation in cancer risk across tissues tracks the number of stem cell divisions in that tissue. That finding sparked debate. It does not mean that most cancers are unavoidable. It reminds us that cell division itself creates opportunities for mutation, and that environmental exposures and inherited factors change the odds.',
        },
        {
          heading: 'Open questions',
          body:
            'Researchers still ask how much of tumour evolution is selection and how much is chance. Neutral drift can spread a mutation that gives no advantage, and random bursts of mutation can create diversity that selection later uses. Measuring the rates and timing of these processes in patients is hard. Liquid biopsies that read tumour DNA in the blood are beginning to show how clones change during treatment, but sensitivity and prediction are still limited.\\n\\nThere are also clinical questions. Can treatment be designed to prevent resistance from the start, for example by targeting the trunk changes shared by all tumour cells? When a resistant clone appears, can it be caught early? How should a drug be combined with the immune system, which is itself a selective force on tumours? The evolutionary view does not replace cell biology or genetics. It joins them. It says that a tumour is a moving target, and that treating it is not only about killing cells but also about managing a population.',
        },
      ],
      connections: [
        'The Evolution of Antibiotic Resistance: resistant bacterial clones spread by the same logic of variation and selection.',
        'The Biology of Regeneration in Axolotls: cells that can divide and rebuild tissue are normally held under strict control.',
        'The Immune System and Cancer: immune cells remove abnormal cells, and tumours evolve ways to evade them.',
      ],
      uncertainty:
        'How much tumour evolution is driven by selection, how best to predict resistance before treatment, and how early clones become cancer are open questions.',
      career: 'Cancer biologists, oncologists, computational biologists, geneticists and clinical trial researchers.',
      sources: [
        {
          label: 'Nowell, The Clonal Evolution of Tumor Cell Populations (1976)',
          url: 'https://doi.org/10.1126/science.959840',
        },
        {
          label: 'Hanahan and Weinberg, Hallmarks of Cancer: The Next Generation (2011)',
          url: 'https://doi.org/10.1016/j.cell.2011.02.013',
        },
        {
          label: 'Greaves and Maley, Clonal evolution in cancer (2012)',
          url: 'https://doi.org/10.1038/nature10762',
        },
        {
          label: 'Martincorena et al., High burden and pervasive positive selection of somatic mutations in normal human skin (2015)',
          url: 'https://doi.org/10.1126/science.aaa6806',
        },
        {
          label: 'Tomasetti and Vogelstein, Variation in cancer risk among tissues can be explained by the number of stem cell divisions (2015)',
          url: 'https://doi.org/10.1126/science.1260825',
        },
      ],
    },
  ],
};
