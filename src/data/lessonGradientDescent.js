export const DEEP_ML_A = {
  id: 'extra-machine-learning-a',
  title: 'Machine Learning: Gradient Descent',
  intro:
    'Gradient descent is the basic algorithm that teaches a model by nudging its numbers in the direction that reduces error. It is simple, powerful, and the heart of almost every modern AI system.',
  topics: [
    {
      id: 'gradient-descent',
      title: 'Gradient Descent',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'Imagine you are blindfolded on a hill and want to reach the bottom. You cannot see the valley, but you can feel the slope under your feet. You take a small step downhill, then another, then another, until the ground feels flat. That is gradient descent. In machine learning, the hill is the error of the model, the blindfolded person is the [[algorithm]], and the steps are tiny changes to the numbers inside the model. Each step reduces the [[loss]] a little. After many steps, the model fits the data much better. The method is old, simple, and it still runs inside the largest neural networks today.',
      sections: [
        {
          heading: 'The problem: how to improve a model',
          body:
            'A machine learning model is a function with many numbers called [[parameter]]s. For example, a linear regression model y = w x + b has two parameters: a weight w and a bias b. The model makes a prediction for each input. The prediction is compared to the true answer, and the difference is the error. The goal is to find the parameters that make the error as small as possible.\\n\\nIf there are only two parameters, you can imagine a surface where the height is the total error and the two horizontal axes are w and b. The bottom of that surface is the best setting. The problem is that in real models there are millions or billions of parameters, so you cannot search the whole space by hand. You need a way to walk downhill without seeing the whole landscape.\\n\\nGradient descent provides that walk. It uses the slope of the error surface at the current point. The slope tells you which direction increases the error fastest. You move a small step in the opposite direction, which decreases the error. Then you measure the new slope and repeat. Each step is small, so you do not overshoot the bottom. After many steps, you arrive near the lowest point.',
        },
        {
          heading: 'The gradient',
          body:
            'The [[gradient]] is a vector of partial [[derivative]]s. For each parameter, the partial derivative measures how much the error changes when that parameter changes a tiny amount. If the derivative is positive, increasing the parameter increases the error, so you should decrease it. If the derivative is negative, increasing the parameter decreases the error, so you should increase it. The gradient collects all these derivatives into one vector.\\n\\nMathematically, the update rule is: new parameter = old parameter - learning_rate * gradient. The learning rate is a small number, often called alpha or eta, that controls the step size. If it is too large, the steps overshoot and the error can grow. If it is too small, the steps are tiny and training takes forever. Choosing the learning rate is one of the most important practical decisions in machine learning.\\n\\nIn practice, the gradient is computed using backpropagation, which applies the chain rule of calculus to pass the error backward through the model. For a linear model, the gradient is easy to write by hand. For a neural network, the chain rule is applied automatically by a library such as PyTorch or TensorFlow.',
        },
        {
          heading: 'Worked example: one weight',
          body:
            'Suppose you have one data point: x = 2, true y = 10. The model is y = w x. The error is (w*2 - 10)^2. The derivative of the error with respect to w is 4 * (2w - 10). Start with w = 0. The gradient is 4*(0-10) = -40. With learning rate 0.01, the update is w = 0 - 0.01*(-40) = 0.4. The new prediction is 0.8, much closer to 10.\\n\\nRepeat. At w = 0.4, the gradient is 4*(0.8-10) = -36.8. The update gives w = 0.4 + 0.368 = 0.768. Each step moves w closer to 5, the true value. After a hundred steps, w is very close to 5 and the error is tiny. This is the whole idea: measure the slope, step opposite to it, repeat.\\n\\nIf the learning rate were 0.5 instead of 0.01, the first step would jump to w = 20, overshooting badly. The next step would jump back to a negative value, and the error would bounce around and grow. This is why a large learning rate can make training fail. A good learning rate is usually found by trial and error or by a scheduler that lowers it over time.',
        },
        {
          heading: 'Stochastic and mini-batch gradient descent',
          body:
            'In the example above, the gradient was computed from one data point. In reality, a dataset has thousands or millions of examples. Computing the gradient over all of them is called batch gradient descent. It gives a stable estimate of the slope, but it is slow because every step needs a full pass over the data.\\n\\nStochastic gradient descent (SGD) uses one random example per step. The estimate is noisy, but it is fast, and the noise can help the model escape shallow valleys. Mini-batch gradient descent uses a small group of examples, say 32 or 64, per step. It balances speed and stability and is the standard in practice.\\n\\nThe noise in SGD is not always bad. A perfectly smooth descent can get stuck in a local minimum, a valley that is not the global lowest point. The random steps of SGD can jostle the parameters out of such a valley and find a better one. This is one reason SGD often finds better solutions than full batch descent for neural networks.',
        },
        {
          heading: 'Momentum and adaptive methods',
          body:
            'Plain gradient descent can be slow when the error surface is a long narrow valley. The gradient points mostly across the valley, so the steps zigzag and progress is slow. Momentum fixes this by remembering the previous step and adding a fraction of it to the current one. The steps smooth out and accelerate along the valley floor.\\n\\nAdaptive methods such as Adam adjust the learning rate separately for each parameter. Parameters that have large gradients get a smaller step, and parameters with small gradients get a larger step. This makes training more stable and often faster. Adam is the default optimizer in most deep learning code today.\\n\\nThese methods do not change the core idea. They still compute a gradient and step opposite to it. They only change how big the step is and how the steps are combined. Understanding the basic version is enough to understand the advanced versions.',
        },
        {
          heading: 'Limitations and pitfalls',
          body:
            'Gradient descent finds a local minimum, not necessarily the global one. For [[convex]] problems, such as linear regression, there is only one minimum, so this is fine. For neural networks, the surface is not convex and there are many minima. In practice, most minima are good enough, and the difference between them is small.\\n\\nOther pitfalls include vanishing and exploding gradients, where the slope becomes tiny or huge as it passes through many layers. Normalisation and careful initialisation help. Another pitfall is [[overfitting]], where the model fits the training data too well and fails on new data. Regularisation and early stopping address this.\\n\\nFinally, gradient descent needs the error to be differentiable. If the model uses operations that have no derivative, such as a hard threshold, standard gradient descent cannot be applied directly. Surrogate functions or straight-through estimators are used instead.',
        },
        {
          heading: 'From laboratory to life',
          body:
            'Gradient descent is the engine behind almost all modern AI. It trains image classifiers, language models, recommendation systems, and self-driving car perception. The same simple rule, repeated billions of times, produces systems that can write code, describe images, and play games at superhuman level.\\n\\nFor a general reader, the key insight is that learning is not magic. It is a hill-climbing process, or rather hill-descending, where a system measures its own error and nudges itself toward less error. The magic is in the scale: billions of parameters, billions of steps, and enormous datasets. The algorithm itself is a few lines of code. Understanding it removes the mystery and makes the capabilities and the risks of AI easier to reason about. [[momentum]] and [[learning rate]] are refinements of the basic step.',
        },
      ],
      connections: [
        'Backpropagation: the chain rule computes the gradient for neural networks.',
        'Optimizers: Adam and [[momentum]] and [[learning rate]] are refinements of the basic step.',
        'Loss functions: the hill that gradient descent descends.',
      ],
      uncertainty:
        'The exact behaviour of gradient descent on very large, non-convex models is not fully understood, and researchers still debate why over-parameterised networks generalise well.',
      career:
        'Machine learning engineers, AI researchers, data scientists, and anyone who trains models.',
      sources: [
        { label: 'Wikipedia, "Gradient descent"', url: 'https://en.wikipedia.org/wiki/Gradient_descent' },
        { label: 'Stanford CS229 notes', url: 'https://cs229.stanford.edu/' },
        { label: 'Goodfellow, Bengio and Courville, Deep Learning', url: 'https://www.deeplearningbook.org/' },
      ],
    },
  ],
};