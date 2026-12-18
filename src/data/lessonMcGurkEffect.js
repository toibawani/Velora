export const DEEP_COGNITIVE_E = {
  id: 'extra-cognitive-science-e',
  title: 'Cognitive Science: The McGurk Effect',
  intro:
    'A sound can change meaning when the eyes disagree with the ears. The McGurk effect shows that speech is perceived with more than one sense.',
  topics: [
    {
      id: 'the-mcgurk-effect',
      title: 'The McGurk Effect',
      kicker: 'Cognitive Science',
      minutes: 20,
      reviewed: false,
      story:
        'Listen to a recording of the syllable ba while watching a face that appears to say ga. What you hear may be da: a sound that matches neither the audio nor the lips. This is the [[mcgurk effect]], reported by Harry McGurk and John MacDonald in 1976. The eyes change what the ears report, and the change is not a guess. The new syllable is perceived clearly, and knowing the trick does not make it go away. Speech looks like a hearing task, but it depends on seeing a mouth move, and on a brain that fuses the two streams into one. The effect is one of the cleanest examples of [[multisensory integration]] in human perception.',
      sections: [
        {
          heading: 'The discovery',
          body:
            'McGurk and MacDonald were studying how infants perceive speech when they noticed that dubbing one sound onto another changed what adult listeners heard. In the original report, a video of a speaker saying ga was paired with audio of ba, and many listeners reported da or an intermediate sound. In another pairing, audio of ga with lips saying ba produced a different blend. The result was published in Nature under the title Hearing lips and seeing voices.\n\nThe finding was surprising because speech had long been treated as an auditory skill. The input is sound, the output is meaning, and the mouth is decoration. The McGurk effect showed that the visual signal of the lips is part of the input. It is not a bonus used only when the sound is unclear. It is integrated automatically, even when the audio is perfectly clear. That is what makes the illusion so useful. It tells us that the brain combines see and hear before it finishes the job of recognising the [[phoneme]], the basic sound unit of speech.',
        },
        {
          heading: 'How the effect works',
          body:
            'The visual cue in speech is called [[visual speech]]: the movement of the lips, teeth, tongue and jaw. Some sounds look distinct on the face. A ba closes the lips at the start, a ga opens them, and a da places the tongue behind the teeth. When the eyes see one place of articulation and the ears hear another, the brain has to decide what was said. In the McGurk situation, the conflict is resolved by combining the cues into a single percept.\n\nThe combination is not a simple average. Some pairings produce a category that is different from both inputs, and the perceived sound depends on the listener, the language and the exact timing. The brain seems to weight the cues by their reliability, and vision can be very reliable for place of articulation. [[Speech perception]] is also shaped by what the listener expects. A word in a sentence is easier to restore than an isolated syllable, and a mismatch that would be obvious in isolation can be smoothed over in context.',
        },
        {
          heading: 'Who shows it and when?',
          body:
            'The effect is robust but not universal. Most adults show some influence of vision on heard speech, but the size differs across people and across languages. Some listeners rely more on hearing, and some rely more on lip-reading. The effect is stronger when the audio is noisy and weaker when the audio is clear, which fits the reliability weighting idea. It also appears in infants and young children, which suggests that the mechanism is present early rather than learned after years of reading.\n\nIt is not limited to syllables. It appears with words, and it can influence which word a listener thinks they heard in a noisy sentence. Brain imaging shows responses in the [[superior temporal sulcus]] and related areas that depend on both what was heard and what was seen. These regions are classic multisensory areas, sitting between the auditory cortex and the visual cortex. The McGurk effect is therefore not a party trick that hijacks a weird corner of the mind. It is a window into the ordinary machinery of speech.',
        },
        {
          heading: 'Worked example: combining two unreliable cues',
          body:
            'Suppose a listener must decide between two syllables, and the audio is noisy. Let the audio favour da with probability 0.6, and favours ba with 0.4. Now add a clear video cue that shows the lips for ba. Imagine the video is correct 90 percent of the time when it shows ba. The brain combines the two sources, and the visual cue can pull the judgement toward ba even though the audio slightly favoured da. This kind of calculation is the logic of [[bayesian inference]] applied to perception. The values here are invented for the example, but the principle matches the data: when two cues disagree, the more reliable cue dominates, and the combination is often closer to that cue than a simple vote would be.\n\nThis also explains why the effect is weaker when the audio is clean. A clear audio cue has high reliability, so vision gets less weight. In a noisy car or a crowded room, the audio reliability drops and the eyes matter more. That is why people with hearing loss often report that they hear better when they can see the speaker. The eyes supply place of articulation, and the brain does the rest.',
        },
        {
          heading: 'Applications and implications',
          body:
            'The McGurk effect matters for anyone who designs video, online teaching or communication technology. If audio and video drift out of sync, the brain can produce wrong syllables or a sense of confusion. Video-call systems therefore need tight lip synchronisation. The effect also explains part of the benefit of seeing a speaker in noisy environments, which is relevant for hearing aids and public announcements. And it is a useful reminder in forensic settings: a recording is not always heard the same way with and without the video.\n\nFor philosophy and psychology, the effect raises a question about the senses. It is natural to think of vision and hearing as separate channels with a final decision stage. The McGurk effect suggests that the fusion happens early and automatically. The perceived syllable is a single object, not a sight plus a sound. That has consequences for theories of consciousness, because it shows that what reaches awareness is already a construction. The eyes do not just help the ears decide. The two together build the speech that the mind reports.\n\nClassroom acoustics show the effect in a practical form. A child with a mild hearing loss may hear a teacher much better when the teacher faces the class than when the teacher speaks while writing on the board. The sound level is the same, but [[visual speech]] supplies the place of articulation, and the brain can use that cue to settle an uncertain [[phoneme]]. A video call with a blurred face loses the same help. The [[mcgurk effect]] is the laboratory version of a problem that appears whenever people rely on both eyes and ears to understand speech. Good communication design gives the listener both signals in sync.',
        },
        {
          heading: 'Limits and open questions',
          body:
            'The McGurk illusion does not occur with every pairing, and some listeners show little or none of it. Researchers still argue about how much of the effect is a true perceptual fusion and how much is a decision bias under uncertainty. The two could be measured with different tasks: awareness reports, discrimination, and confidence. There is also debate about the role of motor knowledge. Does the brain use the listener’s own speech-production system to simulate the seen mouth movements? Some evidence supports this, but the size of the contribution is not settled.\n\nAnother open question is how the effect develops. Infants look longer at faces whose lip movements match the sound, and young children show the illusion, so the basic [[multisensory integration]] mechanism is present early. Whether the size of the effect changes with reading experience, language background or hearing loss is still being studied. What is not in doubt is that the brain treats a talking face as one event with two channels. The [[mcgurk effect]] makes that rule visible because it produces a syllable that exists in neither channel alone.\n\nWhat is clear is that speech is multimodal. The brain treats the sight of a face and the sound of a voice as two views of the same event. The McGurk effect is the most dramatic demonstration of that rule, but the everyday version is simple. In a loud room, you look at the person speaking, and the words become clearer. That everyday help and the laboratory illusion are made of the same machinery.',
        },
      ],
      connections: [
        'Predictive coding: the brain combines cues and weighs them by reliability.',
        'Language: phoneme recognition depends on both hearing and seeing the speaker.',
        'Accessibility: lip-reading and clear video play a real role in communication.',
      ],
      uncertainty:
        'The size of the effect varies widely across listeners, and researchers still debate whether it reflects perceptual fusion or a bias in decision making.',
      career:
        'Speech scientists, audiologists, cognitive psychologists, video engineers and accessibility researchers.',
      sources: [
        { label: 'McGurk and MacDonald, Hearing lips and seeing voices (1976)', url: 'https://doi.org/10.1038/264746a0' },
        { label: 'Wikipedia, "McGurk effect"', url: 'https://en.wikipedia.org/wiki/McGurk_effect' },
        { label: 'PubMed, McGurk effect review', url: 'https://pubmed.ncbi.nlm.nih.gov/29897331/' },
      ],
    },
  ],
};
