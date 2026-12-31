export const BIOLOGY_PROTEIN_SYNTHESIS = {
  id: 'extra-protein-synthesis',
  title: 'Protein Synthesis',
  intro: 'From code to machine: how cells build the proteins that do the work.',
  topics: [
    {
      id: 'protein-synthesis',
      title: 'Protein Synthesis',
      kicker: 'From code to machine',
      minutes: 15,
      reviewed: false,
      story:
        'In 1958 Crick proposed the "central dogma" of molecular biology: DNA makes RNA, RNA makes protein. It was a simple, elegant idea — information flows from DNA to RNA to protein, never backward — and it turned out to be mostly right (with the exception of retroviruses). But the dogma raised a deeper question: how does a sequence of nucleotides in DNA become a sequence of amino acids in a protein? The answer — the genetic code — was cracked in the 1960s by Marshall Nirenberg and Har Gobind Khorana, who showed that three-base codons specify amino acids. Protein synthesis — the process of translating the genetic code into functional proteins — is the cell\'s most fundamental task: every enzyme, structural protein, hormone, receptor and antibody is a protein, and every one is built by the same machinery: ribosomes reading mRNA and assembling amino acids into chains that fold into functional shapes.',
      sections: [
        {
          heading: 'The genetic code',
          body:
            'The genetic code is the dictionary that translates nucleotide sequences into amino acid sequences. It uses codons — three-base sequences — to specify amino acids. There are 64 possible codons coding for 20 amino acids — the code is redundant (multiple codons for the same amino acid) but unambiguous (each codon specifies only one amino acid). Three codons are stop codons (UAA, UAG, UGA) that signal the end of translation; one codon (AUG) is the start codon and codes for methionine. The code is nearly universal — the same codons specify the same amino acids in almost all organisms — which is why genes can be transferred between species (as in genetic engineering). The code is also degenerate — the third base of a codon is often "wobble" (can vary without changing the amino acid) — which allows mutations to be silent (not changing the protein). The genetic code is thus a precise, redundant, nearly universal language — the basis of all protein synthesis.',
        },
        {
          heading: 'Translation: the machinery',
          body:
            'Translation is the process by which mRNA is decoded into a protein — it occurs on ribosomes, complex machines made of ribosomal RNA and proteins. The ribosome has two subunits — a large subunit and a small subunit — that come together around the mRNA. The small subunit binds to the mRNA and scans for the start codon (AUG); the large subunit joins and the ribosome begins translating. Transfer RNA (tRNA) molecules deliver amino acids: each tRNA has an anticodon (complementary to the mRNA codon) and carries a specific amino acid. The ribosome reads the mRNA codon by codon — matching each codon to the appropriate tRNA anticodon — and links the amino acids together into a polypeptide chain. Elongation continues until a stop codon is reached, at which point the completed polypeptide is released. The ribosome then dissociates and can be reused for another round of translation. Translation is thus a molecular machine that reads code and builds proteins — it is the cell\'s most fundamental process.',
        },
        {
          heading: 'Protein folding: from chain to function',
          body:
            'A newly synthesised polypeptide chain is not yet a functional protein — it must fold into a specific three-dimensional shape. Protein folding is the process by which the linear chain of amino acids folds into its functional structure — determined by the sequence of amino acids and their chemical properties. The primary structure is the amino acid sequence; the secondary structure is local folding patterns (alpha helices, beta sheets) stabilised by hydrogen bonds; the tertiary structure is the overall 3D shape stabilised by hydrophobic interactions, disulfide bonds and other forces; the quaternary structure is the assembly of multiple polypeptide chains into a functional complex (like haemoglobin). Folding is guided by chaperone proteins — molecular assistants that help proteins fold correctly and prevent aggregation. Misfolded proteins can cause disease — prions (misfolded proteins that infect others), Alzheimer\'s (amyloid plaques), Parkinson\'s (alpha-synuclein aggregates) — making protein folding a major focus of medical research. The protein\'s shape determines its function — an enzyme\'s active site, a receptor\'s binding site, an antibody\'s antigen-binding region are all determined by the folded structure.',
        },
        {
          heading: 'Post-translational modification',
          body:
            'After a protein is synthesised and folded, it often undergoes post-translational modifications — chemical changes that affect its function, stability, localisation or activity. Common modifications include phosphorylation (adding phosphate groups — used for signalling and regulation), glycosylation (adding sugar molecules — affecting stability and cell recognition), ubiquitination (adding ubiquitin tags — targeting proteins for degradation), acetylation (adding acetyl groups — affecting gene expression and protein stability), and proteolytic cleavage (cutting the protein into smaller pieces — activating or inactivating it). These modifications are essential for protein function — many proteins are inactive until modified (like proenzymes that are activated by cleavage), and many are regulated by reversible modifications (like phosphorylation/dephosphorylation). Post-translational modification is thus not just a finishing touch — it is an essential part of protein function, providing a layer of regulation that the genetic code alone cannot provide.',
        },
        {
          heading: 'Protein synthesis and disease',
          body:
            'Protein synthesis is essential for life but also a source of disease. Errors in translation — misreading codons, inserting wrong amino acids — produce defective proteins that can cause disease. Mutations in genes — changes in the DNA sequence — can produce proteins with altered function: sickle-cell disease (a single amino acid change in haemoglobin), cystic fibrosis (a deletion in the CFTR gene), Huntington\'s disease (a repeat expansion in the huntingtin gene). Protein misfolding — where proteins fold incorrectly — causes neurodegenerative diseases: Alzheimer\'s (amyloid-beta plaques), Parkinson\'s (alpha-synuclein), prion diseases (misfolded proteins that propagate). Ribosome dysfunction — errors in translation machinery — is linked to cancer and other diseases. Understanding protein synthesis is thus understanding both the engine of life and the source of its most devastating diseases — and it is the basis for developing therapies that target protein synthesis (like antibiotics that block bacterial ribosomes, or drugs that stabilise protein folding).',
        },
        {
          heading: 'Protein synthesis and evolution',
          body:
            'Protein synthesis is a conserved process — the same machinery (ribosomes, tRNA, mRNA) is used by all living things, from bacteria to humans. This conservation is evidence of common ancestry — the ribosome is one of the most ancient and conserved structures in biology. Protein synthesis is also a major target of [[evolution]] — changes in the genetic code, the ribosome, or the amino acid sequence can produce new proteins and new functions. The redundancy of the genetic code (multiple codons for the same amino acid) allows silent mutations — changes that do not affect the protein — providing a buffer against harmful mutations. Alternative splicing — different combinations of exons — can produce multiple proteins from a single gene, increasing the diversity of proteins without increasing the number of genes. Protein synthesis is thus not just a mechanism of gene expression — it is a mechanism of [[evolution]], providing the raw material for [[adaptation]] and [[speciation]]. Understanding protein synthesis is understanding how life builds itself and how it evolves.',
        },
      ],
      connections: [
        'The genetic code uses codons to specify amino acids — nearly universal.',
        'Translation on ribosomes builds polypeptide chains from mRNA.',
        'Protein folding determines function — misfolding causes disease.',
        'Post-translational modification regulates protein activity.',
      ],
      uncertainty:
        'The mechanisms of protein folding — how proteins achieve their functional shapes — are still being studied, and the relationship between protein misfolding and disease — why some misfolded proteins are harmless and others are toxic — is an active research area.',
      career:
        'Molecular biologists, biochemists, protein chemists and medical researchers study protein synthesis — from understanding protein folding to developing protein-based drugs to investigating protein misfolding diseases.',
      sources: [
        { label: 'Wikipedia, "Protein biosynthesis"', url: 'https://en.wikipedia.org/wiki/Protein_biosynthesis' },
        { label: 'Wikipedia, "Genetic code"', url: 'https://en.wikipedia.org/wiki/Genetic_code' },
        { label: 'Wikipedia, "Ribosome"', url: 'https://en.wikipedia.org/wiki/Ribosome' },
        { label: 'Wikipedia, "Protein folding"', url: 'https://en.wikipedia.org/wiki/Protein_folding' },
      ],
    },
  ],
};
