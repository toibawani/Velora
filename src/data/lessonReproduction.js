export const BIOLOGY_REPRODUCTION = {
  id: 'extra-reproduction',
  title: 'Reproduction',
  intro: 'How life makes more life — from fission to flowers.',
  topics: [
    {
      id: 'reproduction',
      title: 'Reproduction',
      kicker: 'The problem every lineage must solve',
      minutes: 15,
      reviewed: false,
      story:
        'In 1726, a Swiss naturalist named Abraham Trembley cut a freshwater polyp into pieces and watched each piece grow into a complete new polyp. He had discovered regeneration, but the deeper shock was what it implied: a fragment containing no "essence" of the whole could rebuild the whole — life was more distributable than anyone had imagined. Reproduction is the process by which life solves the problem of continuity: individuals die, but lineages persist, and every strategy for doing so — from splitting in two to producing seeds to bearing live young — is a different answer to the same evolutionary pressure.',
      sections: [
        {
          heading: 'Asexual versus sexual',
          body:
            'Asexual reproduction makes copies without fertilisation: bacteria divide by binary fission, yeast buds, hydra regrow from fragments, and many plants clone themselves by runners or bulbs. It is fast and efficient — no mate needed, no energy wasted on sex — but it produces genetically identical offspring, so a single disease or environmental change can wipe out an entire clone. Sexual reproduction combines genetic material from two parents, producing offspring that are genetically unique. It is slower and costlier — finding a mate, producing gametes, meiosis — but the variation it generates is the raw material of [[evolution]]. Most complex organisms are sexual; most microbes are asexual; and many plants do both.',
        },
        {
          heading: 'Meiosis: the shuffle',
          body:
            'Sexual reproduction depends on [[meiosis]], the specialised cell division that halves the chromosome number and shuffles the deck. A normal human cell has 46 chromosomes — 23 pairs — one set from each parent. Gametes — sperm and egg — carry only 23, so that when they fuse the offspring gets 46 again. During meiosis, homologous chromosomes pair up and exchange segments in a process called [[crossing over|recombination]], creating new combinations of alleles that neither parent had. The result is that even siblings share only about half their genes — which is why identical twins, produced when a fertilised egg splits, are so extraordinary: they are the only humans who share 100 percent of their DNA.',
        },
        {
          heading: 'Flowering plants: the flower as machine',
          body:
            'The flower is evolution\'s most successful reproductive structure — it appeared roughly 130 million years ago and now covers most of Earth\'s land surface. A typical [[flower]] has four whorls: sepals protect the bud, petals attract pollinators, stamens produce pollen, and the carpels contain ovules. Pollination moves pollen from anther to stigma, either by wind, water, or animals — bees, birds, bats, flies. Fertilisation happens when a pollen tube grows down the style and delivers sperm to the ovule. The fertilised ovule becomes a [[seed]]; the ovary becomes a fruit. The coevolution between flowers and their pollinators is one of the most intimate partnerships in nature: the orchid Ophrys apifera mimics a female bee so precisely that male bees attempt to mate with it.',
        },
        {
          heading: 'Animal reproduction: internal and external',
          body:
            'Animals reproduce in two broad ways. Oviparous animals lay eggs — birds, reptiles, most fish, insects, and the monotremes (platypus and echidna, the only egg-laying mammals). Viviparous animals bear live young — most mammals, many reptiles and fish. Ovoviviparous animals keep eggs inside the body until they hatch — some sharks, lizards, and insects. [[Internal fertilisation|fertilisation]] — sperm meeting egg inside the body — is typical of land animals and allows protection of the developing [[embryo]]. [[External fertilisation|fertilisation]] — eggs and sperm released into water — is typical of fish and amphibians and requires water because the gametes would dry out on land.',
        },
        {
          heading: 'Parthenogenesis and other oddities',
          body:
            'Some organisms reproduce without males at all. [[parthenogenesis]] — development from an unfertilised egg — occurs in aphids, some lizards, some fish, and even occasionally in chickens. In aphids, females produce live female clones by parthenogenesis for most of the year, switching to sexual reproduction only when conditions deteriorate — a bet-hedging strategy that combines rapid population growth with the genetic variation of sex when it is needed most. Other oddities include hermaphroditism (most flowering plants, earthworms, many snails), sequential hermaphroditism (clownfish start male and become female), and parthenogenesis in sharks where a female produced offspring with no male contribution. These are not evolutionary dead ends — they are alternative solutions to the same problem.',
        },
        {
          heading: 'Reproduction in humans and medicine',
          body:
            'Human reproduction combines internal fertilisation with viviparity: sperm meet egg in the fallopian tube, the embryo implants in the uterus, and develops for nine months. The [[gamete]]s — sperm and egg — are produced by meiosis, so each carries a random half of the parental genome. Fertility medicine intervenes at several points: contraception prevents fertilisation chemically or mechanically; in vitro fertilisation bypasses it entirely by combining gametes in a dish; surrogacy and adoption separate genetic, gestational and social parenthood. Each intervention raises questions the biology alone cannot answer — who is a parent, what is a family, and who decides.',
        },
        {
          heading: 'Why sex exists at all',
          body:
            'Sex is expensive: it halves the reproductive rate, requires finding a mate, and produces offspring that are only half as related to each parent as asexual clones would be. The question of why sex evolved and persisted is one of evolutionary biology\'s deepest puzzles. The leading explanations are the Red Queen hypothesis — sex generates variation that lets hosts stay ahead of coevolving parasites — and the mutation-clearing hypothesis — sex allows beneficial mutations to be combined and harmful ones to be separated. Both are supported by evidence, and neither is complete. Sex may simply be a frozen accident — once it evolved, it was too entrenched to abandon.',
        },
        {
          heading: 'Life-history trade-offs',
          body:
            'Every organism faces a budget problem: energy spent on reproduction cannot be spent on growth, repair or survival. Species solve this differently, producing a spectrum of strategies called r/K selection — though modern ecologists prefer "fast-slow continuum" because the original r/K framework oversimplified. At the fast end are species like mice and weeds: early maturity, many small offspring, little parental care, short lives. At the slow end are elephants and albatrosses: late maturity, few large offspring, heavy investment, long lives. Most species sit between the extremes. The strategy matches the environment — unpredictable conditions favour fast reproduction, stable conditions favour slow investment. Humans are unusual in combining slow life history with extremely high fertility, a combination that made our species both demographically dominant and ecologically destructive. Life-history theory also explains conservation priorities: species at the slow end of the spectrum — large body size, late maturity, few offspring — recover slowly from population crashes, which is why elephants and rhinos need decades of protection while rodents rebound in months. Understanding where a species sits on this continuum tells managers how urgently to act and how long recovery will take. The same logic applies in reverse for fast-lived species: they can rebound from near-extinction quickly, but their small body size and low individual value mean conservation funding often flows elsewhere, leaving them chronically under-protected despite being easier to save. Reproductive rate is also the first variable population models need: without knowing how many offspring a species produces and how often, no forecast of recovery or decline is possible.',
        },
      ],
      connections: [
        'Meiosis generates the variation that sexual reproduction needs.',
        'Flowers are coevolved with their pollinators.',
        'Parthenogenesis shows reproduction is more flexible than it looks.',
        'Sex is costly but generates evolutionary variation.',
      ],
      uncertainty:
        'Why sex evolved remains unresolved — the Red Queen and mutation-clearing hypotheses are both plausible and both incomplete. The relative importance of each mechanism in different organisms is still being tested.',
      career:
        'Reproductive biologists work in medicine, agriculture, conservation, and evolutionary biology — from fertility clinics to endangered species breeding programmes.',
      sources: [
        { label: 'Wikipedia, "Reproduction"', url: 'https://en.wikipedia.org/wiki/Reproduction' },
        { label: 'Wikipedia, "Meiosis"', url: 'https://en.wikipedia.org/wiki/Meiosis' },
        { label: 'Wikipedia, "Pollination"', url: 'https://en.wikipedia.org/wiki/Pollination' },
        { label: 'Wikipedia, "Parthenogenesis"', url: 'https://en.wikipedia.org/wiki/Parthenogenesis' },
      ],
    },
  ],
};
