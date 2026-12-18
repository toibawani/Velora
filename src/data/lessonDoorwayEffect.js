export const DEEP_COGNITIVE_T = {
  id: 'extra-cognitive-science-t',
  title: 'Cognitive Science: The Doorway Effect',
  intro:
    'You walk into a room and forget why. A lab finding gave this common moment a name: memory can drop when you pass through a doorway. Later studies show the effect is real but not automatic.',
  topics: [
    {
      id: 'the-doorway-effect',
      title: 'The Doorway Effect',
      kicker: 'Cognitive Science',
      minutes: 20,
      reviewed: false,
      story:
        'You go to the kitchen for one thing, arrive, and have no idea what it was. The trip felt automatic, yet the purpose slipped away. In 2006 Gabriel Radvansky and David Copeland reported a lab version of this moment. Participants moved through a series of rooms in a virtual environment, picking up or setting down objects. When they passed through a doorway, memory for objects from the previous room was worse than when they stayed in the same room. The finding was called the [[doorway effect]]. It suggests that a doorway acts as an [[event boundary]], a point where the mind closes one episode and starts another. The effect is real in the original studies, but later work shows it is smaller and less reliable than the popular story suggests.',
      sections: [
        {
          heading: 'The original experiments',
          body:
            'Radvansky and Copeland published their first study in 2006 in Memory and Cognition. Participants walked through a virtual building made of rooms. They picked up objects and set them down, and at various points they were asked about an object. The key comparison was whether the person had crossed a doorway since seeing the object. Memory was worse after a doorway. The researchers argued that the result was not just a change of physical context. In their account, people build a [[situation model]] of the current event, and crossing a doorway signals that a new event has begun. The old model is updated or set aside, and information tied to it becomes harder to reach. A later study by Radvansky, Krawietz and Tamplin in 2011 extended the finding to more conditions.',
        },
        {
          heading: 'Event boundaries and the event horizon',
          body:
            'The doorway effect is part of a broader idea about how the mind segments experience. People do not record life as one continuous stream. They break it into events, such as a meal, a meeting or a walk to the shop. The points where one event ends and another begins are [[event boundaries|event boundary]]. Research on event segmentation, including work by Jeffrey Zacks and colleagues, shows that memory is often better for information near boundaries and that the current event model is updated at those points. Radvansky proposed an event horizon model: when a boundary is crossed, the old event is less accessible, and the mind moves resources to the new one. A doorway is a strong cue for a boundary because it changes the space and the action.',
        },
        {
          heading: 'Worked example: errors across a doorway',
          body:
            'Suppose a virtual study tests memory for objects in two conditions. In the same room condition, the person stays in one room and answers probes about objects there. In the doorway condition, the person walks into a new room before the probe. The numbers here are illustrative. If the same room condition gives 12 percent errors and the doorway condition gives 24 percent errors, the doorway doubles the error rate and adds 12 percentage points. If each condition has 40 trials, that is about 5 errors in the same room and about 10 errors after the doorway. A second measure is response time. If correct answers take 900 milliseconds in the same room and 1,050 milliseconds after a doorway, the cost is 150 milliseconds. The pattern of more errors and slower answers is what the event model account predicts.',
        },
        {
          heading: 'Replications and failures',
          body:
            'The doorway effect became a popular example, but the evidence is mixed. A 2021 study by McFadyen and colleagues in BMC Psychology ran four experiments using virtual reality, video and real movement. Across the series, they found no significant effect of doorways on forgetting. Under a working memory load, they did find more false alarms after moving through doorways, which suggests that memory can become more open to interference. A 2023 study in Psychonomic Bulletin and Review found that forgetting can occur even just before a person crosses a doorway, when they see a cue that a boundary is coming. Other studies have found the effect with imagined movement and with word pairs. The overall picture is that event boundaries can affect memory, but a doorway alone does not always cause forgetting.',
        },
        {
          heading: 'Why it might happen',
          body:
            'Several mechanisms could explain the effect. One is the event model account: crossing a boundary updates the current model and makes old information less available. Another is [[working memory]]: moving through a doorway adds a new task and new surroundings, which compete with what was held in mind. A third is attention. A doorway is a place where people often pause, look around and plan the next step, and that shift may disrupt [[retrieval]]. The explanations are not exclusive. The 2021 failure to find a simple effect suggests that the original result may depend on details such as how much the person is carrying, how demanding the task is, and how clearly the doorway marks a new event. The effect is best treated as a boundary effect, not as a special property of doors.',
        },
        {
          heading: 'What it is not',
          body:
            'The doorway effect is not proof that walking through a door erases memory. It is a small, task-dependent cost in a lab setting. It is also not the same as [[context-dependent memory]], although the two are related. Context-dependent memory is about matching the place at learning and test. The doorway account is about the mind updating its model of the current event. Nor is the effect a sign of a failing memory. Everyone experiences the kitchen moment, and the effect appears in healthy young adults. The popular advice to walk back through the doorway to remember why you came is plausible as a cue, but it has not been shown to be a reliable fix. A written note or a spoken reminder is more dependable.',
        },
        {
          heading: 'Everyday life and design',
          body:
            'The finding still offers useful lessons. If you often forget why you entered a room, the problem may be the transition rather than your memory. Saying the purpose out loud before you move, or carrying a physical cue such as an empty cup, can keep the goal active. In design, open plans and clear sight lines can reduce the number of sharp boundaries between spaces. In hospitals, offices and homes for people with memory difficulties, signs and visual cues at doorways can help a person keep the goal in mind. The effect also matters for virtual environments and games, where designers use doorways and loading screens to mark new chapters. A boundary can be a useful signal, and it can also be a place where a goal gets lost.',
        },
        {
          heading: 'Open questions',
          body:
            'Researchers still disagree about how large the effect is and when it appears. Future work needs larger samples, preregistered designs and careful controls for time, distance and visual change. It also needs to separate the physical doorway from the event boundary. The 2023 finding that anticipation alone can trigger forgetting is a strong clue that the mind prepares for a new event before it arrives. The [[doorway effect]] is therefore a useful test case for theories of event cognition. It shows how [[event boundaries|event boundary]] shape what is easy to remember. It also shows why a popular finding should be checked again before it becomes a rule about how memory works.',
        },
      ],
      connections: [
        'Event boundary: a doorway can mark the end of one event and the start of another.',
        'Situation model: the mind builds a model of the current event and updates it at boundaries.',
        'Working memory: a change of scene adds demands that can compete with the goal being held.',
      ],
      uncertainty:
        'Later experiments found no significant doorway effect in some setups, and the size of the effect depends on task, load and how the boundary is marked.',
      career:
        'Memory researchers, human-factors designers, virtual-environment designers and architects.',
      sources: [
        { label: 'Radvansky and Copeland, Walking through doorways causes forgetting (2006)', url: 'https://link.springer.com/article/10.3758/BF03193261' },
        { label: 'McFadyen et al., Doorways do not always cause forgetting: a multimodal investigation (2021)', url: 'https://doi.org/10.1186/s40359-021-00536-3' },
        { label: 'Wikipedia, "Doorway effect"', url: 'https://en.wikipedia.org/wiki/Doorway_effect' },
      ],
    },
  ],
};
