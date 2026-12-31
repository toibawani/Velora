export const DEEP_ML_Q = {
  id: 'extra-machine-learning-q',
  title: 'Machine Learning: Statistics',
  intro:
    '[[Statistics|statistics]] is the mathematics of uncertainty. Machine learning is, at its core, applied statistics at scale: every model is a statistical inference from finite data to an underlying pattern, and every evaluation is a statistical claim about how well that inference works.',
  topics: [
    {
      id: 'statistics',
      title: 'Statistics for Machine Learning',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'In 1936, Ronald Fisher published "The Design of Experiments", a book that transformed how scientists think about data. Fisher introduced the idea that experiments should be designed randomly, that hypotheses should be stated before data is collected, and that statistical significance should be used to decide between competing explanations. His framework became the foundation of modern [[statistics]].\n\nMachine learning inherited Fisher\'s framework but pushed it to extremes. Where Fisher worked with dozens of observations, modern ML systems train on billions. Where Fisher asked whether a drug works, ML asks whether a model generalises. The statistical principles are the same; the scale and the stakes are different.',
      sections: [
        {
          heading: 'The two kinds of statistics',
          body:
            'Statistics divides into two broad traditions that machine learning draws on differently. Descriptive statistics summarises data that you have: means, medians, standard deviations, distributions. It answers "what does this dataset look like?" Inferential statistics generalises from a sample to a population: given these observations, what can we conclude about the underlying process? It answers "what would happen on new data?"\n\nMachine learning is fundamentally inferential. The entire goal is to learn a pattern from training data that generalises to unseen test data. Every model is a bet that the patterns in the sample reflect the patterns in the population. When that bet fails — when a model performs well on training data but poorly on new data — it is an inferential failure, not a descriptive one.\n\nThis is why [[overfitting]] is the central statistical problem of machine learning. Overfitting occurs when a model captures not just the underlying pattern but also the noise specific to the training sample. The model has learned the data, not the process that generated it. The entire apparatus of regularisation, validation and cross-validation exists to detect and prevent this.',
        },
        {
          heading: 'Probability and uncertainty',
          body:
            'At its core, machine learning is about managing uncertainty. Every prediction is a bet, and the quality of the bet depends on how well the model has quantified its uncertainty. A model that says "I am 90% confident" and is right 90% of the time is well-calibrated; a model that says "I am 90% confident" and is right 60% of the time is miscalibrated and dangerous.\n\nThe statistical framework for this is Bayesian inference, which treats probabilities as degrees of belief updated by evidence. A Bayesian model starts with a prior distribution over possible parameters, updates it with data to get a posterior distribution, and makes predictions by averaging over that posterior. This naturally produces uncertainty estimates.\n\nFrequentist statistics, the other major tradition, treats probability as long-run frequency rather than degree of belief. It asks "if I repeated this experiment infinitely, how often would this result occur?" This is the framework behind p-values and confidence intervals, which dominate scientific publishing but are often misunderstood. A p-value of 0.05 means that if the null hypothesis were true, you would observe a result this extreme 5% of the time — not that there is a 95% chance the hypothesis is true.',
        },
        {
          heading: 'The mathematics that matters',
          body:
            'Several statistical concepts recur throughout machine learning. The [[central limit theorem]] states that the sum of many independent random variables tends toward a normal distribution, regardless of the original distribution. This is why normal distributions appear everywhere in ML: gradients, noise, measurement errors.\n\n[[correlation]] measures the linear association between two variables, but it does not imply causation. Two variables can be perfectly correlated without either causing the other, as when ice cream sales and drowning deaths both rise in summer. Machine learning models learn correlations; understanding causation requires additional assumptions and often experimental data.\n\n[[regression]] is the workhorse of statistical modelling: fitting a line or curve to data to predict one variable from others. Linear regression assumes a linear relationship; [[logistic regression]] models binary outcomes by passing a linear combination through a sigmoid function. Both are [[baselines|baseline]] that more complex models must beat to justify their complexity.\n\nHypothesis testing provides a framework for deciding whether observed patterns are real or due to chance. The t-test compares means; the chi-square test compares distributions; ANOVA compares multiple groups. These tests are conservative by design — they require strong evidence before rejecting the null — which is appropriate for science but can be misleading in ML where the goal is prediction rather than explanation.',
        },
        {
          heading: 'Statistical thinking in practice',
          body:
            'The most valuable statistical skill in ML is not any specific test but the mindset: always ask what could make this result wrong. Is the sample representative? Is there selection [[bias]]? Are there confounding variables? Is the effect size meaningful or just statistically significant?\n\nConsider A/B testing, the gold standard for evaluating product changes. Users are randomly assigned to control and treatment groups, and the difference in outcomes is measured. Randomisation ensures that the groups are comparable in expectation, so any difference can be attributed to the treatment. This is Fisher\'s experimental design applied to software.\n\nThe same logic applies to model evaluation. When you compare two models on a test set, you are making a statistical inference: is the observed difference in performance real, or could it be due to chance? The answer depends on the size of the test set, the [[variance]] of the metric, and whether the comparison is pre-registered or exploratory. Statistical rigor in evaluation is what separates trustworthy results from noise.',
        },
        {
          heading: 'Where statistics meets its limits',
          body:
            'Classical statistics assumes that the data-generating process is stable and that the model is correctly specified. Machine learning often violates both assumptions. The world changes (concept drift), the data is messy (missing values, outliers, adversarial examples), and the models are so complex that their assumptions are unclear.\n\nThis has led to the development of robust statistics, which aims to produce valid inferences even when assumptions are violated, and to the growing field of causal inference, which tries to extract causal relationships from observational data. Both are active research areas with direct relevance to ML.\n\nThe deeper point is that statistics is not a set of tools but a way of thinking about evidence. In an era of big data and powerful models, the temptation is to trust the numbers because they are precise. But precision is not accuracy, and statistical significance is not practical importance. The best ML practitioners are those who can hold both the mathematical rigour and the epistemic humility that good statistics requires.',
        },
        {
          heading: 'Why this matters',
          body:
            'Every machine learning system is a statistical inference, and every claim about its performance is a statistical claim. Understanding statistics is not optional for anyone who wants to build, evaluate or deploy ML systems responsibly. It is the difference between a model that works and a model that merely appears to work.\n\nThe concepts covered here — descriptive versus inferential statistics, probability and uncertainty, regression and hypothesis testing, experimental design — are the foundation. They are not sufficient for all of ML, but they are necessary for all of it. The practitioners who internalise statistical thinking are the ones who catch the subtle errors that others miss, and those errors are what determine whether a system succeeds or fails in production.',
        },
      ],
      connections: [
        'Statistics provides the mathematical foundation for all of [[machine learning]].',
        'Model evaluation is applied statistics: every metric is a statistical inference about generalisation.',
        'The [[bias|bias]] and [[variance|variance]] trade-off in ML is a statistical concept that determines model complexity.',
      ],
      uncertainty:
        'Whether classical statistical frameworks will remain sufficient as models grow more complex and data more abundant is an open question. Some argue for new frameworks; others argue the old ones still apply.',
      career:
        'Data scientist, ML engineer, research scientist, statistician. Statistical literacy is a prerequisite for all of them and a differentiator in all of them.',
      sources: [
        { label: 'OpenIntro Statistics (free online textbook)', url: 'https://www.openintro.org/statistics' },
        { label: 'Fisher, "The Design of Experiments" (1935) — the foundation of experimental statistics', url: 'https://en.wikipedia.org/wiki/The_Design_of_Experiments' },
        { label: 'Gelman & Hill, "Data Analysis Using Regression and Multilevel/Hierarchical Models" (free online)', url: 'https://sites.stat.columbia.edu/gelman/book/' },
      ],
    },
  ],
};
