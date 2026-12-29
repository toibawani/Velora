export const DEEP_ML_O = {
  id: 'extra-machine-learning-o',
  title: 'Machine Learning: Model Evaluation',
  intro:
    'Model evaluation is the process of assessing the performance of a machine learning model using metrics like accuracy, precision, recall, and F1 score. Model evaluation helps determine if a model is ready for deployment.',
  topics: [
    {
      id: 'model-evaluation',
      title: 'Model Evaluation',
      kicker: 'Machine Learning',
      minutes: 20,
      reviewed: false,
      story:
        'A machine learning model is only as good as its performance on real data. Model evaluation provides a systematic way to measure this performance. [[model evaluation]] is essential for deploying reliable systems. Without proper evaluation, you cannot know if a model will work in production. The key is to use appropriate metrics and validation strategies to get an honest assessment of model quality.',
      sections: [
        {
          heading: 'Common metrics',
          body:
            'Accuracy measures the proportion of correct predictions. Precision measures the proportion of positive predictions that are actually positive. Recall measures the proportion of actual positives that are correctly identified. F1 score is the harmonic mean of precision and recall. These metrics are used for classification tasks. For regression tasks, metrics like mean squared error and R-squared are used.',
        },
        {
          heading: 'Cross-validation',
          body:
            'Cross-validation is a technique for assessing how a model generalizes to an independent dataset. The data is split into k folds, and the model is trained on k-1 folds and tested on the remaining fold. This process is repeated k times, and the results are averaged. K-fold cross-validation provides a more robust estimate of model performance than a single train-test split.',
        },
        {
          heading: 'Overfitting and underfitting',
          body:
            'Overfitting occurs when a model learns the training data too well, including its noise, and fails to generalize to new data. Underfitting occurs when a model is too simple to capture the underlying patterns. The bias-variance tradeoff describes the balance between these two extremes. Techniques like regularization, dropout, and early stopping help prevent overfitting.',
        },
      ],
      connections: [
        'Model evaluation is essential for deploying reliable ML systems.',
        'It guides decisions about model selection and improvement.',
      ],
      uncertainty:
        'The optimal choice of metric depends on the specific problem and business requirements.',
      career:
        'Data scientists, machine learning engineers, and anyone building ML models.',
      sources: [
        { label: 'Wikipedia, "Model evaluation"', url: 'https://en.wikipedia.org/wiki/Model_evaluation' },
        { label: 'Scikit-learn documentation', url: 'https://scikit-learn.org/stable/modules/model_evaluation.html' },
      ],
    },
  ],
};