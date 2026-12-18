export const DEEP_COGNITIVE_N = {
  id: 'extra-cognitive-science-n',
  title: 'Cognitive Science: The Haptic Perception Problem',
  intro:
    'Run your hand over a key in your pocket and you know its shape, weight and edge. Touch seems simple, but it asks the brain to combine skin signals, joint position and movement into one object.',
  topics: [
    {
      id: 'the-haptic-perception-problem',
      title: 'The Haptic Perception Problem',
      kicker: 'Cognitive Science',
      minutes: 21,
      reviewed: false,
      story:
        'Close your eyes and pick up a cup. You feel the smooth glaze, the weight, the curve of the handle and the cool rim. In a second or two you know what it is and how to hold it. This is [[haptic perception]], the sense that combines touch on the skin with information about the position and movement of the hand. The word haptic comes from a Greek root meaning touch. The problem is that no single sensor gives you the cup. Skin sensors report pressure and vibration, joints report angle, muscles report force, and the brain must join these streams into one object. How it does that is still an active research question.',
      sections: [
        {
          heading: 'The sensors in the skin',
          body:
            'The skin contains several kinds of [[mechanoreceptors|mechanoreceptor]]. Some respond to light touch and low-frequency flutter. Some respond to sustained pressure. Some respond to high-frequency vibration, and some respond to stretch of the skin. They are not spread evenly. The fingertips have a very high density, which is why they are so good at fine detail. The back has far fewer, which is why a finger can trace a letter on the back only with difficulty. Each sensor sends signals along nerve fibres to the spinal cord and then to the brain. The first stop is the [[somatosensory]] cortex, which holds a map of the body with the fingers and lips taking up a large share.',
        },
        {
          heading: 'Touch is not one sense',
          body:
            '[[Tactile]] sensing on the skin is only part of the story. The brain also receives signals from joints, muscles and tendons. This is [[proprioception]], the sense of where the body parts are and how they move. When you hold a cup, the skin tells you about the surface, and proprioception tells you the shape of your grip and the weight of the cup. The two are combined. A simple demonstration shows the split. Press a finger onto a table and move it. The skin feels the texture, and the joints feel the movement. If the finger is moved by a machine while you relax, the brain can still report the motion, but the feeling of active control is weaker. Active movement adds something that passive touch does not.',
        },
        {
          heading: 'Active touch and the exploratory hand',
          body:
            '[[Active touch]] means exploring an object with movement. Susan Lederman and Roberta Klatzky studied how people do this and found a set of hand movements, called exploratory procedures. To judge texture, people rub the surface. To judge shape, they trace the outline. To judge hardness, they press. To judge weight, they lift. Each movement is matched to the property being judged. This is not a passive readout. The hand is a tool that asks questions of the object. The brain plans the movement, receives the result and updates its guess. This is why active touch is often better than passive contact for recognising an object.',
        },
        {
          heading: 'Worked example: two points on the skin',
          body:
            'The [[two-point threshold]] is the smallest distance at which two touches are felt as two points. On the fingertip it is about 2 to 3 millimetres. On the back it can be 40 millimetres or more. The difference follows the density of receptors and the size of the areas that feed each neuron in the cortex. Suppose a fingertip has a threshold of 2 millimetres and a patch of back has a threshold of 40 millimetres. A pair of points 10 millimetres apart will feel like two points on the finger but one point on the back. The test is a classic way to map sensitivity. It is also a reminder that the skin does not send a picture. It sends a set of signals that the brain turns into a spatial pattern.',
        },
        {
          heading: 'Recognising objects by hand',
          body:
            'People can recognise common objects by touch alone in about one to two seconds. The process uses shape, size, texture and weight together. Some objects are easy, such as a spoon or a ball. Others are hard, such as a key seen only from the flat side. The brain appears to match the feel against stored representations of objects. This is why a familiar object is recognised faster than a new one. The process is not purely bottom-up. Expectation matters. If you are told to feel for a tool, you may identify a shape faster than if you are told to feel for a toy. The hand and the mind work together, and the result is a perception of an object, not a list of features.',
        },
        {
          heading: 'The binding problem in touch',
          body:
            'The [[rubber hand]] illusion shows that touch and vision can be combined in surprising ways. If a person sees a fake hand being stroked while their own hidden hand is stroked at the same time, they can feel the touch as coming from the fake hand. The brain binds the seen and felt events into one location. The same kind of binding happens within touch itself. Pressure, vibration and joint position arrive from different sensors and must be assigned to one object. The brain uses timing and location to decide which signals belong together. This is a version of the [[binding problem]]: separate streams must be joined into a single, coherent experience.',
        },
        {
          heading: 'Why the problem matters',
          body:
            'Haptic perception is important for robotics, prosthetics and surgery. A prosthetic hand that gives no touch feedback forces the user to rely on vision alone, which makes fine tasks hard. Engineers add sensors that turn pressure into vibration or electrical stimulation on the skin. The aim is to give the user a usable signal without overloading the senses. Surgeons use touch to find arteries and tumours that are hard to see. The same principles appear in product design, where a button, a dial or a phone should feel distinct by touch alone. The haptic perception problem is not just a lab puzzle. It is the question of how to give a person useful contact with the world.',
        },
        {
          heading: 'Worked example: texture and weight',
          body:
            'Suppose a person lifts two cups that look the same. One is empty and one is half full. The hand senses the weight through the muscles and joints, and the skin senses the surface through [[tactile]] sensors. If the person lifts the empty cup first, the brain expects a certain force. The full cup needs more force, and the mismatch is felt as weight. Now suppose the person rubs a smooth surface and a rough one. The [[mechanoreceptors|mechanoreceptor]] in the fingertip respond to the fine vibrations, and the brain reads the pattern as texture. The two judgements use different signals and different movements. Texture needs a rub, and weight needs a lift. This is why [[active touch]] is so effective: the hand chooses the movement that fits the question.',
        },
        {
          heading: 'The hand in the brain',
          body:
            'The [[somatosensory]] cortex holds a map of the body, and the hand takes up a large part of it. The map is not fixed. If a person uses a tool, such as a rake, the brain can extend the representation of the hand to include the tool. This is one reason a tool can feel like an extension of the arm. The map also changes with experience. Musicians and surgeons show differences in the hand areas after years of practice. The [[haptic perception]] system is therefore plastic. It learns from use and adjusts its model of the body. The next time you feel a key in your pocket without looking, you are using a map that was shaped by years of touch.',
        },
      ],
      connections: [
        'Somatosensory system: skin and joint signals travel to the cortex and are mapped across the body.',
        'Proprioception: the sense of position and movement joins skin signals to build a single object.',
        'Binding problem: touch, sight and movement must be assigned to the same object and location.',
      ],
      uncertainty:
        'How the brain combines skin and joint signals is still modelled in several ways, and the two-point threshold is only a rough index of sensitivity.',
      career:
        'Haptic engineers, prosthetics researchers, neuroscientists, product designers and roboticists.',
      sources: [
        { label: 'Lederman and Klatzky, Haptic perception: a tutorial (2009)', url: 'https://doi.org/10.3758/APP.71.7.1439' },
        { label: 'Wikipedia, "Haptic perception"', url: 'https://en.wikipedia.org/wiki/Haptic_perception' },
        { label: 'Wikipedia, "Somatosensory system"', url: 'https://en.wikipedia.org/wiki/Somatosensory_system' },
      ],
    },
  ],
};
