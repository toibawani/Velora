export const DEEP_COGNITIVE_D = {
  id: 'extra-cognitive-science-d',
  title: 'Cognitive Science: The Rubber Hand Illusion',
  intro:
    'A fake hand on a table can become part of the body in minutes. The illusion shows how vision, touch and position combine to build the sense of owning a limb.',
  topics: [
    {
      id: 'the-rubber-hand-illusion',
      title: 'The Rubber Hand Illusion',
      kicker: 'Cognitive Science',
      minutes: 20,
      reviewed: false,
      story:
        'Sit at a table with your right hand hidden behind a screen and a rubber hand placed in front of you. The rubber hand looks like yours. A person brushes both hands at the same time with the same motion, one brush on the hidden real hand and one on the visible rubber hand. After a minute, something strange happens. The rubber hand starts to feel like your own. If someone threatens it with a pin, you flinch. If you point to your real hand with your eyes closed, you point closer to the fake one. This is the [[rubber hand illusion]], first reported by Matthew Botvinick and Jonathan Cohen in 1998. It is a small laboratory trick with a large lesson: [[body ownership]] is not a fixed fact. It is a construction that the brain can be persuaded to rebuild.',
      sections: [
        {
          heading: 'The experiment in detail',
          body:
            'The standard setup has three ingredients. The real hand is hidden. A rubber hand is visible in a plausible posture, aligned with the real arm. Then both hands receive matching touch: a brush moves along the same path on each. The strokes must be synchronous. If the brush strokes are delayed by a fraction of a second, the illusion weakens sharply.\n\nParticipants report several effects. First, they feel the touch on the rubber hand and report it as their own. Second, their estimate of where their hand is moves toward the rubber hand, an effect called [[proprioceptive drift|proprioception]]. Third, a threat to the rubber hand can produce a skin-conductance response, a sign of arousal. The drift is usually measured by asking the person to point, with eyes closed, to where their hand is before and after the brushing. A shift of a few centimetres is common, though the size varies widely with the setup. The illusion depends on the rubber hand being plausible. If it is rotated at an impossible angle or is a wooden block, the effect is much weaker.',
        },
        {
          heading: 'Why synchrony matters',
          body:
            'The brain has to decide whether the rubber hand belongs to the body. Two sources of evidence point to the real hand: the visual information that shows a hand, and the touch signals arriving on the skin. In this setup, the touch signals come from the hidden hand, but the visual touch is on the rubber hand. When the two touch events happen at the same time, the brain treats them as one event caused by one object. The visual location wins the binding, and the fake hand is accepted.\n\nWhen the strokes are out of sync, the two events do not match in time. The brain can tell that they are separate, and it rejects the rubber hand. This fits the general idea of [[multisensory integration]]: the brain combines cues from different senses, and it weights each cue by reliability. Vision is very precise about where a hand is in space. Touch on the arm is good at timing. The brain uses the timing of touch to decide whether the visual hand is the same object that is being touched.',
        },
        {
          heading: 'The boundaries of the self',
          body:
            'The rubber hand illusion is one of a family of body-ownership experiments. In the full-body illusion, a person wearing a head-mounted display sees a virtual body from a first-person view while their back is stroked. They report feeling that the virtual body is theirs. In the enfacement illusion, seeing a face being touched at the same time as one’s own face changes how much that face is seen as similar to one’s own. These studies suggest that self-representation is built from the same integration processes as any other perception.\n\nThe illusion also shows that ownership has boundaries. People do not accept just any object. The rubber hand needs to be at a position where a hand could be, with a plausible skin tone and shape. The brain holds a model of the body, and it uses that model to test new evidence. The body schema is not a fixed image. It is a set of expectations that can be updated, though only within limits. That is why the illusion is so useful: it lets researchers study those limits in a controlled way.\n\nThe [[ventriloquism effect]] offers a useful comparison. In that illusion, the brain pulls the perceived location of a sound toward a visible mouth or object because the visual location is more precise. The [[rubber hand illusion]] works in the opposite direction: a touch felt on the hidden hand is pulled toward the seen location of the rubber hand. Both cases point to the same rule of [[multisensory integration]]. The brain does not keep sight, touch and position in separate boxes. It asks which events belong together and builds a single estimate from them. In body ownership, that estimate includes a question that feels personal: is this object part of me?',
        },
        {
          heading: 'Worked example: how much does the hand drift?',
          body:
            'Imagine a participant whose true hand is at 0 centimetres. Before the brushing, they point to it with eyes closed and land at 0. After ten minutes of synchronous brushing, they point again and land at 4 centimetres toward the rubber hand. The proprioceptive drift is 4 centimetres. If a control group receives asynchronous brushing and drifts only 0.5 centimetres, the difference suggests that synchrony, not just seeing a hand, caused the change.\n\nA second measure can be modelled with a simple weighting. Suppose the brain combines the position signal from the arm, which is fairly reliable, with the visual position of the hand, which is more precise. The combined estimate moves toward whichever cue the brain trusts more in the task. When touch timing confirms the visual event, the visual cue gets more weight. This is not a literal equation for the illusion, but it gives the right intuition: the perceived position of the hand is a compromise, and the compromise can be shifted by adding evidence. The same logic applies to many body illusions, including the feeling that a tool has become an extension of the arm.',
        },
        {
          heading: 'Brain basis and clinical uses',
          body:
            'Brain imaging studies have linked the illusion to activity in the premotor cortex and the [[somatosensory cortex]], along with the [[parietal lobe]] areas that integrate vision and touch. In one well-known study by Henrik Ehrsson and colleagues, activity in the premotor cortex tracked the feeling of ownership. The results fit a model in which a network compares predicted sensory consequences of the body with actual input. When the prediction error is small, the object is accepted as part of the self.\n\nThe illusion has clinical possibilities. Researchers have used rubber-hand-like setups to study pain and the perception of the body after limb loss. In phantom limb pain, a person feels pain in a missing hand. Mirror boxes and virtual-reality treatments use visual feedback to change that feeling, and some designs borrow directly from the rubber hand illusion, for example by showing a virtual hand being touched or moved. The evidence is mixed, but the idea is powerful: if the brain can be given the right signals, it may revise a body map that has gone wrong. The same logic is being tested in stroke rehabilitation and in the study of body dysmorphic experiences.',
        },
        {
          heading: 'What the illusion does not say',
          body:
            'It is tempting to conclude that the self is easy to change. The illusion does show that body ownership is flexible, but within limits and only partly. Most participants do not believe the rubber hand is their real hand in a reflective sense. They report a feeling of ownership while still knowing the truth. The conflict between knowledge and feeling is itself informative. Perception can be shifted while belief stays fixed.\n\nThere is also debate over the size and reliability of the effect. Proprioceptive drift appears in many studies, but the reported size depends on the method, the timing and the arm posture. Some researchers argue that drift can occur without any reported ownership, which would mean the two measures are not the same thing. Good science treats this as a question, not a problem to hide. The rubber hand illusion remains one of the cleanest ways to study how the brain decides what counts as the self. It shows that the boundary between a person and a table is not a simple line. It is a judgement, made from evidence, and open to revision.\n\nOne practical consequence appears in prosthetic design. A person using a false hand can sometimes feel that it belongs to them when the device gives matching touch and visual feedback. The same finding explains why a mirror box can change phantom limb pain for some patients: seeing a hand move in the mirror supplies visual evidence that conflicts with the old body map. The evidence is not strong enough to make a new limb appear on demand, but it is strong enough to shift the sense of ownership in a measurable way. The [[rubber hand illusion]] showed that such shifts could be studied in a laboratory. The next step is to use them carefully in rehabilitation.',
        },
      ],
      connections: [
        'Predictive coding: the brain compares expected touch with what it sees and feels.',
        'Virtual reality: body-ownership tricks are used in therapy and rehabilitation research.',
        'Phantom limbs: the same body-map machinery can misfire after amputation.',
      ],
      uncertainty:
        'The link between reported ownership and proprioceptive drift is debated, and effect sizes depend strongly on the exact setup.',
      career:
        'Cognitive neuroscientists, rehabilitation researchers, clinical psychologists, virtual-reality designers and philosophers of self.',
      sources: [
        { label: 'Botvinick and Cohen, Rubber hands feel touch that eyes see (1998)', url: 'https://doi.org/10.1038/35784' },
        { label: 'Ehrsson, Spence and Passingham, That’s my hand! Activity in premotor cortex reflects feeling of ownership of a limb (2004)', url: 'https://doi.org/10.1126/science.1097011' },
        { label: 'Wikipedia, "Rubber hand illusion"', url: 'https://en.wikipedia.org/wiki/Rubber_hand_illusion' },
      ],
    },
  ],
};
