export const BIOLOGY_GENETIC_DISORDERS = {
  id: 'extra-genetic-disorders',
  title: 'Genetic Disorders',
  intro: 'When a change in the genetic code produces disease.',
  topics: [
    {
      id: 'genetic-disorders',
      title: 'Genetic Disorders',
      kicker: 'When genes go wrong',
      minutes: 15,
      reviewed: false,
      story:
        'In 1902 a London physician named Archibald Garrod published a paper on a condition called alkaptonuria, in which the urine turns black on standing. It was an odd, harmless-seeming trait — but Garrod noticed it ran in families and that the affected children often came from parents who were themselves healthy. He proposed that the condition was caused by a defect in a specific chemical step, inherited in a hidden way. He called such conditions "inborn errors of metabolism," and in doing so he founded the study of genetic disease. Garrod had no idea what a gene was — the word would not be coined for another decade — but he had correctly described recessive inheritance fifty years before the work of Mendel was rediscovered.',
      sections: [
        {
          heading: 'How inheritance patterns produce disease',
          body:
            'Genetic disorders follow the same rules as any inherited trait, which is why Garrod\'s insight worked. A [[recessive]] disorder appears only when an individual inherits two copies of the defective [[allele]], one from each parent — the parents are healthy [[carriers|carrier]] who each have one working copy. Cystic fibrosis and sickle cell disease work this way. A [[dominant]] disorder needs only one copy, so an affected parent has a fifty percent chance of passing it on — Huntington\'s disease is the classic example. [[x-linked]] disorders ride on the X chromosome: males, who have one X and one Y, are affected by a single defective copy, while females with two X chromosomes are usually protected unless both copies are defective. That is why colour blindness and haemophilia are far more common in males.',
        },
        {
          heading: 'The range of genetic disease',
          body:
            'Not all genetic disorders are single-gene conditions. Chromosomal disorders involve extra or missing chromosomes — Down syndrome (trisomy 21), Turner syndrome (a single X), and Klinefelter syndrome (XXY) are the commonest. Single-gene disorders number in the thousands: cystic fibrosis affects about one in 2,500 people of European ancestry; sickle cell disease affects millions, concentrated where malaria is or was endemic because the trait confers resistance; Tay-Sachs destroys nerve cells in infants, historically concentrated in Ashkenazi Jewish populations where [[founder effects|founder effect]] raised the allele frequency. Many conditions are multifactorial — the product of many genes plus environment — like most heart disease, diabetes, and many mental illnesses. Saying "it\'s genetic" for these means "heredity raises the risk," not "it is inevitable."',
        },
        {
          heading: 'Penetrance and expressivity',
          body:
            'Two complications make genetic counselling genuinely difficult. [[penetrance]] is the probability that someone with a disease-causing genotype will actually show the disease. Some mutations are fully penetrant — inherit them and you will get the disease — but many are not: a mutation in the BRCA1 gene raises breast cancer risk dramatically without guaranteeing it. [[expressivity]] is how severe the disease is when it does appear, which can vary enormously even within a family carrying the same mutation. A parent and child with the same Huntington\'s allele can have onset decades apart. These variations exist because genes interact with environment, with other genes, and with chance events during development — the genotype sets probabilities, not certainties.',
        },
        {
          heading: 'When many genes share the blame',
          body:
            'The single-gene picture is the exception, not the rule. Most common diseases — coronary artery disease, type 2 diabetes, most psychiatric conditions, hypertension — are multifactorial: hundreds or thousands of [[genes|gene]] each contribute a small effect, and environment determines whether the risk becomes disease. Genome-wide association studies have found thousands of such risk variants, but each one might shift your odds by a few percent, and combining them into a useful prediction for an individual remains elusive. The inheritance pattern looks nothing like Mendel\'s: instead of either-or, risk forms a continuum. This is also why "it runs in families" is so slippery a claim — families share genes but also share diet, environment, and culture, and separating those contributions is one of the hardest problems in epidemiology, and it is why a family history of heart disease means "elevated risk" rather than "inevitable outcome."',
        },
        {
          heading: 'Founder populations and why some diseases cluster',
          body:
            'Some disorders are far more common in specific populations because of history, not biology. When a small group becomes isolated — by geography, religion, or culture — the limited diversity of its [[genome]] is amplified in descendants. Ashkenazi Jewish populations carry elevated rates of Tay-Sachs, Gaucher disease, and several BRCA mutations because a small founding population happened to carry those alleles. The Amish and Mennonite communities of North America show similar patterns. Island populations are the extreme case: Tristan da Cunha has one of the highest rates of asthma in the world because everyone descends from a handful of founders. These clusters are not evidence that a population is "prone" to disease in any meaningful sense — they are the statistical footprint of small numbers and drift, and they dissolve as populations mix. Understanding them matters practically: a doctor seeing a Tay-Sachs diagnosis in a child of Ashkenazi descent is seeing a founder mutation, not a coincidence, and carrier screening programmes in these communities have dramatically reduced disease incidence without anyone\'s genome being "better" or "worse" than anyone else\'s.',
        },
        {
          heading: 'Genetic testing and its ethics',
          body:
            'We can now sequence a person\'s entire genome for a few hundred dollars. The technology has outpaced the ethics. A test for Huntington\'s can tell someone they will develop an incurable disease decades later — valuable information for some, devastating for others, and useless without counselling. Carrier screening can tell a couple their risk of passing on cystic fibrosis, but it raises questions about reproductive choice and disability. Prenatal testing can detect chromosomal conditions, which some families use to prepare and others use to terminate — a decision that sits at the centre of ongoing political and ethical disputes. The core problem is that genetic information is not just medical data; it affects identity, family relationships, insurance, and employment, and once generated it cannot be un-generated. A result in a medical file can follow you for life, and the question of who else in the family has a right to know is genuinely contested — telling a sibling they might carry the same mutation could save their life, or could devastate them.',
        },
        {
          heading: 'Treatment is changing',
          body:
            'For most of medical history, genetic disorders could be diagnosed but not treated. That is changing. Enzyme replacement therapy helps some metabolic disorders. Gene therapy — delivering a working copy of a gene — has now been approved for several conditions, including spinal muscular atrophy, where a single injection of a modified virus carrying the missing gene has transformed outcomes for infants who would previously have died. [[crispr]] gene editing offers the possibility of correcting mutations directly, though its use in human embryos remains contested and largely prohibited. The frontier cases — whether to edit the germline, affecting all future descendants — are among the hardest questions in bioethics, because they move treatment from the individual to the species.',
        },
      ],
      connections: [
        'Mutations are the source of the alleles that cause genetic disorders.',
        'Inheritance patterns follow the same rules as ordinary traits.',
        'Genetic testing raises questions about privacy, consent, and disability.',
      ],
      uncertainty:
        'Our ability to sequence genomes has outrun our ability to interpret them. Most variants found in a genome are of unknown significance — we do not know whether they matter. Polygenic risk scores for common diseases are still too imprecise for individual clinical use, and the ethics of germline editing remain unresolved.',
      career:
        'Clinical geneticists, genetic counsellors, researchers in gene therapy, and bioethicists all work at the intersection of genetics and medicine.',
      sources: [
        { label: 'Garrod, "The Incidence of Alkaptonuria" (1902)', url: 'https://en.wikipedia.org/wiki/Alkaptonuria' },
        { label: 'Wikipedia, "Genetic disorder"', url: 'https://en.wikipedia.org/wiki/Genetic_disorder' },
        { label: 'Wikipedia, "Penetrance"', url: 'https://en.wikipedia.org/wiki/Penetrance' },
        { label: 'Wikipedia, "Gene therapy"', url: 'https://en.wikipedia.org/wiki/Gene_therapy' },
      ],
    },
  ],
};
