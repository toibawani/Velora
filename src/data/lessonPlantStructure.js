export const BIOLOGY_PLANT_STRUCTURE = {
  id: 'extra-plant-structure',
  title: 'Plant Structure',
  intro: 'How roots, stems and leaves are built — and why the design works.',
  topics: [
    {
      id: 'plant-structure',
      title: 'Plant Structure',
      kicker: 'The architecture of a photosynthetic machine',
      minutes: 15,
      reviewed: false,
      story:
        'In the 1660s, a Flemish microscopist named Marcello Malpighi sliced plant stems thinner than a hair and looked at them under one of the first compound microscopes. He saw tiny boxes stacked like bricks — what we now call cells — and published the first clear description of plant anatomy. A century later, Nehemiah Grew drew the same structures in England and called them "vesicles." Between them they established that plants, like animals, are built from cells, and that the seemingly solid stem is really a highway of tubes carrying water upward and sugar downward. Every plant you have ever seen is a solution to the same engineering problem: how to get water from the ground to leaves that can be thirty metres in the air, and how to get the sugar those leaves make back down to the roots.',
      sections: [
        {
          heading: 'The three organs',
          body:
            'A typical plant has three organs, each a different solution to the transport problem. Roots anchor the plant and absorb water and minerals from soil; they grow down and branch to increase surface area. Stems hold the plant up and connect roots to leaves; they contain the vascular tissue that does the transport. Leaves are the solar panels — flat, thin, and packed with [[chloroplast]]s that capture light. The genius of plant design is that these three organs are modular: a single [[cell]] type can be specialised into root hair, xylem vessel, or leaf mesophyll depending on where it sits. That modularity is why plants can regenerate — cut a stem and it can often grow new roots, because the cells retain the ability to become different things — and why a grafted branch can fuse with its new stock into a single organism.',
        },
        {
          heading: 'Inside the stem: xylem and phloem',
          body:
            'The stem is a bundle of tubes. [[xylem]] carries water and dissolved minerals upward from roots to leaves; the water is pulled by [[transpiration]] — the evaporation of water from leaf pores — rather than pushed from below, which is why a thirty-metre tree can lift water to its crown without a pump. [[phloem]] carries sugar and other organic molecules downward from leaves to roots, stems and fruits, in a flow called translocation. The two tissues travel together in vascular bundles: in most flowering plants they sit in a ring near the stem\'s edge, which is why a tree trunk\'s cross-section shows growth rings — each ring is one year of xylem laid down by the cambium, a layer of stem cells between xylem and phloem that keeps dividing for the life of the tree. In spring the rings are wide and light-coloured; in summer they narrow and darken, giving the wood its grain.',
        },
        {
          heading: 'The leaf: a solar panel with pores',
          body:
            'A leaf is mostly mesophyll — the photosynthetic tissue — sandwiched between an upper and lower epidermis. The lower epidermis is dotted with [[stomata]], pores flanked by guard cells that open and close to let carbon dioxide in and oxygen and water vapour out. The trade-off is constant: opening the pores lets in the CO2 needed for photosynthesis but loses water. Desert plants solve this with thick cuticles, sunken stomata, or a different photosynthetic pathway called CAM that opens pores only at night. The leaf\'s flat shape maximises light capture; its thinness minimises the distance gases must diffuse; its veins deliver water and remove sugar. Every feature is a compromise between capturing light and conserving water — the leaf is a negotiation, not a blueprint — and the negotiation never really ends.',
        },
        {
          heading: 'Roots: the hidden half',
          body:
            'Roots are usually invisible but they are half the plant — literally, in biomass terms. A single grass plant can have roots extending metres into the soil, and the total root surface area of a forest can exceed its leaf area. Root hairs — tiny extensions of epidermal cells — increase absorption surface enormously. Roots also anchor the plant against wind and erosion, and they form partnerships: [[mycorrhizal|symbiosis]] fungi extend the root system — sometimes tripling the effective absorption area — and trade soil nutrients for plant sugars, and nitrogen-fixing bacteria in legume root nodules convert atmospheric nitrogen into forms plants can use. The root cap protects the growing tip as it pushes through soil — it secretes mucus that lubricates the path and protects the delicate cells behind it — and the zone of elongation behind it is where most growth happens.',
        },
        {
          heading: 'How the parts work together',
          body:
            'The organs are not independent — they are a single hydraulic and chemical system. Roots absorb water that xylem lifts to leaves; leaves fix carbon that phloem sends back down; stems store water and nutrients for lean times. A tree is less an organism than a supply chain, and its health depends on the weakest link. Drought closes stomata, which cuts photosynthesis, which slows growth — but it also reduces the water demand that caused the problem. The whole plant is a feedback system with no central controller, coordinating billions of cells through chemistry and physics alone. This is why a felled tree can sometimes resprout from the stump: the meristem cells in the cambium retain the ability to become whatever the plant needs, and the remaining roots can supply enough water to restart the process.',
        },
        {
          heading: 'Growth: meristems and the forever-young tip',
          body:
            'Plants grow differently from animals. Instead of growing to a fixed size and stopping, plants have regions of perpetually dividing cells called [[meristem]]s — at the tips of roots and shoots, and in a cylinder between xylem and phloem called the cambium. The apical meristems drive lengthwise growth; the cambium drives girth. Because meristems never exhaust their division capacity, a tree can grow for centuries, and a bristlecone pine can live for nearly five thousand years. Secondary growth — the thickening of stems and roots — is what produces wood, and the annual rings that result are a record of the tree\'s life: wide rings in good years, narrow in drought. Dendrochronology uses those rings to date events and reconstruct past climates — a tree is a diary written in wood.',
        },
        {
          heading: 'Specialised structures',
          body:
            'Plants have evolved extraordinary specialisations. Cacti have spines instead of leaves to reduce water loss, and store water in their stems — a barrel cactus can hold hundreds of litres. Carnivorous plants like Venus flytraps and pitcher plants grow in nutrient-poor soils and catch insects for nitrogen — a flytrap can count: two touches of a trigger hair within twenty seconds and the trap snaps shut. Orchids have aerial roots that absorb moisture from humid air. Bamboo stems are hollow for strength with less material, which is why a bamboo grove can grow a metre in a day during the rainy season. These are not curiosities; they are solutions to specific environmental problems, and they show how flexible the basic plant body plan is — roots can become stems, stems can become flowers, and a single somatic cell can regenerate an entire plant under the right conditions, as horticulturalists have known for centuries.',
        },
      ],
      connections: [
        'Xylem and phloem are the plant circulatory system.',
        'Stomata regulate gas exchange and water loss.',
        'Mycorrhizal fungi extend root function.',
        'Plant structure reflects the light-water trade-off.',
      ],
      uncertainty:
        'How plants "decide" to open or close stomata involves signalling networks we only partly understand. The degree to which roots "forage" intelligently for nutrients versus simply growing toward them is debated.',
      career:
        'Plant anatomists, agricultural scientists, foresters, and horticulturalists all work with plant structure — from crop breeding to forest management.',
      sources: [
        { label: 'Wikipedia, "Plant anatomy"', url: 'https://en.wikipedia.org/wiki/Plant_anatomy' },
        { label: 'Wikipedia, "Xylem"', url: 'https://en.wikipedia.org/wiki/Xylem' },
        { label: 'Wikipedia, "Stomata"', url: 'https://en.wikipedia.org/wiki/Stomata' },
        { label: 'Wikipedia, "Marcello Malpighi"', url: 'https://en.wikipedia.org/wiki/Marcello_Malpighi' },
      ],
    },
  ],
};
