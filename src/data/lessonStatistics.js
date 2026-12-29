export const DEEP_ML_Q = {
  id: 'extra-machine-learning-q',
  title: 'Machine Learning: Statistics',
  intro:
    'Statistics is the science of collecting, analyzing, interpreting, and presenting data. Statistics provides the tools for understanding uncertainty, testing hypotheses, and making inferences from samples to populations.',
  topics: [
    {
      id: 'statistics',
      title: 'Statistics for Machine Learning',
      kicker: 'Machine Learning',
      minutes: 22,
      reviewed: false,
      story:
        'Machine learning is built on [[statistics]]. Every model makes assumptions about data, every prediction carries uncertainty, and every evaluation uses statistical measures. Understanding statistics helps you build better models, choose the right metrics, and avoid common pitfalls. The key concepts include probability, distributions, hypothesis testing, and estimation.',
      sections: [
        {
          heading: 'Probability and distributions',
          body:
            'Probability measures how likely an event is. A distribution describes how probabilities are spread across possible outcomes. Common distributions include the normal (Gaussian) distribution, the binomial distribution, and the uniform distribution. The central limit theorem says that the sum of many independent random variables tends toward a normal distribution. This is why normal distributions appear so often in nature and in data.',
        },
        {
          heading: 'Hypothesis testing',
          body:
            'Hypothesis testing is a method for making decisions from data. You start with a null hypothesis (no effect) and an alternative hypothesis (an effect exists). You compute a p-value, which is the probability of observing the data if the null hypothesis were true. If the p-value is below a threshold (typically 0.05), you reject the null hypothesis. Hypothesis testing is used to determine if a model improvement is statistically significant.',
        },
        {
          heading: 'Estimation and confidence intervals',
          body:
            'Estimation is the process of guessing unknown parameters from data. A point estimate gives a single value, while an interval estimate gives a range. A confidence interval is a range that contains the true parameter with a specified probability (e.g., 95%). Confidence intervals are important in machine learning because they quantify the uncertainty of model performance metrics.',
        },
      ],
      connections: [
        'Statistics is the foundation of machine learning.',
        'It provides tools for uncertainty quantification.',
      ],
      uncertainty:
        'The optimal statistical methods depend on the data and the question being asked.',
      career:
        'Data scientists, statisticians, and machine learning engineers.',
      sources: [
        { label: 'Wikipedia, "Statistics"', url: 'https://en.wikipedia.org/wiki/Statistics' },
        { label: 'Casella and Berger, Statistical Inference', url: 'https://www.routledge.com/Statistical-Inference/Casella-Berger/p/book/9780534243128' },
      ],
    },
  ],
};