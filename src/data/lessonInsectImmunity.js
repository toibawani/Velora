export const DEEP_BIOLOGY_Q = {
  id: 'extra-weird-biology-q',
  title: 'Weird Biology: The Immune Systems of Insects',
  intro:
    'Insects have no antibodies, but they fight infection with a fast innate immune system. Blood cells, the fat body and a set of antimicrobial peptides defend them against bacteria, fungi and parasites.',
  topics: [
    {
      id: 'the-immune-systems-of-insects',
      title: 'The Immune Systems of Insects',
      kicker: 'Weird Biology',
      minutes: 23,
      reviewed: false,
      story:
        'A fruit fly receives a small wound, and bacteria enter its body. Within hours, the fly produces a set of [[antimicrobial peptides|antimicrobial peptide]] that attack the bacteria. The peptides come mainly from the [[fat body]], a tissue that acts as both a liver and an immune organ. Cells called [[haemocytes|haemocyte]] circulate in the blood and attack invaders directly. Insects have [[innate immunity]] only. They make no antibodies and have no white blood cells that rearrange their DNA to recognise a new antigen. Yet their defence is fast, flexible and effective against a wide range of [[pathogens|pathogen]]. The study of insects has revealed several pathways that also operate in humans.',
      sections: [
        {
          heading: 'Two arms of immunity',
          body:
            'In vertebrates, the immune system has two arms. The first is innate immunity, a fast response built on receptors that recognise common features of microbes. The second is [[adaptive immunity]], a slower response in which specialised cells produce antibodies or receptors that recognise a specific pathogen and form memory. Insects lack the adaptive arm. They have no antibodies, no T cells and no B cells in the vertebrate sense.\n\nInsects do have a complex innate immune system. It includes barriers, such as the outer cuticle and the lining of the gut, which stop most microbes from entering. It includes cellular defences, in which blood cells engulf or surround invaders. And it includes humoral defences, in which soluble molecules such as antimicrobial peptides are released into the haemolymph, the insect’s blood. The 2007 review by Lemaitre and Hoffmann describes how these layers work together in the fruit fly Drosophila melanogaster.',
        },
        {
          heading: 'Barriers and blood cells',
          body:
            'The first line is physical and chemical. The cuticle is a tough layer of chitin and proteins that covers the body. The gut has a peritrophic matrix and a layer of cells that produce enzymes and defensive molecules. A wound in the cuticle is sealed quickly by a clotting reaction.\n\nWhen a microbe passes these barriers, haemocytes in the haemolymph respond. Some haemocytes, such as plasmatocytes in Drosophila, engulf bacteria and fungi by phagocytosis. Others, called crystal cells, take part in [[melanisation]], a reaction that produces dark pigment and toxic molecules around a wound or an invader. In some insects, when a parasite is too large to engulf, such as an egg laid by a parasitic wasp, haemocytes surround it in layers. This process is called [[encapsulation]]. The 2021 review by Eleftherianos and colleagues describes how these cells recognise targets and coordinate with the humoral response.',
        },
        {
          heading: 'Antimicrobial peptides and signalling pathways',
          body:
            'The fat body is the main source of antimicrobial peptides. When it detects infection, it changes its gene expression and releases peptides into the haemolymph. Different peptides are active against different microbes. Drosomycin in Drosophila is mainly active against fungi, while defensin and cecropin act against certain bacteria.\n\nProduction is controlled by signalling pathways. The Toll pathway responds mainly to fungi and some Gram-positive bacteria. The immune deficiency pathway, called Imd, responds mainly to Gram-negative bacteria. The JAK-STAT pathway also contributes to immune responses. These pathways do not act alone; they cross-talk and shape each other. Recognition starts when receptors such as peptidoglycan recognition proteins bind molecules from microbial cell walls. The fly can therefore detect many microbes with a small set of inherited receptors. The [[Toll receptor|toll receptor]] in Drosophila was one of the first pattern recognition receptors found in animals, and related Toll-like receptors in mammals have central roles in innate immunity.',
        },
        {
          heading: 'Worked example: growth versus killing',
          body:
            'Suppose 1,000 bacteria enter a fly. If the bacteria could divide every 30 minutes without any immune killing, then after 90 minutes, or three divisions, the count would be 1,000 times 2 to the 3rd power, which is 8,000 bacteria.\n\nNow suppose the immune system kills 95 percent of the bacteria every 30 minutes. After the first 30 minutes, the population doubles from 1,000 to 2,000, and the survivors after killing are 0.05 times 2,000, which is 100. After another 30 minutes, the same steps give 200 and then 10. After a third round, they give 20 and then 1. So the same starting population ends at 1 bacterium instead of 8,000. The numbers are illustrative and ignore many details, such as changes in bacterial growth rate and the delay before the immune response peaks. They show why a fast innate response can control an infection when it acts early and strongly. If the response arrives one generation late, the difference is much smaller.',
        },
        {
          heading: 'Immune memory and priming',
          body:
            'For a long time, insects were said to have no memory in their immune system. That view has changed in part. In many insects, a first exposure to a low dose of pathogens can increase resistance to a later exposure. This effect is called [[immune priming]]. The response can be stronger or faster after the first encounter, and in some cases it is specific to the type of pathogen.\n\nHowever, priming is not the same as vertebrate adaptive immunity. It does not use antibodies, and the specificity and duration vary between species and experiments. The 2016 review by Milutinović and Kurtz discusses the evidence and the mechanisms, which include changes in haemocyte activity and continued production of antimicrobial peptides. Whether insects have true immunological memory has been debated, and the answer depends on how memory is defined. What is clear is that a previous infection can leave the insect better prepared for the next one.',
        },
        {
          heading: 'Why insects are important models',
          body:
            'Drosophila has been used to study immunity for decades because it is small, easy to breed, and has powerful genetic tools. Many key pathways were first worked out in the fly. The Toll pathway, for example, was discovered through its role in embryonic development and later found to control antifungal defence. Toll-like receptors in mammals were then found to share components with the fly pathway, which showed that innate immunity is deeply conserved.\n\nInsects are also important because they are hosts, vectors and pests. Mosquitoes transmit malaria, dengue and other diseases, and their immune system affects whether they can carry a pathogen. Understanding insect immunity could help design ways to block transmission. The same knowledge can inform pest control, where immune priming may affect how insects respond to pathogens used as biological control agents.\n\nThere is also a practical side to insect immunity in beekeeping. Honeybee colonies face bacterial diseases, fungal infections, viruses and parasitic mites. Researchers study how nutrition, temperature and pesticide exposure affect immune function, because a colony with weakened immunity can collapse after a single stressor. The same tools used to study Drosophila immunity are now applied to bees and other pollinators. The results matter for agriculture, since many crops depend on insect pollination.',
        },
        {
          heading: 'What it is not',
          body:
            'Insects are not lacking an immune system. It is easy to assume that a small animal with a short life does not need one, but insects face a constant threat from bacteria, fungi, viruses and parasitic wasps. Their defence is fast and costly to maintain.\n\nInsect immunity is not a simpler version of vertebrate adaptive immunity. It relies on inherited receptors and on responses that must be general enough to detect many microbes. It also differs across species. A fruit fly, a mosquito and a locust have different immune genes and different lifestyles. Nor are antimicrobial peptides a cure-all. Microbes can evolve resistance, and excessive immune activation can damage the insect itself. Immune responses involve costs and trade-offs, and the insect must balance defence against growth and reproduction.',
        },
        {
          heading: 'Why it matters',
          body:
            'Insect immunity matters for human health because insects transmit some of the most serious infectious diseases. A mosquito’s immune response can kill a parasite before it reaches the salivary glands, so the mosquito’s immunity is a target for transmission-blocking strategies. It matters for agriculture because pests and beneficial insects, such as bees, respond differently to pathogens. Honeybee immunity is of special concern because colonies face viruses, bacteria and parasites.\n\nThe topic also shows how much can be achieved with a modest set of genes and cells. Insects face the same problem as vertebrates, which is to distinguish self from non-self and to respond quickly. Their solution is different in detail but shares many components with ours. Studying it gives insight into the basic rules of defence and into how immune systems evolve.',
        },
        {
          heading: 'Open questions',
          body:
            'Researchers still ask how insect immune priming works and how long it lasts. Is it a form of memory or simply a prolonged state of activation? How specific is it, and how does it vary with the type and dose of pathogen? Another question is how insects tolerate harmless microbes in their gut while attacking harmful ones. The gut microbiome is large, and the immune system must avoid constant damaging inflammation.\n\nOther work concerns the evolution of immune genes. The 2021 review notes that insect immune pathways are well mapped, but there is much to learn about how responses differ across species. Comparing flies, mosquitoes and bees may show which parts of the system are conserved and which are tuned to a particular life history. The answers connect immunity to ecology, disease and, in the case of pollinators, agriculture.',
        },
      ],
      connections: [
        'The Evolution of Venom: some venoms target the nervous system, while parasites and pathogens attack insects in many ways.',
        'The Biology of Regeneration in Axolotls: immune cells shape tissue repair as well as defence.',
        'Bacterial Quorum Sensing: bacteria coordinate virulence factors when they sense a large group, and insect immunity must counter that coordination.',
      ],
      uncertainty:
        'The existence and specificity of immune memory in insects are still debated, and responses vary across species.',
      career:
        'Immunologists, entomologists, microbiologists, vector biologists and ecologists.',
      sources: [
        { label: 'Lemaitre and Hoffmann, The Host Defense of Drosophila melanogaster (2007)', url: 'https://doi.org/10.1146/annurev.immunol.25.022106.141615' },
        { label: 'Eleftherianos et al., Haemocyte-mediated immunity in insects: Cells, processes and associated components in the fight against pathogens and parasites (2021)', url: 'https://doi.org/10.1111/imm.13390' },
        { label: 'Milutinović and Kurtz, Immune memory in invertebrates (2016)', url: 'https://doi.org/10.1016/j.smim.2016.05.004' },
      ],
    },
  ],
};
