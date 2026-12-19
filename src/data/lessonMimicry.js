export const DEEP_BIOLOGY_V = {
  id: 'extra-weird-biology-v',
  title: 'Weird Biology: The Evolution of Mimicry',
  intro:
    'Mimicry is when one species resembles another and gains an advantage from the resemblance. Warning colours, poisonous models and butterfly supergenes show how natural selection can build a copy.',
  topics: [
    {
      id: 'the-evolution-of-mimicry',
      title: 'The Evolution of Mimicry',
      kicker: 'Weird Biology',
      minutes: 23,
      reviewed: false,
      story:
        'In the 1850s, the naturalist Henry Walter Bates collected butterflies in the Amazon basin. Some species were common and brightly coloured. Others, from different families, looked almost the same. Bates noticed that the common species tasted bad to birds, while some of the lookalikes did not. He proposed that a harmless species could gain protection by copying a harmful one. The idea became [[mimicry]], and his paper on the Amazon butterflies appeared in 1862. It was one of the first clear cases of natural selection acting on a resemblance between species. Later work found the reverse pattern as well, where two harmful species share one warning signal. Together these cases show how [[aposematism]], a warning signal that advertises a defence, can shape colour and pattern across whole communities.',
      sections: [
        {
          heading: 'Bates on the Amazon',
          body:
            'Bates was a self-taught naturalist who spent eleven years in the Amazon. He sent thousands of insects back to museums in Britain. In his 1862 paper, he described many cases in which a species from one butterfly group resembled a species from another. Birds avoided the common, bad-tasting species and also avoided the lookalike. Bates argued that the lookalike gained protection without paying the cost of making its own poison or storing it in its body.\n\nThis is now called [[Batesian mimicry|batesian mimicry]]. It has two roles: the model, which is defended and advertises that fact, and the mimic, which is edible but looks like the model. The mimic does not need to be a perfect copy. It needs to be close enough that a predator, which has learned to avoid the model, makes the same mistake again. Batesian mimicry is a form of false advertising, and it can only persist while the model stays common enough to teach predators.',
        },
        {
          heading: 'Two kinds of warning mimicry',
          body:
            'In Batesian mimicry, the mimic is harmless and the model is defended. In [[Müllerian mimicry|müllerian mimicry]], both species are defended and both share one warning pattern. A [[predator]] that meets either species learns to avoid that pattern, and both species benefit from the shared lesson. Müllerian mimicry is therefore a kind of mutual benefit, though the two species are not cooperating on purpose. Each simply gains because predators generalise.\n\nIn nature the two cases blur. A mimic may carry a small amount of toxin, or a defended species may be more or less unpleasant than its partner. Two species may share a pattern but differ in how dangerous they are. The warning signal is not a contract; it is a pattern that predators learn to associate with a cost. Mimicry rings, groups of species that share a similar warning pattern in one place, often include both Batesian and Müllerian relationships.',
        },
        {
          heading: 'Müller’s arithmetic of shared warning',
          body:
            'In 1879, the Brazilian naturalist Fritz Müller gave a simple argument for why two defended species should share a warning signal. Each predator has to sample a few bad-tasting insects before it learns to avoid the pattern. If each species has its own pattern, each species pays the full cost of teaching predators. If both share one pattern, the cost is shared between them. Each species loses fewer individuals to naive predators than it would alone.\n\nThe argument assumes that predators learn and remember, and that the two species overlap in the same place. It also assumes that the warning is honest, because a species that does not taste bad gains nothing from the shared lesson. Müller’s idea did not use the modern language of genes. It treated the population as the level at which the benefit appears. Later work showed that the same result follows from selection on individuals when predators learn, because each member of a shared pattern faces a lower risk of being sampled.',
        },
        {
          heading: 'The Heliconius rings',
          body:
            'The best-studied case is the genus [[Heliconius]], a group of long-winged butterflies in the American tropics. Many Heliconius species have bright red, yellow and black patterns, and they are distasteful to birds. Their caterpillars feed on passionflower vines and the insects store or make unpleasant compounds that make them a poor meal. Different Heliconius species in the same region often share a pattern. In other regions, the same species may show a different pattern that matches local species. These local communities are called mimicry rings.\n\nHeliconius erato and Heliconius melpomene are two separate species that mimic each other across much of their range. Where one changes pattern, the other often changes to match. Their hybrids can be less protected if the pattern is a poor match. Studies across South and Central America have mapped these geographic races and the hybrid zones between them, giving biologists a natural experiment in how selection favours one pattern over another in different places.',
        },
        {
          heading: 'A supergene for wing pattern',
          body:
            'In 2011, Joron and colleagues studied Heliconius numata, a species with several distinct wing patterns in the same area. Each pattern mimics a different distasteful species. The team found that a single region of the genome controls the pattern, and that this region contains tightly linked genes. The region is called a [[supergene]], and it is kept together by [[chromosomal inversions|chromosomal inversion]], stretches of chromosome that are reversed and that suppress [[recombination]] in that region.\n\nThe inversions matter because they stop the different pattern variants from being broken apart and mixed into less protective combinations. A butterfly that inherits a rare pattern looks less like the local model, and is more likely to be eaten before the pattern is corrected. The supergene keeps the whole set of genes for one pattern together. This is a striking case where the genetic architecture of a trait is part of the explanation for how it evolves. A warning pattern is not just a set of separate traits; it is a package inherited as a unit.',
        },
        {
          heading: 'Worked example: how many bad tastes a predator needs',
          body:
            'Suppose a naive bird needs to attack four bad-tasting insects before it learns to avoid that pattern. The bird then stops attacking that pattern for the rest of the season. Consider a population of 900 models and 100 mimics, with the same warning pattern. The mimics are 10 percent of the insects that carry the pattern. Among the four attacks, the expected number of mimics hit is 4 times 0.1, or 0.4. Most of the cost of teaching the bird falls on the models.\n\nNow suppose the mimic becomes common and reaches 500 mimics against 500 models. The mimic share is 50 percent, so the expected number of mimics hit among the first four attacks is 4 times 0.5, or 2. The mimics now pay a much higher share of the teaching cost. If mimics were more common than models, the pattern would become a poor guide, birds would not learn to avoid it quickly, and the advantage of the copy would shrink. That is why Batesian mimicry depends on the model being more common than the mimic.\n\nMüllerian cases work differently. If two defended species share the pattern, with 500 of each, the four learning attacks are spread across both. Each species pays about 2 attacks instead of 4, so each gains. The sum of the two species is an honest signal: every insect that carries the pattern is bad to eat.',
        },
        {
          heading: 'Imperfect mimicry and what a predator sees',
          body:
            'Many mimics are not exact copies. A hoverfly may have yellow and black bands like a wasp but a different shape, short antennae and one pair of wings. A butterfly may match the colour of a model but not its pattern. Early writers treated imperfect copies as puzzles or as steps toward a perfect copy. Kikuchi and Pfennig reviewed the evidence in 2013 and argued that imperfect mimicry can be stable for several reasons. Predators do not compare a mimic with a perfect reference. They generalise from what they have learned. A resemblance in one or two striking features, such as colour or stripe pattern, may be enough to trigger avoidance.\n\nPredators also make decisions in a world of many prey types. A bird that is cautious about many different patterns can still be fooled by a partial match. The mimic’s own life history matters too. If the mimic is rare or if predators are hungry, a partial resemblance may be all that natural selection can build. [[Crypsis]], another form of concealment in which an animal blends into its background, often overlaps with mimicry in the same species. An insect can be hidden most of the time and show a warning pattern when exposed.',
        },
        {
          heading: 'The limits of a copy',
          body:
            'Mimicry is a trade-off. A mimic that looks more like a model may gain more protection, but it may also pay costs. A bright warning pattern can make an animal easier to see when its model is not around. Some mimics are better protected but grow more slowly or fly less well. The model also faces a cost: if mimics become common, predators learn that the pattern can be safe, and the model’s own protection drops. Models may then evolve to differ more from the mimics, or to be more toxic or more abundant.\n\nAfter changes in the community, mimicry can break down or shift. If the model declines, the mimic loses protection and may be selected to change or to hide. If a new predator arrives that does not respond to the warning, both species lose. The value of a warning signal depends on the predator’s learning, the local abundance of models and mimics, and the presence of other prey. Mimicry is therefore not a fixed property of a species. It is a relationship between species that is always being tested.',
        },
        {
          heading: 'Open questions',
          body:
            'Researchers still want to know how predators learn patterns in the wild. How much of a mimic’s protection comes from colour, shape or movement? How do mimicry rings form and change across a landscape? What genes control the differences in pattern, and how did the inversions that hold supergenes together first appear? Answers come from fieldwork, bird behaviour experiments, genetics and computer models of predator learning.\n\nMimicry also matters beyond butterflies. Insects, snakes, frogs, orchids and even eggs have evolved copies of other species. In each case the question is the same: who pays for the lesson, who gains from the copy, and what happens when the balance changes? Bates and Müller started with a simple observation on a river bank. Modern work shows that the answer involves genetics, behaviour and ecology together.',
        },
      ],
      connections: [
        'The Biology of Deep-Sea Gigantism: body size is another trait shaped by selection and limited by ecology.',
        'The Evolution of Eusociality: helping relatives and sharing a signal both depend on how others respond.',
        'The Biology of Animal Navigation: animals use visual cues in very different ways when they choose where to go.',
      ],
      uncertainty:
        'The boundaries between Batesian and Müllerian mimicry are often blurred, and how predators learn and generalise in the wild is still imperfectly measured.',
      career: 'Evolutionary biologists, tropical ecologists, entomologists, animal behaviour researchers and geneticists.',
      sources: [
        {
          label: 'Bates, Contributions to an Insect Fauna of the Amazon Valley. Lepidoptera: Heliconidae (1862)',
          url: 'https://doi.org/10.1111/j.1096-3642.1860.tb00146.x',
        },
        {
          label: 'Merrill et al., The diversification of Heliconius butterflies: what have we learned in 150 years? (2015)',
          url: 'https://doi.org/10.1111/jeb.12672',
        },
        {
          label: 'Joron et al., Chromosomal rearrangements maintain a polymorphic supergene controlling butterfly mimicry (2011)',
          url: 'https://doi.org/10.1038/nature10341',
        },
        {
          label: 'Kikuchi and Pfennig, Imperfect Mimicry and the Limits of Natural Selection (2013)',
          url: 'https://doi.org/10.1086/673758',
        },
      ],
    },
  ],
};
