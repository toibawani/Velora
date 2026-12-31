export const BIOLOGY_GENETICS_GENOMICS = {
  id: 'extra-genetics-genomics',
  title: 'Genetics & Genomics',
  intro: 'From genes to genomes: how we read, understand and edit the code of life.',
  topics: [
    {
      id: 'genetics-and-genomics',
      title: 'Genetics & Genomics',
      kicker: 'From genes to genomes',
      minutes: 15,
      reviewed: false,
      story:
        'In 1866 Gregor Mendel published his experiments on pea plants — showing that traits are inherited in discrete units (what we now call [[gene]]s) that are passed from parents to offspring in predictable ratios. He had discovered the basic principles of genetics without knowing what genes were or where they lived. It took until 1953 for Watson and Crick to discover that genes are made of DNA — and until 2003 for the Human Genome Project to read all 3 billion base pairs of human DNA. Genetics — the study of inheritance — and genomics — the study of entire genomes — are now transforming medicine: we can sequence a patient\'s genome to identify disease-causing mutations, predict drug responses, and guide treatment. We can edit genes with CRISPR, produce genetically modified crops, and track the evolution of pathogens in real time. Genetics and genomics are the foundation of modern biology — the study of how information is stored, transmitted and expressed in living things.',
      sections: [
        {
          heading: 'Mendelian genetics',
          body:
            'Mendelian genetics is the study of inheritance — how traits are passed from parents to offspring. Mendel\'s experiments with pea plants revealed three principles: segregation ([[allele]]s separate during gamete formation — each gamete gets one [[allele]]), independent assortment (genes on different [[chromosome]]s assort independently), and dominance (some alleles mask others — dominant alleles produce their phenotype even when paired with recessive alleles). These principles explain why traits are inherited in predictable ratios: a heterozygous parent (Aa) produces 50% A gametes and 50% a gametes; two heterozygotes produce 25% AA, 50% Aa, 25% aa offspring. Mendelian genetics applies to single-gene traits — traits controlled by one gene with clear dominant/recessive relationships: eye colour, blood type, many genetic diseases (cystic fibrosis, sickle-cell, Huntington\'s). But most traits are polygenic — controlled by many genes plus environment — producing continuous variation (height, skin colour, intelligence). Modern genetics has expanded beyond Mendel: genes interact (epistasis), alleles can have incomplete dominance or codominance, and traits can be influenced by multiple loci. Mendelian genetics remains the foundation, but modern genetics is far more complex.',
        },
        {
          heading: 'Molecular genetics',
          body:
            'Molecular genetics is the study of genes at the molecular level — how DNA sequences code for proteins and how mutations affect function. A gene is a segment of DNA that codes for a specific protein or functional RNA. The central dogma — DNA → RNA → protein — describes how genetic information is expressed: DNA is transcribed into [[mRNA|messenger rna]], which is translated into [[protein]] by [[ribosome]]s. [[mutation]]s — changes in the DNA [[sequence]] — can be silent (no effect on protein), missense (amino acid change), nonsense (premature stop codon), frameshift (insertion/deletion shifting the reading frame), or regulatory (affecting gene expression without changing the protein). Mutations can be inherited (germline) or acquired (somatic — occurring in body cells, like cancer mutations). Molecular genetics has revealed that genes are not isolated units — they interact through regulatory networks, and their expression is influenced by [[epigenetic|epigenetics]] modifications (methylation, acetylation) that can be inherited. The study of molecular genetics is thus the study of how genetic information is stored, expressed and inherited at the molecular level.',
        },
        {
          heading: 'Genomics: the whole genome',
          body:
            'Genomics is the study of entire genomes — all the DNA in an organism — rather than individual genes. The Human Genome Project (completed 2003) sequenced all 3 billion base pairs of human DNA, identifying about 20,000 [[gene]]s — far fewer than expected. Genomics has revealed that most of the genome is non-coding — only 1-2% codes for proteins directly — and that gene regulation, not just gene content, determines phenotype. Comparative genomics — comparing genomes across species — reveals evolutionary relationships: humans share about 98.8% of their DNA with chimpanzees, about 60% with fruit flies, and about 50% with bananas. Functional genomics — studying what genes do — uses techniques like RNA-seq (measuring gene expression), ChIP-seq (identifying transcription factor binding sites), and CRISPR screens (testing gene function) to understand how genes work together. Genomics has transformed biology — it has identified disease genes, revealed the genetic basis of complex traits, and enabled personalised medicine — but it has also raised ethical questions about genetic privacy, discrimination and the limits of genetic determinism.',
        },
        {
          heading: 'Genetic disorders and testing',
          body:
            'Genetic disorders are caused by mutations in genes — they can be single-gene disorders (caused by mutations in one gene) or complex disorders (caused by multiple genes plus environment). Single-gene disorders include cystic fibrosis (mutations in the CFTR gene), sickle-cell disease (mutations in the HBB gene), Huntington\'s disease (repeat expansion in the HTT gene), and Duchenne muscular dystrophy (mutations in the DMD gene). Complex disorders — like type 2 diabetes, heart disease, schizophrenia, and most cancers — involve multiple genes plus environmental factors; genome-wide association studies (GWAS) — scanning millions of [[genome]] variants across thousands of individuals — have identified hundreds of genetic variants associated with these conditions, but each variant has a small effect. Genetic testing — analysing DNA to identify mutations — is used for diagnosis (identifying the cause of a disease), carrier screening (identifying carriers of recessive disorders), prenatal testing (detecting genetic disorders in fetuses), and pharmacogenomics (predicting drug responses based on genetics). Genetic testing raises ethical issues — genetic privacy, discrimination, and the psychological impact of knowing one\'s genetic risks — but it also offers the potential for early diagnosis and personalised treatment.',
        },
        {
          heading: 'Gene editing and therapy',
          body:
            'Gene editing — precisely modifying DNA sequences — is the newest frontier in genetics. CRISPR-Cas9 — adapted from bacterial immune systems — uses a guide RNA to target a specific DNA sequence and the Cas9 enzyme to cut it, allowing insertion, deletion or replacement of DNA. CRISPR has transformed research — it allows creation of knockout models, editing of human cells for disease models, and potentially editing of human embryos (raising ethical concerns). Gene therapy — introducing functional genes to replace defective ones — is being developed for genetic diseases: Luxturna treats inherited blindness by delivering a functional gene to retinal cells; Zolgensma treats spinal muscular atrophy by delivering a functional SMN1 gene; CAR-T cell therapy engineers T cells to recognise cancer. These therapies offer cures for conditions that were previously untreatable — but they are expensive, technically challenging, and raise ethical questions about access, safety and the limits of genetic intervention. The future of genetics is thus not just about understanding genes — it is about editing them, and the ethical implications of that power are still being debated.',
        },
        {
          heading: 'Genetics and evolution',
          body:
            'Genetics is the foundation of evolution — [[natural selection]] acts on genetic variation, and [[evolution]] is the change in allele frequencies over time. Mendelian genetics explains how traits are inherited; molecular genetics explains how genes work; genomics reveals the full genetic diversity of species and populations. Population genetics — the study of allele frequencies in populations — reveals how evolution works: genetic drift (random changes in small populations), gene flow (migration between populations), mutation (new genetic variation), and selection (differential survival and reproduction) all change allele frequencies. Comparative genomics reveals evolutionary relationships — the more similar two species\' genomes, the more recently they shared a common ancestor. Ancient DNA — recovered from fossils — allows direct study of extinct species and past populations, revealing how evolution has shaped life over millions of years. Genetics and genomics are thus not just about individual organisms — they are about understanding the genetic basis of biodiversity, evolution and the history of life itself.',
        },
      ],
      connections: [
        'Mendelian genetics explains inheritance through discrete units called genes.',
        'Molecular genetics studies how DNA codes for proteins and how mutations affect function.',
        'Genomics analyses entire genomes — revealing the genetic basis of traits and diseases.',
        'Gene editing and therapy offer cures for genetic diseases.',
      ],
      uncertainty:
        'The function of most non-coding DNA — the 98% of the genome that does not code for proteins — is still being discovered, and the mechanisms of complex traits — how multiple genes plus environment produce phenotypes — are incompletely understood.',
      career:
        'Geneticists, genomics researchers, molecular biologists and medical geneticists study genetics and genomics — from sequencing genomes to identifying disease genes to developing gene therapies.',
      sources: [
        { label: 'Wikipedia, "Genetics"', url: 'https://en.wikipedia.org/wiki/Genetics' },
        { label: 'Wikipedia, "Genomics"', url: 'https://en.wikipedia.org/wiki/Genomics' },
        { label: 'Wikipedia, "Mendelian inheritance"', url: 'https://en.wikipedia.org/wiki/Mendelian_inheritance' },
        { label: 'Wikipedia, "Gene therapy"', url: 'https://en.wikipedia.org/wiki/Gene_therapy' },
      ],
    },
  ],
};
