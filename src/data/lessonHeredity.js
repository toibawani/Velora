export const BIOLOGY_HEREDITY = {
  id: 'extra-heredity',
  title: 'The rules of inheritance',
  intro: 'How a monk with peas found the arithmetic of heredity.',
  topics: [
    {
      id: 'heredity',
      title: 'Heredity',
      kicker: 'Why children resemble parents without copying them',
      minutes: 14,
      reviewed: false,
      story:
        'In the 1850s an Augustinian friar named Gregor Mendel bred pea plants in the monastery garden at Brno, in what is now the Czech Republic. He crossed plants with round seeds and plants with wrinkled seeds, and counted. The first generation were all round. The second generation were 5,474 round and 1,850 wrinkled, a ratio of 2.96 to 1. He did the same with six other pairs of traits and got ratios close to 3 to 1 each time. Then he did something unusual for the period: he proposed a mechanism. Each plant carries two factors for each trait, one from each parent; the factors separate when gametes form; and one can mask the other. The paper was published in 1866, read by almost nobody, and rediscovered in 1900. Its arithmetic is the foundation of genetics, and its reception is a lesson in how a good idea can wait for a field to be ready. Mendel was not lucky. He was careful, and he chose a problem simple enough to yield to counting. That choice of problem is as important as the answer, because most of biology is not as tidy as a pea, and the tidy parts had to be found before anyone could see the messy ones.',
      sections: [
        {
          heading: 'The mechanism in one paragraph',
          body:
            'A [[gene]] is a length of DNA that carries the instructions for a product or a trait. Most animals and plants have two copies of each [[chromosome]], so two copies of each gene, one inherited from each parent. These copies are called [[alleles|allele]], and they can differ in sequence. If one allele\'s effect is visible when both are present, it is called [[dominant]]; if it is visible only when both copies are the same, it is [[recessive]]. When the organism makes [[gametes|gamete]], the two copies separate, so each gamete carries one. When two gametes fuse, the offspring gets two again. That is the whole of Mendel\'s model, and it predicts the 3:1 ratio because a cross between two [[heterozygotes|heterozygote]] produces four equally likely combinations, three of which show the dominant trait. The ratio is not approximate biology. It is the arithmetic of independent assortment, and it holds when the genes are on different chromosomes. The words [[genotype]] and [[phenotype]] name the two things the model separates: the genotype is the set of alleles an organism carries, and the phenotype is the trait that appears. Keeping them apart is the first discipline of genetics, because confusing them is the source of most of the mistakes.',
        },
        {
          heading: 'Why the peas worked',
          body:
            'Mendel succeeded partly because he chose well. Peas are easy to grow, each plant self-fertilises until it is deliberately crossed, and the traits he picked have clear alternatives with no intermediate forms. He also counted, which was uncommon: earlier breeders described varieties but did not tabulate thousands of offspring. The choice of traits mattered for a deeper reason. A trait controlled by one gene with two alleles gives a clean ratio; a trait controlled by many genes gives a continuous range, and a continuous range hides the arithmetic. Most human traits, including height and intelligence, are of the second kind, which is why the simple 3:1 story is a poor guide to human inheritance and why the early twentieth century produced so much bad science by applying it there. The contrast between the two kinds of trait has a name: monogenic versus polygenic. Mendel\'s peas were monogenic, and that is why they gave a ratio. Height is polygenic, and that is why it gives a bell curve. The bell curve is not a failure of the model. It is what the model predicts when many genes each add a small effect.',
        },
        {
          heading: 'Linked genes, and the exception that proved useful',
          body:
            'Mendel\'s second law says factors for different traits are inherited independently. That is true when the genes are on separate chromosomes, and false when they are close together on the same one. Thomas Hunt Morgan\'s fruit-fly work from 1910 showed this. Genes on the same chromosome tend to travel together, and the further apart they are, the more often a crossover between them separates them. The frequency of [[recombination]] is therefore a rough measure of distance, and it is the basis of genetic mapping. The exception became a tool: by counting how often two traits were inherited together, Morgan\'s group could estimate how far apart their genes were, without ever seeing a chromosome under a microscope. That is a general pattern in science: a law that fails in a specific way often tells you more than one that holds everywhere. Linkage has a second consequence that matters for medicine. The [[X chromosome]] carries many genes and males have only one copy, so a recessive allele on the X shows up in men far more often than in women, who have a second X that can carry a working copy. Red-green colour blindness and haemophilia are the standard examples. The ratio is not a quirk of a family. It follows from the chromosome count, and it is why a [[pedigree]] that shows only males affected is a clue to a [[sex-linked]] gene. A clinician reading that pedigree is doing the same arithmetic Mendel did, with a different set of symbols and a patient in front of her.',
        },
        {
          heading: 'Worked example: a cross with two traits',
          body:
            'Cross a plant that is heterozygous for seed shape (Rr, round dominant) and heterozygous for seed colour (Yy, yellow dominant). Each parent makes four kinds of gamete in equal numbers: RY, Ry, rY, ry. A 4 × 4 grid gives 16 equally likely combinations. Nine show both dominant traits, three show round and green, three show wrinkled and yellow, and one shows wrinkled and green: the classic 9:3:3:1 ratio. Now take a real question. Two parents are both RrYy. What is the chance a child plant has wrinkled green seeds? Only the rryy combination gives it, and there is one such square in 16, so the chance is 1 in 16, or 6.25 percent. The arithmetic is simple and it is the same arithmetic used in [[genetic counselling]], where the letters stand for disease alleles and the answer is a risk rather than a seed colour. The grid is also a way to see why independent assortment matters: if the two genes were linked, the four gametes would not be equal, and the 9:3:3:1 ratio would collapse into something closer to 3:1.',
        },
        {
          heading: 'Epigenetics: inheritance without a change in sequence',
          body:
            'Mendel\'s model assumes the only thing passed down is the DNA sequence. That is mostly true, but not entirely. [[Epigenetics]] studies chemical marks on DNA and on the proteins it wraps around, marks that change how a gene is read without changing its letters. Some of these marks can be passed from parent to child, at least for a generation or two, and they can be shaped by environment: famine, stress and diet have all been linked to epigenetic changes in animal studies. Whether such inheritance matters much in humans is still debated, and the popular press has run well ahead of the evidence. The reason to mention it here is that it is the first well-supported exception to the sequence-only model, and it shows that heredity is not just the copying of a text but the copying of a text with annotations. The annotations are real, but they are less stable than the text, and that difference is what makes them interesting rather than revolutionary.',
        },
        {
          heading: 'Heritability and what it does not mean',
          body:
            '[[Heritability]] is the fraction of variation in a trait in a population that is due to genetic variation. It is a ratio of variances, not a property of a gene, and it is measured in a particular population living in a particular environment. A heritability of 0.8 for height does not mean that 80 percent of your height came from your genes. It means that, in that population, 80 percent of the differences between people are associated with genetic differences. Move the same people to a different environment and the number changes, because the environmental variance changes. Heritability is also not destiny: a highly heritable trait can still be changed by environment, and a trait with low heritability can be almost entirely genetic if the environment is uniform. The misuse of heritability in politics and in popular science is one of the most persistent errors in the field, and it is worth naming explicitly, because the arithmetic is correct and the conclusion drawn from it is often not.',
        },
        {
          heading: 'The mistake: genes determine traits',
          body:
            'The common mistake is to think a gene specifies a trait the way a blueprint specifies a room. A gene specifies a product, usually a protein, and the trait emerges from that product interacting with other genes and with the environment. Identical twins share all their genes and differ in height, health and personality, which is a direct measurement of how much is not genetic. A second mistake is to think dominant means common or stronger. Dominance describes what is visible in a heterozygote, not how frequent an allele is or how useful it is. A rare disease allele can be dominant, and a common allele can be recessive. The third mistake is to treat the 3:1 ratio as a law of nature. It is a prediction that holds under specific conditions, and most real traits do not meet them. A fourth mistake is to confuse heritability with genetic determinism, which is the error behind most of the bad applications of genetics to people.',
        },
        {
          heading: 'What is not settled',
          body:
            'How much of the variation in complex human traits is genetic is a live empirical question, and the answer differs by trait and by population. The genetic contribution to a trait measured in one environment does not transfer to another, because heritability is a ratio of variances, not a property of a gene. Epigenetics, the study of chemical marks on DNA that can change gene expression without changing the sequence, is real and its importance for inheritance across generations in mammals is still being worked out; some claims in the popular press run well ahead of the evidence. And the question of what to do with genetic risk information is a policy question that genetics cannot answer. The rules of inheritance are well understood, and they are taught in school. What they mean for a person, and for a family deciding whether to test, is not a matter of arithmetic. Whether genetic screening should be offered routinely, and who should pay, are questions the arithmetic cannot settle.',
        },
      ],
      connections: [
        'Cell biology explains the chromosomes that carry the alleles.',
        'Evolution is the change in allele frequencies across generations, which is this lesson applied to populations.',
        'The history of eugenics is the record of what happens when the arithmetic is misapplied to people.',
        'Statistics is the language in which heritability and risk are expressed.',
      ],
      uncertainty:
        'The genetic contribution to complex traits, the role of epigenetic inheritance, and the meaning of heritability across environments are all contested. Mendelian ratios themselves are not.',
      career:
        'Medicine, agriculture, conservation and genetic counselling all use these rules, and all of them need to explain risk rather than certainty.',
      sources: [
        {
          label: 'Wikipedia, Gregor Mendel (the pea experiments and the 1866 paper)',
          url: 'https://en.wikipedia.org/wiki/Gregor_Mendel',
        },
        {
          label: 'Nature Scitable, Mendelian Genetics',
          url: 'https://www.nature.com/scitable/topicpage/mendelian-genetics-patterns-of-inheritance-and-631/',
        },
        {
          label: 'Wikipedia, Genetic linkage (Morgan and recombination mapping)',
          url: 'https://en.wikipedia.org/wiki/Genetic_linkage',
        },
        {
          label: 'Wikipedia, Epigenetics',
          url: 'https://en.wikipedia.org/wiki/Epigenetics',
        },
      ],
    },
  ],
};
