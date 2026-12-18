export const DEEP_BIOLOGY_I = {
  id: 'extra-weird-biology-i',
  title: 'Weird Biology: The Biological Role of Circadian Clocks',
  intro:
    'Circadian clocks are internal timekeepers that run on a roughly 24-hour cycle and reset to the environment. They exist in cyanobacteria, plants, fungi and animals, and they use very different molecules to do the same job.',
  topics: [
    {
      id: 'the-biological-role-of-circadian-clocks',
      title: 'The Biological Role of Circadian Clocks',
      kicker: 'Weird Biology',
      minutes: 23,
      reviewed: false,
      story:
        'A plant opens its leaves before dawn. A squirrel becomes active at the same time each morning. A cyanobacterium turns on genes at dusk. These patterns are not simple reactions to light. They continue for a while even in constant darkness, with a period close to 24 hours. The internal system that generates the rhythm is called a [[circadian clock]], and the rhythm itself is a [[circadian rhythm]]. The clock is reset each day by cues such as light, a process called [[entrainment]]. Clocks matter because they let organisms prepare for daily changes in light, temperature and food, instead of only reacting after the change has happened.',
      sections: [
        {
          heading: 'What makes a rhythm circadian',
          body:
            'A circadian rhythm has three main features. It has a period of about 24 hours. It persists in constant conditions, such as constant darkness or constant light, which shows that it is generated inside the organism. And it can be reset by external cues, so that it stays aligned with the day-night cycle. A rhythm that only appears when light is present is not circadian. It is a direct response to light.\n\nThe cue that resets the clock is called a [[zeitgeber]], German for time giver. Light is the strongest zeitgeber for most organisms, but temperature, food and social cues can also play a role. The clock is not a strict timer that runs at exactly 24 hours. In constant conditions, the period is usually a little longer or shorter than 24 hours, and it varies between individuals and species. This period is called the [[free-running period]]. Entrainment corrects the drift each day.',
        },
        {
          heading: 'The cyanobacterial clock',
          body:
            'The best understood clock at the molecular level comes from cyanobacteria. In the species Synechococcus elongatus, three proteins called KaiA, KaiB and [[KaiC|kaic]] form the core of the clock. KaiC is an enzyme that can attach phosphate groups to itself. The level of phosphorylation rises and falls over about 24 hours. KaiA and KaiB control the cycle: KaiA promotes phosphorylation and KaiB works in the opposite direction.\n\nIn 2005, Nakajima and colleagues showed that the clock can be rebuilt outside the cell. They mixed purified KaiA, KaiB and KaiC with ATP, the cell’s energy molecule, in a test tube. The mixture produced a stable cycle of KaiC phosphorylation for several days. The cycle also showed [[temperature compensation]]: its period stayed close to 24 hours when the temperature changed. This was a clear result because it showed that a circadian rhythm does not need gene transcription or a whole cell. A few proteins and a chemical fuel are enough to produce a daily cycle.',
        },
        {
          heading: 'Fitness and the clock',
          body:
            'A clock is useful only if it gives the organism an advantage. Ouyang and colleagues tested this in cyanobacteria in 1998. They competed strains whose internal clock period differed, under light-dark cycles of different lengths. Strains whose clock matched the environmental cycle tended to outcompete strains whose clock was mismatched. The result supports the idea that the clock helps cells anticipate daily changes, not just respond to them.\n\nOther work has found that the cyanobacterial clock controls a large share of gene activity, including genes for metabolism, DNA repair and cell division. The clock is therefore not a separate add-on. It is woven into the cell’s physiology. The same general point holds in plants and animals: clock genes regulate many pathways, and the timing of processes such as photosynthesis, hormone release and cell division is shaped by the clock.',
        },
        {
          heading: 'The mammalian clock',
          body:
            'In mammals, the master clock sits in a small region of the brain called the [[suprachiasmatic nucleus|suprachiasmatic nucleus]], or SCN, in the hypothalamus. Light detected by the eyes signals to the SCN and resets its timing. The SCN then coordinates clocks in the rest of the body, such as those in the liver, muscle and skin. Most cells have their own clock, and the SCN keeps them in step with each other and with the day.\n\nThe molecular clock in mammals is a [[transcription-translation feedback loop]]. During the day, two proteins called CLOCK and BMAL1 bind to DNA and turn on genes including Per and Cry. The PER and CRY proteins build up during the day and, at night, interfere with CLOCK and BMAL1. This shuts down their own production. As PER and CRY are broken down, the block is released, and the cycle starts again. The whole loop takes about 24 hours. The 2017 review by Takahashi describes how this loop controls thousands of genes and connects the clock to metabolism.',
        },
        {
          heading: 'Worked example: why entrainment is needed',
          body:
            'Human clocks in constant conditions tend to run slightly longer than 24 hours. A classic study by Czeisler and colleagues in 1999 reported a mean period of about 24.2 hours. Suppose a person’s clock runs at 24.2 hours per cycle and there are no time cues for 30 days. Each day the clock would fall behind the 24-hour day by 24.2 minus 24, which is 0.2 hours. That is 0.2 times 60, or 12 minutes per day.\n\nAfter 10 days, the drift would be 12 times 10, which is 120 minutes, or 2 hours. After 30 days, it would be 12 times 30, which is 360 minutes, or 6 hours. So a clock that is only 12 minutes per day slow would be 6 hours out of phase after a month. Under normal conditions, morning light resets the clock each day and prevents this drift. The calculation is approximate and the true period varies between people, but it shows why a resetting cue is essential. It also explains why shift work, long-distance travel and dark winters can disturb sleep timing.',
        },
        {
          heading: 'Clocks in the body',
          body:
            'The SCN is not the only clock. Almost every tissue in a mammal has cells with the same feedback loop. These peripheral clocks respond to signals from the SCN, to hormones such as melatonin and cortisol, and to feeding. In experiments where animals eat at unusual times, the liver clock can shift while the SCN stays on the light cycle. This can put different clocks out of step.\n\nThe links between clocks and metabolism are strong. Many metabolic genes are switched on or off at particular times of day. Insulin sensitivity, body temperature and digestive activity all vary across the day. The 2017 review notes that the clock system is embedded in cellular metabolism, not separate from it. This is one reason researchers are interested in the health effects of long-term disruption of daily rhythms, such as shift work and exposure to bright light at night.',
        },
        {
          heading: 'Clocks in other organisms',
          body:
            'Circadian clocks are found across the tree of life, but the molecules differ. Plants use a feedback loop involving proteins such as TOC1 and CCA1, which is different from the animal loop. Fungi, insects and other animals have variations on the theme. Cyanobacteria use the Kai system, which is not a transcription loop at all. The repeated use of different molecular parts suggests that clocks evolved more than once from basic biochemical cycles, or that the components were replaced many times.\n\nClocks near the equator matter less for seasonal timing, but daily rhythms of light and temperature still matter. In polar regions, the day-night cycle can be absent for months, and animals rely on other cues or on clocks that are less sensitive to light. The diversity shows that the core function, keeping time near 24 hours, can be achieved by many mechanisms.',
        },
        {
          heading: 'What it is not',
          body:
            'A circadian clock is not the same as sleep. Sleep is a behaviour that many animals show, and it is influenced by the clock, but the clock exists in organisms that do not sleep in the animal sense. It is also not a rigid schedule that cannot be changed. Clocks entrain to new schedules, and in people the process of shifting a clock takes days, which is why travel across time zones causes fatigue.\n\nNor is the clock a simple response to light. If it were, it would stop in constant darkness. The persistence of the rhythm is the evidence that an internal generator exists. The clock also does not control every event at exactly the same time in every tissue. Peripheral clocks can drift apart from the master clock, and their phases depend on feeding and activity. The system is a network of coupled oscillators, not a single switch.',
        },
        {
          heading: 'Open questions',
          body:
            'Researchers still ask how temperature compensation works. Many biochemical reactions speed up by a factor of about two when temperature rises by 10 degrees Celsius, yet the clock period stays near 24 hours. The mechanism that keeps the period stable is not fully understood even in the Kai system. Other questions concern how the clock controls cell division and DNA repair, how clocks in different tissues communicate, and whether organisms in the wild rely on clocks in the same ways as those in the laboratory.\n\nThe answers matter for medicine, agriculture and ecology. In medicine, drugs can act differently at different times of day, so timing may improve treatment. In agriculture, crops with clocks matched to local conditions may grow better. In ecology, clocks shape when animals feed, mate and migrate, and changes in seasonal timing can affect whole food webs. The clock is a small timekeeping system with wide effects.',
        },
      ],
      connections: [
        'Zombie Ant Fungi: the fungus may use the ant’s clock to time biting at solar noon.',
        'Transcription-translation feedback loop: the core mechanism of animal clocks.',
        'Temperature compensation: the clock keeps a stable period across a range of temperatures.',
      ],
      uncertainty:
        'The mechanism of temperature compensation is not fully known, and clock effects on health in humans are studied but still being clarified.',
      career:
        'Chronobiologists, neuroscientists, molecular biologists, physiologists and sleep researchers.',
      sources: [
        { label: 'Nakajima et al., Reconstitution of Circadian Oscillation of Cyanobacterial KaiC Phosphorylation in Vitro (2005)', url: 'https://doi.org/10.1126/science.1108451' },
        { label: 'Ouyang et al., Resonating circadian clocks enhance fitness in cyanobacteria (1998)', url: 'https://doi.org/10.1073/pnas.95.15.8660' },
        { label: 'Takahashi, Transcriptional architecture of the mammalian circadian clock (2017)', url: 'https://doi.org/10.1038/nrg.2016.150' },
        { label: 'Czeisler et al., Stability, Precision, and Near-24-Hour Period of the Human Circadian Pacemaker (1999)', url: 'https://doi.org/10.1126/science.284.5423.2177' },
      ],
    },
  ],
};
