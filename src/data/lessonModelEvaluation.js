export const DEEP_ML_O = {
  id: 'extra-machine-learning-o',
  title: 'Machine Learning: Model Evaluation',
  intro:
    '[[Model evaluation|model evaluation]] is the discipline of measuring whether a machine learning system actually works. It is the least glamorous part of the field and the most consequential: every deployment decision, every research claim and every production incident ultimately rests on how the model was evaluated.',
  topics: [
    {
      id: 'model-evaluation',
      title: 'Model Evaluation',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'In 2018, a team of researchers published a paper showing that a widely used dataset for medical image classification contained labels that were systematically wrong. Models trained on it achieved high accuracy because they had learned to exploit the errors, not because they could recognise disease. The paper did not reveal a new algorithm; it revealed that the field\'s evaluation practices had been measuring the wrong thing for years.\n\nThat is the central lesson of [[model evaluation]]: the metric you choose determines what the model learns to do, and choosing the wrong metric is worse than having no metric at all because it creates false confidence. Evaluation is not a final step; it is the framework that makes every other step meaningful.',
      sections: [
        {
          heading: 'The data split that makes everything honest',
          body:
            'The foundation of evaluation is separating the data into three parts: training, [[validation|validation]], and [[test set]]. The training data is what the model learns from. The validation data is used during development to tune hyperparameters and make design decisions. The test data is held out completely and used exactly once, at the end, to estimate real-world performance.\n\nThe reason for three splits rather than two is subtle but crucial. If you tune your model on the test set — even indirectly, by trying different configurations and keeping the one that scores best — the test set stops being a measure of generalisation and becomes another training set. The model has learned the test set\'s idiosyncrasies, and your estimate of performance is now optimistic. The validation set exists so that the test set can remain truly unseen.\n\nThis is why data leakage is the most dangerous error in machine learning evaluation. Leakage occurs when information from the test set or from the future contaminates the training process: a patient\'s diagnosis appearing in the features used to predict it, duplicate patients in both train and test, or features computed using statistics from the entire dataset rather than just the training portion. Leakage produces models that achieve impossible accuracy that evaporates in production.',
        },
        {
          heading: 'Metrics for classification',
          body:
            'For [[classification]] tasks, the simplest metric is accuracy: the fraction of predictions that are correct. Accuracy is intuitive but dangerously misleading when classes are imbalanced. A model that always predicts "not fraud" on a dataset where 99% of transactions are legitimate achieves 99% accuracy while catching zero fraud.\n\nThe confusion matrix disaggregates predictions into four categories: true positives, true negatives, false positives and false negatives. From it you can compute precision (of the cases called positive, how many were actually positive) and recall (of all actual positives, how many were found). The [[f1 score|F1 score]] combines them into a single number that punishes extreme imbalance.\n\nFor ranking tasks, the [[ROC curve|receiver operating characteristic]] plots the true positive rate against the false positive rate at different thresholds, and the area under it (AUC) summarises performance across all thresholds. AUC is useful because it does not require choosing a threshold in advance, but it can still be misleading if the cost of false positives and false negatives differs dramatically — which it usually does in high-stakes applications.',
        },
        {
          heading: 'Metrics for regression',
          body:
            'For [[regression]] tasks, the goal is to predict a continuous number, and the metrics measure the size of the error. Mean absolute error averages the absolute difference between prediction and truth; it is robust to outliers. Mean squared error squares the errors before averaging, which penalises large errors more heavily and is the default for many algorithms. Root mean squared error takes the square root of MSE, returning the metric to the original units.\n\nThe choice of metric encodes your priorities. If a weather model is off by 2 degrees on a normal day and 20 degrees during a hurricane, MSE will punish the hurricane error far more than MAE will. Whether that is desirable depends on whether large errors are proportionally worse or just proportionally larger. This is a value judgement disguised as a technical one.\n\nFor all regression tasks, the [[baseline|baseline]] matters enormously. A model that predicts the mean of the training data for every input is the simplest possible baseline. If your sophisticated model cannot beat that, you have learned nothing. The baseline is the floor; everything above it must justify its complexity.',
        },
        {
          heading: 'Cross-validation and its limits',
          body:
            'When data is scarce, holding out a test set wastes valuable training examples. [[cross-validation]] solves this by splitting the data into k folds, training on k-1 of them and validating on the remaining one, then rotating until every fold has been the validation set. The average performance across folds is a more stable estimate than a single split.\n\nCross-validation has limits. It assumes the data is [[independent and identically distributed]], meaning examples are independent of each other and drawn from the same distribution. This assumption fails for time series (where tomorrow depends on today), for grouped data (where patients from the same hospital are more similar than patients from different hospitals), and for any data with structure. Using standard cross-validation on such data produces optimistic estimates.\n\nThe more general lesson is that evaluation methodology must match the data\'s structure. Grouped cross-validation keeps all examples from the same group in the same fold. Time series cross-validation only validates on data after the training period. Choosing the right scheme is part of the evaluation, not an afterthought.',
        },
        {
          heading: 'The reproducibility problem',
          body:
            'A model\'s reported performance is only meaningful if it can be reproduced. Reproducibility requires that another researcher, given the same data, code and settings, obtains the same results. In practice this is harder than it sounds: random seeds, hardware differences, library versions and undocumented preprocessing steps can all change the outcome.\n\nThe machine learning community has a reproducibility problem that parallels the one in other sciences. Many published results cannot be replicated because the code is unavailable, the data is proprietary, or the evaluation methodology is underspecified. This is why venues like NeurIPS now require code and data availability statements, and why initiatives like Papers With Code have become standard references.\n\nFor practitioners, the practical implications are clear: document everything, version everything, and be sceptical of results you cannot verify. A model that performs well in your evaluation but cannot be reproduced is a model you cannot trust.',
        },
        {
          heading: 'Evaluation as a mindset',
          body:
            'The deepest lesson of model evaluation is that it is not a step but a discipline. It requires asking: what am I actually measuring? Is my metric aligned with what I care about? Is my test set truly held out? Are my results reproducible? Have I checked for leakage?\n\nThese questions have no final answers; they must be asked continuously as the model, the data and the world change. A model that was well-evaluated at deployment may be poorly evaluated six months later when the data has drifted. Evaluation is not a certificate you earn once; it is a practice you maintain.\n\nThe teams that do this well share a common trait: they treat evaluation as a first-class deliverable, not an afterthought. They publish their metrics, their baselines and their failure cases. They are honest about what their models cannot do. That honesty is what separates machine learning that works from machine learning that merely looks like it works.',
        },
      ],
      connections: [
        '[[Model evaluation|model evaluation]] is the discipline that makes [[machine learning]] claims verifiable.',
        'The [[overfitting|overfitting]] that evaluation detects is the central failure mode of all learning systems.',
        'MLOps depends on evaluation: you cannot monitor a model you cannot measure.',
      ],
      uncertainty:
        'Whether the field will develop universally accepted evaluation standards, or whether evaluation will remain domain-specific and contested, is an open question.',
      career:
        'ML engineer, research scientist, data scientist. Evaluation skills are among the most transferable in the field because they apply to every model and every domain.',
      sources: [
        { label: 'scikit-learn documentation, "Model evaluation"', url: 'https://scikit-learn.org/stable/modules/model_evaluation.html' },
        { label: 'Google, "Rules of Machine Learning"', url: 'https://developers.google.com/machine-learning/guides/rules-of-ml' },
        { label: 'Holland et al., "The Dataset Nutrition Label", arXiv 2018', url: 'https://arxiv.org/abs/1805.03677' },
      ],
    },
  ],
};
