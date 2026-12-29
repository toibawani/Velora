export const DEEP_ML_K = {
  id: 'extra-machine-learning-k',
  title: 'Machine Learning: Neural Networks',
  intro:
    'A neural network is a computational model inspired by the structure of the human brain. Neural networks consist of interconnected nodes (neurons) organized in layers. They are used to recognize patterns and make predictions from data.',
  topics: [
    {
      id: 'neural-network',
      title: 'Neural Networks',
      kicker: 'Machine Learning',
      minutes: 22,
      reviewed: false,
      story:
        'Neural networks are composed of layers of artificial neurons. [[neural network]] systems learn from data. Each neuron receives inputs, applies a weight, adds a bias, and passes the result through an activation function. The output is sent to the next layer. This hierarchical structure allows the network to learn increasingly complex patterns from data. The key to training is adjusting the weights and biases based on error, typically using gradient descent and backpropagation.',
      sections: [
        {
          heading: 'Architecture',
          body:
            'A neural network typically has an input layer, one or more hidden layers, and an output layer. The input layer receives raw data, and the output layer produces the final prediction. Hidden layers transform the data into more abstract representations. The depth of the network determines its capacity to learn complex patterns.',
        },
        {
          heading: 'Training a neural network',
          body:
            'Training involves adjusting the weights and biases to minimize the error between the network predictions and the true labels. This is done using gradient descent, which computes the gradient of the error with respect to each parameter, and backpropagation, which efficiently computes these gradients by applying the chain rule from the output layer back to the input layer.',
        },
        {
          heading: 'Activation functions',
          body:
            'Activation functions introduce non-linearity into the network, allowing it to learn complex patterns. Common activation functions include ReLU, sigmoid, and tanh. ReLU is the most popular because it is computationally efficient and helps mitigate the vanishing gradient problem.',
        },
      ],
      connections: [
        'Neural networks are the foundation of deep learning.',
        'They rely on gradient descent and backpropagation for training.',
      ],
      uncertainty:
        'The optimal architecture and hyperparameters depend on the specific problem.',
      career:
        'Deep learning researchers, machine learning engineers, and AI practitioners.',
      sources: [
        { label: 'Goodfellow, Bengio and Courville, Deep Learning', url: 'https://www.deeplearningbook.org/' },
        { label: 'Rumelhart, Hinton and Williams, 1986', url: 'https://www.nature.com/articles/323533a0' },
      ],
    },
  ],
};