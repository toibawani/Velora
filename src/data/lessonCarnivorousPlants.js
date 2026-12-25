export const DEEP_BIOLOGY_AJ = {
  id: 'extra-weird-biology-aj',
  title: 'Weird Biology: Carnivorous Plants',
  intro:
    'Some plants catch and digest animals. They live in bogs where minerals are scarce, and they use leaves as traps. A Venus flytrap counts touches before it closes. Pitchers make their rims into wet slides. The traps cost energy, and that cost shapes where these plants can live.',
  topics: [
    {
      id: 'carnivorous-plants',
      title: 'Carnivorous Plants: Hunting on a Budget',
      kicker: 'Weird Biology',
      minutes: 23,
      reviewed: false,
      story:
        'In the 1860s, Charles Darwin spent hours watching sundews and the snap traps of the Venus flytrap. In 1875 he published a book, Insectivorous Plants, full of careful experiments. He showed that a trap closes on a touch, that a leaf bends toward a piece of meat, and that the plant absorbs useful chemicals from its prey. Other naturalists were not sure what to make of a plant that kills. Today, [[carnivorous plants|carnivorous plant]] are standard models for questions about movement, signalling and the cost of a strange way of life.',
      sections: [
        {
          heading: 'Plants that hunt',
          body:
            'A carnivorous plant captures prey, kills it, and absorbs nutrients from the body. The prey is usually an insect or another small animal. The nutrients that matter most are the elements nitrogen and phosphorus. The plant still makes its own food by [[photosynthesis|photosynthesis]]. Carnivory supplies minerals, not energy.\n\nHundreds of species count as carnivorous. They share a set of traps that have arisen independently, at least six times in five flowering-plant orders, according to a 2009 review by Ellison and Gotelli. That repeated origin is a clear case of [[convergent evolution|convergent evolution]]. Unrelated families solved the same problem with similar devices. The traps fall into five broad types, and the ways they kill and digest prey share common features too.\n\nThe number of species and the number of origins are both still being checked. Some plants sit on the border: they have sticky leaves that hold insects, but they may digest only a few of them or get little from them. Botanists argue about whether such species count as fully carnivorous. The argument is useful because it forces a careful definition, and the strict one asks for four things: attract, capture, kill and digest or absorb.',
        },
        {
          heading: 'A home with few nutrients',
          body:
            'Most carnivorous plants live in [[bogs|bog]] and other wet, open places where plant material does not rot well. Water fills the soil, oxygen is low, and minerals are short. The plants grow in poor soils or directly in water. They often have few or shallow roots, and some have no true roots.\n\nA flytrap leaf that catches an insect gains nitrogen and phosphorus that it could not get easily from the ground. The same leaf does not stop being a leaf. Its green tissue carries [[chloroplasts|chloroplast]] and runs photosynthesis, so the plant has two incomes: sugar from light, and minerals from animals. That double life is what makes carnivory interesting to study. It is a small addition to the normal plant way of life, and it has to pay for itself.\n\nBog water is often acid and low in oxygen, so dead plants decay slowly and pile up as peat. Microbes that would normally release nitrogen and phosphorus from that material work slowly in such places. A plant that can open a trap has a source of minerals that its neighbours lack. Carnivorous plants are not the only species in a bog, but they use a resource that most plants ignore.',
        },
        {
          heading: 'Five kinds of trap',
          body:
            'Pitchers are [[pitfall traps|pitfall trap]]. The leaf forms a hollow cup or tube with fluid at the bottom. An insect lands on the rim, slips, and falls in. [[Pitcher plants|pitcher plant]] occur in several families, from Nepenthes in South-East Asia to Sarracenia and Darlingtonia in North America. Many have a slippery rim called the [[peristome|peristome]]. In 2004, Bohn and Federle showed that on Nepenthes bicalcarata the peristome acts like a wet slide. Nectar and rain cover it, and ants lose their footing on the surface.\n\n[[Snap traps|snap trap]] close on prey. The [[Venus flytrap|venus flytrap]] is the famous example, and its aquatic relative Aldrovanda uses the same idea. [[Flypaper traps|flypaper trap]] are leaves or stems coated with sticky droplets that hold an insect when it lands. Sundews, butterworts and rainbow plants use them. [[Suction traps|suction trap]] are found in the [[bladderworts|bladderwort]], water plants that grow small bladders. When a small animal touches a hair, the bladder wall snaps inward and the animal is sucked in. [[Lobster-pot traps|lobster-pot trap]] occur in the genus Genlisea, whose underground leaves form a one-way spiral that leads the prey inward.\n\nThe traps do not all work the same way. Pitcher fluid may contain enzymes and bacteria, and the walls and rim keep insects from climbing out. Flypaper droplets are sticky and may also contain digestive enzymes. Snap traps use changes in pressure in the leaf to flip from open to shut. Suction traps store elastic energy in the curved bladder wall and release it when a trigger is moved. The five types share a function, but their mechanics differ in detail, which is why they evolved independently so many times.',
        },
        {
          heading: 'The Venus flytrap counts',
          body:
            'A Venus flytrap leaf ends in two lobes, hinged like a mouth. Each lobe has three [[trigger hairs|trigger hair]] on its inner face. When an insect brushes a hair, it fires an electrical signal called an [[action potential|action potential]]. The signal travels over the leaf. One signal is not enough. When a second action potential arrives within a short time, the trap closes in a fraction of a second.\n\nIn 2016, Rainer Hedrich\'s group worked out what happens next. After the second stimulus, the [[jasmonic acid|jasmonic acid]] pathway is switched on. With more than three action potentials, genes for [[digestive enzymes|enzyme]] that break down prey are expressed, and the level rises with the number of touches. The same signals lead to uptake of sodium from the prey, through a channel the team called DmHKT1. In 2013, the same group had found an ammonium channel, DmAMT1, that brings in ammonium from broken-down prey. So the plant counts touches: two for the trap to close, more than three for the glands to open for digestion.\n\nWhy count? A raindrop or a falling twig may touch a hair and produce a signal. Closing on every touch would waste energy and time. The counting rule filters out accidents. Moving prey keeps touching the hairs, so the number of signals carries useful news: something alive is inside.\n\nThe action potential is an all-or-nothing signal: once a hair fires one, the size of the touch does not set the size of the signal. Information lies in how many signals arrive and when. That is why counting works. The trap keeps a short memory of the last touch, and a second signal within that window tips the balance. The same style of coding appears in animal nerves, but the flytrap reaches it with plant cells, using a different set of channels and no synapses. The jasmonic acid pathway is the same one that plants use to respond to wounding and to leaf-eating animals. Carnivory uses a defence system turned into a digestion system.',
        },
        {
          heading: 'Worked example: does a meal pay for a trap?',
          body:
            'Consider a model with round numbers, chosen to show the logic rather than to describe one exact plant. Suppose a trap leaf has a dry mass of 50 mg and contains 1.5 percent nitrogen, which gives 0.75 mg of nitrogen. Suppose a small ant has a dry mass of 2 mg and contains 10 percent nitrogen, or 0.2 mg per ant.\n\nTo match the nitrogen in the trap itself, the trap would need 0.75 divided by 0.2, which is about 3.8 ants. If a trap catches three ants in its working life, it recovers about 0.6 mg of nitrogen, or 80 percent of the nitrogen that the trap cost to build. Add phosphorus and other nutrients from the same prey, and the balance can tip into profit. If it catches one ant, it recovers only 0.2 mg, about 27 percent of its nitrogen cost.\n\nThe model explains two things. First, carnivory is close to a break-even business. That is part of why traps are rare and why many carnivorous plants grow slowly. Second, the cost of building a trap is paid once, while the benefit arrives in small amounts at each meal. Ellison and Gotelli argue that active traps with complex parts have high energy demands. In their 2009 review, they found the evidence favoured this cost-and-benefit view over the idea that complex traps simply catch prey more reliably. The numbers are illustrative, but the logic is central to the field.\n\nA real budget has more lines. The trap must be built, kept alive in winter, and repaired after a failed closure. Digesting prey costs enzymes and time. The plant also loses water and heat while its trap is open. The numbers above therefore make the simplest case, and they make the point that the margin is thin. That thin margin is why a rule such as counting touches matters: even a small saving in false alarms changes the balance over a season.',
        },
        {
          heading: 'Why traps stay rare',
          body:
            'Carnivory has costs. Traps do not photosynthesise as well as ordinary leaves, and building and moving them takes energy and materials. Digestive enzymes contain protein that costs nitrogen to make. The plant also has to keep the trap working long enough to catch a few meals.\n\nEllison and Gotelli point out that carnivorous plants differ from other plants in how their leaves are built and how leaf traits scale with size. They suggest that the high energy demand of active traps is a central force in the evolution of these plants. Their 2018 book with Adamec reviews the group and shows how much remains to be measured. A useful way to see the group is as a set of marginal adaptations. Each trap is a leaf that does its usual job and also runs a small insect-catching business on the side. When the soil has enough nutrients, the business may not be worth the capital.\n\nCost also explains why carnivorous plants are small and slow compared with crops. They grow on poor land where a fast competitor would lose, and they invest in traps rather than in tall stems. On richer ground, fast-growing plants shade them out. The group survives by living where its strange leaves become worth their price.',
        },
        {
          heading: 'The smallest hunter and its genome',
          body:
            'Bladderworts are water plants with some of the smallest traps in the group. In 2013, Ibarra-Laclette and colleagues published the genome of Utricularia gibba. It is about 82 million base pairs long, smaller than many plant genomes, and yet it carries a typical number of genes for a plant. The compact size comes from a drastic cut in non-genic DNA. The genome also holds few or no active [[retrotransposons|retrotransposon]], which helps explain how it stayed small. The team found evidence of at least three whole-genome duplications since the plant shared an ancestor with tomato and grape. A small genome with many genes can still run a complex animal-eating body.\n\nThe same work helps show that carnivory did not come from stealing genes from animals. In 2018, Hedrich and Neher reviewed the Venus flytrap and concluded that its animal-like skills come from modifying and rearranging plant genes, not from genes captured from prey. Traps, signals and digestive enzymes are built from the standard plant toolkit. That is another reason the group is useful: it shows how far a familiar set of genes can be pushed.',
        },
        {
          heading: 'What the traps teach',
          body:
            'The traps are a test bed for how plant cells signal. A flytrap hair turns a touch into an action potential, and the leaf turns the signal into a decision about when to close and digest. That chain gives plant physiologists a clear case for studying ion channels, hormone signalling and gland secretion. The slippery peristome of Nepenthes has inspired research on surfaces that repel water and oil. The suction bladders show how elastic energy can be stored and released in a fraction of a second.\n\nThere is a practical side for conservation. Many carnivorous plants live in bogs that depend on steady water and low nutrient levels. Drainage, peat digging and fertiliser from nearby fields change those habitats. The Venus flytrap is one of the best-known species in the group, and its wild range is small. A plant that catches insects depends on a habitat that is easy to damage. In their 2018 book, Ellison and Adamec list open questions for research, and many are about habitat and monitoring as much as about mechanism.\n\nThe traps have also become examples in teaching. A single leaf lets a student see a receptor, a signal, a rapid movement and a digestive gland in one system. Darwin\'s own experiments, repeated in classrooms, show how a simple observation can lead to decades of work. The questions he asked about sensitivity and digestion are still recognisable in modern papers, even though the tools have changed from a hand lens to ion channels and genome sequences.',
        },
        {
          heading: 'Open questions',
          body:
            'Where did the first traps come from? A modified leaf, a defence, or a way of storing water are all candidates, and the fossil record is thin. How does a Venus flytrap reset its trap after a failed attempt, and how do the gland cells release enzymes without digesting their own tissue? How do bladderworts reset their suction traps so quickly?\n\nEcologists want to know how much of a plant\'s nitrogen and phosphorus really comes from prey in nature, and how that share changes with the habitat. The answer matters for understanding where carnivorous plants can live and how they will cope with warmer, drier or more polluted wetlands. The group has moved from Darwin\'s curiosity to a model in cell biology, but the simplest questions remain the hardest.',
        },
      ],
      connections: [
        'The Evolution of Mimicry: both topics show how similar solutions arise in unrelated lineages under similar pressures.',
        'Jumping Genes: How Transposons Shaped Genomes: the compact bladderwort genome has few active retrotransposons, which links genome size to the biology of these plants.',
        'The Wood-Wide Web Debate: both topics concern how plants get scarce nutrients from sources other than their own roots.',
      ],
      uncertainty:
        'How each trap type evolved step by step, how bladderworts reset their suction traps so fast, how much prey contributes to nutrition in wild plants, and how carnivorous plants will fare as wetlands change are open.',
      career: 'Plant physiologists, botanists, ecologists, biophysicists, biomimetic engineers and conservation scientists.',
      sources: [
        {
          label: 'Ellison and Gotelli, Evolutionary ecology of carnivorous plants (2001)',
          url: 'https://doi.org/10.1016/s0169-5347(01)02269-8',
        },
        {
          label: 'Ellison and Gotelli, Energetics and the evolution of carnivorous plants (2009)',
          url: 'https://doi.org/10.1093/jxb/ern179',
        },
        {
          label: 'Ellison and Adamec, Carnivorous Plants: Physiology, Ecology, and Evolution (2018)',
          url: 'https://doi.org/10.1093/oso/9780198779841.001.0001',
        },
        {
          label: 'Bohn and Federle, Insect aquaplaning: Nepenthes pitcher plants capture prey with the peristome (2004)',
          url: 'https://doi.org/10.1073/pnas.0405885101',
        },
        {
          label: 'Scherzer et al., The Dionaea muscipula ammonium channel DmAMT1 provides NH4+ uptake associated with prey digestion (2013)',
          url: 'https://doi.org/10.1016/j.cub.2013.07.028',
        },
        {
          label: 'Ibarra-Laclette et al., Architecture and evolution of a minute plant genome (2013)',
          url: 'https://doi.org/10.1038/nature12132',
        },
        {
          label: 'Bohm et al., The Venus flytrap Dionaea muscipula counts prey-induced action potentials to induce sodium uptake (2016)',
          url: 'https://doi.org/10.1016/j.cub.2015.11.057',
        },
        {
          label: 'Hedrich and Neher, Venus flytrap: how an excitable, carnivorous plant works (2018)',
          url: 'https://doi.org/10.1016/j.tplants.2017.12.004',
        },
      ],
    },
  ],
};
