export const DEEP_BIOLOGY_G = {
  id: 'extra-weird-biology-g',
  title: 'Weird Biology: The Evolution of Eusociality',
  intro:
    'Eusocial animals live in groups with overlapping generations, cooperative care of young and a division of labour in which some adults give up their own reproduction. Kin selection explains much of how this evolves.',
  topics: [
    {
      id: 'the-evolution-of-eusociality',
      title: 'The Evolution of Eusociality',
      kicker: 'Weird Biology',
      minutes: 23,
      reviewed: false,
      story:
        'An ant worker carries eggs to a nursery, feeds the queen’s larvae and guards the nest. She never lays eggs of her own. In the language of evolution, she shows [[altruism]]: she gives up her own reproduction to help others. The same pattern appears in bees, wasps, termites, naked mole rats and a few other animals. The group is called [[eusociality]]. The question is how natural selection can favour a sterile worker that leaves no direct descendants. The answer involves [[kin selection|kin selection]] and the fact that a worker shares many genes with the relatives she helps. The theory is one of the most successful in evolutionary biology, though many details are still debated.',
      sections: [
        {
          heading: 'What eusociality means',
          body:
            'The standard definition, from the entomologist Charles Michener in 1969, has three criteria. First, adults cooperate in the care of young. Second, there are overlapping generations, so offspring stay with their parents and help in the nest. Third, there is a reproductive division of labour, in which some individuals maintain themselves for a period and others reproduce. In many species the helpers are permanently unable to reproduce, forming a sterile worker [[caste|caste]].\n\nEusociality is rare but widespread. Ants are all eusocial, and so are the familiar social bees and wasps. Termites are eusocial, even though they are not close relatives of ants. Some shrimps, aphids and thrips have eusocial species. Among mammals, the naked mole rat is the best known case. Eusociality has evolved several times within the bees and wasps and once in the lineage that gave rise to all ants. The repeated origins make these groups useful for testing why the trait appears where it does.',
        },
        {
          heading: 'Hamilton’s rule and inclusive fitness',
          body:
            'In 1964, William Hamilton argued that a gene that causes altruism can spread if the benefit to relatives, weighted by relatedness, is greater than the cost to the actor. The result is known as [[Hamilton’s rule|hamilton’s rule]]. It is written as rB greater than C. Here B is the extra reproduction by the recipient, C is the reproduction that the actor gives up and r is the degree of [[relatedness]] between actor and recipient. Relatedness is the chance that two individuals share a particular gene because they inherited it from the same ancestor.\n\nThe rule is part of the theory of [[inclusive fitness]]. An individual’s total genetic contribution to the next generation includes its own offspring and the extra offspring it helps relatives raise. A sterile worker leaves no offspring, but she raises sisters and nephews that carry copies of many of her genes. From the point of view of those genes, helping can be just as effective as reproducing. Hamilton’s rule does not claim that animals calculate anything. It states the conditions under which genes for helping spread.',
        },
        {
          heading: 'Worked example: using Hamilton’s rule',
          body:
            'Suppose a worker can either raise one offspring of her own or help raise two sisters. Take relatedness to a sister as r equals 0.75 in a haplodiploid species. In the first case, the benefit B is 2 and the cost C is 1. Then rB is 0.75 times 2, which is 1.5, and C is 1. Since 1.5 is greater than 1, the helping strategy is favoured.\n\nNow suppose she can help raise only one sister instead of one offspring. Then rB is 0.75 times 1, which is 0.75, and C is 1. Since 0.75 is less than 1, the helping strategy is not favoured. Next, compare a mother who raises two daughters. The relatedness to a daughter is 0.5. Then rB is 0.5 times 2, which is 1.0, equal to C of 1. Under these numbers, raising two daughters and raising two sisters give the same inclusive fitness. The example shows why small changes in relatedness or benefit can tip the balance. The actual numbers in nature are not fixed, and the rule compares fitness, not just numbers of young.',
        },
        {
          heading: 'Haplodiploidy and the sister advantage',
          body:
            'In ants, bees and wasps, sex is often set by [[haplodiploidy]]. Females develop from fertilised eggs and have two sets of chromosomes. Males develop from unfertilised eggs and have one set, so they cannot have daughters and their sperm carries the same genes to every daughter. As a result, two sisters share all of their father’s genes and on average half of their mother’s genes. Their relatedness is 0.75. A mother and a daughter share 0.5. In principle, sisters are more closely related to each other than to their own daughters, which could make raising sisters a good strategy.\n\nHaplodiploidy is not the whole explanation. Termites are diploid, with the usual relatedness of 0.5 between full sisters, and they are eusocial. Naked mole rats are also diploid. The 2010 critique by Nowak, Tarnita and Wilson argued that haplodiploidy cannot explain the pattern of eusociality across groups. Other researchers replied that haplodiploidy may have helped in the Hymenoptera without being necessary everywhere. The honest summary is that haplodiploidy is a real factor in some lineages, but it is not required for eusociality.',
        },
        {
          heading: 'Monogamy and the family group',
          body:
            'A key finding came from the mating system of the first eusocial ancestors. In 2008, Hughes and colleagues analysed female mating frequencies in 267 species of eusocial bees, wasps and ants. They found that mating with a single male was ancestral in all eight independent eusocial lineages they studied. Multiple mating always appeared later. High levels of multiple mating occurred only in lineages whose workers had lost the ability to reproduce.\n\nBoomsma argued in 2009 that lifetime monogamy is the precondition for obligate eusociality. When a mother mates with one male and offspring stay at home, full sisters are related by 0.75 in haplodiploid species, and in diploid species by 0.5, the same as a mother to her offspring. The average relatedness to siblings and to offspring is then similar. In that situation, even a small benefit of helping at the nest can favour a worker that gives up her own breeding. The family group must have high relatedness for sterile castes to evolve; monogamy provides it.',
        },
        {
          heading: 'The debate over the mechanism',
          body:
            'In 2010, Nowak, Tarnita and Wilson published a paper in Nature titled The evolution of eusociality. They argued that inclusive fitness theory had limits and that standard natural selection, applied to structured populations, gives a simpler and more general account. They emphasised ecological conditions, such as a safe nest and the ability to defend it, that make group living beneficial. Many evolutionary biologists disagreed. They argued that inclusive fitness is a general and useful framework, and that the critics misrepresented how it is applied.\n\nThe debate is partly about bookkeeping and partly about emphasis. Both sides agree that natural selection favours helping when the benefits flow to relatives and the costs are low. They disagree about which mathematical framework is clearest and about how much the ecological setting explains. Empirical work on monogamy, relatedness and caste origins supports a central role for kin. The debate continues in papers and reviews, but the evidence for kin selection in eusocial animals is broad.',
        },
        {
          heading: 'Why it is not simple group selection',
          body:
            'It is often said that animals sacrifice themselves for the good of the colony or the species. That wording can mislead. Natural selection acts on genes, and a gene for self-sacrifice spreads only if the sacrifice raises the number of copies of the gene in later generations. In a colony where workers are close relatives, helping the colony is a way of helping the genes the worker carries. A colony of unrelated individuals would be much harder to hold together, because a cheating worker that reproduced while others helped would gain an advantage.\n\nThis is why relatedness matters. In a colony where workers are close relatives, helping the colony is a way of helping the genes the worker carries. In termites and naked mole rats, the same logic applies with diploid relatedness. The colony is not a single organism in a literal sense, but it can be treated as a unit of selection when its members share interests. That is why some researchers call eusocial colonies superorganisms.',
        },
        {
          heading: 'Caste and division of labour',
          body:
            'In many eusocial species, workers are not all the same. Ant colonies can have minor workers, major workers and soldiers, with different body sizes and jobs. Bees have nurses, foragers and guards, and the job of a worker often changes with age. This division of labour within the worker caste is one of the features that makes eusocial colonies successful. It lets a colony carry out several tasks at the same time.\n\nThe existence of castes also raises a question about development. Workers and queens often develop from the same genome. The difference comes from nutrition, hormones and the environment during development, not from different genes. In honeybees, larvae fed royal jelly develop into queens, while other larvae become workers. The same genome can therefore produce very different bodies and behaviours. This flexibility is one reason eusocial insects can produce large numbers of workers with specialised roles without changing their genetic code.',
        },
        {
          heading: 'Open questions',
          body:
            'Researchers still ask why eusociality is common in some groups and absent in others. Why ants, bees and wasps repeatedly evolved sterile workers, while most beetles did not? What ecological conditions favour the first step, in which offspring stay at the nest and help a little? How do workers police cheating, and how do queens maintain control?\n\nModern work also looks at the genes and hormones behind caste. The same signalling pathways, such as insulin signalling and juvenile hormone, appear in independent eusocial lineages. That suggests that evolution tinkered with existing systems for nutrition and reproduction. The study of eusociality therefore connects behaviour, genetics, ecology and development, and it remains one of the best tests of how natural selection explains cooperation.',
        },
      ],
      connections: [
        'Kin selection: helping relatives can spread genes for altruism under Hamilton’s rule.',
        'Haplodiploidy: sisters in ants, bees and wasps share 0.75 of their genes, which can favour helping.',
        'Caste: sterile worker castes are the clearest sign of advanced eusociality.',
      ],
      uncertainty:
        'The theoretical debate over kin selection and standard natural selection continues, and the relative roles of relatedness and ecology vary across lineages.',
      career:
        'Behavioural ecologists, evolutionary biologists, entomologists and sociobiologists.',
      sources: [
        { label: 'Boomsma, Lifetime monogamy and the evolution of eusociality (2009)', url: 'https://doi.org/10.1098/rstb.2009.0101' },
        { label: 'Hughes et al., Ancestral Monogamy Shows Kin Selection Is Key to the Evolution of Eusociality (2008)', url: 'https://doi.org/10.1126/science.1156108' },
        { label: 'Nowak, Tarnita and Wilson, The evolution of eusociality (2010)', url: 'https://doi.org/10.1038/nature09205' },
      ],
    },
  ],
};
