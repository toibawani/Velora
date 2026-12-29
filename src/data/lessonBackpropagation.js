export const DEEP_ML_B = {
  id: 'extra-machine-learning-b',
  title: 'Machine Learning: Backpropagation',
  intro:
    'Backpropagation is the algorithm that tells a neural network how to change each of its weights. It is the chain rule of calculus applied to a graph of operations, and it makes deep learning possible.',
  topics: [
    {
      id: 'backpropagation',
      title: 'Backpropagation',
      kicker: 'Machine Learning',
      minutes: 28,
      reviewed: false,
      story:
        'A neural network is a chain of simple operations: multiply, add, apply a non-linear function, repeat. When the final answer is wrong, the error must travel backward through that chain to tell each weight how much it contributed. Backpropagation is that backward travel. It computes the gradient of the error with respect to every weight, one layer at a time, using the chain rule. Without it, training a network with more than a few layers would be impossible by hand.',
      sections: [
        {
          heading: 'A simple network in numbers',
          body:
            'Consider a tiny network with two inputs, one hidden neuron, and one output. The input is x1 = 1, x2 = 2. The hidden neuron computes h = relu(w1*x1 + w2*x2 + b1). The output computes y = w3*h + b2. Suppose the weights are all 0.1 and biases 0. The forward pass gives h = relu(0.1*1 + 0.1*2) = relu(0.3) = 0.3. The output is y = 0.1*0.3 = 0.03. If the target is 1, the error is (0.03-1)^2 = 0.9409.\n\nBackpropagation now computes the gradient of this error with respect to every weight. The derivative of the error with respect to y is 2*(0.03-1) = -1.94. The derivative with respect to w3 is that times h, so -0.582. The derivative with respect to h is that times w3, so -0.194. The derivative of h with respect to the pre-activation is 1 if the pre-activation is positive, which it is, so the gradient flows unchanged. The derivative with respect to w1 is -0.194 * x1 = -0.194, and with respect to w2 is -0.194 * x2 = -0.388.\n\nThese numbers tell the [[algorithm]] how to adjust each weight. With a learning rate of 0.1, w1 becomes 0.1 + 0.0194 = 0.1194. Each weight moves a little in the direction that reduces the error. This is one step. After thousands of steps on many examples, the network learns to produce the right output. The whole process is just [[derivative]] calculations, applied repeatedly.\n\nThis example is small enough to do by hand. Real networks have millions of weights, but the same rule applies to each one. The computation is organised so that each layer only needs the gradient from the layer above and its own inputs. This locality is what makes backpropagation efficient and is why it can be implemented as a simple loop over layers.',
        },
        {
          heading: 'The forward pass',
          body:
            'Information flows from input to output through a sequence of layers. Each layer multiplies its input by a weight matrix, adds a bias, and applies an activation function. The result is the output of that layer, which becomes the input to the next. The final layer produces the prediction.\\n\\nThe forward pass is just function evaluation. It is fast and easy to write. The difficulty is not computing the answer but learning which weights to change when the answer is wrong. That difficulty is solved by the backward pass.',
        },
        {
          heading: 'The backward pass',
          body:
            'The error is measured at the output. The gradient of the error with respect to the output is computed first. Then, using the chain rule, the gradient is propagated backward through each layer. For each weight, the gradient tells how much the error changes when that weight changes.\\n\\nThe chain rule says that if y depends on x through a series of functions, the derivative of y with respect to x is the product of the derivatives of each step. In a network, each layer is a step. The backward pass multiplies these derivatives together, layer by layer, from output to input. This is why it is called backpropagation: the error propagates backward.',
        },
        {
          heading: 'Worked example: one layer',
          body:
            'Consider a single neuron with input x, weight w, bias b, and output y = w*x + b. The error is (y - target)^2. The gradient of the error with respect to w is 2*(y-target)*x. The gradient with respect to b is 2*(y-target). These are computed directly from the forward values.\\n\\nFor a deeper network, the same idea applies but the gradients are chained. The gradient of the error with respect to a weight in an early layer depends on the gradients of all later layers. Backpropagation computes these efficiently by reusing intermediate results, so the cost is roughly the same as the forward pass.',
        },
        {
          heading: 'Why it matters',
          body:
            'Before backpropagation, training neural networks was done by trial and error or by genetic algorithms, which were slow and limited to small networks. Backpropagation made it possible to train networks with millions or billions of parameters. It is the reason deep learning became practical.\\n\\nThe algorithm is also conceptually elegant: it turns a complex global problem into a sequence of simple local calculations. Each layer only needs to know its own input, output, and the gradient coming from the next layer. This modularity is why frameworks like PyTorch and TensorFlow can build arbitrary networks and train them automatically.',
        },
        {
          heading: 'Limitations',
          body:
            'Backpropagation requires differentiable operations. If a layer uses a non-differentiable function, the gradient cannot flow through it. It also suffers from vanishing and exploding gradients in very deep networks, where the product of many small or large derivatives becomes tiny or huge. Techniques such as residual connections and normalisation help.\\n\\nAnother limitation is that backpropagation computes gradients for the whole network at once, which can be memory-intensive. Gradient checkpointing and mixed precision training reduce this cost.',
        },
        {
          heading: 'From laboratory to life',
          body:
            'Every modern AI system, from chatbots to image generators, is trained using backpropagation. The algorithm runs trillions of times during training, adjusting billions of weights. Understanding it gives insight into why training is expensive, why models behave the way they do, and why some architectures are easier to train than others.',
        },
      ],
      connections: [
        'Gradient descent: backpropagation provides the gradients.',
        'Chain rule: the mathematical foundation.',
        'Automatic differentiation: frameworks compute gradients automatically.',
      ,
        {
          heading: 'Key terms in one place',
          body:
            'The core ideas are [[algorithm]], [[derivative]], [[momentum]], and the chain rule. An [[algorithm]] is a step-by-step procedure. A [[derivative]] measures how fast something changes. [[momentum]] helps smooth the steps. Together they make [[algorithm]]s that learn possible.',
        }
      ],
      uncertainty:
        'The theoretical understanding of why deep networks train well with gradient descent is still incomplete, and researchers continue to study the loss landscape.',
      career:
        'Machine learning engineers, AI researchers, and anyone who builds or trains neural networks.',
      sources: [
        { label: 'Wikipedia, "Backpropagation"', url: 'https://en.wikipedia.org/wiki/Backpropagation' },
        { label: 'Goodfellow, Bengio and Courville, Deep Learning', url: 'https://www.deeplearningbook.org/' },
        { label: 'Rumelhart, Hinton and Williams, 1986', url: 'https://www.nature.com/articles/323533a0' },
      ],
    },
  ],
};