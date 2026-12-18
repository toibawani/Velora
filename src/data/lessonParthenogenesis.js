export const DEEP_BIOLOGY_S = {
  id: 'extra-weird-biology-s',
  title: 'Weird Biology: The Biology of Parthenogenesis',
  intro:
    'Parthenogenesis is reproduction without fertilisation. An unfertilised egg develops into an embryo, and the result can be a clone or a reshuffled set of the mother’s genes.',
  topics: [
    {
      id: 'the-biology-of-parthenogenesis',
      title: 'The Biology of Parthenogenesis',
      kicker: 'Weird Biology',
      minutes: 23,
      reviewed: false,
      story:
        'In 2006, two female Komodo dragons in separate British zoos produced young without any contact with males. The offspring were identified by genetic fingerprinting as products of [[parthenogenesis]], reproduction without fertilisation. The story surprised the public, but parthenogenesis is not rare in the natural world. It occurs in many plants and invertebrates and in a range of vertebrates, especially lizards and snakes. The females produce eggs that begin to develop without sperm. Depending on the species and mechanism, the offspring can be identical clones or can lose much of their genetic diversity in a single generation. Parthenogenesis is therefore a key case for understanding why sex exists at all.',
      sections: [
        {
          heading: 'What parthenogenesis is',
          body:
            'In ordinary sexual reproduction, a [[gamete]] from a male and a gamete from a female join to form a zygote. Meiosis halves the chromosome number, and fertilisation restores it. In parthenogenesis, an egg begins to develop without fertilisation by a sperm. The egg may be produced by a normal meiosis, by a modified meiosis, or by mitosis without chromosome reduction.\n\nParthenogenesis is not the same as asexual reproduction in bacteria, which divide without eggs or meiosis. It is a reproductive mode within animals and plants that still produce eggs. It is also not the same as hermaphroditism. A hermaphrodite has both male and female organs and usually still needs a partner for cross-fertilisation. Some parthenogenetic species are all female, but others can reproduce both with and without fertilisation.',
        },
        {
          heading: 'Two main routes: apomixis and automixis',
          body:
            'In [[apomixis]], the egg is formed without meiosis. The offspring gets the mother’s full chromosome set and is essentially a clone. Apomixis preserves a successful combination of genes, and it avoids the cost of finding a mate, but it produces little new variation.\n\nIn [[automixis]], meiosis does happen, but the egg then regains a full chromosome set through the fusion of products that would normally be discarded or by doubling its remaining chromosomes. The result is not a clone. Depending on how the chromosomes pair and separate, the offspring can have very low [[heterozygosity]], meaning it has two identical copies of many genes. Low heterozygosity can expose harmful recessive mutations. In some species, automixis can also restore heterozygosity through different mechanisms. The distinction between apomixis and automixis matters because the genetic consequences are very different, even though both are called parthenogenesis.',
        },
        {
          heading: 'Facultative parthenogenesis in Komodo dragons',
          body:
            '[[Facultative parthenogenesis|facultative parthenogenesis]] means that a species can reproduce both sexually and without fertilisation. The 2006 study by Watts and colleagues described two female Komodo dragons, one at London Zoo and one at Chester Zoo, that laid fertile eggs while isolated from males. Genetic markers showed that the offspring had no paternal DNA. One of the females later produced offspring after mating with a male.\n\nKomodo dragons have a ZW sex determination system. Females are ZW and males are ZZ. During parthenogenesis, an egg carries either a Z or a W chromosome and then doubles its chromosome set. A Z egg becomes ZZ, which develops as a male. A W egg becomes WW, which is not viable. All surviving parthenogenetic hatchlings are therefore male. The offspring are not clones of the mother; they are homozygous at most genes, because the maternal chromosome set has been duplicated. This is why parthenogenesis in Komodo dragons can reduce genetic diversity in a captive breeding population.',
        },
        {
          heading: 'Worked example: why Komodo virgin births are male',
          body:
            'Write the mother’s sex chromosomes as ZW. During egg formation, the two chromosomes separate, so half the eggs carry Z and half carry W. Under parthenogenesis, the chromosome set in an egg doubles.\n\nA Z egg doubles to ZZ. That is the male combination, so the embryo develops as a male. A W egg doubles to WW. No viable Komodo dragon has been found with WW, so those embryos do not survive. If half the eggs are Z and half are W, then about half the eggs can develop into ZZ males, and about half fail. The surviving offspring are all male. The arithmetic is simple but the conclusion is important: in a ZW species, parthenogenesis does not produce daughters that can repeat the trick. It produces sons. In an XY species, the same logic would instead produce females, because an egg carries an X chromosome and XX is female. This is one reason parthenogenesis has different consequences in different animal groups.',
        },
        {
          heading: 'Obligate parthenogenesis and all-female species',
          body:
            '[[Obligate parthenogenesis|obligate parthenogenesis]] means that a species reproduces only without fertilisation. Many all-female lizard species are obligate parthenogens. In North America, several species of whiptail lizards in the genus Aspidoscelis consist only of females and reproduce by parthenogenesis. Many arose through [[hybridisation]] between two sexual species, which produced a hybrid female whose eggs developed without fertilisation.\n\nThe origin of these species is unusual. The hybrid combines two different genomes, which can produce new variation and restore heterozygosity. In some whiptail species, the hybrids reproduce by a form of parthenogenesis that retains both parental genomes. Other all-female groups include some fish, amphibians, sharks and the [[bdelloid rotifer|bdelloid rotifer]]. In each case, the animals have found a way to reproduce without males, but the genetic mechanisms differ.',
        },
        {
          heading: 'The cost of sex and the cost of no sex',
          body:
            'Sex has a cost. In a population with equal numbers of males and females, only half the offspring are female, and males do not produce eggs. An asexual lineage that produces only daughters can grow faster. This is often called the twofold cost of sex. In a simple model, a sexual population of 1,000 females, each producing one daughter and one son, gives 1,000 daughters in the next generation. An asexual population of 1,000 females, each producing two daughters, gives 2,000 daughters. The asexual lineage has twice as many female offspring per generation.\n\nBut parthenogenesis has its own costs. Without recombination, harmful mutations can accumulate in a lineage over time, an effect called [[Muller’s ratchet|muller’s ratchet]]. Low heterozygosity can expose recessive harmful mutations, which may explain why parthenogenetic offspring in some species show high rates of malformation and early death. Asexual lineages also lack the genetic diversity that may help a population adapt to parasites or changing conditions. The balance between these costs explains why sex is common despite its cost, and why parthenogenesis tends to be a minority strategy, though a successful one in some lineages.\n\nAnother benefit of sex is defence against parasites. Parasites evolve quickly to exploit common host genotypes. Asexual lineages tend to be genetically uniform, so a parasite that can infect one individual may infect many. Sexual reproduction produces new combinations of resistance genes each generation, which can keep the population ahead of the parasite. This idea is often called the Red Queen hypothesis, and it is one of several explanations for why sex persists. It does not apply equally to all species, and parthenogenetic lineages may persist when parasite pressure is low or when hybrid origin gives them enough genetic diversity.',
        },
        {
          heading: 'What it is not',
          body:
            'Parthenogenesis is not always cloning. In apomixis the offspring are clones, but in automixis the offspring can be genetically different from the mother and homozygous at most genes. The Komodo dragon offspring were not copies of their mother. Parthenogenesis is also not the same as self-fertilisation in hermaphrodites, which uses male and female gametes from the same individual.\n\nNor is every case of parthenogenesis a choice made when males are absent. In some species, parthenogenesis is the normal mode of reproduction, and in others it is triggered by conditions that are not fully understood. The old idea that a lack of males always causes virgin birth is too simple. In Komodo dragons, captivity may be a trigger, but the mechanism is not settled. And parthenogenesis is not a one-way road to extinction. Some all-female species are ancient and successful, while others are young and short-lived.',
        },
        {
          heading: 'Why it matters',
          body:
            'Parthenogenesis matters for conservation. The Komodo dragon is an endangered species, and captive breeding programmes usually keep females separate from males to control pedigree. If a female reproduces parthenogenetically, the offspring are all male and low in diversity, which can affect the genetic management of the population. Understanding when parthenogenesis happens can help zoos avoid unintended loss of diversity.\n\nThe topic matters for evolutionary biology because it tests explanations for why sex exists. The origin of new all-female species through hybridisation is also a clear example of how a new reproductive mode can appear in one generation. And it matters for agriculture and pest control, because some insects that reproduce parthenogenetically, such as aphids, can multiply rapidly on crops. Studying their reproduction can inform ways to manage them.',
        },
        {
          heading: 'Open questions',
          body:
            'Researchers still ask what triggers facultative parthenogenesis in species that normally mate. Is it a lack of males, stress or an internal developmental switch? Why do some all-female species survive for millions of years while others disappear? How do they avoid the build-up of harmful mutations, and what role does hybrid origin play?\n\nAnother question is how often parthenogenesis happens in wild populations. It is easier to detect in zoos and laboratories than in the field, so its frequency is probably underestimated. New genetic methods can detect maternal-only offspring from small samples, which is helping researchers find cases in wild sharks, snakes and other vertebrates. The answers will clarify how flexible reproduction is and how new species begin.',
        },
      ],
      connections: [
        'The Biology of Bdelloid Rotifers: an ancient all-female group that has survived without males.',
        'The Evolution of Biological Sex: meiosis and fertilisation are the systems that parthenogenesis bypasses.',
        'Muller’s ratchet: harmful mutations can build up in lineages without recombination.',
      ],
      uncertainty:
        'The frequency of parthenogenesis in wild vertebrates is poorly known, and the mechanisms that trigger it are not settled.',
      career:
        'Evolutionary biologists, geneticists, herpetologists, conservation biologists and reproductive biologists.',
      sources: [
        { label: 'Watts et al., Parthenogenesis in Komodo dragons (2006)', url: 'https://doi.org/10.1038/4441021a' },
        { label: 'Fujita et al., Evolutionary Dynamics and Consequences of Parthenogenesis in Vertebrates (2020)', url: 'https://doi.org/10.1146/annurev-ecolsys-011720-114900' },
        { label: 'Ho et al., Post-meiotic mechanism of facultative parthenogenesis in gonochoristic whiptail lizard species (2024)', url: 'https://doi.org/10.7554/eLife.97035' },
      ],
    },
  ],
};
