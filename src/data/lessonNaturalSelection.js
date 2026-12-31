export const BIOLOGY_NATURAL_SELECTION = {
  id: 'extra-natural-selection',
  title: 'Natural Selection',
  intro: 'The mechanism of evolution: how differential survival shapes every living thing.',
  topics: [
    {
      id: 'natural-selection',
      title: 'Natural Selection',
      kicker: 'The engine of evolution',
      minutes: 15,
      reviewed: false,
      story:
        'In 1838 Charles Darwin read Thomas Malthus\'s Essay on the Principle of Population — which argued that populations grow exponentially while resources grow arithmetically, producing a "struggle for existence." Darwin realised the same logic applied to species: more offspring are produced than can survive, so those with advantageous variations are more likely to survive and reproduce. He called it "natural selection" — not because nature chooses deliberately, but because the environment filters which variations persist. He developed the idea for twenty years before publishing On the Origin of Species in 1859, partly because he knew it would overturn the idea of fixed species and partly because he feared the religious and social backlash. The book changed biology forever: it provided the first natural mechanism for [[evolution]], replacing the need for divine intervention or mysterious life forces.',
      sections: [
        {
          heading: 'The logic of selection',
          body:
            'Natural selection rests on four observations. First, individuals within a population vary — no two are identical. Second, some of that variation is heritable — passed from parents to offspring through genes. Third, more offspring are produced than can survive — resources are limited. Fourth, survival and reproduction are not random — individuals with advantageous traits are more likely to survive, reproduce and pass those traits to offspring. The result: over generations, advantageous traits become more common in the population, and disadvantageous traits become rarer. This is not individuals "trying" to adapt — it is populations changing because the environment filters which variations persist. Selection acts on [[phenotypes|phenotype]]s — the expressed traits — but it changes [[genotypes|genotype]]s indirectly because phenotypes are partly determined by genes.',
        },
        {
          heading: 'Types of selection',
          body:
            'Natural selection operates in several modes. Directional selection favours one extreme — during drought, finches with larger beaks survive because they can crack harder seeds; over generations, average beak size increases. Stabilising selection favours the middle — birth weight in humans is selected for extremes being disadvantageous (too small dies, too large causes birth complications), keeping the average stable. Disruptive selection favours both extremes at the expense of the middle — this can lead to [[speciation]] if the extremes become reproductively isolated. Sexual selection is a special case — selection for traits that improve mating success rather than survival directly: peacock tails, deer antlers, bird songs. It can produce traits that are actually disadvantageous for survival (the peacock\'s tail makes it easier for predators) but advantageous for reproduction — a reminder that selection optimises for reproductive success, not individual welfare.',
        },
        {
          heading: 'Selection in action: examples',
          body:
            'Natural selection is observable in real time. Industrial melanism — the darkening of peppered moths during Britain\'s industrial revolution — is the classic case: soot darkened tree bark, light moths became visible to predators, dark moths survived, and within decades the population shifted to mostly dark. Antibiotic resistance — bacteria evolving resistance to drugs within years of their introduction — is selection acting on [[mutations|mutation]]s that confer resistance. Darwin\'s finches in the Galápagos — different beak shapes on different islands — show selection adapting populations to different food sources. The Grants\'s four-decade study of Darwin\'s finches documented selection in action: during droughts, finches with larger beaks survived because they could crack harder seeds; the beak size distribution shifted measurably within a single generation. These cases show selection is not a historical abstraction — it is happening now, everywhere.',
        },
        {
          heading: 'Selection versus other mechanisms',
          body:
            'Natural selection is the most important mechanism of [[evolution]], but it is not the only one. Genetic drift — random changes in allele frequencies — is especially important in small populations: a neutral mutation can spread or disappear by chance, not because it is beneficial. Gene flow — migration between populations — can introduce new alleles or homogenise populations. Mutation provides the raw material — without mutation, selection has nothing to work with. Non-random mating — sexual selection, assortative mating — can change allele frequencies without affecting survival. The modern synthesis — the mid-20th century fusion of Darwinian selection with Mendelian genetics — showed that all these mechanisms operate together: mutation creates variation, selection and drift change frequencies, gene flow mixes populations. Selection is the directional force; the others are the noise and the mixing.',
        },
        {
          heading: 'The limits of selection',
          body:
            'Natural selection is powerful but not omnipotent. It cannot create perfect organisms — it works with whatever variation exists, and constraints (developmental, physical, historical) limit what is possible. It cannot see the future — a trait that is advantageous now may become disadvantageous if the environment changes. It cannot eliminate all bad traits — some are linked to beneficial ones (pleiotropy), or are maintained by selection in other contexts. It cannot produce traits that benefit the group at the expense of the individual — unless kin selection or group selection applies. And it cannot explain everything — some features may be neutral (neither beneficial nor harmful) or the product of historical accident. Understanding selection\'s limits is as important as understanding its power: evolution is a tinkerer, not an engineer, and the products are compromises, not optima.',
        },
        {
          heading: 'Selection and human evolution',
          body:
            'Humans are products of natural selection — but also of culture, which has changed the selective pressures. The evolution of bipedalism, large brains, reduced body hair and lighter jaws are classic examples of selection acting on our ancestors. More recently, selection has acted on traits related to agriculture (lactase persistence in dairying populations, sickle-cell resistance to malaria in endemic regions) and disease (resistance to HIV, tuberculosis). But culture has also relaxed selection — modern medicine, agriculture and technology have reduced the selective pressure on many traits that were once essential. The result is that human evolution continues but in new directions: we are still evolving, but the environment we are evolving for is one we created — a [[species]] shaping its own selective pressures in ways no other organism has done.',
        },
      ],
      connections: [
        'Selection requires variation, heritability, overproduction and differential survival.',
        'Directional, stabilising and disruptive selection produce different outcomes.',
        'Selection is observable in real time — antibiotic resistance, industrial melanism.',
        'Selection is powerful but constrained — evolution is a tinkerer, not an engineer.',
      ],
      uncertainty:
        'The relative importance of natural selection versus other evolutionary mechanisms — drift, gene flow, mutation — varies by context, and the degree to which selection can produce "perfect" adaptations is still debated. The role of selection in recent human evolution is an active research area.',
      career:
        'Evolutionary biologists, population geneticists and ecologists study natural selection — from tracking antibiotic resistance to understanding how species adapt to climate change to reconstructing evolutionary history.',
      sources: [
        { label: 'Wikipedia, "Natural selection"', url: 'https://en.wikipedia.org/wiki/Natural_selection' },
        { label: 'Wikipedia, "On the Origin of Species"', url: 'https://en.wikipedia.org/wiki/On_the_Origin_of_Species' },
        { label: 'Wikipedia, "Industrial melanism"', url: 'https://en.wikipedia.org/wiki/Industrial_melanism' },
        { label: 'Wikipedia, "Antibiotic resistance"', url: 'https://en.wikipedia.org/wiki/Antibiotic_resistance' },
      ],
    },
  ],
};
