export const DEEP_COGNITIVE_B = {
  id: 'extra-cognitive-science-b',
  title: 'Cognitive Science: Change Blindness',
  intro:
    'People can look straight at a scene and miss a large change between one view and the next. The failure is not rare. It reveals how little the brain stores.',
  topics: [
    {
      id: 'change-blindness',
      title: 'Change Blindness',
      kicker: 'Cognitive Science',
      minutes: 20,
      reviewed: false,
      story:
        'A woman walks up to a stranger to ask for directions. Halfway through the conversation, two men carrying a door pass between them. When they move on, a different person is standing there, wearing different clothes. In a famous field study, many people carried on talking as if nothing had happened. This is [[change blindness]]: the failure to notice a large alteration between one view of a scene and the next. It feels impossible at first. Surely you would notice a different person? But the visual system does not keep a detailed picture of the world. It builds a sparse model, and when a change happens, it must find the change, not merely see it. The surprise is how often it does not.',
      sections: [
        {
          heading: 'The flicker task',
          body:
            'The standard laboratory demonstration is the [[flicker paradigm]] developed by Ronald Rensink, Kevin ORegan and James Clark. A photograph appears for a short time, then a blank screen, then the same photograph with one change, then blank again. The sequence repeats until the participant spots the difference. Without the blank, a change is often obvious: the motion catches the eye. With the blank, the signal that something changed disappears, and detection becomes slow and effortful. In early experiments, changes to objects in the centre of attention were found faster than changes to background details, and some changes took many seconds or were never found at all.\n\nThe blank is the critical ingredient. It removes the transient signal that normally pulls [[visual attention]] to the location of a change. In ordinary vision, the eye makes three or four fast jumps each second, called [[saccade]] movements, and each jump creates a brief blur. The brain suppresses that blur, so we do not see a smear with every glance. The same suppression helps hide changes. If a change occurs during a blink, a saccade or a cut in a film, it is far harder to detect than the same change made smoothly in full view.',
        },
        {
          heading: 'How is the world represented?',
          body:
            '[[Change detection]] appears to require attention. If a feature is not attended at the moment it changes, the change may leave no trace. This has led to a view called the coherence theory of change blindness: we do not maintain a rich picture of every detail. Instead, we hold a few attended items in [[working memory]] and a great deal of gist, the general sense that this is a kitchen, a street or a lecture room. The gist is enough to guide action. The details are sampled when needed.\n\nThere is a competing intuition that the world itself acts as an external memory. Because the scene is still there, the brain can look again and read off whatever detail it needs. On this view, the visual system does not need to store the scene because the scene is available for querying at any time. Change blindness is what happens when a query is not made before the scene changes. This explains why people are confident that they saw a detail they never actually encoded. They assume they would have looked if it mattered. For a vivid demonstration, look at the [[iconic memory]] research: a briefly presented array can be read out with high accuracy just afterwards, but the store fades in under a second. Most visual detail is available only while the eyes are on it.',
        },
        {
          heading: 'Real-world cases',
          body:
            'Change blindness is not confined to screens. Daniel Simons and Daniel Levin staged a person swap in a university campus, with a door carried between the experimenter and the participant. Many participants failed to notice that the experimenter had been replaced by a different person. The effect was not caused by distraction alone: the two people often differed in clothing and appearance. In another study, a film was edited so that different actors played the same role across cuts, and many viewers did not notice.\n\nEveryday life has softer versions. A friend changes their hairstyle and you take a moment to register it. A shop rearranges a shelf and nothing seems different. A film editor relies on [[change blindness]] all the time: a cut that would be obvious in real life passes unnoticed on screen. The point is not that people are careless. The visual system is optimised for understanding and action, not for storing a perfect record. When the change is small relative to the gist, or when it happens at a moment of disrupted vision, the system often does not update.',
        },
        {
          heading: 'Worked example: attention and the cost of a look',
          body:
            'A simple model helps show why change detection is hard. Suppose the eye makes about three fixations per second, and each fixation holds roughly four objects in attention. In a ten second look, the eye samples at most about 120 object slots, many of them repeated. If a scene contains 200 objects, and a change occurs in one that was never attended, the chance of noticing is close to zero. These numbers are illustrative, not measured values for every scene, but the logic is central. Detection is limited by coverage, and coverage is limited by attention.\n\nNow suppose the change happens during a saccade, which lasts about 20 to 200 milliseconds. During that window, the visual system is largely blind to motion, and a sudden change creates no transient signal. The model predicts that whereas a change during a stable fixation is noticed quickly, the same change during a saccade is missed unless it happens to land on an attended object. Experiments confirm the pattern. They also show that giving people a task that forces them to attend to the changed feature improves detection. Change blindness is therefore not a fixed limit. It is a consequence of what attention is doing at the moment the scene changes.',
        },
        {
          heading: 'Why it matters',
          body:
            'Change blindness has practical consequences in eyewitness testimony, driving, aviation and interface design. In eyewitness cases, a witness may be sure they saw a detail of a stranger, but memory research shows that confidence and accuracy can dissociate. In driving, a sudden change in a road sign can be missed when the driver is looking elsewhere. In cockpit displays, an alert that changes colour without moving may go unnoticed, which is why designers add motion or a pop-up. In web and dashboard design, a small change in a chart can be invisible unless the designer gives it a salient cue.\n\nThe phenomenon also teaches a deeper lesson about perception. The brain is not a camera. It constructs a usable world from sparse samples, and it fills gaps with expectation. Most of the time this is efficient and accurate enough. When something changes that the system did not predict, the failure is visible. Understanding change blindness does not make people immune to it, but it changes what we should trust. In particular, we should not trust a vivid impression of completeness. The feeling that we have seen every detail is itself a construction, and it can be wrong.',
        },
        {
          heading: 'Can attention and training reduce it?',
          body:
            'Attention helps, but only when it is directed to the right place. Knowing that a change is coming, or being asked to compare two versions of a scene carefully, improves detection. Experts in some domains, such as radiologists or film editors, become sensitive to changes that matter for their task. But there is little evidence that people become generally immune to change blindness through training. The limits are structural.\n\nOne practical strategy is to make changes carry their own signal: motion, sound, a highlight or a persistent label. Another is to reduce the demand on memory by writing down what matters. The lesson for anyone who works with observations is the same. Do not assume that an observer saw what you saw. Ask what they attended to, and whether the change was flagged. In science, this is why carefully designed controls matter. In ordinary life, it is why we check again. The next time a scene looks the same, it may only mean that the part you did not look at has changed.',
        },
      ],
      connections: [
        'Inattentional blindness: another failure that appears when attention is absorbed elsewhere.',
        'Memory: change detection depends on a sparse working record, not a full picture.',
        'Design: alerts and dashboards need motion or contrast to defeat missed changes.',
      ],
      uncertainty:
        'The precise role of memory in change detection is still debated. Field results vary with setting and task, and estimates of how often people miss real-world changes depend on how those studies are run.',
      career:
        'Cognitive psychologists, human-factors designers, eyewitness researchers, film editors and usability specialists.',
      sources: [
        { label: 'Simons and Levin, Change blindness (1997)', url: 'https://doi.org/10.1016/S1364-6613(97)01080-2' },
        { label: 'Rensink, ORegan and Clark, To see or not to see (1997)', url: 'https://doi.org/10.1111/j.1467-9280.1997.tb00427.x' },
        { label: 'Wikipedia, "Change blindness"', url: 'https://en.wikipedia.org/wiki/Change_blindness' },
      ],
    },
  ],
};
