export const BIOLOGY_DNA = {
  id: 'extra-dna',
  title: 'DNA',
  intro: 'The molecule of heredity: how a twisted ladder stores the instructions for life.',
  topics: [
    {
      id: 'dna',
      title: 'DNA',
      kicker: 'The molecule of heredity',
      minutes: 15,
      reviewed: false,
      story:
        'In 1869 a Swiss physician named Friedrich Miescher isolated a strange substance from pus on surgical bandages — he called it "nuclein" because it came from cell nuclei. He had no idea it was DNA, the molecule that carries the instructions for all life. It took until 1953 for James Watson and Francis Crick to discover the double helix structure — building on Rosalind Franklin\'s X-ray crystallography images (Photo 51) and Erwin Chargaff\'s rules about base ratios. The discovery was announced in a single page of Nature — "It has not escaped our notice that the specific pairing we have postulated immediately suggests a possible copying mechanism for the genetic material" — and it revolutionised biology: DNA was the molecule of heredity, the code that specifies every protein, every trait, every organism. The Human Genome Project, completed in 2003, read all 3 billion base pairs of human DNA — but we are still learning what most of it does.',
      sections: [
        {
          heading: 'The structure of DNA',
          body:
            'DNA — deoxyribonucleic acid — is a double helix: two strands of nucleotides twisted around each other like a ladder. Each nucleotide has three parts: a phosphate group, a deoxyribose sugar, and a nitrogenous base. The bases — adenine (A), thymine (T), guanine (G), cytosine (C) — pair specifically: A with T, G with C, held together by hydrogen bonds. The sugar-phosphate backbones form the rails of the ladder; the base pairs form the rungs. The double helix is antiparallel — the two strands run in opposite directions — and it is right-handed, twisting clockwise as it rises. The structure is elegant: the specific base pairing means each strand can serve as a template for the other, enabling replication. The double helix is also compact — 2 metres of DNA are packed into each human cell nucleus, coiled around histone proteins into chromosomes.',
        },
        {
          heading: 'DNA as information',
          body:
            'DNA stores information as a sequence of bases — A, T, G, C — arranged in a specific order along each strand. The sequence is the code: it specifies the amino acid sequence of every protein the cell makes, which in turn determines the organism\'s traits. The code is read in triplets — codons — each three bases specifying one amino acid (or a stop signal). There are 64 possible codons coding for 20 amino acids — the code is redundant (multiple codons for the same amino acid) but unambiguous (each codon specifies only one amino acid). The DNA sequence is divided into genes — segments that code for specific proteins or functional RNAs — and non-coding regions (which regulate gene expression, maintain chromosome structure, or have no known function). The human genome has about 20,000 genes — fewer than expected — spread across 23 pairs of chromosomes. Most of the genome is non-coding: only about 1-2% codes for proteins directly.',
        },
        {
          heading: 'Replication: copying the code',
          body:
            'DNA replication is the process by which a cell copies its DNA before division — each strand serves as a template for a new complementary strand. The process is semiconservative — each new DNA molecule contains one old strand and one new strand. It begins at origins of replication — specific sequences where the double helix unwinds. Helicase enzymes unwind the helix and separate the strands; single-strand binding proteins keep them apart. DNA polymerase reads each template strand and adds complementary nucleotides — A pairs with T, G pairs with C — building the new strand in the 5\' to 3\' direction. Because the strands are antiparallel, one strand (the leading strand) is synthesised continuously, while the other (the lagging strand) is synthesised in fragments (Okazaki fragments) that are later joined by DNA ligase. The result is two identical DNA molecules — the cell has doubled its genetic material, ready to divide.',
        },
        {
          heading: 'DNA and heredity',
          body:
            'DNA is the molecule of heredity — it is passed from parents to offspring through gametes (sperm and egg). Each gamete carries half the genetic material — 23 chromosomes in humans — and fertilisation restores the full complement (46 chromosomes). The DNA sequence determines the organism\'s traits — but not deterministically: genes interact with each other and with the environment to produce phenotypes. Mutations — changes in the DNA sequence — provide the raw material for [[evolution]]: most are neutral or harmful, but some are beneficial and spread through populations. DNA is also subject to epigenetic modification — chemical changes (methylation, acetylation) that affect gene expression without changing the sequence — providing a layer of regulation that can be inherited. The DNA sequence is thus not a fixed blueprint but a dynamic code that is read, modified and inherited in complex ways.',
        },
        {
          heading: 'DNA technology',
          body:
            'DNA technology has transformed biology and medicine. PCR (polymerase chain reaction) amplifies tiny amounts of DNA into billions of copies — the basis of forensic DNA fingerprinting, disease diagnosis and ancient DNA analysis. DNA sequencing — determining the order of bases — has become fast and cheap: the Human Genome Project cost $3 billion and took 13 years; today a human genome can be sequenced for under $100 in hours. CRISPR-Cas9 — a bacterial immune system adapted as a gene-editing tool — allows precise modification of DNA sequences, revolutionising research and opening the door to gene therapy. DNA is also used in forensics (identifying suspects from blood, hair, saliva), paternity testing, and tracking endangered species. These technologies have raised ethical questions — genetic privacy, designer babies, germline editing — that society is still grappling with.',
        },
        {
          heading: 'DNA and evolution',
          body:
            'DNA is the record of evolution — it contains the history of every species, written in its sequence. Comparing DNA sequences between species reveals their relatedness — the more similar the sequences, the more recently they shared a common ancestor. Molecular clocks use DNA mutation rates to estimate divergence times — the number of differences between two species\' DNA correlates with the time since they diverged. Ancient DNA — recovered from fossils, bones and even soil — allows direct study of extinct species and past populations, revealing how [[evolution]] has shaped life over millions of years. DNA also reveals [[speciation]] events — when populations diverge genetically and become separate species. The DNA sequence is thus both the instruction manual for life and the historical record of how life evolved — the deepest archive of biology, written in a code that is still being deciphered.',
        },
      ],
      connections: [
        'DNA is a double helix of nucleotides with specific base pairing.',
        'The base sequence codes for proteins — the instructions for life.',
        'Replication is semiconservative — each strand templates a new one.',
        'DNA is the molecule of heredity and the record of evolution.',
      ],
      uncertainty:
        'The function of most non-coding DNA — the "junk DNA" that makes up 98% of the genome — is still being discovered, and the mechanisms of gene regulation — how cells know which genes to turn on — are incompletely understood.',
      career:
        'Molecular biologists, geneticists, biochemists and bioinformaticians study DNA — from sequencing genomes to editing genes to understanding how DNA regulates life.',
      sources: [
        { label: 'Wikipedia, "DNA"', url: 'https://en.wikipedia.org/wiki/DNA' },
        { label: 'Wikipedia, "DNA replication"', url: 'https://en.wikipedia.org/wiki/DNA_replication' },
        { label: 'Wikipedia, "Genetic code"', url: 'https://en.wikipedia.org/wiki/Genetic_code' },
        { label: 'Wikipedia, "Human Genome Project"', url: 'https://en.wikipedia.org/wiki/Human_Genome_Project' },
      ],
    },
  ],
};
