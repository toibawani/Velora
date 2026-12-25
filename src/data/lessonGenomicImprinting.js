export const DEEP_BIOLOGY_AI = {
  id: 'extra-weird-biology-ai',
  title: 'Weird Biology: Genomic Imprinting',
  intro:
    'For a small set of genes, the copy from one parent is active and the copy from the other is silent. This is genomic imprinting. It explains two different diseases from the same chromosome region, and it points to a tug of war between maternal and paternal genes.',
  topics: [
    {
      id: 'genomic-imprinting',
      title: 'Genomic Imprinting: The Parental Tug of War',
      kicker: 'Weird Biology',
      minutes: 24,
      reviewed: false,
      story:
        'In 1991, a team led by Thomas DeChiara and Argiris Efstratiadis studied a gene in mice called [[IGF2|igf2]]. They broke the gene and followed the offspring. When the broken copy came from the father, the pups were small. When it came from the mother, the pups grew to a normal size. The difference was not in the DNA sequence but in which parent passed it on. Only the paternal copy of IGF2 was active in most of the embryo, while the maternal copy was silent. Human genetics offered a second clue at the same time. Two very different conditions, [[Prader-Willi syndrome|prader-willi syndrome]] and [[Angelman syndrome|angelman syndrome]], both map to the same small region of chromosome 15. Which condition a child has depends on which parent supplied the faulty copy. This lesson explains how a gene can carry a tag of its parent of origin, how the tag is written, and why evolution may have built such a strange system.',
      sections: [
        {
          heading: 'Two copies, one switched off',
          body:
            'Most genes come in pairs: one [[allele|allele]] from the mother, one from the father, and usually both are active in a cell. [[Genomic imprinting|genomic imprinting]] breaks that rule for a small set of genes. For these genes, only the copy from one parent is expressed, and the copy from the other parent is silenced. Which parent matters depends on the gene. Some imprinted genes are active only from the father, others only from the mother.\n\nImprinting is not a change in the DNA sequence. The mark is a chemical tag added to the DNA or to the proteins that pack it, and the tag decides whether the gene can be read. More than 100 imprinted genes have been found in mice, and more are added as methods improve. They are not scattered at random. Many sit in clusters, where a single control element can switch a whole group of neighbouring genes on or off together.\n\nThe marks are not the same in every cell. Some imprinted genes are imprinted in some tissues and not in others. The gene UBE3A, discussed below, is a striking case: in most tissues of the body both copies are active, while in nerve cells only the maternal copy works. Tissue-specific imprinting makes the system harder to study, and it also means that a simple rule about one parent is not the whole story.',
        },
        {
          heading: 'How the mark is written and erased',
          body:
            'Every imprinted gene has a timing problem to solve. A mark has to be placed on the gene before fertilisation, and it has to say whether the chromosome came from an egg or from a sperm. The solution is a reset in the [[germline|germline]], the cells that make eggs and sperm. Early germ cells erase old imprints. As a gamete forms, new imprints are written by [[DNA methylation|dna methylation]], which attaches small methyl groups to certain positions in the DNA.\n\nThe key sites are called [[imprinting control regions|imprinting control region]]. They often lie near a gene\'s switch, and they carry a different methylation pattern on the two parental chromosomes. After fertilisation, most of the embryo\'s DNA is stripped of methylation and reprogrammed. Imprinted regions escape this wave and keep their marks. A girl inherits a paternal imprint on one chromosome 15. When she makes eggs, that imprint is erased and replaced by a maternal one. In this way the imprint tracks the parent of the next generation, not the grandparent.\n\nMarks are not just methyl groups. Histone proteins that pack DNA carry their own chemical marks, and some imprinted clusters use them to reinforce a silenced state. Long non-coding RNAs, described in the next section, use another route. The common factor is that all these tags sit on top of the DNA sequence and are maintained through cell division without changing the letters of the code.',
        },
        {
          heading: 'Reading an imprinted cluster',
          body:
            'The best-studied cluster contains [[IGF2|igf2]] and [[H19|h19]] on the short arm of human chromosome 11, and on chromosome 7 in mice. IGF2 is a growth factor, a signal that tells an embryo to take up resources and grow. H19 makes a [[long non-coding RNA|long non-coding rna]], a molecule that is not translated into protein and acts in the control of genes.\n\nAn imprinting control region sits between the two genes. On the maternal chromosome, this region is unmethylated. A protein called CTCF binds it and acts as an [[insulator|insulator]]. The insulator blocks enhancers downstream of H19 from reaching the IGF2 promoter, so IGF2 is off and H19 is on. On the paternal chromosome, the control region is methylated. CTCF cannot bind, the block is gone, and the enhancers switch IGF2 on. One chemical tag, placed in the parent, decides which of the two genes works in the child.\n\nOther clusters use different read-out tools. Some use long non-coding RNAs that coat a region and recruit silencing proteins. Some use boundaries that fold DNA into loops. In 2014, Barlow and Bartolomei summarised the rules. Imprinted genes sit in clusters, are marked in gametes, and are read through a few shared mechanisms, with methylation as the base layer.',
        },
        {
          heading: 'The parental tug of war',
          body:
            'Why would a gene be switched off when it comes from one parent but not the other? In 1991, David Haig and colleagues proposed an answer from the logic of family conflict. Their idea is called the [[parental conflict|parental conflict]] hypothesis.\n\nStart with a foetus. Its paternal and maternal genes care about the same child, but they do not share all of the child\'s relatives. If the mother has other children by other fathers, the maternal genes of the child are shared with those half-siblings with probability one half, while the paternal genes are not shared at all. So in the model, the paternal copy should favour taking as much as possible from the mother for this child. The maternal copy should favour saving some resources for her other children.\n\nThis sets up a tug of war inside the genome. Paternally expressed genes should tend to boost growth, and maternally expressed genes should tend to restrain it. The evidence fits the broad pattern. IGF2 is a paternally active growth signal, and several maternally expressed genes act as brakes. The pattern is not absolute. Many imprinted genes are active in the brain, where the story is about behaviour as much as food supply. In 2003, Wilkins and Haig pointed out that the conflict hypothesis still lacks a compelling explanation for many examples.',
        },
        {
          heading: 'Worked example: relatedness and the growth switch',
          body:
            'Consider a simple model with a mother who has children by different fathers. Suppose a gene copy in a foetus can raise the foetus\'s chance of survival by taking extra food from the mother. Let B be the benefit to the foetus from that extra resource, and C the cost to the next child the mother has. B and C are measured as changes in survival probability.\n\nFor the copy inherited from the mother, the foetus and the mother\'s next child share that copy with probability one half. Hamilton\'s rule counts a benefit of B times 1, because the copy is in the foetus itself, against a cost of C times one half. So the maternal copy favours extra growth when B > C/2, and resists it when C > 2B.\n\nFor the copy inherited from the father, suppose the mother\'s next child has a different father. The next child carries the paternal copy with probability near zero. Then the benefit is B times 1 and the cost is C times 0. The paternal copy favours extra growth for any B above zero.\n\nPut in numbers: if B = 0.10 and C = 0.25, the paternal copy still favours growth, because 0.10 > 0, while the maternal copy resists, because 0.10 < 0.125. Both results follow from standard relatedness values and the stated assumption of mixed paternity. This small arithmetic difference is the engine behind the tug of war. It also predicts which kind of gene each parent should silence: the father\'s copy of a growth brake, and the mother\'s copy of a growth booster.',
        },
        {
          heading: 'When the imprint goes wrong: chromosome 15',
          body:
            'Prader-Willi syndrome and Angelman syndrome show what happens when a parental contribution is missing. Both involve the same stretch of chromosome 15, called 15q11-q13. They give different conditions because several genes in that region are imprinted.\n\n[[Prader-Willi syndrome|prader-willi syndrome]] appears when the paternal contribution is missing. Most cases come from a deletion of the father\'s copy of the region. Some come from two maternal copies of chromosome 15, a state called [[uniparental disomy|uniparental disomy]]. A few come from a fault in the imprinting centre. Infants have weak muscles and feed poorly. Later, many develop an appetite that cannot be switched off, and without care this leads to severe obesity. [[Angelman syndrome|angelman syndrome]] appears when the maternal contribution is missing. The cause can be a deletion on the mother\'s chromosome 15, two paternal copies, a fault in the imprint, or a change in a single gene. Children have severe learning difficulties, little speech, seizures, and a characteristic happy manner.\n\nThe gene behind Angelman syndrome is [[UBE3A|ube3a]]. In most body tissues, both copies of UBE3A work. In nerve cells, the paternal copy is silenced by a long RNA that runs across it, so the brain relies on the maternal copy. Lose that copy, and the brain has no working UBE3A. In Prader-Willi syndrome, several genes in the region, including small regulatory RNAs, are active only from the father. Lose the paternal copy and those genes are absent.',
        },
        {
          heading: 'Parthenogenesis and the need for two parents',
          body:
            'Imprinting helps explain why mammals need two parents, and why a clone of one parent cannot make a healthy mammal. In 2004, Tomohiro Kono and colleagues tested this directly in mice. They built an egg that carried two copies of the maternal genome and no paternal genome. Normal mouse eggs of this kind stop early in development. The team fixed part of the problem by changing the expression of the Igf2 and H19 cluster, using a 13-kilobase deletion. The reconstructed egg grew into a mouse that reached adulthood and was able to reproduce.\n\nThat experiment is strong evidence that imprinting is the barrier to [[parthenogenesis|parthenogenesis]] in mammals, which means reproduction from an unfertilised egg. It also shows that the system is delicately balanced. Both parental marks are needed, and changing a small part of one cluster can tip the balance. Humans have no natural parthenogenesis, and in mammals the egg and the sperm bring different marks to different clusters.',
        },
        {
          heading: 'Why imprinting is risky, and why it was kept',
          body:
            'Imprinting has a cost. With two active copies of a gene, a harmful recessive change in one copy is usually hidden by the other. With only one active copy, any change in that copy shows through. That is why imprinted genes are vulnerable to mutations and deletions: one hit can be enough. Imprinting gives up part of the protection that diploidy normally provides.\n\nEvolution kept the system, so there must be a benefit. The conflict hypothesis is the leading idea, and plants offer a clue from a different direction. In flowering plants, the endosperm that feeds the embryo receives two maternal genomes and one paternal genome. In 1989, Haig and Westoby predicted that genes in the endosperm should be marked by parent, with paternal copies pushing for more resources and maternal copies limiting them. Imprinted expression was later found in maize and in Arabidopsis, and the pattern partly fits the prediction. That a similar system appears in two distant groups suggests that family conflict can shape the genome in more than one branch of life.\n\nImprinting also matters in the clinic. When a child has features of one of the chromosome 15 syndromes, genetic tests look for a missing region, for two copies from one parent, or for a change in methylation at the imprinting centre. The answer tells a family which type of condition is involved and what the chance of recurrence may be. Because the mark is reset in each generation, an imprinting defect can behave quite differently from a deletion when it passes through a family.',
        },
        {
          heading: 'Open questions',
          body:
            'What sets the boundary between genes that are imprinted and those that are not? Why do some genes show imprinting in the brain but not in the body? Why are some imprinted clusters shared between mammals while others differ? The conflict hypothesis explains the growth genes well, but it does not explain every example, and the role of imprinting in behaviour is a young field.\n\nIn medicine, the practical questions are how to test for imprinting faults early, how to advise families who carry a deletion or an imprinting defect, and whether a silent copy can be switched back on. For Angelman syndrome, one idea is to wake the paternal copy of UBE3A in nerve cells. A small set of genes carries a record of which parent gave them. When that record is lost or misread, the result is a lifelong condition. How the record is written, and why it exists, remains a central question in the biology of families.',
        },
      ],
      connections: [
        'Jumping Genes: How Transposons Shaped Genomes: both topics turn on methylation and other marks that silence stretches of DNA without changing the sequence.',
        'The Evolution of Eusociality: relatedness is the key idea in both this lesson and the evolution of helping behaviour.',
        'The Biology of Bdelloid Rotifers: both show how unusual ways of passing on a genome change what an organism needs from its relatives.',
      ],
      uncertainty:
        'How many human genes are truly imprinted, how imprinting shapes behaviour, why some clusters differ between mammals and plants, and whether silent copies can be safely switched back on in patients are open.',
      career: 'Medical geneticists, developmental biologists, evolutionary biologists, epigeneticists, genetic counsellors and paediatricians.',
      sources: [
        {
          label: 'Haig and Westoby, Parent-specific gene expression and the triploid endosperm (1989)',
          url: 'https://doi.org/10.1086/284971',
        },
        {
          label: 'Moore and Haig, Genomic imprinting in mammalian development: a parental tug-of-war (1991)',
          url: 'https://doi.org/10.1016/0168-9525(91)90230-n',
        },
        {
          label: 'DeChiara, Robertson and Efstratiadis, Parental imprinting of the mouse insulin-like growth factor II gene (1991)',
          url: 'https://doi.org/10.1016/0092-8674(91)90513-x',
        },
        {
          label: 'Reik and Walter, Genomic imprinting: parental influence on the genome (2001)',
          url: 'https://doi.org/10.1038/35047554',
        },
        {
          label: 'Wilkins and Haig, What good is genomic imprinting: the function of parent-specific gene expression (2003)',
          url: 'https://doi.org/10.1038/nrg1062',
        },
        {
          label: 'Kono et al., Birth of parthenogenetic mice that can develop to adulthood (2004)',
          url: 'https://doi.org/10.1038/nature02402',
        },
        {
          label: 'Cassidy et al., Prader-Willi syndrome (2012)',
          url: 'https://doi.org/10.1038/gim.0b013e31822bead0',
        },
        {
          label: 'Barlow and Bartolomei, Genomic imprinting in mammals (2014)',
          url: 'https://doi.org/10.1101/cshperspect.a018382',
        },
        {
          label: 'Buiting et al., Angelman syndrome: insights into a rare neurogenetic disorder (2016)',
          url: 'https://doi.org/10.1038/nrneurol.2016.133',
        },
      ],
    },
  ],
};
