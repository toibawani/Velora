export const DEEP_ML_J = {
  id: 'extra-machine-learning-j',
  title: 'Machine Learning: Introduction',
  intro:
    'Machine learning is a type of artificial intelligence that enables computers to learn from data without being explicitly programmed. Machine learning algorithms find patterns in data and use them to make predictions or decisions.',
  topics: [
    {
      id: 'machine-learning',
      title: 'Machine Learning',
      kicker: 'Machine Learning',
      minutes: 20,
      reviewed: false,
      story:
        'Machine learning is about teaching computers to learn from data. [[machine learning]] is a powerful paradigm. Instead of writing explicit rules, you feed data to an algorithm and it finds patterns. These patterns can then be used to make predictions on new data. Machine learning is used in everything from email spam filters to self-driving cars. The key insight is that data contains information, and algorithms can extract that information to make decisions.',
      sections: [
        {
          heading: 'Types of machine learning',
          body:
            'There are three main types of machine learning. Supervised learning uses labeled data to train models. Unsupervised learning finds patterns in unlabeled data. Reinforcement learning trains agents to make decisions by receiving rewards. Each type has different algorithms and applications.',
        },
        {
          heading: 'Supervised learning',
          body:
            'In supervised learning, the model is trained on input-output pairs. The goal is to learn a function that maps inputs to outputs. Examples include classification and regression. Common algorithms include linear regression, logistic regression, decision trees, and neural networks.',
        },
        {
          heading: 'Unsupervised learning',
          body:
            'In unsupervised learning, the model finds patterns in data without labels. Examples include clustering, dimensionality reduction, and anomaly detection. Common algorithms include k-means clustering, principal component analysis, and autoencoders.',
        },
      ],
      connections: [
        'Machine learning is the foundation of artificial intelligence.',
        'It relies on data, algorithms, and compute.',
      ],
      uncertainty:
        'The optimal choice of algorithm depends on the specific problem and data.',
      career:
        'Machine learning engineers, data scientists, and AI researchers.',
      sources: [
        { label: 'Wikipedia, "Machine learning"', url: 'https://en.wikipedia.org/wiki/Machine_learning' },
        { label: 'Mitchell, Machine Learning', url: 'https://www.cs.cmu.edu/~tom/mlbook.html' },
      ],
    },
  ],
};