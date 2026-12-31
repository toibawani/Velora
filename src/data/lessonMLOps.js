export const DEEP_ML_M = {
  id: 'extra-machine-learning-m',
  title: 'Machine Learning: MLOps',
  intro:
    'MLOps is the discipline that keeps a machine learning system accurate after it ships. It exists because a trained model is not a product; it is the beginning of a maintenance obligation that software alone never had.',
  topics: [
    {
      id: 'mlops',
      title: 'MLOps',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'In 2015, Google engineers D. Sculley, Gary Holt and a dozen colleagues published a paper that should be required reading for anyone who has ever said "the model works, we just need to deploy it". "Hidden Technical Debt in Machine Learning Systems" argued that the quick wins of machine learning come with massive ongoing costs that traditional software engineering never had to pay. Their key insight was simple and brutal: a model is not a piece of code, it is a bundle of code plus data, and the data keeps moving.\n\n[[MLOps]] is the name for the practices that manage that reality. It borrows its vocabulary from DevOps, the discipline that made software deployment routine, but it has to solve problems DevOps never faced: data that drifts, models that decay, and experiments that must be reproducible months after the researcher who ran them has moved on.',
      sections: [
        {
          heading: 'Why ML systems rot differently',
          body:
            'Ordinary software fails loudly. A bug either crashes the program or produces a wrong answer a test catches. A machine learning system fails quietly. The model keeps returning predictions at full speed while the world it was trained on quietly becomes the past.\n\nSculley\'s team catalogued the specific ways this happens. There is [[data drift]], when the inputs shift away from the training distribution. There is [[concept drift]], when the very meaning of the target changes, such as what counts as spam or how a disease presents. There are "boundary erosions", where a model trained for one purpose gets quietly reused for another. And there are "hidden feedback loops", where a model\'s own predictions change the data it will be trained on next, so yesterday\'s mistake becomes tomorrow\'s training example.\n\nThe paper\'s central metaphor is [[technical debt]], borrowed from software engineering but much more expensive here. In code, debt is a shortcut you can see and refactor. In an ML system, debt accumulates invisibly across data pipelines, feature definitions and model versions, and the interest is paid in accuracy nobody is measuring.',
        },
        {
          heading: 'The lifecycle, end to end',
          body:
            'MLOps treats the model as one stage in a continuous loop rather than a deliverable. The loop has five stations.\n\nData first: ingestion, validation and versioning. Every dataset that touches a model gets an identity, because "the training data" is never a stable thing. Then feature engineering: turning raw data into the inputs the model consumes, ideally as a reusable, tested [[pipeline]] rather than a notebook cell. Then training and [[evaluation]]: the experiment is tracked so that results can be reproduced and compared. Then [[deployment]]: packaging the model so it can serve predictions reliably at scale. Then [[monitoring]]: watching live performance for drift, latency and failure.\n\nThe loop closes when monitoring triggers retraining, which feeds new data back into the first station. A mature MLOps setup automates as much of this as possible, because a process that depends on someone remembering to retrain a model is a process that will eventually be forgotten. [[automation]] is what removes the remembering.',
        },
        {
          heading: 'Versioning everything, not just code',
          body:
            'Traditional version control tracks code. An ML system needs three things versioned together: the code, the data and the trained model itself. A model file without its exact training data and training code is a number you cannot explain or reproduce.\n\nTools like MLflow, DVC and Weights & Biases exist to make this practical. They log every experiment: which dataset version, which hyperparameters, which code commit, which metrics. The payoff is not bureaucracy; it is the ability to answer "why does the model behave this way?" months later, and to roll back to the last known-good version when a new one misbehaves.\n\nThis is also where [[reproducibility]] becomes an engineering property rather than a virtue. If you cannot recreate the model from recorded inputs, you cannot debug it, audit it, or safely retrain it. The discipline of recording everything is what turns machine learning from alchemy into engineering.',
        },
        {
          heading: 'Deployment is a different job',
          body:
            'A model that lives in a Jupyter notebook is a prototype. [[Deployment]] means making it a service: packaged in a [[containers|docker]] so it runs identically everywhere, served behind an [[API|api]] endpoint, scaled on infrastructure like [[Kubernetes|kubernetes]] so it can handle real traffic and [[scale|scalability]].\n\nThe engineering concerns are different from training. [[Inference]] must be fast enough and cheap enough to serve millions of requests; a model that takes ten seconds per prediction is a demo, not a product. The serving stack must handle versioning, so new model versions roll out gradually and can be rolled back. And the system needs [[monitoring]] wired in from day one, because the failure mode is silent decay rather than crashes.\n\nGoogle\'s MLOps whitepaper describes maturity levels, from "manual model deployment" through "CI/CD pipeline automation" to "full ML pipeline automation". Most organisations live somewhere in the middle for years. The point is not to reach the top level but to know which level you are at and what breaks next.',
        },
        {
          heading: 'Monitoring is the part nobody budgets for',
          body:
            'After deployment, the work shifts from building to watching. [[Monitoring]] in ML covers three different things that are easy to conflate. First, system health: latency, throughput, error rates — the same metrics any web service tracks. Second, data health: has the input distribution shifted, is the data pipeline still delivering, are there nulls where there should be values? Third, and hardest, model health: is accuracy still what it was?\n\nThe third is hard because ground truth arrives late or never. A spam filter learns whether it was right only when users report spam, weeks later. A churn model never learns at all. So teams build proxies: prediction confidence distributions, agreement between old and new model versions, delayed feedback loops. This is why [[MLOps|mlops]] roles exist — the job is mostly designing these feedback loops so the model\'s decay is measured rather than discovered.\n\nThe failure stories are instructive. A hiring model kept ranking candidates by a proxy that quietly stopped correlating with job performance. A recommendation system amplified its own biases because its predictions shaped the data it was retrained on. Both were technically "working" right up until someone checked.',
        },
        {
          heading: 'Why this is a career, not a chore',
          body:
            'The MLOps insight that changed the industry is that most machine learning value is destroyed between the notebook and production. Models that never ship, ship and decay, or ship and embarrass the company are the norm, not the exception. The engineers who close that gap — who can take a model from experiment to reliable service and keep it honest — are among the most sought-after people in the field.\n\nThe skill set is deliberately hybrid. You need enough software engineering to build pipelines and services, enough statistics to design evaluation and monitoring, and enough machine learning to know what the model is doing. That combination is rare, which is why "ML engineer" and "MLOps engineer" command premiums. If you enjoy the unglamorous parts — versioning, testing, dashboards, on-call — this is one of the best seats in the house.',
        },
        {
          heading: 'The honest summary',
          body:
            'MLOps is what machine learning looks like when it grows up. The research produces models; MLOps makes them into systems that survive contact with reality. Its core claims are unglamorous and true: data drifts, models decay, nothing is reproducible unless you made it so, and the only monitoring that matters is the kind wired into production before the first incident. The teams that internalise this ship models that keep working. The teams that do not ship notebooks.',
        },
      ],
      connections: [
        'Machine learning produces the models; [[MLOps|mlops]] is the discipline that keeps them accurate after deployment.',
        'The [[hidden technical debt|technical debt]] Sculley described is why monitoring and versioning are not optional.',
        'AI ethics depends on MLOps: you cannot audit or fix a system whose behaviour you are not measuring.',
      ],
      uncertainty:
        'How much of the MLOps stack will be automated away by better tooling is an open question. The principles — version everything, monitor drift, reproduce results — will remain; the specific tools will churn.',
      career:
        'MLOps engineer, ML platform engineer, data engineer. The role sits between data science and software engineering and is one of the fastest-growing specialisations in the industry.',
      sources: [
        { label: 'Sculley et al., "Hidden Technical Debt in Machine Learning Systems", NeurIPS 2015', url: 'https://papers.nips.cc/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html' },
        { label: 'Google Cloud, "MLOps: Continuous delivery and automation pipelines in machine learning"', url: 'https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning' },
        { label: 'Breck et al., "The ML Test Score: A Rubric for ML Production Readiness and Technical Debt Reduction", IEEE Big Data 2017', url: 'https://research.google/pubs/the-ml-test-score-a-rubric-for-ml-production-readiness-and-technical-debt-reduction/' },
      ],
    },
  ],
};
