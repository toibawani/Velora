import { PSYCHOLOGY_GENUINE } from './lessonPsychologyGenuine';
import { PSYCHOLOGY_GENUINE2 } from './lessonPsychologyGenuine2';
import { PSYCHOLOGY_GENUINE3 } from './lessonPsychologyGenuine3';
/**
 * Psychology lessons.
 *
 * The first one is memory, because it is the subject where the gap between
 * what people believe about themselves and what experiments show is widest.
 */
export const PSYCHOLOGY_CURRICULUM = {
  title: 'Psychology',
  modules: [
    {
      id: 'cognition',
      title: 'Cognition',
      intro: 'How the mind takes in, stores and uses information.',
      topics: [
        {
          id: 'memory',
          title: 'Memory',
          kicker: 'A recording that is rebuilt every time you play it',
          minutes: 15,
          reviewed: false,
          story:
            'In 1953 a man known in the literature as H.M. had part of his brain removed to stop severe epilepsy. The surgeon took both [[hippocampi|hippocampus]], the seahorse-shaped structures on each side, because that was where the seizures seemed to start. The fits became manageable. Something else changed too. H.M. could remember his childhood and could hold a conversation, but he could not form a new lasting memory of an event. Every time his doctors introduced themselves, they were strangers. He was studied for more than fifty years, and the case did more to separate kinds of memory than any experiment before it. It also showed something less comfortable: he could learn a new motor skill without being able to remember learning it. Memory is not one thing, and it is not a recording.',
          sections: [
            {
              heading: 'The case that split memory in two',
              body:
                'H.M. could keep a number in mind for a few seconds if he rehearsed it, and lose it the moment he was distracted. That is working memory, the short-lived scratchpad. He could remember facts from before his surgery, which is long-term memory for knowledge. What he could not do was turn a new experience into a lasting one. Suzanne Corkin, who worked with him for decades, described how he would greet her warmly and then, minutes after she left the room, greet her again as a stranger. Yet when he practised tracing a star while seeing only its mirror image, a task that feels impossible at first, his performance improved across days. He had no memory of the earlier sessions. The improvement was real. So the system that stores skills and habits is separate from the system that stores events, and the [[hippocampus]] is needed for the second but not the first.',
            },
            {
              heading: 'Three stages, and where they fail',
              body:
                'Psychologists describe memory in three stages: encoding, storage and retrieval. Encoding is the conversion of an experience into a form the brain can keep. Storage is the maintenance of that trace over time. Retrieval is finding it again. The stages matter because a failure at each looks different. A failure of encoding is what happens when you are not paying attention: the name never went in. A failure of storage is what H.M. had for new events, though in his case the trace never formed rather than decayed. A failure of retrieval is the tip-of-the-tongue state, where the word is there and will not come out until you stop trying. Elizabeth Loftus and others showed a fourth possibility that is harder to accept: a memory can be stored confidently and be wrong, because the act of remembering reconstructs it rather than replaying it.',
            },
            {
              heading: 'The trace is not a file',
              body:
                'At the level of cells, a memory is a change in how strongly one neuron talks to another across a [[synapse]]. When two neurons fire together repeatedly, the connection between them strengthens. That process is called long-term potentiation, and it was first described in rabbits by Terje Lømo in 1966. It is not a photograph. It is a change in the odds that a signal will pass, distributed across many cells, and it can be altered by later activity. This is why a memory can be strengthened by sleep and weakened by stress, and why the same event recalled in two moods can feel like two events. The storage is physical, but the metaphor of a filing cabinet is misleading in a specific way: there is no drawer, no folder and no single place where the memory sits.',
            },
            {
              heading: 'Worked example: the forgetting curve',
              body:
                'In the 1880s Hermann Ebbinghaus memorised lists of nonsense syllables and tested himself after delays, and he produced one of the first quantitative results in psychology. Most of what he learned was gone within a day, and the fall was steep at first and then flattened. You can reproduce the shape on yourself. Learn ten new words, test immediately, then after an hour, a day and a week, and plot the scores. The immediate score is high because the words are still in working memory. The one-hour score drops sharply. The week score is lower still but close to the day score, because the curve flattens. Now repeat with spaced practice: study the words for five minutes on four separate days. The week score is usually much higher than the massed version, for the same total time. The mechanism is not fully agreed, but the effect is reliable enough to have changed how medicine and languages are taught. Retrieval is a practice, not a read-out.',
            },
            {
              heading: 'The memory you are sure of is the dangerous one',
              body:
                'Eyewitness testimony feels like the strongest evidence in a courtroom and behaves like the weakest. In a classic set of experiments, Loftus and John Palmer showed people a film of a car crash and asked how fast the cars were going when they hit, smashed, collided or contacted each other. The verb changed the estimate. A week later, people asked with the word smashed were more likely to report broken glass that was not in the film. The memory had been edited by the question. Later work argued about how far this extends: the "lost in the mall" study, in which participants were persuaded they had been lost in a shopping centre as children, has been criticised for the way the findings were reported, and the size of the false-memory effect is disputed. What is not disputed is that confident recall is not the same as accurate recall, and that the confidence of a witness is a poor guide to whether they are right.',
            },
            {
              heading: 'What a placebo can and cannot do',
              body:
                'A [[placebo]] is a treatment with no active ingredient. It can produce a real change in how a person feels, especially for pain, nausea and fatigue, and the effect is largest when the person expects it to work and the ritual around it is convincing. It does not shrink a tumour or cure an infection. This distinction matters because the word is used loosely in both directions: by people who claim the mind can cure anything, and by people who claim the effect is imaginary. The effect is real and measured; it is also narrow. That is why a [[randomised trial]] needs a placebo group. If a new painkiller is compared with nothing, part of the improvement will be the expectation, and the drug will look better than it is.',
            },
            {
              heading: 'The misleading metaphor',
              body:
                'The common mistake is thinking of memory as a video archive: imperfect, perhaps, but a copy of what happened. The evidence points the other way. Remembering is an act of reconstruction, using fragments, expectations and later information, and the reconstruction feels exactly like a replay. This is why two honest people can describe the same argument differently, and why both can be certain. It is also why a vivid detail can be a sign of a false memory rather than a true one: the detail was added by the story, not by the event. The useful habit is not to doubt everything you remember, which is paralysing, but to treat memory as a claim that can be checked against records where the stakes are high.',
            },
            {
              heading: 'What is still unknown',
              body:
                'The biggest open question is how a network of synapses becomes a specific remembered event. Long-term potentiation explains how connections strengthen, but not how the smell of a room and the sound of a voice are bound into one memory that returns whole. The role of sleep is clear in outline and murky in detail: sleep consolidates, but which stage does which job is still argued. And the boundary between a distorted memory and a false one is a live legal question, not only a psychological one. Courts in several countries have changed how they treat eyewitness evidence because of this work, and the argument over how far to go is not settled.',
            },
          ],
          connections: [
            'The chemistry lesson on hydrocarbons ends with the same rule this lesson uses: a mechanism is only as good as what it includes.',
            'Neuroscience is where psychology meets biology, and the synapse is the shared object.',
            'Statistics is the tool that separates a real memory effect from a story about one, which is why the randomised trial appears here.',
          ],
          uncertainty:
            'How a specific event is bound together from distributed changes in synapses is unknown. The size of false-memory effects is disputed, and the ethics and accuracy of recovered-memory therapy remain contested.',
          career:
            'Clinical psychology, education, user research, eyewitness law and any job that involves interviewing people all depend on knowing that recall is reconstruction.',
          sources: [
            {
              label: 'Wikipedia, HM (patient) (the 1953 surgery and later studies)',
              url: 'https://en.wikipedia.org/wiki/HM_(patient)',
            },
            {
              label: 'Wikipedia, Elizabeth Loftus (misinformation and false memory research)',
              url: 'https://en.wikipedia.org/wiki/Elizabeth_Loftus',
            },
            {
              label: 'Wikipedia, Forgetting curve (Ebbinghaus, 1885)',
              url: 'https://en.wikipedia.org/wiki/Forgetting_curve',
            },
          ],
        },
      ],
    },
  {
    id: 'core-topics',
    title: 'Core Topics',
    intro: 'Attention, decision making, language, the brain and neurotransmitters.',
    topics: PSYCHOLOGY_GENUINE.topics,
  },
  {
    id: 'core-topics-2',
    title: 'Core Topics II',
    intro: 'Sleep, conformity, obedience and group behaviour.',
    topics: PSYCHOLOGY_GENUINE2.topics,
  },
  {
    id: 'core-topics-3',
    title: 'Core Topics III',
    intro: 'Persuasion, anxiety, depression and therapy.',
    topics: PSYCHOLOGY_GENUINE3.topics,
  },
  ],
};

