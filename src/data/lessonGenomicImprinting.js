export const DEEP_BIOLOGY_AI = {
  id: 'extra-weird-biology-ai',
  title: 'Weird Biology: Genomic Imprinting',
  intro:
    'For a small set of genes, the copy from one parent is active and the copy from the other is silent. This is genomic imprinting. It explains two different diseases from the same chromosome region, it shapes brain development, and it points to a tug of war between maternal and paternal genes.',
  topics: [
    {
      id: 'genomic-imprinting',
      title: 'Genomic Imprinting: The Parental Tug of War',
      kicker: 'Weird Biology',
      minutes: 28,
      reviewed: false,
      story:
        'In 1991, a team led by Thomas DeChiara and Argiris Efstratiadis studied a gene in mice called [[IGF2|igf2]]. They broke the gene and followed the offspring. When the broken copy came from the father, the pups were small. When it came from the mother, the pups grew to a normal size. The difference was not in the DNA sequence but in which parent passed it on. Only the paternal copy of IGF2 was active in most of the embryo, while the maternal copy was silent. Human genetics offered a second clue at the same time. Two very different conditions, [[Prader-Willi syndrome|prader-willi syndrome]] and [[Angelman syndrome|angelman syndrome]], both map to the same small region of chromosome 15. Which condition a child has depends on which parent supplied the faulty copy. This lesson explains how a gene can carry a tag of its parent of origin, how the tag is written, and why evolution may have built such a strange system.',
      sections: [
        {
          heading: 'Two copies, one switched off',
          body:
            'Most genes come in pairs: one [[allele|allele]] from the mother, one from the father, and usually both are active in a cell. [[Genomic imprinting|genomic imprinting]] breaks that rule for a small set of genes. For these genes, only the copy from one parent is expressed, and the copy from the other parent is silenced. Which parent matters depends on the gene. Some imprinted genes are active only from the father, others only from the mother.\n\nImprinting is not a change in the DNA sequence. The mark is a chemical tag added to the DNA or to the proteins that pack it, and the tag decides whether the gene can be read. More than 100 imprinted genes have been found in mice, and more are added as methods improve. In 2007, Wilkinson, Davies and Isles estimated that imprinted genes make up less than 1 percent of mammalian genes. The number is small, but the effects are not: many of these genes are expressed in the brain and influence physiology and behaviour.\n\nImprinted genes are not scattered at random. Many sit in clusters, where a single control element can switch a whole group of neighbouring genes on or off together.\n\nThe marks are not the same in every cell. Some imprinted genes are imprinted in some tissues and not in others. The gene UBE3A, discussed below, is a striking case: in most tissues of the body both copies are active, while in nerve cells only the maternal copy works. Tissue-specific imprinting makes the system harder to study, and it also means that a simple rule about one parent is not the whole story.',
        },
        {
          heading: 'How the mark is written and erased',
          body:
            'Every imprinted gene has a timing problem to solve. A mark has to be placed on the gene before fertilisation, and it has to say whether the chromosome came from an egg or from a sperm. The solution is a reset in the [[germline|germline]], the cells that make eggs and sperm. Early germ cells erase old imprints. As a gamete forms, new imprints are written by [[DNA methylation|dna methylation]], which attaches small methyl groups to certain positions in the DNA.\n\nThe key sites are called [[imprinting control regions|imprinting control region]]. They often lie near a gene\'s switch, and they carry a different methylation pattern on the two parental chromosomes. After fertilisation, most of the embryo\'s DNA is stripped of methylation and reprogrammed. Imprinted regions escape this wave and keep their marks. A girl inherits a paternal imprint on one chromosome 15. When she makes eggs, that imprint is erased and replaced by a maternal one. In this way the imprint tracks the parent of the next generation, not the grandparent.\n\nMarks are not just methyl groups. Histone proteins that pack DNA carry their own chemical marks, and some imprinted clusters use them to reinforce a silenced state. Long non-coding RNAs, described in the next section, use another route. The common factor is that all these tags sit on top of the DNA sequence and are maintained through cell division without changing the letters of the code.\n\nMethylation is dynamic across development. Greenberg and Bourc\'his reviewed the evidence in 2019 and described waves of erasure and re-establishment at different stages, in the germline and in the early embryo. Methylation acts at CpG-rich promoters, in gene bodies and on transposable elements, and the machinery that writes and removes it is linked to several genetic diseases. Imprinting control regions have to survive these genome-wide waves with their parent-specific marks intact. That is a demanding job, and it explains why faults in the machinery can produce a whole family of disorders.',
        },
        {
          heading: 'The enzyme toolkit: writers, erasers and readers',
          body:
            'The mark is not a single substance with a single switch. It is maintained by a family of enzymes, and the same toolkit is used in many parts of the genome. In 2018, Frank Lyko reviewed the DNA methyltransferase family. The canonical enzymes are DNMT1, DNMT3A and DNMT3B. The usual division of labour is that DNMT3A and DNMT3B add methyl groups to DNA that has none, while DNMT1 copies existing marks onto the new strand after replication. The review noted that their functions go beyond these traditional roles and include transcriptional silencing, activation and post-transcriptional regulation by DNMT2-dependent tRNA methylation.\n\nRemoving a mark also takes enzymes. In 2013, Kohli and Zhang described how [[TET enzymes|tet enzyme]] oxidise 5-methylcytosine, the methylated base, to a modified form called 5-hydroxymethylcytosine. That intermediate can be lost passively when DNA replicates, or converted back to cytosine through further oxidation and [[base excision repair|base excision repair]] started by [[thymine DNA glycosylase|thymine dna glycosylase]], also called TDG. Together, [[DNA methyltransferase|dna methyltransferase]] and TET activity give the cell a cycle of adding and removing the mark.\n\nFor imprinting, this matters because an imprint must survive many cell divisions in the body and then be erased and rewritten in a new generation. The enzymes are the pen, the eraser and the copying machine.',
        },
        {
          heading: 'Reading an imprinted cluster',
          body:
            'The best-studied cluster contains [[IGF2|igf2]] and [[H19|h19]] on the short arm of human chromosome 11, and on chromosome 7 in mice. IGF2 is a growth factor, a signal that tells an embryo to take up resources and grow. H19 makes a [[long non-coding RNA|long non-coding rna]], a molecule that is not translated into protein and acts in the control of genes.\n\nAn imprinting control region sits between the two genes. On the maternal chromosome, this region is unmethylated. A protein called CTCF binds it and acts as an [[insulator|insulator]]. The insulator blocks enhancers downstream of H19 from reaching the IGF2 promoter, so IGF2 is off and H19 is on. On the paternal chromosome, the control region is methylated. CTCF cannot bind, the block is gone, and the enhancers switch IGF2 on. One chemical tag, placed in the parent, decides which of the two genes works in the child.\n\nOther clusters use different read-out tools. Some use long non-coding RNAs that coat a region and recruit silencing proteins. Some use boundaries that fold DNA into loops. In 2014, Barlow and Bartolomei summarised the rules. Imprinted genes sit in clusters, are marked in gametes, and are read through a few shared mechanisms, with methylation as the base layer.',
        },
        {
          heading: 'The parental tug of war',
          body:
            'Why would a gene be switched off when it comes from one parent but not the other? In 1991, David Haig and colleagues proposed an answer from the logic of family conflict. Their idea is called the [[parental conflict|parental conflict]] hypothesis.\n\nStart with a foetus. Its paternal and maternal genes care about the same child, but they do not share all of the child\'s relatives. If the mother has other children by other fathers, the maternal genes of the child are shared with those half-siblings with probability one half, while the paternal genes are not shared at all. So in the model, the paternal copy should favour taking as much as possible from the mother for this child. The maternal copy should favour saving some resources for her other children.\n\nThis sets up a tug of war inside the genome. Paternally expressed genes should tend to boost growth, and maternally expressed genes should tend to restrain it. The evidence fits the broad pattern. IGF2 is a paternally active growth signal, and several maternally expressed genes act as brakes.\n\nHaig tested the kinship theory in more detail in 2000 and 2004 by comparing four well-studied clusters in mice, around Igf2, Igf2r, callipyge and Gnas. The Igf2 and Igf2r clusters contain paternally expressed transcripts that boost prenatal growth and maternally expressed transcripts that restrain it, which is what the theory predicts. The callipyge and Gnas clusters mainly affect lipid and energy metabolism. For Gnas, the theory predicted that maternally expressed transcripts would favour higher heat production in [[brown adipose tissue|brown adipose tissue]], the fat that burns fuel for heat in young animals that huddle together. Knockout mice gave provisional support. The effects on white fat have resisted a tidy explanation. So the evidence is strongest for growth, and messier for metabolism.',
        },
        {
          heading: 'Where the theory struggles',
          body:
            'The conflict hypothesis is the leading idea, but it is not a complete explanation. In 2003, Wilkins and Haig listed three hypotheses that have been offered for imprinting. One says imprinting increases evolvability in a changing environment. A second says it protects the mother from invasive trophoblast cells of the placenta. The third is the kinship or conflict hypothesis. The authors concluded that the third has the most theoretical development and the best support from known imprinted genes, but that it still lacks a compelling explanation for many examples.\n\nThe pattern across species is also uneven. Some genes that are imprinted in mice are not imprinted in humans, and the list is not identical across mammals. In mice, the receptor gene that clears IGF2, called Igf2r, is expressed mainly from the maternal copy. In humans, IGF2R is not imprinted. A theory built on family conflict has to explain why a gene can be imprinted in one species and biallelic in another. Sometimes the answer is the mating system and the pattern of parental care; sometimes it is not.\n\nThere is a further complication. Some imprinted genes are active in the brain, where the story is about behaviour and neural development rather than about food supply. Other clusters affect fat, metabolism and heat production. Imprinting may have started as a growth conflict and then been put to use in other systems, or several pressures may have shaped it. The honest summary is that parental conflict explains the core of the system well, and that the rest is still being worked out.',
        },
        {
          heading: 'Imprinting before the placenta: marsupials and monotremes',
          body:
            'Imprinting is not a mammal-wide rule with one mechanism. In 2009, Renfree and colleagues reviewed imprinted genes in marsupials and monotremes. They noted that imprinting is widespread among eutherian mammals (the placental group) and also occurs in [[marsupial|marsupial]]. Most imprinted genes are expressed in the placenta, but the brain is also a favoured site. The authors concluded that imprinting evolved in therian mammals, the group that contains marsupials and placentals, before the split between the two lineages. The lineages then kept changing their mechanisms, so the number of imprinted genes and their regulation differ between them.\n\n[[Monotreme|monotreme]], the egg-laying mammals such as the platypus and the echidna, gave a more surprising result. The review found no evidence for genomic imprinting in monotremes, even though monotremes also form a short-lived placenta and transfer nutrients from mother to embryo. The authors drew a careful conclusion: imprinting was not essential for the evolution of the placenta and its role in nutrient transfer. The elaboration of imprinted genes in marsupials and eutherians is associated with viviparity, the habit of giving birth to live young.\n\nFor the student, this is a good test of the kinship theory. The theory predicts conflict wherever maternal and paternal interests differ, and it works well in marsupials and eutherians. Monotremes show that the same conflict does not always produce the same set of imprinted genes. History matters: what a lineage inherits and what it does with it shape the final pattern.',
        },
        {
          heading: 'Imprints in the brain',
          body:
            'Many imprinted genes are expressed in the brain. Wilkinson, Davies and Isles reviewed this field in 2007 and argued that imprinted genes influence brain development and function. Because the genes are active from only one parental copy, a change in that copy cannot be masked by the other, which gives such changes a strong effect on neural development.\n\nThe two chromosome 15 syndromes are the clearest human examples. In Angelman syndrome, loss of the maternal copy of UBE3A in nerve cells is linked to severe learning disability, little speech and seizures. In Prader-Willi syndrome, loss of paternal genes in the same region is linked to weak muscles in infancy and, later, an appetite that cannot be switched off. Both conditions show that the brain depends on a specific parental contribution to a small set of genes.\n\nImprinting in the brain also raises a question for the conflict theory. If a gene is active in the brain from one parent only, what family conflict does it serve? One idea is that brain genes shape behaviour that affects the flow of resources between relatives. Another is that some brain effects are side consequences of marks set for other reasons. The evidence for either idea is still thin. The field is young, and much of what is known comes from mice and from rare human disorders.',
        },
        {
          heading: 'When the imprint goes wrong: chromosome 15',
          body:
            'Prader-Willi syndrome and Angelman syndrome show what happens when a parental contribution is missing. Both involve the same stretch of chromosome 15, called 15q11-q13. They give different conditions because several genes in that region are imprinted.\n\n[[Prader-Willi syndrome|prader-willi syndrome]] appears when the paternal contribution is missing. Most cases come from a deletion of the father\'s copy of the region. Some come from two maternal copies of chromosome 15, a state called [[uniparental disomy|uniparental disomy]]. A few come from a fault in the imprinting centre. Infants have weak muscles and feed poorly. Later, many develop an appetite that cannot be switched off, and without care this leads to severe obesity. [[Angelman syndrome|angelman syndrome]] appears when the maternal contribution is missing. The cause can be a deletion on the mother\'s chromosome 15, two paternal copies, a fault in the imprint, or a change in a single gene. Children have severe learning difficulties, little speech, seizures, and a characteristic happy manner.\n\nThe gene behind Angelman syndrome is [[UBE3A|ube3a]]. In most body tissues, both copies of UBE3A work. In nerve cells, the paternal copy is silenced by a long RNA that runs across it, so the brain relies on the maternal copy. Lose that copy, and the brain has no working UBE3A. In Prader-Willi syndrome, several genes in the region, including small regulatory RNAs, are active only from the father. Lose the paternal copy and those genes are absent.',
        },
        {
          heading: 'Other imprinting disorders',
          body:
            'Chromosome 15 is not the only place where imprinting goes wrong. An [[imprinting disorder|imprinting disorder]] is a condition caused by a fault in an imprinted region or in the machinery that marks it. Eggermann and colleagues reviewed the group in 2015 and described several syndromes with overlapping patterns of molecular change. The changes include alterations in regulation, dosage and DNA sequence, and they produce a range of clinical conditions. Yet the review also found common themes: most of these disorders affect growth, development and metabolism, and many share molecular mechanisms.\n\n[[Beckwith-Wiedemann syndrome|beckwith-wiedemann syndrome]] is an overgrowth condition linked to imprinted regions on chromosome 11, with features that can include excessive growth and a higher risk of some childhood cancers. [[Silver-Russell syndrome|silver-russell syndrome]] causes severe growth restriction and is linked to changes in imprinted regions on chromosome 11 and chromosome 7. Both conditions show how the same imprinting machinery that controls normal growth can produce disease when the balance is disturbed.\n\nAnother line of evidence comes from [[Assisted reproduction|assisted reproduction]]. It refers to fertility treatments such as in vitro fertilisation. In 2008, Amor and Halliday reviewed known imprinting syndromes and their link with these technologies. They identified nine imprinting syndromes, and they found that current evidence linked assisted reproduction with only three: Beckwith-Wiedemann syndrome, Angelman syndrome and a maternal hypomethylation syndrome. The association seemed restricted to syndromes where the imprinting change takes the form of lost methylation on the maternal allele. Yet studies of gametes and early embryos suggested that the procedures could be linked to too much methylation as well as too little, and on paternal as well as maternal alleles. The review stressed that the magnitude of the risk was still unknown.\n\nThe practical point is simple. Imprinting is a delicate marking system, and anything that disturbs early development can disturb it. Genetic tests can now look for missing regions, two copies from one parent, or altered methylation at control regions. That gives families a more precise diagnosis than a clinical description alone.',
        },
        {
          heading: 'Testing for imprinting disorders',
          body:
            'Imprinting disorders can be hard to diagnose because the signs overlap. In 2013, Poole and colleagues described the problem from a testing laboratory\'s view. The clinical features, especially abnormal growth before and after birth, are heterogeneous and overlap between syndromes. The molecular causes include mutation, [[epimutation|epimutation]], [[copy number variation|copy number variation]] and chromosomal errors, and these can be complicated by [[somatic mosaicism|somatic mosaicism]] and by methylation defects at several loci at once.\n\nThe team performed comprehensive methylation analysis of imprinted genes in 285 patients with features of an imprinting disorder, some with a molecular diagnosis and some without. Among 91 patients with a diagnosed epimutation, 20 (22 percent) had methylation defects at additional imprinted loci. Those patients had a higher frequency of developmental delay and congenital anomalies than patients with isolated epimutations, which suggests that multi-locus hypomethylation is linked to a wider clinical picture. Among 194 patients with features of an imprinting disorder but no molecular diagnosis, the team found 15 (8 percent) with methylation anomalies, including diagnoses that had been missed and some that were unexpected.\n\nThe practical lesson is that testing one gene or one region is not always enough. A patient with a classic presentation can carry a second defect elsewhere, and a patient with unusual features can have a methylation defect that no one suspected. The study also shows why clinics share data: rare patterns only become visible when many patients are compared.',
        },
        {
          heading: 'Worked example: relatedness and the growth switch',
          body:
            'Consider a simple model with a mother who has children by different fathers. Suppose a gene copy in a foetus can raise the foetus\'s chance of survival by taking extra food from the mother. Let B be the benefit to the foetus from that extra resource, and C the cost to the next child the mother has. B and C are measured as changes in survival probability.\n\nFor the copy inherited from the mother, the foetus and the mother\'s next child share that copy with probability one half. Hamilton\'s rule counts a benefit of B times 1, because the copy is in the foetus itself, against a cost of C times one half. So the maternal copy favours extra growth when B > C/2, and resists it when C > 2B.\n\nFor the copy inherited from the father, suppose the mother\'s next child has a different father. The next child carries the paternal copy with probability near zero. Then the benefit is B times 1 and the cost is C times 0. The paternal copy favours extra growth for any B above zero.\n\nPut in numbers: if B = 0.10 and C = 0.25, the paternal copy still favours growth, because 0.10 > 0, while the maternal copy resists, because 0.10 < 0.125. Both results follow from standard relatedness values and the stated assumption of mixed paternity. This small arithmetic difference is the engine behind the tug of war. It also predicts which kind of gene each parent should silence: the father\'s copy of a growth brake, and the mother\'s copy of a growth booster.',
        },
        {
          heading: 'Worked example: relatedness when paternity is mixed',
          body:
            'The first worked example used a gene that raises growth and a cost paid by the mother. The result depends on how much a copy in one offspring shares with a copy in a sibling. In a family where the same male fathers all the offspring of a female, full siblings share about half their genes through each parent. The relatedness of an offspring\'s maternal copy to a sibling\'s maternal copy is 0.5, and the same is true for paternal copies. The growth enhancer is favoured when the benefit B is greater than half the cost C, and this condition is the same for both parents, so the tug of war is weak.\n\nNow change the family. Suppose a female mates with several males, so that the average offspring is a maternal half-sibling to the next one. The maternal copy still has relatedness 0.5 to the next offspring, because both share the same mother. The paternal copy has relatedness 0 when the next offspring has a different father. If litters are a mix, the average relatedness falls. For example, if half of the next offspring are full siblings and half are maternal half-siblings, the paternal copy has an average relatedness of 0.5 times 0.5 plus 0.5 times 0, which is 0.25. The maternal copy still has 0.5.\n\nUse B = 0.10 and C = 0.30 in the rule B greater than r times C, where r is relatedness. For the maternal copy, r times C is 0.5 times 0.30 = 0.15, and 0.10 is less than 0.15, so selection opposes the enhancer. For the paternal copy, r times C is 0.25 times 0.30 = 0.075, and 0.10 is greater than 0.075, so selection favours the enhancer. In this example the paternal interest favours more growth, and the maternal interest opposes it.\n\nThe calculation is a toy model, not a measurement. It ignores inbreeding, overlapping generations, and the fact that a mother can adjust her investment after birth. Its value is to show how a change in mating system can switch the tug of war on or off. The kinship theory predicts stronger conflict when paternity is mixed, and that prediction can be tested by comparing imprinted gene sets across species with different mating systems.',
        },
        {
          heading: 'Worked example: gene dosage in a bimaternal embryo',
          body:
            'A second way to see the problem is to count active copies. Imagine two imprinted genes with opposite marks. Gene A is active only from the paternal copy. Gene B is active only from the maternal copy. In an embryo with one maternal genome and one paternal genome, the active dose is one copy of A and one copy of B.\n\nNow change the parents who supply the genomes. In an embryo built from two maternal genomes, there are two maternal copies of B and no paternal copy of A. The active dose is zero copies of A and two copies of B. In an embryo built from two paternal genomes, the dose is reversed: two copies of A and zero copies of B.\n\nNeither embryo has the normal dose. A parthenogenetic embryo from two maternal genomes lacks all paternal-only products and doubles all maternal-only products. A similar imbalance in the other direction affects embryos from two paternal genomes. Real imprinted clusters contain several such genes, each with its own switch, so the mismatch is spread across many systems.\n\nThis helps explain the 2004 mouse experiment by Kono and colleagues. They made a bimaternal mouse by altering the Igf2 and H19 cluster, and the parthenote reached adulthood. The paper reported a marked reduction in aberrantly expressed genes, not the complete absence of imbalance. The model table shows why: fixing one cluster changes the dose of the genes in that cluster, while other imprinted genes can still be present in the wrong number of active copies.',
        },
        {
          heading: 'Parthenogenesis and the need for two parents',
          body:
            'Imprinting helps explain why mammals need two parents, and why a clone of one parent cannot make a healthy mammal. In 2004, Tomohiro Kono and colleagues tested this directly in mice. They built an egg that carried two copies of the maternal genome and no paternal genome. Normal mouse eggs of this kind stop early in development. The team fixed part of the problem by changing the expression of the Igf2 and H19 cluster, using a 13-kilobase deletion. The reconstructed egg grew into a mouse that reached adulthood and was able to reproduce.\n\nThat experiment is strong evidence that imprinting is the barrier to [[parthenogenesis|parthenogenesis]] in mammals, which means reproduction from an unfertilised egg. It also shows that the system is delicately balanced. Both parental marks are needed, and changing a small part of one cluster can tip the balance. Humans have no natural parthenogenesis, and in mammals the egg and the sperm bring different marks to different clusters.',
        },
        {
          heading: 'Imprinting in flowering plants',
          body:
            'Imprinting is not unique to mammals. In flowering plants, the seed contains a special tissue called the [[endosperm|endosperm]], which feeds the developing embryo. In most flowering plants, the endosperm receives two maternal genomes and one paternal genome. In 1989, Haig and Westoby predicted that genes in the endosperm should carry parent-specific marks, with paternal copies pushing for more resources and maternal copies limiting them. Imprinted expression was later found in maize and in Arabidopsis, and the pattern partly fits the prediction.\n\nIn 2016, Gehring and Satyaki reviewed the links between the endosperm and imprinting. In plants, imprinting is concentrated in the endosperm rather than in the embryo as a whole, and the genes and molecular marks involved differ from those in mammals. The similarities in the conflict logic, combined with the differences in the machinery, suggest that imprinting evolved separately in flowering plants and mammals. Family conflict is a general problem in the evolution of seeds and pregnancy, and it has been solved more than once.',
        },
        {
          heading: 'Why imprinting is risky, and why it was kept',
          body:
            'Imprinting has a cost. With two active copies of a gene, a harmful recessive change in one copy is usually hidden by the other. With only one active copy, any change in that copy shows through. That is why imprinted genes are vulnerable to mutations and deletions: one hit can be enough. Imprinting gives up part of the protection that diploidy normally provides.\n\nEvolution kept the system, so there must be a benefit. The conflict hypothesis is the leading idea. A second benefit may come from dosage control. Some imprinted genes need to be expressed at a precise level, and a single active copy may make that level easier to tune or to coordinate with the mother\'s supply. There is also the proposal that imprinting protects the mother from an invasive placenta. None of these ideas rules out the others, and more than one pressure may operate on different clusters.\n\nImprinting also matters in the clinic. When a child has features of one of the chromosome 15 syndromes, genetic tests look for a missing region, for two copies from one parent, or for a change in methylation at the imprinting centre. The answer tells a family which type of condition is involved and what the chance of recurrence may be. Because the mark is reset in each generation, an imprinting defect can behave quite differently from a deletion when it passes through a family.',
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
        'How many human genes are truly imprinted, how imprinting shapes behaviour, why some clusters differ between mammals and plants, how much assisted reproduction raises the risk of imprinting disorders, and whether silent copies can be safely switched back on in patients are open.',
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
          label: 'Haig, The kinship theory of genomic imprinting (2000)',
          url: 'https://doi.org/10.1146/annurev.ecolsys.31.1.9',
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
          label: 'Renfree et al., Evolution of genomic imprinting: insights from marsupials and monotremes (2009)',
          url: 'https://doi.org/10.1146/annurev-genom-082908-150026',
        },
        {
          label: 'Lyko, The DNA methyltransferase family: a versatile toolkit for epigenetic regulation (2018)',
          url: 'https://doi.org/10.1038/nrg.2017.80',
        },
        {
          label: 'Kohli and Zhang, TET enzymes, TDG and the dynamics of DNA demethylation (2013)',
          url: 'https://doi.org/10.1038/nature12750',
        },
        {
          label: 'Poole et al., Targeted methylation testing of a patient cohort broadens the epigenetic and clinical description of imprinting disorders (2013)',
          url: 'https://doi.org/10.1002/ajmg.a.36049',
        },
        {
          label: 'Kono et al., Birth of parthenogenetic mice that can develop to adulthood (2004)',
          url: 'https://doi.org/10.1038/nature02402',
        },
        {
          label: 'Haig, Genomic imprinting and kinship: how good is the evidence? (2004)',
          url: 'https://doi.org/10.1146/annurev.genet.37.110801.142741',
        },
        {
          label: 'Wilkinson, Davies and Isles, Genomic imprinting effects on brain development and function (2007)',
          url: 'https://doi.org/10.1038/nrn2235',
        },
        {
          label: 'Amor and Halliday, A review of known imprinting syndromes and their association with assisted reproduction technologies (2008)',
          url: 'https://doi.org/10.1093/humrep/den310',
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
          label: 'Eggermann et al., Imprinting disorders: a group of congenital disorders with overlapping patterns of molecular changes affecting imprinted loci (2015)',
          url: 'https://doi.org/10.1186/s13148-015-0143-8',
        },
        {
          label: 'Buiting et al., Angelman syndrome: insights into a rare neurogenetic disorder (2016)',
          url: 'https://doi.org/10.1038/nrneurol.2016.133',
        },
        {
          label: 'Gehring and Satyaki, Endosperm and imprinting, inextricably linked (2016)',
          url: 'https://doi.org/10.1104/pp.16.01353',
        },
        {
          label: 'Greenberg and Bourc\'his, The diverse roles of DNA methylation in mammalian development and disease (2019)',
          url: 'https://doi.org/10.1038/s41580-019-0159-6',
        },
      ],
    },
  ],
};
