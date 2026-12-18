export const DEEP_COGNITIVE_M = {
  id: 'extra-cognitive-science-m',
  title: 'Cognitive Science: The Attentional Blink',
  intro:
    'Spot one target in a fast stream of images, and a second target just after it can vanish. The mind needs a moment to recover, and that moment has a name.',
  topics: [
    {
      id: 'the-attentional-blink',
      title: 'The Attentional Blink',
      kicker: 'Cognitive Science',
      minutes: 20,
      reviewed: false,
      story:
        'Watch a stream of letters flash in one place, about ten per second. You are asked to report two targets, say two digits among the letters. You catch the first digit easily. The second digit, if it arrives about a quarter of a second later, often slips past. You do not see it, even though your eyes were open and the image was on the screen. This gap in awareness is the [[attentional blink]]. It was described by Raymond, Shapiro and Arnell in 1992. The blink shows that attention has a rhythm. After a target is processed, the system is briefly busy, and a second target in that window can fail to reach awareness.',
      sections: [
        {
          heading: 'The experiment',
          body:
            'The standard method is [[rapid serial visual presentation]], or RSVP. Items such as letters and digits appear one at a time in the same spot, often for about 100 milliseconds each. The participant is told to report two targets, for example two digits in a stream of letters. The first target is called T1 and the second T2. Accuracy for T1 is high. Accuracy for T2 depends on how many items come between T1 and T2. When T2 comes about 200 to 500 milliseconds after T1, accuracy drops sharply. When T2 comes later, accuracy recovers. The dip is the blink. It is not caused by the eyes moving, because the items appear in one place and the effect persists with careful fixation.',
        },
        {
          heading: 'Lag one and the sparing effect',
          body:
            'There is a striking exception. If T2 comes immediately after T1, with no item in between, accuracy is often good. This is called [[lag-1 sparing]]. The finding is important because it shows the blink is not a simple blind period. When the two targets arrive together, they can be processed as a pair. The blink appears when there is a small gap, around two to five items. The pattern suggests that the system opens a window for a target, and the window takes time to close and reopen. A second target that arrives inside the window can be missed, while one that arrives at the very start can enter with the first.',
        },
        {
          heading: 'What happens in the brain',
          body:
            'Brain recordings show that the blink is not mainly a failure of the eyes. In studies using [[event-related potentials|event-related potential]], the early visual response to T2 can be present even when the participant fails to report it. The difference appears later, in components linked to attention and to updating [[working memory]]. This fits a two-stage account. The first stage registers the item. The second stage admits it to awareness and to a reportable store. The blink is a limit on the second stage. The first target occupies the system, and the second target is not consolidated in time. The item is seen in some sense, but it is not available for report.',
        },
        {
          heading: 'Worked example: counting the window',
          body:
            'Suppose items appear every 100 milliseconds. T1 is at time zero. T2 at lag 1 arrives at 100 milliseconds, T2 at lag 2 at 200 milliseconds, T2 at lag 3 at 300 milliseconds, and so on. If the blink window runs from about 200 to 500 milliseconds, then lags 2, 3, 4 and 5 fall inside it. Suppose accuracy at those lags is 50 percent, while accuracy at lag 1 is 90 percent and at lag 8 is 90 percent. Out of 100 trials, the participant would miss about 50 reports at each blink lag and about 10 at each spared lag. The shape of the curve, not a single number, is the evidence. The curve shows a system that recovers over a few hundred milliseconds.',
        },
        {
          heading: 'Why the blink happens',
          body:
            'Several explanations compete. One says the blink is a limit on attention: the first target uses up a resource, and the second must wait. Another says it is a problem of filtering: after T1, the system enters a state where new input is suppressed to protect the first item from [[interference]]. A third points to the role of the first target’s meaning: if T1 is easy or highly expected, the blink is smaller. The explanations are not exclusive. The blink is probably a product of several limits working together. It is related to [[inattentional blindness]], where a demanding task hides an unexpected object, and to [[change blindness]], where attention fails to flag a change.',
        },
        {
          heading: 'Individual differences and daily life',
          body:
            'People differ in the size of their blink. Some show a deep dip, others a shallow one. The difference is linked to working memory capacity and to the ability to keep a task goal in mind. The blink also appears outside the lab. A driver who reads a road sign may miss a second sign a moment later. A person watching a fast news ticker may miss a second number. Air traffic controllers and radiologists work with streams of targets, and the blink is one reason that rapid sequences are hard. Training and task design can reduce the cost. Spacing important items apart, or making the first target less demanding, can help the second get through.',
        },
        {
          heading: 'What the blink tells us',
          body:
            'The attentional blink is a small effect with a large lesson. Attention is not a spotlight that stays on. It pulses, and each pulse has a cost. The mind can take in a target and hold it, but for a short time after, it is less open to the next one. This is not a defect. It is a trade-off that protects the first item from being overwritten. The blink is studied as a marker of the boundary between seeing and reporting. It also reminds us that a person can look at an event and still miss it. The next time you miss a second item in a fast list, the blink is a likely reason.',
        },
        {
          heading: 'Worked example: the shape of the curve',
          body:
            'Suppose a stream runs at 10 items per second, so each item is on screen for 100 milliseconds. T1 appears at time zero. T2 appears at lag 2, which is 200 milliseconds later, and at lag 8, which is 800 milliseconds later. In a typical study, accuracy at lag 2 might be 55 percent and at lag 8 about 90 percent. The difference is 35 percentage points. If the participant sees 100 trials at each lag, that is 35 more missed targets at lag 2 than at lag 8. The curve rises over a few hundred milliseconds. The rise is the recovery of the system. The exact numbers vary with the task, but the shape is the signature of the blink. A single accuracy score would hide the shape, which is why researchers plot accuracy against lag.',
        },
        {
          heading: 'Emotion and the blink',
          body:
            'The blink is not only about letters and digits. It also appears with pictures and words. A negative or highly arousing first target can produce a larger blink, especially in people who are anxious. The finding links the blink to [[selective attention]] and to the way emotion captures [[selective attention]]. A person who is worried may be more likely to miss a second item after a threatening one. The effect is studied in clinical research as a possible marker of attention to threat. The blink is also used to test how well a person can keep a goal in [[working memory]] while new input arrives. It is a small window into a large system.',
        },
      ],
      connections: [
        'Working memory: the blink reflects the cost of moving a target into a reportable store.',
        'Inattentional blindness: both show that attention limits what reaches awareness.',
        'Selective attention: the blink is a limit in time, while most selection research is about space and streams.',
      ],
      uncertainty:
        'The relative weight of resource limits, filtering and interference is still debated, and blink size varies with task and person.',
      career:
        'Cognitive psychologists, attention researchers, human-factors specialists, air-traffic and driving safety researchers.',
      sources: [
        { label: 'Raymond, Shapiro and Arnell, Temporary suppression of visual processing in an RSVP task (1992)', url: 'https://doi.org/10.1037/0096-1523.18.3.849' },
        { label: 'Vogel, Luck and Shapiro, Electrophysiological evidence for a postperceptual locus of suppression during the attentional blink (1998)', url: 'https://doi.org/10.1037/0096-1523.24.6.1656' },
        { label: 'Wikipedia, "Attentional blink"', url: 'https://en.wikipedia.org/wiki/Attentional_blink' },
      ],
    },
  ],
};
