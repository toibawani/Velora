export const DEEP_BIOLOGY_AD = {
  id: 'extra-weird-biology-ad',
  title: 'Weird Biology: CRISPR and Bacterial Immunity',
  intro:
    'Bacteria live under constant attack from viruses called bacteriophages. One defence keeps a genetic record of past attackers and uses RNA guides to cut them. The system is called CRISPR. Today it is used to edit the DNA of plants, animals and people.',
  topics: [
    {
      id: 'crispr-and-bacterial-immunity',
      title: 'CRISPR: The Bacterial Memory That Became a Gene Editor',
      kicker: 'Weird Biology',
      minutes: 24,
      reviewed: false,
      story:
        'In 2007, a small team at a food company in France was trying to protect bacterial cultures used to make yogurt and cheese from viruses. Rodolphe Barrangou and colleagues infected a culture of Streptococcus thermophilus with a virus. Most of the culture died. A few cells survived, and the survivors had added a short piece of DNA to a strange array of repeats in their genome. The new piece matched the virus. When the team removed the piece, the cells lost their resistance.\n\nThis array is called a [[CRISPR array|crispr array]]. Its short repeats, separated by unique spacers, had first been noticed in 1987, but their job was unknown. The 2007 experiment showed that bacteria can store a memory of an infection and pass it to their descendants. Five years later, researchers turned that memory into a tool that cuts DNA at a chosen address.',
      sections: [
        {
          heading: 'The most common enemies on Earth',
          body:
            '[[Bacteriophages|bacteriophage]] are viruses that infect bacteria. They are the most numerous biological entities on Earth: a litre of seawater can hold billions of them. A phage attaches to a bacterial cell, injects its DNA and uses the cell to make copies. Soon the cell bursts and releases new phages. Some phages instead slip their DNA into the bacterial chromosome and wait; these dormant prophages can wake later and make new viruses. A defence system must cope with active infections and with dormant DNA, and CRISPR can do both.\n\nBacteria have many defences. The oldest known is the restriction-modification system: a [[restriction enzyme]] cuts DNA at a short sequence, and the cell marks its own DNA so that only foreign DNA is destroyed. That defence is fast but general. It does not keep a record of a specific attacker. CRISPR does. The name comes from clustered regularly interspaced short palindromic repeats, but the mechanism is easier to describe than the name.',
        },
        {
          heading: 'A strange array with a memory',
          body:
            'In 1987, Japanese researchers studying E. coli noticed an unusual pattern in a gene: short repeats of 29 bases separated by 32 or 33 bases of different sequence. Similar arrays turned up in many bacteria and archaea. The repetitive part gave them their initials later, in 2002. The name CRISPR was coined by Ruud Jansen and colleagues, who also described the first cas genes next to the repeats. The [[spacers|spacer]] were unique and changed from strain to strain.\n\nIn 2005, Francisco Mojica and colleagues compared spacers with sequence databases and found that many spacers matched phages or plasmids. A second team, led by Bolotin, reported the same year that spacers came from extrachromosomal elements. Both papers argued that the array was an immune memory. Genes for CRISPR-associated proteins, called cas genes, sit beside the array. The idea was testable: if the array is a memory, then losing a spacer should remove resistance to the matching phage, and gaining one should create it.',
        },
        {
          heading: 'Three stages: adapt, make a guide, cut',
          body:
            'The CRISPR pathway runs in three stages. In the first, adaptation, a complex of two proteins called [[cas1-cas2]] grabs a short piece of DNA from the invader and inserts it into the array, next to the newest spacer. The piece chosen is called a [[protospacer]]. The spacer is now part of the genome, and the cell copies it to its descendants. New spacers are added at the leader end of the array, so the order of spacers roughly follows the order of infections. A second route, called priming, uses an older spacer to pick more DNA from the same invader and can build immunity faster.\n\nIn the second stage, expression, the array is read into a long RNA. Enzymes cut this RNA into short [[CRISPR RNAs|crrna]], each carrying one spacer sequence. In one large class of systems, called type II, a second small RNA called [[tracrRNA|tracrrna]] pairs with the CRISPR RNA and helps it bind to a protein.\n\nIn the third stage, interference, a Cas protein loaded with a guide RNA searches DNA for a matching sequence. The common type II protein is called [[cas9]]. It needs a short tag next to the target, the [[protospacer adjacent motif]]. In Cas9 that motif is NGG, where N is any base. When the guide matches and the PAM is present, Cas9 cuts both strands of the target DNA. The bacterium keeps its own array safe because the array lacks the right PAM beside the spacer copy. A small RNA that guides the cut is called a [[guide rna]]; in the laboratory, the CRISPR RNA and tracrRNA are often joined into one molecule.',
        },
        {
          heading: 'Worked example: how unique is a 20-letter guide?',
          body:
            'Cas9 uses a guide of about 20 RNA bases. There are four RNA bases, so the number of possible 20-base sequences is 4 to the power 20. That is about 1.1 times 10 to the power 12. Some Cas proteins use guides of a different length, but 20 bases is the usual length for the widely used type II protein.\n\nA human genome has about 3.0 billion base pairs in one copy, or 3.0 times 10 to the power 9. If bases were random, the expected number of exact matches to one chosen guide would be 3.0e9 divided by 1.1e12, which is about 0.0027. So a particular 20-base guide is very unlikely to have a second exact match by chance. A bacterial genome of 4.6 million base pairs is far smaller, and its chance of an exact match is about 4.2 times 10 to the power minus 6.\n\nPAM sites are more common. In a random sequence, the chance that two adjacent bases are both G is 1 in 16, so one strand of a human genome has about 3.0e9 divided by 16, or 190 million, possible NGG sites. That number does not mean 190 million cuts. The guide still has to match, and most sites do not. Yet a real guide can bind to a site with one or two mismatches, and that causes an [[off-target effect]]. This is why 20 bases give high but not perfect specificity, and why every therapeutic guide needs measurements of off-target cuts in relevant cells.',
        },
        {
          heading: 'From a yogurt lab to a tool',
          body:
            'In 2012, Jennifer Doudna, Emmanuelle Charpentier and colleagues showed that purified Cas9 could cut a chosen DNA sequence in a test tube when it was given a matching guide RNA. They also joined the CRISPR RNA and tracrRNA into a single guide RNA, which made the system easy to program. They found that Cas9 has two cutting domains, HNH and RuvC, and that it makes a blunt cut a few bases before the PAM. Cas9 can also be made to nick one strand instead of cutting both, and a nick can steer cell repair toward a chosen change. In 2013, several research groups used the system to edit genes in human cells and in other organisms. The 2020 Nobel Prize in Chemistry went to Charpentier and Doudna.\n\nThe first approved CRISPR therapy treats sickle cell disease and beta-thalassemia. It edits a control element that switches on fetal haemoglobin, so red blood cells carry a working form of the protein. Regulators in the United Kingdom and the United States approved it in 2023. The therapy is a milestone, but it is very expensive and demands intensive treatment. Gene editing has left the laboratory and reached patients in a few clear cases.',
        },
        {
          heading: 'The arms race goes on',
          body:
            'Bacteria and phages do not stand still. In 2013, researchers described the first [[anti-CRISPR|anti-crispr]] proteins, made by phages that infect Pseudomonas bacteria. These small proteins bind to Cas proteins and stop them cutting. Under the pressure of CRISPR, phages evolve ways to block it, and bacteria evolve new CRISPR variants that escape the block.\n\nThe natural CRISPR world is also more varied than one textbook pathway. Some systems use one large protein, as Cas9 does; others use a chain of several proteins called Cascade. Some Cas proteins help control genes, not just cut DNA. Cas genes and arrays can move between microbes by horizontal transfer. A bacterial defence system that is useful in one place is not fixed for ever, and its pieces move like tools between workshops. Researchers are now testing anti-CRISPR proteins as a brake on Cas9 when the aim is to limit cutting.',
        },
        {
          heading: 'What the tool can and cannot do',
          body:
            'CRISPR edits by cutting. Once Cas9 makes a double-strand break, the cell repairs it. Simple repair often deletes a few bases, which can knock out a gene. If a template DNA is supplied, the cell can copy a chosen change into the break. A newer method, [[base editing]], uses a Cas protein that cannot cut and an enzyme that changes one base directly, such as C to T, without a double-strand break.\n\nEach method has limits. A cut can leave large deletions or move pieces of DNA, and editing can happen at the wrong site. The editor must reach the right cells in the body, and the immune system may react to the bacterial protein. In embryos, edits can be mixed in some cells and not others. Changes to sperm, eggs or embryos would pass to future generations; most countries ban their clinical use, and scientists have called for a moratorium. In 2018, He Jiankui announced edited babies in China and was later jailed. Cost and access are a second limit. A therapy that cures a blood disease in principle does nothing for a child whose country has no treatment centre or cannot pay.\n\nIn research, CRISPR screens give a way to ask which genes a cell needs to survive a drug or a virus. A pooled library of guides is added to millions of cells; some cells lose a gene and die, and sequencing reveals which guides became rare. This turns CRISPR into a tool for discovery as well as for treatment.',
        },
        {
          heading: 'Why bacteria still surprise us',
          body:
            'CRISPR is also a tool for reading the past. Each new spacer in an array records one infection, so the order of spacers can show the sequence of enemies a bacterial line met. CRISPR screens are used to test thousands of genes at once. Cas proteins that cut RNA, not DNA, are used in diagnostics and in RNA imaging. The same RNA guides allow researchers to track chromosomes and to alter gene expression without changing the sequence. CRISPR also helps find the genes that make a bacterium resistant to an antibiotic or able to use a new food source. By clearing a whole array, researchers can see what each spacer protected against.\n\nFor all this, the core idea is the one found in a yogurt culture: a small piece of an invader, kept in a line, then copied into a guide. The ways people use that idea keep growing.',
        },
        {
          heading: 'Open questions',
          body:
            'Many things are still open. How does the Cas1-Cas2 complex pick a spacer, and why does it not grab DNA from the cell itself? How do anti-CRISPR proteins work, and how quickly can phages escape new Cas proteins? In medicine, how many off-target cuts are acceptable, and how can editors be delivered to organs other than blood and liver?\n\nWhat rules should govern editing of the human germline, and who will review them? Fair access to expensive therapies is a social question as much as a scientific one. And in the wild, most CRISPR systems have never been studied in their own microbes; the general role of CRISPR in microbial ecology is still partly unknown. There is a practical question of measurement too: two labs may report off-target effects in different ways, which makes results hard to compare.',
        },
      ],
      connections: [
        'Viruses: bacteriophages are viruses, and CRISPR is a bacterial defence against them.',
        'The Evolution of Antibiotic Resistance: both show how quickly bacteria gain a new survival tool, and how medicine selects for it.',
        'Horizontal Gene Transfer: CRISPR arrays and cas genes can move between bacteria.',
      ],
      uncertainty:
        'How bacteria choose new spacers, how anti-CRISPR proteins work across systems, how well editing avoids off-target changes in patients, and what limits should apply to gene editing in human embryos are open. Cost and fair access to CRISPR therapies are unresolved social questions too.',
      career: 'Microbiologists, biochemists, geneticists, bioinformaticians, clinicians, bioethicists and lawyers.',
      sources: [
        {
          label: 'Barrangou et al., CRISPR provides acquired resistance against viruses in prokaryotes (2007)',
          url: 'https://doi.org/10.1126/science.1138140',
        },
        {
          label: 'Mojica et al., Intervening sequences of regularly spaced prokaryotic repeats derive from foreign genetic elements (2005)',
          url: 'https://doi.org/10.1007/s00239-004-0046-3',
        },
        {
          label: 'Bolotin et al., Clustered regularly interspaced short palindrome repeats (CRISPRs) have spacers of extrachromosomal origin (2005)',
          url: 'https://doi.org/10.1099/mic.0.28048-0',
        },
        {
          label: 'Jinek et al., A programmable dual-RNA-guided DNA endonuclease in adaptive bacterial immunity (2012)',
          url: 'https://doi.org/10.1126/science.1225829',
        },
        {
          label: 'Doudna and Charpentier, The new frontier of genome engineering with CRISPR-Cas9 (2014)',
          url: 'https://doi.org/10.1126/science.1258096',
        },
        {
          label: 'Hille et al., The biology of CRISPR-Cas: backward and forward (2018)',
          url: 'https://doi.org/10.1016/j.cell.2017.11.032',
        },
        {
          label: 'Bondy-Denomy et al., Bacteriophage genes that inactivate the CRISPR/Cas bacterial immune system (2013)',
          url: 'https://doi.org/10.1038/nature11723',
        },
        {
          label: 'Komor et al., Programmable editing of a target base in genomic DNA without double-stranded DNA cleavage (2016)',
          url: 'https://doi.org/10.1038/nature17946',
        },
      ],
    },
  ],
};
