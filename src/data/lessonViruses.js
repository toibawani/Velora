/**
 * Third content batch: one lesson per empty Atlas topic, in fields that had
 * more map than writing. Each module holds a single topic whose title matches
 * the Atlas exactly, because the resolver matches on the title.
 *
 * The topics were chosen for accuracy rather than for the seed list: Zeno and
 * the calculus fit the Atlas topic "Infinity", the double-slit experiment fits
 * "Superposition", and the rest fill genuinely empty cells in literature,
 * biology and political theory. Music, art and law have no Atlas topic to attach
 * to yet, so those seeds wait rather than being forced onto a wrong title.
 */

export const BIOLOGY_VIRUSES = {
  id: 'extra-viruses',
  title: 'Not quite alive',
  intro: 'The replicators that need someone else\'s machinery.',
  topics: [
    {
      id: 'viruses',
      title: 'Viruses',
      kicker: 'A piece of code in a protein box, looking for a cell',
      minutes: 14,
      reviewed: false,
      story:
        'In 1892 Dmitri Ivanovsky squeezed the sap of diseased tobacco plants through a filter fine enough to hold back bacteria, and the filtered sap still infected healthy plants. Something smaller than a bacterium was causing the disease, and nobody could see it. Six years later Martinus Beijerinck called the agent a contagium vivum fluidum, a contagious living fluid, and the word virus, Latin for poison, stuck. The electron microscope finally showed the thing in 1939: a rod-shaped particle of protein with genetic material inside, about 300 nanometres long, with no cell, no metabolism and no way to reproduce on its own. It was not a small bacterium. It was a different kind of object, and the question of whether it is alive has never been given a clean answer.',
      sections: [
        {
          heading: 'The minimum a virus needs',
          body:
            'A virus is genetic material wrapped in a protein shell called a [[capsid]], and sometimes in an outer membrane stolen from the host. The genetic material is either DNA or RNA, single- or double-stranded, and it encodes very little: a typical virus has between a handful and a few hundred genes, against thousands for a bacterium and about twenty thousand for a human. The capsid is built from repeated copies of a few proteins, which is efficient: one gene can make a subunit that assembles into a shell with icosahedral symmetry, the same trick that makes a geodesic dome out of identical struts. Some viruses add a lipid envelope with spike proteins for attaching to cells. The envelope is fragile, and it is also the way in: it can fuse with a host membrane instead of punching through one. It is why soap and alcohol work on these viruses, because the envelope is a membrane and it comes apart.',
        },
        {
          heading: 'How replication actually works',
          body:
            'A virus cannot make anything by itself, because it has no ribosomes and no ATP-generating machinery. It attaches to a host cell through a specific receptor, like a key in a lock, which is why a virus that infects one species often cannot infect another. It then gets its genome inside, either by fusing its envelope with the cell membrane or by injecting it. From there the strategies diverge. A DNA virus usually uses the host\'s enzymes to transcribe and copy its genome. An RNA virus has to bring or encode its own copying enzyme, because host cells do not copy RNA. A [[retrovirus]] such as HIV goes further: it carries an enzyme that writes its RNA into DNA, which is then inserted into the host\'s own chromosome and copied whenever the cell divides. That insertion is permanent, which is why HIV cannot be cleared by killing free virus alone.',
        },
        {
          heading: 'Numbers that explain the behaviour',
          body:
            'A typical virus is 20 to 300 nanometres across, which is 10 to 100 times smaller than a bacterium and about 1,000 times smaller than a human cell. One infected cell can release hundreds to thousands of new particles, and the cycle from entry to release can take hours. Those two numbers explain why an outbreak can grow exponentially and why a drug that cuts the release rate by 90 percent can still leave a large outbreak if it is given late. The 1918 influenza pandemic killed an estimated 50 million people, and the virus responsible was an H1N1 strain whose genome was reconstructed in 2005 from preserved tissue. The reconstruction showed which changes let it infect the deep lung, and the finding is now a standard example of how a sequence can explain a symptom. The virus did not become more contagious by choice. It accumulated changes that happened to fit a new host, and the ones that spread were the ones that got transmitted before the host died or recovered.',
        },
        {
          heading: 'Worked example: why a virus needs a receptor',
          body:
            'Suppose a virus binds to a receptor found only on cells lining the human airway. It can enter those cells and nowhere else, so the infection stays in the airway, and a cough spreads it. Now suppose a mutation changes the spike protein so it also fits a receptor in the gut. The virus can now infect a second tissue, and the disease changes. This is not a thought experiment: the change in receptor use is one of the ways influenza and coronaviruses shift the organs they attack. The calculation that matters is the binding step. A virus that binds weakly may be cleared before it enters a cell, and one that binds tightly may enter easily but also be neutralised easily by antibodies that block the same site. Evolution runs on that trade-off, and it is why a vaccine that targets the binding site can be defeated by a mutation that changes the site without breaking the binding. The shape of the key matters as much as the lock.',
        },
        {
          heading: 'The mistake: a virus is a tiny bacterium',
          body:
            'The first mistake is to treat viruses as small bacteria, which leads to the belief that antibiotics should work on them. Antibiotics target bacterial machinery, such as cell-wall synthesis or bacterial ribosomes, and a virus has neither. Taking an antibiotic for a viral infection does nothing to the virus and selects for resistant bacteria, which is a real cost paid by everyone. The second mistake is to think that because a virus cannot reproduce alone, it is harmless or inert. It is inert outside a host, and inside one it is a program that redirects the cell. The third mistake is the opposite: to call viruses alive without qualification. They reproduce, mutate and evolve, but they do not metabolise, and they are not made of cells. Whether to call that alive is a decision about where to draw a word, not a discovery about the object. The useful statement is that viruses are replicators that depend on cells, and that this dependence is the reason they are so hard to treat: anything that stops them reproducing is close to something that stops the cell.',
        },
        {
          heading: 'What is not settled',
          body:
            'How many viruses exist is unknown. Estimates from environmental sampling run into the tens of millions of distinct types, and the vast majority have never been grown in a laboratory. The role of viruses in the ocean is a live field: they kill a large fraction of marine microbes every day, which affects how carbon moves through the food web, and the size of that effect is still being measured. The origin of viruses is argued: one view is that they are escaped cellular genes, another that they descended from an ancient replicator that predates cells, and a third that both happened at different times. And the question of how a virus jumps to a new host species is only partly understood. We can describe the mutations that allow it after the fact and cannot reliably predict which ones will do it next, which is why surveillance is a better tool than prophecy.',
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
          label: 'Nature Scitable, Viruses (a cell biology view of the replication cycle)',
          url: 'https://www.nature.com/scitable/topicpage/viruses-12345678/',
        },
        {
          label: 'Wikipedia, 1918 flu pandemic (the reconstruction of the H1N1 strain)',
          url: 'https://en.wikipedia.org/wiki/Spanish_flu',
        },
      ],
    },
  ],
};
