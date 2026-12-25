export const DEEP_BIOLOGY_AH = {
  id: 'extra-weird-biology-ah',
  title: 'Weird Biology: Jumping Genes',
  intro:
    'Barbara McClintock found maize genes that could change position. Today we know that transposable elements make up about 45 percent of the human genome. Some are parasites, some are tools, and some are fossils. They built parts of the immune system and they cause disease.',
  topics: [
    {
      id: 'jumping-genes',
      title: 'Jumping Genes: How Transposons Shaped Genomes',
      kicker: 'Weird Biology',
      minutes: 28,
      reviewed: false,
      story:
        'In the 1940s, Barbara McClintock was studying maize at Cold Spring Harbor on Long Island. She crossed plants whose chromosome 9 carried a broken end and saw the break move from one place to another in different cells. She found a locus she called Ds, short for Dissociation, where the chromosome broke, and another locus called Ac, short for Activator, which controlled when the break happened. Broken pieces sometimes rejoined in new places. Her conclusion was strange for the time: the position of a gene could change. She called Ac and Ds [[controlling elements|controlling element]] and argued that the [[genome|genome]] was not a fixed string of instructions. Most geneticists doubted the idea. Later, bacteria showed mobile DNA, and sequencing confirmed it. McClintock received the Nobel Prize in Physiology or Medicine in 1983. Today about 45 percent of the human genome is seen to consist of transposable elements or their remains.',
      sections: [
        {
          heading: 'A plant that edited its own genome',
          body:
            'McClintock grew maize and looked at kernels with speckles and patches of colour. The colour depended on pigment genes that seemed to switch on and off during development. The pattern made sense if a controlling element could move into a pigment gene and later leave, changing the gene\'s activity in individual cells. Each patch of colour was a group of cells descended from one cell in which the element had jumped.\n\nLater molecular work explained the Ac and Ds pair. Ac makes a transposase, the enzyme that cuts DNA and inserts the element. Ds is a damaged copy of Ac. It cannot make its own enzyme, but it can move or break the chromosome when Ac supplies the transposase in the same cell. That is why the two elements behaved as a pair: one gave the order and the other moved. McClintock saw this pattern from crosses and colour spots before anyone could read a DNA sequence.\n\nThe work was careful and slow. Maize has a long generation time, and each cross took a season. Her 1950 paper, The origin and behavior of mutable loci in maize, laid out the idea. In 1984, after other labs had shown mobile DNA in bacteria, yeast and fruit flies, she published a review called The significance of responses of the genome to challenge. By then, the idea that genomes contain movable pieces was no longer treated as an oddity.',
        },
        {
          heading: 'Jumping genes in bacteria and flies',
          body:
            'Bacteria gave the idea a second start. In the 1970s, researchers studying E. coli found [[insertion sequences|insertion sequence]]: short stretches of DNA that could appear at new places in a gene and switch it off. Some of these elements carried antibiotic resistance genes with them when they moved. The word transposon was coined for such a movable piece, and the bacterial work showed that the phenomenon was general. A transposon can sit on a plasmid and move to the chromosome, or the other way round.\n\nFruit flies gave a third case, with a twist. In the 1970s, crosses between certain laboratory Drosophila strains produced offspring with mutations, sterility and chromosome rearrangements. The condition was called [[hybrid dysgenesis|hybrid dysgenesis]]. In 1982, Bingham, Kidwell and Rubin showed that the cause was a family of movable elements they named the [[P elements|p element]]. P elements were present at 30 to 50 copies per haploid genome in all P strains examined and apparently absent from all M strains. They moved often in the hybrid offspring, and chromosomes from those hybrids carried new copies. The breakpoints of chromosome rearrangements were sites where P elements sat. The same elements later became a standard tool for inserting genes into the fruit fly.',
        },
        {
          heading: 'Cut and paste, and copy and paste',
          body:
            '[[Transposons|transposon]] come in two main classes. [[DNA transposons|dna transposon]] move directly. They encode an enzyme called [[transposase|transposase]], which recognises the two ends of the element, cuts it out of the chromosome, and inserts it at a new place. The move leaves a short repeated sequence at the target site, and the break left behind must be repaired by the cell\'s [[DNA repair|dna repair]] machinery. This cut-and-paste move is often called excision.\n\n[[Retrotransposons|retrotransposon]] move by a copy-and-paste route. The element is transcribed into RNA, then the enzyme [[reverse transcriptase|reverse transcriptase]] copies the RNA back into DNA. The new DNA is inserted somewhere else by an enzyme called [[integrase|integrase]] or by machinery that performs a similar job. The old copy stays, so the number of copies can grow. This is why retrotransposons such as LINE-1 make up so much of the genetic material of mammals and plants.\n\nBoth classes occur in many animals and plants, and the names hide differences in structure and control. Some elements are autonomous and make their own proteins. Others are parasites of parasites that use another element\'s enzyme to move. Some are still active, most are broken pieces, and a few have lost their old function and become part of the host.',
        },
        {
          heading: 'Half the human genome',
          body:
            'The first draft of the human genome, published in 2001, showed how wide the mark is. About 45 percent of the sequence is made of transposable elements or their decayed copies. The largest families are [[LINE-1|line-1]], at roughly 17 percent, and [[Alu elements|alu element]], at roughly 10 percent. Alu is a short element of about 300 base pairs. A genome of 3.0 billion base pairs has room for a million such copies (see the worked example below).\n\nThe names are odd but simple. Alu is named after a short sequence that the enzyme AluI cuts, because that sequence sits inside it. The element has no protein-coding genes of its own. It is copied by the machinery of another element, LINE-1. LINE-1 is named as the first long interspersed element, and it makes the proteins that other passive elements borrow.\n\nA complete human genome in 2022 made the picture fuller. Nurk and colleagues presented a sequence of 3.055 billion base pairs that filled the last 8 percent of the genome, including the centromeric satellite arrays, recent segmental duplications and the short arms of all five acrocentric chromosomes. The new sequence added nearly 200 million base pairs and 1,956 gene predictions, 99 of them predicted to code for protein. Much of the newly finished sequence is repeat-rich, which fits the view that movable elements shape even the parts of the genome that are hardest to read.\n\nMaize takes the idea further. The B73 maize genome, published in 2009, is about 2.3 billion base pairs, and about 85 percent of it is transposable elements. Plants and mammals differ in the families that dominate, but both have genomes crowded with movable pieces.\n\nMost human copies cannot jump. Many carry deletions or stop signals. Of roughly half a million LINE-1 copies, only a small number, often estimated at fewer than 100, are still active. Active elements include LINE-1, Alu and a family called SVA. Most of the rest are fossils: residue that records invasions that happened long ago.',
        },
        {
          heading: 'The genome is not a library',
          body:
            'In 1980, Leslie Orgel and Francis Crick, along with other authors writing in the same period, pointed out that a piece of DNA that copies itself does not have to help its host. It only has to get copied. They called it [[selfish DNA|selfish dna]]. Such DNA can spread through a population if it does little harm, or even if it does a little harm, because new copies appear faster than selection removes them. The word junk became attached to the non-coding majority, and junk DNA is now widely misread. The genome is not a library of useful genes with blank space around them.\n\nPopulation size turns out to matter. In 2003, Lynch and Conery argued that many features of complex genomes, including the number of copies of mobile elements and the spread of spliceosomal introns, arose passively in response to long-term reductions in [[effective population size|effective population size]] that came with larger body size. In a large population, natural selection is strong relative to random change. In a small population, slightly harmful DNA can drift upward in number. This model does not say that every transposon is useless. It says that much of the extra DNA in a complex genome may have accumulated without helping its owner, and that natural selection later had new raw material to work with.\n\nAt the same time, not every transposable element is a mere parasite. Many are. Some, however, have been tamed, and some have become part of the host\'s machinery. Some pieces serve to control gene expression, and others have left remains that shape how DNA is packed. The argument in evolutionary biology is not whether transposons are selfish or useful. It is the balance, which changes from family to family and over time.\n\nThe question of what counts as function became a public argument. Some writers used the finding that most of the genome is transcribed to argue that junk DNA is not junk at all. The evidence is more careful than that. Many transposon copies are read into RNA and many carry active biochemical marks, yet activity is not the same as purpose. A copy can be transcribed by accident and still be useless to the organism. The honest answer is that some pieces are functional, some are harmlessly noisy and some are harmful, and each claim needs a test.',
        },
        {
          heading: 'Repeats across plants, from maize to wheat',
          body:
            'Maize is not the only plant with a repeat-heavy genome. Bread wheat gives a useful comparison. In 2018, the International Wheat Genome Sequencing Consortium published an annotated reference for hexaploid bread wheat, built from 21 chromosome-like pieces called pseudomolecules. The assembly covered an estimated 94 percent of the genome and contained 107,891 high-confidence gene models. A standard figure for the wheat genome size is about 16 billion base pairs, roughly five times the human genome, and most of it is transposable elements, with common estimates near 85 percent.\n\nBread wheat is [[hexaploid|hexaploid]], which means it carries six chromosome sets from three ancestral species, named the A, B and D subgenomes. Each subgenome has its own copy of many genes. The 2018 paper showed how gene families involved in environmental adaptation and in end-use quality are distributed across the three subgenomes. The comparison with maize is simple: two crop plants with large genomes, both crowded with repeats, separated by well over a hundred million years of evolution. In both, most of the DNA is not protein-coding, and much of the rest is movable or decayed movable material.\n\nHuge genomes are not rare accidents in plants. Polyploidy, repeat accumulation and the ability to tolerate both are common. Animals with large genomes tend to reach the same result by other routes, such as a slow loss of DNA and a long history of repeat activity.',
        },
        {
          heading: 'Defence lines in the germ line',
          body:
            'Because a transposon can disrupt a gene, hosts have defences. Plants and animals use [[DNA methylation|dna methylation]], the addition of methyl groups to DNA, to mark copies and silence them. In animals, a dedicated small RNA system called the piRNA pathway does this work in the [[germline|germline]]. Piwi proteins read [[piRNAs|pirna]], small RNAs that match the transposon sequence, and use them to target the element\'s RNA for destruction. In 2007, Alexei Aravin and colleagues showed how central this is: in fruit flies with a broken piRNA pathway, transposon expression rose and germ cells suffered DNA damage.\n\nThis is an arms race. A new transposon copy can escape silencing and spread. The host evolves a new piRNA or a new methylation mark. The transposon mutates, and the host follows. Because the germ line is the cell line that passes genes to eggs and sperm, a failure in these defences can affect the next generation, not just one body.',
        },
        {
          heading: 'Small RNAs and the plant defence line',
          body:
            'Plants also have a defence line against jumping genes, and it works through small RNAs. The pathway is called [[RNA-directed DNA methylation|rna-directed dna methylation]], or RdDM. In 2014, Matzke and Mosher described it as the major small RNA-mediated epigenetic pathway in plants. It needs two plant-specific RNA polymerases, Pol IV and Pol V, and a set of accessory proteins. Pol IV makes short RNAs from a template, and those small RNAs guide the methylation machinery to matching DNA. Pol V makes a scaffold RNA that helps bring the machinery to the right place.\n\nThe pathway transcriptionally represses a subset of transposons and genes. It also takes part in pathogen defence, responses to stress, reproduction and communication between alleles and between cells. RdDM is one reason plant genomes can carry so many transposons without falling apart. The same methylation marks can pass through cell divisions and, in some cases, through generations, which is the link to imprinting (see the lesson on genomic imprinting).\n\nThere is a catch for plants. Because RdDM can silence a gene near a transposon, an insertion that lands near a useful gene can switch that gene off by accident. Methylation can also spread into neighbouring DNA. A jump that does not break a gene can therefore still change its activity, and the change may last longer than the element stays at that site.',
        },
        {
          heading: 'Domesticated pieces',
          body:
            'Some transposable elements have been turned into tools the host needs. The clearest case is the placenta. Mammals from several different groups carry genes called [[syncytin|syncytin]] that help cells fuse and form the placenta. Syncytin comes from an envelope gene of an [[endogenous retrovirus|endogenous retrovirus]], a virus that wrote itself into the genome long ago and stayed there. The same capture happened more than once, in primates and in mice. The old viral tool for fusing with cells became the host\'s tool for building a womb.\n\nThe capture of viral genes is not limited to syncytin. Pieces of endogenous retroviruses also appear as regulatory elements that are active in the immune system and in early embryos. Researchers compare the same positions in related species to see when a piece was captured. Cases where the same virus family was captured in several lineages suggest that the opportunity can repeat. The general lesson is that a conflict between a virus and a host can end with the host using a piece of the invader as a tool.\n\nRegulatory sequences have also been borrowed. When a transposon lands near a gene, its own switches can become part of that gene\'s control region. In 2016, Chuong, Elde and Feschotte reviewed the evidence and argued that past waves of transposon invasion helped build gene-regulatory networks. The claim is careful. It is not that every element helps, but that the genome has had many chances to make use of the pieces that stayed.',
        },
        {
          heading: 'An immune system built from a jumping gene',
          body:
            'The best example of a domesticated transposon sits in the immune system of every jawed vertebrate. Antibodies and T-cell receptors must recognise an almost endless range of targets. Their genes achieve this by cutting and joining a set of gene segments in different combinations, a process called [[V(D)J recombination|v(d)j recombination]]. The reaction is catalysed by two proteins, [[RAG1|rag1]] and [[RAG2|rag2]].\n\nIn 2005, Kapitonov and Jurka showed that the catalytic core of RAG1 is closely related to the transposase of a family of DNA transposons called [[Transib transposons|transib transposon]]. The short signal sequences that RAG1 and RAG2 recognise at the ends of gene segments resemble the end repeats of those transposons. The authors proposed that the vertebrate recombination system evolved from an ancient transposon. In 2015, Huang and colleagues reported transposons in sea urchins, starfish and oysters that carry both RAG1-like and RAG2-like genes side by side, which strengthens the case that both proteins came from one element. An ancient jumping gene was repurposed to create the machinery that makes immune diversity.\n\nDomestication is wider than this one case. In 2017, Jangam, Feschotte and Betran reviewed many examples in which transposable element proteins were taken over by hosts as defences against viruses, other invasive agents and transposons themselves. Some of the very tools that silence jumping genes were once made by jumping genes. This is the strongest version of the argument that the genome is not a battlefield with a clear front line. Conflict can end in cooperation.',
        },
        {
          heading: 'When a jump does harm, and when it helps',
          body:
            '[[Insertional mutagenesis|insertional mutagenesis]] is the term for damage caused when an element lands in a gene. The gene can be cut, and its message can be destroyed or edited. In 1988, a team led by Haig Kazazian found that a LINE-1 insertion in the factor VIII gene causes a form of haemophilia A. This was the first known active human transposon.\n\nLater work showed how broad the problem is. In 2016, Hancks and Kazazian reviewed the evidence and noted that LINE-1 is the only active autonomous transposable element in humans. It moves its own RNA to new places and can also carry other RNAs with it, including Alu, SVA and occasionally cellular RNAs. By that review, 124 LINE-1-mediated insertions had been reported to cause genetic disease in humans. Most insertions do not cause a single-gene disease, but a small number land in a sensitive place.\n\nNew insertions happen at a low rate. New Alu insertions are thought to occur in about one in twenty human births, and most people carry a handful of insertions that arose in their own line. The next worked example compares that rate with the far larger number of single-base changes.\n\nThere is a useful side. Transposons are tools in research. Engineered transposons can insert a gene into a fly, a fish or a plant, and insertional mutations reveal which gene was hit. In human genetics, Alu insertion polymorphisms serve as neutral markers of ancestry, because an insertion at a particular site is almost never reversed exactly. Retrotransposons also leave scars of past events, so the position of an element can help date a lineage.',
        },
        {
          heading: 'Jumping genes in the brain',
          body:
            'Jumping genes are not limited to the germ line. In 2011, Baillie and colleagues reported somatic retrotransposition in the human brain. They studied the hippocampus and the caudate nucleus from three individuals and found 7,743 putative somatic LINE-1 insertions, 13,692 somatic Alu insertions and 1,350 SVA insertions. The word putative matters for the LINE-1 count: each insertion is inferred from sequence reads, not seen under a microscope, and some calls may be errors. Even so, the numbers were far above earlier estimates.\n\nThe paper noted that at least 50 percent of the human genome is derived from retrotransposons, with three active families, LINE-1, Alu and SVA. Epigenetic and post-transcriptional suppression normally blocks retrotransposition in the [[somatic cell|somatic cell]], with exceptions in early embryos and some cancers. The insertions they mapped were not random: new copies landed in protein-coding genes that are switched on in the brain. This suggested that somatic insertions are not just noise and may add genetic variety to the cells of one brain.\n\nThe finding started a field. Later work looked for such insertions in single neurons and asked whether they are common enough to matter for brain function or disease. The answers are still debated, because a few reads can look like an insertion by chance. What is not in doubt is that the human brain can carry new transposon insertions, and that the quiet state of transposons is never perfect.',
        },
        {
          heading: 'Transposons in ageing',
          body:
            'Ageing is another place where transposon control can slip. In 2013, De Cecco and colleagues studied mouse tissues and found that several families of retrotransposable elements start to be transcribed during normal ageing. In advanced age, the expression rises to the point of active [[transposition|transposition]], meaning new copies move into DNA. The changes appeared in several tissues. Calorie restriction, a feeding regime that slows ageing in mice, counteracted the effect. The authors also found that retrotransposition becomes active in naturally occurring cancers of the mouse.\n\nThey proposed that somatic retrotransposition is a previously unappreciated ageing process, and that mobilisation of elements may contribute to the progressive dysfunction of ageing cells. The idea is easy to state and hard to prove. One difficulty is that old cells often have leaky control of many genes, so more transposon RNA may be a sign of decline rather than a cause. Tests are now trying to block transposition and see whether ageing slows or health improves. The mouse result does not mean that the same process happens in the same way in people, but it gives a clear hypothesis to test.',
        },
        {
          heading: 'The travellers: horizontal transfer',
          body:
            'Transposons can also cross species boundaries. The process is called horizontal transfer: a piece of DNA moves from one species to another without parent-to-child inheritance. In 2018, Gilbert and Feschotte reviewed the evidence and made a strong claim. Most eukaryotic transposable elements owe part of their evolutionary success to horizontal transfer events, which let them invade new species. Viruses act as vectors in some cases and also as a direct source of genetic material.\n\nThe examples are varied. Some elements appear in related species with almost identical sequence, too close for ordinary evolution, which suggests a recent transfer. Others appear in distantly related animals, such as insects and vertebrates, which points to a vector that ignores the host family tree. The authors also compiled cases where a new host function or phenotype can be traced to a horizontally acquired transposon or viral sequence. They argue that horizontal inheritance has had a more profound effect on eukaryotic evolution than is usually recognised.\n\nHorizontal transfer is now part of the standard picture of mobile DNA. It means that a species can gain a tool that another species evolved, which makes the genome less like a closed library and more like a market. It also complicates the project of tracking ancestry: not every gene, and not every element, follows the tree of the host.',
        },
        {
          heading: 'Worked example: counting copies',
          body:
            'Take one Alu element of about 300 base pairs and one million copies. Multiplying gives 3.0 times 10 to the power 8 base pairs. A haploid human genome has about 3.0 times 10 to the power 9 base pairs, so the copies cover 3.0e8 divided by 3.0e9, which is 0.10, or 10 percent of the genome. That matches the standard estimate for Alu.\n\nThe same sum for coding DNA is smaller. Protein-coding sequence is about 1.5 percent of the genome, or 45 million base pairs. If transposable elements and their remains are about 45 percent, they occupy roughly 1.35 billion base pairs. Divide 1.35 billion by 45 million and the result is 30. The transposon hoard is about 30 times bigger than the part the cell uses as protein recipes.\n\nThe lesson is that the cell has to control a huge amount of DNA that does not code for protein. That is one reason [[epigenetics|epigenetics]] matters so much: the cell needs ways to decide which of those millions of copies stay quiet.',
        },
        {
          heading: 'Worked example: insertions against single-base changes',
          body:
            'Single-base changes and transposon insertions both arrive as new mutations, but their rates are very different. Take the standard human point mutation rate of about 1.2 times 10 to the power minus 8 per base per generation. A haploid genome of 3.0 times 10 to the power 9 base pairs therefore receives about 3.0e9 times 1.2e-8 = 36 new single-base changes per gamete. Across the 1.5 percent of the genome that codes for protein, that is 36 times 0.015 = 0.54 changes per gamete, or about 1.1 per child from two parents.\n\nNow turn to Alu insertions. If they arise at about one in twenty births, the rate is 0.05 per child. Each insertion lands at random, so the chance that it lands in coding DNA is about 1.5 percent. That gives 0.05 times 0.015 = 0.00075 coding Alu insertions per child.\n\nDivide 1.1 by 0.00075 and the result is about 1,470. In this rough model, single-base changes in coding DNA are around a thousand times more common than new Alu insertions in coding DNA. The exact numbers depend on the rate estimate and on the share of the genome counted as coding, so treat this as an order-of-magnitude comparison. The point is that transposons are not the main source of new coding mutations in people, even though their old copies make up nearly half of the genome.',
        },
        {
          heading: 'Worked example: how fast did Alu copies pile up?',
          body:
            '[[Alu elements|alu element]] are useful for another calculation. In 2002, Batzer and Deininger wrote that during the past 65 million years, Alu elements have propagated to more than one million copies in primate genomes. Use the round number of 1.0 million copies and 65 million years.\n\nOne million copies divided by 65 million years gives about 0.015 copies per year. Invert that: on average, one new fixed copy arose every 1 divided by 0.015, or about 65 years. A human generation of 25 years gives 25 divided by 65, or about 0.38 copies per generation. If the generation length is 30 years, the figure is about 0.46 copies per generation.\n\nThese are net averages, not the original speed. Many insertions are lost or stay rare, and activity comes in bursts and follows waves. Some copies appeared in a common ancestor and are shared by all primates; others remain polymorphic. The calculation shows only the average pace of the copies that became fixed. Still, it makes the scale clear: a family of short elements grew from a few copies to more than a million in a period that is short on a geological scale, and every one of those copies started as an insertion into a genome.',
        },
        {
          heading: 'Tools built from jumping genes',
          body:
            'Geneticists rarely wait for nature to do the work. P elements supplied a natural system for inserting DNA into the fruit fly, and molecular versions of the system became a standard method for adding genes to Drosophila. The trick is general: a transposon carried on a plasmid can deliver a chosen gene, and the cell keeps the new copy if the transposon succeeds.\n\nA second example came from fish. In 1997, Ivics and colleagues rebuilt an active transposon from inactive members of the Tc1-like family found in salmonid fish. They named it [[Sleeping Beauty|sleeping beauty]]. They corrected the mutations that had disabled the ancient transposase, restored a working enzyme, and showed that the rebuilt element could cut and paste in fish cells and also in mouse and human cells. Sleeping Beauty became a tool for genetic transformation and insertional mutagenesis, and later versions were made more active. It is a neat case of palaeogenetics in reverse: looking at dead copies, working out what the active ancestor looked like, and building it.\n\n[[Transposon tagging|transposon tagging]] uses the same idea for discovery. If a transposon inserts into a gene and changes the organism\'s appearance, the inserted piece acts as a tag that marks the gene. Researchers can then find the gene by following the tag. Many genes were first found this way in maize, flies and plants. The method is not tidy: an element can land more than once in a cell, and the new copy may carry part of the element itself. Researchers therefore check where each element inserted.',
        },
        {
          heading: 'Transposons in medicine and gene therapy',
          body:
            'The same property that makes a transposon useful for finding genes in a laboratory dish makes it risky as a treatment. For gene therapy in humans, the sites matter for safety, because an insertion near a cancer gene can be dangerous. Early gene therapy trials that used viral insertions hit this problem, and researchers now design vectors with safer landing sites and check where the DNA went. Sleeping Beauty and similar transposons are being studied for delivering genes, with safety tests as a central part of the work.\n\nThere is another medical link. In tumours and in ageing tissue, transposon activity is being measured to see whether it contributes to damage over time. The evidence is still developing. What is clear is that a genome that contains half a genome of movable pieces must keep them under control for the whole of a long life.',
        },
        {
          heading: 'Open questions',
          body:
            'How many transposons are active in a human germ line, and what controls the few that escape? Why do some families spread in one species and stay quiet in a close relative? How do piRNAs choose their targets, and how does the host tell an old copy from a useful bit of regulation?\n\nIn medicine, insertions in tumours and in ageing tissue are active research topics. In evolution, a favourite question is whether bursts of transposons help species split or change their gene control. The evidence is suggestive and hard to pin down.\n\nOne live question is how much of the genome\'s non-coding sequence is kept because it does a job, and how much is tolerated because removing it costs little. Measuring that requires comparing many genomes and testing predicted control elements one by one. A second question is about time: a transposon that is quiet in one species for millions of years can become active again. Much of the history is still written in the sequence, but reading it is a slow job.\n\nThe field has moved far from 1950, when a careful maize breeder was told that genes do not jump. The lesson of the last seventy years is that a genome is a working, moving system, not a fixed blueprint.\n\nTwo newer questions follow from the sections above. How often does a transposon jump from one species to another, and what does that do to a genome? And how much do somatic insertions matter in a normal human brain over a lifetime, as opposed to in tumours or in mice? Both need better ways to detect rare insertions in single cells.',
        },
      ],
      connections: [
        'Genomic Imprinting: The Parental Tug of War: both topics depend on chemical marks that decide which DNA stays active.',
        'The Evolution of Antibiotic Resistance: transposons can carry resistance genes from one DNA molecule to another, which speeds the spread of resistance.',
        'Horizontal Gene Transfer: both deal with DNA that moves between places or between organisms, beyond the usual parent-to-child route.',
      ],
      uncertainty:
        'How host cells tell old transposon copies from useful control elements, how many human elements are still active, how often transposon bursts drive major evolutionary change, and how insertions contribute to cancer and ageing are open.',
      career: 'Geneticists, genomicists, evolutionary biologists, plant breeders, molecular biologists and bioinformaticians.',
      sources: [
        {
          label: 'McClintock, The origin and behavior of mutable loci in maize (1950)',
          url: 'https://doi.org/10.1073/pnas.36.6.344',
        },
        {
          label: 'McClintock, The significance of responses of the genome to challenge (1984)',
          url: 'https://doi.org/10.1126/science.15739260',
        },
        {
          label: 'Orgel and Crick, Selfish DNA: the ultimate parasite (1980)',
          url: 'https://doi.org/10.1038/284604a0',
        },
        {
          label: 'Bingham, Kidwell and Rubin, The molecular basis of P-M hybrid dysgenesis: the role of the P element (1982)',
          url: 'https://doi.org/10.1016/0092-8674(82)90463-9',
        },
        {
          label: 'Ivics et al., Molecular reconstruction of Sleeping Beauty, a Tc1-like transposon from fish (1997)',
          url: 'https://doi.org/10.1016/s0092-8674(00)80436-5',
        },
        {
          label: 'Lander et al., Initial sequencing and analysis of the human genome (2001)',
          url: 'https://doi.org/10.1038/35057062',
        },
        {
          label: 'Batzer and Deininger, Alu repeats and human genomic diversity (2002)',
          url: 'https://doi.org/10.1038/nrg798',
        },
        {
          label: 'Lynch and Conery, The origins of genome complexity (2003)',
          url: 'https://doi.org/10.1126/science.1089370',
        },
        {
          label: 'Kazazian, Mobile elements: drivers of genome evolution (2004)',
          url: 'https://doi.org/10.1126/science.1089670',
        },
        {
          label: 'Kapitonov and Jurka, RAG1 core and V(D)J recombination signal sequences were derived from Transib transposons (2005)',
          url: 'https://doi.org/10.1371/journal.pbio.0030181',
        },
        {
          label: 'Aravin et al., The Piwi-piRNA pathway provides an adaptive defense in the transposon arms race (2007)',
          url: 'https://doi.org/10.1126/science.1146484',
        },
        {
          label: 'Schnable et al., The B73 maize genome: complexity, diversity and dynamics (2009)',
          url: 'https://doi.org/10.1126/science.1178534',
        },
        {
          label: 'Huang et al., Evolution of the RAG1-RAG2 locus: both proteins came from the same transposon (2015)',
          url: 'https://doi.org/10.1186/s13062-015-0055-8',
        },
        {
          label: 'Chuong, Elde and Feschotte, Regulatory activities of transposable elements: from conflicts to benefits (2016)',
          url: 'https://doi.org/10.1038/nrg.2016.139',
        },
        {
          label: 'Hancks and Kazazian, Roles for retrotransposon insertions in human disease (2016)',
          url: 'https://doi.org/10.1186/s13100-016-0065-9',
        },
        {
          label: 'Jangam, Feschotte and Betran, Transposable element domestication as an adaptation to evolutionary conflicts (2017)',
          url: 'https://doi.org/10.1016/j.tig.2017.07.011',
        },
        {
          label: 'Bourque et al., Ten things you should know about transposable elements (2018)',
          url: 'https://doi.org/10.1186/s13059-018-1577-z',
        },
        {
          label: 'Nurk et al., The complete sequence of a human genome (2022)',
          url: 'https://doi.org/10.1126/science.abj6987',
        },
        {
          label: 'International Wheat Genome Sequencing Consortium, Shifting the limits in wheat research and breeding using a fully annotated reference genome (2018)',
          url: 'https://doi.org/10.1126/science.aar7191',
        },
        {
          label: 'Matzke and Mosher, RNA-directed DNA methylation: an epigenetic pathway of increasing complexity (2014)',
          url: 'https://doi.org/10.1038/nrg3683',
        },
        {
          label: 'Baillie et al., Somatic retrotransposition alters the genetic landscape of the human brain (2011)',
          url: 'https://doi.org/10.1038/nature10531',
        },
        {
          label: 'De Cecco et al., Transposable elements become active and mobile in the genomes of aging mammalian somatic tissues (2013)',
          url: 'https://doi.org/10.18632/aging.100621',
        },
        {
          label: 'Gilbert and Feschotte, Horizontal acquisition of transposable elements and viral sequences: patterns and consequences (2018)',
          url: 'https://doi.org/10.1016/j.gde.2018.02.007',
        },
      ],
    },
  ],
};
