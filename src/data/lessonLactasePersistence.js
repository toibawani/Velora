export const DEEP_BIOLOGY_AE = {
  id: 'extra-weird-biology-ae',
  title: 'Weird Biology: Lactase Persistence and the Evolution of Milk Drinking',
  intro:
    'Most mammals stop making the enzyme lactase after they are weaned. Most people also lose it, so adult milk drinking is the unusual state. In a few populations, changes near the lactase gene keep the enzyme switched on for life. These changes arose more than once, and the story joins genetics, archaeology and dairying.',
  topics: [
    {
      id: 'lactase-persistence-and-diet',
      title: 'Lactase Persistence: How Milk Drinking Changed Human Genes',
      kicker: 'Weird Biology',
      minutes: 24,
      reviewed: false,
      story:
        'In 2002, a Finnish team led by Leena Peltonen and Nabil Enattah was studying families in which adults could digest milk. They found a single change in DNA, a T where most people have a C, about 14,000 bases upstream of the gene for the enzyme lactase. The change sits inside an intron of a neighbouring gene called MCM6. It does not change the lactase protein. It changes how much lactase the gut makes after childhood.\n\nPeople who carry one copy of the change can usually drink milk as adults. People with none often cannot digest a large glass without gas, cramps or diarrhoea. The discovery was a clear case of a recent dietary change written in a common variant of the human genome. It also opened a question that is still argued: why did the change spread so fast, and what did early herders do to make it worth having?',
      sections: [
        {
          heading: 'Milk is built for babies',
          body:
            'Milk contains [[lactose]], a sugar made of glucose and galactose joined together. The cells lining the small intestine make [[lactase]], an enzyme that cuts lactose into those two simpler sugars so they can be absorbed. Lactase sits in the brush border, the dense set of folds and microvilli that gives the gut its large absorbing surface. The full enzyme is a large protein anchored in the cell membrane, and it also acts on some other sugars. Its activity is highest in the middle part of the small intestine.\n\nBaby mammals make plenty of lactase, because milk is their food. After weaning, most mammals stop making it. In people with lactase non-persistence, gut activity falls to roughly 5 to 10 percent of the level at birth by adulthood. That is enough to break a little lactose, but not a large load. The timing of the fall differs between people, and it correlates with the DNA variants described below.\n\nThe ancestral human state is called [[lactase non-persistence]], or adult lactase deficiency. It is not a disease. Most adults in the world have it, and it was probably normal in every human population before dairying. Trouble starts when a large amount of undigested lactose reaches the large intestine. The water in the gut follows the sugar by osmosis, and bacteria ferment the lactose into gas and short-chain fatty acids. The result can be bloating, cramps, wind and loose stools. This set of symptoms is [[lactose intolerance]], and it depends on the dose and on the person.',
        },
        {
          heading: 'One letter far upstream',
          body:
            'The European variant is called -13910*T, or rs4988235. It lies in intron 13 of [[mcm6]], a gene next to the lactase gene LCT, about 13,910 bases from the start of LCT. The site is inside an [[enhancer]], a short piece of DNA that boosts the expression of a gene from a distance. The T version keeps the enhancer active in the gut after childhood; the common C version lets activity fall.\n\nA second variant, -22018*A, sits nearby and is usually inherited together with -13910*T in European populations. The trait is dominant: one copy of -13910*T is enough for [[lactase persistence]]. In people with two copies, the activity is higher still. The enzyme itself is unchanged; what changes is the switch that controls it. That is why the variant can have a large effect without changing a single amino acid in the lactase protein.\n\nMost variants found so far sit in the same intronic region of MCM6 and act as enhancers that work in intestinal cells. In other words, evolution adjusted the volume knob of the lactase gene, not the shape of the enzyme. The details differ between regions: the European variant is common in people of northern European descent, while other variants are more important in Africa and the Middle East. Testing one variant alone will miss persistent adults in other parts of the world.',
        },
        {
          heading: 'Worked example: a glass of milk',
          body:
            'Cow milk holds about 4.8 grams of lactose per 100 millilitres. A glass of 250 millilitres therefore has 250 times 0.048, or 12 grams of lactose. The molar mass of lactose is 342 grams per mole, so 12 grams is 12 divided by 342, or about 0.035 moles. That is 35 millimoles in 250 millilitres, a concentration of 0.14 moles per litre.\n\nIf lactase does not split that lactose, 35 millimoles of intact sugar molecules stay in the gut and pull water in by osmosis. In the colon, bacteria ferment the sugar and make gas. Yet many adults with lactase non-persistence tolerate about one glass of milk, especially with a meal, and have symptoms mostly after larger doses. A cup of yogurt or a piece of hard cheese often causes no trouble, because fermentation and cheese making remove much of the lactose. The arithmetic shows why the dose and the food matter, not just the gene. A hard cheese has lost most of its lactose with the whey, so it gives the gut almost no sugar to handle. Fresh milk is a larger load. The same person may have symptoms after a large milkshake and none after a small cup of yogurt.',
        },
        {
          heading: 'The same solution, found several times',
          body:
            'Lactase persistence is common in northern Europe, in some Middle Eastern groups and among several African herding peoples. Tishkoff and colleagues looked at African and Middle Eastern populations in 2007 and found three more variants in the same region of MCM6: -14010*C, -13915*T and -13907*C. Each one was linked to lactase persistence in a different group, such as pastoralists in East Africa and Sudan.\n\nThese variants sit on different patterns of nearby DNA, so they arose separately. The same outcome, adult lactase production, evolved several times from different single-letter changes in the same control region. This is [[convergent evolution]] at the level of gene regulation. The creatures that keep the enzyme are [[pastoralist]] communities who drink the milk of cattle, goats, sheep or camels. The map of persistence follows the map of herding much better than it follows the map of skin colour or language.',
        },
        {
          heading: 'Worked example: how fast does a helpful allele spread?',
          body:
            'Suppose an [[allele]] A gives carriers a relative fitness of 1 + s, and the alternative allele a gives 1. If A is dominant and rare, most carriers are Aa, so the average fitness is about 1 + 2ps, where p is the frequency of A. Then the frequency in the next generation is p(1+s) divided by (1 + 2ps), which is close to p(1+s) when p is small. So a rare helpful allele grows by a factor of about 1 + s each generation.\n\nTake a starting frequency of 1 percent and a frequency of 50 percent as the goal. The number of generations is ln(50) divided by ln(1+s). For s = 0.05, that is 3.91 divided by 0.0488, or about 80 generations. At 25 years per generation, that is about 2,000 years. For s = 0.02, it is about 198 generations, or roughly 5,000 years. For s = 0.01, it is about 393 generations, or nearly 10,000 years. So a [[selection coefficient]] of a few percent is enough to take the allele from rare to common within recorded history. The real past also had migration, drift and changing diets, so these numbers are a guide, not a full model.\n\nThere is a second clue to recent selection in the DNA itself. When a helpful variant rises quickly, it drags nearby neutral DNA along with it, forming a long block of linked alleles called a haplotype. Recombination breaks these blocks slowly over many generations, so a long, unbroken block is a sign of a recent sweep. Bersaglieri and colleagues used long haplotypes around -13910*T in 2004 to argue for strong recent selection on the lactase gene.',
        },
        {
          heading: 'What the digging shows',
          body:
            'Cattle, sheep and goats were domesticated in southwest Asia about 10,500 to 10,000 years ago. Milk fats survive in the walls of pottery, and [[ancient dna]] can be read from bones. Both lines of evidence show that [[dairying]] is old. For a long time people herd animals and drank milk before lactase persistence became common.\n\nMilk fat is identified in pottery by its chemical signature: the ratio of stable carbon isotopes in fat molecules, and the pattern of fatty acids, differ between dairy fat and the fat of meat. The method lets archaeologists tell a pot that once held milk from one that held animal fat.\n\nA 2022 study by Evershed and colleagues combined pottery evidence with ancient genomes from Europe. It found that dairying continued in times of crop failure and disease, and it argued that milk helped people survive food shortages. That would have given carriers of lactase persistence an edge when food was short. Gerbault and colleagues had described the process earlier as [[niche construction]]: people built a new environment with herds, and then their own genes were selected by that environment. The gene and the herd shaped each other.',
        },
        {
          heading: 'Why milk? The advantage is still argued',
          body:
            'The case for strong selection on lactase persistence is clear. Several independent variants rose quickly, which is hard to explain by chance alone. But the exact benefit is still debated. Milk supplies fat, protein, minerals and water. A herd turns grass that people cannot digest into a drink that children and adults can use. In lean seasons, a lactating cow or goat may mean the difference between hunger and food.\n\nOther ideas have been proposed. Milk is rich in calcium, which matters for bone growth where sunlight is weak. Milk may also have been a safer drink than water in crowded settlements, though raw milk carries its own germs, such as tuberculosis bacteria and Brucella. Drinking milk does not make a person immune to those infections. The advantage probably varied by place and by period. A trait that helped in one region might be neutral in another, which is why the allele is common in some places and rare in others.\n\nEven the milk itself may have been different from what we buy today. Early herders likely drank fermented milk or kept milk in containers where bacteria had already broken down some lactose. Fermented milk lasts longer, has less lactose and may spread germs less often. If raw milk was mostly eaten as a fermented food, the benefit of the enzyme was probably smaller than it looks in a modern supermarket.',
        },
        {
          heading: 'Lactose in the kitchen and the clinic',
          body:
            'Fermentation lowers lactose. Yogurt bacteria make their own lactase, and the fermenting milk partly digests the sugar. During cheese making, lactose leaves with the whey, so hard cheese has almost none. Butter has little. Lactose-free milk is made by adding lactase before packaging, which breaks the sugar in advance. [[Lactose malabsorption]] is the gut state; [[lactose intolerance]] is the symptoms it can cause.\n\nMilk allergy is different. It is an immune reaction to milk proteins such as casein, and it can be severe, while lactose intolerance is a digestive problem with a dose threshold. For people who avoid milk, calcium can come from dark greens, beans, tofu, sardines, fortified foods or supplements. Advice should fit the person and the population. A diet that assumes every adult can drink milk is as wrong as one that assumes none can.',
        },
        {
          heading: 'Open questions',
          body:
            'Several questions remain. Why was selection so strong in northern Europe and among some African herders, and how widespread was lactase persistence in the past? Ancient genomes show the allele rising over time, but the timing and the exact cause are still tested. The same region of MCM6 was used several times, which suggests that it is an easy regulatory switch, yet we do not know why other mammals rarely make it.\n\nWhat are the health effects of long-term milk drinking in adults? Studies of milk, cheese and fermented dairy give mixed results for heart disease, diabetes and some cancers, and diet is hard to measure. Does lactase persistence still raise fitness today, when many foods are available in shops? And how should guidance be given in places where lactase non-persistence is the norm? The biology of one enzyme reaches into farming, medicine and fairness. One more question waits: can gene editing turn the enhancer on in a person who does not have the variant, or is there a safer way to help people with the enzyme itself? Medicine already offers lactase tablets and lactose-free food. Editing a switch in the gut lining is far harder, and it raises the same questions as any other gene therapy.',
        },
      ],
      connections: [
        'Heredity: dominant alleles explain why one copy of a variant is enough for lactase persistence.',
        'The Evolution of the Eye: just as eyes evolved more than once, lactase persistence appeared several times through different changes.',
        'The Human Microbiome as an Ecosystem: colonic bacteria ferment undigested lactose, which is why the dose of sugar shapes the symptoms.',
      ],
      uncertainty:
        'Why lactase persistence was so strongly favoured, the size of the advantage in each region, when dairying began in each place, and the long-term health effects of milk are still debated. Ancient DNA and pottery residue studies keep changing the dates.',
      career: 'Population geneticists, archaeologists, nutritionists, paediatricians, evolutionary biologists and policy makers in food and health.',
      sources: [
        {
          label: 'Enattah et al., Identification of a variant associated with adult-type hypolactasia (2002)',
          url: 'https://doi.org/10.1038/ng826',
        },
        {
          label: 'Bersaglieri et al., Genetic signatures of strong recent positive selection at the lactase gene (2004)',
          url: 'https://doi.org/10.1086/421051',
        },
        {
          label: 'Tishkoff et al., Convergent adaptation of human lactase persistence in Africa and Europe (2007)',
          url: 'https://doi.org/10.1038/ng1946',
        },
        {
          label: 'Gerbault et al., Evolution of lactase persistence: an example of human niche construction (2011)',
          url: 'https://doi.org/10.1098/rstb.2010.0268',
        },
        {
          label: 'Itan, Jones, Ingram et al., A worldwide correlation of lactase persistence phenotype and genotypes (2010)',
          url: 'https://doi.org/10.1186/1471-2148-10-36',
        },
        {
          label: 'Segurel and Bon, On the evolution of lactase persistence in humans (2017)',
          url: 'https://doi.org/10.1146/annurev-genom-091416-035340',
        },
        {
          label: 'Evershed et al., Dairying, diseases and the evolution of lactase persistence in Europe (2022)',
          url: 'https://doi.org/10.1038/s41586-022-05010-7',
        },
      ],
    },
  ],
};
