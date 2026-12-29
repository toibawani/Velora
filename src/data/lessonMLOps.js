export const DEEP_ML_M = {
  id: 'extra-machine-learning-m',
  title: 'Machine Learning: MLOps',
  intro:
    'MLOps is the practice of deploying, monitoring, and maintaining machine learning models in production. MLOps bridges the gap between data science and software engineering.',
  topics: [
    {
      id: 'mlops',
      title: 'MLOps',
      kicker: 'Machine Learning',
      minutes: 22,
      reviewed: false,
      story:
        'Building a machine learning model in a notebook is only the beginning. To deliver value, the model must be deployed, monitored, and maintained in production. MLOps applies software engineering practices to machine learning systems. [[MLOps]] is a growing field. It covers the entire lifecycle from data collection to model deployment and monitoring. The goal is to make ML systems reliable, scalable, and reproducible.',
      sections: [
        {
          heading: 'Deployment',
          body:
            'Deployment is the process of making a model available for use. This can be done via an API, a batch processing pipeline, or embedded in an application. Containerization with Docker and orchestration with Kubernetes are common practices. The deployment should be automated and reproducible.',
        },
        {
          heading: 'Monitoring',
          body:
            'Monitoring involves tracking the performance of a model in production. This includes tracking prediction accuracy, latency, and throughput. Data drift and concept drift can degrade model performance over time. Monitoring systems should alert when performance drops below a threshold.',
        },
        {
          heading: 'Versioning',
          body:
            'Versioning tracks changes to data, code, and models. This ensures reproducibility and allows rollback to previous versions. Tools like DVC (Data Version Control) and MLflow help manage versions. Versioning is essential for debugging and auditing.',
        },
      ],
      connections: [
        'MLOps bridges the gap between data science and software engineering.',
        'It ensures ML models deliver value in production.',
      ],
      uncertainty:
        'The optimal MLOps practices depend on the organization and use case.',
      career:
        'MLOps engineers, machine learning engineers, and DevOps practitioners.',
      sources: [
        { label: 'Wikipedia, "MLOps"', url: 'https://en.wikipedia.org/wiki/MLOps' },
        { label: 'Google, "MLOps: Continuous delivery and automation pipelines in machine learning"', url: 'https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning' },
      ],
    },
  ],
};