export const BIOLOGY_RNA = {
  id: 'extra-rna',
  title: 'RNA',
  intro: 'The working molecule: how RNA translates DNA\'s instructions into action.',
  topics: [
    {
      id: 'rna',
      title: 'RNA',
      kicker: 'The working molecule',
      minutes: 15,
      reviewed: false,
      story:
        'RNA — ribonucleic acid — was discovered before DNA, in 1868 by Friedrich Miescher (who called it "yeast nucleic acid"), but its role was mysterious for decades. It took until the 1960s for scientists to realise that RNA is not just a helper for DNA — it is the working molecule of the cell: messenger RNA carries DNA\'s instructions to ribosomes, ribosomal RNA forms the ribosome\'s core, and transfer RNA delivers amino acids for protein synthesis. The discovery that RNA can also act as an enzyme (ribozymes) and that some viruses use RNA as their genetic material revealed that RNA is not just a messenger but a versatile molecule with multiple roles. In 1986 Thomas Cech and Sidney Altman won the Nobel Prize for discovering ribozymes — RNA molecules that catalyse chemical reactions — proving that RNA can be both information and catalyst, a finding that supports the "RNA world" hypothesis for the origin of life.',
      sections: [
        {
          heading: 'RNA structure and types',
          body:
            'RNA is similar to DNA — a polymer of nucleotides with a sugar-phosphate backbone — but with key differences: it uses ribose sugar (not deoxyribose), it is usually single-stranded (not double), and it uses uracil (U) instead of thymine (T). RNA comes in several types: messenger RNA (mRNA) carries the genetic code from DNA to ribosomes for protein synthesis; ribosomal RNA (rRNA) forms the structural core of ribosomes and catalyses peptide bond formation; transfer RNA (tRNA) delivers amino acids to ribosomes during translation; small nuclear RNA (snRNA) helps process pre-mRNA; microRNA (miRNA) regulates gene expression by silencing genes; and long non-coding RNA (lncRNA) has diverse regulatory roles. Each type has a specific function, but all share the same basic chemistry — RNA is the cell\'s versatile working molecule.',
        },
        {
          heading: 'Transcription: DNA to RNA',
          body:
            'Transcription is the process by which DNA is copied into RNA — the first step in gene expression. It begins when RNA polymerase binds to a promoter sequence upstream of a gene and unwinds the DNA double helix. RNA polymerase reads the template strand (3\' to 5\') and synthesises a complementary RNA strand (5\' to 3\') — A pairs with U (not T), G pairs with C. The RNA strand is called pre-mRNA — it contains both exons (coding sequences) and introns (non-coding sequences) that must be removed. Spliceosomes — complexes of snRNAs and proteins — cut out the introns and join the exons together, producing mature mRNA. The mature mRNA is then exported from the nucleus to the cytoplasm, where it is translated into protein by ribosomes. Transcription is thus the first step in converting genetic information into functional molecules — it is how the cell "reads" its DNA.',
        },
        {
          heading: 'Translation: RNA to protein',
          body:
            'Translation is the process by which mRNA is decoded into a protein — the second step in gene expression. It occurs on ribosomes — complex machines made of rRNA and proteins. The ribosome reads the mRNA in codons (three-base sequences), and tRNA molecules deliver the corresponding amino acids. Each tRNA has an anticodon — a three-base sequence complementary to the mRNA codon — and carries a specific amino acid. The ribosome matches codons to anticodons, linking amino acids together into a polypeptide chain. Translation begins at a start codon (AUG, coding for methionine) and ends at a stop codon (UAA, UAG, or UGA). The resulting polypeptide folds into a functional protein — an enzyme, a structural protein, a hormone, an antibody. Translation is thus the process by which the genetic code is converted into the proteins that do the work of the cell — it is how information becomes function.',
        },
        {
          heading: 'RNA beyond the central dogma',
          body:
            'RNA has roles beyond the central dogma (DNA → RNA → protein). Ribozymes — RNA molecules that catalyse chemical reactions — show that RNA can be both information and catalyst: the ribosome itself is a ribozyme (rRNA catalyses peptide bond formation), and self-splicing introns can remove themselves without protein help. This supports the "RNA world" hypothesis — that early life used RNA as both genetic material and catalyst before DNA and proteins evolved. RNA also has regulatory roles: miRNAs silence genes by binding to mRNA and preventing translation; lncRNAs regulate chromatin structure, transcription and splicing; and RNA interference (RNAi) is a defence mechanism against viruses and transposons. RNA is thus not just a messenger — it is a versatile molecule with catalytic, regulatory and structural functions, making it one of biology\'s most important molecules.',
        },
        {
          heading: 'RNA viruses and RNA vaccines',
          body:
            'RNA is not just a cellular molecule — it is also the genetic material of many viruses. RNA viruses — including influenza, HIV, hepatitis C, Ebola and SARS-CoV-2 — use RNA instead of DNA as their genome. Some are positive-sense (the RNA can be directly translated into protein), some are negative-sense (the RNA must be copied into positive-sense first), and some are retroviruses (like HIV) that copy their RNA into DNA and insert it into the host genome. RNA viruses mutate rapidly because RNA polymerases lack proofreading — this is why flu vaccines must be updated annually and why HIV is so hard to treat. RNA vaccines — developed for COVID-19 — use mRNA to deliver instructions for making viral proteins, triggering an immune response without using the actual virus. This technology represents a new era in medicine — mRNA vaccines are faster to develop than traditional vaccines and could be used for cancer immunotherapy, genetic diseases and emerging pathogens.',
        },
        {
          heading: 'RNA and evolution',
          body:
            'RNA is central to evolution — it is the intermediate between DNA and protein, and it may have been the first genetic material. The "RNA world" hypothesis suggests that early life used RNA for both information storage and catalysis, before DNA (more stable) and proteins (more efficient catalysts) evolved. RNA also plays a role in evolution today: RNA editing — post-transcriptional modification of RNA — can create protein variants without changing the DNA; alternative splicing — different combinations of exons — can produce multiple proteins from a single gene; and RNA interference can silence genes, affecting phenotypes. RNA is thus not just a passive messenger — it is an active participant in evolution, providing a layer of regulation between genotype and phenotype that DNA alone cannot provide. Understanding RNA is understanding one of the most versatile molecules in biology.',
        },
      ],
      connections: [
        'RNA is single-stranded, uses ribose and uracil instead of thymine.',
        'Transcription copies DNA to RNA; translation decodes RNA to protein.',
        'Ribozymes show RNA can be both information and catalyst.',
        'RNA viruses and RNA vaccines demonstrate RNA\'s medical importance.',
      ],
      uncertainty:
        'The "RNA world" hypothesis — whether RNA was the first genetic material — is still debated, and the full catalogue of RNA types and their functions is still being discovered. The mechanisms of RNA regulation — how cells control which RNAs are made and used — are incompletely understood.',
      career:
        'Molecular biologists, RNA researchers, virologists and vaccine developers study RNA — from understanding gene expression to developing RNA-based therapies to investigating RNA viruses.',
      sources: [
        { label: 'Wikipedia, "RNA"', url: 'https://en.wikipedia.org/wiki/RNA' },
        { label: 'Wikipedia, "Transcription (biology)"', url: 'https://en.wikipedia.org/wiki/Transcription_(biology)' },
        { label: 'Wikipedia, "Translation (biology)"', url: 'https://en.wikipedia.org/wiki/Translation_(biology)' },
        { label: 'Wikipedia, "Ribozyme"', url: 'https://en.wikipedia.org/wiki/Ribozyme' },
      ],
    },
  ],
};
