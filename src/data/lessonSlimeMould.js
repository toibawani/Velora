export const DEEP_BIOLOGY_AG = {
  id: 'extra-weird-biology-ag',
  title: 'Weird Biology: Slime Moulds Without a Brain',
  intro:
    'A slime mould is a single cell with many nuclei and no nerves. It finds short paths through mazes, leaves a trail that acts as a memory, and gets used to harmless chemicals. Its learning-like behaviour comes from simple physics and chemistry.',
  topics: [
    {
      id: 'slime-mould-intelligence',
      title: 'Slime Moulds: Clever Without a Brain',
      kicker: 'Weird Biology',
      minutes: 22,
      reviewed: false,
      story:
        'Some time before 2000, a lab in Japan set a puzzle for a slime mould. The researchers cut a maze into a sheet of plastic, put a piece of the organism at one entrance, and placed food at two exits. The organism spread through the passages as a yellow network of veins. Hours later, the veins between the two food points had thinned to a single path, and that path was the shortest one in the maze. The organism was [[Physarum polycephalum|physarum polycephalum]]. It has no brain, no nerves and no muscles. Its whole feeding body is one cell. Yet it solved a problem that robots find hard, and it did so by growing and shrinking its own tubes. This lesson looks at what such a creature can do, how much of it counts as learning, and where the limits lie.',
      sections: [
        {
          heading: 'One cell, many nuclei',
          body:
            'Slime moulds were once grouped with fungi because they form fruiting bodies and release spores. DNA now places the best-known ones, the [[myxomycetes|myxomycete]], in Amoebozoa, a branch of life closer to animals than to fungi. The group includes the plasmodial slime moulds, and Physarum polycephalum is the lab favourite.\n\nA feeding Physarum is called a [[plasmodium|plasmodium]]. It starts from two tiny amoebae that fuse. The fused cell divides its nucleus many times without splitting its body, and the result is a [[syncytium|syncytium]]: one continuous cell with many nuclei sharing one cytoplasm, the living [[protoplasm|protoplasm]] inside a cell. A plasmodium can cover a petri dish, a leaf or a log, and its veins may stretch across tens of centimetres.\n\nWhen food runs out, the plasmodium forms [[sporangia|sporangium]], small stalked bodies that release spores. When conditions dry up, it can shrink into a hardened resting lump called a [[sclerotium|sclerotium]], a form of [[dormancy|dormancy]] that can last weeks or months. When water returns, the plasmodium comes out again. These stages let one organism be a giant feeding cell, a spore and a resting body at different times.',
        },
        {
          heading: 'The pump that moves a body with no heart',
          body:
            'Inside the plasmodium, the fluid is never still. It flows along the veins in a rhythm called [[shuttle streaming|shuttle streaming]]. The flow runs one way for a minute or two, slows, then reverses. The engine is [[actomyosin|actomyosin]], the same pairing of actin and myosin proteins that drives animal muscle. Contractions of the vein walls squeeze the fluid forward, and relaxation lets it run back.\n\nStreaming does two jobs. It carries oxygen and nutrients through a body too large for simple diffusion. It also tells the network where to grow. Tubes that carry more flow widen, and tubes with little flow shrink. No cell gives an order. The widening and narrowing follow the flow itself. This local rule, repeated everywhere, is what lets the organism reshape itself into a network with short paths and few long detours. The so-called thinking is in the plumbing.',
        },
        {
          heading: 'Mazes, oat flakes and the Tokyo rail map',
          body:
            'In 2000, Toshiyuki Nakagaki and colleagues published a now classic test. They placed a plasmodium in a maze with oat flakes at two points. The mould first spread through every passage it could reach, then withdrew from branches that led nowhere useful. At the end, its veins connected the food points by the shortest route.\n\nIn 2010, Atsushi Tero and colleagues arranged oat flakes at positions that stand for towns around Tokyo. The plasmodium grew a network that linked the food patches. The researchers compared that network with the real Tokyo rail system. The mould\'s network had comparable cost, transport efficiency and tolerance of damage. The comparison is a similarity, not a copy. The mould did not build train lines. It solved a network problem with the same features, using only local tube growth and flow. Engineers now study models based on this behaviour for routing and network design.\n\nThe result is encouraging, but it is not magic. The comparison was with one rail network, and the mould\'s network was not identical to it. Tero and colleagues also built a simple mathematical model of the process, in which tubes respond to the flow through them. That model reproduced the main features of the network. The value of the work is the rule, not the organism as a puzzle. A physical process that responds to use can shape a network that is close to good, and the same idea can be tested in computer models.',
        },
        {
          heading: 'Memory written in slime',
          body:
            'A brain stores a route as a pattern of connections between cells. In 2012, Chris Reid, Tanya Latty and colleagues showed a different method. A plasmodium leaves a trail of slime as it moves. In their experiments, the mould avoided places it had already covered, and that avoidance helped it solve a U-shaped trap. The barrier lured the mould into a dead end. The explored walls and floor were marked with its own slime, so the mould turned away from them and found the opening. The authors called the trail an [[externalized memory|externalized memory]]: a record of the past that sits outside the body.\n\nThis kind of memory has limits. It is not a map in a head, and it fades as the trail ages or as other moulds cross it. It does explain how an organism without neurons can avoid repeating a path. Marking the world and reading the mark back is a strategy that many animals use too, from ants that follow scent trails to people who leave stones along a route.',
        },
        {
          heading: 'Learning without a nerve',
          body:
            'In 2016, the group led by Audrey Dussutour reported a stronger result. They tested [[habituation|habituation]], the decline of a response to a repeated harmless stimulus. The test used [[chemotaxis|chemotaxis]], which here means movement in response to a chemical. A plasmodium normally turns away from quinine or caffeine on a bridge. When the same substance was shown again and again over several days without harm, the mould crossed it more and more readily. When the substance was withheld for a while, the avoidance returned. The team also showed stimulus specificity: the mould had not simply tired or lost its senses. It had changed its behaviour toward one substance after experience, which meets the usual criteria for habituation.\n\nThe group later showed that cell fusion can pass the effect on. A mould habituated to the substance was fused with moulds that had never met it. The partners that had never met it then showed the same reduced avoidance. A few habituated partners were enough, and fusion had to last for some time. The result is a puzzle for anyone who assumes that learning needs nerve cells.\n\nThe method matters. A mould that stops reacting after repeated exposure could simply be tired, or its receptors could stop responding to any chemical. The researchers checked for such explanations. They found that responsiveness returned after a rest and that the response to another substance was not affected in the same way. Those checks are what make the result count as habituation rather than a tired bridge.\n\nOther studies add pieces. Saigusa and colleagues exposed plasmodia to three unfavourable pulses at fixed intervals. When conditions improved and the next pulse was due, the mould slowed down anyway, as if it expected it. Dussutour\'s team also found that a mould offered patches of different nutritional quality grew to them in proportions that gave a balanced diet. These are simple behaviours, but they happen in a single cell with no brain to compute them.',
        },
        {
          heading: 'Worked example: why three towns get a shorter road',
          body:
            'Consider three towns placed at the corners of an equilateral triangle with sides of 100 km. The simplest network joins them with a tree. Two sides of the triangle give a total of 200 km of road.\n\nA shorter tree allows a new junction. For an equilateral triangle, the best meeting point is the Fermat point, where the three roads meet at 120 degrees. Each road from a corner to that point has length 100 divided by the square root of 3, which is about 57.7 km. The total is 3 times 57.7, or about 173.2 km. That is 26.8 km less than 200 km, a saving of 13.4 percent.\n\nSmall networks like this can be checked by hand. For hundreds of points, finding the shortest network is a hard problem called the [[Steiner tree|steiner tree]] problem, and the number of candidate trees grows faster than any easy search can handle. A slime mould does not test every candidate. Its tubes adapt locally to flow, and it settles on a network that is close to short and close to useful. The lesson is not that a mould is a computer. It is that a simple physical rule can find good answers to problems that look hard to plan.',
        },
        {
          heading: 'How clever is clever?',
          body:
            'A slime mould has no neurons, so words like learning, memory and decision are labels used by biologists for behaviour. They are not claims of awareness. The test is operational: a change in behaviour that depends on experience, and that differs from fatigue or sensory adaptation. Habituation after repeated quinine meets that test because it recovers when the stimulus stops and does not transfer to a new stimulus.\n\nThere is also a practical definition in animal behaviour. A change in behaviour counts as learning only if it depends on experience, and if simple explanations like growth, damage or fatigue have been ruled out. The quinine work passes those tests for one kind of learning. It does not show that a mould can form ideas, plan ahead or recognise a person. Keeping the claim small keeps the result strong. In the same way, the maze work shows that a network can solve a routing task, not that the organism knows it has solved one.\n\nIt is also easy to overstate the results. A mould that finds a short path is not planning. A mould that avoids its old trail is following a chemical mark, not remembering a map. Every claim has to say which of those things was measured. The interest of the work is not that slime moulds think like animals. It is that learning-like and network-solving behaviour can be built from simple cell biology, and that simpler organisms than anyone expected can show it.',
        },
        {
          heading: 'From forest floor to lab and back',
          body:
            'Physarum is found on dead leaves and rotting wood, where it moves among bacteria, fungi and plant material. In the lab it eats oat flakes, and its life cycle makes it easy to keep. Its habits make it interesting in several fields. Computer scientists use the flow-adaptation rule as a model for transport and routing networks. Biologists study how a single cell coordinates millions of nuclei and how tubes sense flow. Students use it to watch a cell move and learn without a brain.\n\nIn the forest, plasmodia are not just curiosities. They move through leaf litter and soil feeding on bacteria and fungi, and they move carbon and nutrients along as they spread. They also form a link in food webs between microbes and small animals that eat them. Measuring these effects is difficult because a plasmodium is hard to find when it is small and hard to trace when it is large. That is one reason most studies use lab cultures.\n\nThe slime mould is also a reminder about names. It was called a mould because of its spore-bearing bodies, and it was long taught as a fungus. DNA showed that it is not one. Similar creeping plasmodia exist in other branches of life, as another case of [[convergent evolution|convergent evolution]]: the same way of spreading over a surface and forming spore bodies has arisen more than once. The label slime mould describes a lifestyle, not a single family.',
        },
        {
          heading: 'Open questions',
          body:
            'What actually changes inside a habituated plasmodium? The candidate answers include the state of ion channels, the composition of the fluid and the stiffness of the vein walls, and no experiment has settled the question. How does fusion transfer a learned response, and what molecules carry it? How does a single cell compare two food patches and then grow in the right proportions, with no nerve to do the comparison?\n\nIn nature, almost everything known comes from a few laboratory species in simple conditions. Wild plasmodia live in complex communities, and their role in nutrient cycling is still being measured. Software that borrows the tube-adaptation rule is useful but still modest. The slime mould has shown that a brain is not the only way to solve a problem. How far that idea goes, and where it stops, is the part still open.',
        },
      ],
      connections: [
        'The Biology of Animal Navigation: leaving a mark in the world is one of the simplest ways to remember a route, and ants and other animals use it too.',
        'The Evolution of Eusociality: both show how complex group behaviour can arise without a central planner.',
        'The Origins of Multicellularity: a plasmodium shows how many nuclei can share one cell body, which is one route toward larger life forms.',
      ],
      uncertainty:
        'How a plasmodium stores a habituated response, how learned behaviour passes through cell fusion, how lab results apply to wild slime moulds, and how far network models built on Physarum work in engineering are all open.',
      career: 'Cell biologists, biophysicists, network engineers, computer scientists, ecologists and science teachers.',
      sources: [
        {
          label: 'Nakagaki, Yamada and Toth, Maze-solving by an amoeboid organism (2000)',
          url: 'https://doi.org/10.1038/35035159',
        },
        {
          label: 'Tero et al., Rules for biologically inspired adaptive network design (2010)',
          url: 'https://doi.org/10.1126/science.1177894',
        },
        {
          label: 'Reid et al., Slime mold uses an externalized spatial memory to navigate in complex environments (2012)',
          url: 'https://doi.org/10.1073/pnas.1215037109',
        },
        {
          label: 'Boisseau, Vogel and Dussutour, Habituation in non-neural organisms: evidence from slime moulds (2016)',
          url: 'https://doi.org/10.1098/rspb.2016.0446',
        },
        {
          label: 'Boisseau et al., Direct transfer of learned behaviour via cell fusion in non-neural organisms (2016)',
          url: 'https://doi.org/10.1098/rspb.2016.2382',
        },
        {
          label: 'Saigusa et al., Amoebae anticipate periodic events (2008)',
          url: 'https://doi.org/10.1103/physrevlett.100.018101',
        },
        {
          label: 'Dussutour et al., Amoeboid organism solves complex nutritional challenges (2010)',
          url: 'https://doi.org/10.1073/pnas.0912198107',
        },
      ],
    },
  ],
};
