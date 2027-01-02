import { BIOLOGY_VIRUSES } from './lessonViruses';
import { BIOLOGY_HEREDITY } from './lessonHeredity';
import { BIOLOGY_MUTATIONS } from './lessonMutations';
import { BIOLOGY_GENETIC_DISORDERS } from './lessonGeneticDisorders';
import { BIOLOGY_GENOMICS } from './lessonGenomics';
import { BIOLOGY_BACTERIA } from './lessonBacteria';
import { BIOLOGY_FUNGI } from './lessonFungi';
import { BIOLOGY_PROTOZOA } from './lessonProtozoa';
import { BIOLOGY_PLANT_STRUCTURE } from './lessonPlantStructure';
import { BIOLOGY_PLANT_PHYSIOLOGY } from './lessonPlantPhysiology';
import { BIOLOGY_REPRODUCTION } from './lessonReproduction';
import { BIOLOGY_PLANT_EVOLUTION } from './lessonPlantEvolution';
import { BIOLOGY_ANIMAL_ANATOMY } from './lessonAnimalAnatomy';
import { BIOLOGY_ANIMAL_PHYSIOLOGY } from './lessonAnimalPhysiology';
import { BIOLOGY_ANIMAL_BEHAVIOUR } from './lessonAnimalBehaviour';
import { HUMAN_ANATOMY } from './lessonHumanAnatomy';
import { HUMAN_PHYSIOLOGY } from './lessonHumanPhysiology';
import { HUMAN_NERVOUS_SYSTEM } from './lessonNervousSystem';
import { HUMAN_CIRCULATORY_SYSTEM } from './lessonCirculatorySystem';
import { HUMAN_RESPIRATORY_SYSTEM } from './lessonRespiratorySystem';
import { HUMAN_DIGESTIVE_SYSTEM } from './lessonDigestiveSystem';
import { HUMAN_ENDOCRINE_SYSTEM } from './lessonEndocrineSystem';
import { BIOLOGY_ECOSYSTEMS } from './lessonEcosystems';
import { BIOLOGY_FOOD_CHAINS } from './lessonFoodChains';
import { BIOLOGY_BIODIVERSITY } from './lessonBiodiversity';
import { BIOLOGY_CONSERVATION } from './lessonConservation';
import { BIOLOGY_NATURAL_SELECTION } from './lessonNaturalSelection';
import { BIOLOGY_ADAPTATION } from './lessonAdaptation';
import { BIOLOGY_SPECIATION } from './lessonSpeciation';
import { BIOLOGY_CELL_STRUCTURE } from './lessonCellStructure';
import { BIOLOGY_ORGANELLES } from './lessonOrganelles';
import { BIOLOGY_CELL_DIVISION } from './lessonCellDivision';
import { BIOLOGY_CELL_SIGNALING } from './lessonCellSignaling';
import { BIOLOGY_DNA } from './lessonDNA';
import { BIOLOGY_RNA } from './lessonRNA';
import { BIOLOGY_GENE_EXPRESSION } from './lessonGeneExpression';
import { BIOLOGY_PROTEIN_SYNTHESIS } from './lessonProteinSynthesis';
import { BIOLOGY_IMMUNOLOGY } from './lessonImmunology';
import { BIOLOGY_NEUROSCIENCE } from './lessonNeuroscience';
import { BIOLOGY_MARINE_BIOLOGY } from './lessonMarineBiology';
import { BIOLOGY_BIOTECHNOLOGY } from './lessonBiotechnology';
import { BIOLOGY_BIOINFORMATICS } from './lessonBioinformatics';
import { BIOLOGY_GENETICS_GENOMICS } from './lessonGeneticsGenomics';
/**
 * Biology curriculum for VELORA.
 *
 * The second subject outside the original three, written after the Chemistry
 * batch. Like chemistry, the Atlas files these topics under Science > Biology
 * while the field-to-subject map points science at physics, so without the
 * discipline map in atlasResolution.ts every one of these eight lessons would
 * have been reported unwritten with the content sitting in this file.
 *
 * Scope of this batch: the first two Atlas modules, Cell Biology and Molecular
 * Biology, in the order the Atlas lists them. The remaining eight modules
 * (Genetics, Microbiology, Botany, Zoology, Human Biology, Ecology, Evolution,
 * Specialized Fields) are listed here as topic stubs and nothing more. They
 * have no story, sections or sources, and the resolver only indexes topics that
 * carry lesson content, so the Atlas reports every one of them as unwritten
 * rather than opening a reader that has nothing to read.
 */
export const BIOLOGY_CURRICULUM = {
  name: 'Biology',
  description: 'How matter that copies itself builds cells, tissues and histories.',
  modules: [
    { id: 'cell-biology', title: 'Cell biology', intro: 'What a cell is, what is inside one, and how one becomes two.', topics: [
      { id: 'cell-structure', title: 'Cell Structure', kicker: 'The smallest thing that is unambiguously alive', minutes: 15,
        story: 'Robert Hooke pointed a microscope at a thin slice of cork in 1665 and saw rows of empty boxes, which he called cells because they looked like the rooms monks slept in. They were dead walls. It took another two centuries to work out that the living thing is what used to be inside those walls, and that everything alive, from a bacterium to an oak to a person, is made of one or more of those units.', 
        sections: [
          { heading: 'Two centuries from seeing to understanding', body: 'Antonie van Leeuwenhoek saw living cells in pond water in the 1670s, but the connection between cells and organisms was not made until 1838, when Matthias Schleiden argued that plants are made of cells and Theodor Schwann extended the claim to animals the following year. Rudolf Virchow added the part that matters most in 1855: every cell comes from an existing cell, "omnis cellula e cellula". That is why a cut heals by division rather than by spontaneous generation of new tissue.' },
          { heading: 'Two architectures, one boundary', body: 'A bacterial cell is typically 1 to 2 micrometres across and has no internal membranes: its DNA sits in a region called the nucleoid, and its ribosomes float in the cytoplasm. A human cell is typically 10 to 100 micrometres across and keeps its DNA inside a nucleus. Both, without exception, are wrapped in a lipid bilayer about 5 nanometres thick, and both run the same chemistry. The smallest free-living cell known, Mycoplasma genitalium, is about 0.2 micrometres across and carries roughly 500 genes, about one five-hundredth of a human\'s, which is close to the lower limit for a cell that can still make its own living.' },
          { heading: 'Why membranes, and not walls', body: 'A membrane is two layers of phospholipid with their water-loving heads facing out and their tails inward, which assembles itself in water with no machinery. Proteins sit in it and control what passes. That selectivity is what makes a cell a cell: it holds a chemical mixture far from equilibrium with its surroundings, and it can only do that by controlling the border. A dead cell is one whose membrane has stopped doing that, which is why a dye that cannot cross an intact membrane is the standard laboratory test for whether a cell is alive.' },
          { heading: 'Scale, and the reason for it', body: 'A cell cannot simply grow larger, because its volume rises with the cube of its length while its surface area rises with the square, so the membrane cannot keep up with the chemistry inside it. That is why large organisms are made of many small cells rather than one big one, and why an egg cell (about 0.1 millimetres, the largest human cell) is a special case that has to be provisioned rather than fed. The same arithmetic is why the biggest single cells on Earth are the ones with the least demanding metabolism: a nerve cell reaches a metre by being very thin.' },
          { heading: 'The one idea', body: 'A cell is a bag of chemistry that keeps itself far from equilibrium by controlling its border, and everything alive is made of one or more of these units.' },
          { heading: 'Worked example', body: 'A human red blood cell is about 7 micrometres across and has no nucleus, so it cannot divide or make new proteins. It lives for about 120 days, then is cleared by the spleen. Its entire job is to carry oxygen, and it carries roughly 270 million haemoglobin molecules to do it.' },
          { heading: 'Common mistake', body: 'People picture a cell as a bag of water with bits floating in it. It is not: the cytoplasm is a crowded gel, and a typical protein diffuses only a few micrometres per second, so chemistry inside a cell is organised by position, not by mixing.' },
          { heading: 'Remember it', body: 'Cells are small because surface area scales as the square and volume as the cube. Three checks: (1) Why can a cell not simply grow to the size of a marble? (2) What did Virchow add in 1855, and why does it matter for healing? (3) Explain to a friend why a membrane, and not a wall, is what makes something alive.' }
        ], connections: ['Organelles are the internal compartments the next lesson opens up.', 'Cell division is how the "every cell from a cell" rule is carried out.', 'Membranes are the reason signalling has anything to cross.'], 
        uncertainty: 'How the first cells formed is unresolved in detail. Lipid vesicles that grow and divide without any genes have been made in the laboratory, and RNA can copy itself under carefully chosen conditions, but a single continuous story from chemistry to a cell has not been demonstrated. The claim is that it happened, not that we can yet retrace it.', 
        career: 'Cell and tissue culture, clinical pathology, microbiology, and any work in regenerative medicine that has to keep cells alive outside a body.', 
        sources: [
          { label: 'OpenStax Biology 2e, 4.1 Studying Cells', url: 'https://openstax.org/books/biology-2e/pages/4-1-studying-cells' },
          { label: 'OpenStax Biology 2e, 4.3 Eukaryotic Cells', url: 'https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells' },
          { label: 'Wikipedia, "Cell theory" (Schleiden, Schwann, Virchow)', url: 'https://en.wikipedia.org/wiki/Cell_theory' }
        ]
      },
      { id: 'organelles', title: 'Organelles', kicker: 'Two of them used to be bacteria, and the evidence is in their DNA', minutes: 15,
        story: 'A eukaryotic cell is a set of compartments with different chemistries running at once. The lysosome is acidic enough to dissolve a bacterium, and two micrometres away the cytosol is at neutral pH and would be destroyed by that acidity. Compartmentalisation is not decoration: it is what lets incompatible reactions share one cell.', 
        sections: [
          { heading: 'The compartments and their jobs', body: 'The nucleus holds the chromosomes and is where RNA is made. The endoplasmic reticulum is a folded membrane network where proteins are assembled and folded, and the smooth version makes lipids. The Golgi apparatus, described by Camillo Golgi in 1898, packages and addresses proteins for delivery, and it is the reason a cell can secrete a hormone on demand rather than leaking it. Lysosomes, identified by Christian de Duve in 1955, contain about sixty hydrolytic enzymes at pH near 5, acidic enough to dissolve a bacterium but safe for the cell because the enzymes are inactive at the neutral pH outside. Mitochondria make ATP by burning sugar with oxygen; chloroplasts, in plants and algae, run photosynthesis, which is essentially the same chemistry in reverse.' },
          { heading: 'Mitochondria were free-living bacteria', body: 'Lynn Margulis argued in 1967 that mitochondria and chloroplasts descend from bacteria that were engulfed and kept. The evidence is unusually direct: mitochondria have their own circular DNA, their own ribosomes that look bacterial, and they divide on their own schedule rather than with the cell. Their DNA in humans is 16,569 base pairs and is inherited only from the mother, which is why it is used to trace maternal lineages back tens of thousands of years.' },
          { heading: 'The energy numbers', body: 'A typical human cell holds a few hundred to a couple of thousand mitochondria, and each has folded inner membranes called cristae that multiply its surface area for the electron transport chain. The chain moves electrons through four protein complexes and uses the energy to pump protons, and ATP synthase then lets them back through to make ATP. The gradient across the inner membrane is roughly 150 to 180 millivolts, and a working heart cell turns over its entire ATP supply in seconds.' },
          { heading: 'What a diagram leaves out', body: 'The textbook picture of labelled blobs floating in space is wrong in a way that changes what you can infer. The organelles touch, exchange material and signal to each other: mitochondria contact the endoplasmic reticulum at specific junctions, and the Golgi is fed continuously by vesicles rather than sitting still. The cell is closer to a dense, constantly moving factory floor than to a museum display, and the number of contacts is now measurable rather than metaphorical.' },
          { heading: 'The one idea', body: 'A eukaryotic cell is a set of compartments with different chemistries running at once, and two of those compartments used to be free-living bacteria.' },
          { heading: 'Worked example', body: 'A human mitochondrion is about 0.5 to 1 micrometre long and holds its own circular DNA of 16,569 base pairs. That genome codes for 13 proteins, all of them parts of the electron transport chain, which is why a cell cannot survive without its mitochondria even though the mitochondria cannot survive without the cell.' },
          { heading: 'Common mistake', body: 'People picture organelles as labelled blobs floating in space. They are not: they touch, exchange material and signal to one another, and the cell is closer to a dense factory floor than to a museum display.' },
          { heading: 'Remember it', body: 'Compartments let incompatible chemistry share one cell. Three checks: (1) Why do mitochondria have their own DNA? (2) What does the Golgi apparatus actually do? (3) Explain to a friend why lysosomes do not digest the cell that makes them.' }
        ], connections: ['The endosymbiotic story is evolution happening inside a cell.', 'ATP from mitochondria is the currency every other lesson spends.', 'Protein synthesis starts in the cytosol and finishes in the ER.'], 
        uncertainty: 'How many endosymbiotic events there were is still argued. The origin of the chloroplast is reasonably settled, but the origin of the mitochondrion and whether other organelles (the nucleus among them) also came from engulfed cells are live questions, and the answer bears on how eukaryotic complexity arose at all.', 
        career: 'Metabolic and mitochondrial disease diagnosis, drug targeting to specific compartments, and biotechnology that engineers chloroplasts or yeast organelles.', 
        sources: [
          { label: 'OpenStax Biology 2e, 4.4 The Endomembrane System and Proteins', url: 'https://openstax.org/books/biology-2e/pages/4-4-the-endomembrane-system-and-proteins' },
          { label: 'Wikipedia, "Organelle" (the compartments and their functions)', url: 'https://en.wikipedia.org/wiki/Organelle' },
          { label: 'Wikipedia, "Endosymbiont" (Margulis, 1967, and the genetic evidence)', url: 'https://en.wikipedia.org/wiki/Endosymbiont' }
        ]
      },
      { id: "cell-division", title: "Cell Division", kicker: "Fitting two metres of DNA into a cell, then copying it without a tangle", minutes: 20,
        story: "If you laid out all the DNA from one human cell end to end, it would stretch about two metres. Its width is only about two nanometres. The cell itself is roughly ten micrometres across: about 100,000 cells would fit in a line one metre long. So the cell’s nucleus must pack two metres of thread into a space far smaller than the eye can see, while keeping the genes readable and ready to copy. During every division, that packed library is duplicated and then pulled apart so that each daughter cell gets one complete set. Most of the machinery in a dividing cell exists not to make copying fast but to make it accurate. The OpenStax textbook describes the result as an orderly sequence that produces two genetically identical daughter cells. When the accuracy fails, the consequence can be cancer.",
        sections: [
          { heading: "Packing the library", body: "A cell’s complete DNA is its [[genome]]. In prokaryotes, such as bacteria, the genome is usually a single circular DNA molecule in a region called the nucleoid, and many bacteria also carry small rings called plasmids. In eukaryotes, the genome is split into several linear [[chromosomes|chromosome]] inside the nucleus. Human body cells have 46 chromosomes in 23 pairs: 23 from each biological parent. Human gametes, sperm and eggs, have 23 chromosomes each. A cell with two sets is [[diploid]]; a cell with one set is [[haploid]].\n\nThe DNA does not float loose in the nucleus. It wraps around cores of eight histone proteins to form bead-like [[nucleosomes|nucleosome]], making [[chromatin]]. This first level makes the DNA about seven times shorter than the bare double helix. Nucleosomes coil into a 30-nanometre fibre, which makes the chromosome about 50 times shorter than the extended form. Further proteins pack the chromatin into loops and higher-order structures, while keeping each chromosome in its own region of the nucleus. During cell division, the chromosomes become far more compact, reaching their most condensed state at metaphase." },
          { heading: "The cycle: grow, copy, check, divide", body: "A dividing human cell runs a cycle of roughly 24 hours: about 11 hours of G1 growth, 8 hours of S phase copying DNA, 4 hours of G2 checking, and about an hour of mitosis. The [[cell cycle]] has two main phases. [[Interphase]] is the long preparation: the cell grows and copies its DNA. The mitotic phase separates the copied DNA and the cytoplasm. Interphase is divided into G1, S and G2. In G1 the cell accumulates the building blocks of DNA and proteins and stores energy. In S phase the DNA is replicated, producing pairs of sister [[chromatids|chromatid]] joined at the [[centromere]]; the centrosome is duplicated too. In G2 the cell replenishes energy, makes proteins needed for chromosome movement and dismantles parts of its cytoskeleton.\n\nNot every cell keeps cycling. Some leave the cycle and enter G0, a quiescent state. They may stay there temporarily until conditions improve, or permanently. OpenStax notes that mature cardiac muscle cells and nerve cells rarely or never divide. Other cells, such as some gut lining cells, divide frequently. The same difference explains why a cut heals quickly in some tissues and slowly in others, and why damage to heart muscle or nerves is so hard to repair." },
          { heading: "Mitosis in five moving stages", body: "Mitosis, or nuclear division, is divided into prophase, prometaphase, metaphase, anaphase and telophase. These are not fully separate boxes; except for the metaphase-to-anaphase transition, the process is continuous.\n\nIn prophase, chromosomes condense and become visible. The nuclear envelope begins to break down, the nucleolus disappears, centrosomes move toward opposite poles and [[spindle]] microtubules extend between them. In prometaphase, the nuclear envelope fragments further, chromosomes condense more, and a [[kinetochore]] forms at the centromere of each sister chromatid. Spindle microtubules attach to the kinetochores. In metaphase, chromosomes line up on the metaphase plate midway between the poles. Each sister chromatid is attached to a spindle fibre from the opposite pole. In anaphase, cohesin proteins break down and sister chromatids separate. Now each chromatid is called a chromosome, and it is pulled toward its pole. In telophase, chromosomes reach the poles, decondense, and new nuclear envelopes form around them.\n\nAfter nuclear division comes [[cytokinesis]], the separation of the cytoplasm. In animal cells, a contractile ring of actin filaments forms inside the membrane and pulls the cell inward, making a cleavage furrow. In plant cells, Golgi vesicles gather at the metaphase plate and build a cell plate, which grows outward into a new cell wall. The result is two daughter cells, each with the same chromosome number as the parent." },
          { heading: "Checkpoints: the cell’s quality control", body: "A cell does not divide just because it can. Growth factors, receptors, signal transducers and transcription factors carry stimulatory and inhibitory messages. Encyclopaedia Britannica describes four steps by which a growth factor signal reaches the nucleus and turns on genes for cell division. But the more important safety feature is the set of [[checkpoints|checkpoint]].\n\nThe G1/S checkpoint checks for DNA damage before the cell copies its genome. The G2/M checkpoint checks DNA after copying. The spindle assembly checkpoint monitors the attachment of chromosomes to spindle fibres during metaphase. If damage or misalignment is detected, the cell can be forced into [[apoptosis]], programmed cell death. This is a sensible bargain: better to lose one damaged cell than to pass its errors to two daughters. The p53 protein helps detect DNA abnormalities at the G1 checkpoint. If p53 is mutated, damaged cells can bypass the checkpoint and escape apoptosis, allowing cancer-causing mutations to accumulate. Britannica notes that the genes and proteins that control the cycle can be sabotaged, leading to malignant transformation." },
          { heading: "Mitosis, meiosis and bacterial division are not the same", body: "[[Mitosis]] produces two genetically identical daughter cells and is used for growth, repair and asexual reproduction. [[Meiosis]] produces four sex cells, each with half the parent cell’s chromosome number, and is needed for sexual reproduction. A human diploid cell has 46 chromosomes; meiosis produces haploid gametes with 23. Fertilisation then restores 46. The independent assortment of 23 pairs gives 2^23, about 8.4 million, combinations before any crossing over is counted.\n\nProkaryotes do not use mitosis. They divide by [[binary fission]]: the circular chromosome is copied and the cell splits. Bacteria can also exchange small DNA loops called plasmids, which is one way antibiotic resistance spreads through a bacterial population. The cell cycle is thus not one universal process. It is a family of mechanisms for copying and separating genetic material, with different versions for bacteria, animals, plants and sex cells." },
          { heading: "Chromosome arithmetic through one division", body: "Start with one human body cell. Before replication it has 46 chromosomes, each consisting of one DNA molecule. During S phase, each chromosome is copied, so the cell has 46 chromosomes but each now has two identical sister chromatids: 92 chromatids in total. The chromosome number has not doubled, because the two chromatids are still joined at the centromere and count as one chromosome.\n\nAt anaphase, cohesin breaks down and the sister chromatids separate. Each chromatid is now called a chromosome, so the single cell temporarily contains 92 chromosomes. Then cytokinesis divides the cell in two. Each daughter receives 46 chromosomes, one set from each parent, identical to the original cell. The arithmetic looks like bookkeeping, but it is the whole point of the spindle checkpoint: if one chromatid is pulled to the wrong pole, one daughter will have 45 or 47 chromosomes after division. Trisomy 21, an extra copy of chromosome 21, is the commonest viable example and the cause of Down syndrome; it occurs in roughly one in 700 births and the risk rises steeply with maternal age. HeLa cells, taken from Henrietta Lacks in 1951 without her knowledge or consent, are descendants of one cervical tumour and have been used in research ever since. The OpenStax introduction gives another picture: a sea urchin zygote divides into two cells, then four, eight and sixteen after four rounds. After many more rounds, a single fertilised cell becomes a complex animal." },
          { heading: "Counting cells to estimate the clock", body: "A simple classroom experiment shows how scientists estimate the length of each cell-cycle stage. Look at a tissue sample under a microscope and count 100 cells, recording which stage each one is in. Because a cell is more likely to be caught in a longer stage than a shorter one, the percentage of cells in each stage estimates the share of time the cycle spends there. OpenStax sets out exactly this method using a 24-hour cell cycle.\n\nSuppose 90 of the 100 cells are in interphase, 4 are in prophase, 2 are in metaphase, 2 are in anaphase and 2 are in telophase or cytokinesis. Multiply each percentage by 24 hours. Interphase would take about 21.6 hours; prophase about 0.96 hours, or 58 minutes; metaphase, anaphase and telophase or cytokinesis about 29 minutes each. The numbers are estimates, not stopwatch readings, because the stages are not perfectly discrete and the sample may be biased. Still, the arithmetic makes the main point visible: most of the cycle is preparation, not the dramatic separation of chromosomes. It also explains why most cells in a microscope field are not caught in mitosis. A dividing cell is briefly in the act; a growing cell is there for hours." },
          { heading: "Questions the cell cycle still poses", body: "The stages of mitosis and the main checkpoints are well described, but many open questions remain. How does a cell decide to stop dividing and enter G0? What signals make some tissues regenerate and others scar? Why do some cancer cells escape checkpoints while others respond to treatment? How is the three-dimensional organisation of the nucleus maintained as chromosomes are copied and moved?\n\nThe history is also recent enough to notice how much was unknown not long ago. Britannica records that the idea of the cell cycle as distinct phases was introduced in 1953 by Alma Howard and Stephen Pelc. The master regulators were described later by Leland Hartwell, Tim Hunt and Paul Nurse, who shared the 2001 Nobel Prize in Physiology or Medicine. Understanding the cell cycle is one of the clearest examples of how basic cell biology becomes medicine. The same machinery that makes life possible is also a target in cancer therapy." },
        ],
        connections: ["Genetics: chromosome behaviour during division explains how traits pass from parents to offspring.", "Medicine: failures in cell-cycle control are central to cancer, and many cancer drugs target dividing cells.", "Development: a single zygote becomes a whole organism through repeated, regulated cell division.", "Evolution: meiosis and sexual reproduction create genetic variation, while binary fission and plasmid exchange help bacteria adapt quickly."],
        uncertainty: "The mechanics of mitosis and the main cell-cycle checkpoints are well established. The signals that decide when cells divide, stop or die, and the reasons some damaged cells escape apoptosis, remain active areas of research.",
        career: "Cell biologists, geneticists, cancer researchers, doctors and biomedical engineers all work with cell division. The skills range from microscopy and lab experiments to genetics and clinical trials.",
        sources: [
          { label: "Encyclopaedia Britannica, \"Cell cycle\"", url: "https://www.britannica.com/science/cell-cycle" },
          { label: "Encyclopaedia Britannica, \"Mitosis\"", url: "https://www.britannica.com/science/mitosis" },
          { label: "OpenStax, Biology 2e, \"10.1 Cell Division\"", url: "https://openstax.org/books/biology-2e/pages/10-1-cell-division" },
          { label: "OpenStax, Biology 2e, \"10.2 The Cell Cycle\"", url: "https://openstax.org/books/biology-2e/pages/10-2-the-cell-cycle" },
          { label: "Wikipedia, \"HeLa\" (Henrietta Lacks, 1951, and the consent dispute)", url: "https://en.wikipedia.org/wiki/HeLa" },
        ] },
      { id: 'cell-signaling', title: 'Cell Signaling', kicker: 'A molecule arrives, and the cell changes what it is doing', minutes: 14,
        story: 'Adrenaline reaches the heart within seconds and makes it beat harder. The molecule itself does almost nothing; it binds one receptor on the outside of a cell and is then gone. Everything that follows is the cell talking to itself, and the amplification in that chain is why one molecule can produce a visible response.', 
        sections: [
          { heading: 'Three ways to send a message', body: 'A cell can signal to itself (autocrine), to its neighbours (paracrine), or into the bloodstream to reach distant tissue (endocrine). Neurotransmitters are a fourth case, released across a gap of about 20 nanometres and cleared within milliseconds, which is why a nerve signal is fast and a hormone is slow. The chemistry is the same in all four; what differs is the distance and the speed of removal, which is what sets how long the signal lasts.' },
          { heading: 'Receptors, and the second messenger', body: 'A water-soluble hormone cannot cross a lipid membrane, so it binds a receptor on the surface and the receptor passes the message inward, which is why the message has to be relayed rather than delivered. Earl Sutherland described the first such relay in 1957: adrenaline binds a receptor, the receptor activates an enzyme, and the enzyme converts ATP into cyclic AMP, which then switches on the next protein in the chain. Cyclic AMP is a second messenger, and because one receptor can activate many enzyme molecules, the signal is amplified at every step. Think of the receptor as a doorman: the hormone cannot cross a membrane, so it tells the doorman at the door, and the doorman starts a chain inside in which every link tells several others. That chain is why a few molecules at the surface can move a mountain of glucose in the liver. The amplification is the point: a handful of adrenaline molecules can end up mobilising a million glucose units or more, which is why a tiny signal can produce a whole-body response.' },
          { heading: 'Switches that are chemical, not mechanical', body: 'Most of the relay works by adding or removing phosphate groups. A kinase attaches a phosphate to a protein and a phosphatase removes it, and each such change flips a protein between active and inactive. The largest family, the G-protein-coupled receptors, has around 800 members in humans and is the target of roughly a third of all prescription drugs, from beta blockers to antihistamines. The 2012 Nobel Prize in Chemistry went to Robert Lefkowitz and Brian Kobilka for working out how those receptors look and behave.' },
          { heading: 'Nitric oxide, the exception that proved useful', body: 'In the 1980s it turned out that a gas can be a signalling molecule. Nitric oxide is produced in blood vessel walls, diffuses into the smooth muscle beside it, and relaxes it, which widens the vessel. Robert Furchgott, Louis Ignarro and Ferid Murad shared the 1998 Nobel Prize for the discovery, and it explained why nitroglycerin relieves angina: the body converts it into nitric oxide. A signal that is a dissolved gas cannot be stored in vesicles or removed by an enzyme in the same way, so it acts only as far as it can diffuse before reacting, which is a few tens of micrometres.' },
          { heading: 'The one idea', body: 'A molecule arrives at the cell surface and the cell changes what it is doing, because the receptor relays and amplifies the message inside.' },
          { heading: 'Worked example', body: 'Adrenaline binds one receptor on a liver cell. That receptor activates an enzyme, which converts ATP into cyclic AMP, which switches on the next protein, which releases glucose. One molecule at the surface ends up mobilising a million glucose units.' },
          { heading: 'Common mistake', body: 'People think the hormone enters the cell and does the work. It does not: water-soluble hormones cannot cross the membrane, and everything that follows is the cell talking to itself through a relay.' },
          { heading: 'Remember it', body: 'Arrive, bind, relay, amplify. Three checks: (1) Why can adrenaline not enter the cell? (2) What is a second messenger, and why does amplification matter? (3) Explain to a friend why nitric oxide is a signal that cannot be stored.' }
        ], connections: ['The receptor is a protein built by the machinery in the next two lessons.', 'Endocrine signalling is the subject of the human biology module.', 'Signal amplification is why a hormone can act at nanomolar concentrations.'], 
        uncertainty: 'Whether cells process signals by summing graded inputs or by genuinely switching between discrete states is still debated, and the answer probably differs by cell type. The noisy, single-cell measurements now possible show huge variation between genetically identical cells, which undermines the averaged picture that textbooks present.', 
        career: 'Pharmacology and drug discovery, immunology, cancer biology (many tumours carry broken growth-factor pathways), and synthetic biology that rewires receptors on purpose.', 
        sources: [
          { label: 'OpenStax Biology 2e, 9.1 Signaling Molecules and Cellular Receptors', url: 'https://openstax.org/books/biology-2e/pages/9-1-signaling-molecules-and-cellular-receptors' },
          { label: 'Wikipedia, "Cell signaling" (the four modes and the relay)', url: 'https://en.wikipedia.org/wiki/Cell_signaling' },
          { label: 'Wikipedia, "Nitric oxide" (Furchgott, Ignarro, Murad, Nobel 1998)', url: 'https://en.wikipedia.org/wiki/Nitric_oxide' }
        ]
      }
    ] },
    { id: 'molecular-biology', title: 'Molecular biology', intro: 'The molecule that copies itself, and the two others that read it.', topics: [
      { id: "dna", title: "DNA", kicker: "Three billion letters, and only about 1.5 per cent of them code for protein", minutes: 19,
        story: "A human [[instruction book|genome]] contains about 3 billion bases and roughly 20,000 genes, packed into 23 pairs of chromosomes. Yet the genes — the stretches that contain instructions for making proteins — make up only about 1.5 per cent of that DNA sequence. The other 99 percent is not empty. Much of it helps regulate when, how and how much proteins are made. DNA was first isolated in 1869 by the Swiss chemist Friedrich Miescher, who called the substance \"nuclein\" and did not know what it did. In 1944, Oswald Avery and colleagues showed that DNA, not protein, carried genetic traits in bacteria. James Watson and Francis Crick published the double helix in April 1953, using the work of Rosalind Franklin, Maurice Wilkins and others. The shape explained how a molecule could hold instructions and copy them at the same time.",
        sections: [
          { heading: "A twisted ladder made of four letters", body: "[[DNA]] is a long molecule built from units called [[nucleotides|nucleotide]]. Each nucleotide has three parts: a [[phosphate]] group, a sugar called [[deoxyribose]], and one of four nitrogen bases — [[adenine]] (A), [[thymine]] (T), [[guanine]] (G) and [[cytosine]] (C). The sugar and phosphate groups alternate to form two long backbones. The bases stick inward from each backbone and pair across the middle.\n\nThe two strands run in opposite directions, which is why Britannica calls the structure antiparallel. They wind around each other into a [[double helix]], like a twisted ladder. The rungs are [[base pairs|base pair]] held together by hydrogen bonds. The pairing is specific: adenine bonds only with thymine, and cytosine only with guanine." },
          { heading: "Why the shape matters", body: "The double helix is not just a pretty shape. It explains two jobs at once. First, the sequence of bases stores information, much like letters in a sentence. Second, because each base has only one partner, either strand can act as a template to rebuild the other. That is how DNA copies itself.\n\nBritannica explains that DNA has a highly stable configuration, allowing it to serve as a template for making new DNA and for producing [[mrna]], the messenger molecule. The sequence of bases in a [[gene]] tells the cell how to build a particular protein. DNA sequences that do not code for proteins still matter: the National Human Genome Research Institute says they are involved in regulating when, how and how much a protein is made. The same genome is used differently in different cells. A muscle cell and a nerve cell carry the same DNA, but they switch on different genes and produce different proteins. Regulation is how a single instruction book builds hundreds of cell types without changing the text in every cell. Only about 1.5 per cent of the human genome codes for protein, and the rest was once dismissed as junk; the ENCODE project argued in 2012 that around 80 per cent of it shows some biochemical activity, a claim evolutionary biologists contested sharply." },
          { heading: "From DNA to protein", body: "[[DNA]]’s instructions are used in two steps. First, enzymes read a DNA sequence and transcribe it into messenger RNA, or [[mrna]]. Second, the mRNA message is translated into a chain of amino acids, the building blocks of proteins. Proteins do most of the work in the body: they build structures, speed reactions, carry signals and fight infections.\n\nThere are 20 types of amino acid used to make proteins, and the order in which they are linked determines the protein’s shape and function. The human genome contains roughly 20,000 genes, but genes vary enormously in size, from about 1,000 bases to 1 million bases. That range helps explain why “one gene, one simple trait” is a poor model. Many genes produce proteins that interact with other genes and with the environment." },
          { heading: "Where DNA sits inside a cell", body: "The human genome holds about 3.1 billion base pairs, roughly 2 metres of DNA per cell. In eukaryotes — organisms whose cells have a nucleus — most DNA is in the nucleus, packaged into [[chromosomes|chromosome]]. Humans have 23 pairs of chromosomes, one set from each biological parent. Small amounts of DNA also sit in mitochondria, the cell’s energy-producing structures. In sexual reproduction, an organism inherits half of its nuclear DNA from each parent, but all of its mitochondrial DNA from the female parent, because only egg cells keep their mitochondria during fertilisation.\n\nIn prokaryotes, such as bacteria, there is no membrane-bound nucleus. The main DNA is usually a single circular chromosome in the cytoplasm. Many bacteria also carry [[plasmids|plasmid]], small circular DNA molecules that replicate independently and can move between cells. Plasmids often carry useful genes, including antibiotic resistance, which is one reason bacteria can share resistance so quickly." },
          { heading: "How the structure was found", body: "The discovery of DNA’s role took nearly a century. Miescher first observed DNA in the late 1800s. Most scientists then thought DNA was too simple to carry life’s instructions and suspected proteins instead. In 1944, Avery, Maclyn McCarty and Colin MacLeod demonstrated that DNA was the substance responsible for transferring genetic traits in bacteria. In the late 1940s, Erwin Chargaff found that the amount of adenine roughly equals thymine and guanine roughly equals cytosine — a clue to base pairing.\n\nIn 1952, Rosalind Franklin used X-ray diffraction to capture [[photograph 51|photo 51]], which revealed the helical shape of DNA. In 1953, Watson and Crick built models using data from several researchers, including Franklin and Maurice Wilkins, and described the two intertwined strands held together by complementary base pairing. Watson, Crick and Wilkins received the 1962 Nobel Prize. Britannica’s biography of Rosalind Franklin records that she died of cancer on 16 April 1958, four years before the prize was awarded. Britannica notes that many think Franklin should also be given credit, since her photograph was used as evidence without her permission." },
          { heading: "Copying and keeping the message", body: "[[Replication]] is semiconservative. The double helix separates into two single strands, and each strand acts as a template for a new partner. The result is two double-stranded DNA molecules, each containing one original strand and one newly built strand. That is the key to stable inheritance: the old copy is never lost.\n\nDNA is also the molecule of variation. Changes in the base sequence can alter a protein or how much of it is made. Most changes are harmless or invisible; some cause disease; a few may help an organism survive. Because DNA is inherited and because different species have different sequences, DNA comparisons can reveal relationships between species and between people." },
          { heading: "Matching a strand letter by letter", body: "Suppose one strand of a DNA segment reads 5′-ATCGTT-3′. Because A pairs with T and C pairs with G, the partner strand is 3′-TAGCAA-5′, which written in the usual 5′-to-3′ direction is 5′-AACGAT-3′. The National Human Genome Research Institute gives a similar example: the sequence ATCGTT might be associated with blue eyes, while ATCGCT might be associated with brown eyes. One base change can change the instruction.\n\nNow try the size arithmetic. The human genome has about 3 billion bases. Genes make up about 1.5 per cent of the sequence, or roughly 45 million bases. Divide 45 million by about 20,000 genes, and you get an average of roughly 2,250 bases per gene. That is only an average: some genes are around 1,000 bases, and others reach a million bases. The calculation shows why averages can mislead and why gene size varies so much. For scale, reading 3 billion bases aloud at one base per second would take about 95 years without a break." },
          { heading: "Where DNA still surprises researchers", body: "The basic structure and copying mechanism of DNA are settled. Much else is not. How the non-coding 99 percent regulates genes is still being mapped. Structures called G-quadruplexes, four-stranded DNA configurations that form in guanine-rich regions, have been found in human DNA and may affect gene expression, replication and chromosome stability; their role in cancer and other diseases is still under investigation.\n\nThe historical credit is also still debated. Britannica says many think Rosalind Franklin deserves more recognition for Photo 51. The 1962 Nobel Prize went to Watson, Crick and Wilkins, and Franklin had died before it was awarded. The scientific result is not in doubt; how the story is told, and who is remembered for it, remains a live question. Gene editing, including CRISPR, has made DNA easier to change, which raises further questions about safety, consent and fairness that science alone cannot answer." },
        ],
        connections: ["Cell division: DNA replication and chromosome packaging make accurate cell division possible.", "Evolution: inherited changes in DNA sequences are the raw material of natural selection.", "Medicine: mutations in DNA can cause disease, and gene editing aims to correct some of them.", "Biotechnology: bacteria and plasmids are used to produce insulin and other medical proteins."],
        uncertainty: "The double-helix structure, base pairing and semiconservative replication are well established. The regulation of non-coding DNA, the role of alternative DNA structures and the safest uses of gene editing remain active research questions, and the credit for the discovery is still disputed.",
        career: "Geneticists, molecular biologists, genetic counsellors, forensic scientists and bioinformaticians work with DNA. The field combines laboratory work, computation, medicine and ethics.",
        sources: [
          { label: "Encyclopaedia Britannica, \"DNA\"", url: "https://www.britannica.com/science/DNA" },
          { label: "National Human Genome Research Institute, \"Deoxyribonucleic Acid (DNA) Fact Sheet\"", url: "https://www.genome.gov/about-genomics/fact-sheets/Deoxyribonucleic-Acid-Fact-Sheet" },
          { label: "Wikipedia, \"ENCODE\" (the 2012 function claim and the criticism)", url: "https://en.wikipedia.org/wiki/ENCODE" },
          { label: "Encyclopaedia Britannica: Rosalind Franklin", url: "https://www.britannica.com/biography/Rosalind-Franklin" },
        ] },
      { id: 'rna', title: 'RNA', kicker: 'The working copy, and possibly the original molecule', minutes: 14,
        story: 'DNA cannot leave the nucleus without being destroyed, and the ribosomes that build protein are outside it, so the cell makes a disposable copy. RNA is chemically close enough to DNA to carry the same message and unstable enough that the cell can throw it away, which is the property that makes regulation possible at all.', 
        sections: [
          { heading: 'Three kinds, three jobs', body: 'Messenger RNA carries the sequence from the gene to the ribosome. Transfer RNA is the adaptor: one end reads a three-letter codon and the other carries the matching amino acid. Ribosomal RNA is part of the ribosome itself and catalyses the formation of the peptide bond. In a typical cell, rRNA is by far the most abundant, which is a clue to where the real chemistry happens.' },
          { heading: 'Transcription, and the processing that follows', body: 'An enzyme called RNA polymerase reads the template strand and builds a complementary RNA, substituting uracil for thymine. In bacteria this happens in the cytoplasm and translation can begin on a transcript that is still being made. In eukaryotes the transcript is processed first: a cap is added to the front, a tail of about 200 adenine bases to the back, and sections called introns are cut out. Introns were discovered in 1977 by Phillip Sharp and Richard Roberts, who shared the 1993 Nobel Prize for it, and the finding was a surprise because it meant a gene is not a continuous stretch of instructions.' },
          { heading: 'Splicing is why one gene can make several proteins', body: 'Alternative splicing lets the same transcript be cut in different ways, so one gene can produce a family of related proteins, which is how 20,000 genes build a body with far more distinct proteins than that. Roughly 95 per cent of human genes with more than one exon are spliced in more than one way. A mutation at a splice site can cause disease without changing a single amino acid, because it changes which pieces are joined rather than what any one piece says.' },
          { heading: 'RNA that does chemistry, and the RNA world', body: 'In 1982 Thomas Cech found an RNA that spliced itself with no protein involved, and Sidney Altman found another; they shared the 1989 Nobel Prize in Chemistry. A molecule that both stores information and catalyses reactions removes the chicken-and-egg problem of which came first, DNA or protein, which is why the RNA world is the leading hypothesis for the origin of life. Walter Gilbert named the idea the RNA world in 1986: RNA as the original molecule, with DNA later taking over storage and protein taking over catalysis. The ribosome itself is a ribozyme, which is a living fossil of that arrangement, since the peptide bond is made by its RNA and not by its proteins.' },
          { heading: 'The one idea', body: 'RNA is the working copy of DNA, and it may also be the original molecule of life, because it can both store information and catalyse reactions.' },
          { heading: 'Worked example', body: 'A human gene with several exons can be spliced in different ways, producing a family of related proteins. Roughly 95 per cent of human genes with more than one exon are spliced in more than one way, which is how 20,000 genes build a body with far more distinct proteins than that.' },
          { heading: 'Common mistake', body: 'People think RNA is just a messenger. It is not: it is also a catalyst, a regulator and possibly the first self-replicating molecule, and the ribosome itself is made of RNA.' },
          { heading: 'Remember it', body: 'Copy, cut, catalyse. Three checks: (1) What are the three kinds of RNA and their jobs? (2) Why was the discovery of introns a surprise? (3) Explain to a friend why the RNA world is a hypothesis, not a result.' }
        ], connections: ['DNA is the archive this molecule copies from.', 'The ribosome that reads it is the next lesson.', 'Splicing is a major source of the protein diversity genomics has to explain.'], 
        uncertainty: 'The RNA world is a hypothesis, not a result. No self-replicating RNA capable of building a cell has been demonstrated, and the strongest support is indirect: ribozymes exist, the ribosome is one, and RNA can be both carrier and catalyst. Chemists have made partial self-replicators in the lab; nobody has made the leap from one to a metabolism.', 
        career: 'mRNA vaccine and therapeutic design, RNA interference drug development, diagnostics, and the study of splicing-related disease.', 
        sources: [
          { label: 'OpenStax Biology 2e, 15.4 RNA Processing in Eukaryotes', url: 'https://openstax.org/books/biology-2e/pages/15-4-rna-processing-in-eukaryotes' },
          { label: 'Wikipedia, "RNA splicing" (Sharp, Roberts, 1977)', url: 'https://en.wikipedia.org/wiki/RNA_splicing' },
          { label: 'Wikipedia, "RNA world" (Gilbert, 1986, and the evidence for it)', url: 'https://en.wikipedia.org/wiki/RNA_world' }
        ]
      },
      { id: 'gene-expression', title: 'Gene Expression', kicker: 'Every cell has the same genome and does something different with it', minutes: 14,
        story: 'A liver cell and a neuron in your body carry identical DNA. One makes albumin and the other makes dopamine receptors, and the difference is not which genes they own but which ones they switch on, which is the answer to how a single fertilised cell becomes a body with a few hundred cell types.', 
        sections: [
          { heading: 'The central dogma, as stated and as often misread', body: 'Francis Crick described the flow of information as DNA to RNA to protein, and added that it does not run backwards. The qualification matters, because the slogan is often taken to mean one gene gives one protein and that the arrow is the whole story. Neither is true: alternative splicing breaks the first, and the regulation of when and how much a gene is read is where almost all the interesting control lives. Retroviruses do run the arrow backwards, using reverse transcriptase to write RNA into DNA, which is why HIV is so hard to clear.' },
          { heading: 'Bacteria: the operon', body: 'François Jacob and Jacques Monod described the lac operon in 1961: a set of genes that make the enzymes for digesting lactose, switched on only when lactose is present and glucose is not. A repressor protein sits on the DNA and blocks the polymerase; a sugar molecule binds the repressor and releases it. It is a switch with a padlock on it: the repressor is the padlock, lactose is the key that lifts it, and the genes underneath are what the switch turns on. It was the first concrete mechanism for gene regulation and it won the 1965 Nobel Prize in Physiology or Medicine. The logic is still the model for how a cell responds to what is available, and it is why a bacterium can switch from glucose to lactose in minutes.' },
          { heading: 'Eukaryotes: many more layers', body: 'Human cells add several layers. Transcription factors bind enhancer sequences that can be tens of thousands of bases away, looping the DNA to bring them into contact with the gene. Chromatin is packed or opened, and chemical marks on the histones and on the DNA itself change how accessible a region is. X-inactivation silences one entire copy of the X chromosome in every female cell, decided early in development and then inherited by all that cell\'s descendants, which is why tortoiseshell cats are female. There are about 20,000 protein-coding genes in the human genome, a number that fell from an earlier guess of 100,000 once the genome was sequenced.' },
          { heading: 'What "epigenetic" does and does not mean', body: 'Epigenetic marks change gene activity without changing the sequence, and some are inherited across cell divisions, which is uncontroversial and essential. The further claim, that marks acquired during a lifetime are inherited by children, is much weaker than popular writing suggests: the evidence in humans is thin, the mechanisms for erasing marks in the germ line are well documented, and several headline results have not replicated, which is why the word epigenetic is often oversold. The 2022 discovery that a father\'s diet can affect offspring through sperm RNA has real support in mice; how far it extends to people is unknown.' },
          { heading: 'The one idea', body: 'Every cell has the same genome and does something different with it, because gene expression is controlled at many layers.' },
          { heading: 'Worked example', body: 'A bacterium switches from glucose to lactose in minutes using the lac operon: a repressor sits on the DNA, lactose lifts it, and the genes for digesting lactose are switched on. The same logic, with more layers, runs in every cell of your body.' },
          { heading: 'Common mistake', body: 'People think one gene gives one protein. It does not: alternative splicing and regulation mean one gene can give many proteins, and most of the control is in when and how much is read.' },
          { heading: 'Remember it', body: 'Same genome, different switches. Three checks: (1) What did Jacob and Monod describe in 1961? (2) Why are tortoiseshell cats female? (3) Explain to a friend why epigenetics is often oversold.' }
        ], connections: ['The transcript this process produces is the previous lesson\'s RNA.', 'Cell differentiation is why tissues differ despite identical DNA.', 'Most disease genetics involves regulation, not just protein sequence.'], 
        uncertainty: 'How much of human gene regulation is sequence-specific versus emergent from chromatin state is unresolved, and it is a serious obstacle in interpreting genome-wide association studies, which keep pointing at non-coding regions whose effect on a gene nobody can yet predict from sequence alone.', 
        career: 'Developmental biology, stem cell research, drug discovery aimed at transcription, and the interpretation of clinical genome sequencing.', 
        sources: [
          { label: 'OpenStax Biology 2e, 15.2 Prokaryotic Transcription', url: 'https://openstax.org/books/biology-2e/pages/15-2-prokaryotic-transcription' },
          { label: 'Wikipedia, "Gene expression" (the central dogma and its layers)', url: 'https://en.wikipedia.org/wiki/Gene_expression' },
          { label: 'Wikipedia, "Lac operon" (Jacob and Monod, 1961)', url: 'https://en.wikipedia.org/wiki/Lac_operon' }
        ]
      },
      { id: 'protein-synthesis', title: 'Protein Synthesis', kicker: 'A four-letter alphabet writes a twenty-letter protein', minutes: 14,
        story: 'There are four bases and twenty amino acids, so the code cannot be one base per amino acid or two (sixteen, too few). Three gives sixty-four combinations, which is more than enough and therefore has to be redundant. That arithmetic was done before anyone found the code, and the answer turned out to be exactly three.', 
        sections: [
          { heading: 'Cracking the code', body: 'Marshall Nirenberg and Heinrich Matthaei built a synthetic RNA of only uracil in 1961 and got a protein of only phenylalanine, which identified the first codon. Har Gobind Khorana worked out the rest by making defined sequences, and Robert Holley determined the structure of the first transfer RNA. All three shared the 1968 Nobel Prize. The code is read in triplets: AUG starts, UAA, UAG and UGA stop, and the other sixty-one specify amino acids, so most amino acids have several codons.' },
          { heading: 'The machine that reads it', body: 'A ribosome is two subunits made of ribosomal RNA and protein, and it has three sites where transfer RNAs come and go. It works like a workbench with three clamps: one holds the growing chain, one holds the incoming amino acid, and one is where the chain is handed over from one to the other. The incoming transfer RNA pairs its three-base anticodon with the codon, the growing chain is transferred onto the new amino acid, and the ribosome moves one codon along. Venkatraman Ramakrishnan, Thomas Steitz and Ada Yonath shared the 2009 Nobel Prize in Chemistry for determining its structure at atomic resolution, which showed that the catalytic centre is RNA, not protein.' },
          { heading: 'Speed and cost', body: 'A bacterial ribosome adds about 15 to 20 amino acids per second; a eukaryotic one is slower, closer to 5 to 10. A 400-amino-acid protein therefore takes roughly half a minute to make, and a cell making a lot of one protein runs thousands of ribosomes on the same transcript at once. The energy cost is about four high-energy phosphate bonds per amino acid added, which is why protein synthesis is one of the most expensive things a cell does and why it is so tightly regulated.' },
          { heading: 'Folding is the part the sequence does not specify', body: 'A finished chain is not yet a protein. It has to fold, and Christian Anfinsen\'s work in the 1960s, which won the 1972 Nobel Prize in Chemistry, showed that the sequence alone determines the folded shape for a small protein. For larger ones, folding needs chaperone proteins and often takes several attempts. Misfolding causes disease: in sickle cell anaemia a single change of one amino acid in haemoglobin makes the molecules stick together and distort the red cell, and in prion diseases a misfolded protein converts healthy copies of itself into the same wrong shape. Structure prediction took a step change in 2020 when AlphaFold reached accuracy competitive with experiment for many proteins, though the folding process in a living cell remains harder than the final shape.' }
        ], connections: ['The genetic code is the bridge from DNA to function.', 'Mutations that change one codon are the material of genetic disease.', 'Ribosomes are the target of many antibiotics, which is why they are studied so hard.'], 
        uncertainty: 'How a newly made chain finds its way to one specific folded state among the enormous number of possibilities is still not fully understood, and chaperones are part of the answer rather than a detail. AlphaFold predicts structures from sequences with impressive accuracy, but it does not tell you how the cell gets there, and it is least reliable for exactly the disordered and multi-state proteins that matter in signalling.', 
        career: 'Biologics and antibody manufacturing, antibiotic development, structural biology, and protein engineering for industrial enzymes.', 
        sources: [
          { label: 'OpenStax Biology 2e, 15.1 The Genetic Code', url: 'https://openstax.org/books/biology-2e/pages/15-1-the-genetic-code' },
          { label: 'OpenStax Biology 2e, 15.5 Ribosomes and Protein Synthesis', url: 'https://openstax.org/books/biology-2e/pages/15-5-ribosomes-and-protein-synthesis' },
          { label: 'Wikipedia, "Genetic code" (Nirenberg, Khorana, Holley)', url: 'https://en.wikipedia.org/wiki/Genetic_code' },
          { label: 'Wikipedia, "Ribosome" (the structure work, Nobel 2009)', url: 'https://en.wikipedia.org/wiki/Ribosome' }
        ]
      }
    ] },

    { id: 'genetics', title: 'Genetics', intro: 'How traits are passed from parents to offspring.', topics: [
      { id: 'heredity', title: 'Heredity', kicker: 'The code passes from parent to child', minutes: 13
      },
      { id: 'mutations', title: 'Mutations', kicker: 'Changes in the DNA sequence', minutes: 13
      },
      { id: 'genetic-disorders', title: 'Genetic Disorders', kicker: 'When genes go wrong', minutes: 13
      },
      { id: 'genomics', title: 'Genomics', kicker: 'Reading the whole genome', minutes: 12
      }
    ] },
    { id: 'microbiology', title: 'Microbiology', intro: 'The study of microscopic organisms.', topics: [
      { id: 'bacteria', title: 'Bacteria', kicker: 'Single-celled organisms without a nucleus', minutes: 13
      },
      { id: 'viruses', title: 'Viruses', kicker: 'Genetic material wrapped in protein', minutes: 12
      },
      { id: 'fungi', title: 'Fungi', kicker: 'Organisms that include mushrooms and yeast', minutes: 12
      },
      { id: 'protozoa', title: 'Protozoa', kicker: 'Single-celled organisms with a nucleus', minutes: 12
      }
    ] },
    { id: 'botany', title: 'Botany', intro: 'The study of plants.', topics: [
      { id: 'plant-structure', title: 'Plant Structure', kicker: 'Roots, stems and leaves', minutes: 13
      },
      { id: 'plant-physiology', title: 'Plant Physiology', kicker: 'Photosynthesis and transpiration', minutes: 13
      },
      { id: 'reproduction', title: 'Reproduction', kicker: 'Flowers, seeds and fruit', minutes: 12
      },
      { id: 'plant-evolution', title: 'Plant Evolution', kicker: 'How plants changed the planet', minutes: 12
      }
    ] },
    { id: 'zoology', title: 'Zoology', intro: 'The study of animals.', topics: [
      { id: 'animal-anatomy', title: 'Animal Anatomy', kicker: 'Tissue types, body plans and homeostasis', minutes: 13
      },
      { id: 'animal-physiology', title: 'Animal Physiology', kicker: 'Gas exchange, circulation, digestion and temperature', minutes: 13
      },
      { id: 'animal-behaviour', title: 'Animal Behaviour', kicker: 'Innate and learned communication and social behaviour', minutes: 12
      }
    ] },
    { id: 'human-biology', title: 'Human Biology', intro: 'The organ systems that keep the human body functioning.', topics: [
      { id: 'anatomy', title: 'Anatomy', kicker: 'Body regions, systems and anatomical terms', minutes: 13
      },
      { id: 'physiology', title: 'Physiology', kicker: 'Homeostasis, negative feedback and energy', minutes: 13
      },
      { id: 'nervous-system', title: 'Nervous System', kicker: 'Neurons, brain and synapses', minutes: 12
      },
      { id: 'circulatory-system', title: 'Circulatory System', kicker: 'Heart chambers, vessels and blood', minutes: 12
      },
      { id: 'respiratory-system', title: 'Respiratory System', kicker: 'Lungs, alveoli and breathing mechanics', minutes: 12
      },
      { id: 'digestive-system', title: 'Digestive System', kicker: 'Alimentary canal, absorption and liver', minutes: 12
      },
      { id: 'endocrine-system', title: 'Endocrine System', kicker: 'Glands, hormones and feedback', minutes: 12
      }
    ] },
    { id: 'ecology', title: 'Ecology', intro: 'How organisms interact with each other and with the planet.', topics: [
      { id: 'ecosystems', title: 'Ecosystems', kicker: 'Communities and the physical environment they share', minutes: 13
      },
      { id: 'food-chains', title: 'Food Chains', kicker: 'Energy flows through ecosystems in networks', minutes: 12
      },
      { id: 'biodiversity', title: 'Biodiversity', kicker: 'The variety of life at every scale', minutes: 12
      },
      { id: 'conservation', title: 'Conservation', kicker: 'Protecting species and the places they need', minutes: 12
      }
    ] },
    { id: 'evolution', title: 'Evolution', intro: 'How life changes over time, and how every organism is related.', topics: [
      { id: 'natural-selection', title: 'Natural Selection', kicker: 'Differential survival and reproduction', minutes: 13
      },
      { id: 'adaptation', title: 'Adaptation', kicker: 'Traits shaped by the problems an organism faces', minutes: 12
      },
      { id: 'speciation', title: 'Speciation', kicker: 'How one lineage becomes two', minutes: 12
      },
      { id: 'natural-selection', title: 'Natural Selection', kicker: 'Differential survival and reproduction', minutes: 15,
        story: 'Natural selection is the mechanism by which populations change over generations: individuals vary, those variations are heritable, and the variants that leave more offspring become more common. Proposed independently by Charles Darwin and Alfred Russel Wallace in 1858, it is the central mechanism of evolution and is supported by evidence from fossils, genetics, anatomy and biogeography. It requires no conscious choice or goal, only variation, inheritance and differential reproduction.',
        sections: [
          { heading: 'Descent with modification', body: '{{spacetime}} is not a biology concept, but the idea of a path through a changing landscape applies: {{geodesic}} paths are not relevant here, yet the metaphor of descent with modification holds. Darwin\'s phrase captures the core idea: offspring resemble their parents but are not identical, and over generations the differences accumulate. Given enough time, populations diverge until they can no longer interbreed, producing new species. The process is gradual and branching, not a straight line, and it leaves a nested hierarchy of similarities that mirrors the tree of life. Evolution is not a ladder toward perfection, it is a branching tree of populations adapting to local conditions.' },
          { heading: 'Natural selection', body: 'When individuals vary in traits that affect survival or reproduction, and those traits are heritable, the variants that leave more offspring become more common. This requires three conditions: variation, heritability and differential reproduction. Remove any one and evolution by natural selection stops. That is natural selection, and it requires no conscious choice or goal. It is a statistical process that operates on variation, and it can be observed in real time in bacteria evolving antibiotic resistance or in finches changing beak size during droughts.' },
          { heading: 'Evidence from genetics', body: 'DNA sequences record the history of life. Closely related species share more genetic similarity, and the degree of difference can be used to estimate when they diverged. Humans and chimpanzees share about 98.8 per cent of their DNA, consistent with a common ancestor roughly 6 to 7 million years ago. The differences are concentrated in regulatory regions that control when genes are turned on, not in the genes themselves. Pseudogenes, broken copies of functional genes, are shared between species in patterns that only common ancestry explains. The vitamin C pseudogene is broken in the same way in humans and other primates, evidence that we inherited the break from a common ancestor.' },
          { heading: 'What evolution is not', body: 'Evolution is not progress toward a goal, and it does not mean that humans descended from modern monkeys. It means that humans and modern monkeys share a common ancestor that was neither. It also does not require that every trait be an adaptation: some traits are byproducts of others, and some are neutral and spread by chance, a process called genetic drift. The human chin and the panda\'s thumb are often cited as byproducts rather than adaptations.' },
          { heading: 'One idea', body: 'Populations change over generations because heritable variation leads to differential survival and reproduction, and all life shares common ancestors.' },
          { heading: 'Worked example', body: 'Antibiotic resistance in bacteria is evolution observed in the laboratory and the clinic. A population of bacteria contains rare individuals with resistance genes. When antibiotics are applied, the susceptible majority die, and the resistant minority survive and multiply. Within days, the population is dominated by resistant strains, and the drug stops working. This is why completing a full course of antibiotics matters: stopping early leaves partially resistant populations that can evolve further resistance.' },
          { heading: 'Common mistake', body: 'People say "evolution is just a theory." The phrase misuses the word theory. A scientific theory is a well-tested framework that explains a body of evidence, and it can be refined but not dismissed by a single counterexample. In science, a theory is a well-supported explanation, not a guess. The theory of evolution is supported by more independent lines of evidence than almost any other in biology, and it is as well established as the theory of gravity or the germ theory of disease.' },
          { heading: 'Difficult words', body: 'Heritable: able to be passed from parent to offspring. Natural selection: differential survival and reproduction of variants. Genetic drift: random change in trait frequencies, especially in small populations. Speciation: the formation of new species.' },
          { heading: 'Remember it', body: 'Evolution is descent with modification driven by natural selection and other mechanisms. Three checks: (1) What is natural selection? (2) What does shared DNA tell us about relatedness? (3) Explain to a friend why "evolution is just a theory" is a misunderstanding.' },
          { heading: 'Go deeper', body: 'Follow with genetics for the mechanism of inheritance, population biology for the mathematics of change, and paleontology for the fossil record. Evolution is the thread that connects all of biology.' }
        ], connections: ['Genetics provides the mechanism of inheritance.', 'Ecology sets the selective pressures.', 'Paleontology provides the historical record.'], uncertainty: 'The relative importance of natural selection versus genetic drift in shaping specific traits is still debated. The origin of life itself, before evolution in the Darwinian sense began, is not settled.', career: 'Evolutionary biologists work in universities, museums and conservation organisations, studying everything from ancient fossils to emerging diseases.', sources: [
          { label: 'Wikipedia, "Evolution" (change in heritable traits)', url: 'https://en.wikipedia.org/wiki/Evolution' },
          { label: 'Wikipedia, "Natural selection" (the mechanism)', url: 'https://en.wikipedia.org/wiki/Natural_selection' },
          { label: 'Wikipedia, "Common descent" (shared ancestry)', url: 'https://en.wikipedia.org/wiki/Common_descent' }
        ] },
    ] },
    { id: 'specialized-fields', title: 'Specialized Fields', intro: 'Advanced biology topics at the frontiers of research.', topics: [
      { id: 'biotechnology', title: 'Biotechnology', kicker: 'Using living systems to make useful things', minutes: 13
      },
      { id: 'bioinformatics', title: 'Bioinformatics', kicker: 'Making sense of biological data at scale', minutes: 12
      },
      { id: 'neuroscience', title: 'Neuroscience', kicker: 'How nervous systems produce behaviour', minutes: 12
      },
      { id: 'immunology', title: 'Immunology', kicker: 'How bodies tell self from invader', minutes: 12
      },
      { id: 'marine-biology', title: 'Marine Biology', kicker: 'Life in salt water, from plankton to whales', minutes: 12
      },
      { id: 'genetics-and-genomics', title: 'Genetics & Genomics', kicker: 'The whole genome, not one gene at a time', minutes: 12
      }
    ] }
  ]
};
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_VIRUSES);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_HEREDITY);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_MUTATIONS);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_GENETIC_DISORDERS);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_GENOMICS);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_BACTERIA);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_FUNGI);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_PROTOZOA);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_PLANT_STRUCTURE);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_PLANT_PHYSIOLOGY);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_REPRODUCTION);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_PLANT_EVOLUTION);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_ANIMAL_ANATOMY);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_ANIMAL_PHYSIOLOGY);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_ANIMAL_BEHAVIOUR);
BIOLOGY_CURRICULUM.modules.push(HUMAN_ANATOMY);
BIOLOGY_CURRICULUM.modules.push(HUMAN_PHYSIOLOGY);
BIOLOGY_CURRICULUM.modules.push(HUMAN_NERVOUS_SYSTEM);
BIOLOGY_CURRICULUM.modules.push(HUMAN_CIRCULATORY_SYSTEM);
BIOLOGY_CURRICULUM.modules.push(HUMAN_RESPIRATORY_SYSTEM);
BIOLOGY_CURRICULUM.modules.push(HUMAN_DIGESTIVE_SYSTEM);
BIOLOGY_CURRICULUM.modules.push(HUMAN_ENDOCRINE_SYSTEM);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_ECOSYSTEMS);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_FOOD_CHAINS);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_BIODIVERSITY);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_CONSERVATION);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_NATURAL_SELECTION);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_ADAPTATION);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_SPECIATION);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_CELL_STRUCTURE);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_ORGANELLES);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_CELL_DIVISION);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_CELL_SIGNALING);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_DNA);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_RNA);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_GENE_EXPRESSION);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_PROTEIN_SYNTHESIS);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_IMMUNOLOGY);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_NEUROSCIENCE);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_MARINE_BIOLOGY);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_BIOTECHNOLOGY);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_BIOINFORMATICS);
BIOLOGY_CURRICULUM.modules.push(BIOLOGY_GENETICS_GENOMICS);
