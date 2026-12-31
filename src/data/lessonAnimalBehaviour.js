export const BIOLOGY_ANIMAL_BEHAVIOUR = {
  id: 'extra-animal-behaviour',
  title: 'Animal Behaviour',
  intro: 'Why animals do what they do: instinct, learning, and the mind of a bee.',
  topics: [
    {
      id: 'animal-behaviour',
      title: 'Animal Behaviour',
      kicker: 'The science of what animals do',
      minutes: 15,
      reviewed: false,
      story:
        'In 1935 Konrad Lorenz and Nikolaas Tinbergen founded ethology — the study of animal behaviour in the wild — and in doing so changed how we think about animals. Before ethology, behaviour was either dismissed as mechanical reflex or credited to human-like intelligence. Lorenz showed that much of what animals do is neither: it is instinct, built into the genome and released by the right stimulus, yet flexible enough to be modified by experience. Tinbergen\'s four questions — what causes the behaviour, how does it develop, what is its survival value, and how did it evolve — remain the framework of the field. Animal behaviour is where biology meets psychology: it asks how a [[nervous system|nervous system]] wired by genes and shaped by experience produces the dances of bees, the migrations of birds and the tool use of crows.',
      sections: [
        {
          heading: 'Instinct versus learning',
          body:
            'The first question in behaviour is where it comes from. Some behaviours are [[innate|instinct]] — they appear without experience and are essentially identical across individuals. A spider spins its web without being taught; a herring gull chick pecks at a red spot on its parent\'s beak from the first day of life; a cuckoo lays its eggs in other birds\' nests without ever seeing one. These behaviours are encoded in the genome and released by specific stimuli — the red spot, the moving object, the smell of the right host. Other behaviours are [[learned|learning]] — they change with experience. A rat learns a maze; a duckling [[imprints|imprinting]] on the first moving object it sees; a chimpanzee learns to use a stick to fish termites from a mound. Most real behaviour is a mix: the instinct provides the template, learning fills in the details for the local environment.',
        },
        {
          heading: 'Tinbergen\'s four questions',
          body:
            'Nikolaas Tinbergen organised the study of behaviour into four questions that are still used today. The first two are proximate — what causes the behaviour right now? The causal question asks about the immediate triggers: hormones, stimuli, neural circuits. The developmental question asks how the behaviour emerges during the animal\'s life: which experiences shape it, when does learning happen. The second two are ultimate — why does the behaviour exist? The functional question asks what survival or reproductive advantage it provides. The evolutionary question asks how it arose and changed over [[evolutionary time|evolution]]. A complete explanation of any behaviour needs all four. The bee\'s waggle dance, for instance, is caused by neural circuits and visual cues (proximate), shaped by early experience (developmental), functions to share food locations (functional), and evolved as a solution to foraging in a spatially dispersed world (evolutionary).',
        },
        {
          heading: 'Communication: signals and deception',
          body:
            'Animals communicate constantly, and the signals are shaped by [[evolution]] because they are costly to produce and interpret. Honest signals — like the deep croak of a male frog indicating size and fitness — persist because faking them is too expensive. Deceptive signals — like the anglerfish\'s lure or the brood-parasitic cuckoo\'s egg mimicry — persist because they exploit the receiver\'s trust. Signals can be visual (colouration, displays), auditory (songs, calls, alarms), chemical ([[pheromones|pheromone]]s that carry information through smell), or tactile (grooming, mating dances). Many signals are multimodal — a bird\'s display combines colour, song and movement — and [[camouflage]] is the counter-strategy, hiding the sender from receivers. [[natural selection|Natural selection]] polishes both sides of every signal: receivers that misread get eaten, senders that waste energy on ignored displays die young. The study of animal communication shows that signals evolve under the same pressures as other traits: receivers benefit from accurate information, senders benefit from influencing receivers, and the balance produces an endless variety of honest and deceptive signalling.',
        },
        {
          heading: 'Social behaviour: from insects to primates',
          body:
            'Some of the most complex animal behaviour is social. Eusocial insects — ants, bees, termites, some wasps — live in colonies where sterile workers serve a single queen, a system that makes sense because the workers are closely related and share most of their genes. But social behaviour is not limited to insects: wolves hunt in packs, elephants mourn their dead, dolphins form alliances, and chimpanzees form political factions. Social behaviour raises hard questions about the [[individual|organism]] versus the group: does selection act on individuals or groups? The answer, mostly, is individuals — but kin selection explains altruism toward relatives, and reciprocity explains cooperation among unrelated individuals when there is repeated interaction. The boundaries between instinct and culture are blurry in the most social animals, and the study of animal culture — behaviours transmitted within groups rather than inherited — is one of the field\'s newest frontiers.',
        },
        {
          heading: 'The mind of an animal',
          body:
            'For most of history, animals were thought to be automatons — stimulus-response machines without inner experience. Modern ethology has complicated that picture without fully resolving it. Crows and ravens use tools, plan for the future, and recognise themselves in mirrors. Octopuses solve puzzles and play. Elephants comfort distressed companions. Dogs read human pointing gestures better than chimpanzees do — a skill that probably evolved alongside humans. Whether any of this amounts to consciousness, emotions or culture in the human sense is genuinely uncertain. What matters for [[speciation|speciation]] is that behaviour can isolate populations — a [[individuals|individual]] group that learns a new foraging route or migrates on a different schedule may stop interbreeding with its neighbours, beginning the split that leads to new species. What is clear is that the gap between human and animal minds is a gradient, not a cliff: the same [[neurons|neuron]]s, the same learning mechanisms, the same neural architectures appear across the animal kingdom, scaled up or down.',
        },
        {
          heading: 'Behaviour in a changing world',
          body:
            'Animal behaviour is not just academic — it determines how species cope with human-driven change. [[Habitat|Habitat]] loss fragments populations and breaks the learned traditions that guide migration and foraging. Light pollution disrupts the nocturnal behaviours of insects, birds and turtles. Noise pollution masks alarm calls and mating songs. Climate change shifts the timing of breeding, migration and food availability out of sync — a mismatch between when animals do things and when resources are available. Behavioural flexibility — the ability to learn new routes, switch prey, adjust timing — is now recognised as a key factor in whether species survive the Anthropocene. Studying behaviour in the wild is therefore not just about understanding animals; it is about predicting which [[species]] will adapt and which will not. Behavioural ecologists now use GPS tracking, camera traps and bioacoustic monitors to watch animals respond to change in real time, turning field observation into data that can guide conservation decisions before populations crash. The field has moved from anecdote to experiment — playback studies, manipulated environments, long-term field sites — and the results keep surprising us about how flexible and how ancient animal minds really are.',
        },
      ],
      connections: [
        'Instinct provides the template; learning fills in the details.',
        'Tinbergen\'s four questions link proximate causes to ultimate functions.',
        'Signals evolve under honesty-versus-deception pressure.',
        'Behavioural flexibility may determine survival in a changing world.',
      ],
      uncertainty:
        'The degree to which animal behaviour involves conscious experience remains unresolved — the "hard problem" of animal consciousness is as open as it was for humans. Whether animal traditions constitute culture in the human sense is also debated, and the extent to which behaviour is genetically fixed versus environmentally plastic varies enormously between species and traits.',
      career:
        'Ethologists, animal behaviourists, wildlife biologists and conservation psychologists study animal behaviour in the field and laboratory — from tracking wolf packs to understanding how birds find their way to predicting how species will respond to climate change.',
      sources: [
        { label: 'Wikipedia, "Ethology"', url: 'https://en.wikipedia.org/wiki/Ethology' },
        { label: 'Wikipedia, "Tinbergen\'s four questions"', url: 'https://en.wikipedia.org/wiki/Tinbergen%27s_four_questions' },
        { label: 'Wikipedia, "Animal communication"', url: 'https://en.wikipedia.org/wiki/Animal_communication' },
        { label: 'Wikipedia, "Animal cognition"', url: 'https://en.wikipedia.org/wiki/Animal_cognition' },
      ],
    },
  ],
};
