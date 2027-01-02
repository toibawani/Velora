/**
 * The glossary for lessons written in the [[term]] markup.
 *
 * One definition per word, held here once and reused by every lesson that
 * mentions it. The popover shows this text; nothing is generated at render
 * time and nothing is fetched.
 *
 * Rules for an entry:
 *  - one or two plain sentences, no circular definitions;
 *  - no word inside the definition that a sharp fifteen-year-old would need
 *    another popover for;
 *  - a small etymology or example when it helps the word stick;
 *  - terms carry no apostrophes, because the inline parser does not allow them.
 *
 * The five subject glossaries next to this file (black holes, philosophy,
 * history, computer science, humanities) are older and are read first, so a
 * word they already define keeps that meaning here.
 */

export interface LessonGlossaryEntry {
  term: string;
  definition: string;
  see?: string;
}

const TERMS: LessonGlossaryEntry[] = [
  // --- Chemistry: bonds, shapes, energy ---
  {
    term: 'hydrocarbon',
    definition:
      'A molecule built only from carbon and hydrogen. Petrol, candle wax and the methane in a cooker are all hydrocarbons, which is why the word covers both a gas and a solid.',
  },
  {
    term: 'alkane',
    definition:
      'A hydrocarbon whose carbons are joined by single bonds only. The name ends in -ane, and the ending is the memory hook: one bond, one line, no spare electrons hanging around.',
  },
  {
    term: 'alkene',
    definition:
      'A hydrocarbon with at least one carbon-carbon double bond. The -ene ending marks that double bond, which is also the part of the molecule that reacts.',
  },
  {
    term: 'alkyne',
    definition:
      'A hydrocarbon with at least one carbon-carbon triple bond. The -yne ending marks the triple bond. Ethyne, the fuel in an oxyacetylene torch, is the smallest one.',
  },
  {
    term: 'saturated',
    definition:
      'Carrying the maximum number of hydrogen atoms a carbon skeleton can hold, with no double or triple bonds. Saturated fats are named for the same idea: the chain is full.',
  },
  {
    term: 'isomer',
    definition:
      'One of two or more molecules with the same formula but a different arrangement of atoms. Butane and isobutane both have four carbons and ten hydrogens, and they boil at different temperatures.',
  },
  {
    term: 'delocalised',
    definition:
      'Spread over several atoms instead of sitting between two. The electrons in benzene are delocalised round the ring, which is why all six carbon-carbon bonds are the same length.',
  },
  {
    term: 'aromatic',
    definition:
      'A ring of atoms with delocalised electrons that makes the molecule unusually stable. The word does not mean it smells; benzene is aromatic in this sense and its vapour is dangerous to breathe.',
  },
  {
    term: 'cracking',
    definition:
      'Breaking large hydrocarbon molecules into smaller ones by heat, usually with a catalyst. Refineries crack heavy oil into petrol and the small molecules that make plastics.',
  },
  {
    term: 'catalyst',
    definition:
      'A substance that speeds a reaction without being used up by it. A catalyst lowers the energy barrier but does not change where the reaction ends up.',
  },
  {
    term: 'resonance',
    definition:
      'The way a molecule with several valid electron arrangements behaves as if it were the average of them. Benzene is not flipping between two structures; it is one structure that neither drawing shows exactly.',
  },

  // --- Earth science and astronomy ---
  {
    term: 'plate tectonics',
    definition:
      'The theory that Earth\u2019s outer shell is broken into slabs that move a few centimetres a year. Earthquakes, volcanoes, mountain ranges and the drift of continents are all consequences of that motion.',
  },
  {
    term: 'subduction',
    definition:
      'The sinking of one tectonic plate beneath another. The sinking plate carries water down with it, which lowers the melting point of the rock above and produces the volcanoes that ring the Pacific.',
  },
  {
    term: 'isotope',
    definition:
      'A form of an element with the same number of protons but a different number of neutrons. Carbon-14 has two more neutrons than the common carbon-12, which makes it unstable and useful for dating.',
  },
  {
    term: 'half-life',
    definition:
      'The time it takes for half the atoms in a sample to decay. After one half-life half remain, after two a quarter, and the fraction never quite reaches zero.',
  },
  {
    term: 'radiation',
    definition:
      'Energy travelling through space, either as waves or as fast particles. Visible light, X-rays and the warmth from a fire are all radiation; the word does not by itself mean dangerous.',
  },
  {
    term: 'nebula',
    definition:
      'A cloud of gas and dust in space. Some nebulae are the leftovers of dead stars, and some are the cold clouds where new stars form.',
  },
  {
    term: 'fusion',
    definition:
      'Joining two light nuclei into a heavier one, which releases energy. The Sun runs on hydrogen fusing into helium, and it is hard to copy on Earth because the nuclei repel each other.',
  },
  {
    term: 'redshift',
    definition:
      'The stretching of light towards longer, redder wavelengths when the source moves away. The further a galaxy is, the more its light is shifted, which is the main evidence that the universe expands.',
  },
  {
    term: 'exoplanet',
    definition:
      'A planet orbiting a star other than the Sun. The first confirmed one was found in 1992, and thousands are known now, most of them detected by the small dimming they cause when they cross their star.',
  },

  // --- Biology and medicine ---
  {
    term: 'enzyme',
    definition:
      'A protein that speeds up a reaction in a living cell. Enzymes are shaped to fit one molecule, which is why a change in temperature or acidity can stop them working.',
  },
  {
    term: 'antibiotic',
    definition:
      'A drug that kills bacteria or stops them growing. It does not work on viruses, which is why a cold does not need one.',
  },
  {
    term: 'resistance',
    definition:
      'The ability of a microbe to survive a drug that used to kill it. Resistance spreads because the survivors reproduce and pass on the trait.',
  },
  {
    term: 'synapse',
    definition:
      'The junction where one nerve cell passes a signal to another. The gap is about twenty nanometres wide, and the signal crosses it as a chemical.',
  },
  {
    term: 'hippocampus',
    definition:
      'A curved structure deep in the brain that is needed to form new memories of events. Its name is Latin for seahorse, from its shape.',
  },
  {
    term: 'placebo',
    definition:
      'A treatment with no active ingredient, given so that its effect can be compared with a real one. People often improve on a placebo, which is why a drug trial needs a comparison group.',
  },
  {
    term: 'randomised trial',
    definition:
      'A study that assigns people to treatments by chance. Random assignment is what stops the healthier or wealthier group from ending up with the treatment and flattering it.',
  },

  // --- Mathematics and computing ---
  {
    term: 'prime',
    definition:
      'A whole number greater than one that can be divided exactly only by one and itself. Two, three, five and seven are prime; nine is not, because three divides it.',
  },
  {
    term: 'proof',
    definition:
      'A chain of steps that shows a statement must be true, starting from definitions and accepted rules. A proof is not a test of many examples; it covers every case at once.',
  },
  {
    term: 'algorithm',
    definition:
      'A fixed list of steps that turns an input into an answer. A recipe is an algorithm, and so is the method a computer uses to sort a list.',
  },
  {
    term: 'complexity',
    definition:
      'How the work an algorithm does grows as its input grows. An algorithm whose work doubles when the input doubles is fast enough for huge inputs; one whose work squares is not.',
  },
  {
    term: 'encryption',
    definition:
      'Scrambling a message so that only someone with the key can read it. The scrambling can be public; the key is the secret.',
  },
  {
    term: 'cache',
    definition:
      'A small, fast store that keeps copies of data likely to be needed again. Reading from a cache avoids the slow trip to the main memory or the network.',
  },

  // --- Economics and politics ---
  {
    term: 'inflation',
    definition:
      'A sustained rise in the general level of prices, so that each unit of money buys less. A one-off price rise is not inflation; the word means the ongoing rate.',
  },
  {
    term: 'interest rate',
    definition:
      'The price of borrowing money, expressed as a percentage per year. Central banks raise it to cool spending and lower it to encourage it.',
  },
  {
    term: 'supply and demand',
    definition:
      'The way price settles where the amount people want to buy meets the amount others want to sell. If demand rises and supply cannot follow, the price rises.',
  },

  // --- History and religion ---
  {
    term: 'stratigraphy',
    definition:
      'Reading layers of soil or rock in the order they were laid down. Lower layers are usually older, and a find that cuts through several layers is usually later than all of them.',
  },
  {
    term: 'radiocarbon dating',
    definition:
      'Dating organic material by how much of its radioactive carbon has decayed. It works on bone, wood and charcoal up to about fifty thousand years old, and it cannot date stone.',
  },

  // --- Literature, art and language ---
  {
    term: 'blank verse',
    definition:
      'Unrhymed lines of ten syllables with five beats. Shakespeare wrote most of his plays in it because it is close to speech but can carry an argument.',
  },
  {
    term: 'iambic pentameter',
    definition:
      'A line of five pairs of syllables with the beat on the second of each pair: da-DUM da-DUM da-DUM da-DUM da-DUM. English falls into that rhythm easily, which is why it dominated poetry for centuries.',
  },
  {
    term: 'presentism',
    definition:
      'The view that only the present moment exists, so the past is gone and the future is not yet real. It matches ordinary speech and struggles to explain how statements about the past can be true.',
  },
  {
    term: 'block universe',
    definition:
      'The view that past, present and future all exist, and the present is simply where an observer sits. It follows naturally from relativity, where there is no single universal now.',
  },
  {
    term: 'causality',
    definition:
      'The rule that a cause comes before its effect. Relativity preserves it inside a light cone: nothing can affect an event from outside the region that light could have reached.',
  },
  {
    term: 'light cone',
    definition:
      'The region of spacetime that light could reach from an event, or arrive from. Events outside it cannot affect the event, which is why cause and effect keep their order even when time is relative.',
  },
  {
    term: 'limestone',
    definition:
      'A rock made mainly of calcium carbonate, usually from the shells and skeletons of sea creatures. It dissolves in weak acid, which is why most large caves form in it.',
  },
  {
    term: 'karst',
    definition:
      'A landscape shaped by dissolving rock, with sinkholes, springs and caves instead of surface streams. The name comes from a plateau in Slovenia where the features were first described.',
  },
  {
    term: 'speleothem',
    definition:
      'Any mineral formation that grows in a cave, such as a stalactite hanging from the roof or a stalagmite rising from the floor. The word comes from the Greek for cave.',
  },
  {
    term: 'metaphor',
    definition:
      'A comparison that says one thing is another, so the qualities of the second are carried onto the first. Unlike a simile it does not use like or as, which makes it harder to argue with.',
  },
  {
    term: 'simile',
    definition:
      'A comparison that keeps its distance with like or as: her voice was like gravel. A metaphor closes that distance and says the thing is the other thing.',
  },
  {
    term: 'conceptual metaphor',
    definition:
      'A metaphor so common that it structures ordinary thought rather than decorating it. Lakoff and Johnson argued that arguments are wars and time is money are examples, not figures of speech.',
  },
  {
    term: 'dhamma',
    definition:
      'The Prakrit word Ashoka used for his public policy: duty, law or teaching. It listed practices such as tolerance and care for animals, and he never defined it as one doctrine.',
  },
  {
    term: 'edict',
    definition:
      "A public order issued by a ruler. Ashoka's edicts were carved on rock faces and pillars so they would be met in the landscape rather than kept in an archive.",
  },
  {
    term: 'brahmi',
    definition:
      "The script used for most of Ashoka's edicts, and the ancestor of many writing systems in South and Southeast Asia. It was deciphered in the 1830s, largely from the edicts themselves.",
  },
  {
    term: 'limit',
    definition:
      'The value a sequence or sum approaches as you go further. A limit is defined by a guarantee about closeness, never by reaching the value in a final step.',
  },
  {
    term: 'infinitesimals',
    definition:
      'Quantities imagined as smaller than any positive number but not zero. Newton and Leibniz used them, Berkeley mocked them, and the epsilon definition replaced them.',
  },
  {
    term: 'cardinality',
    definition:
      'The size of a set, counted by matching its members one-to-one with another set rather than by counting. Infinite sets can have different cardinalities.',
  },
  {
    term: 'continuum hypothesis',
    definition:
      'Cantor\'s claim that there is no size of infinity between the counting numbers and the real numbers. It is independent of the standard axioms, so it can be neither proved nor disproved from them.',
  },
  {
    term: 'interference',
    definition:
      'What happens when two waves meet: their displacements add, producing stronger or weaker result depending on the phase difference. It is the evidence for wave behaviour.',
  },
  {
    term: 'momentum',
    definition:
      'Mass times velocity for a slow object. In quantum mechanics it is tied to wavelength, which is why a spread in wavelength is a spread in momentum.',
  },
  {
    term: 'wavefunction',
    definition:
      'The mathematical object in quantum mechanics that encodes a system\'s state. Its squared size gives the probability of each possible measurement result.',
  },
  {
    term: 'superposition',
    definition:
      'A quantum state written as a sum of alternatives, which can produce interference between them. It is not the claim that a particle is secretly in one place.',
  },
  {
    term: 'coherence',
    definition:
      'A stable, unrecorded phase relation between alternatives. Interference needs coherence, and losing it to the environment is decoherence.',
  },
  {
    term: 'decoherence',
    definition:
      'The leaking of quantum phase information into the environment, which destroys interference. It explains why everyday objects do not show superposition.',
  },
  {
    term: 'capsid',
    definition:
      'The protein shell that surrounds a virus\'s genetic material. It is built from many copies of a few proteins, which is why viruses need so few genes.',
  },
  {
    term: 'retrovirus',
    definition:
      'A virus that copies its RNA into DNA and inserts that DNA into the host cell\'s genome. HIV is the standard example, and the insertion is why it is hard to clear.',
  },
  {
    term: 'oral-formulaic',
    definition:
      'A way of composing long poems in performance from repeated phrases and scenes, rather than memorising a fixed text. Parry and Lord described it in living traditions.',
  },
  {
    term: 'dactylic hexameter',
    definition:
      'The metre of Greek and Latin epic: six feet per line, each a long syllable followed by two short ones or their equivalent. It suits Greek and is hard to copy in English.',
  },
  {
    term: 'in medias res',
    definition:
      'Latin for into the middle of things. An epic that starts in the middle of the action and explains the earlier history later.',
  },
  {
    term: 'epithet',
    definition:
      'A fixed descriptive phrase attached to a person or thing, such as swift-footed Achilles. In oral poetry it fills the metre and marks identity.',
  },
  {
    term: 'coercion',
    definition:
      'Getting someone to act by threat or force rather than by argument or exchange. Anarchists object less to coercion itself than to concentrating it where it cannot be checked.',
  },
  {
    term: 'mutual aid',
    definition:
      'Cooperation for shared benefit, offered as an alternative to competition and to charity. Kropotkin argued that it is common in nature and in human societies.',
  },
  {
    term: 'due process',
    definition:
      'The set of procedures a state must follow before it may take life, liberty or property: notice, a hearing, an impartial decision-maker, and a route of appeal.',
  },
  {
    term: 'habeas corpus',
    definition:
      'Latin for you shall have the body. A court order requiring a jailer to produce a prisoner and show lawful cause for the detention, so that the detention can be tested rather than assumed.',
  },
  {
    term: 'symbolism',
    definition:
      'An image or action that carries meaning beyond itself without a fixed key. Symbolism is looser than allegory, whose correspondences are meant to be systematic.',
  },
  {
    term: 'veil of ignorance',
    definition:
      'A device for choosing fair rules: decide before you know which position in society you will occupy, so you cannot rig the rules in your own favour.',
  },
  {
    term: 'allele',
    definition:
      'One of the alternative versions of a gene at the same position on a chromosome. An organism inherits one from each parent, and the pair can be the same or different.',
  },
  {
    term: 'stream of consciousness',
    definition:
      'A way of writing thought as it passes, with its jumps and unfinished sentences, rather than as a tidy report of what a character decided.',
  },
  {
    term: 'homeomorphic',
    definition:
      'Describes two shapes that can be deformed into each other by stretching and bending, without cutting or gluing. A cup and a doughnut are homeomorphic.',
  },
  {
    term: 'euler characteristic',
    definition:
      'The number of vertices minus edges plus faces of a map on a surface. It stays the same under deformation and distinguishes a sphere from a torus.',
  },
  {
    term: 'non-proliferation',
    definition:
      'The policy of stopping the spread of nuclear weapons to more states, embodied in the 1968 treaty and in inspections rather than in goodwill.',
  },
  {
    term: 'IAEA',
    definition:
      'The International Atomic Energy Agency, which inspects nuclear programmes and reports safeguards violations to the United Nations Security Council.',
  },
  {
    term: 'chromosome',
    definition:
      'A long molecule of DNA packaged with proteins. Humans have 23 pairs, and each parent contributes one chromosome of each pair to a child.',
  },
  {
    term: 'original position',
    definition:
      "Rawls's name for the imagined standpoint in which people choose the rules of their society without knowing what place they will occupy in it.",
  },
  {
    term: 'continuum',
    definition:
      'A continuous whole with no gaps, such as a line or a stretch of time. Whether the physical world is a continuum is an open question.',
  },
  {
    term: 'sequence',
    definition:
      'An ordered list of numbers, usually indexed by the counting numbers. A sequence can have a limit even when it never reaches it.',
  },
  {
    term: 'convergent series',
    definition:
      'A sum of infinitely many terms whose partial sums approach a finite limit. The series 1 + 1/2 + 1/4 + ... converges to 2; the harmonic series does not converge.',
  },
  {
    term: 'derivative',
    definition:
      'The instantaneous rate of change of a function, defined as the limit of average rates over shorter intervals. Speed is the derivative of position.',
  },
  {
    term: 'bijection',
    definition:
      'A pairing that matches every member of one set with exactly one member of another, with none left over. It is how sizes of infinite sets are compared.',
  },
  {
    term: 'diagonal argument',
    definition:
      'Cantor\'s proof that the real numbers cannot be listed: build a number that differs from every listed number in at least one digit, so the list is always incomplete.',
  },
  {
    term: 'electron',
    definition:
      'The lightest charged particle, found in every atom. Its wave behaviour is what makes electron microscopes able to resolve atoms.',
  },
  {
    term: 'photon',
    definition:
      'A single quantum of light. A photon has no mass and travels at the speed of light, and its energy is set by its frequency.',
  },
  {
    term: 'probability amplitude',
    definition:
      'A complex number attached to each possible path or outcome. Amplitudes add before they are squared into probabilities, which is why they can cancel.',
  },
  {
    term: 'which-path information',
    definition:
      'Any record, in a detector or in the environment, that reveals which of two routes a particle took. If the record exists, interference disappears.',
  },
  {
    term: 'ribosome',
    definition:
      'The machine that builds proteins from an RNA message. A virus has none of its own, which is why it must borrow the host cell\'s.',
  },
  {
    term: 'genome',
    definition:
      'The complete set of genetic material in an organism or virus. A human genome has about three billion base pairs; a small virus has a few thousand.',
  },
  {
    term: 'antibody',
    definition:
      'A protein made by the immune system that binds to a specific target and blocks or marks it. Vaccines work by producing antibodies without the disease.',
  },
  {
    term: 'zoonosis',
    definition:
      'An infection that passes from an animal to a person. Most new human infectious diseases are zoonoses, and the jump usually needs a receptor that fits both hosts.',
  },
  {
    term: 'bacteriophage',
    definition:
      'A virus that infects bacteria. Phages are the most numerous biological entities on Earth and were used as antibacterial therapy before antibiotics.',
  },
  {
    term: 'vaccine',
    definition:
      'A preparation that teaches the immune system to recognise a pathogen without causing the disease. It works by presenting an antigen, a piece of the pathogen or a weakened version of it.',
  },
  {
    term: 'cuneiform',
    definition:
      'The wedge-shaped writing used in Mesopotamia, pressed into clay with a reed. Most surviving texts are administrative, and the epics are a small fraction of them.',
  },
  {
    term: 'catalogue',
    definition:
      'A long list inside a poem, often of ships, heroes or gifts. It is easy to remember, easy to perform, and it flatters every group named in it.',
  },
  {
    term: 'formula',
    definition:
      'A fixed phrase that fits the metre and can be reused, such as "swift-footed Achilles". Formulas let an oral poet compose at speed without memorising a fixed text.',
  },
  {
    term: 'negative right',
    definition:
      'A claim that others must not interfere, such as freedom of speech. It usually costs the state nothing until someone wants to interfere.',
  },
  {
    term: 'positive right',
    definition:
      'A claim to a provision, such as education or a lawyer. It needs money and administration, which is why it is harder to enforce.',
  },
  {
    term: 'judicial review',
    definition:
      'A court\'s power to check whether a government action is lawful. It can cancel the action but usually cannot order the government to do something instead.',
  },
  {
    term: 'presumption of innocence',
    definition:
      'The rule that the prosecution must prove guilt, and that a person stays innocent until it does. It puts the cost of doubt on the state.',
  },
  {
    term: 'derogation',
    definition:
      'The formal suspension of some rights in an emergency, allowed only under conditions and usually supervised by a court or a treaty body.',
  },
  {
    term: 'common law',
    definition:
      'Law built from judges\' decisions rather than from a code. It grows by precedent, which is why old cases still decide new disputes.',
  },
  {
    term: 'difference principle',
    definition:
      'Rawls\'s rule that inequalities are just only if they benefit the least advantaged group. It permits inequality and forbids it at the same time, depending on the comparison.',
  },
  {
    term: 'capabilities',
    definition:
      'What a person is actually able to do and be, such as being healthy or taking part in public life. Sen and Nussbaum use it instead of income as the measure of advantage.',
  },
  {
    term: 'distributive justice',
    definition:
      'The part of justice concerned with how goods, opportunities and burdens are shared among people.',
  },
  {
    term: 'libertarianism',
    definition:
      'The view that liberty and private property come first, and that redistribution beyond protecting them is unjust. Nozick is its clearest modern defender.',
  },
  {
    term: 'desert',
    definition:
      'What a person deserves, usually because of effort or contribution. It is the hardest of the three measures of justice to define without circularity.',
  },
  {
    term: 'equality of opportunity',
    definition:
      'The rule that positions should be open to everyone on the same terms. It is compatible with very unequal outcomes, which is why it is often paired with other principles.',
  },
  {
    term: 'invariant',
    definition:
      'A number or structure attached to a shape that does not change under the allowed deformations. It is how topology tells shapes apart.',
  },
  {
    term: 'topological space',
    definition:
      'A set with a collection of open subsets, closed under finite intersections and arbitrary unions. Every topological idea is built from this.',
  },
  {
    term: 'genus',
    definition:
      'The number of holes in a closed surface. A sphere has genus 0, a torus has genus 1, and a surface of genus g has Euler characteristic 2 − 2g.',
  },
  {
    term: 'simply connected',
    definition:
      'Describes a space where every loop can be shrunk to a point without leaving the space. A sphere is simply connected; a torus is not.',
  },
  {
    term: 'fundamental group',
    definition:
      'The group formed by loops in a space, counted up to continuous deformation. It records how many independent ways there are to go round and come back.',
  },
  {
    term: 'knot theory',
    definition:
      'The study of closed curves in three dimensions up to deformation, and of numbers that tell one knot from another. It is used on DNA and in quantum physics.',
  },
  {
    term: 'Planck constant',
    definition:
      'The constant that sets the size of quantum effects, about 6.63 × 10⁻³⁴ joule-seconds. The reduced form, ħ, is that number divided by 2π.',
  },
  {
    term: 'standard deviation',
    definition:
      'A measure of how spread out a set of measurements is. The uncertainty in the relation is a standard deviation, not a margin of error.',
  },
  {
    term: 'zero-point energy',
    definition:
      'The lowest energy a quantum system can have, which is not zero. A harmonic oscillator has ħω/2 even in its ground state.',
  },
  {
    term: 'de Broglie relation',
    definition:
      'The rule that a particle\'s wavelength is Planck\'s constant divided by its momentum. It is why electrons diffract like waves.',
  },
  {
    term: 'commutator',
    definition:
      'A measure of how two operations fail to commute. If the commutator of two observables is not zero, they cannot both have definite values.',
  },
  {
    term: 'squeezed light',
    definition:
      'Light engineered so that the uncertainty in one quantity is reduced at the expense of another. Gravitational-wave detectors use it to lower noise.',
  },
  {
    term: 'Fermi pressure',
    definition:
      'The pressure that keeps certain particles apart because no two can occupy the same quantum state. It holds up white dwarfs and neutron stars.',
  },
  {
    term: 'satire',
    definition:
      'Writing that holds up human folly or vice to ridicule. Satire needs the thing it mocks to be recognisable, or the joke fails.',
  },
  {
    term: 'fable',
    definition:
      'A short story, usually with animals, that ends with a stated moral. The moral is the point, not a hidden second level.',
  },
  {
    term: 'parable',
    definition:
      'A short story that illustrates a moral or spiritual point by analogy. The Good Samaritan is a parable: it is meant to be taken straight.',
  },
  {
    term: 'realism',
    definition:
      'The literary movement that tried to show life as it is, without allegory or idealisation. It is the main reason allegory declined in the nineteenth century.',
  },
  {
    term: 'propaganda',
    definition:
      'Material designed to promote a cause or point of view, often by simplifying or distorting. Propaganda needs its second level and is damaged by a strong surface story.',
  },
  {
    term: 'censorship',
    definition:
      'The suppression or control of writing, speech or other expression by an authority. Allegory has been used both to evade it and to be read into by it.',
  },
  {
    term: 'allegoresis',
    definition:
      'The practice of reading a text as an allegory. It is useful on some texts and violent on others.',
  },
  {
    term: 'Forms',
    definition:
      'In Plato, the perfect and unchanging realities of which the things we see are copies. The cave allegory is a picture of turning from shadows to them.',
  },
  {
    term: 'dominant',
    definition:
      'An allele whose effect is visible when only one copy is present. Dominance says nothing about how common or useful the allele is.',
  },
  {
    term: 'recessive',
    definition:
      'An allele whose effect is visible only when both copies are the same. A recessive allele can be common.',
  },
  {
    term: 'gamete',
    definition:
      'A reproductive cell, sperm or egg, carrying one copy of each chromosome. Gametes are haploid.',
  },
  {
    term: 'heterozygote',
    definition:
      'An organism carrying two different alleles of a gene. A heterozygote shows the dominant trait if one allele is dominant.',
  },
  {
    term: 'genotype',
    definition:
      'The set of alleles an organism carries. The genotype is not the same as the visible trait.',
  },
  {
    term: 'phenotype',
    definition:
      'The visible or measurable trait of an organism. The phenotype comes from the genotype interacting with the environment.',
  },
  {
    term: 'epigenetics',
    definition:
      'The study of chemical marks on DNA that change gene expression without changing the sequence. Whether such marks pass to the next generation in mammals is still being worked out.',
  },
  {
    term: 'heritability',
    definition:
      'The fraction of variation in a trait in a population that is due to genetic variation. It is a ratio of variances, not a property of a gene.',
  },
  {
    term: 'recombination',
    definition:
      'The exchange of DNA between paired chromosomes during gamete formation. It is the reason linked genes are not always inherited together.',
  },
  {
    term: 'pedigree',
    definition:
      'A chart of family relationships used to track how a trait is inherited. A pedigree showing only males affected hints at a sex-linked gene.',
  },
  {
    term: 'genetic counselling',
    definition:
      'Advice given to families about genetic risk, testing and inheritance. It turns ratios into decisions.',
  },
  {
    term: 'sex-linked',
    definition:
      'A gene located on a sex chromosome, usually the X. Sex-linked recessive traits show up far more often in males.',
  },
  {
    term: 'X chromosome',
    definition:
      'One of the two sex chromosomes. Humans have XX or XY; the X carries many genes that the Y does not.',
  },
  {
    term: 'gene',
    definition:
      'A length of DNA that carries the instructions for making a product, usually a protein, or for a trait. Genes are the units of heredity.',
  },
  {
    term: 'DNA',
    definition:
      'Deoxyribonucleic acid, the molecule that stores genetic information. It is a double helix built from four bases: adenine, thymine, guanine and cytosine.',
  },
  {
    term: 'mutation',
    definition:
      'A heritable change in the sequence of DNA. Mutations are the raw material of evolution and the cause of many genetic disorders.',
  },
  {
    term: 'codon',
    definition:
      'A group of three bases in DNA or RNA that specifies one amino acid. The genetic code is read three letters at a time.',
  },
  {
    term: 'genetic drift',
    definition:
      'Random change in the frequency of alleles from one generation to the next, caused by chance rather than selection. It matters most in small populations.',
  },
  {
    term: 'variant',
    definition:
      'A difference between the DNA sequence of two individuals. Most variants are harmless; some cause disease.',
  },
  {
    term: 'carrier',
    definition:
      'A person who has one copy of a recessive disease allele and one normal copy. Carriers are usually healthy but can pass the allele to children.',
  },
  {
    term: 'founder effect',
    definition:
      'When a small group founds a population, its limited genetic diversity is amplified in descendants. Ashkenazi Jewish populations carry several founder mutations.',
  },
  {
    term: 'penetrance',
    definition:
      'The probability that a person with a disease-causing genotype will actually develop the disease. Not all disease alleles are fully penetrant.',
  },
  {
    term: 'expressivity',
    definition:
      'How severe a genetic disorder is when it appears. The same mutation can produce very different severity in different people.',
  },
  {
    term: 'x-linked',
    definition:
      'Inherited on the X chromosome. Because males have one X and one Y, a single defective copy on the X usually causes disease in males.',
  },
  {
    term: 'neutral mutation',
    definition:
      'A mutation that does not affect survival or reproduction. Most molecular evolution is driven by neutral mutations and drift, not selection.',
  },
  {
    term: 'sanger sequencing',
    definition:
      'A method that reads DNA one base at a time using chain-terminating nucleotides and fluorescent labels. It produced the first genome sequences.',
  },
  {
    term: 'next-generation sequencing',
    definition:
      'High-throughput sequencing that reads millions of short DNA fragments in parallel. It dropped the cost of a human genome from billions of dollars to hundreds.',
  },
  {
    term: 'transcriptomics',
    definition:
      'The study of all the RNA molecules a cell produces at a given time, showing which genes are switched on.',
  },
  {
    term: 'crispr',
    definition:
      'Clustered regularly interspaced short palindromic repeats, a bacterial immune system adapted into a tool for editing DNA at chosen locations. It works like molecular scissors with a programmable address.',
  },
  {
    term: 'proteomics',
    definition:
      'The study of all the proteins a cell or organism produces, including their modifications. It sits one step below the genome in the flow of information.',
  },
  {
    term: 'cell',
    definition:
      'The basic unit of life. Every living organism is made of one or more cells, and all the processes of life happen inside them.',
  },
  {
    term: 'cell wall',
    definition:
      'A rigid layer outside the cell membrane that gives cells shape and protection. Bacteria and plant cells have one; animal cells do not.',
  },
  {
    term: 'endospore',
    definition:
      'A dormant, highly resistant structure formed by some bacteria. It can survive boiling, radiation and long periods without nutrients.',
  },
  {
    term: 'protist',
    definition:
      'A single-celled eukaryote that is not a plant, animal or fungus. The group is not a natural clade but a useful bucket for organisms like amoebas and paramecia.',
  },
  {
    term: 'endosymbiont',
    definition:
      'An organism living inside another cell. Mitochondria and chloroplasts are thought to have evolved from ancient endosymbionts — bacteria that were engulfed but not digested.',
  },
  {
    term: 'symbiosis',
    definition:
      'A close, long-term relationship between two different species. It can be mutualistic (both benefit), commensal (one benefits, the other is unaffected) or parasitic (one benefits at the other\'s expense).',
  },
  {
    term: 'mycelium',
    definition:
      'The branching network of hyphae that forms the body of a fungus. A single mycelium can cover square kilometres and weigh tonnes.',
  },
  {
    term: 'vector',
    definition:
      'An organism that transmits a pathogen from one host to another without being infected itself. Mosquitoes are the vector for malaria; ticks carry Lyme disease.',
  },
  {
    term: 'xylem',
    definition:
      'The plant tissue that carries water and dissolved minerals from roots to leaves. Water is pulled upward by transpiration, not pushed from below.',
  },
  {
    term: 'phloem',
    definition:
      'The plant tissue that carries sugars and other organic molecules from leaves to roots, stems and fruits. Flow can go in either direction.',
  },
  {
    term: 'transpiration',
    definition:
      'The evaporation of water from plant leaves through pores called stomata. It pulls water up through the xylem and drives the plant\'s water transport.',
  },
  {
    term: 'stomata',
    definition:
      'Microscopic pores on the underside of leaves, flanked by guard cells that open and close them. They let carbon dioxide in for photosynthesis while controlling water loss.',
  },
  {
    term: 'auxin',
    definition:
      'A plant hormone that controls cell elongation and growth direction. It makes stems bend toward light and roots grow downward.',
  },
  {
    term: 'ethylene',
    definition:
      'A plant hormone that promotes fruit ripening and leaf fall. It is a gas, so it can signal neighbouring plants as well as the plant that produces it.',
  },
  {
    term: 'meristem',
    definition:
      'A region of actively dividing plant cells that produces new growth. Apical meristems lengthen roots and shoots; the cambium thickens stems.',
  },
  {
    term: 'seed',
    definition:
      'A fertilised plant ovule packaged with a food supply and a protective coat. It can survive drying and dormancy until conditions favour germination.',
  },
  {
    term: 'pollen',
    definition:
      'The male gametophyte of seed plants, packaged for dispersal by wind or animals. It carries sperm to the ovule without needing water.',
  },
  {
    term: 'flower',
    definition:
      'The reproductive structure of angiosperms, with sepals, petals, stamens and carpels arranged to attract pollinators and produce seeds.',
  },
  {
    term: 'embryo',
    definition:
      'The early stage of a developing organism, from fertilisation until birth or hatching. In plants it is the part of the seed that becomes the seedling.',
  },
  {
    term: 'fertilisation',
    definition:
      'The fusion of male and female gametes to form a zygote. In animals it happens inside or outside the body; in plants it happens inside the ovule.',
  },
  {
    term: 'species',
    definition:
      'A group of organisms that can interbreed and produce fertile offspring. The definition is contested for asexual organisms and ring species.',
  },
  {
    term: 'fossil',
    definition:
      'The preserved remains or traces of an ancient organism, usually mineralised or compressed in rock. Fossils are the primary evidence for evolution.',
  },
  {
    term: 'evolution',
    definition:
      'Change in the heritable characteristics of populations over generations, driven by mutation, selection, drift and other mechanisms.',
  },
  {
    term: 'tissue',
    definition:
      'A group of similar cells working together for a shared function — muscle tissue contracts, nervous tissue conducts signals, epithelial tissue lines surfaces.',
  },
  {
    term: 'organ',
    definition:
      'A structure made of several tissues cooperating to perform a specific function — the heart pumps, the liver detoxifies, the lung exchanges gases.',
  },
  {
    term: 'organism',
    definition:
      'An individual living thing — a bacterium, a mushroom, a blue whale. Organisms are the units that grow, reproduce and die.',
  },
  {
    term: 'organ system',
    definition:
      'A set of organs that work together — the digestive system breaks down food, the circulatory system transports it, the respiratory system supplies oxygen.',
  },
  {
    term: 'homeostasis',
    definition:
      'The maintenance of a stable internal environment despite external change — constant temperature, blood sugar, pH and water balance, achieved by feedback loops.',
  },
  {
    term: 'hormone',
    definition:
      'A chemical messenger released into the blood by an endocrine gland that acts on distant target organs — adrenaline raises heart rate, insulin lowers blood sugar.',
  },
  {
    term: 'muscle',
    definition:
      'A tissue of contractile cells that produces force and movement. Skeletal muscle moves bones, cardiac muscle pumps the heart, smooth muscle lines organs.',
  },
  {
    term: 'skeleton',
    definition:
      'The structural framework of an animal — bone in vertebrates, exoskeleton in arthropods, hydrostatic skeleton in worms. It supports the body and anchors muscles.',
  },
  {
    term: 'ecosystem',
    definition:
      'A community of interacting organisms plus their physical environment — a pond, a forest, a coral reef. Energy flows through it and nutrients cycle.',
  },
  {
    term: 'habitat',
    definition:
      'The place where an organism lives — its physical environment plus the resources it uses. Habitat loss is the leading driver of extinction.',
  },
  {
    term: 'prey',
    definition:
      'An organism hunted by a [[predator]] for food. Prey evolve defences — speed, camouflage, toxins, armour — in response to predation pressure.',
  },
  {
    term: 'instinct',
    definition:
      'An innate, stereotyped behaviour that does not need to be learned — a spider spinning its web, a bird migrating. The behaviour is built into the genome.',
  },
  {
    term: 'endotherm',
    definition:
      'A "warm-blooded" animal that generates its own body heat — mammals and birds. Endothermy allows activity in cold environments but costs far more energy than ectothermy.',
  },
  {
    term: 'ectotherm',
    definition:
      'A "cold-blooded" animal that relies on external heat sources — reptiles, amphibians, fish. Ectothermy is energy-cheap but limits activity in cold conditions.',
  },
  {
    term: 'natural selection',
    definition:
      'The differential survival and reproduction of individuals with heritable traits better suited to their environment. It is the main mechanism of [[evolution]].',
  },
  {
    term: 'adaptation',
    definition:
      'A trait that evolved because it improves survival or reproduction in a particular environment — camouflage, thick fur, a streamlined body.',
  },
  {
    term: 'speciation',
    definition:
      'The formation of new [[species]] — the splitting of one lineage into two when populations become genetically isolated and diverge.',
  },
  {
    term: 'learning',
    definition:
      'A change in behaviour produced by experience rather than genes — habituation, conditioning, trial and error, imitation. Learned behaviour complements instinct.',
  },
  {
    term: 'imprinting',
    definition:
      'A form of [[learning]] during a brief critical period early in life — a duckling following the first moving object it sees. Konrad Lorenz first described it.',
  },
  {
    term: 'pheromone',
    definition:
      'A chemical signal released by an animal that influences the behaviour or physiology of others of the same species — trails, alarm signals, mating cues.',
  },
  {
    term: 'camouflage',
    definition:
      'Colouration or patterning that makes an animal hard to see against its background — an [[adaptation]] against [[predators|predator]] or for ambush hunting.',
  },
  {
    term: 'nervous system',
    definition:
      'The network of [[neurons|neuron]] that carries signals through an animal\'s body — a central brain plus peripheral nerves. It controls movement, sensation and coordination.',
  },
  {
    term: 'individual',
    definition:
      'A single organism — one ant, one oak tree, one human. Individuals are the units that reproduce and die; populations are collections of individuals.',
  },
  {
    term: 'insulin',
    definition:
      'A [[hormone]] released by the pancreas that lowers blood sugar by helping cells absorb glucose. Its absence or resistance causes diabetes.',
  },
  {
    term: 'endocrine system',
    definition:
      'The network of glands that release [[hormone|hormones]] into the blood to coordinate metabolism, growth, reproduction and stress responses throughout the body.',
  },
  {
    term: 'biodiversity',
    definition:
      'The variety of life at three levels: genetic diversity within species, species diversity within communities, and ecosystem diversity across landscapes. It underpins ecosystem services and resilience.',
  },
  {
    term: 'biosphere',
    definition:
      'The thin shell of Earth where life exists — from the deepest ocean trenches to the highest atmosphere. It is the largest [[ecosystem]], encompassing all others.',
  },
  {
    term: 'immune system',
    definition:
      'The network of cells, tissues and organs that defends the body against pathogens — innate barriers plus adaptive antibodies and T cells, with memory of past infections.',
  },
  {
    term: 'free indirect discourse',
    definition:
      'A narrative mode in which a character\'s thoughts are reported in the character\'s own idiom, without quotation marks, so narrator and character blur.',
  },
  {
    term: 'unreliable narrator',
    definition:
      'A narrator whose account the reader is meant to question. The device lets a story undermine itself.',
  },
  {
    term: 'imagism',
    definition:
      'A modernist poetry movement that wanted precision, brevity and a clear image. Ezra Pound and Hilda Doolittle were central to it.',
  },
  {
    term: 'surrealism',
    definition:
      'A movement that sought to release the unconscious mind, using dream logic and unexpected juxtapositions. It began in France in the 1920s.',
  },
  {
    term: 'Vorticism',
    definition:
      'A short-lived British movement around 1914 that wanted energy, machines and the modern city. Wyndham Lewis and Ezra Pound were its leaders.',
  },
  {
    term: 'omniscient narrator',
    definition:
      'A narrator who knows everything about the characters and the story, including their thoughts and the future. It was the default voice of the nineteenth-century novel.',
  },
  {
    term: 'collage',
    definition:
      'A work made by assembling fragments of other works or materials. In literature it means a text built from quotations and echoes.',
  },
  {
    term: 'epiphany',
    definition:
      'A sudden moment of revelation or clarity. Joyce used the word for the instant when the ordinary becomes luminous.',
  },
  {
    term: 'fragment',
    definition:
      'A piece broken off from a whole. Modernist works often leave fragments visible instead of smoothing them into a continuous surface.',
  },
  {
    term: 'princely state',
    definition:
      'A state in British India ruled by an Indian prince under British paramountcy. At independence in 1947, each had to choose to join India or Pakistan.',
  },
  {
    term: 'accession',
    definition:
      'The act by which a princely state joined India or Pakistan. It was made through an Instrument of Accession.',
  },
  {
    term: 'Line of Control',
    definition:
      'The military control line in Kashmir that serves as the de facto border between Indian- and Pakistani-administered areas. It is not an internationally recognised border.',
  },
  {
    term: 'insurgency',
    definition:
      'An armed rebellion against an established authority. The word is neutral as to cause or legitimacy.',
  },
  {
    term: 'autonomy',
    definition:
      'The right of a region to govern itself in some matters while remaining part of a larger state.',
  },
  {
    term: 'self-determination',
    definition:
      'The principle that a people may choose its own political status. It is a right in international law and its application is disputed.',
  },
  {
    term: 'plebiscite',
    definition:
      'A direct vote by the people on a political question. In the Kashmir dispute, both sides agreed to a plebiscite in 1948, and it has never been held.',
  },
  {
    term: 'partition',
    definition:
      'The division of British India into India and Pakistan in 1947, which created two dominions and displaced millions of people.',
  },
  {
    term: 'ceasefire',
    definition:
      'An agreement to stop fighting. A ceasefire line is not a peace treaty; it freezes positions without settling claims.',
  },
  {
    term: 'Instrument of Accession',
    definition:
      'The legal document by which a princely state joined India or Pakistan in 1947. The Kashmir document is contested in its terms.',
  },
  {
    term: 'Article 370',
    definition:
      'A provision of the Indian Constitution that gave Jammu and Kashmir special autonomy from 1949 to 2019. It was revoked in August 2019.',
  },
  {
    term: 'Simla Agreement',
    definition:
      'The 1972 agreement between India and Pakistan after the 1971 war, which converted the ceasefire line into the Line of Control and committed both to resolve disputes bilaterally.',
  },
  {
    term: 'UN Security Council',
    definition:
      'The organ of the United Nations that can authorise force and make binding decisions. It passed resolutions on Kashmir in 1948 and 1949.',
  },
  {
    term: 'refugee',
    definition:
      'A person forced to leave their home country because of persecution, war or disaster. The term has a legal definition in the 1951 Refugee Convention.',
  },
  {
    term: 'communal violence',
    definition:
      'Violence between groups defined by religion, ethnicity or community. The term is descriptive and does not assign cause.',
  },
  {
    term: 'population exchange',
    definition:
      'The organised or forced movement of people across a border so that each state has a more homogeneous population. The 1947 partition produced one of the largest in history.',
  },
  {
    term: 'mass migration',
    definition:
      'The movement of a large number of people from one region or country to another, usually driven by war, famine or political change.',
  },
  {
    term: 'Radcliffe Line',
    definition:
      'The boundary drawn in 1947 by Sir Cyril Radcliffe between India and Pakistan in Punjab and Bengal. It was published after independence.',
  },
  {
    term: 'two-nation theory',
    definition:
      'The idea that Hindus and Muslims of the Indian subcontinent constitute two distinct nations, which underpinned the demand for Pakistan.',
  },
  {
    term: 'Direct Action Day',
    definition:
      'The call for protests on 16 August 1946 by the Muslim League, which led to deadly communal riots in Calcutta and elsewhere.',
  },
  {
    term: 'Dogra dynasty',
    definition:
      'The Hindu Rajput dynasty that ruled Jammu and Kashmir from 1846 to 1947, founded by Gulab Singh after the Treaty of Amritsar.',
  },
  {
    term: 'Treaty of Amritsar',
    definition:
      'The 1846 treaty by which the British sold Kashmir to Gulab Singh for 7.5 million rupees, creating the princely state.',
  },
  {
    term: 'Sheikh Abdullah',
    definition:
      'A Kashmiri political leader who founded the National Conference and served as Prime Minister and later Chief Minister of Jammu and Kashmir. He was dismissed and arrested in 1953.',
  },
  {
    term: 'National Conference',
    definition:
      'The main political party in Jammu and Kashmir, founded in 1932 as the Muslim Conference and renamed in 1939. It advocated autonomy within India.',
  },
  {
    term: 'Quit Kashmir',
    definition:
      'A 1946 movement in Kashmir demanding an end to Dogra rule and the transfer of power to the people.',
  },
  {
    term: 'Bakshi Ghulam Mohammad',
    definition:
      'The politician who became Prime Minister of Jammu and Kashmir after Sheikh Abdullah\'s dismissal in 1953.',
  },
  {
    term: 'Armed Forces Special Powers Act',
    definition:
      'A law that gives security forces special powers in disturbed areas, including the power to use force and immunity from prosecution without central consent. It has applied to Jammu and Kashmir since 1990.',
  },
  {
    term: 'delimitation',
    definition:
      'The process of redrawing electoral boundaries. In Jammu and Kashmir it was carried out after 2019 and changed the number of assembly seats.',
  },
  {
    term: 'Burhan Wani',
    definition:
      'A young militant whose killing in July 2016 triggered months of protests and a security crackdown in the Kashmir Valley.',
  },
  {
    term: 'stone pelting',
    definition:
      'The throwing of stones at security forces, which became a form of protest in Kashmir from 2008 onwards.',
  },
  {
    term: 'Naya Kashmir',
    definition:
      'A 1944 manifesto of the National Conference that proposed land reform, workers\' rights and a democratic constitution for Kashmir.',
  },
  {
    term: 'Article 35A',
    definition:
      'A provision of the Indian Constitution, added in 1954, that allowed the Jammu and Kashmir legislature to define permanent residents and their rights. It was struck down in 2019 along with Article 370.',
  },
  {
    term: 'Nehruvian',
    definition:
      'Relating to Jawaharlal Nehru, India\'s first Prime Minister, and his policies of non-alignment, state-led development and secularism.',
  },
  {
    term: 'Emergency',
    definition:
      'The period from June 1975 to March 1977 when Prime Minister Indira Gandhi suspended civil liberties and ruled by decree under Article 352 of the Indian Constitution.',
  },
  {
    term: 'liberalisation',
    definition:
      'The process of reducing state control over the economy, opening markets to private and foreign investment. In India it began in 1991.',
  },
  {
    term: 'coalition government',
    definition:
      'A government formed by two or more parties that together hold a majority in parliament. India has been governed by coalitions since 1989.',
  },
  {
    term: 'federalism',
    definition:
      'The division of power between a central government and regional governments. India is a federal union with a strong centre.',
  },
  {
    term: 'caste',
    definition:
      'A system of social stratification in India based on birth, traditionally associated with occupation. It shapes politics, economics and social life.',
  },
  {
    term: 'non-alignment',
    definition:
      'A foreign policy of not joining any major power bloc. India co-founded the Non-Aligned Movement in 1961.',
  },
  {
    term: 'Bharatiya Janata Party',
    definition:
      'The Hindu nationalist political party that came to power nationally in 2014 under Narendra Modi. It is the dominant party in India today.',
  },
  {
    term: 'Congress system',
    definition:
      'The term used by political scientist Rajni Kothari to describe India\'s post-independence political order, in which the Congress party dominated but accommodated diverse interests.',
  },
  {
    term: 'Green Revolution',
    definition:
      'The introduction of high-yield crop varieties and modern farming methods in India in the 1960s, which ended famine but created regional inequality.',
  },
  {
    term: 'Mandal Commission',
    definition:
      'A commission that recommended reservations in government jobs and education for Other Backward Classes. Its report was implemented in 1990 and triggered major protests.',
  },
  {
    term: 'demographic dividend',
    definition:
      'The economic growth that can result when a country has a large working-age population relative to dependants. India is currently in this phase.',
  },
  {
    term: 'stagflation',
    definition:
      'A situation where inflation and unemployment are both high at the same time. It contradicts the usual trade-off between the two.',
  },
  {
    term: 'monetarism',
    definition:
      'The school of economic thought that holds that the money supply is the main driver of inflation and that central banks should follow strict rules.',
  },
  {
    term: 'quantitative easing',
    definition:
      'A policy where a central bank buys large amounts of financial assets to lower long-term interest rates and stimulate the economy.',
  },
  {
    term: 'fiscal policy',
    definition:
      'The use of government spending and taxation to influence the economy. It is set by governments, not central banks.',
  },
  {
    term: 'monetary policy',
    definition:
      'The control of the money supply and interest rates by a central bank to manage inflation and growth.',
  },
  {
    term: 'central bank',
    definition:
      'The institution that manages a country\'s currency, money supply and interest rates. Examples include the Federal Reserve and the European Central Bank.',
  },
  {
    term: 'consumer price index',
    definition:
      'A measure of the average change in prices paid by consumers for a basket of goods and services. It is the most common measure of inflation.',
  },
  {
    term: 'producer price index',
    definition:
      'A measure of the average change in prices received by domestic producers for their output. It often leads consumer prices.',
  },
  {
    term: 'hyperinflation',
    definition:
      'Extremely high and accelerating inflation, usually above 50 percent per month. It destroys a currency and usually ends with a new one.',
  },
  {
    term: 'deflation',
    definition:
      'A sustained fall in the general price level. It is the opposite of inflation and can be as damaging.',
  },
  {
    term: 'disinflation',
    definition:
      'A slowing of the rate of inflation. Prices are still rising, but more slowly. It is not the same as deflation.',
  },
  {
    term: 'purchasing power',
    definition:
      'The amount of goods and services that a unit of money can buy. Inflation erodes purchasing power.',
  },
  {
    term: 'real wage',
    definition:
      'The wage adjusted for inflation, measuring what the wage can actually buy. If nominal wages rise 3 percent and inflation is 5 percent, the real wage fell 2 percent.',
  },
  {
    term: 'nominal wage',
    definition:
      'The wage measured in money terms, without adjusting for inflation. It is the number on the payslip.',
  },
  {
    term: 'Phillips curve',
    definition:
      'The observed inverse relationship between unemployment and inflation. It is a useful guide but not a law, and it breaks down in stagflation.',
  },
  {
    term: 'output gap',
    definition:
      'The difference between actual GDP and potential GDP. A positive gap means the economy is running hot and inflation pressure is building.',
  },
  {
    term: 'money supply',
    definition:
      'The total amount of money in circulation in an economy, including cash and bank deposits. Central banks influence it but do not control it precisely.',
  },
  {
    term: 'velocity of money',
    definition:
      'The rate at which money changes hands in an economy. If velocity falls, the same money supply produces less inflation.',
  },
  {
    term: 'wage-price spiral',
    definition:
      'A feedback loop where rising wages push up prices, which push up wages again. It can sustain inflation after the original shock has passed.',
  },
  {
    term: 'cost-push inflation',
    definition:
      'Inflation caused by rising production costs, such as wages or raw materials, that are passed on to consumers.',
  },
  {
    term: 'demand-pull inflation',
    definition:
      'Inflation caused by aggregate demand exceeding the economy\'s capacity to produce goods and services.',
  },
  {
    term: 'built-in inflation',
    definition:
      'Inflation that persists because of expectations and institutional factors, such as indexed wages and contracts, even after shocks have passed.',
  },
  {
    term: 'inflation targeting',
    definition:
      'A monetary policy framework where the central bank sets a specific inflation rate as its goal and adjusts interest rates to achieve it.',
  },
  {
    term: 'neutral rate',
    definition:
      'The interest rate that neither stimulates nor restrains the economy. It is unobservable and estimated with uncertainty.',
  },
  {
    term: 'forward guidance',
    definition:
      'Communication by a central bank about the likely future path of interest rates, used to shape market expectations.',
  },
  {
    term: 'quantitative tightening',
    definition:
      'The reverse of quantitative easing: a central bank reduces its balance sheet by letting bonds mature or selling them, tightening financial conditions.',
  },
  {
    term: 'elasticity',
    definition:
      'A measure of how much one economic variable responds to a change in another. Price elasticity of demand measures how much quantity demanded changes when price changes.',
  },
  {
    term: 'market equilibrium',
    definition:
      'The price at which the quantity of a good that buyers want to buy equals the quantity that sellers want to sell. At this price, there is no shortage or surplus.',
  },
  {
    term: 'consumer surplus',
    definition:
      'The difference between what consumers are willing to pay for a good and what they actually pay. It measures the benefit consumers receive from a market.',
  },
  {
    term: 'producer surplus',
    definition:
      'The difference between the price a producer receives and the minimum price they would accept. It measures the benefit producers receive from a market.',
  },
  {
    term: 'deadweight loss',
    definition:
      'The loss of economic efficiency that occurs when a market is not in equilibrium, usually due to taxes, price controls or monopoly.',
  },
  {
    term: 'externalities',
    definition:
      'Costs or benefits of a transaction that fall on third parties who are not involved in the transaction. Pollution is a negative externality.',
  },
  {
    term: 'public goods',
    definition:
      'Goods that are non-excludable and non-rivalrous, meaning one person\'s use does not reduce another\'s and no one can be prevented from using them. National defence is an example.',
  },
  {
    term: 'marginal cost',
    definition:
      'The cost of producing one additional unit of a good. It is the key concept in determining how much a firm should produce.',
  },
  {
    term: 'marginal utility',
    definition:
      'The additional satisfaction a consumer gets from consuming one more unit of a good. It typically decreases as consumption increases.',
  },
  {
    term: 'opportunity cost',
    definition:
      'The value of the next best alternative that is given up when a choice is made. It is the true cost of any decision.',
  },
  {
    term: 'price ceiling',
    definition:
      'A legal maximum price. If set below the market equilibrium, it creates a shortage.',
  },
  {
    term: 'price floor',
    definition:
      'A legal minimum price. If set above the market equilibrium, it creates a surplus.',
  },
  {
    term: 'shortage',
    definition:
      'A situation where the quantity demanded exceeds the quantity supplied at the current price. Prices tend to rise to clear the shortage.',
  },
  {
    term: 'surplus',
    definition:
      'A situation where the quantity supplied exceeds the quantity demanded at the current price. Prices tend to fall to clear the surplus.',
  },
  {
    term: 'monopoly',
    definition:
      'A market with a single seller. The monopolist can set price above marginal cost, creating deadweight loss.',
  },
  {
    term: 'oligopoly',
    definition:
      'A market with a small number of sellers. Firms may collude or compete, and the outcome is uncertain.',
  },
  {
    term: 'perfect competition',
    definition:
      'A market with many buyers and sellers, identical products, free entry and exit, and perfect information. No firm has market power.',
  },
  {
    term: 'price discrimination',
    definition:
      'Charging different prices to different customers for the same good, based on their willingness to pay.',
  },
  {
    term: 'law of demand',
    definition:
      'The principle that, all else being equal, as the price of a good rises, the quantity demanded falls.',
  },
  {
    term: 'law of supply',
    definition:
      'The principle that, all else being equal, as the price of a good rises, the quantity supplied rises.',
  },
  {
    term: 'fractional reserve banking',
    definition:
      'A banking system where banks keep only a fraction of deposits as reserves and lend out the rest. It is how most money is created.',
  },
  {
    term: 'money multiplier',
    definition:
      'The ratio of the money supply to the monetary base. It shows how much money banks can create from each unit of reserves.',
  },
  {
    term: 'fiat money',
    definition:
      'Money that has value because a government declares it legal tender, not because it is backed by a commodity like gold.',
  },
  {
    term: 'commodity money',
    definition:
      'Money that has intrinsic value, such as gold or silver. It was used before fiat money became standard.',
  },
  {
    term: 'lender of last resort',
    definition:
      'The role of a central bank in providing emergency liquidity to banks that are solvent but illiquid, to prevent bank runs.',
  },
  {
    term: 'bank run',
    definition:
      'A situation where many depositors withdraw their money simultaneously, fearing the bank will fail. It can cause even solvent banks to collapse.',
  },
  {
    term: 'deposit insurance',
    definition:
      'A guarantee that depositors will get their money back if a bank fails, up to a limit. It prevents bank runs by removing the incentive to withdraw.',
  },
  {
    term: 'maturity transformation',
    definition:
      'The process by which banks borrow short-term (deposits) and lend long-term (mortgages, bonds). It is profitable but creates liquidity risk.',
  },
  {
    term: 'reserve requirement',
    definition:
      'The minimum fraction of deposits that banks must hold as reserves. It limits how much banks can lend.',
  },
  {
    term: 'open market operations',
    definition:
      'The buying and selling of government securities by a central bank to control the money supply and interest rates.',
  },
  {
    term: 'repo rate',
    definition:
      'The rate at which a central bank lends to commercial banks against collateral. It is a key policy rate in many countries.',
  },
  {
    term: 'discount rate',
    definition:
      'The rate at which a central bank lends to commercial banks directly. It sets a ceiling on market interest rates.',
  },
  {
    term: 'M1',
    definition:
      'The narrowest measure of money supply, including cash and demand deposits. It is the most liquid form of money.',
  },
  {
    term: 'M2',
    definition:
      'A broader measure of money supply, including M1 plus savings deposits and small time deposits. It is the most commonly cited measure.',
  },
  {
    term: 'seigniorage',
    definition:
      'The profit a government makes from issuing money, the difference between the face value of money and the cost of producing it.',
  },
  {
    term: 'central bank independence',
    definition:
      'The degree to which a central bank can set monetary policy without political interference. It is thought to improve inflation control.',
  },
  {
    term: 'banking crisis',
    definition:
      'A situation where many banks fail or are at risk of failing, usually because of bad loans or a loss of confidence.',
  },
  {
    term: 'moral hazard',
    definition:
      'The risk that a party insulated from risk behaves differently than if it bore the full consequences. Bank bailouts can create moral hazard.',
  },
  {
    term: 'too big to fail',
    definition:
      'The idea that some banks are so large and interconnected that their failure would damage the whole economy, so governments will bail them out.',
  },
  {
    term: 'credit creation',
    definition:
      'The process by which banks create money by lending. When a bank makes a loan, it creates a new deposit, increasing the money supply.',
  },
  {
    term: 'narrow banking',
    definition:
      'A proposal to require banks to hold 100 percent reserves, eliminating their ability to create money through lending. It is debated but not implemented.',
  },
  {
    term: 'shadow banking',
    definition:
      'Financial institutions that perform banking functions, such as lending and maturity transformation, without being regulated as banks.',
  },
  {
    term: 'financial inclusion',
    definition:
      'The effort to make financial services available to people who are currently unbanked or underbanked.',
  },
  {
    term: 'payment system',
    definition:
      'The infrastructure that allows money to move between people, businesses and banks. It includes cash, cards, transfers and digital wallets.',
  },
  {
    term: 'comparative advantage',
    definition:
      'The ability to produce a good at a lower opportunity cost than another producer. It is the basis for mutually beneficial trade.',
  },
  {
    term: 'absolute advantage',
    definition:
      'The ability to produce more of a good with the same resources. It does not determine trade patterns; comparative advantage does.',
  },
  {
    term: 'terms of trade',
    definition:
      'The ratio at which a country can trade its exports for imports. It measures how much import a unit of export can buy.',
  },
  {
    term: 'trade deficit',
    definition:
      'A situation where a country imports more than it exports. It is not necessarily bad, as it can reflect investment inflows.',
  },
  {
    term: 'trade surplus',
    definition:
      'A situation where a country exports more than it imports. It is not necessarily good, as it can reflect weak domestic demand.',
  },
  {
    term: 'tariff',
    definition:
      'A tax on imported goods. It raises the price of imports and protects domestic producers but reduces consumer choice and creates deadweight loss.',
  },
  {
    term: 'quota',
    definition:
      'A limit on the quantity of a good that can be imported. It has similar effects to a tariff but generates no government revenue.',
  },
  {
    term: 'exchange rate',
    definition:
      'The price of one currency in terms of another. It determines how much foreign goods cost in domestic currency.',
  },
  {
    term: 'purchasing power parity',
    definition:
      'The theory that exchange rates should adjust so that identical goods cost the same in different countries. It holds in the long run but not the short run.',
  },
  {
    term: 'balance of payments',
    definition:
      'A record of all economic transactions between a country and the rest of the world. It always balances, by accounting identity.',
  },
  {
    term: 'current account',
    definition:
      'The part of the balance of payments that records trade in goods and services, income and transfers. A deficit means the country is spending more than it earns.',
  },
  {
    term: 'capital account',
    definition:
      'The part of the balance of payments that records investment flows and changes in reserves. A surplus offsets a current account deficit.',
  },
  {
    term: 'globalisation',
    definition:
      'The increasing integration of economies through trade, investment, migration and technology. It has raised incomes but also created winners and losers.',
  },
  {
    term: 'deglobalisation',
    definition:
      'The reversal of globalisation, driven by geopolitical tension, supply chain concerns and protectionist policies. It is a live debate.',
  },
  {
    term: 'free trade agreement',
    definition:
      'A treaty between countries to reduce or eliminate tariffs and other barriers to trade. Examples include NAFTA and the EU single market.',
  },
  {
    term: 'World Trade Organization',
    definition:
      'The international body that sets rules for global trade and resolves disputes between members. It was founded in 1995.',
  },
  {
    term: 'Heckscher-Ohlin model',
    definition:
      'A trade theory that says countries export goods that use their abundant factors of production and import goods that use their scarce factors.',
  },
  {
    term: 'Stolper-Samuelson theorem',
    definition:
      'A result showing that trade benefits the abundant factor and harms the scarce factor in each country, creating distributional conflict.',
  },
  {
    term: 'infant industry argument',
    definition:
      'The case for protecting new industries until they are competitive. It is used to justify tariffs but is hard to implement without capture.',
  },
  {
    term: 'import substitution',
    definition:
      'A strategy of replacing imports with domestic production, often through tariffs and subsidies. It was common in developing countries in the 1950s and 1960s.',
  },
  {
    term: 'export-led growth',
    definition:
      'A strategy of growing the economy by expanding exports. It was used successfully by several East Asian countries.',
  },
  {
    term: 'terms of trade shock',
    definition:
      'A sudden change in the prices of a country\'s exports relative to its imports. It can cause recessions in commodity-dependent economies.',
  },
  {
    term: 'development economics',
    definition:
      'The study of how poor countries become rich. It covers growth, poverty, institutions and policy.',
  },
  {
    term: 'poverty trap',
    definition:
      'A situation where poverty is self-reinforcing: poor people cannot invest, so they stay poor. Breaking the trap requires external intervention.',
  },
  {
    term: 'absolute poverty',
    definition:
      'Living on less than a defined threshold, currently about 2.15 dollars a day. It measures extreme deprivation.',
  },
  {
    term: 'relative poverty',
    definition:
      'Having significantly less than the average in your society. It measures inequality, not absolute deprivation.',
  },
  {
    term: 'Human Development Index',
    definition:
      'A composite measure of health, education and income. It was created by the UN to broaden the measure of development beyond GDP.',
  },
  {
    term: 'Gini coefficient',
    definition:
      'A measure of income inequality, ranging from 0 (perfect equality) to 1 (perfect inequality). It is the most common inequality measure.',
  },
  {
    term: 'conditional cash transfer',
    definition:
      'A programme that gives money to poor families on condition that they send children to school or get health checkups. It has been used in Brazil and Mexico.',
  },
  {
    term: 'microfinance',
    definition:
      'The provision of small loans to poor people who lack access to formal banking. It was pioneered by Muhammad Yunus in Bangladesh.',
  },
  {
    term: 'institutions',
    definition:
      'The rules, both formal and informal, that shape economic behaviour. Strong institutions are thought to be the key to development.',
  },
  {
    term: 'extractive institutions',
    definition:
      'Institutions that extract resources from the many for the benefit of the few. They are associated with poverty and stagnation.',
  },
  {
    term: 'inclusive institutions',
    definition:
      'Institutions that protect property rights and provide public services for all. They are associated with growth and prosperity.',
  },
  {
    term: 'resource curse',
    definition:
      'The paradox that countries with abundant natural resources often grow more slowly. It is linked to corruption and weak institutions.',
  },
  {
    term: 'Dutch disease',
    definition:
      'The economic problem that follows a resource boom: the currency appreciates, hurting other exports. It is named after the Netherlands after North Sea gas was discovered.',
  },
  {
    term: 'convergence',
    definition:
      'The hypothesis that poor countries grow faster than rich ones and eventually catch up. It holds conditionally, not unconditionally.',
  },
  {
    term: 'big push',
    definition:
      'The idea that development requires coordinated investment across many sectors at once, because individual investments are unprofitable in isolation.',
  },
  {
    term: 'Washington Consensus',
    definition:
      'A set of free-market policy prescriptions promoted by the IMF and World Bank in the 1990s. It is now widely criticised.',
  },
  {
    term: 'structural adjustment',
    definition:
      'The policy of cutting government spending and liberalising markets, imposed by the IMF as a condition for loans. It was controversial.',
  },
  {
    term: 'foreign aid',
    definition:
      'Transfers of money or resources from rich to poor countries. Its effectiveness is debated: some argue it helps, others that it creates dependency.',
  },
  {
    term: 'remittances',
    definition:
      'Money sent home by migrants working abroad. They are a major source of income for many developing countries and exceed foreign aid.',
  },
  {
    term: 'brain drain',
    definition:
      'The emigration of skilled workers from developing countries. It deprives poor countries of talent but also brings remittances and networks.',
  },
  {
    term: 'middle-income trap',
    definition:
      'The situation where a country grows fast enough to escape poverty but stalls before reaching high income. Escaping it requires innovation and institutional reform.',
  },
  {
    term: 'labour market',
    definition:
      'The market where workers sell their labour and employers buy it. It is not a single market but many, segmented by skill and location.',
  },
  {
    term: 'supply of labour',
    definition:
      'The number of hours workers are willing to work at a given wage. It depends on preferences, wealth and the value of leisure.',
  },
  {
    term: 'demand for labour',
    definition:
      'The number of workers employers want to hire at a given wage. It depends on the productivity of labour and the price of output.',
  },
  {
    term: 'marginal product of labour',
    definition:
      'The additional output produced by one more unit of labour. It determines the value of a worker to an employer.',
  },
  {
    term: 'minimum wage',
    definition:
      'A legal floor on wages. It raises incomes for low-wage workers but may reduce employment if set above the market rate.',
  },
  {
    term: 'unemployment',
    definition:
      'The state of being without work but actively seeking it. It is measured as a share of the labour force.',
  },
  {
    term: 'frictional unemployment',
    definition:
      'Unemployment that occurs when workers are between jobs. It is temporary and reflects search time.',
  },
  {
    term: 'structural unemployment',
    definition:
      'Unemployment caused by a mismatch between workers\' skills and employers\' needs. It is long-term and requires retraining.',
  },
  {
    term: 'cyclical unemployment',
    definition:
      'Unemployment caused by a recession. It rises when demand falls and falls when demand recovers.',
  },
  {
    term: 'natural rate of unemployment',
    definition:
      'The unemployment rate that exists when the economy is at full employment. It includes frictional and structural unemployment but not cyclical.',
  },
  {
    term: 'human capital',
    definition:
      'The skills, knowledge and experience that make a worker productive. Education and training are investments in human capital.',
  },
  {
    term: 'signalling theory',
    definition:
      'The idea that education does not increase productivity but signals ability to employers. It was proposed by Michael Spence.',
  },
  {
    term: 'efficiency wage',
    definition:
      'A wage above the market rate, paid to increase productivity, reduce turnover or attract better workers.',
  },
  {
    term: 'monopsony',
    definition:
      'A market with a single buyer. In labour markets, it means a single employer can set wages below the competitive level.',
  },
  {
    term: 'collective bargaining',
    definition:
      'The process by which unions and employers negotiate wages and conditions. It shifts bargaining power to workers.',
  },
  {
    term: 'trade union',
    definition:
      'An organisation of workers that negotiates with employers on their behalf. Unions raise wages but may reduce employment.',
  },
  {
    term: 'gig economy',
    definition:
      'A labour market characterised by short-term contracts and freelance work rather than permanent jobs. It offers flexibility but less security.',
  },
  {
    term: 'labour force participation',
    definition:
      'The share of the working-age population that is either employed or seeking work. It is affected by demographics, policy and culture.',
  },
  {
    term: 'gender pay gap',
    definition:
      'The difference in average earnings between men and women. It reflects discrimination, occupational segregation and differences in hours worked.',
  },
  {
    term: 'discrimination',
    definition:
      'Treating workers differently based on characteristics unrelated to productivity. It is illegal in most countries but persists.',
  },
  {
    term: 'unemployment insurance',
    definition:
      'A programme that provides income to workers who lose their jobs. It supports consumption but may reduce search effort.',
  },
  {
    term: 'active labour market policy',
    definition:
      'Policies that help the unemployed find work, such as training, job search assistance and wage subsidies. They are more effective than passive benefits.',
  },
  {
    term: 'informal economy',
    definition:
      'Economic activity that is not regulated or taxed by the government. It is large in developing countries and provides income but no protection.',
  },
  {
    term: 'public economics',
    definition:
      'The study of government taxation, spending and debt. It asks how governments should raise and spend money.',
  },
  {
    term: 'tax incidence',
    definition:
      'The study of who actually bears the burden of a tax. It is not always the person who pays it.',
  },
  {
    term: 'progressive tax',
    definition:
      'A tax where the rate rises with income. It reduces inequality but may reduce incentives to work.',
  },
  {
    term: 'regressive tax',
    definition:
      'A tax where the rate falls with income. Sales taxes and excise duties are often regressive.',
  },
  {
    term: 'value added tax',
    definition:
      'A consumption tax levied at each stage of production. It is efficient but regressive unless exemptions are used.',
  },
  {
    term: 'public good',
    definition:
      'A good that is non-excludable and non-rivalrous, like national defence or clean air. Markets underprovide public goods.',
  },
  {
    term: 'externality',
    definition:
      'A cost or benefit that affects a third party not involved in a transaction. Pollution is a negative externality.',
  },
  {
    term: 'cost-benefit analysis',
    definition:
      'A method for evaluating policies by comparing their costs and benefits. It is widely used but has limits.',
  },
  {
    term: 'government debt',
    definition:
      'The total amount a government owes. It is the accumulation of past deficits. High debt can be sustainable or dangerous depending on growth and interest rates.',
  },
  {
    term: 'deficit',
    definition:
      'The amount by which government spending exceeds revenue in a year. It must be financed by borrowing.',
  },
  {
    term: 'austerity',
    definition:
      'The policy of cutting government spending to reduce deficits. It can restore confidence but may deepen recessions.',
  },
  {
    term: 'crowding out',
    definition:
      'The reduction in private investment caused by government borrowing, which raises interest rates.',
  },
  {
    term: 'social insurance',
    definition:
      'Programmes that protect people against risks like unemployment, illness and old age. They are the core of the welfare state.',
  },
  {
    term: 'welfare state',
    definition:
      'A system where the government provides social insurance, health care and education. It reduces poverty and inequality.',
  },
  {
    term: 'universal basic income',
    definition:
      'A regular payment to every citizen, regardless of income or work status. It is debated as a response to automation.',
  },
  {
    term: 'Laffer curve',
    definition:
      'The idea that there is an optimal tax rate that maximises revenue. Beyond it, higher rates reduce revenue by discouraging work.',
  },
  {
    term: 'tax evasion',
    definition:
      'Illegal non-payment of taxes. It is a major problem in many countries and reduces government revenue.',
  },
  {
    term: 'tax avoidance',
    definition:
      'Legal reduction of tax liability through loopholes and planning. It is controversial but not illegal.',
  },
  {
    term: 'fiscal multiplier',
    definition:
      'The amount by which GDP increases for each unit of government spending. It is larger in recessions and when interest rates are low.',
  },
  {
    term: 'debt sustainability',
    definition:
      'The condition where a government can service its debt without defaulting. It depends on growth, interest rates and primary balance.',
  },
  {
    term: 'behavioural economics',
    definition:
      'The study of how psychological factors affect economic decisions. It challenges the assumption of perfect rationality.',
  },
  {
    term: 'bounded rationality',
    definition:
      'The idea that people have limited cognitive capacity and cannot optimise fully. They use heuristics instead.',
  },
  {
    term: 'heuristic',
    definition:
      'A mental shortcut that simplifies decision-making. It is efficient but can lead to systematic errors.',
  },
  {
    term: 'nudge',
    definition:
      'A small change in the choice environment that influences behaviour without restricting options. It was popularised by Thaler and Sunstein.',
  },
  {
    term: 'choice architecture',
    definition:
      'The design of the environment in which people make decisions. It can influence outcomes without coercion.',
  },
  {
    term: 'loss aversion',
    definition:
      'The tendency to feel losses more intensely than equivalent gains. It explains why people hold losing investments.',
  },
  {
    term: 'prospect theory',
    definition:
      'A theory of decision-making under risk that accounts for loss aversion and reference dependence. It was developed by Kahneman and Tversky.',
  },
  {
    term: 'reference point',
    definition:
      'The baseline against which outcomes are evaluated. Gains and losses are measured relative to it.',
  },
  {
    term: 'framing effect',
    definition:
      'The influence of how a choice is presented on the decision made. The same information can lead to different choices.',
  },
  {
    term: 'anchoring',
    definition:
      'The tendency to rely too heavily on the first piece of information encountered. It affects negotiations and pricing.',
  },
  {
    term: 'confirmation bias',
    definition:
      'The tendency to seek information that confirms existing beliefs and ignore evidence that contradicts them.',
  },
  {
    term: 'overconfidence',
    definition:
      'The tendency to overestimate one\'s own abilities or the accuracy of one\'s beliefs. It is common in financial markets.',
  },
  {
    term: 'endowment effect',
    definition:
      'The tendency to value things more once you own them. It explains why people refuse to sell at market prices.',
  },
  {
    term: 'status quo bias',
    definition:
      'The tendency to prefer things to stay the same. It explains why people do not switch to better options.',
  },
  {
    term: 'time inconsistency',
    definition:
      'The tendency to prefer smaller, sooner rewards over larger, later ones, even when the later ones are better.',
  },
  {
    term: 'hyperbolic discounting',
    definition:
      'A model of time inconsistency where people discount the future too heavily in the short term. It explains procrastination and undersaving.',
  },
  {
    term: 'default effect',
    definition:
      'The tendency to stick with the pre-selected option. It is one of the most powerful nudges.',
  },
  {
    term: 'social proof',
    definition:
      'The tendency to follow the behaviour of others. It is used in marketing and policy design.',
  },
  {
    term: 'scarcity mindset',
    definition:
      'The cognitive burden of poverty, which reduces mental bandwidth and leads to worse decisions. It was documented by Mullainathan and Shafir.',
  },
  {
    term: 'rational choice theory',
    definition:
      'The assumption that individuals make decisions by maximising utility given their constraints. Behavioural economics challenges this view.',
  },
  {
    term: 'libertarian paternalism',
    definition:
      'The idea that governments can nudge people toward better choices without restricting freedom. It is the philosophy behind nudge policy.',
  },
  {
    term: 'rule of law',
    definition:
      'The principle that all persons and institutions are subject to and accountable to law that is fairly applied and enforced.',
  },
  {
    term: 'separation of powers',
    definition:
      'The division of government into legislative, executive and judicial branches to prevent concentration of power.',
  },
  {
    term: 'civil law',
    definition:
      'A legal system based on written codes and statutes, derived from Roman law. It is used in most of continental Europe and Latin America.',
  },
  {
    term: 'constitutional law',
    definition:
      'The body of law that defines the structure of government and the rights of citizens. It is the supreme law of the land.',
  },
  {
    term: 'criminal law',
    definition:
      'The body of law that defines crimes and their punishments. It is enforced by the state against individuals.',
  },
  {
    term: 'civil law (disputes)',
    definition:
      'The body of law that governs disputes between private parties, such as contracts and torts. It is distinct from criminal law.',
  },
  {
    term: 'tort',
    definition:
      'A civil wrong that causes harm to another person. Torts include negligence, defamation and trespass.',
  },
  {
    term: 'contract',
    definition:
      'A legally binding agreement between parties. Contracts are the foundation of commercial law.',
  },
  {
    term: 'jurisdiction',
    definition:
      'The authority of a court to hear a case. It is defined by geography, subject matter and the parties involved.',
  },
  {
    term: 'precedent',
    definition:
      'A previous court decision that guides future cases. It is the basis of common law reasoning.',
  },
  {
    term: 'stare decisis',
    definition:
      'The doctrine that courts should follow precedent. It promotes consistency and predictability in the law.',
  },
  {
    term: 'natural law',
    definition:
      'The theory that law should reflect universal moral principles. It is contrasted with positive law, which is what the state enacts.',
  },
  {
    term: 'positive law',
    definition:
      'Law that is enacted by a legitimate authority. It is contrasted with natural law, which is based on moral principles.',
  },
  {
    term: 'human rights',
    definition:
      'Rights inherent to all human beings, regardless of nationality, sex, religion or other status. They are enshrined in international law.',
  },
  {
    term: 'international law',
    definition:
      'The set of rules that govern relations between states. It is based on treaties, custom and general principles.',
  },
  {
    term: 'sovereignty',
    definition:
      'The supreme authority of a state within its territory. It is the foundation of international law.',
  },
  {
    term: 'legal positivism',
    definition:
      'The theory that law is what the state enacts, regardless of its moral content. It is associated with H.L.A. Hart.',
  },
  {
    term: 'legal realism',
    definition:
      'The theory that law is what judges actually do, not what they say. It emphasises the social and political context of decisions.',
  },
  {
    term: 'originalism',
    definition:
      'The theory that the Constitution should be interpreted according to its original meaning. It is a major approach in US constitutional law.',
  },
  {
    term: 'living constitution',
    definition:
      'The theory that the Constitution should be interpreted in light of contemporary values and circumstances.',
  },
  {
    term: 'jurisprudence',
    definition:
      'The theory and philosophy of law. It asks what law is, why it exists and how it should be interpreted.',
  },
  {
    term: 'religion',
    definition:
      'A system of beliefs, practices and institutions that relate to the sacred or divine. It shapes culture, politics and identity.',
  },
  {
    term: 'polytheism',
    definition:
      'The belief in multiple gods. It was the dominant form of religion in the ancient world.',
  },
  {
    term: 'monotheism',
    definition:
      'The belief in one God. It is the basis of Judaism, Christianity and Islam.',
  },
  {
    term: 'pantheism',
    definition:
      'The belief that God is identical with the universe. It is associated with Spinoza and some forms of Hinduism.',
  },
  {
    term: 'sacred',
    definition:
      'That which is set apart as holy or divine. It is the central category of religion, according to Durkheim.',
  },
  {
    term: 'profane',
    definition:
      'The ordinary, everyday world, as opposed to the sacred. Durkheim defined religion as the separation of sacred and profane.',
  },
  {
    term: 'ritual',
    definition:
      'A formalised, repeated practice with symbolic meaning. Rituals are central to religious life.',
  },
  {
    term: 'myth',
    definition:
      'A sacred story that conveys religious truth. Myths are not falsehoods but narratives that express meaning.',
  },
  {
    term: 'scripture',
    definition:
      'Sacred texts that are authoritative for a religious community. Examples include the Bible, the Quran and the Vedas.',
  },
  {
    term: 'revelation',
    definition:
      'The communication of divine truth to humans. It is the basis of prophetic religions.',
  },
  {
    term: 'salvation',
    definition:
      'Deliverance from sin, suffering or death. It is the central goal of many religions.',
  },
  {
    term: 'nirvana',
    definition:
      'The state of liberation from suffering and the cycle of rebirth. It is the goal of Buddhism.',
  },
  {
    term: 'fundamentalism',
    definition:
      'A movement that seeks to return to the original, literal interpretation of sacred texts. It is found in many religions.',
  },
  {
    term: 'secularisation',
    definition:
      'The process by which religion loses its influence over society and public life. It is debated whether it is happening globally.',
  },
  {
    term: 'religious pluralism',
    definition:
      'The view that multiple religions are valid paths to truth. It is opposed to exclusivism, which claims only one religion is true.',
  },
  {
    term: 'proselytism',
    definition:
      'The active attempt to convert others to one\'s religion. It is a feature of some religions and a source of conflict.',
  },
  {
    term: 'charisma',
    definition:
      'A quality of extraordinary personal magnetism that inspires devotion. Weber used it to explain religious leadership.',
  },
  {
    term: 'routinisation',
    definition:
      'The process by which a charismatic movement becomes an institution. Weber described it as the fate of all charismatic authority.',
  },
  {
    term: 'sociology',
    definition:
      'The study of society, social institutions and social relationships. It examines how individuals interact and how societies change.',
  },
  {
    term: 'social structure',
    definition:
      'The organised pattern of social relationships and institutions that shape society. It includes class, family and education.',
  },
  {
    term: 'socialisation',
    definition:
      'The process by which individuals learn the norms, values and behaviours of their society. It begins in childhood and continues throughout life.',
  },
  {
    term: 'social stratification',
    definition:
      'The hierarchical arrangement of individuals in society based on wealth, power and status. It is a universal feature of complex societies.',
  },
  {
    term: 'social mobility',
    definition:
      'The movement of individuals or groups between social positions. It can be upward or downward.',
  },
  {
    term: 'class',
    definition:
      'A group of people with similar economic and social status. Marx defined class by relationship to the means of production.',
  },
  {
    term: 'social capital',
    definition:
      'The networks, norms and trust that facilitate cooperation within and between groups. It is essential for social cohesion.',
  },
  {
    term: 'anomie',
    definition:
      'A state of normlessness or social instability. Durkheim used it to explain suicide and social disorder.',
  },
  {
    term: 'bureaucracy',
    definition:
      'A formal organisation with hierarchical authority, rules and procedures. Weber analysed it as the dominant form of modern organisation.',
  },
  {
    term: 'rationalisation',
    definition:
      'The process by which traditional and magical thinking is replaced by reason and calculation. Weber saw it as the defining feature of modernity.',
  },
  {
    term: 'disenchantment',
    definition:
      'Weber\'s term for the loss of meaning and mystery in the modern world, replaced by rational calculation.',
  },
  {
    term: 'alienation',
    definition:
      'Marx\'s term for the estrangement of workers from their labour, products and fellow humans under capitalism.',
  },
  {
    term: 'social movement',
    definition:
      'A collective effort to promote or resist social change. It involves organised action outside formal institutions.',
  },
  {
    term: 'deviance',
    definition:
      'Behaviour that violates social norms. It is defined by society, not by the act itself.',
  },
  {
    term: 'stigma',
    definition:
      'A mark of disgrace associated with a particular circumstance or person. Goffman studied how stigma affects identity.',
  },
  {
    term: 'intersectionality',
    definition:
      'The idea that social categories like race, gender and class overlap and create unique experiences of oppression or privilege.',
  },
  {
    term: 'reflexivity',
    definition:
      'The ability of individuals to reflect on and change their social circumstances. It is central to modern social theory.',
  },
  {
    term: 'social determinism',
    definition:
      'The view that individual behaviour is shaped by social forces rather than free will. It is a foundational assumption of sociology.',
  },
  {
    term: 'burden of proof',
    definition:
      'The duty of one side in a case to prove its claim. In a criminal trial the prosecution carries it, so the defendant does not have to prove anything.',
  },
  {
    term: 'beyond reasonable doubt',
    definition:
      'The standard of proof in a criminal trial. The court must be so convinced that no other explanation of the evidence is reasonable, not merely that guilt is likely.',
  },
  {
    term: 'admissible evidence',
    definition:
      'Evidence that the judge allows the court to hear. Material can be true and still be inadmissible, because the rules of a trial test how evidence was obtained as well as what it shows.',
  },
  {
    term: 'hearsay',
    definition:
      'A statement made outside the courtroom, offered to prove that what it says is true. It is usually excluded because the person who said it cannot be cross examined.',
  },
  {
    term: 'eyewitness misidentification',
    definition:
      'The mistake of a witness who honestly identifies the wrong person. It is the most common factor in convictions later overturned by DNA.',
  },
  {
    term: 'cross-race effect',
    definition:
      'The finding that people recognise faces of their own racial group better than faces of other groups. It makes some mistaken identifications more likely than others.',
  },
  {
    term: 'misinformation effect',
    definition:
      'The finding that information received after an event changes what a witness remembers about it. A leading question or a confirming comment can rewrite the memory.',
  },
  {
    term: 'false confession',
    definition:
      'A statement admitting guilt by a person who did not commit the act. It usually comes from a long interrogation, pressure, or a wish to end questioning.',
  },
  {
    term: 'forensic science',
    definition:
      'The use of scientific methods to examine evidence for a court. Nuclear DNA analysis has a measured error rate; many older techniques such as bite mark comparison never had one.',
  },
  {
    term: 'base rate fallacy',
    definition:
      'The error of judging a match by its rarity alone and ignoring how common the match would be in a population of that size. It is the standard mistake in DNA and medical testimony.',
  },
  {
    term: 'type i error',
    definition:
      'In a trial, the error of convicting a person who is innocent. In statistics it is a false positive: rejecting a true claim.',
  },
  {
    term: 'exoneration',
    definition:
      'The formal clearing of a person convicted of a crime, usually after new evidence. An exoneration is proof that the process failed, not only that one person was unlucky.',
  },
  {
    term: 'retribution',
    definition:
      'The theory that punishment is owed because a wrong was done, in proportion to the harm. It looks backwards at the offence and claims no future benefit.',
  },
  {
    term: 'deterrence',
    definition:
      'The theory that punishment prevents crime by making it costly, either to the offender or to others who see the sentence.',
  },
  {
    term: 'incapacitation',
    definition:
      'The theory that imprisonment prevents crime by physically stopping the offender from committing it during the sentence.',
  },
  {
    term: 'rehabilitation',
    definition:
      'The theory that a sentence should change the offender so the risk of reoffending falls after release. Education, work and addiction treatment are its main tools.',
  },
  {
    term: 'recidivism',
    definition:
      'The rate at which people released from prison commit a new offence. It is the usual measure of whether a prison system works.',
  },
  {
    term: 'proportionality',
    definition:
      'The rule that a punishment may not exceed what the offence deserves, whatever the other purposes of the sentence.',
  },
  {
    term: 'mass incarceration',
    definition:
      'The very high rate of imprisonment produced by long sentences, mandatory minimums and broad criminalisation, rather than by a rise in crime.',
  },
  {
    term: 'sentencing guidelines',
    definition:
      'Rules that set a range of sentence for each offence, usually from a formula. They limit the discretion of the judge and transfer power to the legislature and the prosecutor.',
  },
  {
    term: 'capital punishment',
    definition:
      'The death penalty. Its distinctive feature in law is that an error cannot be corrected after the sentence is carried out.',
  },
  {
    term: 'restorative justice',
    definition:
      'A process in which victim and offender meet, with preparation and safeguards, to decide what would repair the harm. It asks what the victim needs rather than what the offender deserves.',
  },
  {
    term: 'bundle of rights',
    definition:
      'The set of separate powers that ownership contains: to use, to exclude, to transfer, to profit and to destroy. The powers can be held by different people at once.',
  },
  {
    term: 'adverse possession',
    definition:
      'The rule that a person who occupies another person land openly and continuously for a long period may become its owner. It rewards use over a stale paper claim.',
  },
  {
    term: 'Coase theorem',
    definition:
      'The argument that when rights are clear and bargaining is free, the efficient outcome is the same whoever holds the right, and only the payment changes.',
  },
  {
    term: 'transaction costs',
    definition:
      'The costs of making and enforcing an agreement: finding the other party, negotiating, monitoring and going to court. When they are high, who holds the right decides the outcome.',
  },
  {
    term: 'tragedy of the commons',
    definition:
      'The prediction that a shared resource with no rules will be overused, because each user gains from taking more and bears only a share of the loss.',
  },
  {
    term: 'common property',
    definition:
      'A resource held by a defined group under rules the group makes and enforces. Elinor Ostrom documented many that survived for centuries.',
  },
  {
    term: 'title',
    definition:
      'The legal record that a person owns a piece of land. A title is only as good as the registry and the courts behind it.',
  },
  {
    term: 'eminent domain',
    definition:
      'The power of the state to take private property for a public purpose, on payment of compensation. The argument is over what counts as public and what counts as fair payment.',
  },
  {
    term: 'intellectual property',
    definition:
      'A limited legal monopoly over a creation, such as a patent or a copyright. It is given for a fixed period in exchange for making the work public.',
  },
  {
    term: "apocalypticism",
    definition:
      "The belief that the present world order will be destroyed by a decisive divine intervention and replaced by a just one. It is usually imminent, total and dualistic.",
  },
  {
    term: "eschatology",
    definition:
      "The part of theology that deals with last things: death, judgment and the final state of the world. It does not have to involve violence.",
  },
  {
    term: "cognitive dissonance",
    definition:
      "The discomfort of holding two beliefs that cannot both be true. People usually remove it by adding a belief that reconciles them rather than by giving one up.",
  },
  {
    term: "cargo cult",
    definition:
      "A Melanesian movement that expected the return of the dead and the arrival of goods, often through ritual. The label was given by outsiders and carries a sneer the scholarship does not support.",
  },
  {
    term: "dispensationalism",
    definition:
      "A reading of the Bible, spread from the 1830s, that divides history into eras and expects Christ to return in two stages. It shaped modern Christian Zionism.",
  },
  {
    term: "rapture",
    definition:
      "The belief that believers will be removed from the world before a final period of trouble. The word does not appear in the Bible.",
  },
  {
    term: "sacred space",
    definition:
      "A place set apart from ordinary use, where ordinary rules are suspended or intensified. Its character comes from a story, a relic or an event, and it accumulates meaning over generations.",
  },
  {
    term: "axis mundi",
    definition:
      "The idea of a centre of the world, where heaven, earth and the underworld connect. A sacred site is often experienced as that centre, which makes everywhere else a periphery.",
  },
  {
    term: "hierophany",
    definition:
      "A manifestation of the sacred in the world. In Mircea Eliade writing, it is the break in ordinary space that turns a place into a holy site.",
  },
  {
    term: "pilgrimage",
    definition:
      "A journey to a sacred place, with a departure, a route, rituals at the destination and a return. The hardship of the travel is usually part of the meaning.",
  },
  {
    term: "circumambulation",
    definition:
      "Walking around a sacred object or building as a ritual act. The direction and number of circuits are usually fixed by tradition.",
  },
  {
    term: "liminality",
    definition:
      "The middle phase of a rite or a pilgrimage, when a person is between places and between social roles. Ordinary status markers fall away.",
  },
  {
    term: "communitas",
    definition:
      "The intense temporary equality and fellow feeling that people report in liminal settings such as a pilgrimage. Victor Turner used the term for it.",
  },
  {
    term: "waqf",
    definition:
      "An endowment in Islamic law that sets property aside for a religious or charitable purpose in perpetuity. The administrator of a waqf holds the property but cannot sell it.",
  },
  {
    term: "new religious movement",
    definition:
      "A religious group that has formed recently, usually around a new revelation or founder. Scholars use the term instead of cult because it describes rather than judges.",
  },
  {
    term: "cult",
    definition:
      "In everyday use, a disapproving label applied by outsiders. In sociology, a group formed around a new revelation that borrows from several traditions.",
  },
  {
    term: "sect",
    definition:
      "A group that breaks away from an established religion to restore what it believes is the original practice. A sect that settles and acquires property becomes a denomination.",
  },
  {
    term: "denomination",
    definition:
      "A religious body that has settled into an institution with property, trained clergy and a working relationship with the wider society.",
  },
  {
    term: "brainwashing",
    definition:
      "The theory that a person can be made to adopt a belief by isolation, repetition and pressure until the personality is replaced. Research on religious conversion has not supported it.",
  },
  {
    term: "deprogramming",
    definition:
      "The practice, used from the 1970s, of seizing an adult member of a religious group and forcing them to abandon the group. Several operations ended in criminal charges.",
  },
  {
    term: "panopticon",
    definition:
      "A prison design by Jeremy Bentham with cells arranged around a central tower. The guard can see every cell and the prisoner cannot tell whether the guard is there, so the prisoner behaves as if always watched.",
  },
  {
    term: "disciplinary power",
    definition:
      "Michel Foucault term for power that works through arrangement, timetables and visibility rather than through force. It produces compliant bodies rather than punished ones.",
  },
  {
    term: "surveillance capitalism",
    definition:
      "Shoshana Zuboff term for a business model that treats private behaviour as a free raw material, turns it into predictions, and sells the predictions.",
  },
  {
    term: "chilling effect",
    definition:
      "The suppression of lawful activity because of the fear of being watched. It needs no file to be opened and no order to be given.",
  },
  {
    term: "sousveillance",
    definition:
      "Watching from below, as when a member of the public films an official. It can hold power to account or expose the person filming, depending on who holds the archive.",
  },
  {
    term: "facial recognition",
    definition:
      "Software that matches a face to a name in a database. Its error rates differ between demographic groups, which makes it a discrimination question as well as a privacy one.",
  },
  {
    term: "social credit",
    definition:
      "A set of separate Chinese systems, not one national score: a corporate compliance registry, a court enforcement list and local schemes run by city governments.",
  },
  {
    term: "privacy",
    definition:
      "The condition under which a person can think, read, ask and associate without being observed. It is less about secrets than about the freedom to try things out.",
  },
  {
    term: "varna",
    definition:
      "The four part textual classification of Indian society into priests, warriors, merchants and servants, plus the excluded groups outside it. It is a model, not the lived system.",
  },
  {
    term: "jati",
    definition:
      "A local endogamous group in India, with a name, a region, a traditional occupation and marriage rules. Thousands exist, and a person belongs to a jati rather than a varna.",
  },
  {
    term: "endogamy",
    definition:
      "The rule that a person must marry inside their own group. It is the mechanism that keeps property, occupation and status inside a caste across generations.",
  },
  {
    term: "purity and pollution",
    definition:
      "Rules about who may touch, eat with, worship with or marry whom. In the caste system they were enforced by exclusion from wells, temples, schools and housing.",
  },
  {
    term: "sanskritisation",
    definition:
      "The process by which a low status group adopts the customs of a higher one and, after a generation, claims higher status. It climbs the ladder rather than removing it.",
  },
  {
    term: "reservation",
    definition:
      "A quota of places in education and public employment set aside for a group, used in India for scheduled castes, scheduled tribes and other backward classes.",
  },
  {
    term: "moral panic",
    definition:
      "A condition in which a group or activity is defined as a threat to society, presented in a stereotype, and met with a response out of proportion to the evidence.",
  },
  {
    term: "folk devil",
    definition:
      "The figure onto which a panic is projected. Usually young and visible, and defined as the embodiment of a wider moral failure.",
  },
  {
    term: "deviancy amplification",
    definition:
      "The loop in which a response to deviant behaviour increases the behaviour it was meant to control, through publicity, police attention and the closing of ordinary opportunities.",
  },
  {
    term: "moral entrepreneur",
    definition:
      "A person or group that defines a behaviour as wrong and works to have that definition written into law. The scale of harm is a poor predictor of success.",
  },
  {
    term: "labelling theory",
    definition:
      "The view that deviance is not a property of an act but a label that society assigns. The label then becomes a fact about the person and shapes what they do next.",
  },
  {
    term: "torture",
    definition:
      "The deliberate infliction of severe pain or suffering by a public official to obtain information, a confession or control. International law bans it in all circumstances.",
  },
  {
    term: "absolute right",
    definition:
      "A right that may not be balanced against a public interest and may not be suspended, even in an emergency. The ban on torture is the clearest example.",
  },
  {
    term: "ticking bomb scenario",
    definition:
      "A thought experiment in which a suspect knows where a bomb is hidden and thousands will die unless he talks. Every element of it is doing work, and most of it is false in real cases.",
  },
  {
    term: "enhanced interrogation",
    definition:
      "A term used by the United States after 2001 for a set of coercive techniques including stress positions, sleep deprivation and waterboarding. The Senate review found it did not produce unique intelligence.",
  },
  {
    term: "necessity defence",
    definition:
      "The argument that an act which is normally a crime was justified because it was the only way to prevent a greater harm. Courts allow it after the fact and refuse to authorise it in advance.",
  },
  {
    term: "fruit of the poisonous tree",
    definition:
      "The American rule that evidence derived from an unlawful act is excluded, in the way that fruit from a poisoned tree is not eaten. The link can be broken if the evidence would have been found anyway.",
  },
  {
    term: "bodily autonomy",
    definition:
      "The right of a competent adult to decide what is done to their own body. It is a right against interference, not a right to sell or licence parts of the body.",
  },
  {
    term: "informed consent",
    definition:
      "Agreement to a medical act given by a competent person, on adequate information, without pressure. Each of the three parts has its own case law.",
  },
  {
    term: "property in the person",
    definition:
      "The idea that a person might own their body and its parts as assets. Courts reject it because it would permit sale, seizure and inheritance of human material.",
  },
  {
    term: "organ market",
    definition:
      "A system in which a person is paid for a kidney or other organ. Almost every country bans it; Iran is the main exception, and the results are cited by both sides.",
  },
  {
    term: "surrogacy",
    definition:
      "An arrangement in which one person carries a pregnancy for another. Most legal systems refuse to enforce it as a contract, so the carrier may change her mind before birth.",
  },
  {
    term: "risk assessment",
    definition:
      "A tool that estimates the chance of a person reoffending, used for bail, sentence and parole. Its accuracy can be measured, and its fairness depends on which definition of fairness is chosen.",
  },
  {
    term: "black box",
    definition:
      "A model whose internal reasoning cannot be explained by the people who use it. It may predict well and still leave a court with nothing to cross examine.",
  },
  {
    term: "automation bias",
    definition:
      "The tendency to accept a machine suggestion more readily than the same suggestion from a person, and to stop looking for contrary evidence once the machine has spoken.",
  },
  {
    term: "smart contract",
    definition:
      "Code that performs an agreement automatically when a condition is met. A court must decide whether the code is the agreement or a mechanism for performing a different one.",
  },
  {
    term: "funerary rite",
    definition:
      "The set of actions a community performs with a dead body. It answers a question about the body: keep it, burn it, expose it or give it to water.",
  },
  {
    term: "sky burial",
    definition:
      "The Tibetan practice of leaving a body on a stone platform for vultures. It is a practical solution to thin soil, frozen ground and little wood as much as a doctrine.",
  },
  {
    term: "dakhma",
    definition:
      "The circular stone tower where Zoroastrians expose their dead to the sun and birds, so that earth, fire and water are not polluted. It depends on a large vulture population.",
  },
  {
    term: "sati",
    definition:
      "The practice of a widow dying on her husband funeral pyre, banned in Bengal in 1829. It was never universal and its meaning, voluntary or coerced, is disputed.",
  },
  {
    term: "rites of passage",
    definition:
      "The pattern of separation, liminality and return that marks a change of status. A funeral is the clearest case, because the community must be separated from the dead.",
  },
  {
    term: "possession",
    definition:
      "The experience of being spoken through or controlled by another being. It can be voluntary, as in a trained specialist, or involuntary, as in a person who loses control.",
  },
  {
    term: "trance",
    definition:
      "An altered state of awareness in which a person may speak or act without ordinary control. Many traditions train specialists to enter it on purpose.",
  },
  {
    term: "exorcism",
    definition:
      "The rite of expelling a spirit from a person or place. The Catholic version was fixed in 1614 and revised in 1999, when medical consultation was made a requirement.",
  },
  {
    term: "dissociation",
    definition:
      "The clinical term for states in which awareness, memory or identity become separated. Possession experiences resemble it closely, which is why the two are often compared.",
  },
  {
    term: "witchcraft",
    definition:
      "The belief that certain people cause harm by supernatural means, and the practices for identifying them. Evans-Pritchard showed that such systems answer why this person, now.",
  },
  {
    term: "conflict thesis",
    definition:
      "The claim that religion and science are in permanent war. It was written by Draper in 1874 and White in 1896, and most historians of science now reject it.",
  },
  {
    term: "methodological naturalism",
    definition:
      "The rule that scientific explanations use natural causes only. It is a rule about method, not a claim that nothing supernatural exists.",
  },
  {
    term: "creationism",
    definition:
      "The rejection of evolution in favour of a direct creation, usually from a literal reading of Genesis. As an organised political movement it is a twentieth century American product.",
  },
  {
    term: "intelligent design",
    definition:
      "The claim that some biological structures are too complex to have evolved and must be designed. A 2005 federal trial found it to be creationism with the words changed.",
  },
  {
    term: "god of the gaps",
    definition:
      "Explaining what science has not yet explained by the action of God. Each advance closes a gap, so the strategy shrinks the deity it is meant to defend.",
  },
  {
    term: "ancestor veneration",
    definition:
      "The practice of honouring dead relatives with offerings, prayers or a place in the household. It treats the dead as members of the family who still have claims.",
  },
  {
    term: "urbanism",
    definition:
      "The way of life produced by living in a city: brief, instrumental contact with many strangers, and a filter against too much stimulation.",
  },
  {
    term: "social disorganisation",
    definition:
      "The weakness of the local institutions that would otherwise keep a neighbourhood in order. Shaw and McKay found that delinquency stayed high in the same areas even when the population changed.",
  },
  {
    term: "gentrification",
    definition:
      "The process by which a cheap neighbourhood becomes expensive, and the residents who made it cheap are displaced. The term was coined by Ruth Glass in 1964.",
  },
  {
    term: "gossip",
    definition:
      "Talk about an absent third person, usually evaluative. It carries the information that lets a group reward and punish conduct without a court.",
  },
  {
    term: "reputation",
    definition:
      "What a group believes about a person, held as information rather than as a judgement. It lets strangers cooperate, and it is only as good as the accuracy of the reports.",
  },
  {
    term: "indirect reciprocity",
    definition:
      "Cooperating with someone because others will hear about it. It works in large groups where two people may never meet again.",
  },
  {
    term: "social control",
    definition:
      "The ways a group makes its members behave: law, punishment, shame, gossip and exclusion. In a small community it works through visibility.",
  },
  {
    term: "context collapse",
    definition:
      "The flattening of several audiences into one online. A remark made to friends is read by employers, and the record is searchable and permanent.",
  },
  {
    term: "defamation",
    definition:
      "A civil wrong for a false statement that harms a person standing. The rules differ sharply: the United States protects criticism of public figures, England has been stricter.",
  },
  {
    term: "earmarking",
    definition:
      "Marking money for a particular purpose or relationship, so that a sum from one source is not spent like a sum from another. Viviana Zelizer documented the practice in households.",
  },
  {
    term: "fungibility",
    definition:
      "The property that makes money useful: any unit can replace any other. People resist its full extension because it would turn relationships into prices.",
  },
  {
    term: "demonetisation",
    definition:
      "Withdrawing a currency from circulation by law. India did it in 2016 for 86 percent of its notes, and nearly all of them returned to the banks.",
  },
  {
    term: "commodification",
    definition:
      "Turning something into a good that can be bought and sold. The argument about it is not about efficiency, it is about what kind of relationship a society wants.",
  },
  {
    term: "moral economy",
    definition:
      "The set of shared rules about what may be bought, sold and owed, which is not written in any contract. It decides who is entitled to what inside a household or a community.",
  },
  {
    term: "state of emergency",
    definition:
      "A declared condition in which some rights are suspended and powers are concentrated. The design question is the trigger, the powers and the time limit.",
  },
  {
    term: "administrative detention",
    definition:
      "Holding a person on the order of an official rather than a court. A judge can check the paperwork but cannot easily test the reason.",
  },
  {
    term: "state of siege",
    definition:
      "A French emergency regime from a law of 1955, written for Algeria, that allows house arrest, night searches and the closure of meeting places.",
  },
  {
    term: "corporate personhood",
    definition:
      "The legal rule that a company is a person separate from its owners. It lets the firm hold property, sue and be sued, and it does not make the firm human.",
  },
  {
    term: "limited liability",
    definition:
      "The rule that an owner can lose only the money invested. It is the twin of separate personality and the precondition of the stock market.",
  },
  {
    term: "concession theory",
    definition:
      "The view that a company exists because the state allows it, so the state may attach conditions to the privilege.",
  },
  {
    term: "benefit corporation",
    definition:
      "A company that writes a public purpose into its charter and must report on it, so the purpose is a duty rather than a promise.",
  },
  {
    term: "shareholder primacy",
    definition:
      "The doctrine that the firm should be run for the owners above all. The argument about it is about who defines the goal of other people's money.",
  },
  {
    term: "corporate manslaughter",
    definition:
      "An offence that makes a firm liable for a death caused by a gross failure of organisation. The difficulty is finding the mind of the company.",
  },
  {
    term: "agency problem",
    definition:
      "The gap between the interests of the people who control an organisation and the people it is meant to serve, including its owners.",
  },
  {
    term: "complicity",
    definition:
      "Liability for a crime committed by another person, because you helped, encouraged or agreed. The doctrine can reach a long way back from the harm.",
  },
  {
    term: "specific direction",
    definition:
      "A requirement, briefly used in international criminal law, that help must be directed towards the crime and not merely useful to it.",
  },
  {
    term: "purpose requirement",
    definition:
      "A test that asks whether the helper intended the crime, not only whether they knew of it. It protects ordinary business and it protects fewer victims.",
  },
  {
    term: "joint enterprise",
    definition:
      "An English doctrine that made a person liable for a companion's crime. The Supreme Court restated it in 2016 and many convictions were reviewed.",
  },
  {
    term: "duty to rescue",
    definition:
      "A legal obligation to help a person in danger when you can do so safely. Common law countries have none in general, and most of Europe does.",
  },
  {
    term: "bystander effect",
    definition:
      "The finding that the more people who witness an emergency, the less likely any one of them is to help. The cause is interpretation, not selfishness.",
  },
  {
    term: "sacrifice",
    definition:
      "The transfer of something valuable out of ordinary use and into the hands of a power. The transfer, not the killing, is what makes it a sacrifice.",
  },
  {
    term: "gift theory",
    definition:
      "The reading of sacrifice as a payment or a gift that creates an obligation on the god. The Latin shorthand is do ut des, I give so that you may give.",
  },
  {
    term: "mimetic desire",
    definition:
      "Ren\u00e9 Girard's claim that people want what others want, which produces rivalry and rivalry produces violence that can spread through a group.",
  },
  {
    term: "scapegoat mechanism",
    definition:
      "Girard's account of how a community turns its internal violence onto one victim, whose removal restores peace and hides the process in myth.",
  },
  {
    term: "apophatic theology",
    definition:
      "The tradition that speaks about God by denial, on the claim that every name taken from the world is true in a limited way and false if taken literally.",
  },
  {
    term: "kataphatic theology",
    definition:
      "The tradition that speaks about God by affirmation, naming God as good, wise or a father. The negative way corrects it rather than replacing it.",
  },
  {
    term: "neti neti",
    definition:
      "The Upanishadic formula meaning not this, not this. It removes every candidate for the ground of reality and leaves what cannot be pointed to.",
  },
  {
    term: "learned ignorance",
    definition:
      "Nicholas of Cusa's idea that the mind's highest knowledge is knowing that it cannot know, like a polygon that approaches a circle and never arrives.",
  },
  {
    term: "dark night",
    definition:
      "John of the Cross's name for a stage in which consolation is withdrawn and practice stops working. It is not the same as depression, though it can look alike.",
  },
  {
    term: "waiting worship",
    definition:
      "The Quaker practice of sitting in silence until someone is moved to speak, with no priest and no set order. The form is also a form of governance.",
  },
  {
    term: "religious law",
    definition:
      "Norms a community treats as binding because they come from a sacred source or an authoritative tradition, interpreted by scholars rather than legislators.",
  },
  {
    term: "halakha",
    definition:
      "Jewish law, from a root meaning to walk. It covers ritual, diet, marriage, commerce and damages, and it grows by commentary rather than by statute.",
  },
  {
    term: "sharia",
    definition:
      "The ideal path in Islam, distinct from fiqh, the human understanding of it. The distinction matters because one is divine and the other is scholarship.",
  },
  {
    term: "fiqh",
    definition:
      "Islamic jurisprudence, built from the Quran, the practice of the Prophet, analogy and consensus. Four Sunni schools survived with the same structure and different details.",
  },
  {
    term: "fatwa",
    definition:
      "A non binding opinion on a point of religious law, issued by a scholar. It is not a decree, and it binds only those who accept the scholar's authority.",
  },
  {
    term: "millet system",
    definition:
      "The Ottoman arrangement that let recognised religious communities run their own courts in matters of personal status, such as marriage and inheritance.",
  },
  {
    term: "dharma",
    definition:
      "In Indian traditions, duty, custom, ritual and right order. It is wider than law, and colonial courts narrowed it into something a judge could apply.",
  },
  {
    term: "confidence",
    definition:
      "The expectation that things will continue as they have, held without a sense that you could choose otherwise. It fails in panic rather than in blame.",
  },
  {
    term: "trust",
    definition:
      "A hypothesis about another person's future conduct, acted on before the evidence arrives. It is what you use when knowledge is unavailable and action is required.",
  },
  {
    term: "system trust",
    definition:
      "Trust placed in a function rather than a person, such as the system that trained and checked a pilot. Modern life runs on it, and it is invisible until it fails.",
  },
  {
    term: "blas\u00e9 attitude",
    definition:
      "Simmel's name for the low grade indifference of city life, a protection for the nerves and a loss of feeling at the same time.",
  },
  {
    term: "particularised trust",
    definition:
      "Trust in people you know, enforced by reputation and relationship. It can be dense in a society with almost no trust in strangers.",
  },
  {
    term: "generalised trust",
    definition:
      "Trust in people you do not know, which a large economy needs. It is measured by the survey question on whether most people can be trusted.",
  },
  {
    term: "trust index",
    definition:
      "The share of people in a survey who say most people can be trusted. It correlates with income, corruption and the rule of law, in both directions.",
  },
  {
    term: "escrow",
    definition:
      "Holding money with a third party until a condition is met. It converts trust into a procedure, which is what a platform does when it holds the payment.",
  },
  {
    term: "spoiled identity",
    definition:
      "Goffman's term for the self that results when a mark is known and the person must manage how others see it, every day and in every new relationship.",
  },
  {
    term: "discredited",
    definition:
      "Goffman's term for a person whose mark is already visible, so the problem is managing tension in the room rather than managing information.",
  },
  {
    term: "discreditable",
    definition:
      "Goffman's term for a person whose mark is not visible, so the problem is deciding whether, when and to whom to disclose it.",
  },
  {
    term: "courtesy stigma",
    definition:
      "The discredit that spreads to people connected to a stigmatised person, such as their family. It widens the harm beyond the official target.",
  },
  {
    term: "steel hard shell",
    definition:
      "Weber's image for the bureaucratic order, usually translated as the iron cage. The point is that no single person controls the machine that everyone serves.",
  },
  {
    term: "coping mechanism",
    definition:
      "The routine a street level worker uses to handle more cases than the rules allow, such as rationing attention. It decides what a policy means in practice.",
  },
  {
    term: "administrative burden",
    definition:
      "The cost of dealing with the state, in learning, compliance and stress. It falls hardest on the people with the least time and the most need.",
  },
  {
    term: "legibility",
    definition:
      "James Scott's term for the state's capacity to see a population in a form it can process, such as a title deed or a category. The map changes the territory.",
  },
  {
    term: "command responsibility",
    definition:
      "The rule that a commander can be liable for crimes committed by subordinates whom they knew about, or should have known about, and did not restrain.",
  },
  {
    term: "atonement",
    definition:
      "The repair of a broken relationship with the divine, by offering, confession, repentance or the removal of guilt from the community.",
  },
  {
    term: "puja",
    definition:
      "Hindu worship as a service of hospitality: food, light, water and flowers offered to a deity in a home or temple, usually daily.",
  },
  {
    term: "labeling theory",
    definition:
      "The claim that a label applied by an authority changes how others read a person's behaviour, and can turn a person into the thing they were called.",
  },
  {
    term: "red tape",
    definition:
      "The rules and forms that a person must get through to reach a decision. The name comes from the ribbon that once tied official documents.",
  },
  {
    term: "oligarchy",
    definition:
      "Rule by a few. Robert Michels argued that every large organisation tends towards it, because the many cannot govern and the few acquire the habit of rule.",
  },
  {
    term: "responsa",
    definition:
      "Written answers by rabbinic authorities to real questions sent to them. The genre is centuries old and it is how halakha keeps meeting new cases.",
  },
  {
    term: "monasticism",
    definition:
      "The organised life of a religious community under a rule, with shared property, a common timetable and a superior. Its silence is a discipline, not an absence.",
  },
  {
    term: "recallable delegate",
    definition:
      "A person sent to represent a group who can be replaced at any meeting. The authority is lent for one job, not granted for a term.",
  },
  {
    term: "free rider",
    definition:
      "A person who takes the benefit of a shared effort without paying its cost. Every voluntary scheme must answer the problem, and exclusion is one answer.",
  },
  {
    term: "direct action",
    definition:
      "Doing the thing yourself instead of asking a state to do it: a strike, an occupation, a boycott or a mutual-aid fund.",
  },
  {
    term: "Westphalian system",
    definition:
      "The model of territorial states that do not interfere in each other's internal affairs. It is named after the 1648 treaties, though historians argue they did not create it.",
  },
  {
    term: "sovereign equality",
    definition:
      "The legal rule that every state is the peer of every other, whatever its size or power. It is written into Article 2(1) of the UN Charter.",
  },
  {
    term: "responsibility to protect",
    definition:
      "The doctrine, endorsed by the UN General Assembly in 2005, that a state has a duty to protect its people and that others may act when it fails.",
  },
  {
    term: "secession",
    definition:
      "The withdrawal of a territory from a state to form another. International law protects self-determination and territorial integrity at once, so the two often collide.",
  },
  {
    term: "mutually assured destruction",
    definition:
      "The condition in which each side can annihilate the other, so neither can strike first without inviting its own destruction. The stalemate holds only while both believe the threat.",
  },
  {
    term: "second strike",
    definition:
      "The ability to retaliate after a first attack. Submarines, mobile missiles and bombers exist to make that ability survive.",
  },
  {
    term: "nuclear taboo",
    definition:
      "The norm that the first use of a nuclear weapon is unacceptable in a way ordinary war is not. It is maintained by argument and memory, not by a treaty.",
  },
  {
    term: "nuclear winter",
    definition:
      "The cooling that follows a large nuclear exchange, when soot from fires blocks sunlight and cuts harvests far beyond the countries that fought.",
  },
  {
    term: "launch on warning",
    definition:
      "The doctrine of retaliating when an attack is detected but before it lands. It compresses the decision to minutes and puts it in the hands of a few people.",
  },
  {
    term: "quantum state",
    definition:
      "The complete description of a quantum system: the amplitudes that let you predict the result of any measurement.",
  },
  {
    term: "state vector",
    definition:
      "A list of complex numbers that defines a pure quantum state. Squaring the entries gives outcome probabilities.",
  },
  {
    term: "hilbert space",
    definition:
      "The vector space in which quantum states live. Its dimension is the number of distinguishable outcomes.",
  },
  {
    term: "born rule",
    definition:
      "The rule that the chance of a measurement outcome is the square of the modulus of its amplitude. Stated by Max Born in 1926.",
  },
  {
    term: "bloch sphere",
    definition:
      "A sphere whose surface points represent every pure state of a two-level system. Mixed states sit inside it.",
  },
  {
    term: "density matrix",
    definition:
      "A matrix that describes a quantum system when it may be in a statistical mixture of states. Its off-diagonal terms measure coherence.",
  },
  {
    term: "pure state",
    definition:
      "A quantum state described by a single vector, giving as much definite information as quantum mechanics allows.",
  },
  {
    term: "mixed state",
    definition:
      "A statistical blend of different quantum states, described by a density matrix rather than one vector.",
  },
  {
    term: "stern-gerlach experiment",
    definition:
      "Otto Stern and Walther Gerlach sent silver atoms through a magnet with a field gradient in 1922. The beam split into two, showing quantised spin.",
  },
  {
    term: "quantum tomography",
    definition:
      "Rebuilding an unknown quantum state from measurements along many different axes.",
  },
  {
    term: "psi-ontic",
    definition:
      "A view that the quantum state represents something physically real in the world, rather than only our information.",
  },
  {
    term: "no-cloning theorem",
    definition:
      "The proof that no process can copy an unknown quantum state while keeping the original. This keeps quantum key distribution secure.",
  },
  {
    term: "spin",
    definition:
      "An intrinsic angular momentum carried by particles such as electrons. A spin-half particle has only two outcomes along any chosen axis.",
  },
  {
    term: "quantum field",
    definition:
      "A field whose vibrations are particles. One field exists for each type of particle in modern physics.",
  },
  {
    term: "quantum field theory",
    definition:
      "The framework that combines quantum mechanics with special relativity by treating particles as vibrations of fields.",
  },
  {
    term: "quantum electrodynamics",
    definition:
      "The quantum field theory of light and charged particles. Its predictions match measurement to many decimal places.",
  },
  {
    term: "renormalisation",
    definition:
      "The method of absorbing infinite loop corrections into measured masses and charges so that predictions become finite.",
  },
  {
    term: "effective field theory",
    definition:
      "A theory that works at energies well below some unknown higher scale, where new physics would appear.",
  },
  {
    term: "feynman diagram",
    definition:
      "A drawing that stands for a term in a field-theory calculation. Lines are particles and points are interactions.",
  },
  {
    term: "virtual particle",
    definition:
      "An internal line in a Feynman diagram that stands for a term in a sum over momentum. It is not a fleeting real particle.",
  },
  {
    term: "casimir effect",
    definition:
      "The attraction between two uncharged plates in vacuum caused by the exclusion of some field modes between them.",
  },
  {
    term: "gauge symmetry",
    definition:
      "A redundancy in a field description that can vary from point to point. Demanding it forces force-carrying fields to exist.",
  },
  {
    term: "standard model",
    definition:
      "The theory of known particles and forces except gravity. It lists quarks, leptons, gauge bosons and the Higgs boson.",
  },
  {
    term: "higgs boson",
    definition:
      "The quantum of the field that gives mass to weak bosons and other particles. Discovered at CERN in 2012.",
  },
  {
    term: "lamb shift",
    definition:
      "A tiny energy difference between hydrogen levels, measured in 1947, that quantum field theory explains.",
  },
  {
    term: "vacuum state",
    definition:
      "The lowest-energy state of a quantum field. It still carries zero-point fluctuations.",
  },
  {
    term: "entanglement",
    definition:
      "A joint quantum state that cannot be split into independent states of its parts. Measurements on the parts are correlated.",
  },
  {
    term: "quantum teleportation",
    definition:
      "Moving an unknown quantum state from one place to another using a shared entangled pair and two classical bits.",
  },
  {
    term: "bell inequality",
    definition:
      "A limit that any local hidden-variable theory must obey. Quantum entanglement can violate it.",
  },
  {
    term: "chsh inequality",
    definition:
      "A form of Bell inequality for two observers and two settings each. Quantum mechanics can reach 2 times the square root of 2, above the limit of 2.",
  },
  {
    term: "bb84",
    definition:
      "The 1984 protocol by Bennett and Brassard for distributing a secret key with single photons. Errors reveal eavesdropping.",
  },
  {
    term: "quantum key distribution",
    definition:
      "A way to share a secret key using quantum states. Any interception disturbs the states and creates errors.",
  },
  {
    term: "quantum error correction",
    definition:
      "Spreading one logical qubit over several physical qubits so that errors can be detected and repaired without copying the state.",
  },
  {
    term: "quantum advantage",
    definition:
      "A task where a quantum device beats the best classical method, or where no practical classical method is known.",
  },
  {
    term: "shor algorithm",
    definition:
      "A quantum algorithm that factors integers in polynomial time by finding the period of a modular function.",
  },
  {
    term: "quantum fourier transform",
    definition:
      "A quantum operation that maps periodic patterns in amplitudes to sharp peaks. It is the key step in Shor algorithm.",
  },
  {
    term: "semiconductor",
    definition:
      "A material whose conduction lies between a metal and an insulator. Its small band gap can be controlled by doping.",
  },
  {
    term: "band gap",
    definition:
      "The range of energies with no allowed electron states between the valence band and the conduction band.",
  },
  {
    term: "valence band",
    definition:
      "The band of energy levels filled by bonding electrons in a crystal.",
  },
  {
    term: "conduction band",
    definition:
      "The band above the gap in which electrons can move freely and carry current.",
  },
  {
    term: "dielectric",
    definition:
      "An insulating material placed between a capacitor's plates. It reduces the electric field for a given charge, which raises the stored energy.",
  },
  {
    term: "dopant",
    definition:
      "An impurity atom added to a crystal to change its carrier type and density.",
  },
  {
    term: "hole",
    definition:
      "An empty state in a filled valence band. It behaves like a particle with positive charge.",
  },
  {
    term: "pn junction",
    definition:
      "The boundary between p-type and n-type semiconductor, where a depletion layer forms. It conducts in one direction.",
  },
  {
    term: "transistor",
    definition:
      "A three-terminal device in which one signal controls a larger current. It is the basic switch of electronics.",
  },
  {
    term: "exciton",
    definition:
      "A bound pair of an electron and a hole in a crystal, which can carry energy without net charge.",
  },
  {
    term: "fermi level",
    definition:
      "The energy at which the chance of finding an electron is one half. Its position sets how a device blocks or conducts.",
  },
  {
    term: "integrated circuit",
    definition:
      "Many transistors and wires made together on one chip. Invented independently by Kilby and Noyce in 1958 to 1959.",
  },
  {
    term: "big bang",
    definition:
      "The model in which the universe expanded from a hot, dense early state. It explains expansion, light elements and the microwave background.",
  },
  {
    term: "cosmic microwave background",
    definition:
      "Microwave light released when the early universe became transparent. It has a blackbody spectrum at 2.7255 kelvin.",
  },
  {
    term: "scale factor",
    definition:
      "A number that tracks how much the universe has stretched. It equals one today.",
  },
  {
    term: "hubble constant",
    definition:
      "The ratio of recession speed to distance for distant galaxies. Its value is about 70 kilometres per second per megaparsec.",
  },
  {
    term: "cosmic inflation",
    definition:
      "A brief period of very rapid expansion in the early universe that explains flatness and uniformity.",
  },
  {
    term: "nucleosynthesis",
    definition:
      "The formation of atomic nuclei. In cosmology it means the making of hydrogen, helium and lithium in the first minutes.",
  },
  {
    term: "last scattering",
    definition:
      "The time when electrons joined nuclei and photons stopped scattering, releasing the cosmic microwave background.",
  },
  {
    term: "friedmann equation",
    definition:
      "The equation from general relativity that links the expansion rate of the universe to its energy density and curvature.",
  },
  {
    term: "critical density",
    definition:
      "The density for which the universe is spatially flat. It is about 9.2 times 10 to the minus 27 kilograms per cubic metre.",
  },
  {
    term: "observable universe",
    definition:
      "The part of the universe we can receive light from. Its present comoving radius is about 46 billion light-years.",
  },
  {
    term: "hubble tension",
    definition:
      "The disagreement between early-universe measurements of the Hubble constant near 67 and local measurements near 73.",
  },
  {
    term: "baryon asymmetry",
    definition:
      "The small excess of matter over antimatter in the universe, about one proton per billion photons.",
  },
  {
    term: "horizon problem",
    definition:
      "The puzzle that distant parts of the cosmic microwave background have almost the same temperature but were never in causal contact.",
  },
  {
    term: "dark energy",
    definition:
      "The unknown component that makes up about 68 percent of the universe and drives accelerated expansion.",
  },
  {
    term: "cosmological constant",
    definition:
      "A constant energy density with negative pressure built into general relativity. It acts like a uniform dark energy.",
  },
  {
    term: "accelerated expansion",
    definition:
      "A stage in which the scale factor grows at an increasing rate, driven by dark energy.",
  },
  {
    term: "equation of state",
    definition:
      "The relation between pressure and energy density for a component. Dark energy has a value near minus one.",
  },
  {
    term: "quintessence",
    definition:
      "A hypothetical slowly changing field that could drive dark energy.",
  },
  {
    term: "big rip",
    definition:
      "A possible fate in which dark energy grows without limit and tears apart galaxies, stars, planets and atoms.",
  },
  {
    term: "standard candle",
    definition:
      "An object of known intrinsic brightness. Comparing its apparent brightness gives its distance.",
  },
  {
    term: "type ia supernova",
    definition:
      "The thermonuclear explosion of a white dwarf. Its calibrated brightness makes it a standard candle.",
  },
  {
    term: "coincidence problem",
    definition:
      "The puzzle that matter and dark energy have similar densities today, a rare moment in cosmic history.",
  },
  {
    term: "metric expansion",
    definition:
      "The stretching of space itself with time, which carries distant galaxies apart without them moving through space.",
  },
  {
    term: "hubble law",
    definition:
      "The relation that recession speed is proportional to distance for distant galaxies, with the Hubble constant as the constant of proportionality.",
  },
  {
    term: "comoving distance",
    definition:
      "Distance between galaxies after stripping out the stretching of the universe. It stays constant as the universe expands.",
  },
  {
    term: "cosmological principle",
    definition:
      "The assumption that the universe is homogeneous and isotropic on large scales.",
  },
  {
    term: "hubble radius",
    definition:
      "The distance at which recession speed equals the speed of light in the simple Hubble law, about 14 billion light-years.",
  },
  {
    term: "peculiar velocity",
    definition:
      "The motion of a galaxy relative to the cosmic expansion, caused by local gravity.",
  },
  {
    term: "particle horizon",
    definition:
      "The boundary of the observable universe, set by how far light has travelled since the early universe.",
  },
  {
    term: "cosmic event horizon",
    definition:
      "The boundary beyond which events happening now can never send a signal that reaches us.",
  },
  {
    term: "neutrino",
    definition:
      "A nearly massless particle that interacts only through the weak force and gravity. The Sun emits huge numbers of them.",
  },
  {
    term: "main sequence",
    definition:
      "The stage in which a star fuses hydrogen in its core. Stars spend most of their lives there.",
  },
  {
    term: "stellar evolution",
    definition:
      "The sequence of changes in the structure and composition of a star over its lifetime.",
  },
  {
    term: "proton-proton chain",
    definition:
      "The fusion route that turns hydrogen into helium in stars like the Sun, releasing neutrinos and energy.",
  },
  {
    term: "cno cycle",
    definition:
      "A fusion cycle in massive stars that uses carbon, nitrogen and oxygen as catalysts to turn hydrogen into helium.",
  },
  {
    term: "triple-alpha process",
    definition:
      "The fusion of three helium nuclei into carbon-12, which occurs in red giants and heavier stars.",
  },
  {
    term: "white dwarf",
    definition:
      "The compact core left by a low-mass star, held up by electron degeneracy pressure.",
  },
  {
    term: "chandrasekhar limit",
    definition:
      "The maximum mass a white dwarf can have, about 1.4 solar masses. Above it, the star collapses.",
  },
  {
    term: "neutron star",
    definition:
      "The compact remnant of a core-collapse supernova, made mostly of neutrons and about ten kilometres across.",
  },
  {
    term: "eddington limit",
    definition:
      "The luminosity at which radiation pressure balances gravity and pushes gas outward.",
  },
  {
    term: "helioseismology",
    definition:
      "The study of sound waves inside the Sun and other stars, used to map their interiors.",
  },
  {
    term: "lithium problem",
    definition:
      "The mismatch between the lithium-7 abundance predicted by Big Bang nucleosynthesis and the lower value seen in old stars.",
  },
  {
    term: "solar abundance problem",
    definition:
      "The slight mismatch between solar models using modern low heavy-element abundances and helioseismic measurements.",
  },
  {
    term: "multiverse",
    definition:
      "A collection of many universes or regions with different properties. Several theories imply one, but none has direct evidence.",
  },
  {
    term: "many-worlds interpretation",
    definition:
      "A reading of quantum mechanics in which the wavefunction never collapses and every outcome exists in a branch.",
  },
  {
    term: "eternal inflation",
    definition:
      "A form of inflation that never ends globally, while local regions stop expanding and form bubble universes.",
  },
  {
    term: "bubble universe",
    definition:
      "A region where inflation has ended and a hot Big Bang has begun, sitting inside a larger inflating space.",
  },
  {
    term: "string landscape",
    definition:
      "The enormous set of possible vacuum states in string theory, each with different low-energy laws.",
  },
  {
    term: "anthropic principle",
    definition:
      "The idea that observed features of the universe must be compatible with the existence of observers.",
  },
  {
    term: "measure problem",
    definition:
      "The difficulty of assigning finite probabilities in an infinite multiverse, since different counting schemes give different answers.",
  },
  {
    term: "boltzmann brain",
    definition:
      "A self-aware brain formed by a random fluctuation. Some infinite-universe scenarios predict far too many of them.",
  },
  {
    term: "fine-tuning",
    definition:
      "The observation that some physical parameters must lie in a narrow range for structure and observers to exist.",
  },
  {
    term: "ideal gas",
    definition:
      "A model gas in which particles interact only through collisions. Its pressure, volume and temperature satisfy a simple relation.",
  },
  {
    term: "expansion of the universe",
    definition:
      "The stretching of space with time, measured by the recession of distant galaxies and their redshift.",
  },
  {
    term: "boundary condition",
    definition:
      "A rule a field must obey at a surface or edge, such as the electric field vanishing at a perfect conductor.",
  },
  {
    term: "cosmological constant problem",
    definition:
      "The puzzle that the measured vacuum energy density is about 120 orders of magnitude smaller than a naive quantum field theory estimate.",
  },
  {
    term: "dispersion force",
    definition:
      "A weak attraction between neutral atoms or molecules caused by shifting electron clouds, including the van der Waals and Casimir-Polder forces.",
  },
  {
    term: "einstein-podolsky-rosen state",
    definition:
      "A two-particle state with perfect correlations in position and momentum, used in the 1935 EPR argument.",
  },
  {
    term: "electromagnetic field",
    definition:
      "The field that carries electric and magnetic forces, whose quantum is the photon.",
  },
  {
    term: "epr paradox",
    definition:
      "The 1935 argument by Einstein, Podolsky and Rosen that quantum mechanics cannot be a complete description because entangled particles seem to have definite values without being measured.",
  },
  {
    term: "exodus of kashmiri pandits",
    definition:
      "The departure of most Kashmiri Pandits from the valley in 1989 to 1990 during armed conflict, often described as a forced migration.",
  },
  {
    term: "hawking temperature",
    definition:
      "The temperature of the thermal radiation a black hole is predicted to emit, inversely proportional to its mass.",
  },
  {
    term: "kashmir shaivism",
    definition:
      "A school of Hindu tantric philosophy centred in Kashmir, known for its non-dual teaching that the individual self and the divine are one.",
  },
  {
    term: "kashmiri language",
    definition:
      "An Indo-Aryan language spoken mainly in the Kashmir Valley, written in Perso-Arabic, Devanagari and historically Sharada script.",
  },
  {
    term: "kashmiri sufism",
    definition:
      "The devotional Islamic tradition of Kashmir, shaped by travelling orders and by the local Rishi order.",
  },
  {
    term: "kashmiriyat",
    definition:
      "A term for the shared culture and identity of Kashmiris across religious lines, popularised in the twentieth century.",
  },
  {
    term: "lal ded",
    definition:
      "A fourteenth-century Kashmiri woman mystic, also called Lalleswari, whose verses are honoured by Shaivites and Muslims.",
  },
  {
    term: "local hidden-variable",
    definition:
      "A theory in which each particle carries definite properties and measurement outcomes depend only on those properties and local settings.",
  },
  {
    term: "magnetic monopole",
    definition:
      "A hypothetical isolated magnetic north or south pole. Dirac showed that its existence would explain why electric charge is quantised.",
  },
  {
    term: "nund rishi",
    definition:
      "Sheikh Noor-ud-din Noorani, a fourteenth-century Kashmiri saint who founded the Rishi order and wrote poetry in Kashmiri.",
  },
  {
    term: "perso-arabic script",
    definition:
      "The Arabic-derived script adapted for Persian and Urdu, and the usual script for modern Kashmiri.",
  },
  {
    term: "quantum zeno effect",
    definition:
      "The suppression of a quantum transition by frequent measurements that repeatedly project the system back onto its initial state.",
  },
  {
    term: "rindler horizon",
    definition:
      "The boundary in spacetime beyond which a uniformly accelerating observer can never receive signals.",
  },
  {
    term: "rishi",
    definition:
      "A sage in the Vedic tradition; in Kashmir, a member of the Muslim ascetic order founded by Nund Rishi.",
  },
  {
    term: "rishi order",
    definition:
      "A Kashmiri Sufi order of ascetics who wrote in Kashmiri and lived close to the countryside.",
  },
  {
    term: "sharada script",
    definition:
      "An ancient script of Kashmir and the northwest, used for Sanskrit and Kashmiri and added to Unicode in 2012.",
  },
  {
    term: "sufism",
    definition:
      "The inward, devotional stream of Islam, organised in orders and centred on the remembrance of God and the master-disciple bond.",
  },
  {
    term: "thermal bath",
    definition:
      "A surrounding system at a fixed temperature that exchanges energy with a smaller system and gives it a thermal distribution.",
  },
  {
    term: "uncertainty principle",
    definition:
      "The rule that certain pairs of quantities, such as position and momentum, cannot both have sharp values at the same time.",
  },
  {
    term: "unruh effect",
    definition:
      "The prediction that a uniformly accelerating observer sees the quantum vacuum as a warm bath of particles at a temperature proportional to the acceleration.",
  },
  {
    term: "urs",
    definition:
      "The death anniversary of a Sufi saint, observed with prayer, poetry and shared food at the shrine.",
  },
  {
    term: "vector potential",
    definition:
      "The magnetic vector field whose curl gives the magnetic field. Quantum particles respond to it directly through a phase.",
  },
  {
    term: "watched pot paradox",
    definition:
      "A common name for the quantum zeno effect, from the saying that a watched pot never boils.",
  },
  {
    term: "scanning tunnelling microscope",
    definition:
      "An instrument that scans a sharp metal tip a nanometre above a surface and measures the tunnelling current to map atoms.",
  },
  {
    term: "background independence",
    definition:
      "The demand that a theory of quantum gravity should not assume a fixed background geometry. The geometry itself is part of the quantum system, so there is no external stage on which particles move.",
  },
  {
    term: "bekenstein bound",
    definition:
      "An upper limit on the information that can fit in a region of radius R and total energy E, at most about 2 pi R E divided by hbar c ln 2 bits. The bound comes from black hole thermodynamics and does not depend on the details of the system.",
  },
  {
    term: "bekenstein-hawking entropy",
    definition:
      "The entropy of a black hole, equal to k times the horizon area divided by four times the Planck area. It grew from Bekenstein guess and Hawking calculation, and it led to the holographic principle.",
  },
  {
    term: "bit",
    definition:
      "The basic unit of information, equal to the choice between two equally likely alternatives. Erasing one bit in a memory at temperature T must release at least k T ln 2 of heat.",
  },
  {
    term: "black hole information paradox",
    definition:
      "The clash between Hawking result that black hole radiation seems purely thermal and the quantum rule that information is never destroyed. The fate of information that falls into a black hole is still debated.",
  },
  {
    term: "boltzmann constant",
    definition:
      "The number k = 1.381 times 10^-23 joules per kelvin that converts temperature into energy per microscopic degree of freedom. It appears in entropy, in the Landauer cost and in the ideal gas law.",
  },
  {
    term: "bounce solution",
    definition:
      "A special solution of the equations of motion in imaginary time that describes the most likely path by which a field tunnels through a barrier. Its action appears in the exponential of the decay rate.",
  },
  {
    term: "bubble nucleation",
    definition:
      "The birth of a small region of a lower-energy phase inside a metastable one. Above a critical size the bubble keeps growing, and in a false vacuum it expands at nearly the speed of light.",
  },
  {
    term: "canonical quantum gravity",
    definition:
      "The approach that splits spacetime into space and time, treats the spatial geometry as the dynamical variable and imposes the Hamiltonian and momentum constraints as operator conditions on the quantum state.",
  },
  {
    term: "decoherent histories",
    definition:
      "A way to describe quantum mechanics as sets of histories that can be assigned probabilities without a single measurement event. Developed by Griffiths, Omnes, Gell-Mann and Hartle, it is used in quantum cosmology.",
  },
  {
    term: "electroweak symmetry",
    definition:
      "The unified symmetry that relates electromagnetism and the weak force at energies above about 100 gigaelectronvolts. It is hidden at low energies when the Higgs field takes its vacuum value.",
  },
  {
    term: "environment-induced superselection",
    definition:
      "The process by which contact with a large environment picks out certain stable quantum states, the pointer states, and suppresses interference between them. Also called einselection.",
  },
  {
    term: "false vacuum",
    definition:
      "A local minimum of a field potential that looks empty and stable but has higher energy than a deeper minimum elsewhere. Our universe might sit in one, though no decay has been observed.",
  },
  {
    term: "higgs field",
    definition:
      "The field that fills all of space with a nonzero value in the vacuum and gives mass to the W and Z bosons and, through Yukawa couplings, to quarks and charged leptons. Ripples in it are Higgs bosons.",
  },
  {
    term: "higgs mechanism",
    definition:
      "The process by which a gauge field acquires mass when a charged scalar field takes a nonzero value in the vacuum. It explains the short range of the weak force while keeping the photon massless.",
  },
  {
    term: "landauer limit",
    definition:
      "The minimum heat released when one bit is erased, equal to k T ln 2. At room temperature it is about 2.8 times 10^-21 joules per bit.",
  },
  {
    term: "landauer principle",
    definition:
      "The rule that logically irreversible erasure of one bit must increase the entropy of the surroundings by at least k ln 2, releasing at least k T ln 2 of heat at temperature T.",
  },
  {
    term: "logical irreversibility",
    definition:
      "A computing step that loses information about the input, such as resetting a bit to zero or mapping two inputs to one output. Such a step cannot be undone from its output alone.",
  },
  {
    term: "maxwell demon",
    definition:
      "A thought experiment by James Clerk Maxwell in which a tiny being sorts fast and slow molecules through a door, apparently breaking the second law of thermodynamics. The resolution is that storing and erasing information costs energy.",
  },
  {
    term: "measurement problem",
    definition:
      "The puzzle of how a quantum superposition becomes one definite outcome when measured, and why the outcomes follow the Born rule. Decoherence explains the loss of interference but not the selection of one result.",
  },
  {
    term: "minisuperspace",
    definition:
      "A simplified, highly symmetric subset of the infinite-dimensional space of spatial geometries, used to solve the Wheeler-DeWitt equation in quantum cosmology. The name comes from Wheeler word superspace.",
  },
  {
    term: "pointer state",
    definition:
      "A quantum state that survives contact with the environment and looks classical, like the reading of a pointer. Environment-induced superselection picks these states as the robust basis of everyday physics.",
  },
  {
    term: "problem of time",
    definition:
      "The puzzle that the Wheeler-DeWitt equation contains no time coordinate, so time must emerge from relations inside the quantum state rather than flow as an external parameter.",
  },
  {
    term: "relative state",
    definition:
      "Everett term for the state of a subsystem conditioned on the state of an observer in a branch of the universal wavefunction. It lets the theory speak of definite outcomes without a collapse postulate.",
  },
  {
    term: "reversible computing",
    definition:
      "Computing that keeps enough information to undo every step, so no logical bit needs to be erased. In principle it can avoid the Landauer heat cost, at the price of extra memory and slower operation.",
  },
  {
    term: "second law of thermodynamics",
    definition:
      "The rule that the total entropy of an isolated system never decreases. It gives the arrow of time and forces erasure, cooling and other real processes to dump entropy somewhere.",
  },
  {
    term: "spontaneous symmetry breaking",
    definition:
      "When a system whose equations are symmetric settles into a state that is not, because the lowest-energy state comes in several equivalent choices. The Higgs field settling on a point of its valley is an example.",
  },
  {
    term: "spin foam",
    definition:
      "A two-dimensional complex of faces and edges that represents the history of a spin network in loop quantum gravity. Summing over spin foams gives a background-independent path integral for quantum gravity.",
  },
  {
    term: "spin network",
    definition:
      "A graph whose edges carry spin labels and whose nodes carry rules for combining them, representing a quantum state of space in loop quantum gravity. Area and volume come in discrete units on such networks.",
  },
  {
    term: "vacuum decay",
    definition:
      "The quantum tunnelling of a false vacuum into a lower-energy true vacuum through the formation and growth of a bubble. Inside the bubble the laws of particle physics would differ.",
  },
  {
    term: "vacuum energy",
    definition:
      "The energy density of empty space in its lowest quantum state, produced by zero-point fluctuations of all fields. Cosmology measures a tiny positive value, far below naive field-theory estimates.",
  },
  {
    term: "wheeler-dewitt equation",
    definition:
      "An equation for the quantum state of the whole universe that sets the Hamiltonian constraint operator to zero on the wavefunction. It contains no time coordinate, which leads to the problem of time.",
  },
  {
    term: "wavefunction of the universe",
    definition:
      "The quantum state of the whole universe in quantum cosmology, a functional of the spatial geometry and matter fields. The Wheeler-DeWitt equation constrains it without giving it a time coordinate.",
  },
  {
    term: "asymptotic safety",
    definition:
      "A proposal that gravity is well behaved at high energies because its couplings flow to a fixed point under renormalisation, leaving a finite set of parameters to predict.",
  },
  {
    term: "black hole complementarity",
    definition:
      "The idea of t Hooft and Susskind that an outside observer and an infalling observer describe the same black hole in complementary ways, so no single observer sees a violation of quantum mechanics.",
  },
  {
    term: "causal dynamical triangulation",
    definition:
      "A quantum gravity approach that approximates spacetime by causal triangulations of tiny simplices and sums over all allowed gluings. Simulations produce a four-dimensional de Sitter-like geometry.",
  },
  {
    term: "cosmic censorship",
    definition:
      "The conjecture that singularities formed in gravitational collapse are always hidden behind an event horizon, so no naked singularity can send unpredictable signals to the outside.",
  },
  {
    term: "cosmic neutrino background",
    definition:
      "The sea of relic neutrinos and antineutrinos left over from the early universe, about 336 per cubic centimetre with a temperature of 1.95 kelvin. It has not been detected directly.",
  },
  {
    term: "critical collapse",
    definition:
      "The behaviour of gravitational collapse tuned to the threshold between dispersal and black hole formation, where self-similar scaling appears and a naked singularity can form at the exact critical point.",
  },
  {
    term: "dirac quantization condition",
    definition:
      "The rule that the product of electric and magnetic charge must be a half-integer multiple of hbar in suitable units, so that the Dirac string stays unobservable in quantum mechanics.",
  },
  {
    term: "dirac string",
    definition:
      "A singular line of magnetic flux that runs from a Dirac monopole to infinity in the vector potential description. If the string carries an integer number of flux quanta, it cannot be detected.",
  },
  {
    term: "einstein-rosen bridge",
    definition:
      "A solution of general relativity that connects two regions of spacetime through a throat, also called a wormhole. It collapses too fast for ordinary signals to cross.",
  },
  {
    term: "electric charge",
    definition:
      "The property that makes particles attract or repel through the electromagnetic force, quantised in units of the electron charge. Its quantisation motivates the search for magnetic monopoles.",
  },
  {
    term: "emergent spacetime",
    definition:
      "The idea that space and time are not fundamental but arise from the entanglement structure of more basic quantum degrees of freedom.",
  },
  {
    term: "entanglement entropy",
    definition:
      "A measure of how much a quantum subsystem is entangled with the rest of a system, equal to the von Neumann entropy of its reduced density matrix.",
  },
  {
    term: "er = epr",
    definition:
      "The conjecture of Maldacena and Susskind that an entangled pair of black holes is connected by a wormhole, and that entanglement and wormhole geometry are two descriptions of the same thing.",
  },
  {
    term: "firewall paradox",
    definition:
      "The conflict, found by Almheiri, Marolf, Polchinski and Sully, between unitarity, a smooth horizon and monogamy of entanglement. It suggests a high-energy firewall may form at the horizon.",
  },
  {
    term: "grand unified theory",
    definition:
      "A theory that unifies the strong, weak and electromagnetic forces in one gauge group at high energy. It predicts magnetic monopoles and proton decay.",
  },
  {
    term: "hoop conjecture",
    definition:
      "The criterion of Thorne that a mass forms a black hole when it is compressed inside a hoop whose circumference is about four pi G M divided by c squared.",
  },
  {
    term: "kerr black hole",
    definition:
      "The exact solution of general relativity for a rotating black hole, with an inner horizon, an ergosphere and a ring-shaped singularity.",
  },
  {
    term: "lattice gravity",
    definition:
      "The approximation of spacetime by a discrete grid of simplices, with curvature encoded on the hinges, used to simulate quantum gravity.",
  },
  {
    term: "logical qubit",
    definition:
      "A qubit encoded in the correlations of many physical qubits so that local errors are corrected. Its error rate falls as the code size grows below threshold.",
  },
  {
    term: "magnetic charge",
    definition:
      "A quantity that would act as the source of a magnetic field in the same way electric charge sources an electric field. No fundamental particle with magnetic charge has been found.",
  },
  {
    term: "monogamy of entanglement",
    definition:
      "The rule that if two systems are maximally entangled with each other, neither can be entangled with a third system at the same time.",
  },
  {
    term: "naked singularity",
    definition:
      "A singularity of spacetime that is not hidden behind an event horizon, so light from it can reach distant observers.",
  },
  {
    term: "neutrino oscillation",
    definition:
      "The changing of a neutrino from one flavour to another as it travels, which requires neutrinos to have mass and different mass states to interfere.",
  },
  {
    term: "page curve",
    definition:
      "The expected rise and fall of the entropy of Hawking radiation as a black hole evaporates, rising until the Page time and then falling as unitarity requires.",
  },
  {
    term: "path integral",
    definition:
      "The sum over all possible histories of a system, each weighted by a phase from its action. Feynman introduced it for quantum mechanics, and it is used for quantum gravity.",
  },
  {
    term: "pauli operator",
    definition:
      "One of the four matrices that act on a single qubit: the identity, the bit flip X, the phase flip Z and their product Y. Any single-qubit error is a combination of these.",
  },
  {
    term: "planck epoch",
    definition:
      "The first 5.39 times 10^-44 seconds of the universe, when temperatures were of order 10^32 kelvin and a theory of quantum gravity is needed.",
  },
  {
    term: "planck time",
    definition:
      "The time it takes light to cross the Planck length, the square root of hbar G divided by c to the fifth, about 5.39 times 10^-44 seconds. It is the smallest time interval with a physical meaning in current theory.",
  },
  {
    term: "proton decay",
    definition:
      "The hypothetical decay of a proton into lighter particles, predicted by many grand unified theories. Searches have found no confirmed event.",
  },
  {
    term: "quantum foam",
    definition:
      "The picture of Wheeler that spacetime at the Planck scale bubbles and fluctuates, with tiny wormholes and topology changes. It is a heuristic, not a derived result.",
  },
  {
    term: "relic neutrino",
    definition:
      "A neutrino left over from the early universe, decoupled about one second after the big bang. Relic neutrinos form the cosmic neutrino background.",
  },
  {
    term: "spectral dimension",
    definition:
      "A dimension inferred from how a random walk or diffusion process spreads on a geometry, defined so that it equals the usual dimension in flat space. In several quantum gravity models it drops from four to two at short distances.",
  },
  {
    term: "stabiliser code",
    definition:
      "A quantum error-correcting code defined by a set of commuting Pauli checks, called stabilisers. The code space is the joint state that each check leaves unchanged.",
  },
  {
    term: "sterile neutrino",
    definition:
      "A hypothetical neutrino that does not interact through the weak force and mixes with the active neutrinos. It could change early-universe cosmology.",
  },
  {
    term: "surface code",
    definition:
      "A two-dimensional quantum error-correcting code on a square grid, with a logical qubit protected by its distance. It is the leading candidate for fault-tolerant hardware.",
  },
  {
    term: "t hooft-polyakov monopole",
    definition:
      "A smooth, finite-energy magnetic monopole solution that appears in non-Abelian gauge theories when a larger group breaks to one containing electromagnetism.",
  },
  {
    term: "tensor network",
    definition:
      "A collection of tensors connected by shared indices, used to represent quantum many-body states efficiently. Networks with hyperbolic geometry resemble holographic spacetime.",
  },
  {
    term: "threshold theorem",
    definition:
      "The result that below a critical physical error rate, adding qubits and using fault-tolerant codes makes the logical error rate arbitrarily small.",
  },
  {
    term: "topological qubit",
    definition:
      "A qubit stored in global, topological properties of a system, so that local noise cannot change it. Proposed realisations use anyons or Majorana modes.",
  },
  {
    term: "toric code",
    definition:
      "The model of Kitaev for a quantum code on a square lattice on a torus, with qubit degrees of freedom on edges and checks around plaquettes and vertices. Logical information lives in loops wrapping the torus.",
  },
  {
    term: "cashmere wool",
    definition:
      "The fine undercoat fibre of cashmere goats, named after Kashmir where the trade began. Good cashmere fibres are around 14 to 19 micrometres thick.",
  },
  {
    term: "chakri",
    definition:
      "A Kashmiri folk music genre in which a lead singer and chorus trade lines over a returning refrain, accompanied by instruments such as the sarangi and tabla.",
  },
  {
    term: "changthangi goat",
    definition:
      "The hardy goat of the Changthang plateau in Ladakh whose fine undercoat, pashm, is the raw material of pashmina.",
  },
  {
    term: "deodar",
    definition:
      "The Himalayan cedar, Cedrus deodara, a tall conifer whose fragrant, durable wood was the main timber of Kashmiri houses and shrines.",
  },
  {
    term: "dhajji dewari",
    definition:
      "A traditional Kashmiri earthquake-resistant wall system of timber framing with brick or stone infill in small panels, often compared to a patchwork quilt.",
  },
  {
    term: "displaced person",
    definition:
      "A person forced to leave their home by conflict, disaster or persecution. Kashmiri Pandit migrants are still registered under this category in India.",
  },
  {
    term: "general relativity",
    definition:
      "Einstein theory of gravity, published in 1915, in which mass and energy curve spacetime and free bodies follow the curved paths.",
  },
  {
    term: "geographical indication",
    definition:
      "A legal label that identifies a product as coming from a particular region and having qualities linked to that origin, such as Kashmir Pashmina.",
  },
  {
    term: "guru",
    definition:
      "A teacher or spiritual guide who transmits knowledge and practice to a student, central to many Indian religious traditions.",
  },
  {
    term: "gushtaba",
    definition:
      "A Kashmiri dish of pounded mutton meatballs simmered in a yoghurt gravy, served near the end of a wazwan.",
  },
  {
    term: "habba khatoon",
    definition:
      "A sixteenth-century Kashmiri poet, known as the nightingale of Kashmir, whose love lyrics are still sung in the valley.",
  },
  {
    term: "jamawar",
    definition:
      "A shawl style in which the whole surface is covered with a dense woven pattern, rather than a plain field with a decorated border.",
  },
  {
    term: "jonaraja",
    definition:
      "A fifteenth-century Kashmiri historian who continued Kalhana Rajatarangini, covering the early Sultan period in Sanskrit verse.",
  },
  {
    term: "kahwa",
    definition:
      "A Kashmiri green tea brewed with saffron, cardamom, cinnamon and almonds, traditionally served from a samovar.",
  },
  {
    term: "kalhana",
    definition:
      "The twelfth-century Kashmiri author of the Rajatarangini, a Sanskrit verse chronicle of the kings of Kashmir.",
  },
  {
    term: "kani shawl",
    definition:
      "A Kashmiri shawl woven as a twill tapestry on a loom using small coloured spools called kanis, so the pattern is part of the weave.",
  },
  {
    term: "kashmiri literature",
    definition:
      "Writing in the Kashmiri language, from the medieval vakhs and songs to modern poetry, fiction and drama.",
  },
  {
    term: "kashmiri pandits",
    definition:
      "The Hindu brahmin community of the Kashmir valley, with a long history in the region and a large diaspora since the displacement of 1990.",
  },
  {
    term: "khanqah",
    definition:
      "A lodge or gathering place of a Sufi order, where devotees meet for prayer, recitation and music.",
  },
  {
    term: "khatamband",
    definition:
      "A Kashmiri ceiling of interlocking wooden panels fitted without nails, usually forming star and polygon patterns.",
  },
  {
    term: "ladishah",
    definition:
      "A Kashmiri satirical ballad form performed by a wandering singer who comments on society, officials and daily life.",
  },
  {
    term: "mantra",
    definition:
      "A sacred phrase or sound repeated in meditation or ritual, often understood as a concentrated form of a deity or truth.",
  },
  {
    term: "migrant camp",
    definition:
      "A settlement set up to house displaced people. Many Kashmiri Pandit families lived for decades in camps and colonies in Jammu.",
  },
  {
    term: "naqashi",
    definition:
      "The Kashmiri craft of carving and painting ornament on wood, walls and objects, with floral and geometric motifs.",
  },
  {
    term: "nilamata purana",
    definition:
      "An old Sanskrit text on the sacred geography, festivals and customs of Kashmir, used by Kalhana and later writers.",
  },
  {
    term: "papier-mache",
    definition:
      "A Kashmiri craft of moulded paper pulp painted with lacquer and fine floral designs, used for boxes, trays and vases.",
  },
  {
    term: "pashmina",
    definition:
      "A fine Kashmiri shawl and the wool from which it is woven, made from the undercoat of the Changthangi goat.",
  },
  {
    term: "pratyabhijna",
    definition:
      "The recognition school of Kashmir Shaivism, associated with Utpaladeva and Abhinavagupta, which teaches that the self is Shiva and liberation is recognising this.",
  },
  {
    term: "rajatarangini",
    definition:
      "The river of kings, a Sanskrit chronicle of Kashmiri history written by Kalhana in the twelfth century.",
  },
  {
    term: "rista",
    definition:
      "A Kashmiri dish of pounded mutton meatballs cooked in a red spiced gravy, part of the wazwan.",
  },
  {
    term: "rogan josh",
    definition:
      "A Kashmiri mutton curry with a deep red colour from Kashmiri chilli and ratanjot, flavoured with fennel and ginger.",
  },
  {
    term: "rouf",
    definition:
      "A Kashmiri song and line dance performed by women at spring festivals and Eid.",
  },
  {
    term: "santoor",
    definition:
      "A hammered dulcimer with many strings, played with light wooden hammers and central to the classical Sufi music of Kashmir.",
  },
  {
    term: "shakti",
    definition:
      "The power or energy of consciousness in Shaiva philosophy, often personified as the goddess and understood as the active face of Shiva.",
  },
  {
    term: "shiva",
    definition:
      "In Shaivism, the supreme consciousness that is the ground of the universe. In Kashmir Shaivism, Shiva is pure awareness and freedom.",
  },
  {
    term: "sozni",
    definition:
      "Fine needle embroidery worked onto Kashmiri shawls, often in patterns visible on both sides.",
  },
  {
    term: "spanda",
    definition:
      "The subtle pulsation or vibration of consciousness in Kashmir Shaivism, by which awareness manifests the world and returns to itself.",
  },
  {
    term: "sufiana mausiqi",
    definition:
      "The classical Sufi music of Kashmir, based on ragas and set to mystical poetry, typically performed with the santoor and saz.",
  },
  {
    term: "tabak maaz",
    definition:
      "A Kashmiri dish of mutton ribs braised in milk and spices and then fried until crisp.",
  },
  {
    term: "taranga",
    definition:
      "A wave or section. Kalhana Rajatarangini is divided into eight tarangas.",
  },
  {
    term: "tattva",
    definition:
      "A level or principle of reality in Indian philosophy. Kashmir Shaivism counts thirty-six tattvas from pure consciousness to the gross elements.",
  },
  {
    term: "trami",
    definition:
      "The large brass or copper plate on which a wazwan is served, shared by four diners.",
  },
  {
    term: "trika",
    definition:
      "The threefold system of Kashmir Shaivism, grouping Shiva, Shakti and the individual self into one non-dual reality.",
  },
  {
    term: "unimodular gravity",
    definition:
      "A modification of general relativity in which the volume element is fixed, so the cosmological constant appears as an integration constant rather than a parameter of the action.",
  },
  {
    term: "vakh",
    definition:
      "A short verse or saying in Kashmiri, especially one attributed to Lal Ded.",
  },
  {
    term: "wanvun",
    definition:
      "Kashmiri wedding songs sung by women, often in call and response, with blessings and jokes for the couple.",
  },
  {
    term: "waza",
    definition:
      "A hereditary Kashmiri cook who prepares the wazwan and passes the craft through apprenticeship in the family.",
  },
  {
    term: "wazwan",
    definition:
      "The ceremonial Kashmiri banquet of many mutton dishes, cooked by wazas and served on shared plates at weddings and festivals.",
  },
  {
    term: "amarnath",
    definition:
      "The cave shrine of Shiva in the mountains of Jammu and Kashmir, at about 3,900 metres, where an ice lingam forms each summer and draws a large annual pilgrimage.",
  },
  {
    term: "bukhari",
    definition:
      "A metal stove used for heating rooms in Kashmir, burning wood or other fuel and often fitted with a pipe to carry smoke outside.",
  },
  {
    term: "charcoal",
    definition:
      "Carbonised wood burned as fuel. A hundred grams of charcoal holds about 3 megajoules of energy and can warm a kangri for most of a day.",
  },
  {
    term: "chhari",
    definition:
      "A decorated staff or mace carried in procession. The Chhari Mubarak is taken each year from Srinagar to the Amarnath cave.",
  },
  {
    term: "chillai kalan",
    definition:
      "The forty coldest days of the Kashmiri winter, beginning around 21 December, followed by chillai khurd and chillai bachha.",
  },
  {
    term: "ice linga",
    definition:
      "The pillar of ice that forms in the Amarnath cave in summer and is worshipped as a form of Shiva. Its height changes with the lunar cycle.",
  },
  {
    term: "kangri",
    definition:
      "A portable Kashmiri heater made of a clay firepot of charcoal inside a woven wicker basket, carried under a pheran in winter.",
  },
  {
    term: "pheran",
    definition:
      "A loose, long woollen cloak worn in Kashmir in winter, large enough to cover a kangri held under the arm.",
  },
  {
    term: "shrine board",
    definition:
      "The Shri Amarnathji Shrine Board, created in 2000 to manage the Amarnath cave, the pilgrimage routes and the annual yatra.",
  },
  {
    term: "wicker",
    definition:
      "Flexible twigs woven into baskets and frames. Kashmiri wickerwork is used to make kangri baskets and many household items.",
  },
  {
    term: "yatra",
    definition:
      "A pilgrimage to a sacred place. The Amarnath Yatra is the annual summer pilgrimage to the ice lingam in the cave.",
  },
  {
    term: "anosognosia",
    definition:
      "Lack of awareness or denial of a neurological deficit, such as neglect after a stroke on the right side of the brain.",
  },
  {
    term: "anterior cingulate cortex",
    definition:
      "Medial frontal cortex region involved in conflict monitoring, error detection, pain and motivation.",
  },
  {
    term: "attentional capture",
    definition:
      "Automatic grabbing of attention by a salient stimulus, often against the goals of the current task.",
  },
  {
    term: "automaticity",
    definition:
      "Quality of a well-practised skill that runs quickly, with little effort and little conscious control.",
  },
  {
    term: "bayesian inference",
    definition:
      "Updating probability estimates by combining prior beliefs with new evidence using Bayes theorem.",
  },
  {
    term: "binding problem",
    definition:
      "The question of how the brain combines separately processed features such as colour, shape and motion into unified objects.",
  },
  {
    term: "blind field",
    definition:
      "Part of the visual field where a patient reports no conscious vision after damage to visual pathways.",
  },
  {
    term: "blindsight",
    definition:
      "Ability of some patients with visual cortex damage to respond above chance to stimuli in a blind field without reporting awareness.",
  },
  {
    term: "body ownership",
    definition:
      "Sense that a body part or the whole body belongs to oneself, built from vision, touch, position sense and prediction.",
  },
  {
    term: "bottom-up processing",
    definition:
      "Processing driven mainly by incoming sensory data rather than by expectations from higher levels.",
  },
  {
    term: "change blindness",
    definition:
      "Failure to notice a change between two views of a scene, especially when a blink, cut or blank hides the change.",
  },
  {
    term: "change detection",
    definition:
      "Finding a difference between successive views or between memory and current input; used as an experimental task.",
  },
  {
    term: "cognitive conflict",
    definition:
      "Competition between incompatible response tendencies or task rules, as in the Stroop task.",
  },
  {
    term: "contralesional",
    definition:
      "On the side of space or the body opposite a brain lesion.",
  },
  {
    term: "dorsal stream",
    definition:
      "Visual pathway from the primary visual cortex toward the parietal lobe, linked to spatial location and visually guided action.",
  },
  {
    term: "dual-task",
    definition:
      "Performing two tasks at once; interference between them reveals limits of attention and control.",
  },
  {
    term: "extinction",
    definition:
      "In neurological testing, failure to report a stimulus on one side when stimuli appear on both sides at once.",
  },
  {
    term: "feature integration theory",
    definition:
      "Treisman and Gelade model in which features are registered in parallel and focused attention binds them into objects.",
  },
  {
    term: "flicker paradigm",
    definition:
      "Change blindness method that alternates two versions of a scene separated by a brief blank display.",
  },
  {
    term: "forced-choice",
    definition:
      "Task in which a participant must pick one of the offered options even when unsure; used to measure sensitivity without awareness.",
  },
  {
    term: "free energy principle",
    definition:
      "Framework in which living systems minimise a bound on surprise by updating predictions or by acting on the world.",
  },
  {
    term: "generative model",
    definition:
      "Internal model that can produce predictions of sensory input from hidden causes.",
  },
  {
    term: "gorilla experiment",
    definition:
      "Simons and Chabris study in which many viewers counting passes missed a person in a gorilla suit walking through the scene.",
  },
  {
    term: "hemianopia",
    definition:
      "Loss of vision in half of the visual field, usually from damage to the visual pathway on one side.",
  },
  {
    term: "hemispatial neglect",
    definition:
      "Attention disorder after brain injury, usually in the right parietal lobe, in which the side of space opposite the lesion is ignored.",
  },
  {
    term: "iconic memory",
    definition:
      "Brief, high-capacity visual store that fades within about a second.",
  },
  {
    term: "illusory conjunction",
    definition:
      "Incorrect combination of features from different objects, such as a red circle and green triangle swapped, when attention is limited.",
  },
  {
    term: "inattentional blindness",
    definition:
      "Failure to notice an unexpected object in view when attention is absorbed by another task.",
  },
  {
    term: "ipsilesional",
    definition:
      "On the same side as a brain lesion.",
  },
  {
    term: "lateral geniculate nucleus",
    definition:
      "Thalamic relay that receives signals from the retina and sends them to the primary visual cortex.",
  },
  {
    term: "line bisection",
    definition:
      "Test in which a person marks the midpoint of a line; neglect shifts marks toward the side of space that is attended.",
  },
  {
    term: "mcgurk effect",
    definition:
      "Change in heard speech caused by seeing lip movements, such as hearing da when the audio is ba and the video is ga.",
  },
  {
    term: "multisensory integration",
    definition:
      "Combining signals from different senses into one percept, weighted by reliability and timing.",
  },
  {
    term: "neural synchrony",
    definition:
      "Coordinated timing of firing across neurons; proposed as one way to bind features of the same object.",
  },
  {
    term: "neuron",
    definition:
      "Nerve cell that transmits electrical and chemical signals through the nervous system.",
  },
  {
    term: "parietal lobe",
    definition:
      "Lobe at the top rear of each hemisphere, involved in spatial attention, body representation, touch and action.",
  },
  {
    term: "perceptual load",
    definition:
      "Amount of processing capacity demanded by the current task; high load leaves less capacity for irrelevant stimuli.",
  },
  {
    term: "phoneme",
    definition:
      "Smallest sound unit that distinguishes words in a language, such as the difference between b and p.",
  },
  {
    term: "pop-out",
    definition:
      "Rapid detection of a target defined by a single distinctive feature among distractors, with little effect of set size.",
  },
  {
    term: "prediction error",
    definition:
      "Difference between predicted sensory input and actual input; in predictive coding it is the signal sent upward for learning.",
  },
  {
    term: "predictive coding",
    definition:
      "Theory that the cortex sends predictions downward and passes prediction errors upward, perceiving by correcting a generative model.",
  },
  {
    term: "prefrontal cortex",
    definition:
      "Front part of the cerebral cortex involved in planning, working memory and cognitive control.",
  },
  {
    term: "primary visual cortex",
    definition:
      "First cortical area to receive visual signals from the thalamus; also called V1 or striate cortex.",
  },
  {
    term: "prior",
    definition:
      "Belief about the probability of a state before new evidence is taken into account.",
  },
  {
    term: "proprioception",
    definition:
      "Sense of the position, movement and force of body parts, supplied by receptors in muscles, joints and skin.",
  },
  {
    term: "receptive field",
    definition:
      "Region of sensory space that changes the firing of a particular neuron.",
  },
  {
    term: "response time",
    definition:
      "Time from a stimulus to a response, a basic measure of processing speed and task difficulty.",
  },
  {
    term: "retina",
    definition:
      "Light-sensitive layer at the back of the eye that turns light into nerve signals.",
  },
  {
    term: "rubber hand illusion",
    definition:
      "Illusion in which synchronous touch on a visible fake hand and a hidden real hand makes the fake hand feel owned.",
  },
  {
    term: "saccade",
    definition:
      "Quick jump of the eye between fixation points; vision is largely suppressed during the jump.",
  },
  {
    term: "selective attention",
    definition:
      "Process of focusing on some stimuli or features while filtering out others.",
  },
  {
    term: "somatosensory cortex",
    definition:
      "Cortical area that processes touch, pressure, temperature and body position.",
  },
  {
    term: "spatial neglect",
    definition:
      "Another name for hemispatial neglect, a bias that leaves one side of space unattended after brain injury.",
  },
  {
    term: "speech perception",
    definition:
      "Process of turning acoustic and visual speech signals into recognised sounds, words and meaning.",
  },
  {
    term: "striate cortex",
    definition:
      "Primary visual cortex, named for the striped appearance of its layered tissue.",
  },
  {
    term: "stroop effect",
    definition:
      "Slower colour naming when a colour word conflicts with the ink colour, showing interference from automatic reading.",
  },
  {
    term: "superior colliculus",
    definition:
      "Midbrain structure that helps direct eye and head movements and supports a subcortical visual route.",
  },
  {
    term: "superior temporal sulcus",
    definition:
      "Fold between temporal lobe gyri involved in processing speech, faces and multisensory signals.",
  },
  {
    term: "top-down processing",
    definition:
      "Processing shaped by expectations, knowledge and predictions from higher levels rather than only by sensory input.",
  },
  {
    term: "ventral stream",
    definition:
      "Visual pathway from the primary visual cortex toward the temporal lobe, associated with object and pattern recognition.",
  },
  {
    term: "ventriloquism effect",
    definition:
      "Shift in the perceived location of a sound toward the seen source, showing visual capture of audition.",
  },
  {
    term: "visual attention",
    definition:
      "Allocation of processing resources to part of the visual field or to a visual feature.",
  },
  {
    term: "visual cortex",
    definition:
      "Areas at the back of the brain that process visual information, starting with the primary visual cortex and extending into higher areas.",
  },
  {
    term: "visual search",
    definition:
      "Task of finding a target among distractors; search time and error measures reveal how attention selects items.",
  },
  {
    term: "visual speech",
    definition:
      "Visible movements of the lips, jaw and tongue that carry speech information.",
  },
  {
    term: "cognitive control",
    definition:
      "Processes that guide behaviour toward a goal, maintaining task rules and adjusting responses when conflict is detected.",
  },
  {
    term: "cocktail party effect",
    definition:
      "Ability to follow one conversation among many, and to notice some ignored information such as one’s own name.",
  },
  {
    term: "dichotic listening",
    definition:
      "Task that sends a different sound stream to each ear and asks the listener to report one stream.",
  },
  {
    term: "shadowing",
    definition:
      "Repeating aloud one speech stream as it arrives, used to measure selective listening.",
  },
  {
    term: "unattended channel",
    definition:
      "The sound stream a listener is told to ignore in a selective listening task.",
  },
  {
    term: "auditory scene analysis",
    definition:
      "Processes that group sound into separate sources and streams, studied by Albert Bregman.",
  },
  {
    term: "mechanoreceptor",
    definition:
      "Sensory cell that responds to mechanical deformation, such as pressure, stretch or vibration.",
  },
  {
    term: "continuity illusion",
    definition:
      "Hearing a sound as continuous when a gap is filled by another sound, such as a cough or noise.",
  },
  {
    term: "phonemic restoration",
    definition:
      "Hearing a missing speech sound as present when noise replaces it, based on context.",
  },
  {
    term: "attentional blink",
    definition:
      "Brief drop in awareness of a second target when it follows a first target within about 200 to 500 milliseconds.",
  },
  {
    term: "rapid serial visual presentation",
    definition:
      "Method that shows items in one place at a fast fixed rate, used to test temporal attention.",
  },
  {
    term: "lag-1 sparing",
    definition:
      "Good detection of a second target that comes immediately after the first, before the blink begins.",
  },
  {
    term: "event-related potential",
    definition:
      "Electrical brain response averaged over many trials and time-locked to a stimulus or response.",
  },
  {
    term: "haptic perception",
    definition:
      "Perception through touch, including skin senses and the sense of hand position and movement.",
  },
  {
    term: "tactile",
    definition:
      "Relating to the sense of touch on the skin.",
  },
  {
    term: "two-point threshold",
    definition:
      "Smallest distance at which two touches on the skin are felt as two points rather than one.",
  },
  {
    term: "active touch",
    definition:
      "Exploring an object with movement, such as feeling its shape, rather than receiving passive contact.",
  },
  {
    term: "memory consolidation",
    definition:
      "Process that stabilises a new memory after learning, making it less fragile over time.",
  },
  {
    term: "long-term potentiation",
    definition:
      "Lasting increase in the strength of a synapse after repeated activity, a leading model of learning in the brain.",
  },
  {
    term: "episodic memory",
    definition:
      "Memory for specific events tied to a time and place.",
  },
  {
    term: "declarative memory",
    definition:
      "Memory for facts and events that can be stated in words, also called explicit memory.",
  },
  {
    term: "procedural memory",
    definition:
      "Memory for skills and habits, expressed in action rather than in words.",
  },
  {
    term: "reconsolidation",
    definition:
      "Return of a stored memory to a temporary unstable state when it is recalled, after which it must be stabilised again.",
  },
  {
    term: "state-dependent memory",
    definition:
      "Better recall of information when the body or mood state at test matches the state at learning.",
  },
  {
    term: "encoding specificity",
    definition:
      "Principle that recall is best when the cues at test match the way the item was encoded.",
  },
  {
    term: "encoding",
    definition:
      "Process of turning an experience into a memory trace.",
  },
  {
    term: "retrieval",
    definition:
      "Process of bringing a stored memory back into use.",
  },
  {
    term: "context-dependent memory",
    definition:
      "Better recall when the physical setting at test matches the setting at learning.",
  },
  {
    term: "mood-congruent memory",
    definition:
      "Tendency to recall information that matches the current mood.",
  },
  {
    term: "tip-of-the-tongue phenomenon",
    definition:
      "Feeling that a known word is on the verge of recall while being unable to produce it.",
  },
  {
    term: "feeling of knowing",
    definition:
      "Judgement that one knows something even before or without recalling it.",
  },
  {
    term: "lexical access",
    definition:
      "Process of finding a stored word and its meaning from memory.",
  },
  {
    term: "phonological",
    definition:
      "Relating to the sound structure of language, including syllables and speech sounds.",
  },
  {
    term: "metacognition",
    definition:
      "Knowledge and monitoring of one’s own thinking and memory.",
  },
  {
    term: "source monitoring",
    definition:
      "Process of judging where a memory came from, such as who said it or where it happened.",
  },
  {
    term: "reality monitoring",
    definition:
      "Judging whether a memory came from a real event or from imagination or a dream.",
  },
  {
    term: "misattribution",
    definition:
      "Assigning a memory to the wrong source, time or person while the content stays the same.",
  },
  {
    term: "false memory",
    definition:
      "Memory for an event that did not happen, or that differs from what happened.",
  },
  {
    term: "cryptomnesia",
    definition:
      "Presenting someone else’s idea or work as one’s own because the source was forgotten.",
  },
  {
    term: "somatosensory",
    definition:
      "Relating to the sense of touch, pressure, temperature and body position, and to the cortex that receives these signals.",
  },
  {
    term: "rubber hand",
    definition:
      "Illusion in which a visible fake hand feels like one’s own when it is stroked in time with the hidden real hand.",
  },
  {
    term: "sleep",
    definition:
      "Natural state of rest with reduced awareness, important for memory consolidation and for restoring attention.",
  },
  {
    term: "recognition",
    definition:
      "Memory task in which the person decides whether an item was seen or learned before, rather than producing it from scratch.",
  },
  {
    term: "positivity effect",
    definition:
      "Age-related shift toward attending to and remembering more positive than negative information.",
  },
  {
    term: "socioemotional selectivity theory",
    definition:
      "Theory that perceived time horizons shape goals, so people who feel time is limited focus on emotional meaning.",
  },
  {
    term: "negativity bias",
    definition:
      "Tendency for negative information to grab attention and be remembered more strongly than positive information.",
  },
  {
    term: "emotion regulation",
    definition:
      "Processes by which people influence which emotions they have, when they have them and how they express them.",
  },
  {
    term: "doorway effect",
    definition:
      "Finding that memory for information from a room can be worse after passing through a doorway into a new room.",
  },
  {
    term: "event boundary",
    definition:
      "Point where one event ends and another begins, often marked by a change of place, action or goal.",
  },
  {
    term: "situation model",
    definition:
      "Mental model of the current event, including the place, the people and what is happening.",
  },
  {
    term: "willingness to pay",
    definition:
      "Highest price a buyer will offer for a good.",
  },
  {
    term: "willingness to accept",
    definition:
      "Lowest price an owner will accept to give up a good.",
  },
  {
    term: "peak-end rule",
    definition:
      "Tendency to judge an experience mainly by its most intense moment and by how it ended.",
  },
  {
    term: "duration neglect",
    definition:
      "Tendency for the length of an experience to carry little weight in later judgements of it.",
  },
  {
    term: "cold pressor task",
    definition:
      "Procedure in which a person holds a hand in cold water while rating discomfort, used to study pain and memory.",
  },
  {
    term: "affective forecasting",
    definition:
      "Predictions people make about their future emotional reactions to events.",
  },
  {
    term: "impact bias",
    definition:
      "Tendency to overestimate the intensity and duration of future emotional reactions.",
  },
  {
    term: "immune neglect",
    definition:
      "Failure to anticipate how quickly psychological coping will soften a negative emotional reaction.",
  },
  {
    term: "focalism",
    definition:
      "Tendency to focus on one future event and underestimate how much other events will affect thoughts and feelings.",
  },
  {
    term: "false consensus effect",
    definition:
      "Tendency to overestimate how many other people share one’s own beliefs, choices or behaviour.",
  },
  {
    term: "social projection",
    definition:
      "Using one’s own response as a starting point when estimating what other people would do or think.",
  },
  {
    term: "false uniqueness effect",
    definition:
      "Tendency to underestimate how many other people share a desirable trait or ability.",
  },
  {
    term: "pluralistic ignorance",
    definition:
      "Situation in which people privately doubt a norm but believe most others accept it.",
  },
  {
    term: "illusion of explanatory depth",
    definition:
      "Tendency to feel one understands how something works in more detail than one can actually explain.",
  },
  {
    term: "causal explanation",
    definition:
      "Account of how or why something happens, often given as a chain of mechanisms.",
  },
  {
    term: "calibration",
    definition:
      "Match between a person’s confidence in a judgement and how accurate that judgement is.",
  },
  {
    term: "horizontal gene transfer",
    definition:
      "Sharing of genetic material between organisms that are not in a parent-offspring relationship.",
  },
  {
    term: "vertical gene transfer",
    definition:
      "Passing of genes from parent to offspring, the main route of inheritance.",
  },
  {
    term: "transformation",
    definition:
      "Uptake of free DNA from the environment by a competent cell.",
  },
  {
    term: "transduction",
    definition:
      "Transfer of DNA from one cell to another by a virus, such as a bacteriophage.",
  },
  {
    term: "conjugation",
    definition:
      "Transfer of DNA between cells through direct contact, often using a pilus.",
  },
  {
    term: "plasmid",
    definition:
      "Small circle of DNA that can replicate on its own inside a cell and often carries accessory genes.",
  },
  {
    term: "mobile genetic element",
    definition:
      "Segment of DNA that can move between positions in a genome or between cells.",
  },
  {
    term: "antibiotic resistance",
    definition:
      "Ability of a microbe to survive and grow in the presence of an antibiotic that would normally stop it.",
  },
  {
    term: "prokaryote",
    definition:
      "Single-celled organism without a nucleus, including bacteria and archaea.",
  },
  {
    term: "eukaryote",
    definition:
      "Organism whose cells have a nucleus and other membrane-bound compartments, including animals, plants and fungi.",
  },
  {
    term: "archaea",
    definition:
      "Group of single-celled organisms without a nucleus that form a domain of life distinct from bacteria.",
  },
  {
    term: "hydra",
    definition:
      "Genus of small freshwater cnidarian polyps with a tubular body and tentacles around the mouth.",
  },
  {
    term: "senescence",
    definition:
      "Age-related decline in function, shown by rising mortality and falling fertility after maturity.",
  },
  {
    term: "negligible senescence",
    definition:
      "Condition in which an animal shows no measurable rise in mortality or fall in fertility with age.",
  },
  {
    term: "stem cell",
    definition:
      "Cell that can divide and produce more of itself or develop into specialised cell types.",
  },
  {
    term: "cnidarian",
    definition:
      "Member of the animal group that includes jellyfish, corals, sea anemones and hydra.",
  },
  {
    term: "budding",
    definition:
      "Asexual reproduction in which a small copy grows from the body of the parent and separates.",
  },
  {
    term: "regeneration",
    definition:
      "Regrowth of lost or damaged body parts, or of a whole body from a fragment.",
  },
  {
    term: "mortality rate",
    definition:
      "Rate at which members of a population die over a given period.",
  },
  {
    term: "kleptoplasty",
    definition:
      "Retention of functional chloroplasts from algal food inside animal cells.",
  },
  {
    term: "chloroplast",
    definition:
      "Organelle in plants and algae that carries out photosynthesis.",
  },
  {
    term: "photosynthesis",
    definition:
      "Process that uses light energy to turn carbon dioxide and water into sugars and oxygen.",
  },
  {
    term: "sacoglossan",
    definition:
      "Group of sea slugs that feed by sucking the contents from algal cells.",
  },
  {
    term: "plastid",
    definition:
      "Membrane-bound plant or algal organelle, including the chloroplast.",
  },
  {
    term: "kleptoplast",
    definition:
      "Chloroplast taken from algal food and kept active inside an animal cell.",
  },
  {
    term: "digestive diverticulum",
    definition:
      "Branched gland of the gut that absorbs food; in some sea slugs it houses stolen chloroplasts.",
  },
  {
    term: "parasite",
    definition:
      "Organism that lives in or on another organism and takes resources from it.",
  },
  {
    term: "host",
    definition:
      "Organism that provides food or shelter to a parasite or symbiont.",
  },
  {
    term: "intermediate host",
    definition:
      "Host in which a parasite develops before it reaches the host where it reproduces sexually.",
  },
  {
    term: "definitive host",
    definition:
      "Host in which a parasite reproduces sexually.",
  },
  {
    term: "toxoplasma gondii",
    definition:
      "Single-celled parasite that reproduces in cats and can infect many mammals, including rodents and people.",
  },
  {
    term: "host manipulation",
    definition:
      "Change in host behaviour caused by a parasite that raises the chance of transmission to the next host.",
  },
  {
    term: "cytokine",
    definition:
      "Small signalling molecule released by immune cells that can affect the brain and behaviour.",
  },
  {
    term: "neurotransmitter",
    definition:
      "Chemical released by nerve cells to carry signals to other cells.",
  },
  {
    term: "sickness behaviour",
    definition:
      "Set of changes such as reduced activity and appetite that animals show during infection.",
  },
  {
    term: "extended phenotype",
    definition:
      "Effects of a gene on the body and behaviour of another organism, such as a parasite altering its host.",
  },
  {
    term: "ophiocordyceps unilateralis",
    definition:
      "Species complex of fungi that infect ants and make them bite vegetation before death.",
  },
  {
    term: "entomopathogenic fungus",
    definition:
      "Fungus that infects and kills insects.",
  },
  {
    term: "death grip",
    definition:
      "Locked jaw bite of an infected ant on a leaf vein that keeps the body attached after death.",
  },
  {
    term: "fruiting body",
    definition:
      "Structure that produces and releases spores in a fungus.",
  },
  {
    term: "mandible",
    definition:
      "Jaw in an insect or other arthropod.",
  },
  {
    term: "atrophy",
    definition:
      "Wasting or shrinking of a tissue or muscle.",
  },
  {
    term: "summiting",
    definition:
      "Climb of an infected insect to a high place before death, seen in some insect parasites.",
  },
  {
    term: "spore",
    definition:
      "Reproductive cell released by fungi and some other organisms that can grow into a new individual.",
  },
  {
    term: "bdelloid rotifer",
    definition:
      "Microscopic freshwater animal in the class Bdelloidea that reproduces without males and survives drying.",
  },
  {
    term: "anhydrobiosis",
    definition:
      "State of suspended life entered when an organism loses almost all its water.",
  },
  {
    term: "desiccation",
    definition:
      "Process of drying out.",
  },
  {
    term: "parthenogenesis",
    definition:
      "Reproduction without fertilisation, in which offspring develop from unfertilised eggs.",
  },
  {
    term: "gene conversion",
    definition:
      "Process in which one copy of a gene replaces another, often during DNA repair.",
  },
  {
    term: "tetraploid",
    definition:
      "Having four sets of chromosomes per cell.",
  },
  {
    term: "dna repair",
    definition:
      "Set of cell processes that detect and correct damage to DNA.",
  },
  {
    term: "eusociality",
    definition:
      "Social system with cooperative care of young, overlapping generations and division of reproduction.",
  },
  {
    term: "hamilton’s rule",
    definition:
      "Condition that altruism spreads when relatedness times benefit is greater than cost, written rB > C.",
  },
  {
    term: "inclusive fitness",
    definition:
      "Total genetic success of an individual through its own offspring and through relatives it helps.",
  },
  {
    term: "haplodiploidy",
    definition:
      "Sex determination in which fertilised eggs become diploid females and unfertilised eggs become haploid males.",
  },
  {
    term: "kin selection",
    definition:
      "Natural selection that acts through the effect of a behaviour on the reproductive success of relatives.",
  },
  {
    term: "relatedness",
    definition:
      "Measure of the chance that two individuals share a gene inherited from a common ancestor.",
  },
  {
    term: "altruism",
    definition:
      "Behaviour that lowers the actor’s own reproduction while raising that of another individual.",
  },
  {
    term: "multicellularity",
    definition:
      "Condition of being made of many cells that cooperate and often divide labour.",
  },
  {
    term: "volvocine algae",
    definition:
      "Green algal group that includes unicellular Chlamydomonas and multicellular Volvox.",
  },
  {
    term: "volvox",
    definition:
      "Genus of spherical multicellular green algae with separate body and reproductive cells.",
  },
  {
    term: "chlamydomonas",
    definition:
      "Genus of single-celled green algae with two flagella, a close relative of Volvox.",
  },
  {
    term: "germ line",
    definition:
      "Cell lineage that produces eggs or sperm and passes genes to the next generation.",
  },
  {
    term: "somatic cell",
    definition:
      "Body cell that does not pass genes directly to offspring.",
  },
  {
    term: "extracellular matrix",
    definition:
      "Network of proteins and sugars outside cells that gives tissue structure and supports adhesion.",
  },
  {
    term: "surface-to-volume ratio",
    definition:
      "Surface area of an object divided by its volume, which falls as the object gets larger.",
  },
  {
    term: "circadian rhythm",
    definition:
      "Biological cycle of about 24 hours that persists without external cues and can be reset.",
  },
  {
    term: "circadian clock",
    definition:
      "Internal system that generates a circadian rhythm.",
  },
  {
    term: "entrainment",
    definition:
      "Resetting of a circadian clock by an external cue such as light.",
  },
  {
    term: "suprachiasmatic nucleus",
    definition:
      "Small region of the hypothalamus that acts as the master clock in mammals.",
  },
  {
    term: "transcription-translation feedback loop",
    definition:
      "Cycle in which clock proteins switch off the genes that make them, producing a daily rhythm.",
  },
  {
    term: "kaic",
    definition:
      "Protein that self-phosphorylates to form the core cycle of the cyanobacterial circadian clock.",
  },
  {
    term: "temperature compensation",
    definition:
      "Property of a circadian clock that keeps its period stable across a range of temperatures.",
  },
  {
    term: "free-running period",
    definition:
      "Natural period of a circadian rhythm when no external time cues are present.",
  },
  {
    term: "zeitgeber",
    definition:
      "External cue, usually light, that resets a circadian clock.",
  },
  {
    term: "bioluminescence",
    definition:
      "Production of light by a chemical reaction inside a living organism.",
  },
  {
    term: "luciferin",
    definition:
      "Small molecule that reacts with oxygen to produce light in bioluminescence.",
  },
  {
    term: "luciferase",
    definition:
      "Enzyme that speeds up the light-producing reaction between luciferin and oxygen.",
  },
  {
    term: "counterillumination",
    definition:
      "Camouflage in which an animal makes light on its underside to match light from above and hide its silhouette.",
  },
  {
    term: "burglar alarm",
    definition:
      "Defence in which a prey animal’s flash attracts a larger predator that attacks the prey’s attacker.",
  },
  {
    term: "photophore",
    definition:
      "Light-producing organ in an animal.",
  },
  {
    term: "chemiluminescence",
    definition:
      "Light produced by a chemical reaction without heat.",
  },
  {
    term: "wavelength",
    definition:
      "Distance between two peaks of a wave, which sets the colour of light.",
  },
  {
    term: "quorum sensing",
    definition:
      "Bacterial signalling that changes gene activity in response to cell density.",
  },
  {
    term: "autoinducer",
    definition:
      "Small signalling molecule that bacteria release and detect in quorum sensing.",
  },
  {
    term: "biofilm",
    definition:
      "Sticky community of bacteria attached to a surface and often enclosed in matrix.",
  },
  {
    term: "virulence",
    definition:
      "Ability of a microbe to damage its host and cause disease.",
  },
  {
    term: "acyl-homoserine lactone",
    definition:
      "Class of autoinducer molecule used by many Gram-negative bacteria.",
  },
  {
    term: "two-component system",
    definition:
      "Pair of sensor and response proteins that pass a signal into a bacterial cell.",
  },
  {
    term: "vibrio fischeri",
    definition:
      "Marine bacterium that glows and lives in squid light organs; its quorum sensing controls light.",
  },
  {
    term: "mycorrhiza",
    definition:
      "Partnership between a fungus and the roots of a plant.",
  },
  {
    term: "mycorrhizal network",
    definition:
      "Shared fungal links that connect the roots of two or more plants.",
  },
  {
    term: "hypha",
    definition:
      "Thread-like filament that forms the body of a fungus.",
  },
  {
    term: "ectomycorrhizal",
    definition:
      "Type of mycorrhiza in which the fungus forms a sheath around root tips.",
  },
  {
    term: "isotope labelling",
    definition:
      "Method that uses labelled forms of an element to trace where it moves.",
  },
  {
    term: "wood-wide web",
    definition:
      "Popular name for a network of fungal hyphae linking the roots of neighbouring plants.",
  },
  {
    term: "citation bias",
    definition:
      "Tendency for studies with positive results to be cited more often than studies with neutral or negative results.",
  },
  {
    term: "compass",
    definition:
      "Internal sense that tells an animal which direction it is facing.",
  },
  {
    term: "sun compass",
    definition:
      "Use of the sun’s position, corrected by an internal clock, to set a heading.",
  },
  {
    term: "magnetic map",
    definition:
      "Use of Earth’s magnetic field strength and inclination to estimate position.",
  },
  {
    term: "magnetoreception",
    definition:
      "Ability to detect Earth’s magnetic field.",
  },
  {
    term: "magnetic inclination",
    definition:
      "Angle between Earth’s magnetic field lines and the horizontal, which varies with latitude.",
  },
  {
    term: "path integration",
    definition:
      "Tracking of direction and distance travelled from a starting point to estimate a direct route home.",
  },
  {
    term: "natal homing",
    definition:
      "Return of an animal to the place where it was born or hatched.",
  },
  {
    term: "olfaction",
    definition:
      "Sense of smell.",
  },
  {
    term: "cryptobiosis",
    definition:
      "Reversible state of suspended metabolism entered in response to harsh conditions.",
  },
  {
    term: "tardigrade",
    definition:
      "Microscopic eight-legged animal, also called a water bear, many of which survive drying.",
  },
  {
    term: "tun",
    definition:
      "Shrunken, dried state of a tardigrade or similar animal during cryptobiosis.",
  },
  {
    term: "cryobiosis",
    definition:
      "Cryptobiosis triggered by freezing or extreme cold.",
  },
  {
    term: "osmobiosis",
    definition:
      "Cryptobiosis triggered by high osmotic stress from salts or other solutes.",
  },
  {
    term: "intrinsically disordered protein",
    definition:
      "Protein without a fixed three-dimensional shape that can protect cells during drying.",
  },
  {
    term: "vitrification",
    definition:
      "Formation of a glass-like solid state that protects molecules when water is removed.",
  },
  {
    term: "metabolism",
    definition:
      "Set of chemical reactions that sustain life.",
  },
  {
    term: "venom",
    definition:
      "Mixture of toxins injected into another animal by a bite, sting or spine.",
  },
  {
    term: "toxin",
    definition:
      "Molecule produced by an organism that harms another organism.",
  },
  {
    term: "venom gland",
    definition:
      "Tissue that produces and stores venom.",
  },
  {
    term: "convergent evolution",
    definition:
      "Independent evolution of similar traits in unrelated lineages.",
  },
  {
    term: "gene recruitment",
    definition:
      "Process in which a gene is expressed in a new tissue or role.",
  },
  {
    term: "gene duplication",
    definition:
      "Production of an extra copy of a gene, which can then take on a new function.",
  },
  {
    term: "antivenom",
    definition:
      "Treatment containing antibodies that neutralise venom toxins.",
  },
  {
    term: "ld50",
    definition:
      "Dose of a substance that kills half of a test group under stated conditions.",
  },
  {
    term: "axolotl",
    definition:
      "Aquatic salamander from Mexico that keeps larval features as an adult and regenerates limbs.",
  },
  {
    term: "blastema",
    definition:
      "Mound of dividing cells that forms at a wound and rebuilds a missing body part.",
  },
  {
    term: "dedifferentiation",
    definition:
      "Process in which a specialised cell loses some features and returns to a less specialised state.",
  },
  {
    term: "neoteny",
    definition:
      "Keeping juvenile features into the adult stage, as in the axolotl.",
  },
  {
    term: "wound epidermis",
    definition:
      "Layer of skin cells that covers a wound and signals for regeneration.",
  },
  {
    term: "apical epithelial cap",
    definition:
      "Thickened signalling centre at the tip of a regenerating limb.",
  },
  {
    term: "macrophage",
    definition:
      "Immune cell that engulfs debris and microbes and helps shape tissue repair.",
  },
  {
    term: "positional memory",
    definition:
      "Ability of cells to remember where they were in the body and rebuild the right structure.",
  },
  {
    term: "innate immunity",
    definition:
      "Fast defence based on inherited receptors that recognise common features of microbes.",
  },
  {
    term: "adaptive immunity",
    definition:
      "Slower defence with antibodies or receptors specific to a pathogen and immune memory.",
  },
  {
    term: "haemocyte",
    definition:
      "Immune blood cell of an insect or other invertebrate.",
  },
  {
    term: "antimicrobial peptide",
    definition:
      "Short protein that kills or stops the growth of microbes.",
  },
  {
    term: "fat body",
    definition:
      "Insect organ that stores nutrients and produces antimicrobial peptides.",
  },
  {
    term: "encapsulation",
    definition:
      "Surrounding of a large parasite or particle by immune cells to wall it off.",
  },
  {
    term: "melanisation",
    definition:
      "Darkening reaction that produces pigment and toxic molecules around a wound or invader.",
  },
  {
    term: "immune priming",
    definition:
      "Increase in resistance after earlier exposure to a pathogen, seen in insects and other invertebrates.",
  },
  {
    term: "toll receptor",
    definition:
      "Cell-surface receptor that detects microbes and activates innate immune signalling.",
  },
  {
    term: "pathogen",
    definition:
      "Organism or virus that causes disease.",
  },
  {
    term: "longevity",
    definition:
      "Length of an organism’s life.",
  },
  {
    term: "extrinsic mortality",
    definition:
      "Death from external causes such as predation or accident rather than aging.",
  },
  {
    term: "peto’s paradox",
    definition:
      "Observation that cancer risk does not scale in proportion to body size and cell number.",
  },
  {
    term: "tumour suppressor",
    definition:
      "Gene or protein that stops cells from dividing out of control.",
  },
  {
    term: "greenland shark",
    definition:
      "Large, slow-growing cold-water shark estimated to live for centuries.",
  },
  {
    term: "bowhead whale",
    definition:
      "Long-lived Arctic whale with genome changes linked to DNA repair and cell cycle control.",
  },
  {
    term: "naked mole rat",
    definition:
      "Eusocial burrowing rodent that lives for decades and shows delayed aging.",
  },
  {
    term: "facultative parthenogenesis",
    definition:
      "Ability to reproduce both sexually and by parthenogenesis.",
  },
  {
    term: "obligate parthenogenesis",
    definition:
      "Reproduction only by parthenogenesis, without fertilisation.",
  },
  {
    term: "apomixis",
    definition:
      "Parthenogenesis in which eggs form without meiosis, producing clones.",
  },
  {
    term: "automixis",
    definition:
      "Parthenogenesis in which meiosis occurs and the egg later restores a full chromosome set.",
  },
  {
    term: "heterozygosity",
    definition:
      "Condition of having two different versions of a gene or chromosome region.",
  },
  {
    term: "muller’s ratchet",
    definition:
      "Gradual build-up of harmful mutations in a lineage without recombination.",
  },
  {
    term: "hybridisation",
    definition:
      "Mating or fusion between individuals of different species or populations.",
  },
  {
    term: "anisogamy",
    definition:
      "Sexual system with gametes of two different sizes, eggs and sperm.",
  },
  {
    term: "isogamy",
    definition:
      "Sexual system with gametes of similar size.",
  },
  {
    term: "sex determination",
    definition:
      "Process that sets whether an individual develops as male, female or both.",
  },
  {
    term: "sex chromosome",
    definition:
      "Chromosome that carries the gene or genes that determine sex.",
  },
  {
    term: "sry",
    definition:
      "Gene on the mammalian Y chromosome that triggers development of the testes.",
  },
  {
    term: "fisher’s principle",
    definition:
      "Evolutionary argument that selection favours equal parental investment in sons and daughters.",
  },
  {
    term: "parental investment",
    definition:
      "Any expenditure by a parent that improves the survival of offspring at a cost to other offspring.",
  },
  {
    term: "sex ratio",
    definition:
      "Proportion of males and females in a population or brood.",
  },
  {
    term: "meiosis",
    definition:
      "Cell division that halves the chromosome number and produces gametes.",
  },
  {
    term: "giant isopod",
    definition:
      "Large deep-sea isopod of the genus Bathynomus, reaching about 50 centimetres.",
  },
  {
    term: "deep-sea gigantism",
    definition:
      "Tendency of some deep-sea groups to grow much larger than their shallow-water relatives.",
  },
  {
    term: "giant squid",
    definition:
      "Architeuthis dux, a deep-sea squid with a mantle up to about 2.25 metres and total length up to about 13 metres.",
  },
  {
    term: "scavenger",
    definition:
      "Animal that feeds on dead animals or plant material.",
  },
  {
    term: "sea spider",
    definition:
      "Marine arthropod with long legs and a small body; some Antarctic and deep-sea species grow large.",
  },
  {
    term: "oxygen minimum zone",
    definition:
      "Layer in the ocean where oxygen is low because respiration uses it up and mixing is weak.",
  },
  {
    term: "metabolic rate",
    definition:
      "Rate at which an organism converts energy and uses oxygen to stay alive.",
  },
  {
    term: "exoskeleton",
    definition:
      "Hard outer covering of many animals that supports the body and protects the animal.",
  },
  {
    term: "square-cube law",
    definition:
      "Rule that when a shape grows with the same proportions, area scales with length squared and volume with length cubed.",
  },
  {
    term: "hemocyanin",
    definition:
      "Copper-based oxygen-carrying protein found in the blood of many arthropods and molluscs.",
  },
  {
    term: "mimicry",
    definition:
      "Resemblance of one species to another that gives the copy an advantage.",
  },
  {
    term: "batesian mimicry",
    definition:
      "Mimicry in which a harmless species copies a defended species and gains protection.",
  },
  {
    term: "müllerian mimicry",
    definition:
      "Mimicry in which two or more defended species share one warning pattern and share its cost.",
  },
  {
    term: "aposematism",
    definition:
      "Warning signal, such as a bright pattern, that advertises a defence to predators.",
  },
  {
    term: "predator",
    definition:
      "Animal that kills and eats other animals.",
  },
  {
    term: "heliconius",
    definition:
      "Genus of long-winged tropical American butterflies known for warning patterns and mimicry.",
  },
  {
    term: "supergene",
    definition:
      "Cluster of linked genes that is inherited as a single unit.",
  },
  {
    term: "chromosomal inversion",
    definition:
      "Reversal of a segment of a chromosome, which can suppress recombination in that region.",
  },
  {
    term: "crypsis",
    definition:
      "Concealment that helps an animal avoid being seen by matching its background.",
  },
  {
    term: "arctic tern",
    definition:
      "Sterna paradisaea, a small seabird that breeds in the Arctic and winters near Antarctica.",
  },
  {
    term: "geolocator",
    definition:
      "Small recorder attached to an animal that estimates position from light levels over time.",
  },
  {
    term: "bar-tailed godwit",
    definition:
      "Limosa lapponica, a shorebird that flies nonstop across the Pacific between Alaska and New Zealand.",
  },
  {
    term: "monarch butterfly",
    definition:
      "Danaus plexippus, a butterfly whose eastern North American population migrates to Mexico each autumn.",
  },
  {
    term: "migration",
    definition:
      "Persistent, directed movement between places that repeats with the seasons.",
  },
  {
    term: "partial migration",
    definition:
      "Pattern in which some individuals of a population migrate while others stay all year.",
  },
  {
    term: "hyperphagia",
    definition:
      "Period of greatly increased eating that builds fat stores before migration or dormancy.",
  },
  {
    term: "migratory syndrome",
    definition:
      "Set of traits that appear together in migrants, including fat storage, restlessness and directed orientation.",
  },
  {
    term: "dormancy",
    definition:
      "Reversible state of reduced activity, growth or metabolism that helps an organism wait out a hard period.",
  },
  {
    term: "torpor",
    definition:
      "Temporary state in which body temperature and metabolism fall to save energy.",
  },
  {
    term: "hibernation",
    definition:
      "Seasonal series of long torpor bouts with brief arousals between them.",
  },
  {
    term: "daily torpor",
    definition:
      "Short torpor bout, often at night or during a cold spell, lasting hours rather than weeks.",
  },
  {
    term: "diapause",
    definition:
      "Programmed arrest of development in insects and other animals that is set by cues before conditions turn bad.",
  },
  {
    term: "quiescence",
    definition:
      "Direct slowdown or rest caused by unfavourable conditions that ends soon after conditions improve.",
  },
  {
    term: "seed dormancy",
    definition:
      "State in which a mature seed will not germinate even when water and warmth are present.",
  },
  {
    term: "abscisic acid",
    definition:
      "Plant hormone that promotes seed dormancy and helps prevent premature germination.",
  },
  {
    term: "gibberellin",
    definition:
      "Plant hormone that promotes seed germination and growth.",
  },
  {
    term: "arousal",
    definition:
      "Brief rewarming and waking from torpor or hibernation.",
  },
  {
    term: 'beta-lactam',
    definition:
      'Family of antibiotics, including penicillins and cephalosporins, built around a small ring that stops bacteria from building their cell wall.',
  },
  {
    term: 'beta-lactamase',
    definition:
      'Bacterial enzyme that breaks the beta-lactam ring and destroys the drug before it can act.',
  },
  {
    term: 'transposon',
    definition:
      'Segment of DNA that can move from one place to another in a genome, sometimes carrying resistance genes with it.',
  },
  {
    term: 'efflux pump',
    definition:
      'Protein in a cell membrane that pushes drugs or other harmful molecules out of the cell.',
  },
  {
    term: 'minimum inhibitory concentration',
    definition:
      'Lowest concentration of an antibiotic that stops visible growth of a bacterial strain in a standard test.',
  },
  {
    term: 'selective pressure',
    definition:
      'Condition that makes some variants more likely to survive and reproduce than others.',
  },
  {
    term: 'fitness cost',
    definition:
      'Loss of growth rate or survival that a resistance mutation or plasmid can cause when the drug is absent.',
  },
  {
    term: 'mrsa',
    definition:
      'Methicillin-resistant Staphylococcus aureus, a bacterium common in hospitals that resists several beta-lactam drugs.',
  },
  {
    term: 'clonal evolution',
    definition:
      'Process by which a cell population changes over time as some clones expand and others die out.',
  },
  {
    term: 'somatic mutation',
    definition:
      'Change in DNA in a body cell that is not passed to offspring.',
  },
  {
    term: 'two-hit hypothesis',
    definition:
      'Idea that a cell must lose both working copies of a tumour suppressor gene before a cancer can start.',
  },
  {
    term: 'oncogene',
    definition:
      'Gene whose overactivity or altered form pushes a cell toward uncontrolled growth.',
  },
  {
    term: 'tumour suppressor gene',
    definition:
      'Gene that normally slows cell division or repairs damage, and whose loss can allow cancer.',
  },
  {
    term: 'driver mutation',
    definition:
      'Mutation that gives a cell a growth or survival advantage and helps a tumour develop.',
  },
  {
    term: 'mutator phenotype',
    definition:
      'State in which a cell makes many more mutations than usual, often because a DNA repair system has failed.',
  },
  {
    term: 'angiogenesis',
    definition:
      'Growth of new blood vessels, which a tumour can trigger to get oxygen and nutrients.',
  },
  {
    term: 'metastasis',
    definition:
      'Spread of cancer cells from the first tumour to another part of the body, where a new tumour grows.',
  },
  {
    term: 'tumour microenvironment',
    definition:
      'Mixture of immune cells, blood vessels, fibroblasts and signals that surrounds and affects a tumour.',
  },
  {
    term: 'eyespot',
    definition:
      'Simple light-sensitive patch or cup that lets an animal sense light and dark or direction without forming an image.',
  },
  {
    term: 'opsin',
    definition:
      'Light-sensitive protein in a photoreceptor cell that changes shape when it absorbs a photon and starts a signal.',
  },
  {
    term: 'rhodopsin',
    definition:
      'Opsin paired with a retinal molecule, used in rod cells and many other light sensors for dim light.',
  },
  {
    term: 'photoreceptor',
    definition:
      'Cell that turns light into an electrical or chemical signal.',
  },
  {
    term: 'camera eye',
    definition:
      'Eye with a single chamber, a lens or pinhole and a sheet of receptors, like those of humans and octopuses.',
  },
  {
    term: 'compound eye',
    definition:
      'Eye built from many separate units, each with its own lens and a few receptors, found in insects and crustaceans.',
  },
  {
    term: 'crystalline lens',
    definition:
      'Transparent, curved part of a camera eye that bends light to focus it on the retina.',
  },
  {
    term: 'optic nerve',
    definition:
      'Bundle of nerve fibres that carries signals from the retina to the brain.',
  },
  {
    term: 'parallel evolution',
    definition:
      'Independent evolution of a similar feature in two related lineages that start from a similar condition.',
  },
  {
    term: 'microbiome',
    definition:
      'All the microbes and their genes in a habitat, such as the human gut, skin or mouth.',
  },
  {
    term: 'microbiota',
    definition:
      'The actual community of bacteria, archaea, fungi and viruses living in a habitat.',
  },
  {
    term: '16s rrna gene',
    definition:
      'Gene for a piece of the bacterial ribosome that is used to identify bacteria and estimate who is present in a sample.',
  },
  {
    term: 'metagenomics',
    definition:
      'Sequencing all the DNA in a sample at once, so genes from many species can be studied together.',
  },
  {
    term: 'short-chain fatty acid',
    definition:
      'Small acid such as acetate, propionate or butyrate made when bacteria ferment fibre, and used as fuel or signals by the host.',
  },
  {
    term: 'colonisation resistance',
    definition:
      'Protection given by a resident microbial community that stops new microbes from settling and growing.',
  },
  {
    term: 'germ-free animal',
    definition:
      'Animal raised in a sterile environment with no microbes, used to test what the microbiome does.',
  },
  {
    term: 'holobiont',
    definition:
      'Host organism plus its associated microbes, treated as one ecological or evolutionary unit.',
  },
  {
    term: 'dysbiosis',
    definition:
      'Change in a microbial community, often linked to disease, that differs from the usual state for that site.',
  },
  {
    term: 'faecal microbiota transplant',
    definition:
      'Transfer of stool from a healthy donor into a patient to rebuild the gut community.',
  },
  {
    term: 'gut-brain axis',
    definition:
      'Two-way signalling route between the gut, its microbes and the brain, through nerves, hormones and immune signals.',
  },

  // --- Spectroscopy ---
  {
    term: 'spectroscopy',
    definition:
      'Measuring how matter absorbs or emits light to learn about its structure. Each method reads a different kind of energy jump, so a spectrum is a pattern of measurements rather than a photograph.',
  },
  {
    term: 'spectrum',
    definition:
      'The spread of light from a source sorted by wavelength, or the pattern of absorption and emission lines an element leaves on that spread.',
  },
  {
    term: 'absorption line',
    definition:
      'A dark gap in a spectrum where atoms between the light source and the detector have taken out light of one exact wavelength. The missing light is as informative as the light that arrives.',
  },
  {
    term: 'emission line',
    definition:
      'A bright line at one exact wavelength emitted when an excited atom drops to a lower energy level. Every element has its own pattern of these lines.',
  },
  {
    term: 'diffraction grating',
    definition:
      'A surface ruled with many fine parallel lines that bends each wavelength of light by a different amount. It spreads light into a spectrum and lets a spectrometer compare wavelengths precisely.',
  },
  {
    term: 'wavenumber',
    definition:
      'The number of waves that fit in one centimetre, written in reciprocal centimetres. Infrared spectra use it because it is proportional to the energy of a vibration.',
  },
  {
    term: 'infrared spectroscopy',
    definition:
      'A method that shines infrared light through a sample and records which bond vibrations absorb it. Different bonds absorb at characteristic wavenumbers, such as a C=O near 1700 reciprocal centimetres.',
  },
  {
    term: 'absorbance',
    definition:
      'A measure of how much light a sample removes at a chosen wavelength, equal to the logarithm of the ratio of incoming to transmitted light. It rises in proportion to concentration while the solution is dilute.',
  },
  {
    term: 'chemical shift',
    definition:
      'The offset in an NMR signal that shows how shielded a nucleus is by the electrons around it. It is reported in parts per million so that instruments with different magnet strengths give comparable values.',
  },
  {
    term: 'mass spectrometry',
    definition:
      'A method that turns molecules into ions and sorts the fragments by mass-to-charge ratio. It gives molecular mass and fragmentation clues, and it is often paired with chromatography.',
  },
  {
    term: 'chromophore',
    definition:
      'A group of atoms that absorbs visible or ultraviolet light, usually because its electrons are spread over several bonds. The colour of a dye or a pigment comes from how its chromophore absorbs.',
  },

  // --- Enzymes ---
  {
    term: 'substrate',
    definition:
      'The molecule an enzyme acts on, binding at the active site and being converted into product. The substrate is the starting material, not the thing left at the end.',
  },
  {
    term: 'active site',
    definition:
      'The pocket on an enzyme where its substrate binds and the chemical reaction takes place. Its shape and chemical groups match the substrate, which is why one enzyme often ignores similar molecules.',
  },
  {
    term: 'activation energy',
    definition:
      'The energy barrier a reaction must overcome before it can proceed. A catalyst lowers this barrier, which is why the reaction proceeds faster at the same temperature.',
  },
  {
    term: 'transition state',
    definition:
      'The unstable arrangement of atoms at the top of a reaction barrier, partway between reactant and product. It exists for less than a blink and cannot be isolated, but an enzyme is shaped to bind it well.',
  },
  {
    term: 'induced fit',
    definition:
      'The idea that an enzyme changes shape slightly as its substrate binds, so the active site tightens around the molecule. It replaces a rigid lock-and-key picture with a flexible one.',
  },
  {
    term: 'turnover number',
    definition:
      'The number of substrate molecules one enzyme molecule converts into product per second when it is working flat out. It is a measure of how fast the enzyme works, not how tightly it binds.',
  },
  {
    term: 'competitive inhibitor',
    definition:
      'A molecule that binds to the active site and blocks the substrate from entering. Raising the substrate concentration can overcome it, which is why it raises the apparent Km without lowering Vmax.',
  },
  {
    term: 'allosteric site',
    definition:
      'A binding site on an enzyme separate from the active site. A molecule binding there changes the shape of the enzyme and can switch its activity up or down.',
  },
  {
    term: 'cofactor',
    definition:
      'A non-protein chemical group, such as a metal ion or a vitamin-derived coenzyme, that an enzyme needs to work. A protein with the right sequence but the wrong cofactor can be inactive.',
  },
  {
    term: 'denaturation',
    definition:
      'The loss of a protein\u2019s folded shape caused by heat, acid, salt or other stress, while its chain of amino acids stays intact. A denatured enzyme usually stops working.',
  },

  // --- DNA and RNA ---
  {
    term: 'nucleotide',
    definition:
      'The single building block of DNA and RNA: a sugar, a phosphate group and one nitrogen-containing base. Billions of them joined end to end make a strand.',
  },
  {
    term: 'base pair',
    definition:
      'Two bases on opposite strands of DNA that face each other and hold together through hydrogen bonds. Adenine pairs with thymine, and guanine pairs with cytosine.',
  },
  {
    term: 'double helix',
    definition:
      'The shape of DNA: two twisted strands running in opposite directions, with paired bases on the inside. The twist is about ten and a half base pairs per full turn in the common form.',
  },
  {
    term: 'deoxyribose',
    definition:
      'The five-carbon sugar in DNA. It is like ribose but has one oxygen fewer at the 2-prime position, which is the difference the name deoxyribonucleic acid records.',
  },
  {
    term: 'ribose',
    definition:
      'The five-carbon sugar in RNA. It carries an oxygen group at the 2-prime position that deoxyribose lacks, and that group makes RNA easier to break down.',
  },
  {
    term: 'phosphodiester bond',
    definition:
      'The strong link that joins one sugar to the next along the backbone of DNA or RNA, through a phosphate group. It is the chain that the sequence of bases hangs from.',
  },
  {
    term: 'replication',
    definition:
      'The copying of DNA before a cell divides. Each strand of the double helix acts as a template for a new partner, so both daughter molecules keep half of the original.',
  },
  {
    term: 'transcription',
    definition:
      'The copying of a DNA sequence into an RNA molecule by RNA polymerase. The RNA copy can then be used to make a protein or to perform a job as RNA itself.',
  },
  {
    term: 'messenger rna',
    definition:
      'An RNA copy of a gene that carries the sequence from DNA to the ribosome. Its three-base codons are read in order to assemble a chain of amino acids.',
  },
  {
    term: 'transfer rna',
    definition:
      'A small folded RNA molecule that carries one specific amino acid and matches it to the right codon on a messenger RNA. It acts as the adapter in translation.',
  },
  {
    term: 'ribosomal rna',
    definition:
      'RNA that forms the structural and catalytic core of the ribosome. It is the most abundant kind of RNA in a cell, and the part that joins amino acids is RNA, not protein.',
  },
  {
    term: 'ribozyme',
    definition:
      'An RNA molecule that catalyses a chemical reaction. Ribozymes showed that biological catalysis is not limited to proteins, and the ribosome itself is one.',
  },
  {
    term: 'reverse transcriptase',
    definition:
      'An enzyme that copies RNA back into DNA, against the usual direction of genetic information flow. Retroviruses such as HIV use it to write their genome into a host cell.',
  },
  {
    term: 'central dogma',
    definition:
      'The usual direction of genetic information flow: DNA to RNA to protein. The phrase is a summary of the common case, not an absolute law, because reverse transcription and prions exist.',
  },
  {
    term: 'uracil',
    definition:
      'One of the four bases in RNA, pairing with adenine. It takes the place of thymine in DNA and differs from it by lacking one small methyl group.',
  },

  // --- Nuclear chemistry ---
  {
    term: 'radioactivity',
    definition:
      'The spontaneous emission of particles or rays from an unstable atomic nucleus. It happens without heat, light or any chemical trigger, and it changes one element into another.',
  },
  {
    term: 'alpha decay',
    definition:
      'A radioactive process in which a nucleus emits a helium-4 nucleus, two protons and two neutrons. The atom moves two places down the periodic table, and the alpha particle stops quickly in air or paper.',
  },
  {
    term: 'beta decay',
    definition:
      'A radioactive process in which a neutron in a nucleus turns into a proton, or a proton into a neutron, and the nucleus emits an electron or a positron. The atom moves one place along the periodic table.',
  },
  {
    term: 'gamma ray',
    definition:
      'A very high-energy photon emitted by an excited atomic nucleus. It has no electric charge, so it travels far and needs dense shielding to stop it.',
  },
  {
    term: 'nuclear fission',
    definition:
      'The splitting of a heavy nucleus, usually after it absorbs a neutron, into two lighter nuclei plus more neutrons and a large release of energy. It is the reaction in current nuclear reactors.',
  },
  {
    term: 'nuclear fusion',
    definition:
      'The joining of two light nuclei into a heavier one, which releases energy. Stars run on it, and copying it in a controlled reactor is hard because the nuclei repel each other.',
  },
  {
    term: 'chain reaction',
    definition:
      'A self-sustaining sequence of nuclear fissions in which the neutrons from one split trigger further splits. It can run steadily in a reactor or rapidly in a weapon.',
  },
  {
    term: 'critical mass',
    definition:
      'The smallest amount of fissile material that can sustain a chain reaction. It depends on shape, purity, density and surrounding material, not on the mass alone.',
  },
  {
    term: 'radioactive tracer',
    definition:
      'A small amount of a radioactive isotope used to follow a substance through a body, a pipe or a process. Its radiation acts as a signal, and its half-life is chosen to fade quickly.',
  },
  {
    term: 'ionising radiation',
    definition:
      'Radiation with enough energy to knock electrons out of atoms and break chemical bonds, including DNA. X-rays, gamma rays and alpha and beta particles are ionising; ordinary light is not.',
  },
  {
    term: 'sievert',
    definition:
      'The unit of radiation dose that accounts for biological effect, abbreviated Sv. One sievert is 1,000 millisieverts, and a chest X-ray delivers roughly 0.1 millisieverts.',
  },
  {
    term: 'binding energy',
    definition:
      'The energy that holds a nucleus together, equal to the mass that would be released if its protons and neutrons were separated. Per nucleon it peaks near iron, which is why both fission and fusion can release energy.',
  },
  {
    term: 'electron volt',
    definition:
      'The energy an electron gains when it moves through a potential difference of one volt, about 1.6 times 10 to the minus 19 joules. Chemical bonds involve a few electronvolts; nuclear reactions involve millions.',
  },

  // --- Minerals ---
  {
    term: 'mineral',
    definition:
      'A naturally occurring crystalline solid formed by geological processes, with a definite chemical composition. Ice in a snowbank counts; the ice in a drink does not, because it was made in a freezer.',
  },
  {
    term: 'crystal lattice',
    definition:
      'The repeating three-dimensional arrangement of atoms in a crystal. Its symmetry decides the shape of the crystal and the directions in which it tends to break.',
  },
  {
    term: 'silicate',
    definition:
      'A mineral built around silicon and oxygen, usually as a tetrahedron of one silicon atom and four oxygen atoms. Silicates make up about 90 percent of Earth\u2019s crust.',
  },
  {
    term: 'silica tetrahedron',
    definition:
      'The basic unit of silicate minerals: a silicon atom at the centre with four oxygen atoms at the corners of a tetrahedron. Sharing the oxygens links the units into chains, sheets and frameworks.',
  },
  {
    term: 'mohs scale',
    definition:
      'A ten-point scale of relative scratch hardness, introduced by Friedrich Mohs in 1812, from talc at 1 to diamond at 10. The steps are ordinal, not equal increases in hardness.',
  },
  {
    term: 'cleavage',
    definition:
      'The tendency of a mineral to split along flat surfaces where its crystal lattice is weakest. Mica peels into sheets along a perfect cleavage; quartz has none and breaks with a curved fracture.',
  },
  {
    term: 'ore',
    definition:
      'A rock or mineral body that can be mined at a profit for a useful element. Whether something is ore depends on grade, processing cost and market price, not on the mineral alone.',
  },
  {
    term: 'mineraloid',
    definition:
      'A naturally occurring solid that has a mineral-like composition but no repeating crystal lattice. Opal is the usual example, because its silica is amorphous.',
  },
  {
    term: 'x-ray diffraction',
    definition:
      'A technique that shines X-rays through a crystal and records how the atoms scatter them. The pattern reveals the arrangement of atoms and is the standard proof of a mineral\u2019s structure.',
  },
  {
    term: 'biomineralization',
    definition:
      'The formation of hard minerals by living organisms, such as calcium carbonate in shells and calcium phosphate in bones and teeth. It is one of the main ways biologically made minerals enter the geological record.',
  },

  // --- Medicinal chemistry ---
  {
    term: 'medicinal chemistry',
    definition:
      'The branch of chemistry that designs and modifies molecules to make them useful as medicines. It works on both what a molecule does to a biological target and what the body does to the molecule.',
  },
  {
    term: 'drug target',
    definition:
      'The molecule in the body that a drug binds to in order to change a biological process, usually a protein such as an enzyme, receptor, channel or transporter.',
  },
  {
    term: 'lead compound',
    definition:
      'A molecule that shows some useful activity against a target and is used as the starting point for making improved relatives. A lead is not a drug yet; it is the first foothold.',
  },
  {
    term: 'structure-activity relationship',
    definition:
      'The study of how changing parts of a molecule changes its biological effect. Making one close relative at a time and testing each builds a map of which parts of the molecule matter.',
  },
  {
    term: 'pharmacokinetics',
    definition:
      'What the body does to a drug: how it is absorbed, distributed, broken down and removed. A molecule can bind its target well and still fail if it never reaches the target in useful amounts.',
  },
  {
    term: 'bioavailability',
    definition:
      'The fraction of a dose of a drug that reaches the bloodstream unchanged. A drug taken by mouth can lose much of its dose to stomach acid, gut enzymes and the liver before it ever circulates.',
  },
  {
    term: 'lipinski rule of five',
    definition:
      'A rough set of filters for whether a molecule is likely to be absorbed when swallowed: molecular weight under 500, logP under 5, no more than 5 hydrogen-bond donors and no more than 10 acceptors. Many useful drugs break one or more of the rules.',
  },
  {
    term: 'prodrug',
    definition:
      'A compound that is inactive as taken and is converted into the active drug by chemistry in the body. Prontosil, an early antibacterial dye, is a prodrug that releases sulfanilamide.',
  },
  {
    term: 'chemotherapy',
    definition:
      'The use of a chemical to treat disease, especially a synthetic drug aimed at an infectious organism or a cancer cell. Paul Ehrlich coined the term in the early twentieth century, before it became almost a synonym for cancer treatment.',
  },
  {
    term: 'enantiomer',
    definition:
      'One of two mirror-image forms of the same molecule that cannot be laid on top of each other. They have the same formula but can act differently in the body, which is why ibuprofen is sold as a mixture in which one form does the work.',
  },

  // --- Coordination chemistry ---
  {
    term: 'coordination compound',
    definition:
      'A metal ion surrounded by molecules or ions called ligands, each donating an electron pair to the metal. Haemoglobin and cisplatin are coordination compounds.',
  },
  {
    term: 'ligand',
    definition:
      'A molecule or ion that binds to a metal by donating an electron pair. Water, ammonia, chloride and the porphyrin ring of haemoglobin are all ligands.',
  },
  {
    term: 'coordination number',
    definition:
      'The number of donor atoms bound directly to a metal ion in a complex. Six, giving an octahedral shape, is especially common, and four is often square planar or tetrahedral.',
  },
  {
    term: 'polydentate',
    definition:
      'Describing a ligand that binds through more than one donor atom. EDTA is polydentate because it grips a metal through six donor atoms at once.',
  },
  {
    term: 'chelate',
    definition:
      'A metal complex in which a ligand grips the metal through two or more donor atoms, forming a ring like a claw. The extra grip and the effect on disorder make chelates unusually stable.',
  },
  {
    term: 'ligand field theory',
    definition:
      'The model that explains how ligands split the energies of a metal\u2019s d orbitals. The size of the split explains the colour and magnetism of many transition-metal complexes.',
  },
  {
    term: 'octahedral',
    definition:
      'A shape with six groups around a centre, at the corners of an eight-faced solid. It is the commonest geometry for six-coordinate metal complexes.',
  },
  {
    term: 'square planar',
    definition:
      'A shape with four groups around a centre in one flat plane. It is common for platinum(II) and some other d8 metal complexes.',
  },
  {
    term: 'paramagnetic',
    definition:
      'Describing a substance with unpaired electrons that is weakly pulled into a magnetic field. Many transition-metal complexes are paramagnetic, which is a clue to how their electrons are arranged.',
  },

  // --- Proteins ---
  {
    term: 'protein',
    definition:
      'A chain of amino acids folded into a specific three-dimensional shape. Proteins carry out most of the work in a cell, including catalysis, structure, transport and signalling.',
  },
  {
    term: 'amino acid',
    definition:
      'One of the twenty building blocks that are linked to make proteins. Each has an amino group, a carboxyl group and a side chain that gives it its own chemical character.',
  },
  {
    term: 'peptide bond',
    definition:
      'The bond that links two amino acids in a chain. It forms when a carboxyl group reacts with an amino group and a water molecule is released, which is why building a chain is called a condensation reaction.',
  },
  {
    term: 'primary structure',
    definition:
      'The sequence of amino acids in a protein chain. The sequence is written from one end to the other and determines how the chain can fold.',
  },
  {
    term: 'secondary structure',
    definition:
      'Local folding of a protein backbone into regular shapes held by hydrogen bonds, mainly the alpha helix and the beta sheet. It depends on the peptide bonds, not on the side chains.',
  },
  {
    term: 'tertiary structure',
    definition:
      'The overall three-dimensional shape of a single protein chain. It is held together by interactions between side chains, including oily regions hiding from water.',
  },
  {
    term: 'quaternary structure',
    definition:
      'The assembly of two or more protein chains into one working complex. Haemoglobin, built from four chains, is the classic example.',
  },
  {
    term: 'alpha helix',
    definition:
      'A common secondary structure in which a protein chain coils into a spiral, held by hydrogen bonds between backbone atoms about four residues apart. Pauling, Corey and Branson proposed it in 1951.',
  },
  {
    term: 'beta sheet',
    definition:
      'A secondary structure in which two or more stretches of a protein chain lie side by side and join through hydrogen bonds, forming a flat pleated sheet.',
  },
  {
    term: 'chaperone',
    definition:
      'A protein that helps other proteins fold or refold and prevents them from clumping together. Cells have several families of chaperones that use energy from ATP to do this.',
  },
  {
    term: 'prion',
    definition:
      'A misfolded protein that can make normal copies of the same protein adopt its abnormal shape. Prions spread disease without any DNA or RNA, and they are the cause of Creutzfeldt-Jakob disease and mad cow disease.',
  },
  {
    term: 'hydrophobic effect',
    definition:
      'The tendency of oily, water-repelling parts of molecules to cluster together in water, because water molecules gain freedom when they are released from the oily surface. It is a major force driving protein folding and membrane assembly.',
  },

  // --- Chromatography ---
  {
    term: 'chromatography',
    definition:
      'A family of methods that separates a mixture by letting it move past a material that holds different molecules with different strength. The name was coined from the Greek for colour writing after plant pigments separated into bands.',
  },
  {
    term: 'stationary phase',
    definition:
      'The material in chromatography that stays in place and slows molecules down. It can be a powder, a film or a surface with chemically bonded groups.',
  },
  {
    term: 'mobile phase',
    definition:
      'The fluid in chromatography that carries the sample through or over the stationary phase. It is a gas in gas chromatography and a liquid in liquid chromatography.',
  },
  {
    term: 'retention factor',
    definition:
      'In thin-layer or paper chromatography, the distance a spot moves divided by the distance the solvent front moves. A value near 0 means the compound is held tightly by the stationary phase; near 1 means it is carried along easily.',
  },
  {
    term: 'thin-layer chromatography',
    definition:
      'A quick separation on a plate coated with a thin layer of silica, with a liquid solvent climbing by capillary action. Dyes and many other compounds appear as visible spots at characteristic heights.',
  },
  {
    term: 'gas chromatography',
    definition:
      'A separation in which a gas carries vaporised sample through a long column coated with a liquid or polymer. Volatile compounds leave at different retention times, and the method is often joined to a mass spectrometer.',
  },
  {
    term: 'high-performance liquid chromatography',
    definition:
      'A liquid separation that pumps solvent at high pressure through a column of very small particles. It can separate non-volatile and heat-sensitive compounds such as drugs and proteins.',
  },
  {
    term: 'reverse phase',
    definition:
      'A liquid chromatography setup with a non-polar stationary phase and a polar mobile phase. Polar molecules leave first, while oily molecules are held longer.',
  },

  // --- Metals ---
  {
    term: 'metal',
    definition:
      'An element whose atoms lose electrons relatively easily and pack into a lattice with shared outer electrons. Metals conduct heat and electricity and can be bent or drawn without breaking.',
  },
  {
    term: 'metallic bond',
    definition:
      'The attraction between positive metal ions in a lattice and the sea of outer electrons shared across the whole piece. It explains why metals conduct and why rows of atoms can slide.',
  },
  {
    term: 'alloy',
    definition:
      'A material made by mixing a metal with one or more other elements, usually to make it harder, stronger or more resistant to corrosion. Steel and bronze are common alloys.',
  },
  {
    term: 'blast furnace',
    definition:
      'A tall furnace that extracts iron from its ore by blowing hot air through a mixture of ore, coke and limestone. Carbon monoxide removes oxygen from the iron oxide and molten iron collects at the bottom.',
  },
  {
    term: 'rust',
    definition:
      'The flaky, porous iron oxide that forms when iron is exposed to water and oxygen. Because it does not seal the surface, more metal keeps corroding underneath.',
  },
  {
    term: 'galvanising',
    definition:
      'Coating steel with zinc to protect it from rust. The zinc corrodes first and so protects the iron, and it also seals the surface from water and air.',
  },
  {
    term: 'transition metal',
    definition:
      'A metal in the central d-block of the periodic table, such as iron, copper, chromium or gold. These metals often form coloured compounds, take several oxidation states and make good catalysts.',
  },
  {
    term: 'stainless steel',
    definition:
      'A steel alloy that contains chromium, usually around 10 percent or more. A thin chromium oxide layer forms on the surface and protects the metal from rust.',
  },
  {
    term: 'steel',
    definition:
      'An alloy of iron with a small amount of carbon, usually under 2 percent. The carbon content and heat treatment control how hard or tough the steel is.',
  },
  {
    term: 'alkali metal',
    definition:
      'An element in group 1 of the periodic table, such as sodium or potassium. Each has one outer electron and reacts strongly with water.',
  },
  {
    term: 'metalloid',
    definition:
      'An element with some properties of metals and some of non-metals, such as silicon, germanium or arsenic. Metalloids are often used as semiconductors.',
  },
  {
    term: 'ionisation energy',
    definition:
      'The energy needed to remove one electron from an atom in the gas phase. It increases across a period and decreases down a group.',
  },
  {
    term: 'periodic table',
    definition:
      'The chart that arranges the elements in order of proton number so that elements with similar chemistry fall in the same column.',
  },

  // --- Non-metals ---
  {
    term: 'non-metal',
    definition:
      'An element that holds its outer electrons tightly, so it tends to gain or share them rather than give them away. Non-metals are usually poor conductors and include oxygen, carbon, nitrogen and chlorine.',
  },
  {
    term: 'halogen',
    definition:
      'An element in group 17 of the periodic table, such as fluorine, chlorine, bromine or iodine. Each has seven outer electrons and reacts strongly to gain one more.',
  },
  {
    term: 'noble gas',
    definition:
      'An element in group 18 of the periodic table, such as helium, neon or argon. These gases have full outer shells, so they are very reluctant to react.',
  },
  {
    term: 'nitrogen fixation',
    definition:
      'The process of turning nitrogen gas from the air into compounds that living things can use. Some bacteria do it naturally, and the Haber process does it in factories.',
  },
  {
    term: 'Haber process',
    definition:
      'The industrial reaction of nitrogen with hydrogen over an iron catalyst at high pressure to make ammonia, mostly for fertiliser.',
  },
  {
    term: 'allotrope',
    definition:
      'A form of an element in the same physical state that differs in how the atoms are joined. Diamond and graphite are both allotropes of carbon.',
  },
  {
    term: 'ozone',
    definition:
      'A form of oxygen with three atoms per molecule, O3. High in the atmosphere it blocks harmful ultraviolet light; near the ground it is an irritant and part of smog.',
  },

  // --- Reactions ---
  {
    term: 'substitution reaction',
    definition:
      'A reaction in which one atom or group in a molecule is replaced by another. In organic chemistry a nucleophile often replaces a leaving group such as a halide.',
  },
  {
    term: 'elimination reaction',
    definition:
      'A reaction that removes atoms from two neighbouring carbons and forms a double bond between them. Heat and a strong base usually favour it.',
  },
  {
    term: 'addition reaction',
    definition:
      'A reaction that adds atoms across a double or triple bond, turning it into a single bond or making a saturated product. Hydrogenation of an alkene is an example.',
  },
  {
    term: 'nucleophilic substitution',
    definition:
      'A replacement reaction in which an electron-rich species attacks a carbon and displaces a leaving group. It can go in one step (SN2) or in two steps through a carbocation (SN1).',
  },
  {
    term: 'carbocation',
    definition:
      'A carbon atom with a positive charge and only three bonds, formed as an intermediate in some reactions. It is flat and can be attacked from either side.',
  },
  {
    term: 'leaving group',
    definition:
      'The group that departs with the electrons of a broken bond during substitution or elimination. Halide ions are common leaving groups.',
  },
  {
    term: 'hydrogenation',
    definition:
      'Adding hydrogen across a double or triple bond, usually over a nickel, palladium or platinum catalyst. It turns alkenes into alkanes and can harden oils.',
  },
  {
    term: 'mechanism',
    definition:
      'A step-by-step account of how bonds break and form in a reaction, drawn with curly arrows to show electron movement. It is a model supported by rate, isotope and stereochemical evidence.',
  },

  // --- Functional groups ---
  {
    term: 'functional group',
    definition:
      'A small cluster of atoms with a characteristic bonding pattern that gives a molecule its main chemical behaviour. The rest of the molecule acts as a scaffold that carries the group.',
  },
  {
    term: 'alcohol',
    definition:
      'A compound with an OH group attached to a carbon atom. Ethanol is the alcohol in drinks, and methanol and propan-2-ol are common industrial examples.',
  },
  {
    term: 'aldehyde',
    definition:
      'A compound whose carbonyl group (C=O) is attached to at least one hydrogen atom. Aldehydes are easily oxidised to carboxylic acids and give a silver mirror with Tollens reagent.',
  },
  {
    term: 'ketone',
    definition:
      'A compound whose carbonyl group (C=O) is attached to two carbon groups. Propanone, also called acetone, is the simplest common example.',
  },
  {
    term: 'carboxylic acid',
    definition:
      'A compound with a carboxyl group, a carbonyl and an OH on the same carbon. It is acidic and is named with the ending -oic acid, as in ethanoic acid, the acid in vinegar.',
  },
  {
    term: 'ester',
    definition:
      'A compound made when a carboxylic acid and an alcohol join and lose water. Esters often have fruity smells and are used as solvents, flavours and fragrances.',
  },
  {
    term: 'amine',
    definition:
      'A compound containing nitrogen bonded to carbon groups, with a lone pair on the nitrogen. Amines are basic and often act as nucleophiles.',
  },
  {
    term: 'IUPAC nomenclature',
    definition:
      'The international system of rules for naming chemical compounds. For organic molecules it names the longest carbon chain, gives the main functional group a suffix and numbers the chain to locate each group.',
  },

  // --- Periodic table ---
  {
    term: 'group',
    definition:
      'A vertical column of the periodic table. Elements in the same group have the same number of outer-shell electrons and similar chemistry.',
  },
  {
    term: 'period',
    definition:
      'A horizontal row of the periodic table. Going across a period adds one proton and one outer-shell electron at a time.',
  },
  {
    term: 'valence electron',
    definition:
      'An electron in the outermost shell of an atom. Valence electrons take part in bonding and reactions, and their number repeats down each group of the periodic table.',
  },
  {
    term: 's-block',
    definition:
      'The left part of the periodic table, groups 1 and 2, where s orbitals are being filled. It contains the alkali metals and alkaline earth metals.',
  },
  {
    term: 'p-block',
    definition:
      'The right part of the periodic table, groups 13 to 18, where p orbitals are being filled. It contains metals, metalloids and non-metals, including the halogens and noble gases.',
  },
  {
    term: 'd-block',
    definition:
      'The central part of the periodic table where d orbitals are being filled. It contains the transition metals such as iron, copper and gold.',
  },
  {
    term: 'f-block',
    definition:
      'The two extra rows printed below the main table, where f orbitals are being filled. It contains the lanthanides and actinides.',
  },
  {
    term: 'lanthanide',
    definition:
      'One of the fifteen elements from lanthanum to lutetium, in the first row of the f-block. Lanthanides are used in magnets, lasers and phosphors.',
  },
  {
    term: 'actinide',
    definition:
      'One of the fifteen elements from actinium to lawrencium, in the second row of the f-block. All actinides are radioactive, and uranium and plutonium are the best known.',
  },

  // --- The evolution of whales ---
  {
    term: 'artiodactyl',
    definition:
      'An even-toed hoofed mammal, such as a cow, deer, pig or hippopotamus. Whales and dolphins are artiodactyls too, placed inside the group by DNA evidence.',
  },
  {
    term: 'cetacean',
    definition:
      'A member of the group that contains whales, dolphins and porpoises. Cetaceans are mammals that live entirely in water, with flippers, a tail fluke and no visible hind legs.',
  },
  {
    term: 'involucrum',
    definition:
      'A thick lip of dense bone on the middle-ear bone of whales and their closest fossil relatives. It helps them hear underwater, and Indohyus already had it.',
  },
  {
    term: 'pakicetid',
    definition:
      'One of the earliest whales, from the early Eocene of Pakistan and India. Pakicetids were small, four-legged, hoofed animals that already had whale-like ear bones.',
  },
  {
    term: 'ambulocetus',
    definition:
      'An early whale from the Eocene of Pakistan, about three metres long, with strong hind legs and large feet. It could walk on land and probably swam like an otter.',
  },
  {
    term: 'protocetid',
    definition:
      'A group of early whales from the Eocene, with front flippers and still-useful hind legs. Many protocetid fossils come from Pakistan and India.',
  },
  {
    term: 'basilosaurid',
    definition:
      'A group of fully aquatic whales from the late Eocene. Basilosaurids had flippers, a long tail and tiny hind legs, and they were among the first whales to live wholly in the sea.',
  },
  {
    term: 'apical ectodermal ridge',
    definition:
      'A strip of tissue at the tip of a growing limb bud that keeps the limb growing. In dolphins this ridge stops working early, and the hind limb bud regresses.',
  },
  {
    term: 'fluke',
    definition:
      'One of the two flat lobes of a whale tail. A fluke has no bones and is made of dense fibrous tissue, and it moves up and down to push the whale forward.',
  },
  {
    term: 'blubber',
    definition:
      'A thick layer of fat under the skin of whales and some other marine mammals. It stores energy, provides buoyancy and slows heat loss in cold water.',
  },
  {
    term: 'echolocation',
    definition:
      'Finding objects by making sounds and listening to the echoes. Toothed whales, bats and some birds use it, and their hearing systems show convergent evolution.',
  },
  {
    term: 'melon organ',
    definition:
      'A rounded organ of fat in the forehead of toothed whales. It focuses clicks into a beam and helps the animal direct its echolocation.',
  },
  {
    term: 'baleen',
    definition:
      'Combs of keratin that hang from the upper jaw of filter-feeding whales. Baleen whales take in water and food, then push the water out through the plates and keep the krill or fish.',
  },
  {
    term: 'acoustic impedance',
    definition:
      'The product of a material density and the speed of sound in it. A large difference in acoustic impedance between two materials makes most sound reflect at the boundary.',
  },
  {
    term: 'tympanic bulla',
    definition:
      'The dense, enlarged ear bone that surrounds the middle ear in whales. It is heavy and compact, which helps sound reach the inner ear in water.',
  },

  // --- CRISPR and bacterial immunity ---
  {
    term: 'restriction enzyme',
    definition:
      'A bacterial enzyme that cuts DNA at a specific short sequence. Bacteria use restriction enzymes as a defence against viruses, and laboratories use them to cut DNA at known places.',
  },
  {
    term: 'crispr array',
    definition:
      'A stretch of bacterial or archaeal DNA that holds short repeats separated by spacers taken from past invaders. A CRISPR array works as a genetic memory of infection.',
  },
  {
    term: 'spacer',
    definition:
      'A short piece of DNA from a virus or plasmid that is stored between the repeats of a CRISPR array. The spacer guides the defence system to the matching invader next time.',
  },
  {
    term: 'cas1-cas2',
    definition:
      'The two-protein complex that captures a piece of invader DNA and inserts it into a CRISPR array as a new spacer. It is the memory-writing part of the CRISPR system.',
  },
  {
    term: 'crrna',
    definition:
      'CRISPR RNA. A short RNA copied from a spacer that carries the sequence of a past invader and guides a Cas protein to the matching DNA.',
  },
  {
    term: 'tracrrna',
    definition:
      'Trans-activating CRISPR RNA. A small RNA that pairs with CRISPR RNA and helps it bind to the Cas protein. In engineered systems the two are often joined into one guide RNA.',
  },
  {
    term: 'protospacer',
    definition:
      'The short sequence in an invading genome that matches a spacer in a CRISPR array. The invader sequence is the target, and the spacer is the copy kept by the bacterium.',
  },
  {
    term: 'protospacer adjacent motif',
    definition:
      'A short sequence beside a protospacer that a Cas protein needs in order to cut. In the common Cas9 system the motif is NGG, where N can be any base.',
  },
  {
    term: 'cas9',
    definition:
      'The Cas protein that cuts DNA in the type II CRISPR system. It uses a guide RNA to find a matching sequence and cuts both DNA strands near a PAM.',
  },
  {
    term: 'guide rna',
    definition:
      'A short RNA that directs a Cas protein to one DNA sequence. In the laboratory, the CRISPR RNA and tracrRNA are often joined into a single guide RNA.',
  },
  {
    term: 'off-target effect',
    definition:
      'An unintended cut or change at a site other than the chosen target. Off-target effects are a key safety question for gene editing, and they depend on the guide and on the cell.',
  },
  {
    term: 'anti-crispr',
    definition:
      'A protein made by some bacteriophages that shuts down a bacterial CRISPR system. Anti-CRISPR proteins are part of the arms race between viruses and bacteria.',
  },
  {
    term: 'base editing',
    definition:
      'A form of gene editing that changes one DNA base without cutting both strands. It uses a Cas protein that has lost its cutting activity, attached to a chemical enzyme that alters a base.',
  },

  // --- Lactase persistence ---
  {
    term: 'lactase',
    definition:
      'The enzyme in the lining of the small intestine that splits lactose, the sugar in milk, into glucose and galactose. Most mammals stop making it after weaning.',
  },
  {
    term: 'lactose',
    definition:
      'A sugar made of glucose and galactose that is found in milk. It needs the enzyme lactase to be split before the gut can absorb it.',
  },
  {
    term: 'lactase persistence',
    definition:
      'The continued production of lactase into adulthood, so an adult can digest a large amount of lactose without symptoms. It is controlled by variants near the lactase gene and is inherited as a dominant trait.',
  },
  {
    term: 'lactase non-persistence',
    definition:
      'The normal mammalian pattern in which lactase production falls after weaning. It is not a disease, though many people with it get symptoms after drinking a large glass of milk.',
  },
  {
    term: 'mcm6',
    definition:
      'A gene next to the human lactase gene. Several variants inside its introns act as switches that keep the lactase gene active in adults.',
  },
  {
    term: 'enhancer',
    definition:
      'A short piece of non-coding DNA that boosts the expression of a gene, sometimes at a distance. The lactase persistence variants sit in an enhancer that acts on the lactase gene.',
  },
  {
    term: 'lactose malabsorption',
    definition:
      'The state in which lactose is not fully digested in the small intestine and reaches the large intestine, where bacteria ferment it. It can cause gas, bloating and loose stools.',
  },
  {
    term: 'lactose intolerance',
    definition:
      'The set of symptoms, such as cramps and diarrhoea, that some people get after eating lactose. It is caused by lactose malabsorption, and it is different from milk allergy.',
  },
  {
    term: 'pastoralist',
    definition:
      'A person or group that keeps herds of animals, such as cattle, sheep or goats, and moves or settles to feed them. Pastoralist groups in Africa and Europe have high rates of lactase persistence.',
  },
  {
    term: 'selection coefficient',
    definition:
      'A measure of how much a variant raises or lowers survival and reproduction compared with its alternative. A coefficient of 0.05 means carriers leave about five percent more offspring each generation.',
  },
  {
    term: 'ancient dna',
    definition:
      'DNA recovered from old bones, teeth, seeds or other remains. It lets researchers follow allele frequencies through time and test when selection acted.',
  },
  {
    term: 'dairying',
    definition:
      'The keeping of animals for milk and the use of that milk for food. Dairying began in several regions thousands of years ago, before lactase persistence became common.',
  },
  {
    term: 'niche construction',
    definition:
      'The process by which organisms change their environment in ways that feed back on their own evolution. Herding animals for milk is a human example.',
  },

  // --- Cephalopod intelligence ---
  {
    term: 'cephalopod',
    definition:
      'A mollusc of the group that contains octopuses, squid, cuttlefish and nautiluses. Cephalopods have arms or tentacles and a well-developed nervous system.',
  },
  {
    term: 'vertical lobe',
    definition:
      'A part of the octopus brain involved in learning and memory. Damage to the vertical lobe changes how octopuses learn from touch and from experience.',
  },
  {
    term: 'sucker',
    definition:
      'A round cup on an octopus arm or a squid tentacle that grips surfaces. Octopus suckers also contain chemical and touch receptors, so an arm can taste what it touches.',
  },
  {
    term: 'somatotopic map',
    definition:
      'A point-for-point map of the body in the brain, where each body part has its own region. The octopus motor system does not have a simple map of this kind.',
  },
  {
    term: 'protocadherin',
    definition:
      'A cell-surface protein that helps cells recognise and stick to one another. The octopus genome has an expanded family of these genes, and they are active in the nervous system.',
  },
  {
    term: 'rna editing',
    definition:
      'A change made to an RNA molecule after it is copied from DNA. In cephalopods many RNA sites are edited, which can change the protein that the RNA makes.',
  },
  {
    term: 'adar',
    definition:
      'The family of enzymes that convert adenosine to inosine in RNA. Cephalopods have active ADAR enzymes and use this editing widely in nerve and muscle genes.',
  },
  {
    term: 'chromatophore',
    definition:
      'A pigment-filled cell in the skin of cephalopods. Muscles around each chromatophore stretch it to show colour or relax to hide it, so the animal can change pattern in an instant.',
  },
  {
    term: 'semelparity',
    definition:
      'A life history in which an organism reproduces once and then dies. Most octopuses are semelparous, and females often guard their eggs until they die.',
  },
  {
    term: 'physarum polycephalum',
    definition:
      'A species of plasmodial slime mould used in laboratory studies of movement, memory and problem solving. Its feeding body is one large cell with many nuclei.',
  },
  {
    term: 'myxomycete',
    definition:
      'A plasmodial slime mould, a group of single-celled organisms that form fruiting bodies and spores. Myxomycetes belong to Amoebozoa, not to the fungi.',
  },
  {
    term: 'plasmodium',
    definition:
      'The feeding stage of a plasmodial slime mould. It is a spreading mass of veins with many nuclei in one continuous cell.',
  },
  {
    term: 'syncytium',
    definition:
      'A single cell that contains many nuclei without dividing into separate cells. A slime mould plasmodium is a syncytium.',
  },
  {
    term: 'protoplasm',
    definition:
      'The living contents of a cell, including the fluid, the proteins and the small molecules inside. In a slime mould the protoplasm streams through the veins.',
  },
  {
    term: 'sporangium',
    definition:
      'A small stalked body that a slime mould forms when food runs out. It makes spores that are carried away to new places.',
  },
  {
    term: 'sclerotium',
    definition:
      'A hard, dry resting body that a slime mould forms when conditions become harsh. When water returns, the mould can revive from it.',
  },
  {
    term: 'shuttle streaming',
    definition:
      'The back-and-forth flow of protoplasm along the veins of a slime mould, reversing every minute or two. Tubes that carry more flow widen, and quiet tubes shrink.',
  },
  {
    term: 'actomyosin',
    definition:
      'The pair of proteins actin and myosin, which slide past each other to make a cell contract. The same system drives animal muscle and slime mould streaming.',
  },
  {
    term: 'externalized memory',
    definition:
      'A record of past movement kept outside the body, such as the slime trail that a mould leaves and later avoids. It helps an organism without a brain find a way out of a trap.',
  },
  {
    term: 'chemotaxis',
    definition:
      'Directed movement of a cell or organism toward or away from a chemical. Slime moulds show chemotaxis when they move toward food or turn away from quinine.',
  },
  {
    term: 'habituation',
    definition:
      'A simple form of learning in which a response to a repeated harmless stimulus gets weaker. The response returns after a rest, which separates habituation from tiredness.',
  },
  {
    term: 'steiner tree',
    definition:
      'The shortest network of lines that connects a set of points, with new junctions allowed. Finding the best Steiner tree is hard for large sets, and slime mould networks come close.',
  },
  {
    term: 'retrotransposon',
    definition:
      'A transposable element that moves by making an RNA copy and then a DNA copy of it. The new copy lands elsewhere, so retrotransposons can build up in a genome.',
  },
  {
    term: 'dna transposon',
    definition:
      'A transposable element that moves as DNA, cut out by a transposase and inserted at a new place. This class is also called cut and paste.',
  },
  {
    term: 'transposase',
    definition:
      'The enzyme that a DNA transposon makes to cut itself out of a chromosome and insert it elsewhere. It recognises the two ends of the element.',
  },
  {
    term: 'controlling element',
    definition:
      'The name Barbara McClintock gave to maize genetic elements such as Ac and Ds that could move and change the activity of genes. The word transposon later replaced it.',
  },
  {
    term: 'alu element',
    definition:
      'A short transposable element of about 300 base pairs found only in primates. The human genome has more than a million copies, making up about 10 percent of it.',
  },
  {
    term: 'line-1',
    definition:
      'A long retrotransposon that is the most common type of transposable element in mammals. Most human copies are broken, and a small number are still active.',
  },
  {
    term: 'endogenous retrovirus',
    definition:
      'The remains of a virus that wrote its genome into a host genome and stayed in the germ line. Most are inactive, and some genes have been taken over by the host.',
  },
  {
    term: 'syncytin',
    definition:
      'A gene in mammals that helps cells fuse to form the placenta. It came from the envelope gene of an ancient retrovirus.',
  },
  {
    term: 'pirna',
    definition:
      'A small RNA that guides the defence against transposons in animal germ cells. Piwi proteins read piRNAs and destroy matching transposon RNA.',
  },
  {
    term: 'dna methylation',
    definition:
      'The attachment of a small methyl group to DNA, often at a position called CpG. It usually delays or blocks the reading of the marked gene, and it is erased and rewritten in germ cells.',
  },
  {
    term: 'germline',
    definition:
      'The cells that produce eggs or sperm and pass genetic information to the next generation. Changes in the germline can be inherited.',
  },
  {
    term: 'selfish dna',
    definition:
      'A piece of DNA whose only advantage is its own copying, even if it does not help the organism. The idea was put forward by Orgel and Crick in 1980.',
  },
  {
    term: 'insertional mutagenesis',
    definition:
      'Damage that happens when a transposable element lands in a gene and disrupts it. New insertions are rare but can cause disease.',
  },
  {
    term: 'genomic imprinting',
    definition:
      'A system in which only the copy of a gene from one parent is active, and the copy from the other parent is silenced. The marks are reset in the germline of each generation.',
  },
  {
    term: 'imprinting control region',
    definition:
      'A DNA region that carries a different methylation mark on the maternal and paternal chromosomes. It decides which genes in a cluster are switched on.',
  },
  {
    term: 'insulator',
    definition:
      'A DNA element that blocks an enhancer from switching on a promoter. In the Igf2 and H19 cluster, a protein called CTCF binds an unmethylated insulator on the maternal chromosome.',
  },
  {
    term: 'long non-coding rna',
    definition:
      'An RNA molecule that is not translated into protein and helps control gene activity. H19 is one, and other long non-coding RNAs silence whole clusters of imprinted genes.',
  },
  {
    term: 'uniparental disomy',
    definition:
      'A condition in which a child receives both copies of a chromosome from one parent and none from the other. It can cause Prader-Willi or Angelman syndrome depending on the parent.',
  },
  {
    term: 'parental conflict',
    definition:
      'The idea that maternal and paternal genes in offspring pull in different directions over resources from the mother. It is the leading explanation for genomic imprinting.',
  },
  {
    term: 'igf2',
    definition:
      'A gene that makes a growth factor and is active mainly from the paternal copy in mammals. It sits in a cluster with H19 on chromosome 11 in humans.',
  },
  {
    term: 'h19',
    definition:
      'A gene that makes a long non-coding RNA and is active mainly from the maternal copy. It shares a control region with Igf2.',
  },
  {
    term: 'ube3a',
    definition:
      'A gene whose product tags proteins for disposal in cells. It is active from the maternal copy in nerve cells, and loss of that copy causes Angelman syndrome.',
  },
  {
    term: 'prader-willi syndrome',
    definition:
      'A condition caused by loss of the paternal contribution of a region of chromosome 15. It brings weak muscles and feeding trouble in infancy and strong hunger later.',
  },
  {
    term: 'angelman syndrome',
    definition:
      'A condition caused by loss of the maternal contribution of a region of chromosome 15 or of the UBE3A gene. It brings severe learning disability, little speech and seizures.',
  },
  {
    term: 'carnivorous plant',
    definition:
      'A plant that captures animals and absorbs nutrients from their bodies. Most grow in poor, wet soil and still make sugar by photosynthesis.',
  },
  {
    term: 'bog',
    definition:
      'A wet, acid place where dead plant material builds up in water and rots slowly. Bogs hold few minerals, and many carnivorous plants live in them.',
  },
  {
    term: 'pitfall trap',
    definition:
      'A trap that is a hollow leaf or tube with fluid at the bottom. Prey slips in and cannot climb out; pitcher plants use traps of this kind.',
  },
  {
    term: 'snap trap',
    definition:
      'A trap that closes quickly on prey when a hair is touched. The Venus flytrap and the waterwheel plant use snap traps.',
  },
  {
    term: 'flypaper trap',
    definition:
      'A leaf or stem covered with sticky droplets that hold an insect when it lands. Sundews and butterworts use flypaper traps.',
  },
  {
    term: 'suction trap',
    definition:
      'A small underwater bladder that sucks in prey when a hair is touched. Bladderworts use suction traps.',
  },
  {
    term: 'lobster-pot trap',
    definition:
      'A one-way passage with inward-pointing hairs that lets prey enter and blocks the way out. Genlisea plants use traps of this shape.',
  },
  {
    term: 'peristome',
    definition:
      'The rim of a pitcher plant. On some species it is covered with water or nectar when wet and works as a slippery slide for insects.',
  },
  {
    term: 'pitcher plant',
    definition:
      'A plant whose leaf forms a pitcher or tube that holds fluid and traps prey. Several unrelated families contain pitcher plants.',
  },
  {
    term: 'venus flytrap',
    definition:
      'A plant with hinged leaves that snap shut on prey. It grows in a small area of coastal North and South Carolina in the United States.',
  },
  {
    term: 'bladderwort',
    definition:
      'A water plant of the genus Utricularia with small bladders that suck in tiny animals. It has no true roots and often grows in ponds and wet soil.',
  },
  {
    term: 'trigger hair',
    definition:
      'A small hair on the inner face of a Venus flytrap leaf. Touching it sets off an action potential that can lead to closure.',
  },
  {
    term: 'action potential',
    definition:
      'A fast electrical signal that travels along the surface of a cell. In a Venus flytrap it carries the news of a touch to the trap.',
  },
  {
    term: 'jasmonic acid',
    definition:
      'A plant hormone that signals wounding and defence against herbivores. In the Venus flytrap it also helps switch on digestion after prey is caught.',
  },
  {
    term: 'amoebozoa',
    definition:
      'A branch of single-celled life that contains the amoebae and the plasmodial slime moulds. It sits closer to animals than to fungi in the tree of life.',
  },
  {
    term: 'myxamoeba',
    definition:
      'The small single-celled stage that hatches from a slime mould spore. It feeds on bacteria and has one set of chromosomes.',
  },
  {
    term: 'swarm cell',
    definition:
      'A slime mould cell with two flagella that swims in very wet conditions. It can develop from the same cell as the myxamoeba.',
  },
  {
    term: 'intron',
    definition:
      'A stretch of DNA inside a gene that is cut out of the RNA copy before the protein is made. A gene can contain many introns.',
  },
  {
    term: 'tyrosine kinase',
    definition:
      'An enzyme that attaches a phosphate group to the amino acid tyrosine in a protein. Such enzymes often pass growth and activity signals in animals, and the slime mould Physarum has many of them too.',
  },
  {
    term: 'phytochrome',
    definition:
      'A light-sensing protein that reacts mainly to red and far-red light. Plants and some microbes use it to adjust growth and behaviour to light.',
  },
  {
    term: 'cryptochrome',
    definition:
      'A light-sensing protein that reacts mainly to blue light. Plants, animals and some microbes use it to set daily rhythms and to respond to light.',
  },
  {
    term: 'fermat point',
    definition:
      'The point inside a triangle where lines drawn from the three corners meet at 120 degrees. Roads from the corners to that point give the shortest network that joins them, when no angle is 120 degrees or more.',
  },
  {
    term: 'fault tolerance',
    definition:
      'The ability of a network to keep working when one of its parts fails. A loop has more fault tolerance than a single line, because a second route remains.',
  },
  {
    term: 'diffusion',
    definition:
      'The spreading of particles from crowded to less crowded places because of their random motion. It is fast over very short distances and slow over long ones.',
  },
  {
    term: 'cellular slime mould',
    definition:
      'A kind of slime mould in which separate cells gather into a multicellular body when food runs short. Dictyostelium is the standard example, and its cells do not fuse.',
  },
  {
    term: 'dictyostelium discoideum',
    definition:
      'A social amoeba used to study how single cells cooperate to build a fruiting body. Wild clones can cheat by taking fewer places in the dead stalk and more places in the spores.',
  },
  {
    term: 'insertion sequence',
    definition:
      'A short piece of DNA found in bacteria that can move from one place in a genome to another. An insertion sequence can land inside a gene and switch it off.',
  },
  {
    term: 'hybrid dysgenesis',
    definition:
      'A condition in the offspring of certain crosses in fruit flies, with mutations, sterility and chromosome breaks. In the P-M system it is caused by P elements that start to move.',
  },
  {
    term: 'p element',
    definition:
      'A family of transposons in the fruit fly Drosophila. P strains carry tens of copies, and the elements can move in the offspring of crosses between P and M strains.',
  },
  {
    term: 'integrase',
    definition:
      'An enzyme that inserts a piece of DNA into a chromosome. Retroviruses and many retrotransposons use one to place a new DNA copy into the genome.',
  },
  {
    term: 'transposon tagging',
    definition:
      'A method of finding a gene by letting a transposon insert into it. The inserted element acts as a tag that marks where the gene sits in the genome.',
  },
  {
    term: 'sleeping beauty',
    definition:
      'A working transposon rebuilt in 1997 from damaged Tc1-like elements found in fish. Researchers corrected the old mutations and used the restored element to insert DNA into fish, mouse and human cells.',
  },
  {
    term: 'v(d)j recombination',
    definition:
      'The cutting and joining of gene segments that gives antibodies and T-cell receptors their huge range of targets. RAG1 and RAG2 carry out the reaction in jawed vertebrates.',
  },
  {
    term: 'rag1',
    definition:
      'A protein that cuts DNA at signal sequences during V(D)J recombination. Its catalytic core is closely related to the transposase of Transib transposons.',
  },
  {
    term: 'rag2',
    definition:
      'A partner protein of RAG1 in V(D)J recombination. Genes for RAG1-like and RAG2-like proteins sit side by side in some Transib transposons.',
  },
  {
    term: 'transib transposon',
    definition:
      'A family of DNA transposons whose transposase is related to the core of RAG1. Transib elements are found in flies, mosquitoes and several other animals.',
  },
  {
    term: 'effective population size',
    definition:
      'The number of individuals that effectively contribute genes to the next generation of a population. A small effective population size makes random drift stronger compared with natural selection.',
  },
  {
    term: 'imprinting disorder',
    definition:
      'A condition caused by a fault in an imprinted region of the genome or in the machinery that marks it. Many such disorders affect growth, development and metabolism.',
  },
  {
    term: 'beckwith-wiedemann syndrome',
    definition:
      'An overgrowth condition linked to imprinted regions on chromosome 11. It can bring excessive growth and a higher risk of some childhood cancers.',
  },
  {
    term: 'silver-russell syndrome',
    definition:
      'A growth disorder that causes severe growth restriction. It is linked to changes in imprinted regions on chromosome 11 and chromosome 7.',
  },
  {
    term: 'assisted reproduction',
    definition:
      'Fertility treatment in which eggs, sperm or embryos are handled outside the body, as in in vitro fertilisation. Studies have looked at whether such treatments affect imprinting marks.',
  },
  {
    term: 'brown adipose tissue',
    definition:
      'A kind of fat that burns fuel to make heat instead of storing it. Young mammals use it to stay warm, and some imprinted genes affect its activity.',
  },
  {
    term: 'endosperm',
    definition:
      'The tissue inside a flowering plant seed that feeds the developing embryo. In most flowering plants it receives two maternal genomes and one paternal genome, and it is where plant imprinting is best seen.',
  },
  {
    term: 'ion channel',
    definition:
      'A protein pore in a cell membrane that lets particular ions pass in or out. Ion channels switch quickly between open and closed states and carry electrical signals in cells.',
  },
  {
    term: 'depolarization',
    definition:
      'A change in the voltage across a cell membrane toward a less negative value. Depolarization is one phase of an action potential in a Venus flytrap.',
  },
  {
    term: 'turgor',
    definition:
      'The pressure of water inside a plant cell pushing outward on the cell wall. Turgor helps keep plant cells firm and helps trigger hairs respond to touch.',
  },
  {
    term: 'kdm1',
    definition:
      'A potassium channel found in the trigger hairs of the Venus flytrap. It lets potassium ions flow back into sensory cells during an action potential, and blocking it reduces trap closure.',
  },
  {
    term: 'poisson process',
    definition:
      'A mathematical model for random events that happen independently at a constant average rate. It is used to estimate how often random touches would trigger a trap by chance.',
  },
  {
    term: 'nutrient use efficiency',
    definition:
      'The amount of growth or photosynthesis a plant gets for each unit of nutrient it takes up. Carnivorous plants have lower nutrient use efficiency than many non-carnivorous plants.',
  },
  {
    term: 'heterophylly',
    definition:
      'The making of more than one kind of leaf on the same plant. The pitcher plant Cephalotus is heterophyllous: it produces flat leaves and carnivorous pitcher leaves.',
  },
  {
    term: 'co-option',
    definition:
      'The evolutionary reuse of a structure, gene or protein for a new job. Carnivorous plants co-opted stress-responsive proteins for digesting prey.',
  },
  {
    term: 'mutualism',
    definition:
      'A relationship between two species in which both partners gain. The ant Camponotus schmitzi and its pitcher plant host form a mutualism.',
  },
  {
    term: 'camponotus schmitzi',
    definition:
      'A species of ant that lives only on the Bornean pitcher plant Nepenthes bicalcarata. It keeps the pitcher surfaces clean and eats other insects in the pitcher, which raises the plant\'s share of insect-derived nitrogen.',
  },
  {
    term: 'nepenthes bicalcarata',
    definition:
      'A tropical pitcher plant from Borneo with two sharp thorns under its lid. It hosts the ant Camponotus schmitzi and has a peristome that becomes slippery when wet.',
  },
  {
    term: 'sodium channel',
    definition:
      'A membrane protein that lets sodium ions pass through. The Venus flytrap uses a sodium channel called DmHKT1 to take up sodium from digested prey.',
  },
  {
    term: 'poiseuille law',
    definition:
      'A rule for slow, smooth flow through a tube: the flow rate rises with the fourth power of the tube radius when the pressure difference is fixed. Widening a tube a little raises its flow capacity a lot.',
  },
  {
    term: 'laminar flow',
    definition:
      'Smooth flow in which fluid moves in parallel layers without swirling or mixing across layers. Poiseuille law applies to this kind of flow.',
  },
  {
    term: 'positive feedback',
    definition:
      'A loop in which a change causes more of the same change. In a slime mould, more flow widens a tube, and a wider tube carries more flow.',
  },
  {
    term: 'biocomputing',
    definition:
      'The use of living cells or organisms to sense, route or compute something. Slime mould path finding and network design are examples.',
  },
  {
    term: 'fimicolous',
    definition:
      'Living on dung. About 10 percent of myxomycete species are fimicolous and cycle organic matter from animal droppings.',
  },
  {
    term: 'hexaploid',
    definition:
      'An organism or cell with six sets of chromosomes. Bread wheat is hexaploid, with A, B and D subgenomes from three ancestral species.',
  },
  {
    term: 'rna-directed dna methylation',
    definition:
      'A plant pathway in which small RNAs guide the addition of methyl groups to matching DNA. It silences many transposons and some genes.',
  },
  {
    term: 'transposition',
    definition:
      'The movement of a transposable element to a new position in the genome, either by cutting out and pasting elsewhere or by making a new copy.',
  },
  {
    term: 'dna methyltransferase',
    definition:
      'An enzyme that adds methyl groups to DNA. DNMT3A and DNMT3B add new marks, and DNMT1 copies existing marks onto new DNA strands.',
  },
  {
    term: 'tet enzyme',
    definition:
      'An enzyme that oxidises 5-methylcytosine, the methylated base in DNA, as the first step in removing the methyl mark.',
  },
  {
    term: 'thymine dna glycosylase',
    definition:
      'An enzyme, also called TDG, that removes the oxidised base made by TET enzymes during active DNA demethylation. It starts base excision repair.',
  },
  {
    term: 'base excision repair',
    definition:
      'A DNA repair pathway that removes one damaged or modified base and replaces it. It is used when DNA methylation is actively erased.',
  },
  {
    term: 'marsupial',
    definition:
      'A mammal whose young are born early and usually finish development in a pouch. Kangaroos and koalas are marsupials, and some marsupials show genomic imprinting.',
  },
  {
    term: 'monotreme',
    definition:
      'An egg-laying mammal, such as the platypus or echidna. No genomic imprinting has yet been found in monotremes, even though they form a short-lived placenta.',
  },
  {
    term: 'epimutation',
    definition:
      'A change in gene activity caused by an epigenetic mark, such as abnormal DNA methylation, without a change in the DNA sequence.',
  },
  {
    term: 'copy number variation',
    definition:
      'A difference in how many copies of a stretch of DNA a person has. Missing or extra copies can cause or complicate imprinting disorders.',
  },
  {
    term: 'somatic mosaicism',
    definition:
      'The presence of cells with different genetic or epigenetic make-ups in one body, produced by changes after fertilisation. It can make test results hard to interpret.',
  },
  {
    term: 'aldrovanda vesiculosa',
    definition:
      'The waterwheel plant, a rootless aquatic carnivorous plant in the family Droseraceae. It forms whorls of small snap traps that close in water.',
  },
  {
    term: 'water flea',
    definition:
      'A small aquatic crustacean of the genus Daphnia. Water fleas are prey for the waterwheel plant, and Poppinga and colleagues filmed their capture in 2019.',
  },
  {
    term: 'naphthoquinone',
    definition:
      'A class of plant compounds with defensive activity. Nepenthes pitcher fluid contains naphthoquinones such as plumbagin that limit microbial growth.',
  },
  {
    term: 'carolina bay',
    definition:
      'A shallow, oval depression on the Atlantic coastal plain of the United States. The wet rims of Carolina bays are the native habitat of the Venus flytrap.',
  },
  {
    term: 'subsocial',
    definition:
      'Describing animals whose parents care for their young but whose offspring do not help rear later broods. Subsocial families are the ancestors from which eusociality evolved.',
  },
  {
    term: 'monogamy',
    definition:
      'A mating system in which a female mates with one male and a male with one female. Lifetime monogamy is proposed as a precondition for the origin of permanent sterile castes.',
  },
  {
    term: 'facultative eusociality',
    definition:
      'A social system in which individuals or populations can be eusocial or solitary, depending on ecology and season. Many sweat bees are facultatively eusocial.',
  },
  {
    term: 'worker policing',
    definition:
      'Conflict control in which workers stop other workers from reproducing, for example by eating worker-laid eggs. It is common in bees, wasps and ants.',
  },
  {
    term: 'major transition',
    definition:
      'A change in how life is organised, such as the origin of cells, multicellularity or eusocial societies. Eusocial insects are a standard example.',
  },
  {
    term: 'gall',
    definition:
      'A swelling of plant tissue caused by an insect, mite or other organism. Gall thrips and some social aphids live and feed inside galls they induce.',
  },
  {
    term: 'thrips',
    definition:
      'Small insects of the order Thysanoptera. Some Australian gall-forming thrips are eusocial, with soldiers that defend the gall.',
  },
  {
    term: 'termite',
    definition:
      'A social cockroach, not an ant. Termites are diploid insects with workers of both sexes and soldier castes, and they evolved eusociality about 150 million years ago.',
  },
  {
    term: 'social aphid',
    definition:
      'An aphid that lives in colonies with specialised soldier nymphs. Some social aphids live in galls and have clonal colonies, while others mix clones.',
  },
  {
    term: 'superorganism',
    definition:
      'A colony whose members cooperate so closely that the colony behaves like a single organism. The word is a useful description when workers share interests, not a literal claim.',
  },
  {
    term: 'force',
    definition:
      'An interaction between two things that can change their motion. A force has a size and a direction, and it is never a property a body carries alone.',
  },
  {
    term: 'newton',
    definition:
      'The unit of force. One newton is the force needed to give a one kilogram mass an acceleration of one metre per second squared.',
  },
  {
    term: 'transformer',
    definition:
      'A model architecture that uses attention to relate different positions of a single input sequence. Transformers power models like GPT and BERT, and they have replaced RNNs for many natural language processing tasks.',
  },
  {
    term: 'attention',
    definition:
      'A mechanism that lets a model focus on the most relevant parts of its input when making a prediction. In transformers, attention computes a weighted sum of all input positions, with the weights determined by how relevant each position is to the current one.',
  },
  {
    term: 'large language model',
    definition:
      'A type of artificial intelligence model trained on vast amounts of text data. Large language models can generate text, answer questions, write code, and perform many other language tasks. They are typically based on the transformer architecture.',
  },
  {
    term: 'reinforcement learning',
    definition:
      'A type of machine learning where an agent learns to make decisions by interacting with an environment and receiving rewards or penalties. The agent learns a policy that maximizes cumulative reward over time.',
  },
  {
    term: 'deep learning',
    definition:
      'A type of machine learning that uses neural networks with many layers. Deep learning has driven breakthroughs in computer vision, natural language processing, and speech recognition.',
  },
  {
    term: 'computer vision',
    definition:
      'The field of study that enables computers to interpret and understand visual information from images, videos, and other visual inputs. Computer vision tasks include image classification, object detection, and image segmentation.',
  },
  {
    term: 'natural language processing',
    definition:
      'A subfield of artificial intelligence concerned with the interaction between computers and human language. NLP tasks include text classification, named entity recognition, machine translation, and sentiment analysis.',
  },
  {
    term: 'machine learning',
    definition:
      'A type of artificial intelligence that enables computers to learn from data without being explicitly programmed. Machine learning algorithms find patterns in data and use them to make predictions or decisions.',
  },
  {
    term: 'neural network',
    definition:
      'A computational model inspired by the structure of the human brain. Neural networks consist of interconnected nodes (neurons) organized in layers. They are used to recognize patterns and make predictions from data.',
  },
  {
    term: 'MLOps',
    definition:
      'Machine Learning Operations. The practice of deploying, monitoring, and maintaining machine learning models in production. MLOps bridges the gap between data science and software engineering.',
  },
  {
    term: 'AI ethics',
    definition:
      'The study of moral principles and values that should guide the development and use of artificial intelligence. AI ethics addresses issues like bias, fairness, transparency, and accountability.',
  },
  {
    term: 'model evaluation',
    definition:
      'The process of assessing the performance of a machine learning model using metrics like accuracy, precision, recall, and F1 score. Model evaluation helps determine if a model is ready for deployment.',
  },
  {
    term: 'capstone project',
    definition:
      'A final project that demonstrates mastery of a subject by applying knowledge and skills to a real-world problem. Capstone projects integrate learning from multiple courses or modules.',
  },
  {
    term: 'learning rate',
    definition:
      'A hyperparameter that controls the step size in gradient descent. A large learning rate can cause the training to overshoot the minimum, while a small learning rate makes training very slow. Learning rates are often decreased over time using a scheduler.',
  },
  {
    term: 'gradient',
    definition:
      'A vector of partial derivatives that points in the direction of steepest increase of a function. In machine learning, the gradient tells the model which way to adjust its parameters to reduce error.',
  },
  {
    term: 'loss',
    definition:
      'A measure of how wrong a model predictions are. The loss function quantifies the error between predicted and actual values. Minimizing the loss is the goal of training.',
  },
  {
    term: 'parameter',
    definition:
      'A value that the model learns during training. Parameters include weights and biases in neural networks. The goal of training is to find the best parameter values.',
  },
  {
    term: 'convex',
    definition:
      'A property of a function where the line segment between any two points on the graph lies above or on the graph. Convex functions have a single global minimum, making optimization easier.',
  },
  {
    term: 'overfitting',
    definition:
      'When a model learns the training data too well, including its noise, and fails to generalize to new data. Overfitting is a common problem in machine learning.',
  },
  {
    term: 'statistics',
    definition:
      'The science of collecting, analyzing, interpreting, and presenting data. Statistics provides the tools for understanding uncertainty, testing hypotheses, and making inferences from samples to populations.',
  },
  {
    term: 'epidemiology',
    definition:
      'The study of how diseases spread and can be controlled in populations. Epidemiology tracks disease patterns, identifies risk factors, and evaluates interventions to improve public health.',
  },
  {
    term: 'control group',
    definition:
      'The group in a trial that does not receive the experimental treatment, used as a comparison. The control group captures what would happen without the intervention.',
  },
  {
    term: 'double-blind',
    definition:
      'A trial design in which neither the participants nor the researchers know who receives the active treatment. It removes expectation bias from both sides.',
  },
  {
    term: 'bias',
    definition:
      'A systematic error that pushes results away from the truth in one direction. Randomisation and blinding are the main tools to reduce it.',
  },
  {
    term: 'efficacy',
    definition:
      'How well a treatment works under the controlled conditions of a trial. It is not the same as effectiveness, which measures how it works in ordinary practice.',
  },
  {
    term: 'phase',
    definition:
      'A stage of clinical development, from first-in-human safety testing through large confirmatory trials and post-approval monitoring.',
  },
  {
    term: 'endpoint',
    definition:
      'The outcome a trial is designed to measure, such as survival or symptom reduction. A trial is only as good as the endpoint it chooses.',
  },
  {
    term: 'cohort',
    definition:
      'A group of people followed over time in a study. A birth cohort is everyone born in a given period.',
  },
  {
    term: 'blinding',
    definition:
      'Keeping some or all participants and researchers unaware of who received which treatment. It prevents expectations from shaping the results.',
  },
  {
    term: 'sensitivity',
    definition:
      'In screening, the probability that a test is positive when the disease is present. A highly sensitive test rarely misses true cases.',
  },
  {
    term: 'specificity',
    definition:
      'In screening, the probability that a test is negative when the disease is absent. High specificity means few false alarms.',
  },
  {
    term: 'false positive',
    definition:
      'A test result that says disease is present when it is not. False positives cause anxiety and unnecessary follow-up procedures.',
  },
  {
    term: 'false negative',
    definition:
      'A test result that says disease is absent when it is present. False negatives delay diagnosis and treatment.',
  },
  {
    term: 'lead time',
    definition:
      'The interval between detecting a disease by screening and when it would have been diagnosed from symptoms. Lead time can make survival look longer without saving lives.',
  },
  {
    term: 'overdiagnosis',
    definition:
      'Diagnosing a condition that would never have caused symptoms or death in the person\u2019s lifetime. It is a real harm of screening.',
  },
  {
    term: 'prevalence',
    definition:
      'The proportion of a population that has a condition at a given time. It shapes how many false positives a screening test produces.',
  },
  {
    term: 'incidence',
    definition:
      'The rate at which new cases of a condition appear in a population over time. Incidence matters more than prevalence for screening decisions.',
  },
  {
    term: 'water-cement ratio',
    definition:
      'The mass of water divided by the mass of cement in a concrete mix. A lower ratio makes stronger, denser concrete but is harder to pour.',
  },
  {
    term: 'automaton',
    definition:
      'A machine that moves or acts on its own, without a person pushing it at every moment. The word is Greek for self-moving.',
  },
  {
    term: 'pneumatics',
    definition:
      'The branch of engineering that uses compressed air to transmit force and motion. Air is springy, so pneumatic machines feel softer than hydraulic ones.',
  },
  {
    term: 'hydraulics',
    definition:
      'The branch of engineering that uses liquid under pressure to transmit force. Because water is incompressible, hydraulic systems can carry very large forces.',
  },
  {
    term: 'aeolipile',
    definition:
      'A hollow sphere with bent nozzles that spins when steam escapes from them. Hero of Alexandria described it in the first century AD; it is an early reaction turbine.',
  },
  {
    term: 'flight',
    definition:
      'In a screw, the helical blade that pushes the material along. The word comes from the idea of a thing that flies along a path.',
  },
  {
    term: 'inclined plane',
    definition:
      'A flat surface tilted at an angle, one of the simple machines. It trades distance for force: a load is easier to lift along the slope than straight up.',
  },
  {
    term: 'shaduf',
    definition:
      'A counterweighted lever with a bucket, used since ancient times to lift water from a river or well. One person can operate it.',
  },
  {
    term: 'noria',
    definition:
      'A large water wheel with buckets or pots attached to its rim, turned by a river to lift water. It is a passive pump that needs no fuel.',
  },
  {
    term: 'chain pump',
    definition:
      'A loop of chain with buckets or discs that lifts water as it turns. It can reach deeper than a shaduf and is simple to maintain.',
  },
  {
    term: 'gear',
    definition:
      'A rotating machine part with teeth that meshes with another gear to transmit motion or change speed.',
  },
  {
    term: 'eclipse',
    definition:
      'An event where one body in space blocks light from another, such as the Moon covering the Sun.',
  },
  {
    term: 'calendar',
    definition:
      'A system for organising days into months and years, usually based on the cycles of the Sun or Moon.',
  },
  {
    term: 'bronze',
    definition:
      'An alloy of copper and tin, used since ancient times for tools, weapons and statues.',
  },
  {
    term: 'astronomy',
    definition:
      'The study of celestial objects and their motions. Ancient astronomy tracked the Sun, Moon and planets to make calendars.',
  },
  {
    term: 'outflow',
    definition:
      'The flow of liquid out of a vessel. In a water clock, the outflow rate determines how time is measured.',
  },
  {
    term: 'aqueduct',
    definition:
      'A channel or bridge that carries water by gravity from a source to a city.',
  },
  {
    term: 'surveying',
    definition:
      'The process of measuring distances, angles and elevations to plan construction.',
  },
  {
    term: 'castellum',
    definition:
      'A distribution tank in a Roman city where aqueduct water was divided among public and private uses.',
  },
  {
    term: 'ashlar',
    definition:
      'Masonry made of squared stones fitted together, usually without mortar. Ashlar walls are precise and durable.',
  },
  {
    term: 'water',
    definition:
      'The liquid that flows in rivers, rain and pipes. It is the most common solvent and is essential to life.',
  },
  {
    term: 'gravity',
    definition:
      'The force that pulls masses together. On Earth, gravity gives weight and makes water flow downhill.',
  },
  {
    term: 'channel',
    definition:
      'A passage or groove that carries water or other fluid. Channels can be natural or built.',
  },
  {
    term: 'mortar',
    definition:
      'A paste of cement, sand and water that hardens and binds stones or bricks together.',
  },
  {
    term: 'joint',
    definition:
      'The gap or seam between two stones or bricks in a wall. Tight joints make a wall stronger and watertight.',
  },
  {
    term: 'inca',
    definition:
      'The Inca were an empire in the Andes, centred on Cusco, that built stone structures of extraordinary precision.',
  },
  {
    term: 'earthquake',
    definition:
      'A sudden shaking of the ground caused by movement of the Earth\'s crust. Earthquakes test the strength of buildings.',
  },
  {
    term: 'wall',
    definition:
      'A vertical structure that encloses or divides space. Walls can be load-bearing or decorative.',
  },
  {
    term: 'inflow',
    definition:
      'The flow of liquid into a vessel. In a water clock, a constant inflow gives a steady time measure.',
  },
  {
    term: 'clock',
    definition:
      'A device that measures and displays time. Clocks can be water-driven, mechanical or electronic.',
  },
  {
    term: 'vessel',
    definition:
      'A container for holding liquid. In experiments, vessel shape affects flow and timing.',
  },
  {
    term: 'carbide',
    definition:
      'A compound of carbon with a metal, often very hard. Carbides give steel its hardness and wear resistance.',
  },
  {
    term: 'carbon nanotube',
    definition:
      'A cylindrical molecule of carbon atoms, extremely strong and light. Found in some ancient Damascus steel blades.',
  },
  {
    term: 'cementite',
    definition:
      'A hard, brittle compound of iron and carbon (Fe3C) found in steel. It forms the hard phase in Damascus steel.',
  },
  {
    term: 'delhiite',
    definition:
      'A phosphate mineral found on the surface of the Iron Pillar of Delhi. It forms a protective layer against corrosion.',
  },
  {
    term: 'bloomery',
    definition:
      'A furnace for smelting iron ore without melting it. The iron forms a spongy bloom that is hammered into shape.',
  },
  {
    term: 'forge welding',
    definition:
      'The process of joining two pieces of metal by heating them and hammering them together.',
  },
  {
    term: 'staircase',
    definition:
      'A set of steps leading from one level to another. In a stepwell, the staircase descends to the water.',
  },
  {
    term: 'climate',
    definition:
      'The long-term pattern of weather in a region. Climate determines what crops grow and how water is managed.',
  },
  {
    term: 'drought',
    definition:
      'A prolonged period of abnormally low rainfall. Droughts make water storage essential.',
  },
  {
    term: 'stepwell',
    definition:
      'A well with a staircase leading down to the water level, built in dry regions of India.',
  },
  {
    term: 'forging',
    definition:
      'The process of shaping metal by heating and hammering. Forging aligns the grain and strengthens the metal.',
  },
  {
    term: 'sword',
    definition:
      'A bladed weapon used for cutting and thrusting. Swords require hard, tough steel.',
  },
  {
    term: 'crucible',
    definition:
      'A container that can withstand very high temperatures. Used to melt and refine metals.',
  },
  {
    term: 'phosphorus',
    definition:
      'A chemical element that in small amounts can form a protective oxide layer on iron.',
  },
  {
    term: 'wrought',
    definition:
      'Iron that has been heated and worked by hammering. Wrought iron is tough and fibrous.',
  },
  {
    term: 'iron',
    definition:
      'A strong, hard metal used for tools and construction. Iron is extracted from ore and is prone to rust.',
  },
  {
    term: 'bloom',
    definition:
      'A spongy mass of iron produced in a bloomery furnace. The bloom is hammered to remove impurities.',
  },
  {
    term: 'oxide',
    definition:
      'A compound of oxygen with another element. Iron oxide is rust.',
  },
  {
    term: 'well',
    definition:
      'A hole dug to reach water underground. Wells can be deep or shallow.',
  },
  {
    term: 'shaft',
    definition:
      'A vertical passage or hole. In a stepwell, the shaft is the well opening.',
  },
  {
    term: 'stone',
    definition:
      'A hard, solid material from the earth. Stone is used for building and carving.',
  },
  {
    term: 'carbon',
    definition:
      'An element that in steel determines hardness. Carbon content ranges from low to high.',
  },
  {
    term: 'parchment',
    definition:
      'A writing material made from animal skin. Parchment was used before paper.',
  },
  {
    term: 'number',
    definition:
      'A mathematical object used for counting and measuring. Numbers can be whole, fractional or negative.',
  },
  {
    term: 'placeholder',
    definition:
      'A symbol that holds a position in a number. Zero serves as a placeholder in the decimal system.',
  },
  {
    term: 'decimal',
    definition:
      'A number system based on ten. The decimal system uses ten digits, including zero.',
  },
  {
    term: 'arithmetic',
    definition:
      'The branch of mathematics dealing with addition, subtraction, multiplication and division.',
  },
  {
    term: 'algebra',
    definition:
      'A branch of mathematics using symbols to represent numbers. Algebra relies on zero and negative numbers.',
  },
  {
    term: 'calculus',
    definition:
      'A branch of mathematics dealing with rates of change and accumulation. Calculus relies on zero.',
  },
  {
    term: 'infinity',
    definition:
      'A concept representing something without limit. Infinity is not a number in the usual sense.',
  },
  {
    term: 'language',
    definition:
      'A system of communication using words and grammar. Languages can be spoken, signed or written.',
  },
  {
    term: 'recursion',
    definition:
      'The embedding of a structure within itself. In language, recursion allows clauses within clauses.',
  },
  {
    term: 'syntax',
    definition:
      'The rules for combining words into sentences. Syntax is a core part of grammar.',
  },
  {
    term: 'whistle',
    definition:
      'A high-pitched sound produced by forcing air through the lips. Whistles can carry over long distances.',
  },
  {
    term: 'formant',
    definition:
      'A resonant frequency of the vocal tract. Formants shape the sound of vowels.',
  },
  {
    term: 'vowel',
    definition:
      'A speech sound produced with an open vocal tract. Vowels are the core of syllables.',
  },
  {
    term: 'pitch',
    definition:
      'The perceived frequency of a sound. Pitch is central to tone and melody.',
  },
  {
    term: 'consonant',
    definition:
      'A speech sound produced with a constriction in the vocal tract. Consonants are the edges of syllables.',
  },
  {
    term: 'method',
    definition:
      'A systematic way of doing something. The comparative method reconstructs past languages.',
  },
  {
    term: 'script',
    definition:
      'A writing system. Scripts can be alphabetic, syllabic or logographic.',
  },
  {
    term: 'glyph',
    definition:
      'A carved or written symbol. Glyphs are the building blocks of scripts.',
  },
  {
    term: 'frequency',
    definition:
      'How often something occurs. Frequency analysis helps decipher scripts.',
  },
  {
    term: 'colour',
    definition:
      'The visual perception of light. Colour terms vary across languages.',
  },
  {
    term: 'perception',
    definition:
      'The process of interpreting sensory information. Perception can be affected by language.',
  },
  {
    term: 'culture',
    definition:
      'The customs and beliefs of a group. Culture influences language.',
  },
  {
    term: 'memory',
    definition:
      'The ability to store information. Memory can be affected by language.',
  },
  {
    term: 'evidence',
    definition:
      'Facts that support a conclusion. Evidence is used to determine origins.',
  },
  {
    term: 'system',
    definition:
      'An organised set of parts. Language is a system of rules.',
  },
  {
    term: 'theory',
    definition:
      'A system of ideas. Linguistic theories can be tested with constructed languages.',
  },
  {
    term: 'manuscript',
    definition:
      'A handwritten document. The Voynich Manuscript is undeciphered.',
  },
  {
    term: 'brain',
    definition:
      'The organ of thought. The brain generates sensations.',
  },
  {
    term: 'batter',
    definition:
      'A slight inward slope given to a wall so that it leans toward its own base. Batter increases stability and earthquake resistance.',
  },
  {
    term: 'mita',
    definition:
      'A labour system in the Inca Empire where citizens owed periodic service to the state. Mita labour built roads, temples and terraces.',
  },
  {
    term: 'cyclopean masonry',
    definition:
      'A form of stone construction using large, irregular blocks fitted without mortar. The name comes from the belief that only giants could move such stones.',
  },
  {
    term: 'boleadoras',
    definition:
      'Hard stone hammers used by Inca masons to shape and peck stone. They were made of tough rocks like diorite or granite.',
  },
  {
    term: 'dry stone',
    definition:
      'Construction without mortar, where stones are fitted by shape and weight alone. Dry stone walls can flex and resist earthquakes better than mortared walls.',
  },
  {
    term: 'galvanic cell',
    definition:
      'A device that produces electricity from a chemical reaction between two different metals in an electrolyte. It is the basic unit of a battery.',
  },
  {
    term: 'acid',
    definition:
      'A substance that donates hydrogen ions in solution. Acids taste sour and react with metals and carbonates.',
  },
  {
    term: 'aggregate',
    definition:
      'The stones, gravel, or sand mixed into concrete or mortar. It makes up most of the volume and gives the material its bulk.',
  },
  {
    term: 'aluminous tobermorite',
    definition:
      'A crystalline mineral that forms when volcanic ash reacts with lime in seawater. It grows in concrete pores and strengthens the material over centuries.',
  },
  {
    term: 'battery',
    definition:
      'A device that stores chemical energy and releases it as electricity. A single cell produces a small voltage; cells in series add their voltages.',
  },
  {
    term: 'copper',
    definition:
      'A reddish metal that conducts electricity and heat well. It is used in wires, pipes, and coins.',
  },
  {
    term: 'concrete',
    definition:
      'A building material made by mixing cement, water, and aggregate. It is strong in compression but weak in tension unless reinforced.',
  },
  {
    term: 'crystalline',
    definition:
      'Having atoms arranged in a regular, repeating pattern. Crystals grow from solutions and have flat faces and sharp edges.',
  },
  {
    term: 'current',
    definition:
      'A flow of electric charge through a conductor. It is measured in amperes, and it requires a complete circuit to flow.',
  },
  {
    term: 'electrolyte',
    definition:
      'A liquid or solution that conducts electricity by carrying ions. Salt water, vinegar, and battery acid are all electrolytes.',
  },
  {
    term: 'hydraulic',
    definition:
      'Relating to the use of liquid under pressure to transmit force. Hydraulic systems can lift heavy loads with small inputs.',
  },
  {
    term: 'lime',
    definition:
      'Calcium oxide or calcium hydroxide, made by heating limestone. It is a binder in mortar and concrete and sets by reacting with carbon dioxide or water.',
  },
  {
    term: 'pozzolana',
    definition:
      'A volcanic ash that reacts with lime to form a cement that sets underwater. Named after Pozzuoli, near Naples.',
  },
  {
    term: 'pressure',
    definition:
      'Force divided by area, measured in pascals. It describes how hard a fluid or solid pushes on a surface.',
  },
  {
    term: 'pump',
    definition:
      'A machine that moves fluid by mechanical action. Pumps can be positive-displacement, like a screw, or dynamic, like a centrifugal pump.',
  },
  {
    term: 'self-healing',
    definition:
      'The ability of a material to repair cracks on its own. Roman concrete heals through slow mineral reactions with water.',
  },
  {
    term: 'turbine',
    definition:
      'A machine that extracts energy from a moving fluid, such as steam, water, or air, by turning a shaft. Turbines drive generators and jet engines.',
  },
  {
    term: 'digit',
    definition:
      'A single symbol used to write a number, such as 0 to 9 in the decimal system. The word comes from Latin digitus, finger, because people once counted on their fingers.',
  },
  {
    term: 'cipher',
    definition:
      'A secret method of writing, either by substituting symbols for letters or by hiding a message inside another one. A cipher is different from a code, which replaces whole words or phrases with agreed signs.',
  },
  {
    term: 'code',
    definition:
      'An agreed system of signs that stands for words or ideas, used to send messages secretly or efficiently. Morse code, for example, replaces letters with dots and dashes.',
  },
  {
    term: 'conlang',
    definition:
      'Short for constructed language: a language invented by a person rather than grown naturally in a community, such as Esperanto or Klingon.',
  },
  {
    term: 'language isolate',
    definition:
      'A language with no known relatives. Basque, Korean, and the Pirahã language of the Amazon are all isolates: they cannot be traced back to a shared ancestor with any other living language.',
  },
  {
    term: 'numeral',
    definition:
      'A word or symbol that stands for a number, such as the English word seven or the Roman numeral VII. Different languages use different numeral systems.',
  },
  {
    term: 'olfactory',
    definition:
      'Relating to the sense of smell. Olfactory signals are chemical messages carried through the air, used by many animals and, in a few human societies, deliberately as a signalling channel.',
  },
  {
    term: 'larva',
    definition:
      'The immature feeding stage of an insect that undergoes complete metamorphosis, such as a maggot or a caterpillar. The larva looks nothing like the adult and usually eats different food.',
  },
  {
    term: 'succession',
    definition:
      'The predictable order in which different species arrive and replace each other in a habitat over time, such as insects colonising a corpse in stages as decomposition proceeds.',
  },
  {
    term: 'entomology',
    definition:
      'The scientific study of insects. Forensic entomology applies insect evidence to legal questions, especially estimating time since death.',
  },
  {
    term: 'forensic',
    definition:
      'Relating to the use of scientific evidence in courts of law. Forensic science covers everything from fingerprints to insect evidence.',
  },
  {
    term: 'blowfly',
    definition:
      'A family of flies, Calliphoridae, that lays eggs on dead animals within hours of death. Blowflies are usually the first insects to colonise a corpse and are the mainstay of forensic entomology.',
  },
  {
    term: 'maggot',
    definition:
      'The larva of a fly. Maggots are legless, soft-bodied and eat decaying tissue; their size and stage of development reveal their age.',
  },
  {
    term: 'postmortem interval',
    definition:
      'The time that has passed since death. In forensic work it is usually estimated as a minimum, because the evidence can only prove the body has been dead at least that long.',
  },
  {
    term: 'artificial intelligence',
    definition:
      'The broad field of building machines that perform tasks associated with human intelligence. Machine learning is the current dominant approach inside it.',
  },
  {
    term: 'model',
    definition:
      'In machine learning, a model is the artifact produced by training: a set of parameters, plus the code that turns an input into a prediction using them.',
  },
  {
    term: 'feature',
    definition:
      'One measurable property of an input that a model can use, such as square metres or word count. Choosing good features was the core craft of machine learning before deep learning learned its own.',
  },
  {
    term: 'label',
    definition:
      'The correct answer attached to a training example: "spam" for an email, a price for a house sale. Supervised learning is learning the mapping from inputs to labels.',
  },
  {
    term: 'classification',
    definition:
      'A task where the model assigns each input to one of a fixed set of categories, such as disease present or absent on a scan.',
  },
  {
    term: 'regression',
    definition:
      'A task where the model predicts a continuous number, such as next quarter\'s revenue or a house price, ratherthan a category.',
  },
  {
    term: 'f1 score',
    definition:
      'A single number summarising classification performance as the harmonic mean of precision (of the cases called positive, how many were) and recall (of all actual positives, how many were found). It punishes a model that ignores a rare but important class.',
  },
  {
    term: 'unsupervised learning',
    definition:
      'Learning from data with no labels attached. The system finds structure on its own, such as clusters of similar items, and is evaluated by whether the structure is useful rather than by an answer key.',
  },
  {
    term: 'loss function',
    definition:
      'The formula that turns "how wrong was this prediction" into a single number. Training is the process of adjusting the model to make this number smaller.',
  },
  {
    term: 'epoch',
    definition:
      'One full pass of the training algorithm over the entire training dataset. Models typically train for tens or hundreds of epochs.',
  },
  {
    term: 'gpu',
    definition:
      'Graphics processing unit, a chip built for massively parallel arithmetic. Machine learning training is dominated by the same matrix operations that render graphics, which is why GPUs became the engine of the field.',
  },
  {
    term: 'validation',
    definition:
      'A held-out slice of the data used during training to check progress and tune settings, kept separate from the final test set so it is not contaminated by repeated peeking.',
  },
  {
    term: 'test set',
    definition:
      'Data the model never sees during training or tuning, used exactly once at the end to estimate real-world performance honestly.',
  },
  {
    term: 'training data',
    definition:
      'The examples a model learns from. Its coverage and biases bound everything the model can ever learn: a model cannot know what its data never showed it.',
  },
  {
    term: 'concept drift',
    definition:
      'The slow change in what a label means or how the world behaves after a model is deployed, such as fraud patterns shifting or "cancelled" acquiring a new slang meaning. It is why deployed models need retraining.',
  },
  {
    term: 'confidence score',
    definition:
      'A model\'s own estimate of how likely a prediction is to be right. Confidence scores are often miscalibrated: a model can be sure and wrong, so they are useful for ranking but not for proof.',
  },
  {
    term: 'convolutional neural network',
    definition:
      'A neural network architecture built around small filters that slide across an image, letting the same pattern detector work anywhere in the frame. It drove the deep learning breakthrough on image tasks.',
  },
  {
    term: 'imagenet',
    definition:
      'A dataset of over 14 million labelled images across 20,000 categories, built by Princeton researchers. The annual ImageNet challenge was the scoreboard on which deep learning announced itself in 2012.',
  },
  {
    term: 'scaling laws',
    definition:
      'Empirical regularities showing that model performance improves predictably as parameters, data and compute grow by fixed ratios. They are the closest thing the field has to a law of nature, and the reason labs race to train bigger models.',
  },
  {
    term: 'supervised learning',
    definition:
      'Learning from examples that each carry the correct answer, so the model learns a mapping from inputs to outputs. It is the most common form of machine learning because labels are easy to collect at scale.',
  },
  {
    term: 'baseline',
    definition:
      'The simplest reasonable model or method a new approach must beat to prove it is worth its complexity, such as always predicting the majority class or a linear model before a neural network.',
  },
  {
    term: 'evaluation',
    definition:
      'The practice of measuring model performance on held-out data with metrics chosen before training starts. Skipping it is how teams ship models that ace the demo and fail in production.',
  },
  {
    term: 'token',
    definition:
      'The unit of text a language model reads: roughly a word fragment. "Unbelievable" might split into "un", "believ" and "able". Models process sequences of tokens, not characters or words.',
  },
  {
    term: 'embedding',
    definition:
      'A vector of numbers representing a word, token or item in a space where similar things sit close together. Embeddings let a model do arithmetic on meaning.',
  },
  {
    term: 'inference',
    definition:
      'Running a trained model to produce predictions on new inputs, as opposed to training it. Inference is what users actually pay for, and it is usually where the money and the latency go.',
  },
  {
    term: 'prompt',
    definition:
      'The instruction or context given to a language model at inference time. Because the model has no memory between calls, the prompt is the entire briefing it gets.',
  },
  {
    term: 'corpus',
    definition:
      'A large structured collection of texts used for training or analysis, such as books, web pages or transcripts. The corpus defines what a language model has "read".',
  },
  {
    term: 'ambiguity',
    definition:
      'The property of a sentence or word having more than one valid reading, such as "bank" meaning a river edge or a money institution. Resolving ambiguity is a core problem in language understanding.',
  },
  {
    term: 'semantics',
      definition:
      'The study of meaning: what words, sentences and texts actually refer to and imply, as opposed to syntax, which is about structure.',
  },
  {
    term: 'translation',
    definition:
      'Rendering meaning from one language into another. Machine translation is the flagship NLP task and the one where [[transformer|Transformers]] first proved themselves.',
  },
  {
    term: 'bleu',
    definition:
      'Bilingual Evaluation Understudy, a metric that scores machine translation by comparing its output to reference translations using overlapping word sequences. Higher is better, though it measures similarity to references rather than true adequacy.',
  },
  {
    term: 'data drift',
    definition:
      'The change in the distribution of inputs a deployed model receives compared with its training data, such as a sudden shift in what customers ask about. It degrades performance silently until monitored.',
  },
  {
    term: 'deployment',
    definition:
      'The process of putting a trained model into production where real users or systems can call it, with all the engineering that implies: serving infrastructure, monitoring and rollback plans.',
  },
  {
    term: 'monitoring',
    definition:
      'Watching a deployed model\'s predictions, latency and input distributions in production so drift and failures are caught early rather than discovered by users.',
  },
  {
    term: 'reproducibility',
    definition:
      'The ability to recreate a model\'s results from the same data, code and settings. In machine learning it requires versioning data, code and hyperparameters together, not just the model file.',
  },
  {
    term: 'pipeline',
    definition:
      'An automated chain that takes raw data through cleaning, feature construction, training, evaluation and deployment. Pipelines are how machine learning stops being notebook scripts and becomes a system.',
  },
  {
    term: 'kubernetes',
    definition:
      'An open-source system for running and scaling containerised applications across a cluster of machines. It is the default orchestration layer for production ML serving.',
  },
  {
    term: 'docker',
    definition:
      'A tool that packages an application and its dependencies into a container that runs identically on any machine. Containers are how models move from a researcher\'s laptop to production without "works on my machine" failures.',
  },
  {
    term: 'api',
    definition:
      'Application programming interface: the defined way one piece of software asks another for a service. Most deployed models are exposed as an API endpoint that takes input and returns a prediction.',
  },
  {
    term: 'fairness',
    definition:
      'In algorithmic contexts, the requirement that a system\'s error rates and outcomes not systematically disadvantage a protected group, such as a facial recognition system failing more often on darker skin.',
  },
  {
    term: 'transparency',
    definition:
      'The requirement that the operation of an algorithmic system be understandable to those affected by it, ranging from publishing the training data to explaining an individual decision.',
  },
  {
    term: 'accountability',
    definition:
      'The requirement that a named person or organisation can be held responsible for an algorithmic system\'s harms, including having the power and the duty to fix them.',
  },
  {
    term: 'algorithmic bias',
    definition:
      'Systematic and repeatable errors in an algorithm that create unfair outcomes, usually inherited from biased training data, biased labels or biased design choices.',
  },
  {
    term: 'technical debt',
    definition:
      'Borrowed from software engineering: the future cost of shortcuts taken now. In ML systems the debt is often invisible, accumulating in entangled pipelines and undeclared dependencies on data that keeps changing.',
  },
  {
    term: 'automation',
    definition:
      'Replacing manual steps with machines. In MLOps it means automated retraining, testing and deployment, so that a model does not depend on a person remembering to update it.',
  },
  {
    term: 'distributional hypothesis',
    definition:
      'The idea that words appearing in similar contexts tend to have similar meanings. It is the foundation of modern word embeddings: meaning is inferred from usage, not defined by rules.',
  },
  {
    term: 'word2vec',
    definition:
      'A 2013 algorithm by Mikolov and colleagues that learns word embeddings by predicting neighbouring words. It showed that simple neural networks could learn rich semantic relationships from raw text.',
  },
  {
    term: 'recurrent neural network',
    definition:
      'A neural network that processes sequences one element at a time, carrying a hidden state forward. It dominated sequence modelling before Transformers replaced it, but struggled with long-range dependencies.',
  },
  {
    term: 'named entity recognition',
    definition:
      'The task of identifying and classifying named entities in text, such as people, organisations, locations and dates. It is a core information extraction task in NLP.',
  },
  {
    term: 'hallucination',
    definition:
      'When a language model generates confident, fluent text that is false or unsupported by its training data. It is the field\'s most serious unsolved problem because the model has no mechanism to distinguish knowledge from plausible generation.',
  },
  {
    term: 'rectified linear unit',
    definition:
      'An activation function that outputs zero for negative inputs and the input itself for positive inputs. It is the default choice in modern neural networks because it trains faster and avoids vanishing gradients.',
  },
  {
    term: 'feedforward network',
    definition:
      'A neural network where information flows in one direction from input to output through layers, without cycles. It is the simplest and most common architecture.',
  },
  {
    term: 'batch',
    definition:
      'A group of training examples processed together in one pass through the network. Batching enables parallel computation on GPUs and stabilises gradient estimates.',
  },
  {
    term: 'receiver operating characteristic',
    definition:
      'A curve plotting the true positive rate against the false positive rate at different classification thresholds. The area under it (AUC) summarises classifier performance across all thresholds.',
  },
  {
    term: 'cross-validation',
    definition:
      'A resampling technique that splits data into k folds, trains on k-1 and validates on the remaining one, rotating until every fold has been validation. It gives a more stable performance estimate when data is scarce.',
  },
  {
    term: 'independent and identically distributed',
    definition:
      'The statistical assumption that data examples are independent of each other and drawn from the same distribution. It underlies most machine learning evaluation but fails for time series, grouped data and structured datasets.',
  },
  {
    term: 'central limit theorem',
    definition:
      'The theorem that the sum of many independent random variables tends toward a normal distribution, regardless of the original distribution. It explains why normal distributions appear throughout statistics and machine learning.',
  },
  {
    term: 'correlation',
    definition:
      'A measure of the linear association between two variables, ranging from -1 to 1. Correlation does not imply causation: two variables can be perfectly correlated without either causing the other.',
  },
  {
    term: 'variance',
    definition:
      'In statistics, the spread of an estimator across samples; in machine learning, the sensitivity of a model\'s predictions to the specific training data. High variance means the model is too complex and overfits.',
  },
  {
    term: 'batch normalization',
    definition:
      'A technique that normalises the inputs to each layer during training, stabilising learning and allowing higher learning rates. It was one of the key innovations that made very deep networks trainable.',
  },
  {
    term: 'logistic regression',
    definition:
      'A statistical method for binary classification that models the probability of the positive class as a sigmoid of a linear combination of features. It is a simple, interpretable baseline that often performs surprisingly well.',
  },
  {
    term: 'language model',
    definition:
      'A model that assigns probabilities to sequences of text, typically by predicting each token given the preceding context. Modern language models are [[transformer|Transformer]]-based and trained on massive text corpora.',
  },
  {
    term: 'state',
    definition:
      'In reinforcement learning, the current configuration of the environment that the agent observes. The state determines which actions are available and what rewards are possible.',
  },
  {
    term: 'action',
    definition:
      'In reinforcement learning, a choice the agent can make at each time step. The action affects the next state and determines the immediate reward.',
  },
  {
    term: 'reward',
    definition:
      'In reinforcement learning, a scalar signal indicating whether an action was good or bad. The agent\'s goal is to maximise cumulative reward over time.',
  },
  {
    term: 'policy',
    definition:
      'In reinforcement learning, a mapping from states to actions that defines the agent\'s behaviour. Learning means finding a policy that maximises expected reward.',
  },
  {
    term: 'markov decision process',
    definition:
      'A mathematical framework for sequential decision-making under uncertainty, consisting of states, actions, transition probabilities, rewards and a discount factor. It is the formal model underlying reinforcement learning.',
  },
  {
    term: 'partially observable markov decision process',
    definition:
      'A generalisation of the Markov decision process where the agent cannot see the full state, only observations that depend on it. It requires the agent to maintain a belief state or use memory.',
  },
  {
    term: 'intersection over union',
    definition:
      'A metric for object detection and segmentation that measures the overlap between predicted and ground-truth regions as the ratio of their intersection to their union. Higher is better.',
  },
  {
    term: 'rlhf',
    definition:
      'Reinforcement learning from human feedback: a technique where a reward model is trained on human preferences and used to fine-tune a model via reinforcement learning. It is how large language models learn to be helpful and harmless.',
  },
  {
    term: 'accuracy',
    definition:
      'The proportion of predictions a model gets right. It is the simplest evaluation metric but can be misleading when classes are imbalanced: a model that always predicts the majority class can have high accuracy and be useless.',
  },
  {
    term: 'scalability',
    definition:
      'The ability of a system to handle more load by adding resources, rather than breaking or slowing down. A model that serves ten users and one that serves ten million are different engineering problems.',
  },
  {
    term: 'kolmogorov complexity',
    definition:
      'The length of the shortest computer program that produces a given string. It measures the intrinsic complexity of an object, independent of any probability model.',
  },
  {
    term: 'solomonoff induction',
    definition:
      'A theory of prediction that weights all programs consistent with observed data by their length, formalizing Occam\'s razor as a universal prior.',
  },
  {
    term: 'minimum description length',
    definition:
      'A principle for model selection: prefer the model that compresses the data best, balancing model complexity against goodness of fit.',
  },
  {
    term: 'turing machine',
    definition:
      'An abstract model of computation consisting of a tape, a head and a set of rules. Anything computable can be computed by a Turing machine.',
  },
  {
    term: 'halting problem',
    definition:
      'The undecidable question of whether a given program will ever stop running. Proven unsolvable by Alan Turing in 1936.',
  },
  {
    term: 'randomness',
    definition:
      'In algorithmic information theory, a property of individual strings: a string is random if it cannot be compressed, if its Kolmogorov complexity is close to its length.',
  },
  {
    term: 'information theory',
    definition:
      'Claude Shannon\'s mathematical framework for measuring information as a function of probability distributions, quantifying surprise and channel capacity.',
  },
  {
    term: 'recommendation system',
    definition:
      'An information filtering system that suggests items a user is likely to want, used by streaming services, search engines and social media platforms.',
  },
  {
    term: 'engagement',
    definition:
      'A metric of user interaction with content — clicks, watch time, likes, shares — that platforms optimize their algorithms to maximize.',
  },
  {
    term: 'social media',
    definition:
      'Online platforms that allow users to create and share content and to interact with each other, such as YouTube, Facebook, Instagram and TikTok.',
  },
  {
    term: 'echo chamber',
    definition:
      'An environment, online or offline, where beliefs are reinforced and dissenting views are excluded, so that members rarely encounter opposing perspectives.',
  },
  {
    term: 'filter bubble',
    definition:
      'A state of intellectual isolation created when personalized algorithms show each user a different version of reality based on their history and preferences.',
  },
  {
    term: 'neanderthal',
    definition:
      'An extinct lineage of archaic humans that inhabited Europe and western Asia until about 40,000 years ago; modern non-Africans carry 1–4% Neanderthal DNA.',
  },
  {
    term: 'denisovan',
    definition:
      'An extinct archaic human lineage known mainly from DNA evidence; Denisovan ancestry is strongest in Melanesian populations, reaching 4–6%.',
  },
  {
    term: 'adaptive introgression',
    definition:
      'The spread of an introgressed (archaic) genetic variant through a population because it confers a survival or reproductive advantage.',
  },
  {
    term: 'gene flow',
    definition:
      'The transfer of genetic material between populations through migration and interbreeding, which tends to make populations more similar.',
  },
  {
    term: 'habitable zone',
    definition:
      'The region around a star where temperatures allow liquid water to exist on a planet\'s surface; also called the Goldilocks zone.',
  },
  {
    term: 'extremophile',
    definition:
      'An organism that thrives in extreme conditions — extreme temperature, pressure, salinity, acidity or radiation — such as bacteria in hydrothermal vents or tardigrades in vacuum.',
  },
  {
    term: 'biosignature',
    definition:
      'A phenomenon that can only be explained by biological processes, used in the search for extraterrestrial life; candidate biosignatures include atmospheric oxygen-methane disequilibrium.',
  },
  {
    term: 'technosignature',
    definition:
      'Evidence of technology produced by intelligent beings — such as radio signals, artificial pollutants or megastructures — used in the search for extraterrestrial intelligence.',
  },
  {
    term: 'drake equation',
    definition:
      'A probabilistic formula that estimates the number of communicative civilizations in the Milky Way by multiplying factors like star formation rate and the fraction of planets that develop life.',
  },
  {
    term: 'Fermi question',
    definition:
      'The question, attributed to Enrico Fermi, of why we have not detected extraterrestrial civilizations if the galaxy is old and intelligent life is common.',
  },
  {
    term: 'SETI',
    definition:
      'The Search for Extraterrestrial Intelligence: a set of projects, mostly radio astronomy, aimed at detecting signals from intelligent civilizations beyond Earth.',
  },
  {
    term: 'origin of life',
    definition:
      'The scientific problem of how non-living chemistry became living biology — how self-replicating molecules, cells and metabolism first arose.',
  },
  {
    term: 'rna world',
    definition:
      'A hypothesis that RNA — which can store information and catalyze reactions — preceded DNA and proteins as the first self-replicating molecule of life.',
  },
  {
    term: 'panspermia',
    definition:
      'The hypothesis that life exists throughout the universe and is distributed by comets, asteroids or other cosmic bodies, rather than arising independently on each planet.',
  },
  {
    term: 'dinoflagellate',
    definition:
      'A single-celled marine plankton, many species of which produce bioluminescent flashes when mechanically disturbed; some cause red tides.',
  },
  {
    term: 'milky seas',
    definition:
      'A rare bioluminescent phenomenon in which vast areas of ocean glow steadily for nights at a time, bright enough to be seen from satellites; caused by luminous bacteria.',
  },
  {
    term: 'adaptive reuse',
    definition:
      'The repurposing of an existing building for a use different from its original design, saving embodied carbon and cultural memory.',
  },
  {
    term: 'embodied carbon',
    definition:
      'The greenhouse gas emissions associated with the extraction, manufacture, transport and assembly of building materials, distinct from operational emissions.',
  },
  {
    term: 'historic preservation',
    definition:
      'The practice of protecting and conserving buildings, objects and landscapes of historical significance for future generations.',
  },
  {
    term: 'infill development',
    definition:
      'The development of vacant or underused land within existing urban areas, as opposed to expansion into undeveloped land at the edges.',
  },
  {
    term: 'mixed-use development',
    definition:
      'Urban development that combines residential, commercial, cultural and recreational uses within the same area or building.',
  },
  {
    term: 'urban sprawl',
    definition:
      'The uncontrolled expansion of urban areas into surrounding countryside, characterized by low-density, car-dependent development.',
  },
  {
    term: 'alzheimer',
    definition:
      'A progressive neurodegenerative disease that destroys memory and cognitive function; the most common cause of dementia.',
  },
  {
    term: 'amygdala',
    definition:
      'A brain region critical for emotional processing, especially fear and threat detection; it modulates memory consolidation for emotionally arousing events.',
  },
  {
    term: 'neocortex',
    definition:
      'The outer layer of the brain responsible for higher cognitive functions including perception, language, memory and conscious thought.',
  },
  {
    term: 'consolidation',
    definition:
      'The process by which short-term memories are stabilized and transferred to long-term storage, involving the hippocampus and neocortex.',
  },
  {
    term: 'confabulation',
    definition:
      'The production of false or distorted memories with sincere conviction, often seen in memory disorders and normal recall.',
  },
  {
    term: 'semantic memory',
    definition:
      'The memory system for general knowledge and facts about the world, as distinct from episodic memory for specific events.',
  },
  {
    term: 'flashbulb memory',
    definition:
      'A vivid, detailed memory of the circumstances surrounding a shocking or emotionally significant event, often recalled with high confidence but imperfect accuracy.',
  },
  {
    term: 'infantile amnesia',
    definition:
      'The phenomenon that memories from early childhood (before about age 3) are not retained into adulthood.',
  },
  {
    term: 'reminiscence bump',
    definition:
      'The concentration of autobiographical memories from ages 10 to 30, the period when identity is forming.',
  },
  {
    term: 'trauma',
    definition:
      'A deeply distressing or disturbing experience that overwhelms the ability to cope; traumatic memories are often vivid and persistent.',
  },
  {
    term: 'education',
    definition:
      'The process of facilitating learning and acquiring knowledge, skills, values and habits through teaching, training or research.',
  },
  {
    term: 'biomimicry',
    definition:
      'The practice of designing systems and materials by imitating nature\'s solutions to problems, also called biomimetics or bionics.',
  },
  {
    term: 'lotus effect',
    definition:
      'The self-cleaning property of lotus leaves, caused by microscopic surface structures that repel water and dirt; replicated in architectural coatings.',
  },
  {
    term: 'gecko adhesion',
    definition:
      'The ability of gecko feet to adhere to surfaces through van der Waals forces; inspired the development of dry adhesives.',
  },
  {
    term: 'generative design',
    definition:
      'A design method that uses algorithms to generate multiple design options based on constraints, which designers then evaluate and refine.',
  },
  {
    term: 'biosemiotics',
    definition:
      'The interdisciplinary field studying signs, codes and communication processes in living systems, at the intersection of semiotics and biology.',
  },
  {
    term: 'semiosis',
    definition:
      'The process of sign production and interpretation; the fundamental activity of living systems in biosemiotic theory.',
  },
  {
    term: 'umwelt',
    definition:
      'The subjective world of an organism — the environment as experienced and interpreted by that organism, which differs across species.',
  },
  {
    term: 'zoosemiotics',
    definition:
      'The study of animal communication — vocalizations, displays and chemical signals — within the framework of biosemiotics.',
  },
  {
    term: 'phytosemiotics',
    definition:
      'The study of plant communication and signaling — through volatile chemicals, electrical signals or root networks — within biosemiotics.',
  },
  {
    term: 'icon',
    definition:
      'A sign that resembles what it represents, like a portrait or a diagram (Peirce\'s classification).',
  },
  {
    term: 'index',
    definition:
      'A sign connected to what it represents by a physical or causal relationship, like smoke indicating fire or a footprint indicating a foot.',
  },
  {
    term: 'symbol',
    definition:
      'A sign connected to what it represents by convention or agreement, like a word or a flag.',
  },
  {
    term: 'signal transduction',
    definition:
      'The process by which cells convert external signals — hormones, neurotransmitters, growth factors — into internal responses through cascades of molecular events.',
  },
  {
    term: 'transmission spectroscopy',
    definition:
      'A technique that analyzes starlight filtered through a planet\'s atmosphere during transit to determine its atmospheric composition.',
  },
  {
    term: 'emission spectroscopy',
    definition:
      'A technique that analyzes the thermal emission from a planet\'s atmosphere to determine its composition and temperature.',
  },
  {
    term: 'phase curve',
    definition:
      'The variation in a planet\'s brightness as it orbits its star, revealing information about its atmosphere, rotation and surface.',
  },
  {
    term: 'james webb space telescope',
    definition:
      'The largest and most powerful space telescope, launched in 2021, capable of analyzing the atmospheres of exoplanets through infrared spectroscopy.',
  },
  {
    term: 'brine rejection',
    definition:
      'The exclusion of salt from ice crystals as seawater freezes, creating a layer of super-salty brine that is denser than surrounding water and sinks.',
  },
  {
    term: 'brinicle',
    definition:
      'A hollow tube of ice that grows downward from sea ice as sinking brine freezes the surrounding water, forming an underwater ice stalactite.',
  },
  {
    term: 'brutalism',
    definition:
      'An architectural style emerging in 1950s Britain that uses exposed raw concrete, angular geometric forms and minimal ornament, emphasizing honesty of materials and function.',
  },
  {
    term: 'distributed system',
    definition:
      'A system composed of multiple independent computers that appear as a single coherent system to users, requiring coordination despite failures and network issues.',
  },
  {
    term: 'seawater',
    definition:
      'Ordinary ocean water — about 3.5% dissolved salts — whose freezing point is slightly below 0°C and which rejects salt as it freezes into sea ice.',
  },
  {
    term: 'salinity',
    definition:
      'The concentration of dissolved salts in water, usually measured in parts per thousand; seawater averages about 35 parts per thousand.',
  },
  {
    term: 'social housing',
    definition:
      'Housing built or subsidized by government to provide affordable homes for lower-income residents, often in large multi-unit estates.',
  },
  {
    term: 'urban',
    definition:
      'Relating to a city or densely populated area — as in urban planning, urban renewal and urban design.',
  },
  {
    term: 'lightning',
    definition:
      'A massive electrostatic discharge between charged regions in a storm cloud or between cloud and ground, releasing enormous energy in a fraction of a second.',
  },
  {
    term: 'thunderstorm',
    definition:
      'A storm produced by a cumulonimbus cloud, characterized by lightning, thunder, heavy rain, strong winds and sometimes hail.',
  },
  {
    term: 'methane',
    definition:
      'A flammable gas (CH4) produced by decomposition of organic matter and by geological seepage; it is a potent greenhouse gas.',
  },
  {
    term: 'natural monument',
    definition:
      'A legally protected natural site of exceptional scientific, scenic or cultural value, preserved by government designation.',
  },
  {
    term: 'natural wonder',
    definition:
      'A natural feature of extraordinary beauty or significance that draws admiration and often tourism.',
  },
  {
    term: 'electrical discharge',
    definition:
      'The rapid flow of electric current through a medium, such as air ionized by a lightning bolt.',
  },
  {
    term: 'lake',
    definition:
      'A large body of standing water surrounded by land, ranging from small ponds to vast inland seas.',
  },
  {
    term: 'category',
    definition:
      'In mathematics, a collection of objects together with arrows (morphisms) between them that can be composed; the basic structure of category theory.',
  },
  {
    term: 'morphism',
    definition:
      'An arrow or structure-preserving map between two objects in a category.',
  },
  {
    term: 'functor',
    definition:
      'A structure-preserving map between categories that sends objects to objects and morphisms to morphisms.',
  },
  {
    term: 'natural transformation',
    definition:
      'A map between two functors that respects the arrows of the categories involved.',
  },
  {
    term: 'monad',
    definition:
      'A functor equipped with unit and multiplication operations satisfying associativity and identity laws; used to model effectful computation.',
  },
  {
    term: 'neurogenesis',
    definition:
      'The birth of new neurons, which continues in limited regions of the adult brain and is especially active in infancy.',
  },
  {
    term: 'dissociative amnesia',
    definition:
      'A rare psychological condition in which a person cannot recall important personal information, usually triggered by stress or trauma.',
  },
  {
    term: 'post-traumatic stress disorder',
    definition:
      'A mental health condition triggered by experiencing or witnessing a traumatic event, involving intrusive memories, avoidance and hyperarousal.',
  },
  {
    term: 'mental time travel',
    definition:
      'The capacity to mentally reconstruct past personal events and imagine possible future scenarios.',
  },
  {
    term: 'autonoetic consciousness',
    definition:
      'The subjective awareness that a mental event is one\'s own — the "I" quality of episodic memory.',
  },
  {
    term: 'prospection',
    definition:
      'The capacity to imagine and think about possible future events and scenarios.',
  },
  {
    term: 'imagination',
    definition:
      'The ability to form mental images, ideas or scenarios not present to the senses.',
  },
  {
    term: 'planning',
    definition:
      'The cognitive process of formulating a course of action to achieve a goal, involving mental simulation of future states.',
  },
  {
    term: 'rumination',
    definition:
      'Repetitive, intrusive thinking about negative past events or problems, associated with depression and anxiety.',
  },
  {
    term: 'anxiety',
    definition:
      'A state of apprehension, worry or unease about possible future threats, involving both cognitive and physiological components.',
  },
  {
    term: 'biological rhythm',
    definition:
      'Any periodic cycle in a living organism, including circadian, ultradian, infradian and circannual rhythms.',
  },
  {
    term: 'ultradian rhythm',
    definition:
      'A biological rhythm with a period shorter than 24 hours, such as the 90-minute sleep cycle.',
  },
  {
    term: 'infradian rhythm',
    definition:
      'A biological rhythm with a period longer than 24 hours, such as the menstrual cycle or hibernation.',
  },
  {
    term: 'chronobiology',
    definition:
      'The scientific study of biological rhythms and the timing processes of living organisms.',
  },
  {
    term: 'agent-based models',
    definition:
      'Computational simulations in which many individual agents follow simple rules and interact, producing emergent collective behavior.',
  },
  {
    term: 'algorithms',
    definition:
      'Step-by-step procedures for solving problems or processing data; in social media, the ranking systems that decide what content users see.',
  },
  {
    term: 'barter',
    definition:
      'Direct exchange of goods or services without money, requiring a coincidence of wants between the parties.',
  },
  {
    term: 'big data',
    definition:
      'Datasets too large or complex for traditional processing, typically generated by digital activity and analyzed with computational methods.',
  },
  {
    term: 'causation',
    definition:
      'The relationship where one event brings about another; distinct from correlation, which only shows association.',
  },
  {
    term: 'cellular automata',
    definition:
      'Grid-based computational models where each cell updates its state by simple rules based on its neighbors, capable of producing complex emergent patterns.',
  },
  {
    term: 'cellular automaton',
    definition:
      'A single instance of a cellular automaton — a grid of cells updating by local rules.',
  },
  {
    term: 'chaotic systems',
    definition:
      'Systems whose behavior is highly sensitive to initial conditions, making long-term prediction impossible even when the rules are fully known.',
  },
  {
    term: 'complexity theory',
    definition:
      'The study of the computational resources required to solve problems, including which problems are provably hard.',
  },
  {
    term: 'determinism',
    definition:
      'The philosophical position that all events are determined by prior causes, leaving no room for genuine randomness.',
  },
  {
    term: 'emergence',
    definition:
      'The appearance of complex properties or behavior in a system that are not present in its individual components.',
  },
  {
    term: 'gift economies',
    definition:
      'Systems of exchange where goods and services are given without explicit prices or immediate reciprocity, governed by social norms rather than markets.',
  },
  {
    term: 'horticulturalists',
    definition:
      'People who practice small-scale farming using hand tools and shifting cultivation, intermediate between hunter-gatherers and intensive agriculture.',
  },
  {
    term: 'hunter-gatherers',
    definition:
      'People who obtain food by hunting animals and gathering plants rather than by farming or herding.',
  },
  {
    term: 'ideal gas law',
    definition:
      'The equation PV=nRT relating pressure, volume, temperature and amount of gas, a cornerstone of statistical mechanics and thermodynamics.',
  },
  {
    term: 'local currencies',
    definition:
      'Regionally issued money designed to circulate within a specific community or area, often alongside national currency.',
  },
  {
    term: 'time banking',
    definition:
      'A system where people exchange hours of labor as currency — one hour worked equals one hour received — used for services within a community.',
  },
  {
    term: 'network analysis',
    definition:
      'The study of relationships and connections between entities (people, organizations, ideas) represented as nodes and edges in a network.',
  },
  {
    term: 'potlatch',
    definition:
      'A competitive gift-giving ceremony practiced by Indigenous peoples of the Pacific Northwest, where giving away wealth conferred status.',
  },
  {
    term: 'predictability',
    definition:
      'The degree to which future states of a system can be known in advance; distinct from determinism, which concerns whether events are caused.',
  },
  {
    term: 'reductionism',
    definition:
      'The approach of explaining complex systems by reducing them to their simpler components and their interactions.',
  },
  {
    term: 'representativeness',
    definition:
      'The degree to which a sample or dataset accurately reflects the population it claims to describe.',
  },
  {
    term: 'resource-based economy',
    definition:
      'A proposed economic system where resources are allocated by need rather than by price, using computation to match supply and demand.',
  },
  {
    term: 'solar system',
    definition:
      'The Sun and the planets, moons, asteroids and comets bound to it by gravity, located in the Milky Way galaxy.',
  },
  {
    term: 'statistical mechanics',
    definition:
      'The branch of physics that explains macroscopic properties (temperature, pressure) from the statistical behavior of microscopic particles.',
  },
  {
    term: 'streisand effect',
    definition:
      'The phenomenon where attempts to suppress or hide information cause it to receive more attention and spread further.',
  },
  {
    term: 'tidally locked planets',
    definition:
      'Exoplanets whose rotation is synchronized with their orbit, creating a permanent day side and night side.',
  },
  {
    term: 'tidally locked exoplanets',
    definition:
      'Exoplanets tidally locked to their host star, common for planets close to their star where tidal forces are strong.',
  },
  {
    term: 'venus',
    definition:
      'The second planet from the Sun, notable for its extremely slow rotation (243 Earth days) and runaway greenhouse atmosphere.',
  },
  {
    term: 'viral content',
    definition:
      'Online content that spreads rapidly through sharing, typically because it evokes strong emotion or is designed for broad appeal.',
  },
  {
    term: 'cancel culture',
    definition:
      'Public attempts to withdraw support from people or organizations deemed to have acted objectionably, often via social media.',
  },
  {
    term: 'tidally locked',
    definition:
      'Describing a celestial body whose rotation period matches its orbital period, so one hemisphere permanently faces the object it orbits.',
  },
  {
    term: 'turing complete',
    definition:
      'Describing a system capable of simulating any computer, and therefore able to compute anything computable — the formal basis for claims of universal computation.',
  },
  {
    term: 'ai systems',
    definition:
      'Artificial intelligence systems — software that perceives, reasons, learns or acts autonomously, ranging from narrow tools to general-purpose agents.',
  },
  {
    term: 'arcologies',
    definition:
      'Massive self-sufficient structures designed to house entire cities within a single building or complex, proposed as a solution to urban sprawl.',
  },
  {
    term: 'autonomous agents',
    definition:
      'AI systems that can perceive their environment, make decisions and act without continuous human control.',
  },
  {
    term: 'autonomous weapons',
    definition:
      'Weapons systems that can select and engage targets without human intervention, raising ethical and legal questions.',
  },
  {
    term: 'bourgeoisie',
    definition:
      'The social class that owns the means of production — capital, land and resources — in Marxist theory.',
  },
  {
    term: 'combination problem',
    definition:
      'The challenge for panpsychism of explaining how simple micro-level experiences combine to produce unified complex consciousness.',
  },
  {
    term: 'communal societies',
    definition:
      'Communities that hold property in common rather than individually, such as kibbutzim, monastic orders and intentional communities.',
  },
  {
    term: 'coober pedy',
    definition:
      'A town in South Australia where residents live in underground dugouts to escape the extreme heat — a modern example of underground living.',
  },
  {
    term: 'cosmopsychism',
    definition:
      'The view that the universe as a whole is conscious and that individual minds are fragments of this cosmic consciousness.',
  },
  {
    term: 'cultural evolution',
    definition:
      'The change in cultural traits — ideas, behaviors, technologies — over time through variation, selection and transmission, analogous to biological evolution.',
  },
  {
    term: 'deepfakes',
    definition:
      'Synthetic media — video, audio or images — generated by AI to depict real people saying or doing things they never did.',
  },
  {
    term: 'degrowth',
    definition:
      'An economic and social movement arguing that reducing consumption and economic growth is necessary for environmental sustainability.',
  },
  {
    term: 'derinkuyu',
    definition:
      'A multi-level underground city in Cappadocia, Turkey, carved into volcanic rock and capable of sheltering thousands — a refuge from invaders.',
  },
  {
    term: 'digital goods',
    definition:
      'Goods that exist in digital form — software, music, films, data — which are non-rivalrous (one person can use them without diminishing another).',
  },
  {
    term: 'epigenetic inheritance',
    definition:
      'The transmission of gene-expression changes to offspring without altering the DNA sequence — environmental effects that persist across generations.',
  },
  {
    term: 'generative ai',
    definition:
      'AI systems that create new content — text, images, audio, video — rather than just classifying or predicting.',
  },
  {
    term: 'hard problem',
    definition:
      'The philosophical problem of explaining why subjective experience exists — why it feels like something to be a conscious being.',
  },
  {
    term: 'heredity',
    definition:
      'The transmission of traits from parents to offspring; in evolution, the mechanism by which selected variants persist.',
  },
  {
    term: 'hyperloop',
    definition:
      'A proposed high-speed transportation system using pods in low-pressure tubes, envisioned as underground or elevated transit.',
  },
  {
    term: 'idealism',
    definition:
      'The metaphysical view that consciousness or mind is the fundamental reality and that matter is a kind of mental construct.',
  },
  {
    term: 'integrated information theory',
    definition:
      'A theory of consciousness proposed by Giulio Tononi, holding that consciousness corresponds to integrated information (phi) in a system.',
  },
  {
    term: 'liability law',
    definition:
      'The body of law determining who is responsible for harm caused by products, services or actions — increasingly relevant to AI systems.',
  },
  {
    term: 'lowline',
    definition:
      'A proposed underground park in New York City, using solar technology to bring sunlight to a subterranean public space.',
  },
  {
    term: 'machine consciousness',
    definition:
      'The question of whether AI systems can have subjective experience or consciousness, and if so, how we would know.',
  },
  {
    term: 'managerial class',
    definition:
      'The social class that coordinates production and manages organizations — distinct from owners and workers in modern economies.',
  },
  {
    term: 'matmata',
    definition:
      'A town in Tunisia where traditional homes are carved into rock — a modern example of underground living.',
  },
  {
    term: 'memes',
    definition:
      'Units of cultural information — ideas, behaviors, techniques — that spread through imitation, analogous to genes in cultural evolution.',
  },
  {
    term: 'neutral monism',
    definition:
      'The metaphysical view that mind and matter are two aspects of a single underlying reality, associated with Bertrand Russell.',
  },
  {
    term: 'nfts',
    definition:
      'Non-fungible tokens — blockchain-based certificates of ownership for digital assets, controversial as a form of digital property.',
  },
  {
    term: 'open source',
    definition:
      'Software that is free to use, modify and share, with source code publicly available — a challenge to traditional ownership models.',
  },
  {
    term: 'panprotopsychism',
    definition:
      'A form of panpsychism holding that consciousness is present in the simplest physical entities and that complex consciousness emerges from combinations.',
  },
  {
    term: 'panpsychism',
    definition:
      'The view that consciousness or some form of experience is a fundamental and ubiquitous feature of reality, including all matter.',
  },
  {
    term: 'prions',
    definition:
      'Misfolded proteins that replicate by converting normal proteins into their misfolded form — a form of replication without genes.',
  },
  {
    term: 'proletariat',
    definition:
      'The social class that sells its labor for wages — the working class in Marxist theory.',
  },
  {
    term: 'property rights',
    definition:
      'Legal and customary rights that determine who can own, use, transfer and exclude others from valuable things.',
  },
  {
    term: 'recommendation algorithms',
    definition:
      'Algorithms that predict what content users will engage with and prioritize it in feeds — shaping information environments.',
  },
  {
    term: 'robotics',
    definition:
      'The branch of engineering concerned with designing and building robots — machines that sense, decide and act in the physical world.',
  },
  {
    term: 'seasonal affective disorder',
    definition:
      'A mood disorder linked to reduced sunlight exposure, characterized by depression during winter months — relevant to underground living.',
  },
  {
    term: 'selection',
    definition:
      'The differential survival and reproduction of variants — the mechanism by which evolution produces adaptation.',
  },
  {
    term: 'sense of place',
    definition:
      'The subjective experience of a location as meaningful — shaped by landmarks, light, history and social attachment.',
  },
  {
    term: 'underground cities',
    definition:
      'Cities or urban areas built entirely or largely beneath the surface, used for defense, climate control or space efficiency.',
  },
  {
    term: 'underground data centers',
    definition:
      'Data centers built underground to take advantage of natural cooling and security — an existing form of underground infrastructure.',
  },
  {
    term: 'underground research facilities',
    definition:
      'Subterranean facilities used for scientific research — such as particle accelerators or underground laboratories.',
  },
  {
    term: 'underground shopping malls',
    definition:
      'Shopping centers built below ground level, common in cold climates — an existing form of underground urban space.',
  },
  {
    term: 'underground transit systems',
    definition:
      'Rail and subway systems built beneath cities — existing examples of large-scale underground infrastructure.',
  },
  {
    term: 'variation',
    definition:
      'Differences between individuals or entities — the raw material on which selection acts in evolution.',
  },
  {
    term: 'viruses',
    definition:
      'Infectious agents that replicate inside host cells, consisting of genetic material in a protein coat — evolving entities that are not alive by most definitions.',
  },
  {
    term: 'active learning',
    definition:
      'Learning through doing, trying, failing and correcting rather than through passive reception of information.',
  },
  {
    term: 'apprenticeships',
    definition:
      'A system of learning where a novice trains under a master practitioner, embedding education in real work with immediate feedback.',
  },
  {
    term: 'autodidacts',
    definition:
      'People who are self-taught — who educate themselves through reading, experimentation and practice rather than formal schooling.',
  },
  {
    term: 'content knowledge',
    definition:
      'Factual and conceptual knowledge — the what of education, as distinct from skills, credentials or social outcomes.',
  },
  {
    term: 'credentials',
    definition:
      'Documents or qualifications that signal that a person has been trained or certified — degrees, licenses, certifications.',
  },
  {
    term: 'critical thinking',
    definition:
      'The ability to analyze, evaluate and synthesize information — to question assumptions and reason logically rather than accept claims uncritically.',
  },
  {
    term: 'democratic participation',
    definition:
      'The degree to which citizens engage in political life — voting, deliberation, civic action — which requires informed and educated citizens.',
  },
  {
    term: 'educational inequality',
    definition:
      'The uneven distribution of educational opportunities and outcomes across social groups — often correlated with income, race and geography.',
  },
  {
    term: 'homeschooling',
    definition:
      'Education provided at home rather than in a school, ranging from structured curriculum to unstructured self-directed learning.',
  },
  {
    term: 'learning pyramid',
    definition:
      'A folk-wisdom model claiming people retain different percentages of what they hear, read, see and do — influential but not scientifically validated.',
  },
  {
    term: 'lifelong learning',
    definition:
      'The idea that education continues throughout life rather than ending at a fixed age — increasingly necessary as knowledge changes rapidly.',
  },
  {
    term: 'literacy',
    definition:
      'The ability to read, write and understand text — a foundational skill for education, employment and civic participation.',
  },
  {
    term: 'open educational resources',
    definition:
      'Freely available educational materials — courses, textbooks, tutorials — that can be accessed without cost or permission.',
  },
  {
    term: 'project-based learning',
    definition:
      'An educational approach where students learn by completing substantial projects — designing, building, investigating — rather than through lectures.',
  },
  {
    term: 'social networks',
    definition:
      'The web of relationships — family, friends, colleagues, mentors — that provide information, support and opportunity.',
  },
  {
    term: 'standardized testing',
    definition:
      'Examinations administered and scored uniformly, used to compare students and provide credentials — efficient but controversial.',
  },
  {
    term: 'structure',
    definition:
      'An organized framework that sequences learning and provides scaffolding — schedules, curricula, milestones — that makes complex learning manageable.',
  },
  {
    term: 'unschoolers',
    definition:
      'Children educated without a formal curriculum — learning through self-directed exploration, play and real-world experience.',
  },
  {
    term: 'unschooling',
    definition:
      'A practice of self-driven informal learning characterized by a lesson-free and curriculum-free implementation of homeschooling.',
  },
  {
    term: 'double coincidence of wants',
    definition:
      'The requirement in barter that each party must have what the other wants at the same time — a problem that money and shared languages both solve.',
  },
  {
    term: 'english',
    definition:
      'The most widely spoken Germanic language and the current global lingua franca, used in science, business, aviation and the internet.',
  },
  {
    term: 'esperanto',
    definition:
      'The most widely spoken constructed auxiliary language, created by L.L. Zamenhof in 1887 as an international second language.',
  },
  {
    term: 'large language models',
    definition:
      'AI systems trained on massive text corpora to predict and generate language — the basis of modern machine translation and chatbots.',
  },
  {
    term: 'lingua francas',
    definition:
      'Languages used for communication between speakers of different native languages — such as English, Swahili or Arabic in their regions.',
  },
  {
    term: 'linguistic relativity',
    definition:
      'The hypothesis that language influences or determines thought — that different languages encode different worldviews.',
  },
  {
    term: 'lojban',
    definition:
      'A constructed logical language based on predicate logic, designed to eliminate ambiguity in communication, especially for human-machine interaction.',
  },
  {
    term: 'machine translation',
    definition:
      'The automatic translation of text or speech from one language to another using computational methods.',
  },
  {
    term: 'neural machine translation',
    definition:
      'Machine translation based on neural networks, achieving near-human quality for major languages.',
  },
  {
    term: 'pidgins',
    definition:
      'Simplified contact languages that emerge when speakers of different languages need to communicate — with reduced grammar and vocabulary.',
  },
  {
    term: 'pidgins and creoles',
    definition:
      'Contact languages that emerge from language contact — pidgins are simplified trade languages, creoles are pidgins that become native languages.',
  },
  {
    term: 'toki pona',
    definition:
      'A minimalist constructed language with only about 120 words, designed to express complex ideas through simplicity.',
  },
  {
    term: 'universal basic english',
    definition:
      'A proposed simplified version of English with 850 words, created by C.K. Ogden in 1930 as an international auxiliary language.',
  },
  {
    term: 'agricultural societies',
    definition:
      'Societies based on farming rather than hunting and gathering, which developed cities, states and writing independently in several regions.',
  },
  {
    term: 'digital orality',
    definition:
      'The blending of oral and literate modes in digital media — voice messages, video, podcasts — where speech and text combine in new ways.',
  },
  {
    term: 'early mesopotamian cities',
    definition:
      'The first cities in human history, emerging in Mesopotamia around 4000 BCE — predating writing and demonstrating that civilization does not require literacy.',
  },
  {
    term: 'epic poetry',
    definition:
      'Long narrative poems — like the Iliad and Odyssey — traditionally composed and transmitted orally before being written down.',
  },
  {
    term: 'historical record',
    definition:
      'The documented account of past events — written records, artifacts and oral histories — used to reconstruct history.',
  },
  {
    term: 'homeric question',
    definition:
      'The scholarly debate about how the Iliad and Odyssey were composed — oral tradition, written composition or a combination — resolved by Milman Parry\'s work on oral-formulaic composition.',
  },
  {
    term: 'hunter-gatherer societies',
    definition:
      'The earliest human societies, living by hunting animals and gathering plants — persisting for hundreds of thousands of years without writing.',
  },
  {
    term: 'law',
    definition:
      'A system of rules enforced by institutions — requiring written codes for complexity at scale, though customary law can operate orally.',
  },
  {
    term: 'legal systems',
    definition:
      'The institutions and processes for creating, interpreting and enforcing rules — from customary law to formal legal codes.',
  },
  {
    term: 'method of loci',
    definition:
      'A mnemonic technique associating information with familiar places — used by ancient orators to memorize long speeches.',
  },
  {
    term: 'mnemonics',
    definition:
      'Techniques for improving memory — including rhythm, rhyme, visualization and the method of loci — essential for oral knowledge preservation.',
  },
  {
    term: 'oral tradition',
    definition:
      'The transmission of knowledge, art, beliefs and culture through speech and song across generations — the primary mode of human communication before writing.',
  },
  {
    term: 'oral-formulaic composition',
    definition:
      'A technique for composing epic poetry orally using stock phrases and repeated structures — enabling improvisation within tradition.',
  },
  {
    term: 'orality and literacy',
    definition:
      'The distinction between oral and literate consciousness — how the medium of communication shapes thought and knowledge.',
  },
  {
    term: 'science',
    definition:
      'The systematic study of the natural world through observation, experiment and theory — requiring accumulation of knowledge that writing enables at scale.',
  },
  {
    term: 'songlines',
    definition:
      'Aboriginal Australian oral traditions that encode geography, history and law in song — allowing navigation and knowledge transmission across vast distances.',
  },
  {
    term: 'agriculture',
    definition:
      'The practice of cultivating plants and raising animals for food — requiring planning for seasons and long-term thinking.',
  },
  {
    term: 'amnesia',
    definition:
      'The loss of memory — either temporary or permanent — ranging from mild forgetfulness to complete inability to recall past events.',
  },
  {
    term: 'animals',
    definition:
      'Living organisms that are not plants, fungi or microbes — ranging from insects to mammals, all of which navigate complex environments without clock time.',
  },
  {
    term: 'biological rhythms',
    definition:
      'Periodic cycles in living organisms — circadian, ultradian, infradian and circannual — that organize physiology and behavior independently of clock time.',
  },
  {
    term: 'children',
    definition:
      'Young humans who develop the concept of time gradually — infants live in the present, and the full concept emerges around age four.',
  },
  {
    term: 'chronesthesia',
    definition:
      'The capacity for mental time travel — the ability to mentally reconstruct past events and imagine future scenarios.',
  },
  {
    term: 'circadian rhythms',
    definition:
      'Approximately 24-hour biological cycles governing sleep-wake patterns, body temperature, hormone secretion and metabolism.',
  },
  {
    term: 'clock time',
    definition:
      'The standardized measurement of duration using mechanical or electronic clocks — a cultural invention, not a natural fact.',
  },
  {
    term: 'cyclical time',
    definition:
      'A concept of time as repeating cycles rather than linear progression — found in many Indigenous and Eastern traditions.',
  },
  {
    term: 'digital age',
    definition:
      'The current era defined by digital technology, the internet and instant communication — dependent on timestamps and scheduled systems.',
  },
  {
    term: 'dopamine',
    definition:
      'A neurotransmitter involved in motivation, reward and time perception — its dysregulation affects the experience of duration.',
  },
  {
    term: 'event-based time',
    definition:
      'A concept of time measured by events rather than clocks — when the salmon run rather than at 3pm.',
  },
  {
    term: 'hunter-gatherer',
    definition:
      'People who obtain food by hunting and gathering rather than farming — living without clock time for hundreds of thousands of years.',
  },
  {
    term: 'industry',
    definition:
      'Large-scale production of goods using machinery and division of labor — requiring scheduling, coordination and clock time.',
  },
  {
    term: 'mortality',
    definition:
      'The awareness that life is finite and that time is limited — a uniquely human burden enabled by the concept of time.',
  },
  {
    term: 'parkinson\'s disease',
    definition:
      'A neurodegenerative disorder affecting movement and cognition, including distorted time perception and planning deficits.',
  },
  {
    term: 'planning deficits',
    definition:
      'Impairments in the ability to formulate and execute plans — associated with damage to the prefrontal cortex and executive function.',
  },
  {
    term: 'polychronic time',
    definition:
      'A cultural orientation where multiple things happen simultaneously rather than sequentially — common in Mediterranean and Latin American cultures.',
  },
  {
    term: 'regret',
    definition:
      'The emotion of sadness or disappointment about past events — enabled by the ability to mentally revisit the past.',
  },
  {
    term: 'scientific revolution',
    definition:
      'The period of rapid scientific advancement in the 16th-17th centuries — enabled by measurement, experimentation and the concept of time.',
  },
  {
    term: 'seasonal cues',
    definition:
      'Environmental signals — like length of day, temperature and food availability — that trigger biological and behavioral changes across seasons.',
  },
  {
    term: 'time perception',
    definition:
      'The subjective experience of duration — how long things feel — which depends on attention, emotion and biological rhythms.',
  },
  {
    term: 'astrobiology',
    definition:
      'The study of life in the universe — its origin, distribution and future — including the search for life beyond Earth.',
  },
  {
    term: 'brown dwarfs',
    definition:
      'Substellar objects too massive to sustain hydrogen fusion but massive enough to fuse deuterium — with surface temperatures as low as 300 Kelvin.',
  },
  {
    term: 'dusty plasma crystals',
    definition:
      'Self-organizing structures of charged dust particles in plasma — laboratory examples of spontaneous order in ionized matter.',
  },
  {
    term: 'exoplanets',
    definition:
      'Planets orbiting stars other than the Sun — thousands have been discovered, including potentially habitable worlds.',
  },
  {
    term: 'hot jupiters',
    definition:
      'Gas giant exoplanets orbiting very close to their stars — too hot for life but useful for understanding planetary formation.',
  },
  {
    term: 'liquid water',
    definition:
      'Water in liquid form — essential for life as we know it — requiring temperatures between 0°C and 100°C at standard pressure.',
  },
  {
    term: 'neutron stars',
    definition:
      'The collapsed cores of massive stars — incredibly dense objects with extreme gravity and magnetic fields.',
  },
  {
    term: 'nitrogen',
    definition:
      'A chemical element essential for life — a component of proteins, DNA and RNA — created in stellar nucleosynthesis.',
  },
  {
    term: 'organic molecules',
    definition:
      'Carbon-based molecules — the building blocks of life — including amino acids, sugars, lipids and nucleic acids.',
  },
  {
    term: 'oxygen',
    definition:
      'A chemical element essential for life — a component of water, respiration and many organic molecules — created in stellar nucleosynthesis.',
  },
  {
    term: 'planetary systems',
    definition:
      'A star and its orbiting planets, moons, asteroids and comets — the typical configuration for planetary formation.',
  },
  {
    term: 'plasma',
    definition:
      'A state of matter consisting of ionized gas — electrons and ions separated — found in stars, lightning and laboratory experiments.',
  },
  {
    term: 'plasma life',
    definition:
      'A hypothetical form of life based on plasma physics rather than carbon chemistry — speculated but not proven to exist.',
  },
  {
    term: 'red giants',
    definition:
      'Evolved stars in the late stages of life — expanded and cooler than main-sequence stars, with surface temperatures of 3,000-4,000 Kelvin.',
  },
  {
    term: 'stellar nucleosynthesis',
    definition:
      'The process by which stars fuse lighter elements into heavier ones — creating carbon, oxygen, nitrogen and all elements heavier than hydrogen and helium.',
  },
  {
    term: 'sun',
    definition:
      'The star at the center of our solar system — a main-sequence star with a core temperature of ~15 million Kelvin.',
  },
  {
    term: 'super-earths',
    definition:
      'Exoplanets larger than Earth but smaller than Neptune — potentially rocky worlds that could be habitable.',
  },
  {
    term: 'temperature',
    definition:
      'A measure of the average kinetic energy of particles — determining whether chemical bonds can form and whether life can exist.',
  },
  {
    term: 'cell assemblies',
    definition:
      'Groups of neurons that fire together to encode a memory or concept — the distributed pattern of connections that constitutes memory.',
  },
  {
    term: 'digital immortality',
    definition:
      'The idea of preserving a person\'s mind or memories in digital form — uploading consciousness to computers or AI systems.',
  },
  {
    term: 'engram cells',
    definition:
      'The specific neurons that encode a particular memory — identified and manipulated using optogenetics.',
  },
  {
    term: 'engrams',
    definition:
      'The physical traces of memory in the brain — patterns of strengthened synaptic connections between neurons.',
  },
  {
    term: 'identity',
    definition:
      'The sense of self — who you are — shaped by memories, experiences, relationships and the continuity of consciousness.',
  },
  {
    term: 'memory enhancement',
    definition:
      'The use of technology or drugs to improve memory — from mnemonics to brain implants to genetic modification.',
  },
  {
    term: 'optogenetics',
    definition:
      'A technique using light-sensitive proteins to control neuron activity — enabling precise manipulation of brain circuits.',
  },
  {
    term: 'synaptic plasticity',
    definition:
      'The ability of synaptic connections to strengthen or weaken with use — the molecular basis of learning and memory.',
  },
  {
    term: 'cosmic topology',
    definition:
      'The global shape of the universe — whether space wraps around on itself — distinct from local curvature and potentially unobservable if the universe is very large.',
  },
  {
    term: 'curvature',
    definition:
      'The bending of spacetime caused by mass and energy — measured in cosmology through the geometry of the early universe.',
  },
  {
    term: 'flat universe',
    definition:
      'A universe with zero spatial curvature where Euclidean geometry holds — consistent with current measurements but possibly finite if topology is non-trivial.',
  },
  {
    term: 'the arrow of time',
    definition:
      'The observed direction of time from past to future — linked to entropy increase and potentially affected by the universe\'s global structure.',
  },
  {
    term: 'three-torus',
    definition:
      'A finite flat three-dimensional space made by identifying opposite faces of a cube — unbounded despite having finite volume.',
  },
  {
    term: 'consciousness',
    definition:
      'The subjective experience of being — the felt quality of thoughts, sensations and perceptions, distinct from the information processing that produces them.',
  },
  {
    term: 'global workspace',
    definition:
      'A proposed mechanism of consciousness where information becomes globally available to the whole system — the broadcast that makes content conscious.',
  },
  {
    term: 'global workspace theory',
    definition:
      'A theory of consciousness proposing that the brain has a global workspace where information is broadcast to all modules — consciousness is the sharing, not the processing.',
  },
  {
    term: 'hard problem of consciousness',
    definition:
      'Chalmers\' formulation of why physical processes give rise to subjective experience — why there is something it is like to be a system rather than nothing.',
  },
  {
    term: 'intelligence',
    definition:
      'The capacity to learn, reason, solve problems and adapt — defined by what a system can do rather than what it is like to be it.',
  },
  {
    term: 'philosophical zombies',
    definition:
      'Hypothetical beings physically identical to humans but lacking consciousness — their conceivability suggests intelligence and consciousness are independent properties.',
  },
  {
    term: 'split-brain',
    definition:
      'A condition where the corpus callosum is severed, disconnecting the brain\'s hemispheres — revealing that intelligent processing and conscious awareness can operate independently.',
  },
  {
    term: 'subliminal processing',
    definition:
      'The processing of stimuli below the threshold of conscious awareness — showing that the brain handles information without awareness.',
  },
  {
    term: 'chinese room',
    definition:
      'Searle\'s argument that a person manipulating symbols in a room produces intelligent-looking output without understanding — syntax is not semantics, computation is not mind.',
  },
  {
    term: 'associative',
    definition:
      'A mathematical property where grouping does not matter: (a op b) op c = a op (b op c) — required for CRDT merge operations.',
  },
  {
    term: 'cap theorem',
    definition:
      'The theorem that a distributed system can guarantee at most two of consistency, availability and partition tolerance — explaining why CRDTs choose availability.',
  },
  {
    term: 'commutative',
    definition:
      'A mathematical property where order does not matter: a op b = b op a — required for CRDT merge operations so concurrent updates converge.',
  },
  {
    term: 'crdt',
    definition:
      'A data structure replicated across machines that guarantees convergence — any replicas applying the same operations reach the same state regardless of order.',
  },
  {
    term: 'distributed systems',
    definition:
      'Systems where components run on multiple machines connected by a network — requiring coordination, replication and fault tolerance.',
  },
  {
    term: 'eventual consistency',
    definition:
      'The guarantee that replicas of data will eventually agree if no new updates are made — achievable without coordination in distributed systems.',
  },
  {
    term: 'idempotent',
    definition:
      'A mathematical property where applying an operation multiple times has the same effect as applying it once — required for CRDT merge operations.',
  },
  {
    term: 'last-writer-wins register',
    definition:
      'A CRDT that resolves concurrent writes by keeping the one with the latest timestamp — simple but can lose updates.',
  },
  {
    term: 'local-first software',
    definition:
      'Applications designed to work primarily on the local device, with synchronization to other devices happening in the background.',
  },
  {
    term: 'operation-based crdt',
    definition:
      'A CRDT that replicates operations rather than state — more efficient but requires causal ordering to ensure correct convergence.',
  },
  {
    term: 'or-set',
    definition:
      'An observed-remove set CRDT that tracks unique tags for each addition so removals only delete what they observed — concurrent additions survive.',
  },
  {
    term: 'state-based crdt',
    definition:
      'A CRDT that replicates full state and merges using a join operation — simpler but potentially expensive for large data.',
  },
  {
    term: 'baconian method',
    definition:
      'The systematic method of scientific inquiry — careful observation, documentation and induction — named for Francis Bacon and central to cryptozoological fieldwork.',
  },
  {
    term: 'bigfoot',
    definition:
      'A large hairy bipedal creature reported across North America — the most famous cryptid, with thousands of sightings but no conclusive physical evidence.',
  },
  {
    term: 'chupacabra',
    definition:
      'A goat-sucking creature reported in Puerto Rico and the Americas — likely a misidentified coyote or dog with mange.',
  },
  {
    term: 'cryptid',
    definition:
      'A creature whose existence is reported but not confirmed by science — the subject of cryptozoology.',
  },
  {
    term: 'cryptozoology',
    definition:
      'The study of animals whose existence is reported but not confirmed — occupying the boundary between zoology and folklore.',
  },
  {
    term: 'deep-sea creatures',
    definition:
      'Organisms living in the ocean depths — many species remain undiscovered, making the deep sea a legitimate frontier for new animal discoveries.',
  },
  {
    term: 'okapi',
    definition:
      'A giraffe relative discovered by Western science in 1901 — previously known only to local people — proving that unknown large mammals can be real.',
  },
  {
    term: 'pareidolia',
    definition:
      'The tendency to perceive meaningful patterns in random or ambiguous stimuli — explaining why blurry photos and footprints seem to show cryptids.',
  },
  {
    term: 'precautionary principle',
    definition:
      'The principle that potential harm justifies preventive action even without full proof — applied differently by cryptozoology believers and skeptics.',
  },
  {
    term: 'pseudoscience',
    definition:
      'Claims presented as scientific but lacking empirical support or methodological rigor — a label critics apply to much cryptozoology.',
  },
  {
    term: 'saola',
    definition:
      'A forest antelope discovered in Vietnam in 1992 — among the rarest large mammals on Earth — proving cryptids can be real.',
  },
  {
    term: 'the loch ness monster',
    definition:
      'A lake-dwelling serpent reported in Scotland since 1933 — the most famous lake cryptid, with disputed photographs but no verified specimen.',
  },
  {
    term: 'yeti',
    definition:
      'A Himalayan ape-like creature reported since the 19th century — subject of expeditions including a 2019 DNA study that identified bear and other animal DNA.',
  },
  {
    term: 'thylacine',
    definition:
      'The Tasmanian tiger — a marsupial wolf declared extinct in 1936 but with persistent unconfirmed sightings.',
  },
  {
    term: 'pruitt-igoe',
    definition:
      'A public housing project in St. Louis demolished in 1972, which became a symbol of the failure of modernist urban planning and brutalist architecture.',
  },
  {
    term: 'subglacial lake',
    definition:
      'A lake found beneath a glacier or ice sheet, where liquid water exists above the melting point of ice under high pressure.',
  },
  {
    term: 'glacier',
    definition:
      'A persistent body of ice that moves slowly downslope or outward under its own weight, formed from compacted snow over centuries or millennia.',
  },
  {
    term: 'sea ice',
    definition:
      'Frozen seawater that forms on the ocean surface in polar regions, excluding most salt as it freezes and creating brine channels within the ice.',
  },
  {
    term: 'ocean',
    definition:
      'The interconnected body of saltwater covering about 71% of Earth\'s surface, divided into the Pacific, Atlantic, Indian, Southern and Arctic oceans.',
  },
  {
    term: 'salt',
    definition:
      'A compound of sodium and chlorine (NaCl) that lowers the freezing point of water; seawater contains about 35 grams of salt per liter.',
  },
  {
    term: 'consensus',
    definition:
      'The process by which multiple parties in a distributed system agree on a single value or decision, despite failures or disagreement.',
  },
  {
    term: 'blockchain',
    definition:
      'A distributed ledger technology that records transactions in a chain of blocks, secured by cryptography and maintained by a network of nodes without a central authority.',
  },
  {
    term: 'digital signature',
    definition:
      'A cryptographic mechanism that verifies the authenticity and integrity of a digital message, ensuring it was created by the claimed sender and not altered.',
  },
  {
    term: 'node',
    definition:
      'A single computer or participant in a distributed network that stores data, processes transactions and communicates with other nodes.',
  },
  {
    term: 'fault',
    definition:
      'A failure or error in a system component that may cause incorrect behavior; Byzantine faults are those where different observers see different symptoms.',
  },
  {
    term: 'network',
    definition:
      'A system of interconnected computers that communicate with each other, forming the infrastructure of distributed systems and the internet.',
  },
  {
    term: 'computer',
    definition:
      'An electronic device that processes data according to instructions, forming the basis of all modern computing and distributed systems.',
  },
  {
    term: 'data',
    definition:
      'Information processed or stored by a computer system, represented in digital form as bits and bytes.',
  },
  {
    term: 'security',
    definition:
      'The protection of systems and data from unauthorized access, modification or destruction, a core concern of distributed systems and cryptography.',
  },
  {
    term: 'protocol',
    definition:
      'A set of rules governing how computers communicate and exchange data, ensuring interoperability and reliability in networks.',
  },
  {
    term: 'polarization',
    definition:
      'The geometrical orientation of the oscillations of a transverse wave, such as light or a radio wave. For light, the direction is usually given by the electric field.',
  },
  {
    term: 'polarizing filter',
    definition:
      'A sheet or crystal whose axis transmits one component of the electric field and blocks the perpendicular component. Polaroid sheets are made from long aligned molecules.',
  },
  {
    term: 'malus\' law',
    definition:
      'The intensity of polarized light after passing through a polarizing filter is I = I0 cos^2 θ, where I0 is the intensity of the polarized light before the filter and θ is the angle between its polarization direction and the filter\'s axis.',
  },
  {
    term: 'brewster\'s angle',
    definition:
      'The angle of incidence at which light reflected from a transparent surface is completely polarized. It satisfies tan θb = n2/n1.',
  },
  {
    term: 'birefringence',
    definition:
      'The property of some crystals, such as calcite, that splits an incoming light ray into two rays with perpendicular polarizations and slightly different paths.',
  },
  {
    term: 'quarter-wave plate',
    definition:
      'An optical device that introduces a phase shift of a quarter wavelength between two polarization components, converting linearly polarized light to circularly polarized light and back.',
  },
  {
    term: 'half-wave plate',
    definition:
      'An optical device that introduces a phase shift of half a wavelength between two polarization components, rotating the direction of linearly polarized light.',
  },
  {
    term: 'scattering',
    definition:
      'The process by which light or other radiation is deflected by particles or irregularities in a medium. Scattered light is often partially polarized.',
  },
  {
    term: 'sound',
    definition:
      'A mechanical wave that travels through a medium such as air, water or a solid. In air it is a longitudinal pressure wave of compressions and rarefactions.',
  },
  {
    term: 'amplitude',
    definition:
      'The maximum variation of a wave from its rest value. For sound in air, a larger pressure amplitude means a louder sound.',
  },
  {
    term: 'loudness',
    definition:
      'The human perception of sound intensity. It depends on amplitude and frequency, and differs between listeners and with age.',
  },
  {
    term: 'doppler effect',
    definition:
      'The change in observed frequency when the source or the observer moves relative to the medium.',
  },
  {
    term: 'proton',
    definition:
      'A positively charged particle found in the nucleus of every atom.',
  },
  {
    term: 'neutron',
    definition:
      'A particle with no electric charge, found in the nucleus alongside protons.',
  },
  {
    term: 'nucleon',
    definition:
      'A collective name for the protons and neutrons inside a nucleus.',
  },
  {
    term: 'demarcation',
    definition:
      'The problem of drawing a line between science and non-science. Popper\'s proposed answer was falsifiability.',
  },
  {
    term: 'induction',
    definition:
      'Reasoning from specific observations to a general conclusion. The problem of induction asks whether such reasoning can be logically justified.',
  },
  {
    term: 'paradigm',
    definition:
      'Kuhn\'s term for the shared theories, methods, values and exemplars that a scientific community uses to solve problems.',
  },
  {
    term: 'anti-realism',
    definition:
      'The view that scientific theories are instruments for prediction and need not be read as describing an underlying reality.',
  },
  {
    term: 'underdetermination',
    definition:
      'The idea that the available evidence may be compatible with more than one theory, so the evidence alone does not pick out a single winner.',
  },
  {
    term: 'polymer',
    definition:
      'A large molecule built from many repeating small units called monomers. Cellulose, rubber, proteins and PET are all polymers.',
  },
  {
    term: 'monomer',
    definition:
      'The small molecule that repeats in a polymer. Ethene is the monomer of polyethylene; glucose is the monomer of starch and cellulose.',
  },
  {
    term: 'addition polymerization',
    definition:
      'A way of making a polymer in which monomers with carbon-carbon double bonds join without losing any atoms. Polyethylene is made this way.',
  },
  {
    term: 'condensation polymerization',
    definition:
      'A way of making a polymer in which monomers join and release a small molecule, usually water. Polyesters and polyamides form this way.',
  },
  {
    term: 'thermoplastic',
    definition:
      'A polymer whose chains are not permanently linked. It softens or melts when heated and can be reshaped, as PET and polyethylene can.',
  },
  {
    term: 'thermoset',
    definition:
      'A polymer with a permanent three-dimensional network of cross-links. It cannot be melted and reshaped; Bakelite is the classic example.',
  },
  {
    term: 'glass transition temperature',
    definition:
      'The temperature at which an amorphous polymer changes from a hard, glassy solid into a soft, rubbery material. It is written as Tg.',
  },
  {
    term: 'crystallite',
    definition:
      'A small ordered region in a polymer where chains lie close together in a regular pattern. Crystallites make a polymer stiffer and harder.',
  },
  {
    term: 'elastomer',
    definition:
      'A polymer that stretches and springs back. Natural rubber is an elastomer: its chains are flexible, irregular and lightly cross-linked.',
  },
  {
    term: 'vulcanization',
    definition:
      'Heating rubber with sulfur so that sulfur bridges form between chains. It makes rubber stronger, less sticky and elastic over a wider temperature range.',
  },
  {
    term: 'cross-link',
    definition:
      'A chemical bond joining two polymer chains. A few cross-links make rubber elastic; a dense network turns a polymer into a thermoset.',
  },
  {
    term: 'plasticizer',
    definition:
      'A small molecule added between polymer chains to make them slide more easily. It turns rigid PVC into a supple material.',
  },
  {
    term: 'storage',
    definition:
      'The creation and keeping of a record of information in memory.',
  },
  {
    term: 'sensory memory',
    definition:
      'Very brief storage of sights, sounds, tastes and other sensory events, lasting up to a couple of seconds.',
  },
  {
    term: 'short-term memory',
    definition:
      'A temporary storage system that holds information for about 15 to 30 seconds unless it is rehearsed or moved into long-term memory.',
  },
  {
    term: 'working memory',
    definition:
      'The system that holds information while attention is focused on it and manipulates that information for a short time.',
  },
  {
    term: 'long-term memory',
    definition:
      'The relatively continuous store of information that can last for days, years or a lifetime.',
  },
  {
    term: 'explicit memory',
    definition:
      'Memories that a person can consciously recall and put into words, such as facts and personal events.',
  },
  {
    term: 'implicit memory',
    definition:
      'Memories that affect behaviour without conscious recall, such as skills, priming and conditioned emotional responses.',
  },
  {
    term: 'blocking',
    definition:
      'A retrieval failure in which stored information cannot be reached for the moment, as in the tip-of-the-tongue feeling.',
  },
  {
    term: 'proactive interference',
    definition:
      'When old information makes it harder to learn or recall new information.',
  },
  {
    term: 'retroactive interference',
    definition:
      'When newly learned information makes it harder to recall older information.',
  },
  {
    term: 'industrial revolution',
    definition:
      'The long transformation from an agricultural and handicraft economy to one dominated by industry, machines and factories, beginning in Britain in the eighteenth century.',
  },
  {
    term: 'domestic system',
    definition:
      'A system of production in which independent workers made goods with hand tools in their homes or small workshops.',
  },
  {
    term: 'factory system',
    definition:
      'A system of manufacturing that concentrates workers and power-driven machinery in large specialised buildings under an employer’s control.',
  },
  {
    term: 'division of labour',
    definition:
      'Splitting production into specialised tasks so that each worker repeats a specific part of the process.',
  },
  {
    term: 'spinning jenny',
    definition:
      'A hand-powered, multiple-spindle machine invented by James Hargreaves around 1764 that let one worker spin several threads at once.',
  },
  {
    term: 'water frame',
    definition:
      'A water-powered spinning machine patented by Richard Arkwright in 1769 that produced stronger yarn and encouraged large mills.',
  },
  {
    term: 'spinning mule',
    definition:
      'A machine invented by Samuel Crompton in 1779 that could spin fine and coarse yarn, eventually allowing one operator to work more than 1,000 spindles.',
  },
  {
    term: 'steam engine',
    definition:
      'A machine that uses steam pressure to drive a piston or turbine and turn heat into motion.',
  },
  {
    term: 'separate condenser',
    definition:
      'James Watt’s improvement of 1765, which condensed steam outside the cylinder so the cylinder did not have to be heated and cooled each stroke.',
  },
  {
    term: 'interchangeable parts',
    definition:
      'Identical machine-made components that can replace one another in any product of the same design.',
  },
  {
    term: 'mass production',
    definition:
      'Large-scale manufacturing of standardised goods, often from interchangeable parts and divided tasks.',
  },
  {
    term: 'urbanisation',
    definition:
      'The movement of people from rural areas into towns and cities, often driven by industrial employment.',
  },
  {
    term: 'economic transformation',
    definition:
      'A broad change in how an economy produces and distributes goods, not just the invention of one machine.',
  },
  {
    term: 'bacteria',
    definition:
      'Single-celled microorganisms. Some are useful, and some cause disease. Antibiotics target them but not viruses.',
  },
  {
    term: 'virus',
    definition:
      'A tiny infectious agent that can reproduce only inside living cells. Antibiotics do not work against viruses.',
  },
  {
    term: 'penicillin',
    definition:
      'The first widely used antibiotic, noticed by Alexander Fleming in 1928 and introduced for medical use in 1941.',
  },
  {
    term: 'sulfonamide',
    definition:
      'A class of antibiotics that blocks the production of folic acid, which bacteria need to make nucleic acids.',
  },
  {
    term: 'quinolone',
    definition:
      'A class of antibiotics that interrupts bacterial DNA replication.',
  },
  {
    term: 'broad-spectrum antibiotic',
    definition:
      'An antibiotic that acts against many different kinds of bacteria, such as tetracyclines.',
  },
  {
    term: 'antimicrobial resistance',
    definition:
      'The broader problem of bacteria, viruses, fungi and parasites no longer responding to the medicines used against them.',
  },
  {
    term: 'gene exchange',
    definition:
      'The transfer of genetic material between organisms. Bacteria can pass resistance genes to one another.',
  },
  {
    term: 'one health',
    definition:
      'An approach that recognises the links between human health, animal health and the environment in controlling disease and resistance.',
  },
  {
    term: 'ice sheet',
    definition:
      'A continent-sized mass of glacial ice that spreads outward in all directions, such as those over Greenland and Antarctica.',
  },
  {
    term: 'ice cap',
    definition:
      'A smaller ice mass that also spreads outward in all directions, usually covering a mountain or island plateau.',
  },
  {
    term: 'ice shelf',
    definition:
      'A floating platform of glacial ice that extends from land out over the ocean.',
  },
  {
    term: 'piedmont glacier',
    definition:
      'A glacier that spreads out on level ground at the foot of a mountain range.',
  },
  {
    term: 'ice field',
    definition:
      'A complex of mountain glaciers that buries much of a mountain range.',
  },
  {
    term: 'accumulation',
    definition:
      'The gain of snow or other solid precipitation to a glacier. It is the income side of the glacier’s mass balance.',
  },
  {
    term: 'ablation',
    definition:
      'The loss of glacier ice through melting, runoff or the breaking off of icebergs.',
  },
  {
    term: 'mass balance',
    definition:
      'The difference between a glacier’s accumulation and ablation. Positive balance means growth; negative means shrinkage.',
  },
  {
    term: 'albedo',
    definition:
      'The fraction of solar radiation a surface reflects. Snow and ice have very high albedo, so they bounce much sunlight back to space.',
  },
  {
    term: 'orographic precipitation',
    definition:
      'Rain or snow caused when moist air is forced upward over higher ground and cools.',
  },
  {
    term: 'ice stream',
    definition:
      'A fast-moving portion of an ice sheet that can carry ice rapidly outward.',
  },
  {
    term: 'ice age',
    definition:
      'A long period when ice sheets and glaciers expand far beyond their present limits.',
  },
  {
    term: 'freshwater',
    definition:
      'Water with low salt content, suitable for drinking and for most land life. Most of Earth’s freshwater is stored as ice.',
  },
  {
    term: 'sonnet',
    definition:
      'A fourteen-line poem with a fixed rhyme scheme. Shakespeare wrote 154 sonnets.',
  },
  {
    term: 'repertory theatre',
    definition:
      'A theatre company that performs a rotating set of plays with an established company of actors.',
  },
  {
    term: 'quarto',
    definition:
      'A small printed book made from sheets folded four times. Early editions of Shakespeare’s plays appeared as quartos.',
  },
  {
    term: 'first folio',
    definition:
      'The 1623 collected edition of Shakespeare’s plays, published by his friends and colleagues seven years after his death.',
  },
  {
    term: 'tragedy',
    definition:
      'A serious drama in which the protagonist faces suffering or downfall, often through conflict with fate or their own character.',
  },
  {
    term: 'allusion',
    definition:
      'An indirect reference to another text, person or event. Shakespeare’s allusions do not prove his personal biography.',
  },
  {
    term: 'authorship question',
    definition:
      'The debate over whether the actor from Stratford wrote the plays attributed to him. Britannica and the Folger Shakespeare Library treat him as the author.',
  },
  {
    term: 'grammar school',
    definition:
      'A school teaching Latin grammar and classical texts. Shakespeare probably attended the one in Stratford.',
  },
  {
    term: 'ghazal',
    definition:
      'A short lyric poem made of separate couplets, with a rhyme and usually a repeated word or phrase at the end of each couplet.',
  },
  {
    term: 'lyric',
    definition:
      'A poem that expresses feeling or thought in a musical, compact way rather than telling a long story.',
  },
  {
    term: 'nasib',
    definition:
      'The amorous opening section of an older Arabic ode, from which the ghazal developed.',
  },
  {
    term: 'qasida',
    definition:
      'A longer Arabic ode with a set form. Its opening love passage, the nasib, became a model for the ghazal.',
  },
  {
    term: 'couplet',
    definition:
      'Two lines of verse treated as a unit. In a ghazal each couplet can stand on its own.',
  },
  {
    term: 'radif',
    definition:
      'The same word or phrase repeated at the end of every couplet, after the rhyme.',
  },
  {
    term: 'qafia',
    definition:
      'The rhyming word or sound that comes before the radif. It appears twice in the first couplet.',
  },
  {
    term: 'meter',
    definition:
      'The measured pattern of stress or syllable length in a line of poetry. Classical Persian ghazals keep one meter throughout.',
  },
  {
    term: 'mysticism',
    definition:
      'A search for direct experience of the divine or ultimate reality, often described through poetry, symbol and paradox.',
  },
  {
    term: 'normative ethics',
    definition:
      'The branch of ethics that asks which actions or character traits are morally right, good or required, rather than merely describing what people believe.',
  },
  {
    term: 'consequentialism',
    definition:
      'The family of theories that judge an action by its consequences. Utilitarianism is the classic example.',
  },
  {
    term: 'utilitarianism',
    definition:
      'A consequentialist theory that judges actions by how much overall good they produce, classically pleasure or happiness and the absence of pain.',
  },
  {
    term: 'deontology',
    definition:
      'The family of theories that judge actions by duties, rules or rights rather than only by their outcomes. Kant is its central figure.',
  },
  {
    term: 'categorical imperative',
    definition:
      'Kant\'s test of moral duty: act only on a principle that could be willed as a universal law, and do not treat people merely as means to an end.',
  },
  {
    term: 'virtue ethics',
    definition:
      'The family of theories that focuses on character traits such as honesty, courage and generosity, and on what a flourishing human life requires.',
  },
  {
    term: 'eudaimonia',
    definition:
      'An ancient Greek term usually translated as happiness or flourishing. Aristotle treats it as the goal of a good human life.',
  },
  {
    term: 'doctrine of double effect',
    definition:
      'A traditional moral doctrine that distinguishes intended harm from foreseen side effects, and is used to defend some actions that produce both good and bad results.',
  },
  {
    term: 'trolley problem',
    definition:
      'A thought experiment in which a runaway trolley threatens several people and the agent can redirect it toward one person. It is used to test intuitions about consequences, intentions and doing versus allowing.',
  },
  {
    term: 'political philosophy',
    definition:
      'The study of how people should live together: what justice requires, when political authority is legitimate, and what duties citizens have to obey or resist.',
  },
  {
    term: 'legitimacy',
    definition:
      'The moral right of a government or institution to make and enforce rules. A government can be effective without being legitimate.',
  },
  {
    term: 'social contract',
    definition:
      'A theory that political authority arises from an agreement, real or hypothetical, among people to live under common rules for mutual benefit.',
  },
  {
    term: 'general will',
    definition:
      'Rousseau\'s term for the collective will of citizens aimed at the common good, as distinct from the sum of private selfish desires.',
  },
  {
    term: 'negative liberty',
    definition:
      'Freedom as the absence of obstacles or interference from others. It answers the question of what area one is left free to act in without interference.',
  },
  {
    term: 'positive liberty',
    definition:
      'Freedom as self-mastery or the ability to realize one\'s fundamental purposes. It asks who or what is the source of control in one\'s life.',
  },
  {
    term: 'civil disobedience',
    definition:
      'A deliberate, principled and normally public breach of law used to appeal to the conscience of a community or to press for reform.',
  },
  {
    term: 'democracy',
    definition:
      'A method of collective decision making in which participants have a kind of equality at an essential stage of the process.',
  },
  {
    term: 'demos',
    definition:
      'The people who count as full members of a democracy. Deciding who belongs to the demos is one of the hardest political questions.',
  },
  {
    term: 'direct democracy',
    definition:
      'A system in which citizens themselves decide on laws or policies, often by assembly or referendum.',
  },
  {
    term: 'representative democracy',
    definition:
      'A system in which citizens choose representatives who make decisions for the larger group.',
  },
  {
    term: 'deliberative democracy',
    definition:
      'A model in which decisions are legitimate when citizens or their representatives justify them through free and reasoned debate among equals.',
  },
  {
    term: 'majority rule',
    definition:
      'The decision rule that gives the larger share of votes the victory. It is a way to settle disagreement, not a complete definition of democracy.',
  },
  {
    term: 'instrumental justification',
    definition:
      'A reason to support democracy that points to the good results it produces, such as better laws or better citizens.',
  },
  {
    term: 'intrinsic justification',
    definition:
      'A reason to support democracy that points to a value built into the process itself, such as liberty, equality or public justification.',
  },
  {
    term: 'epistemic justification',
    definition:
      'An argument that democracy produces better or more reliable decisions than alternatives, not just fairer ones.',
  },
  {
    term: 'boundary problem',
    definition:
      'The question of who should be included in the group that makes democratic decisions.',
  },
  {
    term: 'public justification',
    definition:
      'The idea that laws should be defended with reasons that other citizens could reasonably accept.',
  },
  {
    term: 'political equality',
    definition:
      'The condition in which each member has an equal voice and vote in collective decisions.',
  },
  {
    term: 'political authority',
    definition:
      'The right to make decisions that bind others, and the corresponding reason to obey them.',
  },
  {
    term: 'diplomacy',
    definition:
      'The practice of influencing foreign governments and peoples through dialogue, negotiation and other measures short of war or violence.',
  },
  {
    term: 'foreign policy',
    definition:
      'A government’s goals and strategies for dealing with other countries. Diplomacy is one instrument for carrying it out.',
  },
  {
    term: 'diplomat',
    definition:
      'A specialist who represents a country abroad, carries messages, gathers information and negotiates with foreign governments.',
  },
  {
    term: 'envoy',
    definition:
      'An accredited representative sent by one state or organisation to another.',
  },
  {
    term: 'embassy',
    definition:
      'The official mission of one country in another. It represents its government, protects its citizens and negotiates with the host state.',
  },
  {
    term: 'ambassador',
    definition:
      'The head of a diplomatic mission, responsible for managing the embassy and representing the sending state.',
  },
  {
    term: 'bilateral',
    definition:
      'Involving two states or parties, as in bilateral talks between two countries.',
  },
  {
    term: 'multilateral',
    definition:
      'Involving three or more states or parties, as in United Nations negotiations or international conferences.',
  },
  {
    term: 'mediation',
    definition:
      'A method of peaceful dispute settlement in which a neutral third party helps the sides reduce their differences.',
  },
  {
    term: 'diplomatic immunity',
    definition:
      'Special legal protection given to foreign diplomats and their families so they can do their work without coercion or harassment.',
  },
  {
    term: 'vienna convention',
    definition:
      'The 1961 Vienna Convention on Diplomatic Relations, which codified many rules on diplomatic privileges and immunities.',
  },
  {
    term: 'persona non grata',
    definition:
      'A diplomat declared unacceptable by the host country. The host can demand their recall or expel them.',
  },
  {
    term: 'extraterritoriality',
    definition:
      'A legal fiction treating a diplomat or embassy as if it were outside the host country’s territory.',
  },
  {
    term: 'public diplomacy',
    definition:
      'Efforts to influence foreign publics and build long-term relationships, not only foreign governments.',
  },
  {
    term: 'existentialism',
    definition:
      'A loose family of philosophies that stress concrete human existence, freedom, choice and the problem of meaning.',
  },
  {
    term: 'existence',
    definition:
      'The fact of being here as a particular person in a particular situation, not just the abstract property of being real.',
  },
  {
    term: 'essence',
    definition:
      'A fixed nature or set of properties that makes a thing what it is. Existentialists deny that humans have one given in advance.',
  },
  {
    term: 'facticity',
    definition:
      'The un chosen facts of a life: where and when you were born, your body, your language, your past and your material limits.',
  },
  {
    term: 'transcendence',
    definition:
      'In existentialism, the capacity to go beyond one’s given situation through choice, interpretation and action.',
  },
  {
    term: 'bad faith',
    definition:
      'Sartre and Beauvoir’s term for self-deception in which a person denies either their freedom or their limits.',
  },
  {
    term: 'authenticity',
    definition:
      'A lucid acceptance of one’s freedom and limits, and a willingness to take responsibility for what one does.',
  },
  {
    term: 'absurd',
    definition:
      'The clash between the human demand for meaning and a world that gives none. Camus made this clash central to his work.',
  },
  {
    term: 'dasein',
    definition:
      'Heidegger’s word for human being as "being-there": existing in a world, with others, toward death.',
  },
  {
    term: 'phenomenology',
    definition:
      'The study of experience as it appears to a person, rather than from a detached scientific viewpoint.',
  },
  {
    term: 'climate change',
    definition:
      'A long-term shift in the Earth’s climate, including average temperature, rainfall, ice cover and sea level.',
  },
  {
    term: 'greenhouse effect',
    definition:
      'The process by which gases in the atmosphere trap heat radiating from Earth and slow its loss to space.',
  },
  {
    term: 'greenhouse gas',
    definition:
      'A gas that absorbs infrared radiation from Earth’s surface and re-radiates some of it back down.',
  },
  {
    term: 'carbon dioxide',
    definition:
      'A gas released by burning coal, oil and gas, and by some natural processes. It is a major long-lived greenhouse gas.',
  },
  {
    term: 'nitrous oxide',
    definition:
      'A potent greenhouse gas released by fertiliser use, burning fossil fuels and burning vegetation.',
  },
  {
    term: 'chlorofluorocarbon',
    definition:
      'A synthetic industrial gas once used in refrigerants and spray cans. It is not found in nature and is a greenhouse gas.',
  },
  {
    term: 'water vapor',
    definition:
      'Water in gas form. It is the most abundant greenhouse gas, but it is treated as a feedback rather than a direct cause of warming.',
  },
  {
    term: 'feedback',
    definition:
      'A process that amplifies or reduces a change. Warming raises water vapour and can add further warming.',
  },
  {
    term: 'solar irradiance',
    definition:
      'The amount of energy Earth receives from the Sun. Measurements show no net increase since 1880.',
  },
  {
    term: 'ice core',
    definition:
      'A cylinder of ice drilled from an ice sheet or glacier. Trapped air bubbles record past atmospheric composition.',
  },
  {
    term: 'ocean acidification',
    definition:
      'The drop in ocean pH caused by seawater absorbing carbon dioxide from the atmosphere.',
  },
  {
    term: 'distribution',
    definition:
      'The pattern of a health condition by person, place and time: who is affected, where, and when.',
  },
  {
    term: 'determinant',
    definition:
      'Anything that changes the likelihood of a health outcome. It can raise or lower risk.',
  },
  {
    term: 'incidence proportion',
    definition:
      'The number of new cases during a period divided by the number of people at risk at the start. It estimates risk.',
  },
  {
    term: 'incidence rate',
    definition:
      'The number of new cases divided by the total time at risk, often measured in person-years.',
  },
  {
    term: 'person-time',
    definition:
      'The combined time that people in a study are observed and at risk. One person followed for five years contributes five person-years.',
  },
  {
    term: 'attack rate',
    definition:
      'The share of a group that becomes ill during a limited outbreak, usually calculated as cases divided by the group at risk.',
  },
  {
    term: 'relative risk',
    definition:
      'The risk of illness in one group divided by the risk in another. A value above one means higher risk in the first group.',
  },
  {
    term: 'descriptive epidemiology',
    definition:
      'The first step of an investigation: describing who is sick, where and when, without yet testing a cause.',
  },
  {
    term: 'controlled trial',
    definition:
      'A study that compares a treatment with a comparison group, ideally chosen so the groups differ only in the treatment.',
  },
  {
    term: 'ecological fallacy',
    definition:
      'An error in reasoning that treats a pattern found in a group as if it must apply to each individual in that group.',
  },
  {
    term: 'cell cycle',
    definition:
      'The ordered sequence of growth, DNA copying and division that produces two daughter cells from one parent cell.',
  },
  {
    term: 'interphase',
    definition:
      'The part of the cell cycle between divisions, including G1, S and G2, when the cell grows and copies its DNA.',
  },
  {
    term: 'mitosis',
    definition:
      'The process that divides the nucleus of a eukaryotic cell into two genetically identical daughter nuclei.',
  },
  {
    term: 'cytokinesis',
    definition:
      'The physical separation of the cytoplasm into two daughter cells after nuclear division.',
  },
  {
    term: 'chromatid',
    definition:
      'One of two identical copies of a replicated chromosome, joined at the centromere until anaphase.',
  },
  {
    term: 'centromere',
    definition:
      'The constricted region where sister chromatids are joined and where spindle fibres attach.',
  },
  {
    term: 'kinetochore',
    definition:
      'A protein structure at the centromere that binds spindle microtubules and pulls chromosomes during mitosis.',
  },
  {
    term: 'spindle',
    definition:
      'The microtubule apparatus that aligns and separates chromosomes during mitosis.',
  },
  {
    term: 'checkpoint',
    definition:
      'A control point that stops the cell cycle until conditions such as DNA integrity or chromosome attachment are met.',
  },
  {
    term: 'apoptosis',
    definition:
      'Programmed cell death. Cells use it to remove damaged or unnecessary cells.',
  },
  {
    term: 'haploid',
    definition:
      'Having one set of chromosomes, as in human sperm and eggs (23 chromosomes).',
  },
  {
    term: 'diploid',
    definition:
      'Having two matched sets of chromosomes, as in human body cells (46 chromosomes).',
  },
  {
    term: 'binary fission',
    definition:
      'A form of cell division in prokaryotes in which a circular chromosome is copied and the cell splits in two.',
  },
  {
    term: 'chromatin',
    definition:
      'The complex of DNA and histone proteins that packages chromosomes inside the nucleus.',
  },
  {
    term: 'nucleosome',
    definition:
      'A bead-like unit of chromatin in which DNA wraps around a core of eight histone proteins.',
  },
  {
    term: 'phosphate',
    definition:
      'A chemical group in DNA that links nucleotides together and forms part of the sugar-phosphate backbone.',
  },
  {
    term: 'adenine',
    definition:
      'One of the four DNA bases. It pairs with thymine.',
  },
  {
    term: 'thymine',
    definition:
      'One of the four DNA bases. It pairs with adenine.',
  },
  {
    term: 'guanine',
    definition:
      'One of the four DNA bases. It pairs with cytosine.',
  },
  {
    term: 'cytosine',
    definition:
      'One of the four DNA bases. It pairs with guanine.',
  },
  {
    term: 'mrna',
    definition:
      'Messenger RNA, a temporary copy of a DNA sequence that carries instructions to the cell’s protein-making machinery.',
  },
  {
    term: 'photo 51',
    definition:
      'Rosalind Franklin’s 1952 X-ray diffraction image that revealed the helical shape of DNA.',
  },
  {
    term: 'chemical kinetics',
    definition:
      'The study of how fast chemical reactions happen and by what molecular steps they proceed.',
  },
  {
    term: 'reaction rate',
    definition:
      'The change in concentration of a reactant or product per unit time, often in moles per litre per second.',
  },
  {
    term: 'concentration',
    definition:
      'The amount of a substance in a given volume, usually moles per litre in chemistry.',
  },
  {
    term: 'rate law',
    definition:
      'An equation that links reaction rate to reactant concentrations and a rate constant, with exponents found by experiment.',
  },
  {
    term: 'rate constant',
    definition:
      'The constant k in a rate law. It depends on the reaction and temperature, not on reactant concentrations.',
  },
  {
    term: 'reaction order',
    definition:
      'The exponent of a reactant’s concentration in the rate law. The overall order is the sum of those exponents.',
  },
  {
    term: 'collision theory',
    definition:
      'The idea that reactions occur when particles collide with enough energy and the right orientation.',
  },
  {
    term: 'arrhenius equation',
    definition:
      'The equation k = A e raised to the power −Ea/RT, linking rate constant to activation energy and temperature.',
  },
  {
    term: 'frequency factor',
    definition:
      'The constant A in the Arrhenius equation, related to how often molecules collide in a useful orientation.',
  },
  {
    term: 'electric potential',
    definition:
      'The electric potential energy per unit charge at a point, measured in joules per coulomb, or volts.',
  },
  {
    term: 'potential difference',
    definition:
      'The difference in electric potential between two points. It is what a voltmeter measures and what people usually mean by voltage.',
  },
  {
    term: 'volt',
    definition:
      'The unit of potential difference. One volt is one joule per coulomb, so a charge of one coulomb moving through one volt gains or loses one joule.',
  },
  {
    term: 'coulomb',
    definition:
      'The unit of electric charge. One coulomb is a large amount of charge; a current of one ampere moves one coulomb per second.',
  },
  {
    term: 'joule',
    definition:
      'The unit of energy. One joule is the energy needed to lift a small apple about one metre, or one watt of power for one second.',
  },
  {
    term: 'electronvolt',
    definition:
      'The energy gained by one electron when it is accelerated through one volt. It equals about 1.60 x 10^-19 joules.',
  },
  {
    term: 'capacitor',
    definition:
      'A device that stores charge and electric potential energy on two conducting plates separated by an insulator.',
  },
  {
    term: 'capacitance',
    definition:
      'The charge a capacitor stores per volt, written C = Q/V and measured in farads.',
  },
  {
    term: 'farad',
    definition:
      'The unit of capacitance. One farad is one coulomb per volt, and is so large that most capacitors are measured in microfarads or nanofarads.',
  },
  {
    term: 'electromotive force',
    definition:
      'The energy supplied per unit charge around a circuit by a source such as a battery or generator, often called emf. Around a changing magnetic field it is more useful than a single voltage.',
  },
  {
    term: 'magnetism',
    definition:
      'The set of effects produced by magnetic fields, which arise from moving electric charges and from the intrinsic spin of particles such as electrons.',
  },
  {
    term: 'magnetic field',
    definition:
      'A region around a magnet, current or changing electric field where magnetic forces act on moving charges and magnetic materials. Its strength is measured in tesla.',
  },
  {
    term: 'right-hand rule',
    definition:
      'A way to find directions in electromagnetism. Point the right thumb along the current and the fingers curl the way the magnetic field circles a wire.',
  },
  {
    term: 'ferromagnetic',
    definition:
      'Describing materials such as iron, nickel and cobalt whose atomic magnets can align and reinforce one another, producing strong attraction to magnets.',
  },
  {
    term: 'domain',
    definition:
      'A small region in a ferromagnetic material where atomic magnetic moments point the same way. An unmagnetized piece has domains that cancel overall.',
  },
  {
    term: 'electromagnet',
    definition:
      'A coil of wire that becomes magnetic when current flows through it. Its field can be switched on and off and strengthened by wrapping the coil around iron.',
  },
  {
    term: 'magnetic resonance imaging',
    definition:
      'A medical imaging method that uses strong magnetic fields and radio waves to interact with hydrogen nuclei in the body and build detailed images without x-rays.',
  },
  {
    term: 'geodynamo',
    definition:
      'The process by which motion in an electrically conducting liquid, such as the Earth outer core, generates and sustains a magnetic field.',
  },
  {
    term: 'fermi paradox',
    definition:
      'The contradiction between the apparent likelihood of intelligent life elsewhere in the universe and the absence of any detected evidence for it.',
  },
  {
    term: 'great filter',
    definition:
      'Robin Hanson’s name for one or more highly improbable steps that prevent most habitable worlds from producing detectable, space-faring civilisations.',
  },
  {
    term: 'abiogenesis',
    definition:
      'The natural origin of life from non-living chemistry. Nobody has observed it happening in a laboratory or in nature.',
  },
  {
    term: 'existential risk',
    definition:
      'A risk that could annihilate Earth-originating intelligent life or permanently and drastically curtail its future potential.',
  },
  {
    term: 'von neumann probe',
    definition:
      'A hypothetical self-replicating spacecraft that could travel to other star systems, mine material and build copies of itself.',
  },
  {
    term: 'observation selection effect',
    definition:
      'The bias that arises because observers can only observe situations in which observers exist. Earth is not a random sample of planets.',
  },
  {
    term: 'zoo hypothesis',
    definition:
      'The idea that extraterrestrial civilisations exist but deliberately avoid contacting or revealing themselves to us.',
  },
  {
    term: 'decision problem',
    definition:
      'A question that expects a yes-or-no answer for every possible input, such as “does this program halt?”.',
  },
  {
    term: 'undecidability',
    definition:
      'The property of a decision problem for which no general algorithm can always give a correct yes-or-no answer.',
  },
  {
    term: 'diagonalization',
    definition:
      'A proof technique that builds an object differing from every item on a list, showing that some case escapes the list or that a supposed universal procedure contradicts itself.',
  },
  {
    term: 'self-reference',
    definition:
      'When a statement, program or proof refers to itself. The halting proof uses a program that takes its own code as input.',
  },
  {
    term: 'busy beaver',
    definition:
      'For an n-state Turing machine, the maximum number of symbols it can leave on a blank tape before halting. The busy beaver function grows faster than any computable function.',
  },
  {
    term: 'reduction',
    definition:
      'Translating one problem into another so that a solution to the second would solve the first. Reductions spread undecidability from one problem to many others.',
  },
  {
    term: 'church-turing thesis',
    definition:
      'The proposal that any reasonably effective computation can be carried out by a Turing machine. It lets results about Turing machines apply to ordinary programming languages.',
  },
  {
    term: 'fairy circle',
    definition:
      'A circular bare patch of sandy soil with a ring of taller grass around it, found in the Namib Desert and a few other arid regions.',
  },
  {
    term: 'namib desert',
    definition:
      'A narrow, hyperarid coastal desert along the western edge of southern Africa, spanning Angola, Namibia and north-western South Africa.',
  },
  {
    term: 'sand termite',
    definition:
      'Psammotermes allocerus, a termite that builds tunnels and colonies in the sandy soils of the Namib and has been proposed as the creator of fairy circles.',
  },
  {
    term: 'hyperarid',
    definition:
      'Extremely dry. Parts of the Namib receive well under 10 millimetres of rain in an average year.',
  },
  {
    term: 'biomass-water feedback',
    definition:
      'A loop in which plants change the water available to nearby plants, which changes plant growth, which changes the water again.',
  },
  {
    term: 'self-organization',
    definition:
      'A pattern that emerges from local interactions among many parts, without a central planner or an external blueprint.',
  },
  {
    term: 'tussock',
    definition:
      'A dense clump of grass growing from a single base. The tall tussocks around a fairy circle often form its visible ring.',
  },
  {
    term: 'aeolian sand',
    definition:
      'Sand deposited or shaped by wind. The deep, coarse aeolian sands of the Namib drain water quickly.',
  },
  {
    term: 'infiltration',
    definition:
      'The movement of water from the surface down into soil. Faster infiltration can make water less available near the surface.',
  },
  {
    term: 'herbivory',
    definition:
      'The eating of plants by animals. The sand-termite hypothesis relies on termites damaging the roots of young grasses.',
  },
  {
    term: 'allelopathy',
    definition:
      'The release of chemicals by one plant that inhibit the growth of another. The Euphorbia hypothesis proposed this as a cause of fairy circles.',
  },
  {
    term: 'resource abundance',
    definition:
      'The total amount of natural resources a country has per person. Abundance is different from dependence on resources.',
  },
  {
    term: 'resource dependence',
    definition:
      'The share of a country’s economy, exports or government revenue that comes from natural resources. High dependence is more strongly linked to the curse than abundance alone.',
  },
  {
    term: 'rentier state',
    definition:
      'A state that gets much of its income from selling resources rather than taxing citizens, which can weaken the link between government and public accountability.',
  },
  {
    term: 'rent seeking',
    definition:
      'Spending effort on capturing a share of resource revenues through political connections or favours instead of producing new goods and services.',
  },
  {
    term: 'institution',
    definition:
      'The formal and informal rules of a society: laws, courts, property rights, anti-corruption bodies and conventions that shape how people cooperate.',
  },
  {
    term: 'commodity price volatility',
    definition:
      'Large, unpredictable swings in the prices of raw materials such as oil, copper or diamonds, which make government revenue and investment planning unstable.',
  },
  {
    term: 'sovereign wealth fund',
    definition:
      'A state-owned investment fund that saves resource revenues for future generations or for times when prices fall.',
  },
  {
    term: 'fiscal rule',
    definition:
      'A self-imposed limit on government taxes, spending or borrowing, such as a rule that mineral revenues may only finance investment, not routine spending.',
  },
  {
    term: 'diversification',
    definition:
      'Broadening an economy so it produces many kinds of goods and services rather than depending on one export.',
  },
  {
    term: 'patronage',
    definition:
      'The use of government jobs, contracts or money to reward supporters and build political loyalty.',
  },
  {
    term: 'syphilis',
    definition:
      'A sexually transmitted infection caused by a bacterium. Without effective treatment it can progress over years and damage many organs.',
  },
  {
    term: 'bad blood',
    definition:
      'A local phrase used in the rural American South for a range of ailments, including syphilis, anemia and fatigue. It is not a medical diagnosis.',
  },
  {
    term: 'bioethics',
    definition:
      'The study of moral questions raised by medicine and research, including consent, fairness, risk and the treatment of human subjects.',
  },
  {
    term: 'institutional review board',
    definition:
      'An independent committee that reviews research involving human subjects before it begins, to check that participants are protected.',
  },
  {
    term: 'therapeutic misconception',
    definition:
      'When a research participant assumes that a study is designed to give them personal medical care, rather than to produce knowledge.',
  },
  {
    term: 'sharecropper',
    definition:
      'A farmer who works land owned by someone else and pays rent with a share of the crop. Many Tuskegee participants were poor sharecroppers.',
  },
  {
    term: 'public health service',
    definition:
      'The United States Public Health Service, the federal agency that ran the Tuskegee study with Tuskegee Institute.',
  },
];

/** Throws at import on a duplicate, the way the other glossaries do. */
export const LESSON_GLOSSARY: Record<string, LessonGlossaryEntry> = TERMS.reduce(
  (all, entry) => {
    // lookupTerm lower-cases its key, so store the lower-case key too; 44 terms
    // in this file are proper nouns or sentence-initial capitals.
    const key = entry.term.trim().toLowerCase();
    if (all[entry.term] || all[key]) throw new Error(`lesson glossary: "${entry.term}" is defined twice`);
    return { ...all, [entry.term]: entry, [key]: entry };
  },
  {} as Record<string, LessonGlossaryEntry>
);

export const LESSON_GLOSSARY_TERMS = Object.keys(LESSON_GLOSSARY);

export const lookupTerm = (term: string): LessonGlossaryEntry | undefined =>
  LESSON_GLOSSARY[String(term || '').trim().toLowerCase()];
