export const DEEP_ML_K = {
  id: 'extra-machine-learning-k',
  title: 'Machine Learning: Neural Networks',
  intro:
    'A neural network is a function approximator built from simple units arranged in layers, loosely inspired by the brain but really just a very flexible way to fit data. Almost everything that has made headlines in AI in the last decade is a neural network doing gradient descent at scale.',
  topics: [
    {
      id: 'neural-network',
      title: 'Neural Networks',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'In 1958, Frank Rosenblatt at the Cornell Aeronautical Laboratory built a machine called the Perceptron: a single layer of adjustable weights that could learn to classify images. The New York Times reported that it was "the embryo of an electronic computer that will be able to walk, talk, see, write, reproduce itself and be conscious of its existence". The claim was wildly optimistic, but the machine was real, and its mathematics was correct.\n\nThe Perceptron had a fatal limitation that Marvin Minsky and Seymour Papert proved in 1969: a single layer cannot learn anything that is not linearly separable. You cannot draw a single straight line that separates XOR — the function where the output is 1 only when the two inputs differ — no matter how you tilt it. Neural networks entered a thirty-year winter.\n\nThe thaw came in 1986, when David Rumelhart, Geoffrey Hinton and Ronald Williams published "Learning representations by back-propagating errors" in Nature, showing that multi-layer networks could be trained by propagating error gradients backwards through the layers. The modern deep learning era arrived in 2012, when a [[convolutional neural network]] called AlexNet trained on two gaming GPUs cut the ImageNet error rate roughly in half. Everything since has been scaling that result. The pattern is unmistakable: each architectural advance — depth, convolution, recurrence, attention — has bought another order of magnitude of capability, and the mathematics underneath has stayed the same.',
      sections: [
        {
          heading: 'What a neuron actually is',
          body:
            'Strip away the neuroscience branding and a neural network unit is an arithmetic operation: take a weighted sum of its inputs, add a bias, pass the result through a nonlinear function, and output the result. That is the entire neuron.\n\nThe weights are the learnable parameters. Each input connection has a weight that determines how strongly it influences the output. The bias shifts the activation threshold. The activation function — historically a sigmoid, now almost always a [[ReLU|rectified linear unit]] or a close variant — introduces the nonlinearity that makes deep networks possible. Without it, stacking layers would just be one big linear function, and no amount of layers could learn anything a single layer could not.\n\nA layer is a vector of these units applied in parallel. A network is a composition of layers: input layer, one or more hidden layers, output layer. The "depth" of a network is the number of layers; the "width" is the number of units per layer. Deep learning is what happens when both get large.',
        },
        {
          heading: 'Why depth matters',
          body:
            'The universal approximation theorem says a single hidden layer of sufficient width can approximate any continuous function. In practice this is nearly useless: the required width can be astronomical, and the resulting network generalises terribly.\n\nDepth changes the game because each layer can build on the representations learned by the layer below it. Early layers in a vision network learn edges and textures; middle layers learn parts and shapes; late layers learn objects. This hierarchical feature learning is why deep networks generalise far better than wide shallow ones on complex data like images and language.\n\nThe cost of depth is optimisation difficulty. Training a deep network means finding a good set of weights in a landscape with billions of dimensions, full of plateaus, saddle points and [[overfitting|overfitting]] traps. [[backpropagation]] makes this tractable by computing the gradient of the error with respect to every parameter efficiently, but it does not make it easy. Techniques like [[gradient descent]] with momentum, [[batch normalization]], residual connections and careful initialisation exist largely to make deep networks trainable at all.',
        },
        {
          heading: 'The training loop, precisely',
          body:
            'Training a neural network is the same predict-error-adjust loop as any [[machine learning]] system, but the scale changes the character. You initialise the weights randomly, run inputs forward through the network to get predictions, compute the error with a [[loss function]], then use [[backpropagation]] to compute how much each weight contributed to that error. [[gradient descent]] adjusts every weight a small step in the direction that reduces error. Repeat for millions of iterations.\n\nOne [[epoch]] is one pass over the training data. Real training runs for hundreds of [[epochs|epoch]], each broken into [[batches|batch]] of examples processed in parallel — the batches are what make GPUs essential, because the same matrix operations that render graphics compute the forward pass and the gradient update simultaneously.\n\nThe learning rate, the step size of each adjustment, is the most important hyperparameter. Too small and training takes forever; too large and the optimiser overshoots and diverges. Learning rate schedules that decay over training, warmup periods, and adaptive optimisers like Adam are all refinements of this single knob.',
        },
        {
          heading: 'From perceptron to transformer',
          body:
            'The architecture of neural networks has evolved through several distinct eras. The perceptron was a single layer. Multi-layer [[feedforward networks|feedforward network]] with sigmoid activations dominated the 1990s. [[Convolutional networks|convolutional neural network]] brought weight sharing and locality, making image recognition tractable. [[Recurrent networks|recurrent neural network]] added memory for sequences but suffered from vanishing gradients on long inputs.\n\nThe [[transformer]] architecture, introduced in 2017, replaced recurrence with [[attention]], letting every position in a sequence directly access every other. This seemingly small change enabled the [[large language models|large language model]] that now dominate the field. The [[neural network]] has gone from a curiosity to the substrate of modern AI, but the core mathematics — weighted sums, nonlinearities, gradient descent — has not changed since Rosenblatt.',
        },
        {
          heading: 'What neural networks cannot do',
          body:
            'Neural networks are function approximators, not reasoners. They learn correlations in data, not causal relationships or world models. A network trained to recognise cows will confidently classify a cow in a field as a cow and a cow on a beach as a cow, but it has no idea what a cow is — only what cow-pictures look like. This is why adversarial examples exist: tiny perturbations invisible to humans can completely change a network\'s output, because the network is sensitive to patterns that have nothing to do with the object.\n\nThey are also data-hungry and compute-hungry in ways that classical [[machine learning]] is not. A decision tree can learn from hundreds of examples; a deep network may need millions. They are uninterpretable: you cannot ask a trained network why it made a decision, only probe its behaviour. And they inherit every bias in their [[training data]], amplified by their capacity to memorise. These limitations are not bugs to be fixed; they are properties of the approach that practitioners must design around.',
        },
        {
          heading: 'Why this matters now',
          body:
            'Neural networks are the engine under almost every modern AI system: the [[CNNs|convolutional neural network]] in your phone\'s camera, the [[Transformers|transformer]] in your chat assistant, the [[RNNs|recurrent neural network]] still used in some speech systems, the [[generative models|generative model]] producing images and code. Understanding them is not optional for anyone working in the field; it is the shared vocabulary.\n\nThe mathematics is accessible: weighted sums, matrix multiplication, calculus for gradients. The engineering is where the difficulty lives: choosing architectures, tuning hyperparameters, debugging training runs that fail silently. The field rewards people who can do both — who understand why a network works and can make it work on real data.',
        },
      ],
      connections: [
        'Deep learning is [[neural networks|neural network]] with enough layers to learn their own [[feature|features]].',
        'The [[transformer]] architecture that powers modern AI is a neural network with [[attention]] replacing recurrence.',
        'Model evaluation for neural networks requires the same discipline as any [[machine learning]] system, but the stakes are higher because failures are subtler.',
      ],
      uncertainty:
        'Whether neural networks will continue to scale to qualitatively new capabilities, or whether they will plateau at sophisticated pattern matching, is the central open question in AI research.',
      career:
        'ML engineer, deep learning researcher, AI infrastructure engineer. The demand for people who can train and deploy neural networks far exceeds the supply.',
      sources: [
        { label: 'Rumelhart, Hinton & Williams, "Learning representations by back-propagating errors", Nature 1986', url: 'https://www.nature.com/articles/323533a0' },
        { label: 'Krizhevsky, Sutskever & Hinton, "ImageNet Classification with Deep Convolutional Neural Networks", NeurIPS 2012', url: 'https://proceedings.neurips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html' },
        { label: 'Goodfellow, Bengio & Courville, "Deep Learning" (MIT Press, free online)', url: 'https://www.deeplearningbook.org/' },
      ],
    },
  ],
};
