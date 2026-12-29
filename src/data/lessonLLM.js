export const DEEP_ML_E = {
  id: 'extra-machine-learning-e',
  title: 'Machine Learning: Large Language Models',
  intro:
    'Large language models are AI systems trained on vast amounts of text. They can generate text, answer questions, write code, and perform many other language tasks. They are typically based on the transformer architecture.',
  topics: [
    {
      id: 'large-language-model',
      title: 'Large Language Models',
      kicker: 'Machine Learning',
      minutes: 28,
      reviewed: false,
      story:
        'A large language model is a type of artificial intelligence trained on enormous amounts of text data. It learns patterns in language and can generate new text that sounds like a human wrote it. These models power chatbots, code assistants, and many other applications. The key insight is that by predicting the next word in a sentence, the model learns grammar, facts, and reasoning patterns. The larger the model and the more data it trains on, the better it performs. A [[large language model]] is trained on billions of words.',
      sections: [
        {
          heading: 'How they are trained',
          body:
            'Large language models are trained using a simple objective: predict the next word in a sequence. Given a sentence like "The cat sat on the", the model learns to predict "mat". This is done for billions of sentences from the internet. The model adjusts its parameters to make better predictions. Over time, it learns not just grammar but also facts, reasoning, and even coding patterns. The training process uses gradient descent and backpropagation, just like other neural networks.',
        },
        {
          heading: 'Scale matters',
          body:
            'The performance of a large language model depends heavily on its size. Larger models with more parameters can learn more complex patterns. They can also generalize better to new tasks. This is why companies train models with hundreds of billions of parameters. However, larger models also require more data and more computing power. The scaling laws show that performance improves predictably with more parameters, more data, and more compute.',
        },
        {
          heading: 'Capabilities and limitations',
          body:
            'Large language models can write essays, answer questions, summarize documents, translate languages, and generate code. They can also perform tasks they were not explicitly trained for, such as solving math problems or reasoning about novel situations. However, they have limitations. They can hallucinate, producing confident but incorrect answers. They can be biased, reflecting biases in their training data. And they lack true understanding, working by pattern matching rather than genuine comprehension.',
        },
      ],
      connections: [
        'Large language models are based on the transformer architecture.',
        'They use attention to process input sequences.',
      ],
      uncertainty:
        'The exact capabilities and limitations of large language models are still being studied, and researchers continue to explore their behavior.',
      career:
        'AI researchers, machine learning engineers, and anyone working with large language models.',
      sources: [
        { label: 'Wikipedia, "Large language model"', url: 'https://en.wikipedia.org/wiki/Large_language_model' },
        { label: 'OpenAI, "GPT-3 paper"', url: 'https://arxiv.org/abs/2005.14165' },
      ],
    },
  ],
};