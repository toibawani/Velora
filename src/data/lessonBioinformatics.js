export const BIOLOGY_BIOINFORMATICS = {
  id: 'extra-bioinformatics',
  title: 'Bioinformatics',
  intro: 'Computing biology: how we analyse the massive datasets of modern biology.',
  topics: [
    {
      id: 'bioinformatics',
      title: 'Bioinformatics',
      kicker: 'Computing biology',
      minutes: 15,
      reviewed: false,
      story:
        'In 1970 two scientists — Margaret Dayhoff and colleagues — published the first protein sequence database (Atlas of Protein Sequence and Structure), manually curating amino acid sequences from the literature. It was the beginning of bioinformatics — the application of computational methods to biological data. The field exploded with the Human Genome Project: sequencing 3 billion base pairs generated petabytes of data that required new algorithms, databases and computational infrastructure. Today bioinformatics is essential for everything from genome sequencing to drug discovery to personalised medicine — it is the bridge between biology and computer science, turning raw data into biological insight. Without bioinformatics, we could not have sequenced the human genome, identified disease genes, developed targeted therapies, or tracked the evolution of pathogens in real time.',
      sections: [
        {
          heading: 'What bioinformatics is',
          body:
            'Bioinformatics is the application of computational methods — algorithms, databases, statistical models — to biological data. It encompasses [[sequence]] analysis (comparing DNA, RNA and protein sequences), structural biology (predicting protein structures from sequences), [[genome]] analysis (analysing entire genomes), [[transcriptomics]] (analysing gene expression), proteomics (analysing protein abundance), metabolomics (analysing metabolic products), and systems biology (modelling biological networks). Bioinformatics is not just about storing data — it is about extracting meaning from it: finding patterns, predicting functions, identifying relationships, and generating hypotheses. The field sits at the intersection of biology, computer science, mathematics and statistics — it requires biological knowledge to ask the right questions and computational skills to answer them. Bioinformatics is thus both a tool and a discipline — it provides the methods that make modern biology possible.',
        },
        {
          heading: 'Sequence analysis and databases',
          body:
            'Sequence analysis is the core of bioinformatics — comparing DNA, RNA and protein [[sequence]]s to find similarities, differences and patterns. Sequence alignment — matching sequences to identify conserved regions, mutations and evolutionary relationships — is the most fundamental technique: BLAST (Basic Local Alignment Search Tool) compares a query sequence to databases of millions of sequences, identifying homologues and inferring function. Phylogenetic analysis — reconstructing evolutionary trees from sequence data — reveals how species are related and when they diverged. Sequence databases — GenBank (DNA sequences), UniProt (protein sequences), PDB (protein structures), Ensembl ([[genome]]s) — store the raw data that bioinformatics analyses. These databases are massive — GenBank contains over 200 billion nucleotides — and they grow exponentially, requiring increasingly sophisticated algorithms and computational power to search and analyse.',
        },
        {
          heading: 'Genome analysis and annotation',
          body:
            'Genome analysis is the large-scale application of bioinformatics to entire genomes. [[genome]] assembly — reconstructing a genome sequence from short reads (like assembling a jigsaw puzzle) — was a major challenge for the Human Genome Project, which relied on [[sanger sequencing]] and labourious clone-by-clone mapping, and remains challenging today even with [[next-generation sequencing]] technologies that produce billions of short reads in parallel. Genome annotation — identifying genes, regulatory elements and functional elements in a genome sequence — requires combining computational predictions with experimental validation: gene finders predict coding regions, promoters and regulatory elements; [[transcriptomics]] approaches such as RNA-seq identify expressed [[gene]]s by sequencing [[mRNA|messenger rna]]; ChIP-seq identifies transcription factor binding sites. Comparative genomics — comparing genomes across [[species]] — reveals conserved elements (functional regions preserved by selection), lineage-specific genes (unique to particular species), and evolutionary relationships. The human genome has about 20,000 genes — but most of the genome is non-coding, and its function is still being discovered. Bioinformatics is thus essential for understanding what genomes contain and how they work.',
        },
        {
          heading: 'Structural biology and drug discovery',
          body:
            'Bioinformatics is transforming structural biology and drug discovery. Protein structure prediction — predicting a [[protein]]\'s 3D structure from its amino acid sequence — was once impossible; AlphaFold (developed by DeepMind) solved the problem in 2020, predicting structures for over 200 million proteins and earning a share of the 2024 Nobel Prize in Chemistry. A protein\'s [[primary structure]] — the linear sequence of amino acids — determines how it folds into its [[secondary structure]]s (alpha helices and beta sheets) and [[tertiary structure]] (the full 3D fold), and that fold determines what the protein can do. This has revolutionised drug discovery — knowing a protein\'s structure allows rational drug design: identifying binding sites, predicting how drugs will interact, and designing molecules that fit precisely. Virtual screening — using computational methods to test millions of compounds against a target — accelerates drug discovery by identifying promising candidates before expensive laboratory testing. Bioinformatics is also used in personalised medicine — analysing patient genomes to identify disease-causing mutations, predict drug responses, and tailor treatments to individual genetic profiles. The field is thus not just about understanding biology — it is about applying that understanding to develop new treatments and cures.',
        },
        {
          heading: 'Bioinformatics in evolution and ecology',
          body:
            'Bioinformatics is essential for studying evolution and ecology at the genomic level. Phylogenomics — using genome-wide data to reconstruct evolutionary relationships — has resolved long-standing questions about the tree of life: the relationship between major groups (animals, plants, fungi, protists) is now clearer than ever. Population genomics — analysing genetic variation within and between populations — reveals how [[species]] adapt, speciate and respond to environmental change: it can identify [[gene]]s under selection, track gene flow between populations, and detect signatures of recent adaptation such as selective sweeps and [[genetic drift]]. Metagenomics — sequencing entire communities of microorganisms from environmental samples — reveals the diversity of microbes in soil, water, and the human microbiome: it has discovered thousands of new microbial [[species]] and revealed the functional potential of microbial communities. Bioinformatics is thus not just about individual genomes — it is about understanding the genomic basis of biodiversity, evolution and ecology.',
        },
        {
          heading: 'The future of bioinformatics',
          body:
            'Bioinformatics is entering a new era defined by big data, artificial intelligence and cloud computing. The volume of biological data is growing exponentially — genomics, transcriptomics, proteomics, metabolomics, and imaging generate petabytes of data that require new computational approaches. Machine learning — particularly deep learning — is being applied to biological problems: AlphaFold for protein structure prediction, deep learning for variant effect prediction, neural networks for predicting gene expression and regulatory elements. Cloud computing — providing scalable computational resources — makes it possible to analyse massive datasets without owning supercomputers. Single-cell genomics — sequencing individual cells — reveals cellular heterogeneity and rare cell types, requiring new computational methods to analyse millions of cells at once. Spatial transcriptomics adds another dimension, mapping where genes are expressed within a tissue or even a single cell rather than just whether they are expressed at all, and bringing anatomical context back into molecular biology. The future of bioinformatics is thus not just about bigger computers — it is about smarter algorithms, better models, and deeper integration with experimental biology. The goal is to turn data into understanding — to extract biological insight from the torrent of data that modern biology generates, and to do it fast enough to matter for patients waiting on answers.',
        },
      ],
      connections: [
        'Bioinformatics applies computational methods to biological data.',
        'Sequence analysis and databases are the foundation of the field.',
        'Genome analysis and annotation reveal what genomes contain.',
        'Bioinformatics transforms drug discovery, evolution and ecology.',
      ],
      uncertainty:
        'The interpretation of non-coding DNA — the 98% of the genome that does not code for proteins — remains largely mysterious, and the mechanisms of gene regulation — how cells control which genes are expressed — are incompletely understood.',
      career:
        'Bioinformaticians, computational biologists, data scientists and software engineers work in bioinformatics — from developing algorithms for sequence analysis to building databases to applying machine learning to biological problems.',
      sources: [
        { label: 'Wikipedia, "Bioinformatics"', url: 'https://en.wikipedia.org/wiki/Bioinformatics' },
        { label: 'Wikipedia, "Sequence alignment"', url: 'https://en.wikipedia.org/wiki/Sequence_alignment' },
        { label: 'Wikipedia, "BLAST (biotechnology)"', url: 'https://en.wikipedia.org/wiki/BLAST_(biotechnology)' },
        { label: 'Wikipedia, "AlphaFold"', url: 'https://en.wikipedia.org/wiki/AlphaFold' },
      ],
    },
  ],
};
