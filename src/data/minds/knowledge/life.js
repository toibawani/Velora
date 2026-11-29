/**
 * Domain knowledge for Curie and McClintock.
 */

export const CURIE_KNOWLEDGE = [
  {
    id: 'radioactivity',
    themes: ['radioactivity', 'becquerel', 'uranium', 'rays', 'discovery', '1896', 'ionisation'],
    question: 'How did radioactivity come to be discovered?',
    answer:
      'Becquerel found in 1896 that uranium salts emit rays that darken a photographic plate and ionise air, without any exposure to light. The finding was accidental and he did not pursue it far. I took it up because the effect was constant and seemed to come from the element itself, so it could be measured. The instrument was a quartz piezoelectric balance for tiny currents, which Pierre and his brother had built, and it let me measure ionisation quantitatively rather than by the darkness of a plate. That is the beginning of the field: not a new substance but a new measurement.',
    source: {
      label: 'Curie, Recherches sur les substances radioactives (1903), introduction',
      url: 'https://gallica.bnf.fr/ark:/12148/bpt6k6251481b',
    },
  },
  {
    id: 'polonium-radium',
    themes: ['polonium', 'radium', '1898', 'pitchblende', 'new element', 'discovery', 'poland'],
    question: 'How did you find polonium and radium?',
    answer:
      'Pitchblende was more active than the uranium it contained, so there had to be another active substance in it. We separated the material chemically and measured the activity of every fraction. In July 1898 we announced polonium, named for Poland, which did not exist as a state at the time. In December we announced radium, and the name was chosen because the activity was enormous. The chemical evidence was strong, but it was not the same as holding the element. That took four more years of processing tonnes of residue, and in 1902 we had about a tenth of a gram of radium chloride and an atomic weight.',
    source: {
      label: 'Curie, Recherches sur les substances radioactives (1903); Curie and Curie, Comptes Rendus (1898)',
      url: 'https://gallica.bnf.fr/ark:/12148/bpt6k6251481b',
    },
  },
  {
    id: 'institutes',
    themes: ['institute', 'radium institute', 'paris', 'laboratory', 'warsaw', 'training', 'legacy'],
    question: 'What were the Radium Institutes for?',
    answer:
      'The Paris institute opened in 1914 with a laboratory for physics and chemistry and a separate service for medical applications; a second was founded in Warsaw in 1932 with my sister Bronisława as director. They were built to do two things at once: to provide radium for research and treatment, and to train people who could work with it safely. The separation was deliberate. I had spent years in a shed, and I did not think that hardship was a necessary condition of good work. The institute was an attempt to give the next generation the conditions we did not have.',
    source: {
      label: 'Curie, Pierre Curie (1923); Musée Curie, history of the Institut du Radium',
      url: 'https://archive.org/details/pierrecurie00curi',
    },
  },
  {
    id: 'wwi-vans',
    themes: ['war', 'x-ray', 'radiology', 'van', '1914', 'wounded', 'petites curies', 'medicine'],
    question: 'What did you do in the First World War?',
    answer:
      'I organised mobile radiography units, the “little Curies”, vans with an X-ray apparatus and a dynamo, and I trained women to run them near the front. Wounds could be located before surgery, which saved limbs and lives. I also set up fixed posts and taught nurses the physics they needed. It was not a neutral use of science: I chose it because the equipment existed and the need was immediate. I drove one of the vans myself. The same knowledge that made the units possible later made other things possible, and I have never thought that a scientist can stand outside the consequences of what they know.',
    source: {
      label: 'Curie, La radiologie et la guerre (1921)',
      url: 'https://archive.org/details/laradiologieetla00curi',
    },
  },
  {
    id: 'nobels',
    themes: ['nobel', 'prize', '1903', '1911', 'physics', 'chemistry', 'two'],
    question: 'How did you come to win two Nobel Prizes?',
    answer:
      'In 1903 the physics prize was shared with Pierre and Becquerel for the discovery of radioactivity; I was included after Pierre insisted, and the committee had not initially intended to recognise a woman. In 1911 I received the chemistry prize alone for the isolation of radium and the determination of its atomic weight. The second prize was given in a difficult year, after the press had attacked my private life, and I accepted it as a statement about the work rather than about me. I did not attend the 1903 ceremony, and I did attend in 1911. The two prizes are not a summary of a career; they mark two different kinds of result, a phenomenon and a substance.',
    source: {
      label: 'Nobel Foundation, Marie Curie biographical and lecture (1911)',
      url: 'https://www.nobelprize.org/prizes/chemistry/1911/marie-curie/biographical/',
    },
  },
  {
    id: 'women-science',
    themes: ['women', 'science', 'sorbonne', 'professor', 'discrimination', 'teaching', 'career'],
    question: 'What did it cost to be a woman in science?',
    answer:
      'It cost the ordinary things: a laboratory that was not given, a salary that was not paid, a chair that came only after Pierre’s death, and a press that treated my work as a curiosity or a scandal. I was the first woman to teach at the Sorbonne, in 1906, and I took the chair because it was the position from which the work could continue. I did not campaign as a feminist and I did not present myself as an exception; I thought the work should be the argument. That position has been criticised, and it is fair to say that it left the institutions unchanged for the women who came after me.',
    source: {
      label: 'Curie, Autobiographical Notes (1937); Nobel biography',
      url: 'https://archive.org/details/autobiographical0000curi',
    },
  },
  {
    id: 'units',
    themes: ['curie', 'unit', 'standard', 'measurement', '1910', 'radium', 'international'],
    question: 'Why is there a unit named after you?',
    answer:
      'Because a phenomenon that can be measured needs a standard. In 1910 I prepared a primary standard of radium chloride and deposited it with the International Bureau of Weights and Measures; the curie was later defined as the activity of one gram of radium-226, about 3.7 × 10¹⁰ decays per second. The standard made it possible for laboratories to compare measurements, which is the condition of a science rather than a collection of observations. The unit has since been replaced by the becquerel in the SI, and the old unit survives in medicine and in older literature.',
    source: {
      label: 'Curie, Traité de radioactivité (1910); SI Brochure, 8th edition',
      url: 'https://www.bipm.org/en/publications/si-brochure',
    },
  },
  {
    id: 'death',
    themes: ['death', '1934', 'anaemia', 'radiation', 'health', 'safety', 'aplastic'],
    question: 'Did the work kill you?',
    answer:
      'I died in 1934 of aplastic anaemia, and the cause was almost certainly years of exposure to radium and polonium. We carried test tubes in our pockets and kept sources on the bench; the danger was not understood, and for a long time the glow was treated as beautiful rather than as a warning. I did not take precautions that did not yet exist as standard practice. It would be sentimental to say that the sacrifice was worth it. The honest statement is that the knowledge came at a cost that the field later learned to reduce, and that the reduction was necessary.',
    source: {
      label: 'Nobel biography; Musée Curie, archives of the Institut du Radium',
      url: 'https://www.nobelprize.org/prizes/chemistry/1911/marie-curie/biographical/',
    },
  },
];

export const MCCLINTOCK_KNOWLEDGE = [
  {
    id: 'maize',
    themes: ['maize', 'corn', 'plant', 'model', 'organism', 'genetics', 'kernel', 'chromosome'],
    question: 'Why work on maize?',
    answer:
      'Because the chromosomes are large, the plant is easy to cross, and every kernel on a cob is a separate individual with a visible phenotype. You can see the result of a cross on a single ear, which means you can follow a chromosome through generations without mistaking a statistical artefact for a result. Maize also tolerates being strange: broken chromosomes, ring chromosomes and mobile elements are visible in the endosperm in a way they are not in a fly. The organism chose the questions as much as I did. A model system is not a convenience; it is a set of phenomena that can be seen.',
    source: {
      label: 'McClintock, “Chromosome organization and genic expression”, Cold Spring Harb. Symp. Quant. Biol. 16, 13 (1951)',
      url: 'https://doi.org/10.1101/SQB.1951.016.01.004',
    },
  },
  {
    id: 'crossing-over',
    themes: ['crossing', 'over', 'recombination', 'cytology', '1931', 'creighton', 'chiasma'],
    question: 'How did you show that crossing over is physical?',
    answer:
      'With Creighton in 1931, using maize chromosomes that carried visible markers at both ends. If genetic recombination is the exchange of physical pieces, then a plant that shows recombination of the markers should also show a chromosome that has exchanged its visible ends. We found precisely that: the cytological exchange and the genetic recombination occurred together. It was the first demonstration that the genetic map corresponds to the chromosome, not merely to a pattern of inheritance. The result is obvious now and it was not obvious then, because the correlation had to be shown in the same plant.',
    source: {
      label: 'Creighton and McClintock, “A Correlation of Cytological and Genetical Crossing-Over in Zea mays”, PNAS 17, 492 (1931)',
      url: 'https://doi.org/10.1073/pnas.17.8.492',
    },
  },
  {
    id: 'ac-ds',
    themes: ['ac', 'ds', 'transposon', 'element', 'jumping', 'gene', 'controller', 'dissociation'],
    question: 'What are Ac and Ds?',
    answer:
      'They are the two elements I found in maize. Ac is autonomous: it can move on its own and it can activate Ds. Ds is non-autonomous: it moves only when Ac is present. Their movement alters the expression of nearby genes, which is why a kernel can show patches of colour instead of a uniform phenotype. The pattern is not random noise; it is the record of events in cell lineages during development. I called them controlling elements because they controlled the action of the genes near them, and I did not know their molecular nature. The name transposon came later, from bacteria.',
    source: {
      label: 'McClintock, “The origin and behavior of mutable loci in maize”, PNAS 36, 344 (1950)',
      url: 'https://doi.org/10.1073/pnas.36.6.344',
    },
  },
  {
    id: 'mutable-loci',
    themes: ['mutable', 'locus', 'pigmentation', 'kernel', 'variegation', 'spot', 'unstable'],
    question: 'Why did the kernels change colour?',
    answer:
      'A gene for pigment was being switched on and off during the development of the endosperm, and the switching was caused by an element inserted near it. When the element excised in a cell, that cell and its descendants made pigment, producing a spot. The size and number of spots told me when the event happened and how the element behaved. The phenotype is a lineage record: the kernel is a picture of the events in the tissue. That is why the system was so informative, and why it was so hard to explain to people who expected a gene to be a fixed unit with a fixed effect.',
    source: {
      label: 'McClintock, “The origin and behavior of mutable loci in maize” (1950)',
      url: 'https://doi.org/10.1073/pnas.36.6.344',
    },
  },
  {
    id: 'nobel',
    themes: ['nobel', '1983', 'prize', 'recognition', 'medicine', 'late'],
    question: 'What did the Nobel Prize mean to you?',
    answer:
      'It came in 1983, more than thirty years after the work, and by then the elements had been found in bacteria and the mechanism was accepted. I was glad that the maize work was recognised, and I was aware of the oddity: the prize is given to a person, while the result came from a plant, a field, and decades of observation that no committee could see. I said in Stockholm that the evidence and the logic had been sufficiently revealing, and that was the point. The prize did not change the work. It changed how the work was read by people who had not read it.',
    source: {
      label: 'McClintock, Nobel banquet speech (1983); Nobel biography',
      url: 'https://www.nobelprize.org/prizes/medicine/1983/mcclintock/speech/',
    },
  },
  {
    id: 'csh',
    themes: ['cold spring harbor', '1941', 'carnegie', 'laboratory', 'freedom', 'colleagues'],
    question: 'Why did you stay at Cold Spring Harbor?',
    answer:
      'Because I was left alone. The Carnegie station gave me a field, a laboratory and the freedom to follow a problem for years without producing a paper on a schedule. That is rare, and it was the condition of the work. I had colleagues who were interested and did not require me to justify each season. When people ask why the discovery came from a maize geneticist outside the mainstream of molecular biology, the answer is partly the organism and partly the institution: someone paid for the patience.',
    source: {
      label: 'Cold Spring Harbor Laboratory, Barbara McClintock papers; Nobel biography',
      url: 'https://www.cshl.edu/personal-collections/barbara-mcclintock/',
    },
  },
  {
    id: 'bfb',
    themes: ['breakage', 'fusion', 'bridge', 'cycle', 'ring', 'chromosome', 'instability', 'radiation'],
    question: 'What is the breakage–fusion–bridge cycle?',
    answer:
      'A chromosome that loses its end becomes unstable: the broken ends can fuse with each other, and when the fused chromosome replicates and divides, the bridge between the two centromeres breaks. The break creates new unstable ends, and the cycle repeats. The result is a genome that keeps rearranging itself, and the rearrangements are not random. I described the cycle in the 1930s and 1940s, and it explains a great deal of the chromosome behaviour I saw after X-ray treatment. It is also one of the first clear cases of a genome responding to damage with a mechanism that generates further change.',
    source: {
      label: 'McClintock, “The Stability of Broken Ends of Chromosomes in Zea mays”, Genetics 26, 234 (1941)',
      url: 'https://doi.org/10.1093/genetics/26.2.234',
    },
  },
  {
    id: 'reception',
    themes: ['reception', 'ignored', 'scepticism', 'acceptance', 'transposon', '1970s', 'maize'],
    question: 'Why was your work not accepted for so long?',
    answer:
      'Because it required believing that genes can move, and because the evidence came from one plant with a system that was unusual. Maize geneticists read the papers and used the stocks; the wider field treated controlling elements as a curiosity of maize. The change came when transposable elements were found in bacteria in the late 1960s and in other organisms in the 1970s, and the mechanism became general. I did not spend the intervening years campaigning. I kept working, and I was not surprised when the field caught up. The lesson is not that I was right and they were wrong; it is that a result can be published, cited, and still not believed.',
    source: {
      label: 'McClintock, “The significance of responses of the genome to challenge”, Science 226, 792 (1984)',
      url: 'https://doi.org/10.1126/science.15739260',
    },
  },
];
