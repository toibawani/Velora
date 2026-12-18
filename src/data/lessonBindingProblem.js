export const DEEP_COGNITIVE_I = {
  id: 'extra-cognitive-science-i',
  title: 'Cognitive Science: The Binding Problem',
  intro:
    'The brain processes colour, shape and motion in different places. Yet you see one red cup, not a bundle of separate features. How the parts become a whole is still explained in part.',
  topics: [
    {
      id: 'the-binding-problem',
      title: 'The Binding Problem',
      kicker: 'Cognitive Science',
      minutes: 21,
      reviewed: false,
      story:
        'Look at a red cup on a blue saucer, with steam rising from the cup. Your visual system handles colour, shape, position and motion in different groups of cells. Cells in one area respond to colour, another to slant, another to movement. If each area sends its own message, something has to join the messages into one object. That joining is the [[binding problem]]. It asks how the brain combines separate features into a single, coherent percept, and how it does so quickly enough to guide a hand. The puzzle becomes sharpest when binding fails. A person shown a red triangle and a green circle for a fraction of a second may report a red circle and a green triangle. Those mixed pairs are called [[illusory conjunctions|illusory conjunction]], and they show that perception can recombine the parts.',
      sections: [
        {
          heading: 'Why it is a problem',
          body:
            'The visual system is divided into specialised areas. The [[primary visual cortex]], which includes the [[striate cortex]], contains cells with small [[receptive fields|receptive field]] that respond to edges and orientation. Higher areas respond to colour, form and motion. A single [[neuron]] down the pipeline may signal a feature without carrying the whole object. If the brain is to represent a red cup and a blue saucer as two objects, it must keep their features together. Otherwise the red and the blue could swap.\n\nA simple example shows the scale of the problem. In a field with three coloured shapes, there are three colours and three shapes. Any colour could pair with any shape, so there are nine possible pairings. The visual system has to pick the three correct pairs out of the nine. With more objects, the number of possible pairings grows quickly. The task is not impossible, but it has to be solved, and it has to be solved fast enough for action.',
        },
        {
          heading: 'Feature integration theory',
          body:
            'The best-known proposal is [[feature integration theory]], put forward by Anne Treisman and Garry Gelade in 1980. It has two stages. In the first stage, basic features such as colour, orientation and size are registered in parallel across the visual field. In the second stage, focused attention selects a location and binds the features that are present there into an object. Without attention, features remain partly separate.\n\nThe theory makes strong predictions. A target defined by a single feature, such as a red circle among blue circles, should pop out. The [[visual search]] should be fast and the time should not grow much with the number of distractors. A target defined by a combination of features, such as a red circle among red squares and blue circles, should require attention. Search time should grow with the number of items. This pattern is called a conjunction search. The theory also predicts that if attention is overloaded, features from different objects can be combined wrongly, producing illusory conjunctions.',
        },
        {
          heading: 'Pop-out and the search slope',
          body:
            'The [[pop-out]] effect is the experience that a target seems to jump out at you. A single feature difference, such as a coloured item among grey ones, often produces pop-out. In an experiment, the slope of search time against set size measures how strongly the task depends on attention. A flat slope, near zero, suggests parallel processing. A steep slope, with tens of milliseconds added for each extra item, suggests a serial or attention-demanding search.\n\nThese slopes are not absolute markers of a single process. Later research showed that some conjunction searches can be quite efficient with practice, and that some feature searches are not perfectly flat. The strict early version of feature integration theory has been revised. But the core idea has held up: attention plays a special role in binding, and the difference between easy feature search and hard conjunction search is real. The theory remains a benchmark for models of visual attention.',
        },
        {
          heading: 'Worked example: expected pairings',
          body:
            'Suppose a display contains a red triangle, a green circle and a blue square. The three correct pairs are red-triangle, green-circle and blue-square. There are three colours and three shapes, so there are nine possible pairings in total. If binding were random, the chance of getting any one object right would be one in three. The chance of getting all three right would be small. A healthy visual system does much better, which means binding is constrained by location and attention.\n\nNow take the illusory conjunction experiment. A display presents a red triangle and a green circle briefly, then masks it. If attention is divided, a participant may report a red circle and a green triangle. The features were registered, but they were swapped. The error is informative because it is not a memory failure alone. The features from two objects were combined in the wrong way. In the framework of [[feature integration theory]], the first stage registered the colours and shapes, and the second stage failed to bind them to the right locations. That is why the phenomenon is called a conjunction error: the features were conjoined, just not correctly.',
        },
        {
          heading: 'How the brain might bind',
          body:
            'Many mechanisms have been proposed. One is spatial attention: cells that respond to the same location are linked, and attention selects the location so that all features there are treated as one object. Another is the timing of neural activity: cells responding to the same object might fire in step, a pattern called [[neural synchrony]]. The idea is that rhythm can tag which signals belong together, even if the cells are in different areas. Some experiments have reported increased synchrony for features of the same object, though the evidence is complex and the role of synchrony is debated.\n\nA third idea is that the brain uses the assignment of features to locations in a map. The brain has several maps of space, and if colour and shape are both tagged with the same position, they can be bound by position. Temporal coding and spatial maps are not mutually exclusive. In fact, binding probably relies on several mechanisms working together. The [[binding problem]] is not a single puzzle with one answer. It is a family of problems about how information that is distributed across the brain is kept together.\n\nA simple illustration makes the timing question concrete. Suppose a red circle moves across a screen while a blue square stays still. Colour and shape are processed by different cell populations, and motion is processed by another. For the moving circle to look red and round rather than a red blur with a separate shape, the signals must be matched in time. If one pathway is delayed by a few tens of milliseconds, the features can still be matched because the brain allows a short window of integration. This tolerance is useful, but it is also a source of [[illusory conjunction|illusory conjunction]] when attention is divided. The [[neural synchrony]] hypothesis proposes that cells representing the same object fire together, giving the brain a timing tag. The debate is about whether that tag is the actual mechanism or a side effect of attention. Either way, binding depends on keeping the features of one object together in time and space.',
        },
        {
          heading: 'Two streams and the unity of perception',
          body:
            'The visual system also splits into a [[dorsal stream]] and a [[ventral stream]]. The dorsal stream, which runs toward the parietal lobe, is often described as the where or how pathway: it supports spatial information and action. The ventral stream, which runs toward the temporal lobe, is described as the what pathway: it supports recognition and identification. The two streams are interconnected, and the division is not absolute, but it helps explain why perception has different jobs. Binding has to happen within each stream and between them.\n\nThe unity of perception is the end result: a red cup that is one thing, in one place, with a certain shape and a certain feel. The brain does not experience the separate computations. It experiences the object. How that object becomes conscious is still debated. Some theories say that binding and consciousness are closely related, because a bound object is what attention delivers. Others argue that binding can occur without consciousness, and that awareness depends on something else. The disagreement is active. What is settled is that perception is not a single camera. It is a set of specialised processes that must be coordinated, and the coordination is part of what it means to see.',
        },
      ],
      connections: [
        'Attention: focused attention binds features that are registered in parallel.',
        'Consciousness: bound objects are the usual contents of visual awareness, and the link is still debated.',
        'Visual search: the difference between feature and conjunction search is evidence for binding.',
      ],
      uncertainty:
        'The role of neural synchrony is debated, and the strict version of feature integration theory has been revised. The link between binding and consciousness remains open.',
      career:
        'Vision scientists, cognitive neuroscientists, computational modellers, philosophers of mind and human-factors researchers.',
      sources: [
        { label: 'Treisman and Gelade, A feature-integration theory of attention (1980)', url: 'https://doi.org/10.1016/0010-0285(80)90005-5' },
        { label: 'Wikipedia, "Binding problem"', url: 'https://en.wikipedia.org/wiki/Binding_problem' },
        { label: 'Wikipedia, "Feature integration theory"', url: 'https://en.wikipedia.org/wiki/Feature_integration_theory' },
      ],
    },
  ],
};
