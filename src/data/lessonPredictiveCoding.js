export const DEEP_COGNITIVE_A = {
  id: 'extra-cognitive-science-a',
  title: 'Cognitive Science: Predictive Coding',
  intro:
    'The brain does not simply receive pictures from the eyes. It guesses what is there, sends the guess downward, and learns from the difference.',
  topics: [
    {
      id: 'predictive-coding-in-the-brain',
      title: 'Predictive Coding in the Brain',
      kicker: 'Cognitive Science',
      minutes: 22,
      reviewed: false,
      story:
        'Look at the room in front of you. You do not experience a flood of pixels, shadows and edges. You experience a room, with a door, a table and a window, already understood before you think about it. For a long time, scientists pictured vision as a one-way pipeline: light hits the [[retina]], signals travel to the [[visual cortex]], and the brain builds an image step by step. That picture is incomplete. The cortex sends far more signals back down the pipeline than it receives from below, and those downward signals carry expectations. Under a theory called [[predictive coding]], perception is a controlled hallucination that the senses correct. The brain predicts what the next input should be, compares the prediction with what arrived, and passes upward only the [[prediction error]], the part that did not match. What you see is the best current guess, not a passive copy of the world.',
      sections: [
        {
          heading: 'The idea in one sentence',
          body:
            'Predictive coding says that the brain is a prediction machine. Higher levels of the cortex hold a [[generative model]] of the causes of sensory input: a working model that can produce the input it expects. These levels send [[top-down processing]] signals downward, carrying predictions about what lower levels should be receiving. Lower levels compare those predictions with the actual input and send the mismatch back up as prediction error. The loop repeats until the error is small.\n\nThis is [[bottom-up processing]] with a job description, not a passive pipeline. Incoming signals are not the message. They are the correction to a message the brain already wrote. The neurologist Hermann von Helmholtz described perception in the nineteenth century as unconscious inference: the brain interprets ambiguous sensations by choosing the most likely cause. Predictive coding is a modern, mechanistic version of that idea, tied to the anatomy of the cortex. The theory was developed in its current form by researchers such as Rajesh Rao and Dana Ballard in the late 1990s, and later extended by Karl Friston and others into a wider framework called the [[free energy principle]].',
        },
        {
          heading: 'Why the cortex is built backwards',
          body:
            'Anatomically, the visual system has a clear feedforward path. Signals leave the retina, pass through the thalamus, and reach the primary visual cortex at the back of the brain. From there they move forward to areas that respond to edges, shapes, objects and faces. If vision were only a pipeline, the forward connections would carry the traffic.\n\nThey do not. In the cortex, feedback connections from higher areas back to lower areas greatly outnumber the forward connections, and many feedback axons end on the same cells that send forward signals. Predictive coding gives this architecture a purpose. Forward connections carry the error signal: this part of the prediction was wrong. Feedback connections carry the prediction itself, perhaps as a modulatory signal that adjusts how sensitive the lower area is to error. When a higher area expects a face, it can lower the threshold for face-like patterns and suppress responses to predicted details. The result is an efficient system. Most of what arrives is expected, so most of it is not sent. Only the surprise travels far.',
        },
        {
          heading: 'Worked example: guessing light from above',
          body:
            'The brain uses many [[prior]] beliefs to settle ambiguous input. One of the strongest is that light usually comes from above. This prior explains a set of visual illusions, including the hollow-face illusion, where a mask that is actually concave looks convex because the brain assumes the light is from above.\n\nWe can make the logic numeric with a simple case. Suppose the prior probability that light comes from above is 0.9. A particular pattern of shading appears with probability 0.8 if the light is from above, and with probability 0.2 if the light is from below. [[Bayesian inference]] combines the prior and the evidence. The probability of the data is 0.9 times 0.8 plus 0.1 times 0.2, which is 0.72 plus 0.02, or 0.74. The posterior probability that the light is from above is therefore 0.72 divided by 0.74, about 0.973. The visual system then perceives the shape under that assumption. The number is invented for the example, but the structure is the claim: perception combines what the senses report with what the brain already expects, weighted by how reliable each source seems.',
        },
        {
          heading: 'Prediction error is the teaching signal',
          body:
            'In the theory, the brain does not only use prediction to see. It uses error to learn. When the upward signal says that a prediction failed, the model that produced the prediction is updated so the next attempt is better. This is learning by correcting mistakes, and it links perception to [[neuron]] activity in a concrete way. One reading of the theory assigns prediction error to a population of cells that increase their firing when input is surprising, and assigns predictions to cells that signal what was expected. The details are still argued, but the core is that error is the quantity the system tries to reduce.\n\nThis has a useful consequence for understanding attention. If prediction error is what gets passed up, then attention can be viewed as a way of adjusting the gain on error signals. Paying attention to a noisy region may mean treating its errors as more reliable. Ignoring a familiar region may mean trusting the prediction more. The theory therefore connects perception, attention and learning in a single loop rather than treating them as separate modules. It also explains why the brain is so bad at noticing what it predicted well: the gorilla in the famous attention study is invisible partly because the brain is busy predicting the task.',
        },
        {
          heading: 'The free energy principle and its critics',
          body:
            'The [[free energy principle]] is a broader mathematical framework built around the same intuition. It says that living systems try to minimise a quantity that bounds surprise, either by changing their predictions or by acting on the world to make predictions come true. A thermostat, in a loose analogy, keeps a room near a set point. A brain, in this view, keeps sensory input near what its model expects, and moves the body to do so when it can.\n\nThe idea is ambitious, and it has critics. Some researchers say the framework is so general that it is hard to falsify: any behaviour can be described as minimising some quantity after the fact. Others argue that metaphors such as prediction and error are doing less work than they seem when applied to every brain system. Supporters reply that the framework makes specific predictions about connection patterns, oscillations and how learning should respond to uncertainty. The debate is live. For a reader, the safest position is to treat predictive coding as a strong, well-supported account of sensory cortex, and the free energy principle as a broader programme still being tested.',
        },
        {
          heading: 'What the experiments show',
          body:
            'Evidence for predictive coding comes from several directions. In the visual system, neurons in lower areas respond strongly to unexpected stimuli and less to expected ones, a pattern called repetition suppression. In studies of illusory contours, cells respond as if they see a boundary that is not physically there, consistent with a top-down prediction filling in the gap. In the auditory system, the brain produces a mismatch signal when an expected tone is replaced by an odd one, a response called mismatch negativity. In motor control, the cerebellum is thought to compare intended movement with sensory feedback, issuing an error signal when the hand misses the target.\n\nThe theory also explains several illusions in a single frame. In the [[ventriloquism effect]], vision captures the location of a voice because the brain weights the relatively precise visual estimate more heavily than the ambiguous sound location. In the rabbit illusion, a series of flashes along the arm can be perceived as a smooth motion toward the wrist, because the brain predicts a continuous path between the taps. In each case, the report is a compromise between the prediction and the data. The compromise is not a defect. It is how a system that must act quickly gets by with noisy sensors.',
        },
        {
          heading: 'Why this matters beyond the lab',
          body:
            'Predictive coding has become a bridge between neuroscience, artificial intelligence and psychiatry. In machine learning, prediction-error networks and autoencoders share the idea of learning by reconstructing input from a compressed model and measuring the difference. In psychiatry, some researchers propose that hallucinations arise when priors become too strong relative to sensory input, so the brain perceives what it expects rather than what is there. The same logic might help explain chronic pain, where the brain over-predicts threat, or anxiety, where a negative prediction changes what a person attends to.\n\nThese applications are promising, but they are not settled. A model that explains many findings can still be too flexible. The useful test is always the same: what would the theory predict that a simpler one would not? For predictive coding, the answer has to come from precise measurements of error signals, timing and circuitry. That work continues. Meanwhile, the theory has already changed the basic question. Instead of asking how the brain copies the world, it asks how the brain generates a world and corrects itself. That shift matters far beyond one illusion. It is a different picture of what a brain is for.',
        },
      ],
      connections: [
        'Perception and illusion: priors explain why ambiguous scenes resolve the same way for most people.',
        'Attention: gain on prediction error offers one way to model what it means to concentrate.',
        'Artificial intelligence: generative models and reconstruction error borrow the same structure.',
      ],
      uncertainty:
        'The basic cortical loop has wide support, but the exact algorithm, the role of oscillations and the scope of the free energy principle are still debated.',
      career:
        'Computational neuroscientists, cognitive psychologists, machine-learning researchers, neurologists and philosophers of mind.',
      sources: [
        { label: 'Rao and Ballard, Predictive coding in the visual cortex (1999)', url: 'https://doi.org/10.1038/4580' },
        { label: 'Clark, Whatever next? Predictive brains (2013)', url: 'https://doi.org/10.1017/S0140525X12000477' },
        { label: 'Wikipedia, "Predictive coding"', url: 'https://en.wikipedia.org/wiki/Predictive_coding' },
      ],
    },
  ],
};
