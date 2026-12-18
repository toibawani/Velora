export const DEEP_COGNITIVE_K = {
  id: 'extra-cognitive-science-k',
  title: 'Cognitive Science: The Phantom Vibration Phenomenon',
  intro:
    'Your phone buzzes in your pocket. You check it, and nothing is there. The feeling is common, and it shows how expectation can shape what the body reports.',
  topics: [
    {
      id: 'the-phantom-vibration-phenomenon',
      title: 'The Phantom Vibration Phenomenon',
      kicker: 'Cognitive Science',
      minutes: 19,
      reviewed: false,
      story:
        'You feel a short buzz against your leg. You take out the phone. The screen is dark, with no message and no call. The sensation was real enough to make you reach for it. This experience is called [[phantom vibration syndrome]], and surveys report it in a large share of phone users. It is not a sign of illness. It is a case of the brain making a quick decision from weak evidence. The skin reports a small sensation, and the mind, trained by hundreds of real alerts, labels it as a phone. The phenomenon is a useful window into [[signal detection theory]], [[interoception]] and the way expectation shapes perception.',
      sections: [
        {
          heading: 'What people report',
          body:
            'The reports are consistent. A person feels a brief vibration, a ring or a pulse from a phone that is not ringing. Some feel it when the phone is in a pocket, some when it is on a belt or in a bag. A 2010 survey of medical staff found that 68 percent reported phantom vibrations. A 2013 study of medical interns found that 78 percent reported them before a stressful training year. The experience is more common among people who carry a phone close to the body and who check it often. It is usually harmless. In rare cases the checking becomes frequent enough to disturb sleep or work, and then it is treated as a habit problem rather than a sensory disorder. The name is a description, not a diagnosis.',
        },
        {
          heading: 'The body as a noisy channel',
          body:
            'The skin is full of sensors. [[Mechanoreceptors|mechanoreceptor]] respond to pressure, stretch and vibration. Muscles twitch, clothing rubs, and blood pulses. The brain receives a constant stream of small signals, and most of them are ignored. This background activity is the noise in the system. A real phone vibration is a signal added to that noise. The brain must decide whether a given sensation came from the phone or from the body and the environment. That decision is the core of [[signal detection theory]]. The theory separates two things: sensitivity, which is how well the system can tell signal from noise, and the criterion, which is how willing the person is to say yes.',
        },
        {
          heading: 'Expectation lowers the bar',
          body:
            'A person who expects a message has a lower criterion. They are more likely to report a buzz from the same weak sensation. This is a form of [[top-down processing]]: the brain’s expectation changes how a sensory event is interpreted. The effect is stronger when the phone is out of sight, because the person cannot check the screen and must rely on the body alone. It is also stronger when the person is waiting for an important reply. In that state, a small twitch in the leg is enough to trigger the label phone. The same logic explains why a person who is listening for a baby’s cry wakes at a small sound, while others sleep through it.',
        },
        {
          heading: 'Worked example: hits, misses and false alarms',
          body:
            'Suppose a person feels 100 small sensations in a day. Ten are real phone alerts. The other 90 are noise from clothing, muscles and movement. If the person reports a buzz for every sensation, they catch all 10 real alerts, but they also report 90 false alarms. If they use a strict rule and report only the strongest sensations, they may catch 6 real alerts and report 4 false alarms. The first rule has high sensitivity to real alerts but a low criterion. The second has a higher criterion and fewer false alarms. The phantom buzz is a false alarm. Changing the criterion shifts both errors together. This is why a person who is anxious about missing a call has more phantom buzzes, not because their skin has changed.',
        },
        {
          heading: 'Attention and checking habits',
          body:
            'Checking the phone is a habit that is rewarded at random. Sometimes a check finds a message, and the reward keeps the habit going. This pattern is studied in learning research as partial reinforcement. It makes the checking hard to stop. Each check also teaches the brain that a buzz is likely, which lowers the criterion further. The loop is easy to see: more checking, more expectation, more phantom buzzes, more checking. Breaking the loop usually means changing the setup rather than the skin. Keeping the phone in a different pocket, turning off vibration for routine apps, or setting fixed times to check can reduce both the expectation and the false alarms.',
        },
        {
          heading: 'The role of the body’s own signals',
          body:
            '[[Interoception]] is the sense of the body’s internal state. It includes the feeling of the heartbeat, breathing and the state of the gut. Some researchers argue that people who are more tuned to these internal signals are also more likely to notice small skin events and to misread them as a phone. The evidence is mixed, but the idea fits the broader finding that perception is an active guess. The brain combines prior expectation with current sensory input and picks the most likely explanation. When the prior is strong, a weak input is enough. The phantom vibration is a clear, everyday example of that rule at work.',
        },
        {
          heading: 'Why it is worth studying',
          body:
            'The phenomenon matters for design and for safety. A false alert can make a driver reach for a phone, and a missed alert can make a person check more often. Engineers study vibration patterns that are easier to tell apart from the body’s own noise, and they study how to make alerts distinct without making them constant. Clinicians see the same logic in tinnitus and in chronic pain, where a weak signal is amplified by attention and expectation. The phantom vibration is a small event, but it shows a general principle: what you feel is not a direct copy of the world. It is a decision made from noisy evidence, shaped by what you expect to find.',
        },
        {
          heading: 'Worked example: the cost of false alarms',
          body:
            'Suppose a person checks the phone 80 times a day. Each check takes about 5 seconds, so the checks use 400 seconds, or about 7 minutes. That is not a large cost by itself. Now suppose the person also reacts to 10 phantom buzzes a day. Each one leads to a reach, a look and a small moment of [[selective attention]]. If each takes 8 seconds, the phantom buzzes add 80 seconds. The total is still small, but the pattern matters. The checks and the false alarms keep the expectation high, and the high expectation produces more false alarms. A person who wants to reduce the effect can start by cutting the number of routine checks, which lowers the criterion over time.',
        },
        {
          heading: 'Phantom ringing and the wider pattern',
          body:
            'Some people report phantom ringing as well as phantom vibration. The phone is silent, but the person hears a ring or a notification tone. The mechanism is similar. A faint sound in the environment, such as a distant bell or a vibration from a machine, is matched to the expected pattern. The brain uses [[predictive coding]]: it predicts the phone will sound, and a weak input that fits the prediction is accepted. The same logic appears in other senses. A person who expects a doorbell may hear it in a creak. The phantom phone is a modern example of an old rule. Expectation shapes perception, and the shape is strongest when the signal is weak and the stakes feel high.',
        },
      ],
      connections: [
        'Signal detection theory: a false alarm is a decision made under uncertainty, not a broken sensor.',
        'Predictive coding: the brain compares sensory input with expectation and acts on the best guess.',
        'Attention: checking habits keep the expectation high and lower the threshold for reporting a buzz.',
      ],
      uncertainty:
        'Survey rates vary widely with question wording and sample, and the link between interoception and phantom vibrations is not firmly established.',
      career:
        'Human-factors researchers, cognitive psychologists, product designers, audiologists and clinicians who study tinnitus and chronic symptoms.',
      sources: [
        { label: 'Wikipedia, "Phantom vibration syndrome"', url: 'https://en.wikipedia.org/wiki/Phantom_vibration_syndrome' },
        { label: 'Rothberg et al., Phantom vibration syndrome among medical staff: a cross sectional survey (BMJ, 2010)', url: 'https://doi.org/10.1136/bmj.c6914' },
        { label: 'Lin et al., Prevalent hallucinations during medical internships: phantom vibration and ringing syndromes (PLOS One, 2013)', url: 'https://doi.org/10.1371/journal.pone.0065152' },
      ],
    },
  ],
};
