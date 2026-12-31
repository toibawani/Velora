export const BIOLOGY_BACTERIA = {
  id: 'extra-bacteria',
  title: 'Bacteria',
  intro: 'The oldest and most numerous life on Earth, and the reason you are alive.',
  topics: [
    {
      id: 'bacteria',
      title: 'Bacteria',
      kicker: 'Single cells that run the planet',
      minutes: 15,
      reviewed: false,
      story:
        'In 1676 a Dutch draper named Antonie van Leeuwenhoek ground lenses until they magnified objects two hundred and fifty times, and then he looked at a drop of pond water. What he saw startled him: "very little animalcules, very prettily a-moving." He had discovered bacteria — though he called them animalcules and had no idea they were alive, let alone that they outnumbered every other form of life on Earth by orders of magnitude. We now estimate there are roughly five million trillion trillion bacteria on the planet, about a hundred trillion in or on each human body, and together they outweigh all the animals combined. Every breath you take, every meal you digest, and every disease you catch involves them.',
      sections: [
        {
          heading: 'What a bacterium is',
          body:
            'A bacterium is a single [[cell]] with no nucleus. Its DNA floats freely in the cytoplasm in a loop, sometimes accompanied by small extra loops called plasmids. The cell is wrapped in a membrane and usually a rigid [[cell wall]] made of peptidoglycan — a polymer of sugars and amino acids that gives the cell its shape and protects it from bursting. Outside that may be a capsule or slime layer. Bacteria come in three basic shapes: spheres called cocci, rods called bacilli, and spirals called spirilla. They reproduce by binary fission — one cell splits into two — which can happen every twenty minutes under ideal conditions, though in the real world it is far slower. Some bacteria form dormant [[endospores|endospore]] pods that can withstand boiling, radiation and centuries in amber.',
        },
        {
          heading: 'The great tree of life',
          body:
            'For most of the twentieth century biology taught that life divided into two kingdoms: prokaryotes (bacteria) and eukaryotes (everything with a nucleus). In 1977 Carl Woese upended this by sequencing ribosomal RNA and discovered that the "prokaryotes" were actually two fundamentally different groups. One, the bacteria, we knew. The other — the archaea — turned out to be more closely related to us than to bacteria, despite looking similar under a microscope. Woese proposed three domains: Bacteria, Archaea and Eukarya. The discovery was so important it is sometimes called biology\'s second Copernican revolution: the tree of life had a third trunk we never knew existed, and most of its members live in places we once thought were sterile — boiling vents, salt lakes, deep underground.',
        },
        {
          heading: 'How bacteria get their energy',
          body:
            'Bacteria are metabolically astonishing. Some, like cyanobacteria, photosynthesise — they capture sunlight and produce oxygen, and they did so for billions of years before any plant existed. The oxygen in every breath you take was put there by cyanobacteria. Others are chemosynthesizers, living on chemicals rather than light: the bacteria around deep-sea hydrothermal vents oxidise hydrogen sulphide to make energy, forming the base of an ecosystem with no sunlight at all. Most, however, are heterotrophs — they eat organic matter. Some need oxygen (aerobes), some are poisoned by it (anaerobes), and some can switch between the two. This metabolic versatility is why bacteria colonise every habitat on Earth, from your skin to Antarctic ice to nuclear waste — and why a few hardy [[endospores|endospore]]-forming species can survive conditions that would kill almost anything else.',
        },
        {
          heading: 'The human microbiome',
          body:
            'You carry roughly as many bacterial cells as human cells — the old estimate of ten to one was revised downward, but the number is still around thirty trillion. They live on your skin, in your mouth, and above all in your gut, where a dense community of hundreds of species helps you digest fibre, synthesise vitamins, and train your immune system. The relationship is mostly mutualistic: we feed them, they process food we cannot, and they crowd out harmful invaders. The [[microbiome]] idea — that we are holobionts, organisms plus their microbial partners functioning as a single unit of selection — is now mainstream in biology, and it suggests that "human health" cannot be understood without the bacteria we carry. though how much the microbiome actually "controls" health is still being worked out. Disruptions, like after antibiotics, can allow harmful species like Clostridioides difficile to bloom.',
        },
        {
          heading: 'Good bacteria and bad bacteria',
          body:
            'Most bacteria are harmless or beneficial. The ones that cause disease — [[pathogens|pathogen]] — are a minority, though a consequential one. Pathogenic bacteria include Streptococcus pneumoniae (pneumonia), Mycobacterium tuberculosis (TB), Vibrio cholerae (cholera), and Salmonella. They cause harm in several ways: some produce toxins that damage cells directly, like the cholera toxin that makes intestinal cells pour out fluid; some invade tissues, like TB which hides inside immune cells where antibodies cannot reach it; some trigger harmful immune responses that damage the host more than the bacterium itself does. The distinction between "good" and "bad" is context-dependent — E. coli strains in your gut are harmless, while the O157:H7 strain causes bloody diarrhoea. And bacteria evolve resistance fast: [[antibiotic]] resistance is now one of the greatest threats to global health, driven by overuse of antibiotics and the ability of bacteria to swap resistance genes via [[plasmids|plasmid]].',
        },
        {
          heading: 'The bacterial immune system',
          body:
            'Bacteria are not defenceless. They have their own immune system called CRISPR, which stores fragments of viral DNA and uses them to recognise and cut matching invaders — a kind of molecular memory of past infections. This system was discovered in the 1990s and turned out to be the basis of the gene-editing tool that now transforms medicine. Bacteria also produce antibiotics to kill competitors, exchange genes through conjugation, transformation and transduction — three distinct mechanisms for swapping DNA — and form biofilms — dense communities encased in slime that are up to a thousand times more resistant to antibiotics than free-living cells. The biofilm on your teeth, in a catheter, or in a wound is a bacterial city, and it is one of the reasons infections are so hard to treat.',
        },
        {
          heading: 'Why bacteria matter more than their size suggests',
          body:
            'Bacteria run the planet\'s biogeochemical cycles. They fix nitrogen from the air into forms plants can use — without them, agriculture would collapse. They decompose dead matter, returning nutrients to soil. They are the base of most food chains, either directly or as the food of the plankton that feed everything else — a single litre of seawater can hold a billion bacteria, and they are what make the ocean productive at all. In your body alone they outnumber your cells, and the collective genome of your microbiome — sometimes called the "second genome" — contains hundreds of times more genes than your own. The lesson of bacteria is that the small things are not a sideshow. They are the main event, and they have been running things for nearly four billion years — long before the first plant, the first animal, or the first cell with a nucleus appeared — close to the age of the Earth itself — and they will almost certainly outlive us all.',
        },
      ],
      connections: [
        'Bacteria are prokaryotes, distinct from archaea and eukaryotes.',
        'The microbiome connects bacteria to health and immunity.',
        'Antibiotic resistance is an evolutionary arms race.',
        'Cyanobacteria produced the oxygen atmosphere.',
      ],
      uncertainty:
        'We have sequenced only a tiny fraction of Earth\'s bacteria, and most species cannot yet be grown in the lab. The functions of the human microbiome are still being mapped, and the long-term effects of antibiotics on it are not fully understood.',
      career:
        'Microbiologists work in medicine, agriculture, environmental science, and biotechnology — from developing antibiotics to engineering bacteria to produce biofuels.',
      sources: [
        { label: 'Wikipedia, "Bacteria"', url: 'https://en.wikipedia.org/wiki/Bacteria' },
        { label: 'Wikipedia, "Antonie van Leeuwenhoek"', url: 'https://en.wikipedia.org/wiki/Antonie_van_Leeuwenhoek' },
        { label: 'Wikipedia, "Carl Woese and the three-domain system"', url: 'https://en.wikipedia.org/wiki/Archaea' },
        { label: 'Wikipedia, "Human microbiome"', url: 'https://en.wikipedia.org/wiki/Human_microbiome' },
      ],
    },
  ],
};
