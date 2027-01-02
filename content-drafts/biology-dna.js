export const REPLACES = 'biology/dna';

export const GLOSSARY = [
  {
    term: 'dna',
    definition:
      'Deoxyribonucleic acid, the molecule that carries genetic instructions in living organisms and many viruses.',
  },
  {
    term: 'nucleotide',
    definition:
      'The building block of DNA, made of a phosphate group, a sugar called deoxyribose and one nitrogen base.',
  },
  {
    term: 'deoxyribose',
    definition:
      'The five-carbon sugar in DNA. It alternates with phosphate groups along each strand’s backbone.',
  },
  {
    term: 'phosphate',
    definition:
      'A chemical group in DNA that links nucleotides together and forms part of the sugar-phosphate backbone.',
  },
  {
    term: 'adenine',
    definition:
      'One of the four DNA bases. It pairs with thymine.',
  },
  {
    term: 'thymine',
    definition:
      'One of the four DNA bases. It pairs with adenine.',
  },
  {
    term: 'guanine',
    definition:
      'One of the four DNA bases. It pairs with cytosine.',
  },
  {
    term: 'cytosine',
    definition:
      'One of the four DNA bases. It pairs with guanine.',
  },
  {
    term: 'double helix',
    definition:
      'The twisted-ladder structure of DNA, made of two strands running in opposite directions and joined by base pairs.',
  },
  {
    term: 'base pair',
    definition:
      'Two bases joined by hydrogen bonds across the two DNA strands. A pairs with T, and C pairs with G.',
  },
  {
    term: 'gene',
    definition:
      'A segment of DNA that contains instructions for making a protein. In humans, genes vary widely in size and make up only about 1 percent of the DNA sequence.',
  },
  {
    term: 'genome',
    definition:
      'An organism’s complete set of genetic material. The human genome contains about 3 billion bases.',
  },
  {
    term: 'chromosome',
    definition:
      'A tightly packaged structure of DNA and proteins. Humans have 23 pairs of chromosomes.',
  },
  {
    term: 'mrna',
    definition:
      'Messenger RNA, a temporary copy of a DNA sequence that carries instructions to the cell’s protein-making machinery.',
  },
  {
    term: 'replication',
    definition:
      'The copying of DNA before cell division. Each new DNA molecule keeps one original strand and one new strand.',
  },
  {
    term: 'plasmid',
    definition:
      'A small circular piece of DNA that replicates independently of the chromosome and can move between bacteria.',
  },
  {
    term: 'photo 51',
    definition:
      'Rosalind Franklin’s 1952 X-ray diffraction image that revealed the helical shape of DNA.',
  },
];

const lesson = {
  id: 'dna',
  title: 'DNA',
  kicker: 'Three billion letters, and only about 1.5 per cent of them code for protein',
  minutes: 19,
  replaces: 'biology/dna',
  story:
    'A human [[instruction book|genome]] contains about 3 billion bases and roughly 20,000 genes, packed into 23 pairs of chromosomes. Yet the genes — the stretches that contain instructions for making proteins — make up only about 1.5 per cent of that DNA sequence. The other 99 percent is not empty. Much of it helps regulate when, how and how much proteins are made. DNA was first isolated in 1869 by the Swiss chemist Friedrich Miescher, who called the substance "nuclein" and did not know what it did. In 1944, Oswald Avery and colleagues showed that DNA, not protein, carried genetic traits in bacteria. James Watson and Francis Crick published the double helix in April 1953, using the work of Rosalind Franklin, Maurice Wilkins and others. The shape explained how a molecule could hold instructions and copy them at the same time.',
  sections: [
    {
      heading: 'A twisted ladder made of four letters',
      body:
        '[[DNA]] is a long molecule built from units called [[nucleotides|nucleotide]]. Each nucleotide has three parts: a [[phosphate]] group, a sugar called [[deoxyribose]], and one of four nitrogen bases — [[adenine]] (A), [[thymine]] (T), [[guanine]] (G) and [[cytosine]] (C). The sugar and phosphate groups alternate to form two long backbones. The bases stick inward from each backbone and pair across the middle.\n\nThe two strands run in opposite directions, which is why Britannica calls the structure antiparallel. They wind around each other into a [[double helix]], like a twisted ladder. The rungs are [[base pairs|base pair]] held together by hydrogen bonds. The pairing is specific: adenine bonds only with thymine, and cytosine only with guanine.',
    },
    {
      heading: 'Why the shape matters',
      body:
        'The double helix is not just a pretty shape. It explains two jobs at once. First, the sequence of bases stores information, much like letters in a sentence. Second, because each base has only one partner, either strand can act as a template to rebuild the other. That is how DNA copies itself.\n\nBritannica explains that DNA has a highly stable configuration, allowing it to serve as a template for making new DNA and for producing [[mrna]], the messenger molecule. The sequence of bases in a [[gene]] tells the cell how to build a particular protein. DNA sequences that do not code for proteins still matter: the National Human Genome Research Institute says they are involved in regulating when, how and how much a protein is made. The same genome is used differently in different cells. A muscle cell and a nerve cell carry the same DNA, but they switch on different genes and produce different proteins. Regulation is how a single instruction book builds hundreds of cell types without changing the text in every cell. Only about 1.5 per cent of the human genome codes for protein, and the rest was once dismissed as junk; the ENCODE project argued in 2012 that around 80 per cent of it shows some biochemical activity, a claim evolutionary biologists contested sharply.',
    },
    {
      heading: 'From DNA to protein',
      body:
        '[[DNA]]’s instructions are used in two steps. First, enzymes read a DNA sequence and transcribe it into messenger RNA, or [[mrna]]. Second, the mRNA message is translated into a chain of amino acids, the building blocks of proteins. Proteins do most of the work in the body: they build structures, speed reactions, carry signals and fight infections.\n\nThere are 20 types of amino acid used to make proteins, and the order in which they are linked determines the protein’s shape and function. The human genome contains roughly 20,000 genes, but genes vary enormously in size, from about 1,000 bases to 1 million bases. That range helps explain why “one gene, one simple trait” is a poor model. Many genes produce proteins that interact with other genes and with the environment.',
    },
    {
      heading: 'Where DNA sits inside a cell',
      body:
        'The human genome holds about 3.1 billion base pairs, roughly 2 metres of DNA per cell. In eukaryotes — organisms whose cells have a nucleus — most DNA is in the nucleus, packaged into [[chromosomes|chromosome]]. Humans have 23 pairs of chromosomes, one set from each biological parent. Small amounts of DNA also sit in mitochondria, the cell’s energy-producing structures. In sexual reproduction, an organism inherits half of its nuclear DNA from each parent, but all of its mitochondrial DNA from the female parent, because only egg cells keep their mitochondria during fertilisation.\n\nIn prokaryotes, such as bacteria, there is no membrane-bound nucleus. The main DNA is usually a single circular chromosome in the cytoplasm. Many bacteria also carry [[plasmids|plasmid]], small circular DNA molecules that replicate independently and can move between cells. Plasmids often carry useful genes, including antibiotic resistance, which is one reason bacteria can share resistance so quickly.',
    },
    {
      heading: 'How the structure was found',
      body:
        'The discovery of DNA’s role took nearly a century. Miescher first observed DNA in the late 1800s. Most scientists then thought DNA was too simple to carry life’s instructions and suspected proteins instead. In 1944, Avery, Maclyn McCarty and Colin MacLeod demonstrated that DNA was the substance responsible for transferring genetic traits in bacteria. In the late 1940s, Erwin Chargaff found that the amount of adenine roughly equals thymine and guanine roughly equals cytosine — a clue to base pairing.\n\nIn 1952, Rosalind Franklin used X-ray diffraction to capture [[photograph 51|photo 51]], which revealed the helical shape of DNA. In 1953, Watson and Crick built models using data from several researchers, including Franklin and Maurice Wilkins, and described the two intertwined strands held together by complementary base pairing. Watson, Crick and Wilkins received the 1962 Nobel Prize. Britannica’s biography of Rosalind Franklin records that she died of cancer on 16 April 1958, four years before the prize was awarded. Britannica notes that many think Franklin should also be given credit, since her photograph was used as evidence without her permission.',
    },
    {
      heading: 'Copying and keeping the message',
      body:
        '[[Replication]] is semiconservative. The double helix separates into two single strands, and each strand acts as a template for a new partner. The result is two double-stranded DNA molecules, each containing one original strand and one newly built strand. That is the key to stable inheritance: the old copy is never lost.\n\nDNA is also the molecule of variation. Changes in the base sequence can alter a protein or how much of it is made. Most changes are harmless or invisible; some cause disease; a few may help an organism survive. Because DNA is inherited and because different species have different sequences, DNA comparisons can reveal relationships between species and between people.',
    },
    {
      heading: 'Matching a strand letter by letter',
      body:
        'Suppose one strand of a DNA segment reads 5′-ATCGTT-3′. Because A pairs with T and C pairs with G, the partner strand is 3′-TAGCAA-5′, which written in the usual 5′-to-3′ direction is 5′-AACGAT-3′. The National Human Genome Research Institute gives a similar example: the sequence ATCGTT might be associated with blue eyes, while ATCGCT might be associated with brown eyes. One base change can change the instruction.\n\nNow try the size arithmetic. The human genome has about 3 billion bases. Genes make up about 1.5 per cent of the sequence, or roughly 45 million bases. Divide 45 million by about 20,000 genes, and you get an average of roughly 2,250 bases per gene. That is only an average: some genes are around 1,000 bases, and others reach a million bases. The calculation shows why averages can mislead and why gene size varies so much. For scale, reading 3 billion bases aloud at one base per second would take about 95 years without a break.',
    },
    {
      heading: 'Where DNA still surprises researchers',
      body:
        'The basic structure and copying mechanism of DNA are settled. Much else is not. How the non-coding 99 percent regulates genes is still being mapped. Structures called G-quadruplexes, four-stranded DNA configurations that form in guanine-rich regions, have been found in human DNA and may affect gene expression, replication and chromosome stability; their role in cancer and other diseases is still under investigation.\n\nThe historical credit is also still debated. Britannica says many think Rosalind Franklin deserves more recognition for Photo 51. The 1962 Nobel Prize went to Watson, Crick and Wilkins, and Franklin had died before it was awarded. The scientific result is not in doubt; how the story is told, and who is remembered for it, remains a live question. Gene editing, including CRISPR, has made DNA easier to change, which raises further questions about safety, consent and fairness that science alone cannot answer.',
    },
  ],
  connections: [
    'Cell division: DNA replication and chromosome packaging make accurate cell division possible.',
    'Evolution: inherited changes in DNA sequences are the raw material of natural selection.',
    'Medicine: mutations in DNA can cause disease, and gene editing aims to correct some of them.',
    'Biotechnology: bacteria and plasmids are used to produce insulin and other medical proteins.',
  ],
  uncertainty:
    'The double-helix structure, base pairing and semiconservative replication are well established. The regulation of non-coding DNA, the role of alternative DNA structures and the safest uses of gene editing remain active research questions, and the credit for the discovery is still disputed.',
  career:
    'Geneticists, molecular biologists, genetic counsellors, forensic scientists and bioinformaticians work with DNA. The field combines laboratory work, computation, medicine and ethics.',
  sources: [
    {
      label: 'Encyclopaedia Britannica, "DNA"',
      url: 'https://www.britannica.com/science/DNA',
    },
    {
      label: 'National Human Genome Research Institute, "Deoxyribonucleic Acid (DNA) Fact Sheet"',
      url: 'https://www.genome.gov/about-genomics/fact-sheets/Deoxyribonucleic-Acid-Fact-Sheet',
    },
    {
      label: 'Wikipedia, "ENCODE" (the 2012 function claim and the criticism)',
      url: 'https://en.wikipedia.org/wiki/ENCODE',
    },
    {
      label: "Encyclopaedia Britannica: Rosalind Franklin",
      url: "https://www.britannica.com/biography/Rosalind-Franklin",
    },
  ],
};

export default lesson;
