export const REPLACES = 'chemistry/polymers';

export const GLOSSARY = [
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
];

const lesson = {
  id: 'polymers',
  title: 'Polymers',
  kicker: 'Long chains, and why the connections decide the material',
  minutes: 17,
  replaces: 'chemistry/polymers',
  story:
    'In 1839 the American inventor Charles Goodyear found that heating natural rubber with sulfur changed it into a useful elastic solid. Raw rubber was sticky in summer and brittle in winter. The treated rubber held its shape, resisted swelling and stayed elastic across a wider range of temperatures. The process came to be called [[vulcanization]], and its success rested on one idea: the long chains of rubber were being joined to each other by sulfur bridges. A material that was once a pile of slippery chains became a springy network. Every plastic, fiber and resin since has been a variation on that same question of how chains are built and how they are connected.',
  sections: [
    {
      heading: 'A polymer is a chain with a repeating unit',
      body:
        'A [[polymer]] is a very large molecule made by joining many smaller units called [[monomer|monomers]]. The word means many parts. Cellulose in a plant cell wall, a protein in muscle and a PET drinks bottle are all polymers, built from different monomers and different connections.\n\nSynthetic polymers are commonly sorted by how the chain grows. In [[addition polymerization]], a monomer with a carbon-carbon double bond joins to the end of a growing chain. The double bond opens, and no small molecule is lost. Ethene becomes polyethylene; vinyl chloride becomes PVC. In [[condensation polymerization]], monomers with two reactive groups join and release a small molecule, usually water. Polyesters and polyamides such as nylon form this way. The distinction is useful, not absolute: OpenStax calls chain-growth and step-growth categories somewhat imprecise. What matters for a first understanding is that one route adds unsaturated units directly, while the other links monomers through a new bond and a by-product.',
    },
    {
      heading: 'Why rubber needed sulfur',
      body:
        'Natural rubber is an [[elastomer]], a polymer that can stretch and return. Its chains are long, flexible and irregular, so they do not pack into crystals; when pulled, they straighten, and when released, they coil again. But without connections, chains can slide past one another, making the rubber sticky or permanently deformed. [[Vulcanization]] adds [[cross-link|cross-links]] between chains. Britannica describes the sulfur as chemically combined, mostly as bridges between the long molecules, and notes that the reactions between rubber and sulfur are not fully understood.\n\nThis is the key trade-off in polymer design. A few cross-links turn a soft gum into an elastic solid. Too many, and the material becomes rigid. The same principle separates a rubber band from a hard plastic handle.'
    },
    {
      heading: 'Melting, softening and the glass transition',
      body:
        'A [[thermoplastic]] has little or no cross-linking between chains. When heated, the chains can slip past one another and the material can be molded; when cooled, it keeps the new shape. Polyethylene, polypropylene, PVC and PET are thermoplastics. A [[thermoset]], by contrast, has a dense three-dimensional network of covalent cross-links. Heating does not let the chains slide, because they are tied together. Bakelite, first produced in 1907 from phenol and formaldehyde, is the classic thermoset; it was used for molded parts, adhesives and coatings because it hardens into a rocklike, insoluble mass.\n\nNot every softening is melting. In an amorphous polymer, chains are tangled without long-range order. As it warms, it passes through its [[glass transition temperature]], Tg, from a hard glassy state to a soft rubbery one. A crystalline region melts at a sharper melt temperature, Tm. Many useful polymers are partly crystalline and partly amorphous, so they show both kinds of behavior.'
    },
    {
      heading: 'Order, disorder and the same atoms',
      body:
        'Polymer properties depend on how well the chains pack. In a [[crystallite]], chains lie side by side in an ordered pattern, held by weak attractions that add up because the chains are so long. High-density linear polyethylene can pack closely and is highly crystalline, hard and durable; poly(methyl methacrylate), the clear plastic sold as Plexiglas, has bulky side groups that prevent regular packing, so it is amorphous. Both are still polymers; the difference lies in geometry and processing, not in a completely different kind of chemistry.\n\nAdditives change the balance. A [[plasticizer]] is a small molecule that fits between chains and acts as a lubricant. Pure PVC is brittle, but with a plasticizer it becomes supple enough for tubing and drip bags. Britannica also notes that sulfur rubber formulas use carbon black or zinc oxide and antioxidants to improve strength and slow deterioration by oxygen and ozone.'
    },
    {
      heading: 'Nature is built from polymers too',
      body:
        'Biology runs on the same chain chemistry. Britannica lists cellulose, lignin and plant resins among natural polymers; proteins are polymers of amino acids, and nucleic acids are polymers of nucleotides. Starch, the plant energy store, is also made of glucose units, while cellulose gives plant cell walls their structure. The difference between digesting a potato and digesting a tree trunk comes from how the glucose units are linked and how the chains pack, not from a different monomer.\n\nProteins show how sequence becomes function. Twenty kinds of amino acid join into a chain, and the order of side groups helps determine how the chain folds into a working enzyme, fiber or antibody. DNA carries information in a different way: its four nucleotides form a chain whose sequence stores instructions. A polymer can therefore be a structural material, an energy store or a message, depending on its units and connections.'
    },
    {
      heading: 'A worked comparison: bottle, bag or handle',
      body:
        'Suppose you have three objects: a PET soft-drink bottle, a polyethylene shopping bag and a Bakelite pan handle. The PET and polyethylene are thermoplastics, so their chains can slide when heated; that is why bottles and bags can be reshaped or melted down in principle. Bakelite is a thermoset: its network of cross-links means it chars or degrades rather than melting, so it cannot be remolded the same way.\n\nNow do a chain arithmetic example. Ethene has the formula C2H4 and a molar mass of about 28 grams per mole. Britannica says a polyethylene molecule can contain as many as 10,000 ethylene monomers. If one chain really had 10,000 units, its molar mass would be about 10,000 x 28 = 280,000 grams per mole. That is about 280 kilograms per mole. The number is an illustration from Britannica\'s upper figure, not a universal recipe; real polyethylene chains vary in length, and the distribution of lengths helps decide how the plastic flows and crystallizes. The calculation shows why polymers are counted in repeat units rather than single molecules.'
    },
    {
      heading: 'What the chain picture does not settle',
      body:
        'The basic distinction between addition and condensation polymers, and between thermoplastics and thermosets, is well established. The details are harder. Britannica says the reactions between rubber and sulfur are not fully understood. Predicting how a new polymer will behave after years of heat, light and stress is still difficult, because the answer depends on chain length, branching, crystallinity, additives and the conditions of use.\n\nRecycling is another open problem. A clean thermoplastic can in principle be remelted, but mixed plastics, contamination, dyes, plasticizers and multilayer packaging make sorting and reprocessing difficult. A thermoset cannot simply be melted. Whether a material is recycled depends on collection, sorting, markets and product design as much as on chemistry. The chain chemistry tells you what is possible; it does not by itself decide what an economy will do.'
    },
  ],
  connections: [
    'Bonding and functional groups: addition and condensation depend on double bonds and reactive groups.',
    'The chemistry of life: proteins, cellulose, starch and DNA are natural polymers.',
    'Materials science: crystallinity, cross-linking and additives explain why one polymer is a bag and another is an engine part.',
  ],
  uncertainty:
    'Polymer chemistry can describe chain structure and properties well, but the exact sulfur bonds in vulcanized rubber remain incomplete in Britannica\'s account, and long-term performance, weathering and the economics of recycling are not fully predictable from a simple structure drawing.',
  career:
    'Polymer chemists, materials engineers and process engineers work in plastics, tires, fibers, coatings, adhesives, medical devices and battery materials. The work combines synthesis, testing and manufacturing.',
  sources: [
    {
      label: 'Encyclopaedia Britannica, "Polymer"',
      url: 'https://www.britannica.com/science/polymer',
    },
    {
      label: 'Encyclopaedia Britannica, "Vulcanization"',
      url: 'https://www.britannica.com/technology/vulcanization',
    },
    {
      label: 'OpenStax Organic Chemistry, 31.1 Chain-Growth Polymers',
      url: 'https://openstax.org/books/organic-chemistry/pages/31-1-chain-growth-polymers',
    },
    {
      label: 'OpenStax Organic Chemistry, 31.7 Polymer Structure and Physical Properties',
      url: 'https://openstax.org/books/organic-chemistry/pages/31-7-polymer-structure-and-physical-properties',
    },
    {
      label: 'Encyclopaedia Britannica, "Bakelite"',
      url: 'https://www.britannica.com/science/Bakelite',
    },
  ],
};

export default lesson;
