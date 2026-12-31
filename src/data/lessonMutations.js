export const BIOLOGY_MUTATIONS = {
  id: 'extra-mutations',
  title: 'Mutations',
  intro: 'Random errors in the copying of DNA, and the raw material of all evolution.',
  topics: [
    {
      id: 'mutations',
      title: 'Mutations',
      kicker: 'The copying errors that make us different',
      minutes: 15,
      reviewed: false,
      story:
        'In 1927 a young American geneticist named Hermann Muller published a paper showing that X-rays could dramatically increase the mutation rate in fruit flies. He had spent years breeding Drosophila and counting mutants — flies with white eyes instead of red, or missing wings — and he noticed they appeared far more often in flies that had been irradiated. The result was so startling that it won him the Nobel Prize in 1946 and launched the field of radiation genetics. Muller had demonstrated two things at once: that the gene was a physical thing that could be damaged, and that mutation — heritable change in the DNA sequence — was not a rare accident but an event that could be measured, induced, and studied.',
      sections: [
        {
          heading: 'What a mutation actually is',
          body:
            'A [[mutation]] is a heritable change in the sequence of a [[DNA]] molecule. The word covers a spectrum. At the smallest scale a single [[base pair]] is substituted, deleted, or inserted — a point mutation. Larger changes include insertions and deletions of whole stretches, duplicated segments, and rearrangements where chunks of chromosome swap places. The most dramatic are chromosomal mutations: whole chromosomes gained or lost, as in Down syndrome, where an extra copy of chromosome 21 is present in every cell. The key property is heritability — the change must be copied into the next generation of cells or organisms to count as a mutation rather than just damage. A sunburned skin cell with a mutated gene is not a mutation in the evolutionary sense; a sperm cell carrying the same change is. Most mutations arise in [[germline]] cells only rarely — the vast majority happen in somatic cells and die with them — which is why the mutation rate per generation, not per cell division, is what matters for evolution.',
        },
        {
          heading: 'Point mutations and their consequences',
          body:
            'A substitution can be silent, missense, or nonsense. Silent means the new [[codon]] still codes for the same amino acid, because the genetic code is redundant — several codons specify the same amino acid, so some changes do nothing. Missense means a different amino acid is inserted, which may or may not matter depending on where in the protein it lands. Nonsense means the codon becomes a stop signal, truncating the protein. Frameshift mutations — insertions or deletions of a number of bases not divisible by three — are usually worse, because they shift every downstream codon out of register, like a sentence where every word after the third letter is garbled. The classic example is sickle cell disease: a single [[base pair]] change in the beta-globin gene swaps one amino acid in a 146-amino-acid protein, and that one change makes red blood cells deform into sickles that clog capillaries.',
        },
        {
          heading: 'Mutations are random, not directed',
          body:
            'This is the part of mutation theory that still surprises people. A mutation does not arise because an organism needs it. The classic demonstration came in 1943, when Salvador Luria and Max Delbrück published the fluctuation test: they grew bacteria in identical tubes and exposed them to a virus. If mutations arose only in response to the virus, every culture would produce similar numbers of resistant bacteria. Instead, the numbers fluctuated wildly — some tubes had many resistant cells, some none — because the mutations had arisen randomly at different times before the virus arrived, and then selection amplified whichever tubes happened to have them. Luria and Delbrück won the 1969 Nobel Prize for this. The finding demolished the Lamarckian idea that organisms mutate toward what they need, and it remains the foundation of evolutionary biology: variation is generated blind, and selection sorts it afterwards.',
        },
        {
          heading: 'Where mutations come from',
          body:
            'Errors happen naturally. DNA polymerase, the enzyme that copies DNA, makes a mistake roughly once in every ten billion bases, thanks to proofreading and repair machinery — but the human genome is three billion bases long, so each cell division produces a handful of new mutations. Most are harmless or repaired. The rest come from outside: ultraviolet light causes the thymine dimers that lead to skin cancer; tobacco smoke and aflatoxin cause characteristic signature mutations in lung and liver cancers; ionising radiation causes the double-strand breaks Muller studied. Viruses can insert their own genes into ours — about eight percent of the human genome is [[transposon]] sequence accumulated over evolutionary time. The mutation rate is low but nonzero, and over billions of years it has been enough to generate all the diversity of life on Earth — every species, every individual difference, every adaptation began as a copying error that happened to help, and every one of us is the product of trillions of them.',
        },
        {
          heading: 'Most mutations are neutral — or nearly',
          body:
            'For decades biologists assumed natural selection explained the pattern of molecular evolution. In 1968 Motoo Kimura argued otherwise: he calculated that most mutations that spread through populations are [[neutral|neutral mutation]] — they change the protein in ways that do not affect survival or reproduction. The neutral theory, later refined by Tomoko Ohta, says that [[genetic drift]] — random change in allele frequencies — dominates molecular evolution, while selection is the rarer, more consequential force. The evidence came from comparing protein sequences across species: differences accumulated at roughly the rate expected from neutral mutation, not faster as selection would predict. This was controversial for years, and the truth is probably a mix — most mutations are nearly neutral, and "nearly" is where selection and drift fight.',
        },
        {
          heading: 'Mutations we make on purpose',
          body:
            'Once we understood mutation, we learned to induce it deliberately. Microbiologists have used chemicals like EMS and UV light for decades to generate mutant libraries in yeast, worms, flies and mice, then screened for interesting phenotypes — this is how most model-organism genetics was done before sequencing. Today the toolkit is precise: [[crispr]]-free approaches aside, researchers use base editors and prime editors to change a single letter, and saturation mutagenesis to test every possible change in a gene. Cancer researchers exploit the same logic in reverse — tumour sequencing finds the mutations that drive a cancer, and drugs target the proteins those mutations create. The deep point is that mutation is not just noise to be tolerated; it is a tool. Evolution uses it blindly over deep time; laboratories use it on purpose over months.',
        },
        {
          heading: 'Somatic versus germline',
          body:
            'A mutation in a skin cell dies with the skin cell. A mutation in a sperm or egg cell can be inherited. This distinction matters enormously. Somatic mutations drive cancer — every tumour is a clone descended from a single cell that acquired mutations disabling its growth controls. Germline mutations are rarer but permanent, passed to every cell of the offspring. They are the mutations that matter for evolution and for genetic disease, and they are the ones that accumulate slowly over generations at the rate the mutation rate allows — roughly one new mutation per generation in humans, most of them harmless.',
        },
      ],
      connections: [
        'Mutation supplies the variation that natural selection acts on.',
        'Chromosome structure determines which mutations are inherited together.',
        'Genetic disorders are inherited mutations with medical consequences.',
      ],
      uncertainty:
        'The exact balance between neutral drift and selection in molecular evolution is still debated, and the mutation rate itself varies between species, individuals, and even tissues. Some regions of the genome mutate faster than others for reasons not fully understood.',
      career:
        'Mutation research underlies cancer biology, evolutionary genetics, forensic science, and the safety assessment of radiation and chemicals.',
      sources: [
        { label: 'Luria and Delbrück, "Mutations of Bacteria from Virus Sensitivity to Virus Resistance" (1943)', url: 'https://en.wikipedia.org/wiki/Luria%E2%80%93Delbr%C3%BCck_experiment' },
        { label: 'Wikipedia, "Mutation"', url: 'https://en.wikipedia.org/wiki/Mutation' },
        { label: 'Wikipedia, "Neutral theory of molecular evolution" (Kimura, 1968)', url: 'https://en.wikipedia.org/wiki/Neutral_theory_of_molecular_evolution' },
        { label: 'Wikipedia, "Hermann Joseph Muller" (Nobel Prize, 1946)', url: 'https://en.wikipedia.org/wiki/Hermann_Joseph_Muller' },
      ],
    },
  ],
};
