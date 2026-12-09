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
      { id: 'cell-division', title: 'Cell Division', kicker: 'Copying three billion letters without losing one', minutes: 15,
        story: 'Your body replaces roughly tens of billions of cells a day, and each replacement needs a full copy of the genome. The copying is accurate to about one error per billion letters, which is the difference between a working tissue and a tumour. Almost all of the machinery in a dividing cell exists to make that accuracy possible, which is why so much of the genome is devoted to checking rather than copying.', 
        sections: [
          { heading: 'The cycle, and its clock', body: 'A dividing human cell runs a cycle of roughly 24 hours: about 11 hours of G1 growth, 8 hours of S phase copying DNA, 4 hours of G2 checking, and about an hour of mitosis. The length varies enormously by cell type: some gut lining cells divide every day, some liver cells almost never, and neurons mostly not at all. The 2001 Nobel Prize in Physiology or Medicine went to Leland Hartwell, Tim Hunt and Paul Nurse for identifying the cyclins and cyclin-dependent kinases that drive that clock.' },
          { heading: 'Mitosis makes an identical pair', body: 'The 46 chromosomes are already duplicated into 92 sister chromatids when mitosis starts. They condense, attach to spindle fibres from opposite poles, line up on the metaphase plate, and are pulled apart so each daughter gets 46. The spindle checkpoint will not let the process continue until every chromosome is attached to both poles, which is why the error rate is as low as it is. Cytokinesis then pinches the cell in two.' },
          { heading: 'Meiosis makes four different cells', body: 'Meiosis runs the process twice with one round of DNA copying, so a cell with 46 chromosomes produces four cells with 23. Crossing over in the first division swaps segments between paired chromosomes, and the independent assortment of 23 pairs gives 2^23, about 8.4 million, combinations before any crossing over is counted. Dealing two packs of cards at once is the usual picture: twenty-three pairs, each pair landing two ways, and multiplying the choices is where that number comes from. That is where the genetic variety of a species comes from, and why siblings are not identical.' },
          { heading: 'When it goes wrong', body: 'A failure of separation is called nondisjunction, and the resulting cell has too many or too few chromosomes, which is why most miscarriages are chromosomal and why a single extra copy of one chromosome can change a whole life. Trisomy 21, an extra copy of chromosome 21, is the commonest viable example and the cause of Down syndrome; it occurs in roughly one in 700 births and the risk rises steeply with maternal age. Cancer is the other failure mode, usually a set of mutations in the checkpoint genes that let damaged cells divide anyway, which is why cancer is less a disease of growth than a disease of failed stopping. HeLa cells, taken from Henrietta Lacks in 1951 without her knowledge or consent, are descendants of one cervical tumour and have been used in research ever since; the consent failure is now part of how the field teaches research ethics.' },
          { heading: 'The one idea', body: 'A dividing cell copies three billion letters to about one error per billion, and most of its machinery exists to make that accuracy possible.' },
          { heading: 'Worked example', body: 'A human cell has 46 chromosomes. After S phase it has 92 sister chromatids. After mitosis each daughter has 46. After meiosis each of four gametes has 23, and crossing over plus independent assortment gives roughly 8.4 million combinations before crossing over is counted.' },
          { heading: 'Common mistake', body: 'People think meiosis is just mitosis done twice. It is not: meiosis halves the chromosome number and shuffles the deck, which is why siblings are not identical and why sexual reproduction exists at all.' },
          { heading: 'Remember it', body: 'Copy, check, divide, check again. Three checks: (1) What is the spindle checkpoint, and what does it prevent? (2) How many combinations does independent assortment give for 23 pairs? (3) Explain to a friend why cancer is a disease of failed stopping, not of growth.' }
        ], connections: ['DNA replication in S phase is the next lesson but one.', 'Mutations arise from copying errors, which is where genetics begins.', 'Checkpoint failure connects cell biology to cancer medicine.'], 
        uncertainty: 'Why human eggs accumulate chromosome errors with age is not settled, and it matters clinically because it drives the age-related rise in Down syndrome and in miscarriage. Several mechanisms have been proposed, including the gradual loss of the protein cohesin that holds chromosomes together, and none is accepted as the whole explanation.', 
        career: 'Cancer research and oncology, in vitro fertilisation and reproductive genetics, stem cell biology, and chromosome-based prenatal testing.', 
        sources: [
          { label: 'OpenStax Biology 2e, 10.1 Cell Division', url: 'https://openstax.org/books/biology-2e/pages/10-1-cell-division' },
          { label: 'OpenStax Biology 2e, 10.2 The Cell Cycle', url: 'https://openstax.org/books/biology-2e/pages/10-2-the-cell-cycle' },
          { label: 'Wikipedia, "Mitosis" (the stages and the spindle checkpoint)', url: 'https://en.wikipedia.org/wiki/Mitosis' },
          { label: 'Wikipedia, "HeLa" (Henrietta Lacks, 1951, and the consent dispute)', url: 'https://en.wikipedia.org/wiki/HeLa' }
        ]
      },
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
      { id: 'dna', title: 'DNA', kicker: 'Two metres of it per cell, and a photograph that decided the question', minutes: 15,
        story: 'In 1869 a Swiss chemist named Friedrich Miescher extracted a phosphorus-rich substance from the nuclei of pus cells and called it nuclein. It sat in the literature for seventy-five years while most biologists assumed protein carried heredity, on the reasoning that protein had twenty building blocks and DNA only four. The reasoning was wrong.', 
        sections: [
          { heading: 'Nuclein, then nothing for decades', body: 'Miescher had found DNA and did not know what it was for, which is the normal fate of a discovery made before the question exists. Oswald Avery, Colin MacLeod and Maclyn McCarty showed in 1944 that transferring purified DNA from one strain of pneumococcus to another changed the recipient permanently, which is heredity in a test tube. The result was received with scepticism, partly because it implied a molecule with four repeated units could carry information, which sounded as implausible as a four-letter alphabet writing a novel. Alfred Hershey and Martha Chase confirmed it in 1952 by showing that radioactively labelled DNA, not protein, enters the bacteria when a virus infects one.' },
          { heading: 'The structure, and whose photograph it was', body: 'James Watson and Francis Crick published the double helix in April 1953, built on Rosalind Franklin and Maurice Wilkins\'s X-ray diffraction work: Franklin\'s photograph 51 showed the helical pattern clearly, and her measurement of the molecule\'s dimensions was used without her knowledge or permission. The structure explains the copying: each strand is a chain of A, T, G and C, and adenine pairs only with thymine while guanine pairs only with cytosine, so one strand determines the other, which is why the molecule can copy itself.' },
          { heading: 'Base pairing was measured before it was explained', body: 'Erwin Chargaff had found in 1950 that the amount of adenine equals the amount of thymine and guanine equals cytosine, in every organism he checked. He did not know why. The helix explains it: the hydrogen bonds only line up in those pairs. A useful picture is a set of keys and locks - adenine opens thymine, guanine opens cytosine, and nothing else fits - which is why one strand is enough to rebuild the other from the pairing rules alone. The human genome holds about 3.1 billion base pairs, roughly 2 metres of DNA per cell, packed into a nucleus about 6 micrometres across by winding around histone proteins. Stretched end to end, the DNA in one human body would run about 7 x 10^10 kilometres, roughly 500 times the distance from the Earth to the Sun.' },
          { heading: 'What the double helix does not explain', body: 'The structure says how DNA copies. It does not say what any particular stretch of it is for, and that gap is where most of modern biology lives. Only about 1.5 per cent of the human genome codes for protein, and the rest was once dismissed as junk; the ENCODE project argued in 2012 that around 80 per cent of it shows some biochemical activity, a claim evolutionary biologists contested sharply on the grounds that activity is not the same as function. Which stretches actually matter is still being worked out, and it is why the same variant of one gene can mean a mild symptom in one person and a serious one in another.' },
          { heading: 'The one idea', body: 'DNA is a double helix whose base pairing makes copying possible, and the structure was solved from a photograph taken without the photographer\'s permission.' },
          { heading: 'Worked example', body: 'A human cell holds about 3.1 billion base pairs, roughly 2 metres of DNA, packed into a nucleus about 6 micrometres across. Stretched end to end, the DNA in one human body would run about 7 x 10^10 kilometres, roughly 500 times the distance from the Earth to the Sun.' },
          { heading: 'Common mistake', body: 'People think Watson and Crick discovered DNA. They did not: Miescher found it in 1869, Avery showed it carried heredity in 1944, and Hershey and Chase confirmed it in 1952. Watson and Crick found the structure, using Franklin\'s data.' },
          { heading: 'Remember it', body: 'Four bases, two strands, one molecule can copy itself. Three checks: (1) What did Avery, MacLeod and McCarty show in 1944? (2) Why does base pairing make copying possible? (3) Explain to a friend why most of the genome is not protein-coding.' }
        ], connections: ['RNA carries the message this molecule holds.', 'Copying errors are mutations, which genetics is built on.', 'Gene expression is the process of reading it selectively.'], 
        uncertainty: 'The percentage of the genome that is functional is genuinely contested: ENCODE\'s 80 per cent figure and the evolutionary estimate of roughly 10 to 15 per cent come from different definitions of function, and the disagreement is about which definition should be used rather than about the measurements.', 
        career: 'Genomic medicine and genetic testing, forensic identification, agriculture and crop breeding, and the whole of the sequencing industry.', 
        sources: [
          { label: 'OpenStax Biology 2e, 14.1 Historical Basis of Modern Understanding', url: 'https://openstax.org/books/biology-2e/pages/14-1-historical-basis-of-modern-understanding' },
          { label: 'OpenStax Biology 2e, 14.3 Basics of DNA Replication', url: 'https://openstax.org/books/biology-2e/pages/14-3-basics-of-dna-replication' },
          { label: 'Wikipedia, "DNA" (Miescher, Avery, the 1953 structure)', url: 'https://en.wikipedia.org/wiki/DNA' },
          { label: 'Wikipedia, "ENCODE" (the 2012 function claim and the criticism)', url: 'https://en.wikipedia.org/wiki/ENCODE' }
        ]
      },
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
      { id: 'heredity', title: 'Heredity', kicker: 'The code passes from parent to child', minutes: 13, sources: [
          { label: 'Wikipedia, "Heredity" (transmission of traits from parents to offspring)', url: 'https://en.wikipedia.org/wiki/Heredity' },
          { label: 'Wikipedia, "Genetics" (the study of heredity)', url: 'https://en.wikipedia.org/wiki/Genetics' }
        ] },
      { id: 'mutations', title: 'Mutations', kicker: 'Changes in the DNA sequence', minutes: 13, sources: [
          { label: 'Wikipedia, "Mutation" (changes in the DNA sequence)', url: 'https://en.wikipedia.org/wiki/Mutation' },
          { label: 'Wikipedia, "Mutagenesis" (how mutations arise)', url: 'https://en.wikipedia.org/wiki/Mutagenesis' }
        ] },
      { id: 'genetic-disorders', title: 'Genetic Disorders', kicker: 'When genes go wrong', minutes: 13, sources: [
          { label: 'Wikipedia, "Genetic disorder" (disease caused by an abnormality in DNA)', url: 'https://en.wikipedia.org/wiki/Genetic_disorder' },
          { label: 'Wikipedia, "Congenital disorder" (conditions present from birth)', url: 'https://en.wikipedia.org/wiki/Congenital_disorder' }
        ] },
      { id: 'genomics', title: 'Genomics', kicker: 'Reading the whole genome', minutes: 12, sources: [
          { label: 'Wikipedia, "Genomics" (study of whole genomes)', url: 'https://en.wikipedia.org/wiki/Genomics' },
          { label: 'Wikipedia, "Genome" (the complete set of DNA)', url: 'https://en.wikipedia.org/wiki/Genome' }
        ] }
    ] },
    { id: 'microbiology', title: 'Microbiology', intro: 'The study of microscopic organisms.', topics: [
      { id: 'bacteria', title: 'Bacteria', kicker: 'Single-celled organisms without a nucleus', minutes: 13, sources: [
          { label: 'Wikipedia, "Bacteria" (prokaryotic microorganisms)', url: 'https://en.wikipedia.org/wiki/Bacteria' },
          { label: 'Wikipedia, "Bacterium" (the single cell and its structure)', url: 'https://en.wikipedia.org/wiki/Bacterium' }
        ] },
      { id: 'viruses', title: 'Viruses', kicker: 'Genetic material wrapped in protein', minutes: 12, sources: [
          { label: 'Wikipedia, "Virus" (acellular infectious agents)', url: 'https://en.wikipedia.org/wiki/Virus' },
          { label: 'Wikipedia, "Viral replication" (how viruses reproduce)', url: 'https://en.wikipedia.org/wiki/Viral_replication' }
        ] },
      { id: 'fungi', title: 'Fungi', kicker: 'Organisms that include mushrooms and yeast', minutes: 12, sources: [
          { label: 'Wikipedia, "Fungus" (the fungal kingdom)', url: 'https://en.wikipedia.org/wiki/Fungus' },
          { label: 'Wikipedia, "Mycology" (the study of fungi)', url: 'https://en.wikipedia.org/wiki/Mycology' }
        ] },
      { id: 'protozoa', title: 'Protozoa', kicker: 'Single-celled organisms with a nucleus', minutes: 12, sources: [
          { label: 'Wikipedia, "Protozoa" (single-celled eukaryotes)', url: 'https://en.wikipedia.org/wiki/Protozoa' },
          { label: 'Wikipedia, "Protozoan" (the organism and its biology)', url: 'https://en.wikipedia.org/wiki/Protozoan' }
        ] }
    ] },
    { id: 'botany', title: 'Botany', intro: 'The study of plants.', topics: [
      { id: 'plant-structure', title: 'Plant Structure', kicker: 'Roots, stems and leaves', minutes: 13, sources: [
          { label: 'Wikipedia, "Plant" (the plant kingdom)', url: 'https://en.wikipedia.org/wiki/Plant' },
          { label: 'Wikipedia, "Plant morphology" (form and structure)', url: 'https://en.wikipedia.org/wiki/Plant_morphology' }
        ] },
      { id: 'plant-physiology', title: 'Plant Physiology', kicker: 'Photosynthesis and transpiration', minutes: 13, sources: [
          { label: 'Wikipedia, "Plant physiology" (function and processes)', url: 'https://en.wikipedia.org/wiki/Plant_physiology' },
          { label: 'Wikipedia, "Photosynthesis" (light to chemical energy)', url: 'https://en.wikipedia.org/wiki/Photosynthesis' }
        ] },
      { id: 'reproduction', title: 'Reproduction', kicker: 'Flowers, seeds and fruit', minutes: 12, sources: [
          { label: 'Wikipedia, "Plant reproduction" (sexual and asexual)', url: 'https://en.wikipedia.org/wiki/Plant_reproduction' },
          { label: 'Wikipedia, "Pollination" (transfer of pollen)', url: 'https://en.wikipedia.org/wiki/Pollination' }
        ] },
      { id: 'plant-evolution', title: 'Plant Evolution', kicker: 'How plants changed the planet', minutes: 12, sources: [
          { label: 'Wikipedia, "Plant evolution" (origin and diversification)', url: 'https://en.wikipedia.org/wiki/Plant_evolution' },
          { label: 'Wikipedia, "Evolution of plants" (timeline and key events)', url: 'https://en.wikipedia.org/wiki/Evolution_of_plants' }
        ] }
    ] },
    { id: 'zoology', title: 'Zoology', intro: 'The study of animals.', topics: [
      { id: 'animal-anatomy', title: 'Animal Anatomy', kicker: 'Tissue types, body plans and homeostasis', minutes: 13, sources: [
          { label: 'Wikipedia, "Animal anatomy" (structure of animals)', url: 'https://en.wikipedia.org/wiki/Animal_anatomy' },
          { label: 'Wikipedia, "Anatomy" (the study of body structure)', url: 'https://en.wikipedia.org/wiki/Anatomy' }
        ] },
      { id: 'animal-physiology', title: 'Animal Physiology', kicker: 'Gas exchange, circulation, digestion and temperature', minutes: 13, sources: [
          { label: 'Wikipedia, "Animal physiology" (function of animal bodies)', url: 'https://en.wikipedia.org/wiki/Animal_physiology' },
          { label: 'Wikipedia, "Physiology" (how organisms function)', url: 'https://en.wikipedia.org/wiki/Physiology' }
        ] },
      { id: 'animal-behaviour', title: 'Animal Behaviour', kicker: 'Innate and learned communication and social behaviour', minutes: 12, sources: [
          { label: 'Wikipedia, "Animal behavior" (ethology)', url: 'https://en.wikipedia.org/wiki/Animal_behavior' },
          { label: 'Wikipedia, "Ethology" (the study of animal behaviour)', url: 'https://en.wikipedia.org/wiki/Ethology' }
        ] }
    ] },
    { id: 'human-biology', title: 'Human Biology', intro: 'The organ systems that keep the human body functioning.', topics: [
      { id: 'anatomy', title: 'Anatomy', kicker: 'Body regions, systems and anatomical terms', minutes: 13, sources: [
          { label: 'Wikipedia, "Human anatomy" (structure of the human body)', url: 'https://en.wikipedia.org/wiki/Human_anatomy' },
          { label: 'Wikipedia, "Anatomy" (the study of body structure)', url: 'https://en.wikipedia.org/wiki/Anatomy' }
        ] },
      { id: 'physiology', title: 'Physiology', kicker: 'Homeostasis, negative feedback and energy', minutes: 13, sources: [
          { label: 'Wikipedia, "Human physiology" (function of the human body)', url: 'https://en.wikipedia.org/wiki/Human_physiology' },
          { label: 'Wikipedia, "Physiology" (how organisms function)', url: 'https://en.wikipedia.org/wiki/Physiology' }
        ] },
      { id: 'nervous-system', title: 'Nervous System', kicker: 'Neurons, brain and synapses', minutes: 12, sources: [
          { label: 'Wikipedia, "Nervous system" (the body\'s signalling network)', url: 'https://en.wikipedia.org/wiki/Nervous_system' },
          { label: 'Wikipedia, "Human nervous system" (structure and function)', url: 'https://en.wikipedia.org/wiki/Human_nervous_system' }
        ] },
      { id: 'circulatory-system', title: 'Circulatory System', kicker: 'Heart chambers, vessels and blood', minutes: 12, sources: [
          { label: 'Wikipedia, "Circulatory system" (blood and vessels)', url: 'https://en.wikipedia.org/wiki/Circulatory_system' },
          { label: 'Wikipedia, "Human circulatory system" (heart and blood flow)', url: 'https://en.wikipedia.org/wiki/Human_circulatory_system' }
        ] },
      { id: 'respiratory-system', title: 'Respiratory System', kicker: 'Lungs, alveoli and breathing mechanics', minutes: 12, sources: [
          { label: 'Wikipedia, "Respiratory system" (gas exchange)', url: 'https://en.wikipedia.org/wiki/Respiratory_system' },
          { label: 'Wikipedia, "Human respiratory system" (lungs and breathing)', url: 'https://en.wikipedia.org/wiki/Human_respiratory_system' }
        ] },
      { id: 'digestive-system', title: 'Digestive System', kicker: 'Alimentary canal, absorption and liver', minutes: 12, sources: [
          { label: 'Wikipedia, "Digestive system" (breaking down food)', url: 'https://en.wikipedia.org/wiki/Digestive_system' },
          { label: 'Wikipedia, "Human digestive system" (organs and absorption)', url: 'https://en.wikipedia.org/wiki/Human_digestive_system' }
        ] },
      { id: 'endocrine-system', title: 'Endocrine System', kicker: 'Glands, hormones and feedback', minutes: 12, sources: [
          { label: 'Wikipedia, "Endocrine system" (glands and hormones)', url: 'https://en.wikipedia.org/wiki/Endocrine_system' },
          { label: 'Wikipedia, "Hormone" (chemical messengers)', url: 'https://en.wikipedia.org/wiki/Hormone' }
        ] }
    ] },
    { id: 'ecology', title: 'Ecology', intro: 'How organisms interact with each other and with the planet.', topics: [
      { id: 'ecosystems', title: 'Ecosystems', kicker: 'Communities and the physical environment they share', minutes: 13, sources: [
          { label: 'Wikipedia, "Ecosystem" (communities and their environment)', url: 'https://en.wikipedia.org/wiki/Ecosystem' },
          { label: 'Wikipedia, "Ecology" (the study of organisms and environments)', url: 'https://en.wikipedia.org/wiki/Ecology' }
        ] },
      { id: 'food-chains', title: 'Food Chains', kicker: 'Energy flows through ecosystems in networks', minutes: 12, sources: [
          { label: 'Wikipedia, "Food chain" (energy transfer between organisms)', url: 'https://en.wikipedia.org/wiki/Food_chain' },
          { label: 'Wikipedia, "Food web" (interconnected feeding relationships)', url: 'https://en.wikipedia.org/wiki/Food_web' }
        ] },
      { id: 'biodiversity', title: 'Biodiversity', kicker: 'The variety of life at every scale', minutes: 12, sources: [
          { label: 'Wikipedia, "Biodiversity" (variety of life)', url: 'https://en.wikipedia.org/wiki/Biodiversity' },
          { label: 'Wikipedia, "Conservation biology" (protecting biodiversity)', url: 'https://en.wikipedia.org/wiki/Conservation_biology' }
        ] },
      { id: 'conservation', title: 'Conservation', kicker: 'Protecting species and the places they need', minutes: 12, sources: [
          { label: 'Wikipedia, "Conservation biology" (protecting species and habitats)', url: 'https://en.wikipedia.org/wiki/Conservation_biology' },
          { label: 'Wikipedia, "Biodiversity" (the variety being protected)', url: 'https://en.wikipedia.org/wiki/Biodiversity' }
        ] }
    ] },
    { id: 'evolution', title: 'Evolution', intro: 'How life changes over time, and how every organism is related.', topics: [
      { id: 'natural-selection', title: 'Natural Selection', kicker: 'Differential survival and reproduction', minutes: 13, sources: [
          { label: 'Wikipedia, "Natural selection" (differential survival and reproduction)', url: 'https://en.wikipedia.org/wiki/Natural_selection' },
          { label: 'Wikipedia, "Evolution" (change in heritable traits over generations)', url: 'https://en.wikipedia.org/wiki/Evolution' }
        ] },
      { id: 'adaptation', title: 'Adaptation', kicker: 'Traits shaped by the problems an organism faces', minutes: 12, sources: [
          { label: 'Wikipedia, "Adaptation" (traits shaped by selection)', url: 'https://en.wikipedia.org/wiki/Adaptation' },
          { label: 'Wikipedia, "Natural selection" (the mechanism behind adaptation)', url: 'https://en.wikipedia.org/wiki/Natural_selection' }
        ] },
      { id: 'speciation', title: 'Speciation', kicker: 'How one lineage becomes two', minutes: 12, sources: [
          { label: 'Wikipedia, "Speciation" (formation of new species)', url: 'https://en.wikipedia.org/wiki/Speciation' },
          { label: 'Wikipedia, "Evolution" (the process that drives speciation)', url: 'https://en.wikipedia.org/wiki/Evolution' }
        ] },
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
      { id: 'biotechnology', title: 'Biotechnology', kicker: 'Using living systems to make useful things', minutes: 13, sources: [
          { label: 'Wikipedia, "Biotechnology" (using living systems for useful products)', url: 'https://en.wikipedia.org/wiki/Biotechnology' },
          { label: 'Wikipedia, "Genetics" (the basis of much biotechnology)', url: 'https://en.wikipedia.org/wiki/Genetics' }
        ] },
      { id: 'bioinformatics', title: 'Bioinformatics', kicker: 'Making sense of biological data at scale', minutes: 12, sources: [
          { label: 'Wikipedia, "Bioinformatics" (computational biology)', url: 'https://en.wikipedia.org/wiki/Bioinformatics' },
          { label: 'Wikipedia, "Genomics" (the data bioinformatics works on)', url: 'https://en.wikipedia.org/wiki/Genomics' }
        ] },
      { id: 'neuroscience', title: 'Neuroscience', kicker: 'How nervous systems produce behaviour', minutes: 12, sources: [
          { label: 'Wikipedia, "Neuroscience" (study of the nervous system)', url: 'https://en.wikipedia.org/wiki/Neuroscience' },
          { label: 'Wikipedia, "Nervous system" (the system being studied)', url: 'https://en.wikipedia.org/wiki/Nervous_system' }
        ] },
      { id: 'immunology', title: 'Immunology', kicker: 'How bodies tell self from invader', minutes: 12, sources: [
          { label: 'Wikipedia, "Immunology" (the immune system and its study)', url: 'https://en.wikipedia.org/wiki/Immunology' },
          { label: 'Wikipedia, "Immune system" (defence against invaders)', url: 'https://en.wikipedia.org/wiki/Immune_system' }
        ] },
      { id: 'marine-biology', title: 'Marine Biology', kicker: 'Life in salt water, from plankton to whales', minutes: 12, sources: [
          { label: 'Wikipedia, "Marine biology" (life in the ocean)', url: 'https://en.wikipedia.org/wiki/Marine_biology' },
          { label: 'Wikipedia, "Marine ecosystem" (ocean communities)', url: 'https://en.wikipedia.org/wiki/Marine_ecosystem' }
        ] },
      { id: 'genetics-and-genomics', title: 'Genetics & Genomics', kicker: 'The whole genome, not one gene at a time', minutes: 12, sources: [
          { label: 'Wikipedia, "Genetics" (heredity and variation)', url: 'https://en.wikipedia.org/wiki/Genetics' },
          { label: 'Wikipedia, "Genomics" (whole-genome study)', url: 'https://en.wikipedia.org/wiki/Genomics' }
        ] }
    ] }
  ]
};