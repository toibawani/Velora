export const DEEP_COGNITIVE_J = {
  id: 'extra-cognitive-science-j',
  title: 'Cognitive Science: The Cocktail Party Effect',
  intro:
    'A room full of talkers, and you follow one voice. Then someone says your name across the room, and you hear it. The mind selects speech, and it also keeps a watch on what it ignores.',
  topics: [
    {
      id: 'the-cocktail-party-effect',
      title: 'The Cocktail Party Effect',
      kicker: 'Cognitive Science',
      minutes: 20,
      reviewed: false,
      story:
        'You stand in a crowded room with music, laughter and a dozen conversations. You lock onto one voice and follow it, while the rest becomes a blur. Then, from behind you, someone says your name. Your head turns. You did not know you were listening to that conversation, yet your name got through. This is the [[cocktail party effect]], a term linked to the work of Colin Cherry in the 1950s. It names two linked abilities: [[selective attention]] can pick one speech stream out of many, and the ignored stream is not fully shut out. The effect sits at the centre of hearing science, because it asks how the brain builds a single message from a noisy mix.',
      sections: [
        {
          heading: 'The experiment behind the name',
          body:
            'Colin Cherry published a set of experiments in 1953. He played two different spoken messages at the same time and asked listeners to repeat one of them aloud. The task is called [[shadowing]], and it forces the listener to follow the target message closely. In one version, both messages came from one loudspeaker. In another, one message went to each ear, a setup called [[dichotic listening]]. Listeners could shadow the target message with fair accuracy, but they could report very little about the other message. They could often say whether it was a voice or a tone, and sometimes whether it was a man or a woman. They could not report its words or its language. Cherry concluded that the mind uses physical differences between voices, such as pitch, loudness and location, to separate one stream from another.',
        },
        {
          heading: 'What gets through the filter',
          body:
            'The ignored stream is not sealed off. In 1959 Neville Moray reported that some listeners noticed their own name when it was spoken in the [[unattended channel]]. The finding became the classic proof that meaning is processed without attention. Later work made the picture less simple. Diana Deutsch and colleagues showed that a listener can be biased by ignored material in some tasks, and other studies found that the own-name effect is not always large. A 2001 study by Conway, Cowan and Bunting found that about one third of participants noticed their name in the ignored ear, while a control group with a different name did not. The effect is real but not universal. It depends on how much attention the main task takes, how loud the ignored speech is, and how personally relevant the word is.',
        },
        {
          heading: 'Early and late selection',
          body:
            'Two broad families of models explain how selection works. Early selection models, such as Donald Broadbent’s filter theory from 1958, say the mind blocks most of the ignored input before meaning is analysed. The filter passes only the stream that matches a physical cue, such as the voice at a chosen location. Late selection models say all input is analysed for meaning, and attention decides what reaches awareness and memory. Anne Treisman proposed an attenuation model between the two: the ignored stream is not blocked but turned down, so highly important words can still pass a lower threshold. The own-name result fits the attenuation idea well. Modern accounts add [[top-down processing]]: the listener holds a goal, such as a friend’s voice or a topic, and that goal raises the gain on matching sounds.',
        },
        {
          heading: 'Worked example: adding up the noise',
          body:
            'Suppose three people talk at the same time, each at a level of 60 decibels. Sound power adds, so the total level is 10 times the log base 10 of 3, which is about 4.8 decibels above one talker. The mix is therefore about 65 decibels. The target voice has not become louder, but the background has risen by nearly 5 decibels. Now suppose the listener turns toward the target, and the head and ears give a spatial advantage of about 3 decibels for that direction. The target is now roughly 3 decibels above the background instead of below it. This small edge is why turning your head helps in a noisy room. It also shows why hearing aids struggle at parties: a microphone cannot easily turn its head, so it must use direction and voice cues to do the same job.',
        },
        {
          heading: 'How the brain separates voices',
          body:
            'The auditory system uses several cues to group sound into streams. Sounds that start and stop together tend to be heard as one source. Sounds with a shared pitch or a smooth change in pitch group together. Location matters too: the brain compares the time of arrival and the level of a sound at the two ears to estimate where it comes from. These cues are studied under the name [[auditory scene analysis]], a term linked to Albert Bregman. The cortex then combines the cues with knowledge of speech. Regions in the superior temporal lobe respond more strongly to a voice the listener is following, and the pattern of activity can track one talker in a mixture. The brain does not receive a clean channel. It builds one.',
        },
        {
          heading: 'Why it matters in daily life',
          body:
            'The effect is not a party trick. It is the reason a driver can talk with a passenger while traffic noise runs underneath, and the reason a nurse can hear a call button over a busy ward. It also sets a hard problem for hearing aids and cochlear implants. A listener with hearing loss may hear the mix but lose the cues that separate voices, so the party becomes exhausting. Engineers use microphone arrays and machine learning to steer toward a talker, and the best systems still fall short of normal hearing in a crowded room. The same problem appears in open offices, car cabins and cockpits. Designers who add sound masking or reduce reverberation are working directly on the conditions that make selective listening possible.',
        },
        {
          heading: 'The limits of the effect',
          body:
            'The cocktail party effect is often described as proof that the brain hears everything and chooses later. The evidence is more modest. People notice some ignored words, especially their own name, but they miss most of the ignored content. The effect also depends on load: when the main task is hard, less of the ignored stream is processed. A related finding is the [[inattentional blindness]] pattern, where a demanding task hides an unexpected object. In hearing, the same logic applies to unexpected sounds. The practical lesson is that attention is a limited resource. You can follow one voice well, and you can monitor a little of the rest, but you cannot fully hear two conversations at once. The next time your name cuts through a noisy room, you are seeing the edge of that limit.',
        },
        {
          heading: 'Worked example: the ignored message',
          body:
            'Suppose a listener is asked to shadow a message in one ear while a second message plays in the other ear. The target message has 120 words per minute. The listener repeats 110 of them correctly, a rate of about 92 percent. Now the ignored message contains the listener’s own name at minute two. In a study of this kind, perhaps 30 of 100 listeners report the name. The other 70 do not. The result is a rate, not a certainty. It shows that the ignored stream is attenuated rather than blocked. The listener is not aware of the ignored words, but a highly familiar pattern can still pass the lowered gate. The same arithmetic explains why a person hears a baby cry or a phone ring through a loud party: the pattern is important, so the gate is lower for it.',
        },
        {
          heading: 'Machines and the same problem',
          body:
            'Engineers face the cocktail party problem when they build hearing aids, phones and conference microphones. A single microphone records the mix, and the software must separate one voice from the rest. Modern systems use several microphones to estimate direction, and they use machine learning to recognise speech patterns. The best systems work well in a quiet room and less well in a hall with echoes and many talkers. The gap between machine and human hearing is a useful measure of how much the brain does. The brain uses [[selective attention]], memory of the topic and knowledge of grammar to follow a voice. A machine has to be given those abilities, and it still finds the task hard. The [[cocktail party effect]] is therefore both a human skill and a design target.',
        },
      ],
      connections: [
        'Selective attention: the effect shows how one stream is chosen and others are attenuated.',
        'Working memory: following a conversation holds words in a limited store while new speech arrives.',
        'Auditory scene analysis: grouping cues such as pitch, timing and location build separate voices.',
      ],
      uncertainty:
        'The size of the own-name effect varies across studies, and the debate between early and late selection is not fully settled.',
      career:
        'Auditory scientists, audiologists, hearing-aid engineers, cognitive psychologists and human-factors designers.',
      sources: [
        { label: 'Cherry, Some experiments on the recognition of speech, with one and with two ears (1953)', url: 'https://doi.org/10.1121/1.1907229' },
        { label: 'Moray, Attention in dichotic listening (1959)', url: 'https://doi.org/10.1080/17470215908416289' },
        { label: 'Wikipedia, "Cocktail party effect"', url: 'https://en.wikipedia.org/wiki/Cocktail_party_effect' },
      ],
    },
  ],
};
