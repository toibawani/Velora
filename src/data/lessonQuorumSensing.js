export const DEEP_BIOLOGY_K = {
  id: 'extra-weird-biology-k',
  title: 'Weird Biology: Bacterial Quorum Sensing',
  intro:
    'Bacteria release small signal molecules and respond when the signal reaches a threshold. This lets a group of cells switch on the same behaviour at the same time.',
  topics: [
    {
      id: 'bacterial-quorum-sensing',
      title: 'Bacterial Quorum Sensing',
      kicker: 'Weird Biology',
      minutes: 23,
      reviewed: false,
      story:
        'A single bacterium is too small to do some jobs alone. A group of bacteria can make a light, build a film on a surface or release toxins together. How does a cell know when the group is large enough? Many bacteria answer the question with [[quorum sensing]]. Each cell makes a small signal molecule called an [[autoinducer]] and releases it. The signal spreads into the surroundings. When the population is dense, the signal builds up to a threshold, and the cells respond by switching on a set of genes. The system is called quorum sensing because the response comes when a "quorum", a minimum number, of cells is present. It was first studied in glowing bacteria, but it controls many behaviours in many species.',
      sections: [
        {
          heading: 'What quorum sensing is',
          body:
            'Quorum sensing is cell-to-cell communication that depends on population density. Cells produce and release signalling molecules, and receptors detect those molecules. The concentration of the signal depends on how many cells are producing it, how fast it breaks down and how fast it diffuses away. When the signal reaches a threshold, the receptor changes its activity and alters gene expression. Many cells respond at the same time, so the population acts as a group.\n\nThe first clear case came from [[Vibrio fischeri|vibrio fischeri]], a bacterium that glows. In culture, the bacteria do not glow when rare. They glow when the culture becomes dense. In the early 1970s, researchers showed that adding a small amount of fluid from a dense culture could make a sparse culture glow. The active substance was later identified as an autoinducer, and the genes that make and detect it were named luxI and luxR. The name quorum sensing was introduced later, as similar systems were found in other bacteria.',
        },
        {
          heading: 'The main signalling systems',
          body:
            'In Gram-negative bacteria, many autoinducers are [[acyl-homoserine lactones|acyl-homoserine lactone]], or AHLs. A typical system has an enzyme, such as LuxI, that makes the AHL, and a receptor, such as LuxR, that binds it. When the AHL reaches a threshold, the receptor turns on target genes. In Vibrio fischeri, the target is the lux operon, a group of genes that make luciferase and the other parts needed for light. The system also has a positive feedback loop: the receptor turns on more production of the signal, so the switch becomes stronger once it starts.\n\nGram-positive bacteria often use small peptides as signals. These peptides are detected by [[two-component systems|two-component system]], pairs of proteins that sense a signal outside the cell and pass it inside. Many bacteria also use a molecule called autoinducer-2, which can be shared between species and may report the presence of other bacteria in the community. The details vary across species, but the logic is similar: make a signal, detect it, and switch behaviour when the concentration crosses a threshold.',
        },
        {
          heading: 'What quorum sensing controls',
          body:
            'Quorum sensing controls behaviours that work better when many cells act together. In Vibrio fischeri, it controls light. In other bacteria it controls [[biofilm]] formation, the building of a sticky layer on a surface. It controls the production of [[virulence]] factors, the molecules that damage a host and help an infection. It also controls competence, the ability to take up DNA from the environment, and processes such as sporulation, antibiotic production and movement.\n\nMany of these behaviours are costly. A single cell that makes a toxin or a sticky matrix spends energy and may be harmed by its own product. If the cells wait until the group is dense, the benefit is shared and the cost per cell is small. Quorum sensing let the group turn on a costly behaviour only when the numbers are high enough to make it useful. The 2001 review by Miller and Bassler described how the same basic system regulates processes from symbiosis to virulence across many bacterial species.',
        },
        {
          heading: 'The squid and the bacterium',
          body:
            'The best-known natural setting for quorum sensing is the partnership between Vibrio fischeri and the Hawaiian bobtail squid, Euprymna scolopes. The squid has a light organ that houses the bacteria. At night, the squid glows from below, matching the moonlight and starlight from above. This is [[counterillumination]]: the glow hides the squid’s dark shape from predators swimming below. The bacteria benefit because the light organ gives them food and shelter. The squid benefits because it is harder to see.\n\nThe squid and the bacteria keep the partnership in check. The squid does not let the bacteria overgrow, and it releases some of them each morning. Inside the light organ, the bacterial density is very high, and the LuxI-like system drives light production. In culture, a second system responds at lower density. The partnership shows that quorum sensing can matter in the wild, not just in a test tube. It also shows how a signal made by one species can be used by another: the squid does not make the light, it hosts bacteria that do.',
        },
        {
          heading: 'Worked example: how fast a signal builds up',
          body:
            'In a simplified model, the concentration of an autoinducer is proportional to the density of cells, if production per cell and loss are constant. That means doubling the number of cells doubles the signal. Suppose a culture starts with 1,000 cells per millilitre and the response threshold is 100 million cells per millilitre, which is 10 to the 8th power. The cells must increase by a factor of 10 to the 5th power, because 10 to the 8th divided by 10 to the 3rd is 10 to the 5th.\n\nIf the cells double every 30 minutes, the number of doublings needed is n where 2 to the n equals 100,000. Taking logarithms, n is the log of 100,000 divided by the log of 2, which is about 5 divided by 0.301, or 16.6. So the population needs about 17 doublings. At 30 minutes per doubling, that is about 510 minutes, or 8.5 hours. The numbers are illustrative, and real cultures have lag phases and changing loss rates. The calculation shows the main idea: in a growing population, a quorum threshold is reached at a predictable time, and the signal rises steeply as the cells multiply.',
        },
        {
          heading: 'Why a threshold makes sense',
          body:
            'A threshold lets a group avoid acting too early. If every cell turned on light or toxin production as soon as it detected a single neighbour, the response would be weak and wasteful. By waiting until the signal reaches a level that only a dense group can produce, the cells coordinate a large response. The positive feedback in many systems makes the switch sharper. Once the signal passes the threshold, more signal is produced, which drives the response further.\n\nThresholds also help bacteria tell friend from foe in some cases. Some species have receptors that respond to their own signal but not to closely related signals, and some produce signals that trigger a response only in specific species. In mixed communities, signals from different species can interact, either by triggering a response or by blocking it. Quorum sensing is therefore not a simple count of cells. It is a way to sense the local community and to adjust behaviour to it.',
        },
        {
          heading: 'What it is not',
          body:
            'Quorum sensing is not a language in the human sense. Bacteria do not choose to send a message, and the signal is a small molecule whose concentration follows physical rules. The response is shaped by natural selection because cells that coordinate have a better chance of surviving and spreading. The term "quorum sensing" is also a simplification. In structured places such as biofilms, the signal forms gradients, so cells in different positions may experience different concentrations and respond differently. The response can be graded rather than all-or-none.\n\nIt is also not true that all bacteria use the same signal or that every density-dependent behaviour is quorum sensing. Some researchers argue that autoinducers may also report how fast the surrounding fluid carries molecules away, not only cell density. In that view, a cell uses the signal to estimate whether a costly product will stay nearby and be useful. The debate does not overturn the core findings, but it shows that the simple picture of counting cells is incomplete.',
        },
        {
          heading: 'Why it matters',
          body:
            'Quorum sensing matters for medicine because many pathogens use it to turn on virulence factors. If a drug could block the signal or the receptor, the bacteria might fail to coordinate and cause less damage, without killing them directly. This approach is called quorum quenching. Researchers have found molecules that degrade AHL signals or block receptors, and some have been tested in laboratory models. So far, no quorum-sensing blocker has become a standard treatment, but the idea is active in research against antibiotic resistance.\n\nIt matters for industry because biofilms cause problems in pipes, medical devices and ships, and quorum-sensing systems are involved in biofilm formation. It matters for marine biology because of the squid and other partnerships. And it matters for basic science because it shows how single-celled organisms can act in groups, which blurs the boundary between single-celled and multicellular life. Quorum sensing is one of the clearest examples of collective behaviour in microbes.',
        },
        {
          heading: 'Open questions',
          body:
            'Researchers still ask how many signals a single bacterium can make, how signals interact in mixed communities, and how quorum sensing behaves in the natural environments where bacteria live. Most experiments use well-mixed laboratory cultures, but real habitats such as soil, the gut and biofilms are structured and change over time. New methods, including single-cell imaging and genetic tools, are beginning to show how individual cells respond within a group.\n\nAnother open question is how quorum-sensing systems evolve. Some bacteria have many receptors and signals, while others have none. The genes are often carried on plasmids and can move between species, which may help explain why the systems vary so widely. Understanding that evolution may help explain why some pathogens coordinate and others do not, and may point to new ways to interfere with infection.',
        },
      ],
      connections: [
        'Bioluminescence: Vibrio fischeri turns on light only at high cell density through quorum sensing.',
        'Biofilm: quorum sensing helps bacteria build and maintain surface communities.',
        'Horizontal gene transfer: quorum-sensing genes often sit on mobile plasmids and spread between species.',
      ],
      uncertainty:
        'The simple density-counting model is incomplete in structured environments, and quorum-sensing blockers are not yet standard treatments.',
      career:
        'Microbiologists, infectious disease researchers, marine biologists, biochemists and pharmacologists.',
      sources: [
        { label: 'Miller and Bassler, Quorum Sensing in Bacteria (2001)', url: 'https://doi.org/10.1146/annurev.micro.55.1.165' },
        { label: 'Papenfort and Bassler, Quorum sensing signal-response systems in Gram-negative bacteria (2016)', url: 'https://doi.org/10.1038/nrmicro.2016.89' },
        { label: 'Mukherjee and Bassler, Bacterial quorum sensing in complex and dynamically changing environments (2019)', url: 'https://doi.org/10.1038/s41579-019-0186-5' },
      ],
    },
  ],
};
