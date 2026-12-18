export const DEEP_COGNITIVE_C = {
  id: 'extra-cognitive-science-c',
  title: 'Cognitive Science: Inattentional Blindness',
  intro:
    'When attention is full, a person can look directly at something unexpected and not see it at all. The invisible gorilla study made this famous.',
  topics: [
    {
      id: 'inattentional-blindness',
      title: 'Inattentional Blindness',
      kicker: 'Cognitive Science',
      minutes: 20,
      reviewed: false,
      story:
        'In 1999, Daniel Simons and Christopher Chabris asked people to watch a short video of two teams passing basketballs and count the passes made by the team in white. In the middle of the video, a person in a gorilla suit walked through the scene, stopped, thumped their chest and left. About half of the viewers did not see the gorilla. This was not a trick of memory. The gorilla was on screen for several seconds, in plain view. The experiment became the best-known demonstration of [[inattentional blindness]]: the failure to perceive an unexpected object because attention is engaged elsewhere. The lesson is strange and practical. Looking is not the same as seeing, and an overloaded mind can be blind to what is right in front of it.',
      sections: [
        {
          heading: 'The original study and its variants',
          body:
            'Simons and Chabris built on work by Arien Mack and Irvin Rock, who had shown in the 1990s that people often fail to report an unexpected shape when they are judging which of two lines is longer. The [[gorilla experiment]] added a memorable object and a realistic task. Participants counted passes in one of several conditions. The gorilla was easy to miss when the counting task was hard, and more likely to be seen when the task was easier or when the gorilla was more distinctive.\n\nLater studies found related failures with other unexpected objects: a unicycling clown in a street, an aeroplane in a driving simulation, a hand in a surgery video. The pattern is consistent. When a person is not looking for the object, and attention is loaded, the object may not reach awareness even when it falls on the retina. The effect does not mean people are blind in general. It means perception is selective, and selectivity has a cost.',
        },
        {
          heading: 'Perceptual load and the filter',
          body:
            'One influential explanation is the [[perceptual load]] theory of Nilli Lavie. It says that attention selects early when a task is demanding and late when it is easy. Under high load, the brain has little spare capacity, so task-irrelevant stimuli are filtered out before they are identified. Under low load, spare capacity allows irrelevant objects to be processed, and an unexpected object is more likely to be noticed.\n\nThis account fits the gorilla results. Counting passes requires holding a running total and distinguishing two teams, which is demanding. When the task is easier, the same gorilla is more often reported. Other researchers stress [[attentional capture]]: a salient object such as a bright flash or a moving shape can grab attention against a person’s goals. Inattentional blindness happens when capture fails, often because the object is unexpected and attention is locked to a task set. The two ideas are not mutually exclusive. Load sets how much spare attention exists, and salience decides whether an unexpected object can claim it.',
        },
        {
          heading: 'What is seen versus what is remembered',
          body:
            'A key question is whether the gorilla was seen but forgotten, or not perceived at all. Several findings point to a failure of awareness. People who miss the gorilla often perform well on the counting task, and when asked later whether anything unusual happened, they answer no. In experiments using eye tracking, some participants look straight at the unexpected object and still do not report it. That suggests the object was not encoded as an object at all.\n\nThe distinction between [[selective attention]] and later memory is important for applied work. An eyewitness might have looked at a face and still failed to encode it if their attention was fixed on a weapon or a task. A driver might look at a cyclist and still not register the cyclist if a phone call is consuming attention. Calling the failure blindness is a metaphor, but it points to a real limit in the flow from the eye to awareness.',
        },
        {
          heading: 'Worked example: the cost of a second task',
          body:
            'Suppose a person has a limited pool of attention, which we can model as 100 units. A demanding counting task uses 85 units and a simple conversation uses 45. If the two tasks are combined, the total demand of 130 exceeds the pool. The person must drop some processing somewhere, and an unexpected object that needs 20 units will not get them. This arithmetic is a simplification, not a measurement, but it captures the [[dual-task]] logic. When two tasks compete, performance on at least one declines, and awareness of anything else falls.\n\nNow compare with a single task that uses 60 units. There are 40 units spare. The unexpected object needs 20, so it fits and is noticed. The model predicts that reducing the main task load increases detection, which is what the experiments find. It also predicts that making the unexpected object more salient, so it needs fewer resources to break through, helps. Practical safety rules follow. Do not ask a driver to do two demanding things at once. Do not expect an operator to notice an unannounced alert during a peak work period. Reduce the load or make the signal impossible to ignore.',
        },
        {
          heading: 'When does it happen in real life?',
          body:
            'Inattentional blindness appears in many domains. In driving, a driver talking on a phone is less likely to notice hazards. In medicine, a radiologist looking for a specific lesion may miss another abnormality that is clearly visible. In aviation, pilots can miss an unexpected object while focusing on an instrument. In sport, players can fail to see a teammate if their attention is on the ball. The common factor is a task set: a person has decided what matters and is filtering the world accordingly.\n\nIt also appears in ordinary interaction. Someone reading a message can walk past a friend. A cook focused on a boiling pot can miss the smoke from a pan. This is not a moral failing. It is what a capacity-limited system does under pressure. The practical response is to design tasks and environments that respect the limit. Check lists, alarms with sound and motion, and clear delegation all work because they move information out of the overloaded channel and into a fresh one.\n\nConsider a hospital ward where a nurse is checking a drip while another alarm sounds. The drip check is the main task, and it uses most of the available [[selective attention]]. The alarm is unexpected and visually similar to the other lights on the panel. Under [[perceptual load]], the alarm may not be identified, even though the nurse is looking toward it. A second person who is not on the [[dual-task]] can respond at once. The design lesson is to give alarms their own channel: a distinct sound, a flashing border or a voice. Inattentional blindness is not solved by telling people to pay more attention. It is solved by lowering load or making the critical signal impossible to miss.',
        },
        {
          heading: 'The boundary between attention and perception',
          body:
            'Inattentional blindness is closely related to change blindness, but the two are different. [[Change blindness]] is about failing to notice a change between two views. Inattentional blindness is about failing to notice an object that is present in the current view. In both, attention is the gatekeeper, and in both the subjective sense of a complete visual world is misleading.\n\nSome researchers argue that these findings challenge the idea of a rich conscious field. If the brain does not represent the gorilla, then the feeling of seeing a whole scene is not a snapshot of a full inner picture. It is a summary plus the ability to look again. Others study whether a skilled observer can train to widen attention. The evidence for broad training is weak. What works is task design: lowering load, making critical features salient, and reminding people that unexpected objects can appear. The gorilla remains a useful mascot for a simple truth. You cannot assume you saw everything that was on the screen.\n\nThe same lesson applies to the person who says they looked but did not see. In many cases the honest description is that their attention was committed elsewhere, so [[inattentional blindness]] did its work. [[Attentional capture]] is the other side of the coin: a sudden movement or a loud sound can break through, while a quiet, expected object cannot. Understanding both sides helps explain why some missed objects seem obvious in hindsight. They were visible, but they never became the object of attention.',
        },
      ],
      connections: [
        'Change blindness: both show that attention limits what enters awareness.',
        'Human factors: safety depends on designing around limited attention.',
        'Eyewitness memory: looking at something does not guarantee that it was encoded.',
      ],
      uncertainty:
        'The exact mechanisms are debated between load theory and attentional capture accounts. Estimates of how often the effect happens in real work settings vary widely.',
      career:
        'Cognitive psychologists, human-factors engineers, aviation and road-safety researchers, radiologists and usability designers.',
      sources: [
        { label: 'Simons and Chabris, Gorillas in our midst (1999)', url: 'https://doi.org/10.1068/p281059' },
        { label: 'Wikipedia, "Inattentional blindness"', url: 'https://en.wikipedia.org/wiki/Inattentional_blindness' },
        { label: 'Lavie, Perceptual load as a necessary condition for selective attention (1995)', url: 'https://doi.org/10.1037/0096-3445.124.4.1057' },
      ],
    },
  ],
};
