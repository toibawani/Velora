export const DEEP_ML_N = {
  id: 'extra-machine-learning-n',
  title: 'Machine Learning: AI Ethics',
  intro:
    'AI ethics is the study of moral principles and values that should guide the development and use of artificial intelligence. AI ethics addresses issues like bias, fairness, transparency, and accountability.',
  topics: [
    {
      id: 'ai-ethics',
      title: 'AI Ethics',
      kicker: 'Machine Learning',
      minutes: 20,
      reviewed: false,
      story:
        'As artificial intelligence becomes more powerful and pervasive, questions of right and wrong become more urgent. [[AI ethics]] is essential for responsible AI. AI systems can reflect and amplify biases in their training data. They can make decisions that affect people lives without transparency or accountability. AI ethics seeks to ensure that AI is developed and used in ways that benefit humanity and respect human rights.',
      sections: [
        {
          heading: 'Bias and fairness',
          body:
            'AI models can inherit biases from their training data. If the data reflects historical discrimination, the model may perpetuate it. Fairness in AI means ensuring that models do not discriminate against protected groups. Techniques include bias detection, fairness metrics, and re-sampling training data.',
        },
        {
          heading: 'Transparency and explainability',
          body:
            'Many AI models are black boxes, making it difficult to understand how they make decisions. Transparency means providing clear explanations of how a model works. Explainable AI (XAI) techniques aim to make model decisions interpretable. This is especially important in high-stakes domains like healthcare and criminal justice.',
        },
        {
          heading: 'Accountability and responsibility',
          body:
            'When an AI system causes harm, who is responsible? Developers, deployers, and users all have roles. Clear accountability frameworks are needed to assign responsibility and ensure that AI systems are used safely and ethically. This includes legal frameworks, industry standards, and organizational policies.',
        },
      ],
      connections: [
        'AI ethics is essential for responsible AI development.',
        'It addresses issues like bias, fairness, and transparency.',
      ],
      uncertainty:
        'The optimal balance between innovation and ethical constraints is still being debated.',
      career:
        'AI ethicists, policy researchers, and anyone working on responsible AI.',
      sources: [
        { label: 'Wikipedia, "Ethics of artificial intelligence"', url: 'https://en.wikipedia.org/wiki/Ethics_of_artificial_intelligence' },
        { label: 'IEEE, "Ethically Aligned Design"', url: 'https://ethicsinaction.ieee.org/' },
      ],
    },
  ],
};