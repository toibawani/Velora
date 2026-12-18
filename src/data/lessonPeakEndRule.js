export const DEEP_COGNITIVE_V = {
  id: 'extra-cognitive-science-v',
  title: 'Cognitive Science: The Peak-End Rule',
  intro:
    'People remember an experience by its most intense moment and by how it ended. The length of the experience often matters far less than it should.',
  topics: [
    {
      id: 'the-peak-end-rule',
      title: 'The Peak-End Rule',
      kicker: 'Cognitive Science',
      minutes: 20,
      reviewed: false,
      story:
        'Hold one hand in cold water for 60 seconds. Then hold the other hand in cold water for 60 seconds, followed by 30 more seconds while the water warms slightly. Which trial would you repeat? A person who adds up total discomfort should pick the short trial, because the long trial contains all of the short one plus extra cold. In a 1993 study by Daniel Kahneman, Barbara Fredrickson, Charles Schreiber and Donald Redelmeier, 22 of 32 participants chose the long trial. Their memory of the experience was dominated by its worst moment and its ending, not by its total length. This pattern is the [[peak-end rule]]. It is one of the clearest examples of [[duration neglect]] in human memory.',
      sections: [
        {
          heading: 'The cold pressor experiment',
          body:
            'The study used a [[cold pressor task]], in which a person holds a hand in cold water and rates discomfort. In the short trial, the water was held at about 14 degrees Celsius for 60 seconds. In the long trial, the hand stayed in for 90 seconds: the first 60 seconds at the same temperature, then 30 seconds while the water warmed to about 15 degrees Celsius. The last 30 seconds were still uncomfortable, but less so. Participants rated their discomfort continuously during each trial. Later, they were asked which trial they would rather repeat. Of 32 participants, 22 chose the longer trial, which is about 69 percent. The result matters because the long trial was objectively more painful in total. The choice followed the memory, and the memory followed the peak and the end.',
        },
        {
          heading: 'Duration neglect in patients',
          body:
            'The same pattern appeared in medical settings. Redelmeier and Kahneman studied patients undergoing colonoscopy and lithotripsy. Patients rated their pain during the procedure and later gave a global rating of how unpleasant it had been. The duration of the colonoscopy ranged widely, from a few minutes to over an hour. The duration was a poor predictor of the later rating. The peak pain and the pain near the end were much stronger predictors. In Kahneman’s later summary, the correlation between the global rating and duration was about 0.03, while the correlation with a peak-and-end average was about 0.67. A separate trial found that leaving the instrument in place for about a minute longer, while uncomfortable, led patients to rate the whole procedure as less unpleasant. The ending changed the memory of the whole event.',
        },
        {
          heading: 'Worked example: total pain versus remembered pain',
          body:
            'Suppose episode A lasts 60 seconds at a steady discomfort of 8 on a 0 to 10 scale. Episode B lasts 90 seconds: 60 seconds at 8, then 30 seconds at 6. The total discomfort for A is 60 times 8, which is 480 units. For B it is 60 times 8 plus 30 times 6, which is 480 plus 180, or 660 units. By total, B is worse. Now apply a simple peak-end rule. For A, the peak is 8 and the end is 8, so the average is 8. For B, the peak is 8 and the end is 6, so the average is 7. The rule predicts that B will be remembered as less unpleasant, even though it had more total discomfort. That is the pattern seen in the cold pressor study. The example is illustrative, but it shows how a memory rule can reverse a decision.',
        },
        {
          heading: 'Why memory works this way',
          body:
            'The peak-end rule is a statement about retrospective evaluation, not about moment-by-moment feeling. During an experience, people do feel the duration. The rule describes how the episode is summarised later. One idea is that memory stores a compact summary rather than a full record. The most intense moment and the final moment are salient and easy to retrieve, so they carry more weight when a judgement is made. This fits the broader view that [[episodic memory]] is reconstructive. The summary is useful because it is fast and usually good enough. It can also mislead, because an experience that was long and mildly unpleasant may be remembered as better than a short and sharply unpleasant one. The rule is a heuristic, not a law.',
        },
        {
          heading: 'Boundary conditions and debate',
          body:
            'Later research has refined the rule. A meta-analysis of 174 effect sizes by Alaybek and colleagues in 2022 found broad support for peak-end weighting and little effect of duration, but it also found that a simple average of all moments predicted memories about as well. Some studies of everyday tasks find weak or patchy effects. The weight given to the peak and the end varies with the type of experience and with how the question is asked. For positive experiences, the end can matter a lot, which is why a good ending to a holiday or a meal shapes the memory. For negative experiences, the peak often dominates. The rule is therefore best used as a description of a common pattern, not as a universal formula.',
        },
        {
          heading: 'Where it is used',
          body:
            'The peak-end rule has practical uses. In healthcare, clinicians can reduce the remembered unpleasantness of a procedure by making the ending calmer, even if the procedure cannot be shortened. In customer service, the last minute of an interaction can shape the whole review. In design, the end of a user session, such as a clear confirmation or a smooth checkout, can matter more than a small delay in the middle. In education, a lesson that ends with a clear summary may be remembered better than one that stops abruptly. The rule does not say that duration is irrelevant. It says that when people look back, the peak and the end carry extra weight. Designers who understand this can improve remembered experience without hiding real problems.',
        },
        {
          heading: 'What the rule does not say',
          body:
            'The peak-end rule is often misstated as the claim that only the ending matters. The peak matters too, and for some experiences the beginning or the overall trend can matter. The rule also does not say that people are unable to judge duration. In the cold pressor study, participants could judge which trial was longer. They simply did not use duration when choosing which trial to repeat. Nor does the rule mean that memory is always wrong. A summary that weights the peak and the end can be a sensible guide to whether an experience was worth repeating. The problem comes when the summary is treated as a complete record. The [[peak-end rule]] is a useful lens, not a full theory of how people evaluate their lives.',
        },
        {
          heading: 'Open questions',
          body:
            'Researchers still ask how the brain computes the summary, how the weights on peak and end change across situations, and whether people can be taught to weight duration more. There is also a question about culture and context: do the same weights hold for social experiences, for work, and for positive events? The [[peak-end rule]] connects to [[duration neglect]] and to the broader study of [[episodic memory]]. It also has an ethical edge. A clinician who improves the ending of a painful procedure is helping the memory, but the patient still lived through the pain. Good practice should improve both the experience and the memory, not use the rule to hide a bad process.',
        },
      ],
      connections: [
        'Duration neglect: the length of an experience often carries little weight in later judgement.',
        'Episodic memory: the peak and the end are salient cues that shape the remembered episode.',
        'Cold pressor task: the classic method for studying memory of an unpleasant experience.',
      ],
      uncertainty:
        'A 2022 meta-analysis supported peak-end weighting but found simple averages also predicted memory well, and effects vary across tasks.',
      career:
        'Behavioural economists, patient-experience researchers, designers, clinicians and memory scientists.',
      sources: [
        { label: 'Kahneman, Fredrickson, Schreiber and Redelmeier, When more pain is preferred to less (1993)', url: 'https://doi.org/10.1111/j.1467-9280.1993.tb00589.x' },
        { label: 'Redelmeier and Kahneman, Patients’ memories of painful medical treatments (1996)', url: 'https://doi.org/10.1016/0304-3959(96)02994-6' },
        { label: 'Wikipedia, "Peak–end rule"', url: 'https://en.wikipedia.org/wiki/Peak%E2%80%93end_rule' },
      ],
    },
  ],
};
