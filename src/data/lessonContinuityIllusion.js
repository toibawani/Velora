export const DEEP_COGNITIVE_L = {
  id: 'extra-cognitive-science-l',
  title: 'Cognitive Science: The Continuity Illusion',
  intro:
    'A cough covers part of a sentence, yet you still hear the sentence as unbroken. The brain fills the gap, and the fill can be hard to tell from the real sound.',
  topics: [
    {
      id: 'the-continuity-illusion',
      title: 'The Continuity Illusion',
      kicker: 'Cognitive Science',
      minutes: 20,
      reviewed: false,
      story:
        'Listen to a steady tone while a short burst of noise plays over it. If the noise is loud enough, the tone seems to continue through the noise without a break. In fact, the tone was switched off during the noise. This is the [[continuity illusion]]. The same effect happens with speech: a cough or a passing truck covers a syllable, and the listener hears the word as whole. The illusion is one of a family of auditory fills studied under [[auditory scene analysis]]. It shows that hearing is not a microphone. The brain builds a stable picture from partial evidence, and it prefers a continuous source to a broken one.',
      sections: [
        {
          heading: 'The basic demonstration',
          body:
            'The classic setup is simple. A tone plays for a few seconds. In the middle, a short noise burst is added, and the tone is turned off for the same period. Listeners report that the tone continues through the noise. If the tone is turned off without the noise, the gap is obvious. The noise acts as a cover that hides the break. The effect depends on the level and spectrum of the noise, the length of the gap and the frequency of the tone. A gap of a few tens of milliseconds is easy to hide. Longer gaps need louder or better matched noise. The illusion is strong enough that listeners often cannot tell whether the tone was really continuous.',
        },
        {
          heading: 'Speech and the missing sound',
          body:
            'The same principle applies to speech. In the 1970s Richard Warren showed that when a short speech sound is replaced by a cough or a burst of noise, listeners still hear the word as complete. This is called [[phonemic restoration]]. The listener does not notice that a sound is missing. The brain uses the surrounding speech to predict what should be there and fills the gap. The effect is stronger when the noise is plausible, such as a cough, and weaker when the gap is long or the context is unclear. It explains why a conversation in a noisy street can still feel whole. The missing parts are supplied by knowledge of the language and of the speaker.',
        },
        {
          heading: 'Why the brain prefers continuity',
          body:
            'A sound source in the world usually continues. A voice does not vanish for a tenth of a second and then return. A tone from a machine does not switch off and on in a fraction of a second. The brain uses this regularity as a prior. When a gap is covered by noise, the most likely explanation is that the source kept going and the noise hid it. This is a form of [[predictive coding]]: the brain predicts that the sound continues and treats the noise as a masking event. The alternative, that the sound stopped and started again, is less likely. The illusion is the result of a good guess, not a failure of the ear.',
        },
        {
          heading: 'Worked example: filling a gap',
          body:
            'Suppose a tone plays at 1,000 hertz for 2 seconds. A noise burst covers the middle 100 milliseconds, and the tone is off during that time. The gap is 5 percent of the total duration. If the noise is 10 decibels louder than the tone, most listeners report a continuous tone. If the gap grows to 300 milliseconds, the same noise is less likely to hide it, and listeners begin to hear a break. The rule of thumb is that the cover must be loud enough and long enough to hide the gap, but not so long that the listener notices the tone has stopped. In a speech example, a 50 millisecond gap in a word is easily restored, while a 250 millisecond gap is often heard as a pause.',
        },
        {
          heading: 'The link to vision and touch',
          body:
            'The continuity illusion is not limited to hearing. In vision, a moving object that passes behind a screen is seen as continuing on the other side, even if it is hidden for a moment. In touch, a vibration that is interrupted by a stronger vibration can feel continuous. The common factor is that the brain tracks objects and sources over time. When an object is briefly hidden, the brain keeps it in mind and expects it to reappear. This is sometimes called object permanence in perception. The continuity illusion is the auditory version of that skill. It helps the listener follow a voice or a melody through interruptions.',
        },
        {
          heading: 'Where it goes wrong',
          body:
            'The same fill can create errors. A listener may hear a word as complete when a sound was actually missing, and then remember the word as it was restored rather than as it was played. In noisy rooms, people can mishear a name or a number because the brain filled the gap with the wrong sound. The effect also matters for audio compression and for hearing aids. A system that drops short pieces of sound may be heard as continuous, which is useful. But a system that fills gaps badly can create sounds that were never there. Engineers test codecs with these illusions in mind, because a listener’s report is about the perceived sound, not the raw waveform.',
        },
        {
          heading: 'What it says about perception',
          body:
            'The continuity illusion is a clear case of perception as inference. The ear receives a broken signal, and the brain produces a continuous experience. The fill is not random. It follows the context, the timing and the likely source. This is why the illusion is studied alongside [[change blindness]] and [[inattentional blindness]]: all three show that the mind builds a useful model rather than copying the world. The model is usually right, which is why the illusions are rare in daily life. When the model is wrong, the error is informative. It shows the rules the brain uses to decide what is out there. The next time a cough covers a word and you still hear it, you are watching those rules at work.',
        },
        {
          heading: 'Worked example: speech in noise',
          body:
            'Suppose a sentence is played at a steady level, and a short burst of noise covers one syllable. The syllable lasts 150 milliseconds. If the noise is 8 decibels above the speech and the gap is 150 milliseconds, most listeners report the word as complete. If the noise is only 2 decibels above the speech, the gap is more likely to be heard. The cover must be strong enough to hide the break. The listener’s knowledge of the language does the rest. In a second example, a person listens to a friend in a busy cafe. The background noise covers about 20 percent of the speech sounds. The listener still follows the talk because [[phonemic restoration]] fills the missing pieces from context. The fill is so smooth that the listener is not aware of the gaps.',
        },
        {
          heading: 'The link to the cocktail party',
          body:
            'The continuity illusion works together with [[selective attention]]. In a noisy room, the listener follows one voice and treats the interruptions as noise. The brain uses [[auditory scene analysis]] to group the steady voice as one source and the bursts as another. When a burst covers part of the voice, the brain assumes the voice continued behind the burst. This is why a conversation can survive a passing truck. It also explains why a recording with dropouts can sound smoother than it is. The listener hears a continuous stream, and the gaps are filled by expectation. The illusion is a tool for following a source through a noisy world.',
        },
      ],
      connections: [
        'Auditory scene analysis: continuity helps group sounds into sources that persist over time.',
        'Predictive coding: the brain predicts a continuing source and treats the noise as a mask.',
        'Phonemic restoration: the speech version of the same fill, where missing sounds are heard as present.',
      ],
      uncertainty:
        'The exact conditions that produce the illusion vary with noise level, gap length and attention, and the boundary between a fill and a real sound is still studied.',
      career:
        'Auditory scientists, audio engineers, speech and hearing researchers, codec designers and perceptual psychologists.',
      sources: [
        { label: 'Wikipedia, "Illusory continuity of tones"', url: 'https://en.wikipedia.org/wiki/Illusory_continuity_of_tones' },
        { label: 'Miller and Licklider, The intelligibility of interrupted speech (1950)', url: 'https://doi.org/10.1121/1.1906584' },
        { label: 'Warren, Perceptual restoration of missing speech sounds (Science, 1970)', url: 'https://doi.org/10.1126/science.167.3917.392' },
      ],
    },
  ],
};
