export const BIOLOGY_GENE_EXPRESSION = {
  id: 'extra-gene-expression',
  title: 'Gene Expression',
  intro: 'How genes are turned on and off: the regulation of the genome.',
  topics: [
    {
      id: 'gene-expression',
      title: 'Gene Expression',
      kicker: 'The regulation of the genome',
      minutes: 15,
      reviewed: false,
      story:
        'In 1961 François Jacob and Jacques Monod proposed the operon model — showing that genes are regulated by switches that turn them on or off in response to environmental conditions. They studied the lac operon in E. coli — a cluster of genes that digest lactose only when lactose is present and glucose is absent. The discovery was revolutionary: genes are not always on; they are regulated by precise molecular switches. Gene expression — the process by which information in DNA is converted into functional products — is the central process of biology: it determines which cells become neurons, which become muscle, which become skin; it determines when cells grow, divide, differentiate or die; it determines how the same genome produces a trillion different cell types. Understanding gene expression is understanding how life works.',
      sections: [
        {
          heading: 'What gene expression is',
          body:
            'Gene expression is the process by which information encoded in DNA is converted into functional products — proteins or functional RNAs. It has two main steps: transcription (DNA → RNA) and translation (RNA → protein). But gene expression is not just about making proteins — it is about controlling which genes are expressed, when, where and how much. Every cell in your body has the same genome — the same DNA sequence — but different cells express different genes: a neuron expresses genes for neurotransmitters and ion channels; a muscle cell expresses genes for contractile proteins; a skin cell expresses genes for keratin. This differential gene expression is what makes cells different — it is the molecular basis of cell differentiation, development and function. Gene expression is thus not a passive process but an actively regulated one — the cell controls which genes are turned on, when, and to what extent.',
        },
        {
          heading: 'Transcriptional regulation',
          body:
            'The first level of gene expression control is transcriptional — controlling whether and how much a gene is transcribed into RNA. This is done by transcription factors — proteins that bind to specific DNA sequences (promoters, enhancers, silencers) and activate or repress transcription. Promoters are sequences near the gene that RNA polymerase binds to start transcription; enhancers are distant sequences that increase transcription when bound by activator proteins; silencers decrease transcription when bound by repressor proteins. Transcription factors themselves are regulated — they are activated or deactivated by signals (hormones, growth factors, environmental cues), creating a cascade of regulation. The lac operon is the classic example: the lac repressor binds to the operator and blocks transcription; when lactose is present, it binds to the repressor and inactivates it, allowing transcription. Transcriptional regulation is thus the cell\'s primary mechanism for controlling gene expression — it determines which genes are available to be expressed.',
        },
        {
          heading: 'Post-transcriptional regulation',
          body:
            'After transcription, gene expression can be further regulated at several levels. RNA processing — splicing, capping, polyadenylation — determines which exons are included in the mature mRNA: alternative splicing can produce multiple protein variants from a single gene. mRNA stability — how long mRNA persists before being degraded — affects how much protein is produced: unstable mRNA produces less protein. Translation control — regulating whether mRNA is translated into protein — provides another level of control: microRNAs (miRNAs) bind to mRNA and prevent translation or promote degradation. Protein modification — phosphorylation, glycosylation, ubiquitination — affects protein activity, stability and localisation after it is made. Each level provides additional opportunities for regulation — the cell can fine-tune gene expression at every step from DNA to protein, allowing precise control over which proteins are made, how much, and when.',
        },
        {
          heading: 'Gene expression and development',
          body:
            'Gene expression is the engine of development — it is how a single fertilised egg becomes a trillion-cell organism with specialised tissues and organs. The process begins with maternal mRNAs and proteins deposited in the egg — these establish the body axes (anterior-posterior, dorsal-ventral) and activate the first zygotic genes. As development proceeds, cells differentiate — they become specialised cell types — through differential gene expression: a cell that expresses neural genes becomes a neuron; a cell that expresses muscle genes becomes a muscle cell. Morphogens — signaling molecules that form concentration gradients — activate different genes at different concentrations, creating patterns (like stripes or spots) in the embryo. Gene expression is thus not just about making proteins — it is about creating the patterns and structures of the organism. Errors in gene expression cause developmental disorders — mutations in regulatory genes produce birth defects, cancers and neurological diseases.',
        },
        {
          heading: 'Gene expression and disease',
          body:
            'Gene expression is central to disease — many diseases are caused by dysregulated gene expression rather than mutations in coding sequences. Cancer involves overexpression of oncogenes (genes that promote cell growth) and underexpression of tumour suppressor genes (genes that inhibit growth) — the cell\'s normal brakes and accelerators are disrupted. Autoimmune diseases involve inappropriate expression of immune genes — the immune system attacks self because gene expression patterns are wrong. Metabolic diseases involve defective expression of metabolic genes — insulin resistance in diabetes is partly a failure of insulin gene expression regulation. Epigenetic changes — modifications to DNA and histones that affect gene expression without changing the sequence — can be caused by environment, diet and stress, linking gene expression to lifestyle and disease. Understanding gene expression regulation is thus essential for understanding disease — and for developing therapies that target gene expression rather than just protein function.',
        },
        {
          heading: 'Gene expression and evolution',
          body:
            'Gene expression is a major target of [[evolution]] — changes in regulatory sequences can produce new traits without changing protein-coding sequences. This is the "evo-devo" hypothesis — that evolutionary change often occurs through changes in when, where and how much genes are expressed, rather than changes in the genes themselves. A mutation in a coding sequence might be neutral or harmful, but a mutation in a regulatory sequence can produce a new pattern of expression — a new trait — without disrupting existing functions. This explains how complex traits evolve: a single regulatory change can produce coordinated changes in multiple genes, creating new structures or behaviours. Gene expression is thus not just a mechanism of development — it is a mechanism of [[evolution]], providing the raw material for [[speciation]] and [[adaptation]]. Understanding gene expression is understanding how life diversifies and adapts.',
        },
      ],
      connections: [
        'Gene expression converts DNA information into functional products.',
        'Transcriptional regulation controls which genes are turned on.',
        'Post-transcriptional regulation fine-tunes expression at multiple levels.',
        'Gene expression drives development, disease and evolution.',
      ],
      uncertainty:
        'The complete map of gene regulatory networks — how thousands of genes and regulatory elements interact — is still being worked out, and the mechanisms of epigenetic inheritance — how environmental influences on gene expression are passed to offspring — are incompletely understood.',
      career:
        'Molecular biologists, geneticists, developmental biologists and cancer researchers study gene expression — from understanding development to developing gene therapies to investigating how gene regulation drives disease.',
      sources: [
        { label: 'Wikipedia, "Gene expression"', url: 'https://en.wikipedia.org/wiki/Gene_expression' },
        { label: 'Wikipedia, "Operon"', url: 'https://en.wikipedia.org/wiki/Operon' },
        { label: 'Wikipedia, "Transcription factor"', url: 'https://en.wikipedia.org/wiki/Transcription_factor' },
        { label: 'Wikipedia, "Epigenetics"', url: 'https://en.wikipedia.org/wiki/Epigenetics' },
      ],
    },
  ],
};
