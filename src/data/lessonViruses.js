export const BIOLOGY_VIRUSES = {
  id: 'extra-viruses',
  title: 'Not quite alive',
  intro: 'The replicators that need someone else\'s machinery.',
  topics: [
    {
      id: 'viruses',
      title: 'Viruses',
      kicker: 'A piece of code in a protein box, looking for a cell',
      minutes: 17,
      reviewed: false,
      story:
        'In 1892 Dmitri Ivanovsky squeezed the sap of diseased tobacco plants through a filter fine enough to hold back bacteria, and the filtered sap still infected healthy plants. Something smaller than a bacterium was causing the disease, and nobody could see it. Six years later Martinus Beijerinck called the agent a contagium vivum fluidum, a contagious living fluid, and the word virus, Latin for poison, stuck. In 1935 Wendell Stanley crystallised tobacco mosaic virus and showed it could be kept as a chemical and still infect a plant, which made the thing look less like an organism than like a substance. The electron microscope finally showed its shape in 1939: a rod of protein with genetic material inside, about 300 nanometres long, with no cell, no metabolism and no way to reproduce on its own. It was not a small bacterium. It was a different kind of object, and the question of whether it is alive has never been given a clean answer.',
      sections: [
        {
          heading: 'The minimum a virus needs',
          body:
            'A virus is genetic material wrapped in a protein shell called a [[capsid]], and sometimes in an outer membrane stolen from the host. The genetic material is either DNA or RNA, single- or double-stranded, and it encodes very little: a typical virus has between a handful and a few hundred genes, against thousands for a bacterium and about twenty thousand for a human. The [[genome]] of the bacteriophage MS2, sequenced in 1976, is 3,569 nucleotides and encodes four proteins. The capsid is built from repeated copies of a few proteins, which is efficient: one gene can make a subunit that assembles into a shell with icosahedral symmetry, the same trick that makes a geodesic dome out of identical struts. Some viruses add a lipid envelope with spike proteins for attaching to cells. The envelope is fragile, and it is also the way in: it can fuse with a host membrane instead of punching through one. It is why soap and alcohol work on these viruses, because the envelope is a membrane and it comes apart.',
        },
        {
          heading: 'How replication actually works',
          body:
            'A virus cannot make anything by itself, because it has no [[ribosomes|ribosome]] and no ATP-generating machinery. It attaches to a host cell through a specific receptor, like a key in a lock, which is why a virus that infects one species often cannot infect another. It then gets its genome inside, either by fusing its envelope with the cell membrane or by injecting it. From there the strategies diverge. A DNA virus usually uses the host\'s enzymes to transcribe and copy its genome. An RNA virus has to bring or encode its own copying enzyme, because host cells do not copy RNA. A [[retrovirus]] such as HIV goes further: it carries an enzyme that writes its RNA into DNA, which is then inserted into the host\'s own chromosome and copied whenever the cell divides. That insertion is permanent, which is why HIV cannot be cleared by killing free virus alone. The enzyme, reverse transcriptase, was discovered in 1970 by Howard Temin and David Baltimore, and it overturned the assumption that information always flows from DNA to RNA. The rest of the cycle is a factory. Once the genome is inside, the cell is told to make viral proteins and copy the genome, and the parts assemble near the membrane. A typical infected cell releases somewhere between a hundred and a thousand new particles before it dies, a number called the burst size. For poliovirus the whole cycle takes about six hours; for influenza it is about the same. Those two numbers, burst size and cycle time, set how fast an outbreak can grow, and they are why a drug that halves the burst size can still lose if it is given after the exponential phase has started.',
        },
        {
          heading: 'A pandemic, traced to its genome',
          body:
            'The 1918 influenza pandemic killed an estimated 20 to 50 million people, and some estimates run higher; the range is wide because record keeping was poor in the countries that suffered most. The virus was an H1N1 strain, and in 2005 a team led by Jeffery Taubenberger reconstructed its full genome from preserved lung tissue and from a body buried in permafrost in Alaska. The reconstruction showed which changes let it infect the deep lung, and the finding is now a standard example of how a sequence can explain a symptom. The virus did not become more contagious by choice. It accumulated changes that happened to fit a new host, and the ones that spread were the ones that got transmitted before the host died or recovered. That is natural selection operating on a timescale of days, and it is why a virus that kills its host too quickly can lose to a milder strain.',
        },
        {
          heading: 'Worked example: why a virus needs a receptor',
          body:
            'Suppose a virus binds to a receptor found only on cells lining the human airway. It can enter those cells and nowhere else, so the infection stays in the airway, and a cough spreads it. Now suppose a mutation changes the spike protein so it also fits a receptor in the gut. The virus can now infect a second tissue, and the disease changes. This is not a thought experiment: the change in receptor use is one of the ways influenza and coronaviruses shift the organs they attack. The calculation that matters is the binding step. A virus that binds weakly may be cleared by [[antibodies|antibody]] before it enters a cell, and one that binds tightly may enter easily but also be neutralised easily by antibodies that block the same site. Evolution runs on that trade-off, and it is why a [[vaccines|vaccine]] that targets the binding site can be defeated by a mutation that changes the site without breaking the binding. The shape of the key matters as much as the lock. The same arithmetic explains why a [[zoonosis]], a jump from an animal host, is both rare and inevitable: the receptor must be similar enough to work and different enough that existing immunity does not stop it.',
        },
        {
          heading: 'The phages, and the largest viruses',
          body:
            'Viruses do not only attack animals. [[bacteriophages|bacteriophage]] are viruses that infect bacteria, and they are the most numerous biological entities on Earth; estimates of their number run around 10³¹, though the counting method is indirect and the figure is a model rather than a census. Félix d\'Hérelle discovered them in 1917 and spent the rest of his life promoting phage therapy, which was largely abandoned in the West after antibiotics arrived and is still used in Georgia, Poland and, more recently, in a few Western clinical trials for antibiotic-resistant infections. At the other extreme, giant viruses found in the 2000s have genomes larger than some bacteria: Mimivirus, found in a water cooling tower in Bradford in 2003, has about 1.2 million base pairs, and Pandoravirus salinus, described in 2013, has about 2.5 million. These discoveries reopened the question of where the boundary between virus and cell lies, and they are one reason the origin debate is still live.',
        },
        {
          heading: 'The mistake: a virus is a tiny bacterium',
          body:
            'The first mistake is to treat viruses as small bacteria, which leads to the belief that antibiotics should work on them. Antibiotics target bacterial machinery, such as cell-wall synthesis or bacterial ribosomes, and a virus has neither. Taking an antibiotic for a viral infection does nothing to the virus and selects for resistant bacteria, which is a real cost paid by everyone. The second mistake is to think that because a virus cannot reproduce alone, it is harmless or inert. It is inert outside a host, and inside one it is a program that redirects the cell. The third mistake is the opposite: to call viruses alive without qualification. They reproduce, mutate and evolve, but they do not metabolise, and they are not made of cells. Whether to call that alive is a decision about where to draw a word, not a discovery about the object. The useful statement is that viruses are replicators that depend on cells, and that this dependence is the reason they are so hard to treat: anything that stops them reproducing is close to something that stops the cell.',
        },
        {
          heading: 'What is not settled',
          body:
            'How many viruses exist is unknown. Estimates from environmental sampling run into the tens of millions of distinct types, and the vast majority have never been grown in a laboratory; the number depends on how you define a type, which is why the estimates vary by orders of magnitude. The role of viruses in the ocean is a live field: they kill a large fraction of marine microbes every day, which affects how carbon moves through the food web, and the size of that effect is still being measured. The origin of viruses is argued. One view is that they are escaped cellular genes, another that they descended from an ancient replicator that predates cells, and a third that both happened at different times. And the question of how a virus jumps to a new host species is only partly understood. We can describe the mutations that allow it after the fact and cannot reliably predict which ones will do it next, which is why surveillance is a better tool than prophecy. The most honest summary is that we know the machine in detail and cannot yet say where it came from or where it will go.',
        },
      ],
      connections: [
        'Cell biology explains why a virus needs a host: it has no ribosomes of its own.',
        'Evolution explains why antiviral resistance appears so quickly: replication makes errors, and selection keeps the errors that help.',
        'Public health is where the receptor question becomes a policy question, because a virus that binds in the lung spreads differently from one that binds in the gut.',
      ],
      uncertainty:
        'The number of viral types, the origin of viruses and the size of their ecological role are all uncertain. The mechanism of replication is well established; the counting and the history are not.',
      career:
        'Medicine, vaccine design, molecular biology and ecology all depend on this material, and so does any argument about antibiotics that wants to be accurate.',
      sources: [
        {
          label: 'Wikipedia, Virus (structure, replication and classification)',
          url: 'https://en.wikipedia.org/wiki/Virus',
        },
        {
          label: 'Wikipedia, Bacteriophage (d\'Hérelle and phage therapy)',
          url: 'https://en.wikipedia.org/wiki/Bacteriophage',
        },
        {
          label: 'Wikipedia, Spanish flu (the 1918 toll and the 2005 reconstruction)',
          url: 'https://en.wikipedia.org/wiki/Spanish_flu',
        },
        {
          label: 'Wikipedia, Mimivirus and Pandoravirus (the giant viruses)',
          url: 'https://en.wikipedia.org/wiki/Mimivirus',
        },
      ],
    },
  ],
};
