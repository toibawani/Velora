export const BIOLOGY_GENOMICS = {
  id: 'extra-genomics',
  title: 'Genomics',
  intro: 'Reading the whole book of life, not just one gene at a time.',
  topics: [
    {
      id: 'genomics',
      title: 'Genomics',
      kicker: 'Reading the whole genome',
      minutes: 15,
      reviewed: false,
      story:
        'In 1990 the United States launched the Human Genome Project, an effort to sequence all three billion base pairs of human DNA. The official goal was fifteen years and three billion dollars. It finished in 2003, two years early and under budget, announced with ceremony at the White House. The press called it the "book of life," and the hype was enormous — the expectation was that once we had the sequence, we would understand human biology, predict disease, and design cures. The reality was more interesting and more humbling: the genome turned out to be far stranger than expected, and reading it was only the beginning of understanding it.',
      sections: [
        {
          heading: 'What a genome actually is',
          body:
            'A [[genome]] is the complete set of genetic material in an organism — for humans, about three billion [[base pairs|base pair]] of DNA packaged into 23 pairs of [[chromosomes|chromosome]]. Only about one to two percent of that sequence codes for proteins; the rest was long dismissed as "junk DNA," a label that turned out to be wrong. Much of it regulates when and where genes are switched on, some of it is structural, and about eight percent is viral or transposon-derived sequence accumulated over evolutionary time. The genome is not a blueprint in the architectural sense — it is more like a recipe book with instructions that depend on context, timing, and the other instructions around them.',
        },
        {
          heading: 'From one gene to whole genomes',
          body:
            'Before genomics, studying genes meant studying them one at a time, which was slow and expensive. The Human Genome Project changed the unit of analysis from the gene to the genome. Two technologies made this possible. First, automated [[sanger sequencing]], which reads DNA a base at a time using fluorescent labels — the method that produced the original reference genome. Second, [[next-generation sequencing]], which sequences millions of short fragments in parallel, dropping the cost from billions of dollars to hundreds. The result was an explosion of data: individual human genomes are now routine, and we have reference genomes for thousands of species. The bottleneck shifted from producing data to interpreting it.',
        },
        {
          heading: 'What the genome taught us',
          body:
            'The Human Genome Project produced surprises. Humans have about twenty thousand protein-coding genes — roughly the same number as a simple nematode worm — which meant complexity does not come from gene count. Much of the difference lies in regulation: the same genes are used differently in different tissues and at different times. The project also revealed that humans share about 98.8 percent of their DNA with each other, and that we share large fractions of our genome with mice, fruit flies, and even yeast — the machinery of life is deeply conserved. Perhaps the biggest surprise was how much of the genome is non-coding but functional, which forced a rethink of what "a gene" even means. The project also seeded an entire industry: the tools, databases and pipelines built to analyse the first genome became the infrastructure for every subsequent one, and the reference sequence itself is still being refined — the current human reference genome, GRCh38, replaced the original with a more accurate and complete version assembled from DNA donated by a handful of volunteers who remain anonymous.',
        },
        {
          heading: 'From sequence to function',
          body:
            'Reading a genome tells you the letters; it does not tell you what they mean. A [[variant]] — a difference between two genomes — may be harmless, may cause disease, or may do nothing at all, and distinguishing these requires more than sequence. Genome-wide association studies compare the genomes of thousands of people with and without a disease to find variants that correlate with risk. [[transcriptomics]] measures which genes are actually switched on in a tissue at a given time. [[proteomics]] measures the proteins those genes produce. Each layer adds information, and the layers often disagree — a gene can be switched on but produce no functional protein, or a protein can be modified after production in ways the gene sequence does not predict. The gap between them is where much of the interesting biology lives, and closing it is what the next decade of functional genomics is for. Genomics is the beginning of the story, not the end.',
        },
        {
          heading: 'Genomics beyond humans',
          body:
            'The same tools work on any organism, and the applications go far beyond medicine. In agriculture, genome sequences let breeders identify the genes behind yield, drought tolerance and disease resistance, and marker-assisted selection has accelerated crop improvement dramatically. In conservation, genomics reveals how genetically diverse a threatened population is — diversity is the raw material evolution needs to adapt, and a genome can tell you how much of it remains. The California condor was reduced to 27 birds and recovered, but its genome shows the bottleneck\'s damage in reduced diversity that will take centuries to restore. In forensics, DNA profiling identifies criminals and victims from tiny samples. In paleontology, ancient DNA recovered from bones and teeth has rewritten human history: we now know that modern humans interbred with Neanderthals and Denisovans, and that most people alive today carry a few percent Neanderthal DNA. The same technique recovered the genome of a four-thousand-year-old man from Greenland ice and revealed a previously unknown population that vanished without trace. Pathogen genomics has become a surveillance tool in its own right — during COVID-19, laboratories sequenced hundreds of thousands of viral genomes to track variants in near real time, turning epidemiology into a branch of genomics. The genome is not just a medical record; it is a historical document that records migration, admixture, selection and disease across millennia.',
        },
        {
          heading: 'The applications and the limits',
          body:
            'Genomics has transformed medicine. It identifies the mutations behind rare diseases that would otherwise go undiagnosed for years — the "diagnostic odyssey" of a child with an unknown syndrome can end in weeks once their genome is sequenced. It guides cancer treatment by sequencing tumour genomes to find targetable mutations. It traces disease outbreaks by comparing pathogen genomes in real time. Consumer genomics companies sell health and ancestry reports for a few hundred dollars, and direct-to-consumer testing has put tens of millions of genomes within reach of ordinary people. But the limits are real. Most common diseases — heart disease, diabetes, most mental illness — are polygenic, shaped by thousands of variants each contributing a tiny effect, plus environment. A genome sequence alone cannot predict whether you will get them, and the consumer reports that claim otherwise oversell what the science supports by a wide margin. The deeper problem is interpretive: a typical human genome contains millions of variants, and for the vast majority we do not know whether they matter. Laboratories report variants of uncertain significance, and a result that means nothing today may mean something after the next decade of research, or may be reclassified entirely as our understanding improves. Genomics has given us the book; we are still learning to read it.',
        },
      ],
      connections: [
        'Genomics builds on the gene concept but operates at the whole-genome scale.',
        'Mutation provides the variation that genomics catalogues.',
        'Genetic disorders are diagnosed and sometimes treated through genomic information.',
      ],
      uncertainty:
        'We can sequence genomes faster than we can interpret them. Most variants are of unknown significance, polygenic risk scores are still too imprecise for individual prediction, and the long-term health and privacy implications of widespread genomic data remain unclear.',
      career:
        'Genomicists work in medicine, agriculture, conservation, forensics, and drug discovery. The field is one of the fastest-growing areas of biology.',
      sources: [
        { label: 'Human Genome Project, official history', url: 'https://www.genome.gov/human-genome-project' },
        { label: 'Wikipedia, "Human genome"', url: 'https://en.wikipedia.org/wiki/Human_genome' },
        { label: 'Wikipedia, "Genomics"', url: 'https://en.wikipedia.org/wiki/Genomics' },
        { label: 'Wikipedia, "Next-generation sequencing"', url: 'https://en.wikipedia.org/wiki/Next-generation_sequencing' },
      ],
    },
  ],
};
