export const DEEP_COGNITIVE_F = {
  id: 'extra-cognitive-science-f',
  title: 'Cognitive Science: The Stroop Effect',
  intro:
    'Name the ink colour of a word that spells a different colour. It is harder than it should be, and the difficulty has been a lab standard for ninety years.',
  topics: [
    {
      id: 'the-stroop-effect',
      title: 'The Stroop Effect',
      kicker: 'Cognitive Science',
      minutes: 20,
      reviewed: false,
      story:
        'Look at the word RED printed in blue ink. Say the colour of the ink out loud. Most people pause, or say red by mistake. Now try the same task with a row of coloured squares: naming the colour is easy. The difference is the [[stroop effect]], first described by John Ridley Stroop in 1935. Reading is so automatic for a literate adult that the word cannot be switched off. The task asks for one answer while the printed word shouts another, and the mind has to suppress the shout. That small conflict became one of the most used tools in psychology, a way to measure attention, control and the cost of doing two things at once.',
      sections: [
        {
          heading: 'The experiment',
          body:
            'Stroop published a set of experiments in 1935. In the best-known version, participants read a list of colour words printed in black ink and named the colours of a list of coloured squares. Then they named the ink colour of words printed in a conflicting colour, such as the word BLUE printed in red. The conflicting condition was much slower. Stroop also tested words printed in the matching colour and found they were read slightly faster than black words.\n\nThe core finding is not that people are slow at colours. It is that a highly practised skill, reading, interferes with a less practised one, colour naming. The word is understood automatically, and the meaning conflicts with the task. Performance on the conflicting list takes more time and produces more errors. The effect has been replicated across languages, age groups and testing formats. It appears with cards, with a single word on a screen, and with spoken answers.',
        },
        {
          heading: 'Automaticity and the two-process account',
          body:
            'The idea of [[automaticity]] explains why reading gets in the way. A skill becomes automatic with practice: it runs fast, needs little effort and is hard to stop. Skilled readers process the words in front of them without deciding to. Colour naming, by contrast, is less practised and depends on the task. When the word and the ink agree, both point to the same answer and the response is quick. When they conflict, the automatic reading pulls toward the word while the task demands the ink colour.\n\nThis is the basis of a classic two-process account. One process is fast and automatic, and the other is slower and controlled. The slow process must inhibit the fast one. The conflict is the marker of that work. Later models have complicated the picture. Some argue that the interference is not only inhibition but also a failure to attend to the relevant dimension, or competition between task sets. The key point survives: the difficulty tells us how control is applied to an automatic habit.',
        },
        {
          heading: 'Measuring the cost',
          body:
            'In practice, researchers compare three conditions: congruent, where the word matches the ink; incongruent, where it does not; and neutral, where the word is not a colour or is a string such as XXXX. The standard measures are [[response time]] and error rate. The interference score is usually the incongruent time minus the neutral time. The facilitation score is the neutral time minus the congruent time.\n\nDifferent scoring methods can give different pictures, and researchers often use ratio scores to compare people with different baseline speeds. This matters when the task is used clinically or developmentally. A child who reads slowly may show a large raw difference simply because their baseline is slower. A ratio or a model-based measure is fairer. The task also has many variants: emotional Stroop with emotional words, counting Stroop, spatial Stroop and colour-word tasks with manual responses. Each variant probes a different combination of attention and conflict.',
        },
        {
          heading: 'Worked example: interference and facilitation',
          body:
            'Suppose a participant names 20 colours in each condition. The neutral condition takes 15 seconds, the incongruent condition takes 19 seconds and the congruent condition takes 14.5 seconds. The interference score is 19 minus 15, which is 4 seconds. The facilitation score is 15 minus 14.5, which is 0.5 seconds. So the conflict cost is much larger than the benefit of agreement. In this illustration the pattern matches a common finding: interference is usually larger than facilitation.\n\nIf the same participant were faster overall, say neutral at 10 seconds, the raw 4 second difference would look large. A ratio score takes the interference difference and divides it by the neutral baseline, giving 4 divided by 15, or about 0.27. Another participant with neutral at 20 seconds and incongruent at 24 seconds would have the same raw 4 second cost but a lower ratio of 0.20. Both numbers describe the cost, but the ratio makes the comparison to baseline explicit. This is why reporting what was measured, and how it was scored, matters so much.',
        },
        {
          heading: 'What the brain is doing',
          body:
            'Brain imaging and electrophysiology suggest a network rather than a single centre. The [[anterior cingulate cortex]] is associated with monitoring [[cognitive conflict]] and signalling that more control is needed. The [[prefrontal cortex]], especially on the left, is associated with maintaining the task rule and selecting the right response. Other areas, including the posterior parietal cortex, support attention to colour. Damage to these regions can change the size of the effect, though the picture is complex.\n\nThe cognitive control account says that when conflict is detected, the system recruits control to strengthen the task-relevant pathway. This is an adaptive loop: conflict is a signal that the current setting is not working well enough. The conflict-monitoring model made specific predictions about how activity in the anterior cingulate cortex should track conflict on each trial. Later work with high-resolution methods has refined the picture, and the precise division of labour between monitoring and control is still studied. What is not in doubt is that the task recruits a control network, and that this network is engaged even by one simple word.',
        },
        {
          heading: 'Why it is used so widely',
          body:
            'The Stroop task is popular because it is short, repeatable and sensitive to many conditions. It has been used to study attention-deficit disorders, anxiety, addiction, aging and brain injury. Researchers have used emotional words to test whether anxiety speeds the processing of threat-related words. They have used the colour-word task after brain injury to test the integrity of control processes. It has also been used in studies of bilingualism, where naming the ink colour in one language while reading a word in another can produce a special kind of conflict.\n\nThe task is not a perfect mental test. Performance depends on age, reading ability, colour vision and language. A single Stroop score cannot diagnose a condition. It is strongest as a controlled measure of interference in a specific setting, compared against a suitable baseline. Read as a tool for measuring the cost of conflict, not as a magic window into the self, it remains remarkably useful. The next time you hesitantly read the word while trying to name the ink, the delay is the cost of a habit that cannot be turned off.\n\nA second example shows how the effect scales. Give someone a list of words where each word is printed in a matching colour for the first ten items and then switches to conflicting colours without warning. The first items run smoothly because the automatic reading and the task point the same way. At the switch, the old setting must be overridden, and both [[response time]] and errors rise. This is the [[stroop effect]] used as a probe of [[cognitive control]]: the conflict is created on purpose, and the size of the slowdown shows how quickly the system can adjust. In everyday life the same cost appears when a familiar label points to the wrong action, such as a red button labelled Go. A teacher can see the same pattern in a classroom when a child reads a colour word aloud instead of naming the ink. The mistake is not carelessness. It is the automatic habit winning the race, and it gives a simple way to show how practice shapes the mind.',
        },
      ],
      connections: [
        'Automaticity: habits such as reading can conflict with deliberate task rules.',
        'Cognitive control: conflict signals that the brain needs to recruit attention.',
        'Clinical assessment: the task is a simple, repeatable measure but not a diagnosis by itself.',
      ],
      uncertainty:
        'The exact mechanisms behind the effect are still debated, and scores depend on scoring method, baseline speed and task version.',
      career:
        'Cognitive psychologists, clinical neuropsychologists, neuroscientists and human-factors researchers.',
      sources: [
        { label: 'Stroop, Studies of interference in serial verbal reactions (1935)', url: 'https://doi.org/10.1037/h0054651' },
        { label: 'MacLeod, Half a century of research on the Stroop effect (1991)', url: 'https://doi.org/10.1037/0033-2909.109.2.163' },
        { label: 'Wikipedia, "Stroop effect"', url: 'https://en.wikipedia.org/wiki/Stroop_effect' },
      ],
    },
  ],
};
