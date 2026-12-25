export const DEEP_BIOLOGY_AH = {
  id: 'extra-weird-biology-ah',
  title: 'Weird Biology: Jumping Genes',
  intro:
    'Barbara McClintock found maize genes that could change position. Today we know that transposable elements make up about 45 percent of the human genome. Some are parasites, some are tools, and some are left as fossils.',
  topics: [
    {
      id: 'jumping-genes',
      title: 'Jumping Genes: How Transposons Shaped Genomes',
      kicker: 'Weird Biology',
      minutes: 24,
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
          heading: 'Cut and paste, and copy and paste',
          body:
            '[[Transposons|transposon]] come in two main classes. [[DNA transposons|dna transposon]] move directly. They encode an enzyme called [[transposase|transposase]], which recognises the two ends of the element, cuts it out of the chromosome, and inserts it at a new place. The move leaves a short repeated sequence at the target site, and the break left behind must be repaired by the cell\'s [[DNA repair|dna repair]] machinery. This cut-and-paste move is often called excision.\n\n[[Retrotransposons|retrotransposon]] move by a copy-and-paste route. The element is transcribed into RNA, then the enzyme [[reverse transcriptase|reverse transcriptase]] copies the RNA back into DNA. The new DNA is inserted somewhere else. The old copy stays, so the number of copies can grow. This is why retrotransposons such as LINE-1 make up so much of the genetic material of mammals and plants.\n\nBoth classes occur in many animals and plants, and the names hide differences in structure and control. Some elements are autonomous and make their own proteins. Others are parasites of parasites that use another element\'s enzyme to move. Some are still active, most are broken pieces, and a few have lost their old function and become part of the host.',
        },
        {
          heading: 'Half the human genome',
          body:
            'The first draft of the human genome, published in 2001, showed how wide the mark is. About 45 percent of the sequence is made of transposable elements or their decayed copies. The largest families are [[LINE-1|line-1]], at roughly 17 percent, and [[Alu elements|alu element]], at roughly 10 percent. Alu is a short element of about 300 base pairs. A genome of 3.0 billion base pairs has room for a million such copies (see the worked example below).\n\nThe names are odd but simple. Alu is named after a short sequence that the enzyme AluI cuts, because that sequence sits inside it. The element has no protein-coding genes of its own. It is copied by the machinery of another element, LINE-1. LINE-1 is named as the first long interspersed element, and it makes the proteins that other passive elements borrow.\n\nMaize takes the idea further. The B73 maize genome, published in 2009, is about 2.3 billion base pairs, and about 85 percent of it is transposable elements. Plants and mammals differ in the families that dominate, but both have genomes crowded with movable pieces.\n\nMost human copies cannot jump. Many carry deletions or stop signals. Of roughly half a million LINE-1 copies, only a small number, often estimated at fewer than 100, are still active. Active elements include LINE-1, Alu and a family called SVA. Most of the rest are fossils: residue that records invasions that happened long ago.',
        },
        {
          heading: 'The genome is not a library',
          body:
            'In 1980, Leslie Orgel and Francis Crick, along with other authors writing in the same period, pointed out that a piece of DNA that copies itself does not have to help its host. It only has to get copied. They called it [[selfish DNA|selfish dna]]. Such DNA can spread through a population if it does little harm, or even if it does a little harm, because new copies appear faster than selection removes them. The word junk became attached to the non-coding majority, and junk DNA is now widely misread. The genome is not a library of useful genes with blank space around them.\n\nAt the same time, not every transposable element is a mere parasite. Many are. Some, however, have been tamed, and some have become part of the host\'s machinery. Some pieces serve to control gene expression, and others have left remains that shape how DNA is packed. The argument in evolutionary biology is not whether transposons are selfish or useful. It is the balance, which changes from family to family and over time.\n\nThe question of what counts as function became a public argument. Some writers used the finding that most of the genome is transcribed to argue that junk DNA is not junk at all. The evidence is more careful than that. Many transposon copies are read into RNA and many carry active biochemical marks, yet activity is not the same as purpose. A copy can be transcribed by accident and still be useless to the organism. The honest answer is that some pieces are functional, some are harmlessly noisy and some are harmful, and each claim needs a test.',
        },
        {
          heading: 'Defence lines in the germ line',
          body:
            'Because a transposon can disrupt a gene, hosts have defences. Plants and animals use [[DNA methylation|dna methylation]], the addition of methyl groups to DNA, to mark copies and silence them. In animals, a dedicated small RNA system called the piRNA pathway does this work in the [[germline|germline]]. Piwi proteins read [[piRNAs|pirna]], small RNAs that match the transposon sequence, and use them to target the element\'s RNA for destruction. In 2007, Alexei Aravin and colleagues showed how central this is: in fruit flies with a broken piRNA pathway, transposon expression rose and germ cells suffered DNA damage.\n\nThis is an arms race. A new transposon copy can escape silencing and spread. The host evolves a new piRNA or a new methylation mark. The transposon mutates, and the host follows. Because the germ line is the cell line that passes genes to eggs and sperm, a failure in these defences can affect the next generation, not just one body.',
        },
        {
          heading: 'Worked example: counting copies',
          body:
            'Take one Alu element of about 300 base pairs and one million copies. Multiplying gives 3.0 times 10 to the power 8 base pairs. A haploid human genome has about 3.0 times 10 to the power 9 base pairs, so the copies cover 3.0e8 divided by 3.0e9, which is 0.10, or 10 percent of the genome. That matches the standard estimate for Alu.\n\nThe same sum for coding DNA is smaller. Protein-coding sequence is about 1.5 percent of the genome, or 45 million base pairs. If transposable elements and their remains are about 45 percent, they occupy roughly 1.35 billion base pairs. Divide 1.35 billion by 45 million and the result is 30. The transposon hoard is about 30 times bigger than the part the cell uses as protein recipes.\n\nThe lesson is that the cell has to control a huge amount of DNA that does not code for protein. That is one reason [[epigenetics|epigenetics]] matters so much: the cell needs ways to decide which of those millions of copies stay quiet.',
        },
        {
          heading: 'Domesticated pieces',
          body:
            'Some transposable elements have been turned into tools the host needs. The clearest case is the placenta. Mammals from several different groups carry genes called [[syncytin|syncytin]] that help cells fuse and form the placenta. Syncytin comes from an envelope gene of an [[endogenous retrovirus|endogenous retrovirus]], a virus that wrote itself into the genome long ago and stayed there. The same capture happened more than once, in primates and in mice. The old viral tool for fusing with cells became the host\'s tool for building a womb.\n\nThe capture of viral genes is not limited to syncytin. Pieces of endogenous retroviruses also appear as regulatory elements that are active in the immune system and in early embryos. Researchers compare the same positions in related species to see when a piece was captured. Cases where the same virus family was captured in several lineages suggest that the opportunity can repeat. The general lesson is that a conflict between a virus and a host can end with the host using a piece of the invader as a tool.\n\nRegulatory sequences have also been borrowed. When a transposon lands near a gene, its own switches can become part of that gene\'s control region. In 2016, Chuong, Elde and Feschotte reviewed the evidence and argued that past waves of transposon invasion helped build gene-regulatory networks. The claim is careful. It is not that every element helps, but that the genome has had many chances to make use of the pieces that stayed.',
        },
        {
          heading: 'When a jump does harm, and when it helps',
          body:
            '[[Insertional mutagenesis|insertional mutagenesis]] is the term for damage caused when an element lands in a gene. The gene can be cut, and its message can be destroyed or edited. In 1988, a team led by Haig Kazazian found that a LINE-1 insertion in the factor VIII gene causes a form of haemophilia A. This was the first known active human transposon. Still, new insertions happen at a low rate. New Alu insertions are thought to occur in about one in twenty human births, and most people carry a handful of insertions that arose in their own line.\n\nThere is a useful side. Transposons are tools in research. Engineered transposons can insert a gene into a fly, a fish or a plant, and insertional mutations reveal which gene was hit. In human genetics, Alu insertion polymorphisms serve as neutral markers of ancestry, because an insertion at a particular site is almost never reversed exactly. Retrotransposons also leave scars of past events, so the position of an element can help date a lineage.\n\nResearch tools based on transposons also have limits. A cut-and-paste element can land more than once in a cell, and the new copy may carry part of the element itself. Researchers therefore check where each element inserted. For gene therapy in humans, the sites matter for safety, because an insertion near a cancer gene can be dangerous. The same property that makes a transposon useful for finding genes in a laboratory dish makes it risky as a treatment.',
        },
        {
          heading: 'Open questions',
          body:
            'How many transposons are active in a human germ line, and what controls the few that escape? Why do some families spread in one species and stay quiet in a close relative? How do piRNAs choose their targets, and how does the host tell an old copy from a useful piece of regulation?\n\nIn medicine, insertions in tumours and in ageing tissue are active research topics. In evolution, a favourite question is whether bursts of transposons help species split or change their gene control. The evidence is suggestive and hard to pin down.\n\nOne live question is how much of the genome\'s non-coding sequence is kept because it does a job, and how much is tolerated because removing it costs little. Measuring that requires comparing many genomes and testing predicted control elements one by one. A second question is about time: a transposon that is quiet in one species for millions of years can become active again. Much of the history is still written in the sequence, but reading it is a slow job.\n\nThe field has moved far from 1950, when a careful maize breeder was told that genes do not jump. The lesson of the last seventy years is that a genome is a working, moving system, not a fixed blueprint.',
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
          label: 'Lander et al., Initial sequencing and analysis of the human genome (2001)',
          url: 'https://doi.org/10.1038/35057062',
        },
        {
          label: 'Schnable et al., The B73 maize genome: complexity, diversity and dynamics (2009)',
          url: 'https://doi.org/10.1126/science.1178534',
        },
        {
          label: 'Orgel and Crick, Selfish DNA: the ultimate parasite (1980)',
          url: 'https://doi.org/10.1038/284604a0',
        },
        {
          label: 'Kazazian, Mobile elements: drivers of genome evolution (2004)',
          url: 'https://doi.org/10.1126/science.1089670',
        },
        {
          label: 'Batzer and Deininger, Alu repeats and human genomic diversity (2002)',
          url: 'https://doi.org/10.1038/nrg798',
        },
        {
          label: 'Aravin et al., The Piwi-piRNA pathway provides an adaptive defense in the transposon arms race (2007)',
          url: 'https://doi.org/10.1126/science.1146484',
        },
        {
          label: 'Chuong, Elde and Feschotte, Regulatory activities of transposable elements: from conflicts to benefits (2016)',
          url: 'https://doi.org/10.1038/nrg.2016.139',
        },
        {
          label: 'Bourque et al., Ten things you should know about transposable elements (2018)',
          url: 'https://doi.org/10.1186/s13059-018-1577-z',
        },
      ],
    },
  ],
};
