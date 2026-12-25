export const DEEP_BIOLOGY_AG = {
  id: 'extra-weird-biology-ag',
  title: 'Weird Biology: Slime Moulds Without a Brain',
  intro:
    'A slime mould is a single cell with many nuclei and no nerves. It finds short paths through mazes, leaves a trail that acts as a memory, gets used to harmless chemicals and chooses between food and light. Its behaviour comes from simple physics, chemistry and a surprisingly large genome.',
  topics: [
    {
      id: 'slime-mould-intelligence',
      title: 'Slime Moulds: Clever Without a Brain',
      kicker: 'Weird Biology',
      minutes: 28,
      reviewed: false,
      story:
        'Some time before 2000, a lab in Japan set a puzzle for a slime mould. The researchers cut a maze into a sheet of plastic, put a piece of the organism at one entrance, and placed food at two exits. The organism spread through the passages as a yellow network of veins. Hours later, the veins between the two food points had thinned to a single path, and that path was the shortest one in the maze. The organism was [[Physarum polycephalum|physarum polycephalum]]. It has no brain, no nerves and no muscles. Its whole feeding body is one cell. Yet it solved a problem that robots find hard, and it did so by growing and shrinking its own tubes. This lesson looks at what such a creature can do, how much of it counts as learning, and where the limits lie.',
      sections: [
        {
          heading: 'One cell, many nuclei',
          body:
            'Slime moulds were once grouped with fungi because they form fruiting bodies and release spores. DNA now places the best-known ones, the [[myxomycetes|myxomycete]], in [[Amoebozoa|amoebozoa]], a branch of life closer to animals than to fungi. The group includes the plasmodial slime moulds, and Physarum polycephalum is the lab favourite.\n\nA feeding Physarum is called a [[plasmodium|plasmodium]]. It starts from two tiny amoebae that fuse. The fused cell divides its nucleus many times without splitting its body, and the result is a [[syncytium|syncytium]]: one continuous cell with many nuclei sharing one cytoplasm, the living [[protoplasm|protoplasm]] inside a cell. A plasmodium can cover a petri dish, a leaf or a log, and its veins may stretch across tens of centimetres.\n\nWhen food runs out, the plasmodium forms [[sporangia|sporangium]], small stalked bodies that release spores. When conditions dry up, it can shrink into a hardened resting lump called a [[sclerotium|sclerotium]], a form of [[dormancy|dormancy]] that can last weeks or months. When water returns, the plasmodium comes out again. These stages let one organism be a giant feeding cell, a spore and a resting body at different times.',
        },
        {
          heading: 'A life cycle with several bodies',
          body:
            'Spores are the dispersal stage. A spore that lands in a wet place cracks open and releases a small cell called a [[myxamoeba|myxamoeba]]. The myxamoeba lives as a single cell with one set of chromosomes, feeding on bacteria. In very wet conditions the same cell can grow a pair of flagella and swim as a [[swarm cell|swarm cell]], which helps it reach fresh water. When two compatible cells meet, they fuse and form a cell with two sets of chromosomes. That cell grows by copying its DNA and dividing its nucleus without dividing the body, and the plasmodium is born.\n\nThe switch back is just as striking. When the food supply runs out, the plasmodium stops streaming. The veins turn into small upright stalks, each ending in a sporangium full of spores. The spores form after [[meiosis|meiosis]], the special cell division that halves the chromosome number, so each new spore carries one set of chromosomes again. The same genome therefore runs three kinds of body: single-celled, multinucleate and spore-forming. The genome paper by Schaap and colleagues, published in 2015, notes another unusual trick: the organism switches between open and closed mitosis, so in some stages the nuclear envelope stays intact and in others it breaks down.',
        },
        {
          heading: 'The genome of a brainless cell',
          body:
            'A [[genome|genome]] is the full set of DNA in an organism, and the Physarum genome is a strange one. Schaap and colleagues reported about 31,000 gene loci, a number close to that of many animals. The genome is full of simple and complex repeated sequences, and its coding regions are often interrupted by [[introns|intron]] with a mean length of only about 100 bases. About 31,000 genes in one giant cell means that a great deal of control has to work without a brain.\n\nThe signalling toolkit offers clues. The organism makes wide use of histidine kinase [[two-component systems|two-component system]], a style of signal relay that is common in bacteria. It also uses [[tyrosine kinases|tyrosine kinase]], enzymes that attach phosphate groups to proteins and are more often studied in animals. It carries light-sensing proteins of kinds usually found in plants and bacteria, including [[phytochromes|phytochrome]], [[cryptochromes|cryptochrome]] and phototropin. Light sensing fits the behaviour: plasmodia tend to move away from strong light, and the light-avoidance tests in this lesson make use of it. Schaap and colleagues argue that these features point to a very old branch of the tree of life, with a toolkit that was already rich before animals and plants split.',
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
          heading: 'Short trees or safe loops',
          body:
            'Food is not always in one place. In 2004, Nakagaki and colleagues placed three food sources at the corners of a triangle. The tube network often settled into a short connection close to a [[Steiner tree|steiner tree]]. A second common shape was a cycle, a loop with two routes around it. A cycle costs more tube to build, but it has [[fault tolerance|fault tolerance]]: if one tube is cut, the food patches stay connected by the other side of the loop.\n\nThe researchers found that the network switched between the two shapes, and that with more than three food sources it became a patchwork of short trees and cycles. This is a real trade-off, and it is the same trade-off that engineers face when they design a power grid or a rail line. A cheap network saves material; a loop-rich network survives an accident. The mould does not have a meeting about it. The flow through its tubes sets the balance between building new links and keeping old ones.',
        },
        {
          heading: 'The rule behind the network: widen what carries flow',
          body:
            'The diagrams of mazes and rail maps can make the network look like a plan. In 2007, Tero, Kobayashi and Nakagaki published a mathematical model that removed the need for a plan. The model treats the plasmodium as a network of tubes whose thickness changes over time. A tube thickens when the flow through it rises, and it narrows when the flow falls. The model has a key parameter that sets how strongly tube thickness and flow regulate each other. With different values of that parameter, the network behaves in different ways. At suitable settings it reproduces path finding in a maze.\n\nThe model requires no map and no central controller. It needs only a loop in which flow changes thickness and thickness changes flow. That loop is a [[positive feedback|positive feedback]] loop, and the same kind of loop shapes river channels, blood vessels and road systems. In a river, fast water scours a deeper channel, which carries more water. In a slime mould, a busy tube widens, which lowers its resistance, which brings it more flow.\n\nThe authors were careful. The evidence that tubes thicken with flow was qualitative, and the model was built to test how far that single rule can go. The answer was surprisingly far. Path finding in the maze could be explained by local feedback rather than by a global search.',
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
          heading: 'Choices, trade-offs and the risk of light',
          body:
            'Decisions do not always have a single right answer. In 2010, Tanya Latty and Madeleine Beekman offered plasmodia a choice between two food patches. When both patches were in shade, every plasmodium chose the higher-quality food, whether it had been starved or not. In another trial, the two good things came apart. One patch was shaded and low quality. The other was high quality but exposed to light.\n\nLight is a risk for a plasmodium. It moves away from strong light, and open ground can be dry as well. When light exposure and food quality conflicted, the mould chose the high-quality patch when the quality difference between the patches was large. When the quality difference was small, it chose the shaded, lower-quality patch. The rule is not always pick the best food or always hide. It is a threshold that depends on how much is at stake. A cell with no brain is weighing a benefit against a danger, even if the weighing is done with chemical gradients and tube growth instead of a calculation.',
        },
        {
          heading: 'Worked example: why three towns get a shorter road',
          body:
            'Consider three towns placed at the corners of an equilateral triangle with sides of 100 km. The simplest network joins them with a tree. Two sides of the triangle give a total of 200 km of road.\n\nA shorter tree allows a new junction. For an equilateral triangle, the best meeting point is the [[fermat point|fermat point]], where the three roads meet at 120 degrees. Each road from a corner to that point has length 100 divided by the square root of 3, which is about 57.7 km. The total is 3 times 57.7, or about 173.2 km. That is 26.8 km less than 200 km, a saving of 13.4 percent.\n\nSmall networks like this can be checked by hand. For hundreds of points, finding the shortest network is a hard problem called the Steiner tree problem, and the number of candidate trees grows faster than any easy search can handle. A slime mould does not test every candidate. Its tubes adapt locally to flow, and it settles on a network that is close to short and close to useful. The lesson is not that a mould is a computer. It is that a simple physical rule can find good answers to problems that look hard to plan.',
        },
        {
          heading: 'Worked example: why a wider tube carries more',
          body:
            'A tube is a simple machine for moving fluid. For slow, steady flow in a smooth tube, [[Poiseuille law|poiseuille law]] gives the flow rate as proportional to the fourth power of the radius, when the pressure difference along the tube stays the same. This regime is called [[laminar flow|laminar flow]], in which the fluid moves in smooth layers and does not swirl.\n\nSuppose a vein has radius r and carries a flow Q. If the radius doubles to 2r, the flow capacity becomes 2 to the power 4, or 16 times Q. The volume of fluid held inside the tube, per unit length, rises with the square of the radius, so it becomes 4 times larger. A small widening gives a large gain in transport for a modest rise in volume.\n\nThis arithmetic shows why the plasmodium can improve its network by widening busy tubes instead of adding new ones. It also has a cost. Doubling the radius doubles the wall circumference, so the wall must be maintained over a larger area. The fourth-power gain in flow against a smaller cost in wall and fluid is a good bargain for a vein that is working hard. It is a bad bargain for a narrow tube with little flow, which is why the mould lets unused branches shrink.\n\nThe numbers are for an ideal smooth tube. Real veins are elastic, pulse with contractions and have junctions, so the actual gain differs. The direction of the effect is robust.',
        },
        {
          heading: 'Worked example: diffusion across a cell versus streaming',
          body:
            'A cell that relies on [[diffusion|diffusion]] alone faces a limit. The time t for a molecule to spread a distance x is roughly x squared divided by 2D, where D is the diffusion coefficient. Take D = 1.0 times 10 to the power minus 10 square metres per second, a round value for a small molecule in cytoplasm.\n\nFor x = 1 cm = 0.01 m, x squared is 1.0e-4, so t = 1.0e-4 divided by (2 times 1.0e-10) = 5.0e5 seconds, which is about 5.8 days. For a vein 10 cm long, the distance is 10 times larger, so the time is 100 times larger: about 5.0e7 seconds, or 1.6 years.\n\nStreaming changes the sum. If fluid moves at 1 mm per second, a round figure, it crosses 1 cm in 10 seconds and 10 cm in 100 seconds. Real flow speeds and diffusion rates vary with the molecule and the tube, so these are order-of-magnitude estimates. The point stands: a giant cell cannot run on diffusion, and the streaming system solves a transport problem that grows expensive with size. It also explains why the tube network needs to keep flow moving through every region that matters.',
        },
        {
          heading: 'How clever is clever?',
          body:
            'A slime mould has no neurons, so words like learning, memory and decision are labels used by biologists for behaviour. They are not claims of awareness. The test is operational: a change in behaviour that depends on experience, and that differs from fatigue or sensory adaptation. Habituation after repeated quinine meets that test because it recovers when the stimulus stops and does not transfer to a new stimulus.\n\nThere is also a practical definition in animal behaviour. A change in behaviour counts as learning only if it depends on experience, and if simple explanations like growth, damage or fatigue have been ruled out. The quinine work passes those tests for one kind of learning. It does not show that a mould can form ideas, plan ahead or recognise a person. Keeping the claim small keeps the result strong. In the same way, the maze work shows that a network can solve a routing task, not that the organism knows it has solved one.\n\nIt is also easy to overstate the results. A mould that finds a short path is not planning. A mould that avoids its old trail is following a chemical mark, not remembering a map. Every claim has to say which of those things was measured. It is fair to ask what the labels add. In the mazes, the network\'s success can be reproduced by a model in which tubes simply widen with flow. In the quinine test, the change in behaviour needs an internal state, because the mould reacts differently after experience. The debate is not about whether Physarum is a person. It is about which behaviours need a memory and which fall out of the physics of a growing tube network.',
        },
        {
          heading: 'The other slime moulds',
          body:
            'The word slime mould covers more than one kind of life. Physarum is a plasmodial slime mould. [[Cellular slime moulds|cellular slime mould]], such as [[Dictyostelium discoideum|dictyostelium discoideum]], are different. Each cell lives alone as an amoeba until food runs short, when 10,000 to 100,000 cells gather into a moving group called a slug and then form a stalk with a ball of spores at the top. The cells do not fuse into one body. They cooperate while keeping their own membranes.\n\nThe cooperation is not perfectly peaceful. In the slug, the front 20 percent of cells form a dead stalk that lifts the rest, and the cells behind become spores. When Strassmann, Zhu and Queller studied wild strains in 2000, they found that different clones mix into chimeras, and in half of those mixtures one clone cheated: it contributed fewer cells to the stalk and more to the spores. Because a Physarum plasmodium grows from a single fused cell, all its nuclei are copies of one genotype, so this kind of genetic cheating inside the body has little room to arise. Two slime moulds, two solutions to the problem of building a spore-bearing body.',
        },
        {
          heading: 'Slime moulds in the wider world',
          body:
            'Physarum is famous, but it is one species among many. The myxomycetes include just over 1,000 species that can be recognised by their form, and about 10 to 15 new species have been described each year over the last 50 years. Many records rest on the shape of the sporangium and the spores, and recent descriptions add DNA sequence data to confirm the limits of a species.\n\nThe group lives in many places. Forest workers find myxomycetes on dead wood, fallen leaves, bark and soil. About 10 percent of the species are [[fimicolous|fimicolous]], meaning that they live on dung, where they cycle organic matter and energy passed out by herbivorous animals. One study of dung from the Pampa biome of Brazil added new records for South America, which shows how incomplete the map still is.\n\nA group of organisms that is easy to grow in a lab but hard to find in the field is a strange combination. It explains why the number of species and their ranges are still being worked out. For the student, the practical lesson is that slime mould is a common name for a varied group. A laboratory result from Physarum needs to be tested in other species before it becomes a general rule.',
        },
        {
          heading: 'Slime moulds as computers and sensors',
          body:
            'Plasmodia have become a small but active branch of [[biocomputing|biocomputing]]: the use of living cells or organisms to sense, route or compute something. In 2015, Andrew Adamatzky edited a book called Atlas of Physarum Computing, which collected laboratory work on slime mould gates, roads and sensors.\n\nThe phrase may sound like science fiction, but the studies are plain. A plasmodium is placed in a shaped field with food, light or a chemical, and its tubes grow into a pattern that is read as an answer. In the path-finding tests the answer is a route. In the network tests the answer is a set of connections with low cost and useful fault tolerance. In the choice tests the answer is which patch was reached, or how quickly the mould learned to cross a harmless barrier.\n\nThe results are real, but they come with limits. A plasmodium works slowly compared with an electronic computer. Its answer varies from trial to trial, and the same mould can behave differently depending on age, temperature and food supply. Reading the answer takes a microscope or a camera. The value of the work is not that a slime mould will replace a laptop. It is that a simple physical system can produce solutions that look planned. Studying how it does so gives ideas for network design, soft materials and robot control. The book is a snapshot of a small field with big questions about how far simple rules can go.',
        },
        {
          heading: 'From forest floor to lab and back',
          body:
            'Physarum is found on dead leaves and rotting wood, where it moves among bacteria, fungi and plant material. In the lab it eats oat flakes, and its life cycle makes it easy to keep. Its habits make it interesting in several fields. Computer scientists use the flow-adaptation rule as a model for transport and routing networks. Biologists study how a single cell coordinates millions of nuclei and how tubes sense flow. Students use it to watch a cell move and learn without a brain.\n\nIn the forest, plasmodia are not just curiosities. They move through leaf litter and soil feeding on bacteria and fungi, and they move carbon and nutrients along as they spread. They also form a link in food webs between microbes and small animals that eat them. Measuring these effects is difficult because a plasmodium is hard to find when it is small and hard to trace when it is large. That is one reason most studies use lab cultures.\n\nThe slime mould is also a reminder about names. It was called a mould because of its spore-bearing bodies, and it was long taught as a fungus. DNA showed that it is not one. Similar creeping plasmodia exist in other branches of life, as another case of [[convergent evolution|convergent evolution]]: the same way of spreading over a surface and forming spore bodies has arisen more than once. The label slime mould describes a lifestyle, not a single family.',
        },
        {
          heading: 'Open questions',
          body:
            'What actually changes inside a habituated plasmodium? The candidate answers include the state of ion channels, the composition of the fluid and the stiffness of the vein walls, and no experiment has settled the question. How does fusion transfer a learned response, and what molecules carry it? How does a single cell compare two food patches and then grow in the right proportions, with no nerve to do the comparison?\n\nHow does the plasmodium choose between a short tree and a safe loop, and what sets the tipping point? The 2004 work showed the two shapes exist, not the full rule behind the switch. Another open question is what the large genome does in a body with no brain. About 31,000 gene loci include many photoreceptors and signalling proteins, and their jobs in the plasmodium are still being mapped.\n\nIn nature, almost everything known comes from a few laboratory species in simple conditions. Wild plasmodia live in complex communities, and their role in nutrient cycling is still being measured. Software that borrows the tube-adaptation rule is useful but still modest. The slime mould has shown that a brain is not the only way to solve a problem. How far that idea goes, and where it stops, is the part still open.\n\nTaxonomy is an open job too. With just over 1,000 recognised myxomycete species and a steady stream of new descriptions, the family tree of the group is still being built and tied to DNA data. Until more species are sampled, it will be hard to say whether the learning-like behaviours seen in Physarum are common across the group or rare special cases.',
        },
      ],
      connections: [
        'The Biology of Animal Navigation: leaving a mark in the world is one of the simplest ways to remember a route, and ants and other animals use it too.',
        'The Evolution of Eusociality: both show how complex group behaviour can arise without a central planner, and cellular slime moulds add a case of cheating inside a cooperative body.',
        'The Origins of Multicellularity: a plasmodium shows how many nuclei can share one cell body, which is one route toward larger life forms.',
      ],
      uncertainty:
        'How a plasmodium stores a habituated response, how learned behaviour passes through cell fusion, how lab results apply to wild slime moulds, what sets the choice between short trees and safe loops, and how far network models built on Physarum work in engineering are all open.',
      career: 'Cell biologists, biophysicists, network engineers, computer scientists, ecologists and science teachers.',
      sources: [
        {
          label: 'Nakagaki, Yamada and Toth, Maze-solving by an amoeboid organism (2000)',
          url: 'https://doi.org/10.1038/35035159',
        },
        {
          label: 'Nakagaki et al., Obtaining multiple separate food sources: behavioural intelligence in the Physarum plasmodium (2004)',
          url: 'https://doi.org/10.1098/rspb.2004.2856',
        },
        {
          label: 'Saigusa et al., Amoebae anticipate periodic events (2008)',
          url: 'https://doi.org/10.1103/physrevlett.100.018101',
        },
        {
          label: 'Latty and Beekman, Food quality and the risk of light exposure affect patch-choice decisions in the slime mold Physarum polycephalum (2010)',
          url: 'https://doi.org/10.1890/09-0358.1',
        },
        {
          label: 'Tero, Kobayashi and Nakagaki, A mathematical model for adaptive transport network in path finding by true slime mold (2007)',
          url: 'https://doi.org/10.1016/j.jtbi.2006.07.015',
        },
        {
          label: 'Tero et al., Rules for biologically inspired adaptive network design (2010)',
          url: 'https://doi.org/10.1126/science.1177894',
        },
        {
          label: 'Dussutour et al., Amoeboid organism solves complex nutritional challenges (2010)',
          url: 'https://doi.org/10.1073/pnas.0912198107',
        },
        {
          label: 'Reid et al., Slime mold uses an externalized spatial memory to navigate in complex environments (2012)',
          url: 'https://doi.org/10.1073/pnas.1215037109',
        },
        {
          label: 'Schaap et al., The Physarum polycephalum genome reveals extensive use of prokaryotic two-component and metazoan-type tyrosine kinase signaling (2015)',
          url: 'https://doi.org/10.1093/gbe/evv237',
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
          label: 'Strassmann, Zhu and Queller, Altruism and social cheating in the social amoeba Dictyostelium discoideum (2000)',
          url: 'https://doi.org/10.1038/35050087',
        },
        {
          label: 'Adamatzky (ed.), Atlas of Physarum Computing (2015)',
          url: 'https://doi.org/10.1142/9576',
        },
        {
          label: 'Schnittler et al., Species descriptions in myxomycetes: can we settle on rules for good taxonomic practice? (2025)',
          url: 'https://doi.org/10.3897/imafungus.16.141199',
        },
        {
          label: 'Velloso et al., New records of fimicolous myxomycetes for the Pampa biome, Brazil (2026)',
          url: 'https://doi.org/10.1038/s41598-026-40744-8',
        },
      ],
    },
  ],
};
