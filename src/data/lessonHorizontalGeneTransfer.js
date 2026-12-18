export const DEEP_BIOLOGY_A = {
  id: 'extra-weird-biology-a',
  title: 'Weird Biology: Horizontal Gene Transfer',
  intro:
    'Genes do not always pass from parent to child. In microbes, DNA can move sideways between cells, across species and even across domains of life. This changes how evolution works.',
  topics: [
    {
      id: 'horizontal-gene-transfer',
      title: 'Horizontal Gene Transfer',
      kicker: 'Weird Biology',
      minutes: 21,
      reviewed: false,
      story:
        'Most people learn that genes pass from parent to offspring. That is [[vertical gene transfer]], and it builds the familiar tree of life. Microbes do something else as well. A bacterium can take up DNA from its surroundings, receive genes from a virus, or pass a small ring of DNA to a neighbour through direct contact. This sideways movement is [[horizontal gene transfer]]. A review by Soucy, Huang and Gogarten in 2015 defined it as the sharing of genetic material between organisms that are not in a parent-offspring relationship. The process is a major reason that antibiotic resistance spreads so fast, and it means that the history of microbial life looks more like a web than a simple tree.',
      sections: [
        {
          heading: 'Three main mechanisms',
          body:
            'In bacteria, horizontal gene transfer happens in three main ways. [[Transformation]] is the uptake of free DNA from the environment. A cell that is able to take up DNA, called competent, can pull in fragments left by dead cells and add them to its [[genome]]. [[Transduction]] is transfer by a [[bacteriophage]], a virus that infects bacteria. When the virus packages DNA during replication, it can accidentally carry a piece of the host’s DNA into the next cell. [[Conjugation]] is transfer through direct cell-to-cell contact. A donor cell builds a bridge, called a pilus, and sends DNA to a recipient. Conjugation was described in the late 1940s by Joshua Lederberg and Edward Tatum, and it is a major route for the spread of [[plasmids|plasmid]]. The list is not complete. Recent work has added other routes, including nanotubes, extracellular vesicles and hijacked viral capsids. Natural transformation also depends on competence, and a 2005 review noted that only about 1 percent of validly described bacterial species were known to be naturally competent.',
        },
        {
          heading: 'Plasmids and mobile elements',
          body:
            'Much of the sideways traffic rides on [[mobile genetic elements|mobile genetic element]]. A [[plasmid]] is a small circle of DNA that can replicate on its own inside a cell. Plasmids often carry genes that help the host, such as genes for [[antibiotic resistance]] or for breaking down unusual chemicals. Because a plasmid can move between cells, it can carry those genes with it. Other mobile elements, such as transposons, can jump from one part of a genome to another. Some elements combine, forming larger pieces that carry several traits at once. This is why a single transfer event can give a recipient several new abilities. The mobile elements are not just passengers. They promote their own spread, and they can pick up useful genes along the way.',
        },
        {
          heading: 'Worked example: the spread of a resistance plasmid',
          body:
            'Suppose a gut population contains 10 to the 11th power bacterial cells, and 1 percent of them carry a resistance plasmid. That is 10 to the 9th power donors. Suppose each donor transfers the plasmid to a new cell at a rate of 10 to the minus 4 per hour. The number of new carriers per hour is 10 to the 9th power times 10 to the minus 4, which is 10 to the 5th power, or 100,000 new carriers per hour. The numbers here are illustrative, but the arithmetic shows why resistance can spread quickly. The rate does not need to be high for the total to be large when the population is dense. A second factor is selection. If the antibiotic is present, cells that receive the plasmid survive and multiply, so the plasmid becomes more common over time.',
        },
        {
          heading: 'Beyond bacteria',
          body:
            'Horizontal gene transfer is best known in [[prokaryotes|prokaryote]], the bacteria and [[archaea]], but it is not limited to them. It has been documented in [[eukaryotes|eukaryote]] too, though less often. The bacterium Agrobacterium tumefaciens transfers part of its Ti plasmid into plant cells, a natural example of transfer between domains. The bacterium Thermotoga maritima carries a cluster of archaeal genes, which points to transfer from archaea to bacteria. Some fungi have passed genes to insects, and some protists carry genes acquired from bacteria. In eukaryotes, the share of genes acquired by horizontal transfer is usually much smaller than in microbes, but it can still matter. A 2020 review suggested that horizontal transfer accounts for about 1 percent of protist gene inventories on average.',
        },
        {
          heading: 'Why it matters',
          body:
            'The most urgent consequence is [[antibiotic resistance]]. A resistance gene that appears in one species can move to another on a plasmid, so a hospital can become a mixing ground for resistance traits. Horizontal transfer also spreads virulence genes, helping harmless bacteria become pathogens. In the environment, it moves genes for breaking down pollutants and for surviving extreme conditions. In the human gut, it can move genes for digesting unusual sugars between microbes. The process also matters for biotechnology, because engineers use plasmids to put genes into bacteria. Understanding horizontal transfer helps researchers track how traits move and why some treatments stop working. It also changes how biologists think about species, because the boundaries between microbial genomes are more porous than once assumed.',
        },
        {
          heading: 'How it is detected',
          body:
            'Researchers infer horizontal transfer by comparing genomes. If a gene in one species is very similar to a gene in a distant species, and the pattern does not fit the expected family tree, transfer is a likely explanation. Other clues include the gene’s position, its sequence composition and the presence of mobile elements nearby. Each clue has limits. Genes can be lost, and similar sequences can arise by chance or by similar pressures. A single clue is not proof. Researchers combine several lines of evidence and check whether the gene’s history matches the organism’s history. The field has moved from studying a few examples to scanning thousands of genomes, which has shown that transfer is common in many microbial ecosystems.',
        },
        {
          heading: 'What it is not',
          body:
            'Horizontal gene transfer does not mean that evolution is random or that the tree of life is useless. Vertical inheritance is still the main route for most genes, and transfer is most frequent between closely related species with similar genomes. It also does not mean that humans are mostly made of bacterial genes. Claims about large-scale transfer into the human genome have been disputed, and the evidence for recent bacterial transfer into human germ cells is limited. Transfer is also not the same as gene expression. A gene can be present in a genome and not be used. The finding is specific: genetic material moves between organisms, and in microbes this movement is common enough to shape evolution.',
        },
        {
          heading: 'Comparing sequences: a simple check',
          body:
            'A common way to look for horizontal transfer is to compare the same gene in two species. Suppose a gene is 1,000 base pairs long. If 990 of those positions are identical, the sequences are 99 percent identical. There are 10 differences. The arithmetic is simple: 10 divided by 1,000 is 0.01, or 1 percent. The question is whether 99 percent identity is expected from shared ancestry or whether it points to a recent transfer.\n\nThe answer depends on how closely related the species are and how fast the gene changes. Two distantly related bacteria would normally have accumulated many differences. A near-identical match in distant species is therefore a clue that the gene moved recently. The clue is not proof. The gene could be unusually conserved, or the species tree could be wrong. Researchers check the gene’s sequence composition, its neighbours in the genome and the presence of mobile elements. The worked numbers here are illustrative, but the logic is the same as in real studies: measure the difference, compare it with the expected background, and test alternative explanations.',
        },
        {
          heading: 'Open questions',
          body:
            'Researchers still ask how often transfer happens in nature, how long acquired genes last, and how often they are neutral at first and useful later. The 2015 review by Soucy and colleagues argued that many transfer events start out neutral or slightly harmful and become beneficial only after further change. Another question is how transfer works in complex communities, where many species live close together. The [[horizontal gene transfer]] literature connects to the study of [[plasmids|plasmid]], [[bacteriophages|bacteriophage]] and [[antibiotic resistance]]. It also connects to a bigger idea: in the microbial world, the history of life is not only a branching tree. It is a branching tree with many cross-links, and those links can carry traits that change what a cell can do.\n\nThe history of the idea is also useful. Early work in the 1940s and 1950s showed that bacteria could exchange genes, but many biologists still pictured evolution as a tree. Genome sequencing changed the picture. When researchers compared complete genomes, they found many genes whose history did not match the organism’s family tree. Some of these genes came from viruses, some from other bacteria and some from archaea. The pattern is strongest in microbes that live in dense communities, such as soil, hot springs and the gut. The finding does not replace the tree of life. It adds cross-links to it. For medicine, the practical lesson is that resistance can move between species, so tracking one hospital ward or one patient is not enough. For basic science, the lesson is that a genome is a record of many histories, not just one line of descent.',
        },
      ],
      connections: [
        'Vertical gene transfer: parent-to-offspring inheritance, the main route for most genes.',
        'Mobile genetic elements: plasmids and transposons carry genes between cells and genomes.',
        'Antibiotic resistance: horizontal transfer is a major route for resistance genes to spread.',
      ],
      uncertainty:
        'Estimates of transfer rates and of the share of eukaryotic genes acquired by transfer vary, and claims about transfer into humans are disputed.',
      career:
        'Microbiologists, evolutionary biologists, genomicists, epidemiologists and biotechnology researchers.',
      sources: [
        { label: 'Soucy, Huang and Gogarten, Horizontal gene transfer: building the web of life (2015)', url: 'https://doi.org/10.1038/nrg3962' },
        { label: 'Thomas and Nielsen, Mechanisms of, and barriers to, horizontal gene transfer between bacteria (2005)', url: 'https://doi.org/10.1038/nrmicro1234' },
        { label: 'Wikipedia, "Horizontal gene transfer"', url: 'https://en.wikipedia.org/wiki/Horizontal_gene_transfer' },
      ],
    },
  ],
};
