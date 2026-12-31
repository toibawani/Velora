export const BIOLOGY_CELL_SIGNALING = {
  id: 'extra-cell-signaling',
  title: 'Cell Signaling',
  intro: 'How cells talk to each other: the molecular language of coordination.',
  topics: [
    {
      id: 'cell-signaling',
      title: 'Cell Signaling',
      kicker: 'The language of cells',
      minutes: 15,
      reviewed: false,
      story:
        'In 1902 William Bayliss and Ernest Starling discovered that the pancreas releases a chemical — secretin — into the blood that triggers the liver to release digestive juices. They had discovered the first [[hormone|hormone]], but more importantly, they had revealed that cells communicate: not just through direct contact, but through chemical signals that travel through the body. Cell signaling is the process by which cells detect and respond to signals from their environment — hormones, neurotransmitters, growth factors, cytokines — and to each other. It is the molecular language of coordination: how a single fertilised egg becomes a trillion-cell organism, how the immune system fights infection, how wounds heal, how cancer spreads. Without cell signaling, cells would be isolated chemical factories; with it, they become a coordinated society.',
      sections: [
        {
          heading: 'Types of signaling',
          body:
            'Cell signaling comes in several forms. Endocrine signaling — hormones released into the bloodstream — is the slowest and longest-range: insulin travels through blood to reach cells throughout the body, taking minutes to hours to act. Paracrine signaling — local chemical messengers — acts on nearby cells: growth factors, cytokines and neurotransmitters diffuse through tissue to affect neighbouring cells. Autocrine signaling — a cell signals itself — is used for self-regulation: cells release signals that bind their own receptors, creating feedback loops. Juxtacrine signaling — direct cell-to-cell contact — involves membrane-bound ligands binding to receptors on adjacent cells: notch-delta signaling in development, T-cell activation in immunity. Intracrine signaling — signals acting inside the cell — involves hormones that enter the cell and bind intracellular receptors (like steroid hormones binding to nuclear receptors). Each type has different speed, range and specificity — the cell uses the right type for the right message.',
        },
        {
          heading: 'Receptors and signal transduction',
          body:
            'Cells detect signals through receptors — proteins that bind specific molecules (ligands) and trigger a response. Receptors come in several types: ion channel receptors (ligand binding opens a channel, changing membrane potential — used in neurotransmission), G-protein-coupled receptors (activate G-proteins that trigger second messengers — the largest receptor family), enzyme-linked receptors (have intrinsic enzymatic activity or activate enzymes — used in growth factor signaling), and nuclear receptors (bind hormones that enter the cell and directly regulate gene expression — used in steroid signaling). Signal transduction is the process by which the receptor converts the external signal into an internal response: the ligand binds, the receptor changes shape, and a cascade of intracellular events amplifies and transmits the signal to its target — enzymes, genes, ion channels, cytoskeleton. The cascade often involves second messengers — molecules like cAMP, calcium ions, and IP3 — that diffuse through the cell to spread the signal.',
        },
        {
          heading: 'Signaling pathways: examples',
          body:
            'Signaling pathways are the specific routes signals take through the cell. The cAMP pathway — activated by hormones like adrenaline — involves G-protein-coupled receptors, G-proteins, adenylyl cyclase, cAMP, and protein kinase A — a cascade that amplifies the signal and triggers responses like glycogen breakdown and heart rate increase. The MAP kinase pathway — activated by growth factors — involves receptor tyrosine kinases, Ras proteins, and a series of kinases that ultimately activate transcription factors controlling gene expression — used in cell growth, differentiation and cancer. The calcium signaling pathway — triggered by hormones, neurotransmitters and mechanical stress — involves calcium release from the ER, calcium-binding proteins like calmodulin, and responses ranging from muscle contraction to gene expression. Each pathway is a specific circuit — mutations in signaling components can cause disease (cancer, diabetes, immune disorders) or be targeted by drugs (kinase inhibitors for cancer, beta-blockers for heart disease).',
        },
        {
          heading: 'Signaling in development and disease',
          body:
            'Cell signaling is essential for development — it coordinates cell differentiation, migration and pattern formation. Morphogens — signaling molecules that form concentration gradients — tell cells where they are in the embryo and what they should become: Sonic hedgehog patterns the neural tube, BMPs pattern the dorsal-ventral axis, Wnt patterns the anterior-posterior axis. Errors in signaling cause developmental disorders — mutations in signaling genes produce birth defects, cancers and neurological diseases. In disease, signaling goes wrong in multiple ways: cancer involves overactive growth factor signaling (driving uncontrolled proliferation) and defective tumor suppressor signaling (removing brakes on growth); diabetes involves defective insulin signaling (cells cannot respond to insulin); autoimmune diseases involve defective immune signaling (the immune system attacks self). Understanding signaling pathways has led to targeted therapies — drugs that block specific receptors or enzymes — revolutionising cancer treatment and chronic disease management.',
        },
        {
          heading: 'Signaling specificity and crosstalk',
          body:
            'Cells receive many signals simultaneously — how do they know which to respond to? Specificity comes from receptor expression (a cell only responds to signals it has receptors for), pathway insulation (different receptors activate different pathways), and temporal coding (the timing and duration of signals carry information). Crosstalk — interactions between pathways — adds complexity: pathways can synergise (two signals together produce a stronger response than either alone), antagonise (one signal blocks another), or integrate (multiple signals converge on a common target). The cell is thus not a simple input-output device but a sophisticated information-processing system — it integrates chemical, mechanical and electrical signals to produce appropriate responses. This complexity is why signaling is so hard to study and why drugs that target signaling often have unexpected side effects.',
        },
        {
          heading: 'Signaling as a fundamental principle',
          body:
            'Cell signaling is one of biology\'s most fundamental principles — it is how cells coordinate, how tissues function, how organisms develop and how diseases arise. It operates at every level of biological organisation: within cells (intracellular signaling), between cells (intercellular signaling), between tissues (endocrine and neural signaling), and between organisms (pheromones, social signals). The molecular language of signaling — ligands, receptors, second messengers, transcription factors — is conserved across evolution: the same pathways that control development in flies also control development in humans. Understanding signaling is understanding how life coordinates itself — how a trillion cells act as one organism, how the immune system distinguishes self from non-self, how wounds heal, how cancer spreads. It is the molecular basis of coordination, communication and control in all living things.',
        },
      ],
      connections: [
        'Cells signal through endocrine, paracrine, autocrine, juxtacrine and intracrine mechanisms.',
        'Receptors convert external signals into internal responses through transduction cascades.',
        'Signaling pathways like cAMP, MAP kinase and calcium coordinate cellular responses.',
        'Signaling errors cause developmental disorders, cancer and autoimmune disease.',
      ],
      uncertainty:
        'The complete map of signaling pathways — how they interact, crosstalk and integrate — is still being worked out, and the mechanisms of signaling specificity — how cells distinguish between similar signals — are not fully understood.',
      career:
        'Cell biologists, molecular biologists, pharmacologists and cancer researchers study cell signaling — from understanding disease mechanisms to developing targeted therapies to investigating how cells communicate.',
      sources: [
        { label: 'Wikipedia, "Cell signaling"', url: 'https://en.wikipedia.org/wiki/Cell_signaling' },
        { label: 'Wikipedia, "Signal transduction"', url: 'https://en.wikipedia.org/wiki/Signal_transduction' },
        { label: 'Wikipedia, "Receptor (biochemistry)"', url: 'https://en.wikipedia.org/wiki/Receptor_(biochemistry)' },
        { label: 'Wikipedia, "Second messenger system"', url: 'https://en.wikipedia.org/wiki/Second_messenger_system' },
      ],
    },
  ],
};
