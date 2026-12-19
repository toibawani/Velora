export const DEEP_BIOLOGY_AB = {
  id: 'extra-weird-biology-ab',
  title: 'Weird Biology: The Human Microbiome as an Ecosystem',
  intro:
    'Trillions of microbes live on and in the human body. They digest fibre, make vitamins, train the immune system and resist invaders. Seeing them as an ecosystem changes how we think about health.',
  topics: [
    {
      id: 'the-human-microbiome-as-an-ecosystem',
      title: 'The Human Microbiome as an Ecosystem',
      kicker: 'Weird Biology',
      minutes: 24,
      reviewed: false,
      story:
        'In 2007, the United States National Institutes of Health launched the Human Microbiome Project. Its aim was to describe the microbes that live on and in healthy people. The early results surprised many readers. Every body site had its own community, and the communities varied greatly from person to person. The gut held a dense mix of bacteria that helped digest food and resisted invaders. The same methods also changed how doctors saw some diseases. A patient treated with broad-spectrum antibiotics could lose the normal gut community and fall ill with Clostridium difficile, a bacterium that the healthy community had kept in check. The [[microbiome]] began to look less like a passenger and more like an ecosystem with a job.',
      sections: [
        {
          heading: 'An ecosystem on and in us',
          body:
            'The human body provides many habitats. The skin is cool, dry in some places and oily in others. The mouth has hard teeth and soft gums. The gut has a low-oxygen, warm, nutrient-rich environment. Each site has its own community of bacteria, archaea, fungi and viruses. The [[microbiota]] is the set of organisms themselves; the microbiome is the community plus its genes and the conditions around it. Turnbaugh and colleagues described the Human Microbiome Project in 2007 as a way to map this variation across healthy people.\\n\\nThe 2012 papers from the Human Microbiome Project Consortium reported results from hundreds of healthy adults and many body sites. Two patterns stood out. First, body site was the strongest factor shaping a community. Samples from the gut looked like other gut samples, and samples from the mouth looked like other mouth samples. Second, within a site, each person carried a distinct mix. The same broad groups were often present, but their proportions varied. The gut was dominated by two large groups, Bacteroidetes and Firmicutes, though the balance differed between people and changed with diet. The project also showed how much genetic material the microbiome carries. Its gene count is many times larger than the human gene count, and those genes do things human cells cannot do.',
        },
        {
          heading: 'How many cells, and what mass',
          body:
            'For decades, textbooks repeated a neat figure: human cells outnumber our own cells by ten to one. That figure came from rough estimates. In 2016, Ron Sender, Shai Fuchs and Ron Milo reworked the numbers using measured cell counts and updated values. For a reference man of 70 kilograms and 1.7 metres, they estimated about 30 trillion human cells and about 38 trillion bacterial cells. The ratio is about 1.3 to 1, not 10 to 1. The exact value varies with body size, and the uncertainty is large, but the order of magnitude is now clearer.\\n\\nMost of the bacteria live in the colon, where about 100 billion cells can occupy a single gram of content. The total mass is small compared with the human body, roughly 0.2 kilograms. That is about the weight of a small apple. The numbers matter because they correct a myth. We are not mostly bacteria by cell count, and certainly not by mass. Yet a small mass can have a large effect, because bacterial cells are metabolically active and carry many genes. The ecosystem model does not depend on a dramatic ratio. A few hundred grams of microbes can still process a large part of our fibre and produce molecules that reach our organs.',
        },
        {
          heading: 'Worked example: weighing the bacteria',
          body:
            'A typical bacterium can be treated as a sphere about 1 micrometre across. One micrometre is 10 to the power minus 6 metres, or 10 to the power minus 4 centimetres. The volume of a sphere is 4/3 times pi times the radius cubed. With radius 0.5 micrometres, the volume is about 0.52 cubic micrometres, or 5.2 times 10 to the power minus 13 cubic centimetres. If the density is close to water, about 1.1 grams per cubic centimetre, the mass is about 5.7 times 10 to the power minus 13 grams. Multiply by 38 trillion, or 3.8 times 10 to the power 13 cells, and the total is about 22 grams.\\n\\nThat is lower than the 0.2 kilogram estimate by a factor of about ten. Why? Because real gut bacteria are not all one micrometre spheres, and much of the mass includes larger cells, cell wall material and the water and mucus in the content. If the average cell diameter is 2 micrometres, the volume and mass rise by eight times, to about 175 grams. Add a mix of sizes, and a few hundred grams is a reasonable upper value. The calculation shows why a single average cell size is a crude tool. It also shows why the headline figure should be treated with care. The order of magnitude is tens to hundreds of grams, not kilograms.',
        },
        {
          heading: 'What the community does',
          body:
            'Gut bacteria ferment dietary fibre that human enzymes cannot break down. The main products are [[short-chain fatty acids|short-chain fatty acid]]: acetate, propionate and butyrate. Butyrate is an important fuel for the cells lining the colon. Acetate and propionate enter the blood and affect the liver, fat tissue and muscles. These molecules also signal through receptors on immune and gut cells, influencing inflammation and appetite. In germ-free mice, a diet rich in fibre does not produce the same metabolic effects as in mice with a normal microbiome.\\n\\nBacteria also make vitamins, including vitamin K and some B vitamins, and they help convert bile acids into secondary forms that signal back to the host. They can break down drugs and dietary compounds, sometimes changing how a medicine works. They also provide [[colonisation resistance]]. A resident community uses up nutrients, occupies attachment sites, produces acids and antimicrobial proteins, and stimulates the immune system. A new microbe that arrives in a healthy gut faces a crowded, hostile place. When the community is damaged, that barrier weakens. The Human Microbiome Project Consortium and later reviews by Lloyd-Price and colleagues described this functional side as a key part of the picture. The microbiome is not just a list of species. It is a set of chemical reactions and interactions.',
        },
        {
          heading: 'Reading a community without culturing it',
          body:
            'Most gut microbes cannot be grown in the laboratory with standard methods. Metagenomics avoids that problem by reading DNA directly from a sample. The first widely used marker is the [[16S rRNA gene|16s rrna gene]], which is present in all bacteria and has regions that change slowly between groups. Sequencing a short section of this gene can estimate who is present and how diverse the sample is. The approach is cheap and works on many samples. It has limits: it usually cannot tell species apart with confidence, and it gives little information about what the community is doing.\\n\\nShotgun [[metagenomics]] sequences all the DNA in a sample. It can identify viruses, fungi and bacteria, and it can show which genes are present, such as those for fibre digestion or vitamin synthesis. It can even suggest which pathways are active when RNA is sequenced too. The methods have biases. DNA extraction may favour some cells over others, and low-abundance organisms can be missed. A detected microbe may be dead or passing through. For these reasons, sequencing results are often combined with culture, metabolomics and animal experiments. The question is not only who is there. It is what they are doing and what effect they have on the host.',
        },
        {
          heading: 'Germ-free animals and the holobiont',
          body:
            'One way to test cause and effect is to raise animals without microbes. A [[germ-free animal]] is born and kept in a sterile isolator. Germ-free mice have a different gut and immune system from normal mice. Their gut lining is thinner, their immune organs are smaller and their metabolism differs. When they are given a normal microbiome, many of these features become more typical. Such experiments showed that the microbiome shapes the immune system and helps it mature. They also showed how difficult it is to assign a trait to the host alone.\\n\\nSome biologists use the term [[holobiont]] for the host plus its associated microbes, treated as one ecological unit. The term is useful for describing interactions and for studying how a community responds to diet or disease. It is also debated. A holobiont is not always inherited as a unit. Most gut microbes are picked up from the environment and from other people after birth, and their composition can change within days. The host and its microbes have different interests, and they are not always in harmony. Calling them one organism can hide those conflicts. It is better to say that they are tightly linked partners, with shared and conflicting interests, than to assume that they always act as one.',
        },
        {
          heading: 'Dysbiosis, disease and transplant',
          body:
            '[[Dysbiosis]] is a shift in a microbial community that is linked to disease. It is often defined by a change in diversity or in the proportions of major groups. The term is useful, but it can be vague. A community that differs from the average of healthy people is not necessarily causing disease. Diet, age, geography, birth method and medicines all change the microbiome. Large studies have found differences in the gut microbiome in people with inflammatory bowel disease, type 2 diabetes, obesity and colorectal cancer, but many of these are associations. Causality is hard to prove in humans.\\n\\nOne clear case is Clostridium difficile infection. Broad-spectrum antibiotics can wipe out much of the normal gut community, and C. difficile spores can then germinate and produce toxins. A [[faecal microbiota transplant]] moves stool from a healthy donor into the patient, aiming to rebuild the community. For recurrent C. difficile infection, this treatment succeeds in most patients and is now an accepted option. The case shows both the power and the limits of the ecosystem view. It works strongly when the problem is loss of colonisation resistance. Other diseases are more complex, and some commercial tests and treatments based on the microbiome have been driven by hype.\\n\\nA simple growth calculation helps show why the community matters. Suppose one gram of colon content holds 100 billion bacterial cells, and a person has about 200 grams of content. That is 2 times 10 to the power 13 cells. If an antibiotic kills 99.9 percent, a huge number of cells remain, perhaps 2 times 10 to the power 10, but the diversity may fall and the community may lose its ability to resist invaders. C. difficile spores are not killed by the antibiotic, so they survive. After the treatment, if a thousand spores germinate and each cell divides every hour under favourable conditions, 20 doublings would produce about one billion cells in less than a day. Resources and competition limit that growth in reality, but the arithmetic shows how fast a resistant invader can fill an empty niche. Restoring a dense, diverse community closes the niche again.',
        },
        {
          heading: 'The gut-brain axis',
          body:
            'The [[gut-brain axis]] is the two-way route of signals between the gut and the brain. It includes the vagus nerve, the enteric nervous system in the gut wall, hormones, immune cells and molecules made by bacteria. Some gut bacteria make short-chain fatty acids, tryptophan metabolites or neurotransmitter-like molecules. These can act on gut cells or immune cells and influence signalling to the brain. In mice, changing the microbiome can change behaviour, stress responses and brain development. Germ-free mice, for example, show differences in anxiety-like behaviour, and some of these differences fade when they are given a normal microbiome.\\n\\nHuman evidence is growing but harder to interpret. Studies have found differences in the gut microbiome between people with depression or anxiety and people without, but the direction of cause is unclear. Stress changes the gut. Diet changes both. Inflammatory molecules can affect mood. Some small trials of probiotics or diet changes report effects on mental health, but effect sizes are modest and the studies are not always strong. The gut-brain axis is a real set of pathways, not a licence to claim that one bacterial strain cures depression. It is an active field where careful trials are needed.',
        },
        {
          heading: 'Open questions',
          body:
            'Researchers still need to know which microbial functions matter, not just which species are present. Two people can have different species but similar functions, and the functional view may be more useful for medicine. We need better ways to tell cause from consequence in human studies. Animal experiments can test causality, but animals are not people. Large cohort studies can follow people over time, but diet and lifestyle are hard to control. Personalised nutrition trials are beginning to test whether responses to food depend on a person microbiome, and early results suggest that they do, at least for some people.\\n\\nThere are practical and ethical questions too. Should healthy people take probiotics or fermented foods? Which ones, and at what dose? Should stool banks be regulated like tissue banks? Who owns the data from a person microbiome? Does a healthy donor have a right to know how their stool is used? The field needs better standards for sampling, analysis and reporting. It also needs honest communication. The microbiome is not a magic organ and it is not a cure-all. It is an ecosystem that we carry with us, and like any ecosystem, it responds to what we feed it and what we do to it.',
        },
      ],
      connections: [
        'The Evolution of Antibiotic Resistance: antibiotics alter the gut community and select for resistant bacteria.',
        'Bacterial Quorum Sensing: bacteria coordinate group behaviour, including toxin production and biofilm formation.',
        'The Wood Wide Web: the same questions about cooperation and conflict apply to plant roots and their fungal partners.',
      ],
      uncertainty:
        'How to define a healthy microbiome, which changes cause disease, how much diet can shape a community, and how well probiotics and transplants work outside a few clear cases are still open questions.',
      career: 'Microbiologists, immunologists, gastroenterologists, nutritional scientists, bioinformaticians and clinical trial researchers.',
      sources: [
        {
          label: 'Turnbaugh et al., The Human Microbiome Project (2007)',
          url: 'https://doi.org/10.1038/nature06244',
        },
        {
          label: 'Human Microbiome Project Consortium, Structure, function and diversity of the healthy human microbiome (2012)',
          url: 'https://doi.org/10.1038/nature11234',
        },
        {
          label: 'Sender, Fuchs and Milo, Revised Estimates for the Number of Human and Bacteria Cells in the Body (2016)',
          url: 'https://doi.org/10.1371/journal.pbio.1002533',
        },
        {
          label: 'Lloyd-Price, Abu-Ali and Huttenhower, The healthy human microbiome (2016)',
          url: 'https://doi.org/10.1186/s13073-016-0307-y',
        },
      ],
    },
  ],
};
