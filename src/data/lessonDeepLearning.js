export const DEEP_ML_G = {
  id: 'extra-machine-learning-g',
  title: 'Machine Learning: Deep Learning',
  intro:
    'Deep learning is a type of machine learning that uses neural networks with many layers. It has driven breakthroughs in computer vision, natural language processing, and speech recognition.',
  topics: [
    {
      id: 'deep-learning',
      title: 'Deep Learning',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'Deep learning models are neural networks with many layers between the input and output. Each layer transforms its input into a more abstract representation. Early layers might detect edges or simple features, while later layers detect more complex patterns. This hierarchical structure allows [[deep learning]] models to achieve state-of-the-art results on many tasks. The key challenge is training such deep networks, which requires large amounts of data and compute. Techniques like ReLU activation, batch normalization, and residual connections have made it possible to train very deep networks.',
      sections: [
        {
          heading: 'Neural network basics',
          body:
            'A neural network consists of layers of interconnected neurons. Each neuron takes weighted inputs, adds a bias, and applies an activation function. Common activation functions include ReLU, sigmoid, and tanh. The weights are learned during training, typically using gradient descent and backpropagation.',
        },
        {
          heading: 'Training deep networks',
          body:
            'Training very deep networks was difficult for many years due to the vanishing gradient problem, where gradients become tiny as they are backpropagated through many layers. Innovations like ReLU activation, batch normalization, and residual (skip) connections have solved this problem, allowing networks with hundreds or thousands of layers to be trained effectively.',
        },
        {
          heading: 'Breakthrough applications',
          body:
            'Deep learning has achieved human-level performance on many tasks. In computer vision, convolutional neural networks (CNNs) can classify images and detect objects. In natural language processing, recurrent neural networks (RNNs) and transformers have enabled machine translation, text generation, and question answering. In speech recognition, deep learning has dramatically reduced word error rates.',
        },
      ],
      connections: [
        'Deep learning builds on neural network basics.',
        'It uses backpropagation and gradient descent for training.',
      ],
      uncertainty:
        'The optimal architecture and training procedures for very deep networks are still active research areas.',
      career:
        'Deep learning researchers, machine learning engineers, and anyone working on AI systems.',
      sources: [
        { label: 'Goodfellow, Bengio and Courville, Deep Learning', url: 'https://www.deeplearningbook.org/' },
        { label: 'Krizhevsky et al., ImageNet Classification with Deep CNNs', url: 'https://proceedings.neurips.cc/paper/2012/file/c399862d3b9d6b76c8436e924a6e845b-Paper.pdf' },
      ],
    },
  ],
};