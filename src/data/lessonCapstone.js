export const DEEP_ML_P = {
  id: 'extra-machine-learning-p',
  title: 'Machine Learning: Capstone Projects',
  intro:
    'A capstone project is where machine learning stops being a subject and becomes a craft. It is the difference between having taken courses and having built something that works on data you did not choose.',
  topics: [
    {
      id: 'capstone-project',
      title: 'Capstone Projects',
      kicker: 'Machine Learning',
      minutes: 22,
      reviewed: false,
      story:
        'In 2006, Netflix offered a million dollars to whoever could improve its recommendation system by ten percent. The contest ran for three years, attracted 40,000 teams from 186 countries, and produced techniques still used today — most famously the matrix factorisation approach that broke the early leaders\' lead. The winning team, BellKor\'s Pragmatic Chaos, did not win by having the cleverest single model. They won by combining hundreds of models in an ensemble and by grinding through engineering details that had nothing to do with elegance.\n\nThe Netflix Prize is the purest example of what a capstone project teaches. The problem was real, the data was messy, the metric was fixed, and the winner was decided by execution rather than by insight. That is what capstone projects are for: they simulate the conditions under which machine learning is actually done.',
      sections: [
        {
          heading: 'What a capstone is actually for',
          body:
            'A [[capstone project]] is not a bigger homework assignment. The distinction matters because the skills it develops are different. Homework teaches you to apply a technique correctly; a capstone teaches you to survive the process of applying it to a problem that does not come with instructions.\n\nThe real learning happens in the gaps. You will discover that the dataset is messier than the documentation claimed, that your first [[baseline|baseline]] is embarrassingly hard to beat, that your [[evaluation]] metric does not capture what you actually care about, and that the model that wins on the leaderboard is not necessarily the model you would deploy. None of these lessons fit in a lecture; all of them fit in a project.\n\nA good capstone also produces evidence. When someone asks "can you do machine learning?", a deployed model with documented results answers better than a transcript. This is why capstones are designed to be portfolio pieces, not just assessments.',
        },
        {
          heading: 'Choosing the problem',
          body:
            'The single most important decision in a capstone is the problem, and the most common mistake is choosing one that is too ambitious. A project that tries to "build a better ChatGPT" will fail; a project that predicts hospital readmission from patient records can succeed.\n\nThe criteria for a good capstone problem are concrete. First, the data must exist and be accessible — you cannot capstone on data you cannot get. Second, the task must be measurable: you need a metric you can compute and improve. Third, the scope must fit the time available: a ten-week project cannot do what a ten-person team did for three years. Fourth, the problem should have some real-world grounding, even if the application is modest.\n\nGood examples from real courses include: predicting house prices from features (classic but instructive), classifying medical images (high stakes, well-studied datasets), building a recommendation system (Netflix Prize style), detecting anomalies in server logs (industrially relevant), and analysing sentiment in product reviews (accessible but non-trivial). The specific domain matters less than whether the problem forces you to make real decisions.',
        },
        {
          heading: 'The anatomy of a real project',
          body:
            'Every serious machine learning project follows the same skeleton, and a capstone is where you learn to execute it.\n\nProblem definition: what exactly are you predicting, for whom, and why? This sounds trivial and is not. "Predict customer churn" is a different project from "predict which customers will churn in the next 30 days and what offer would retain them". The framing determines everything downstream.\n\nData: obtain it, explore it, clean it. Real data is dirty: missing values, duplicates, leakage (information that would not be available at prediction time sneaking into [[features|feature]]), and distribution shifts between train and test. The exploration phase is where you learn whether the problem is tractable.\n\nBaseline: before building anything fancy, establish what "good enough" looks like. A [[baseline|baseline]] could be predicting the majority class, a simple linear model, or a rule-based system. The baseline is your floor; everything after it must beat it to justify its complexity. Skipping this step is the most common way capstones fail.\n\nModel and evaluation: train candidate models, evaluate them properly on held-out data using metrics that match the problem, and compare them honestly. The [[test set]] is sacred; peeking at it during development invalidates it.\n\nDeployment and writeup: the final stage is making the model usable and explaining what you did. A [[deployed|deployment]] model behind an API is more impressive than a notebook; a clear writeup explaining your choices, failures and limitations is more valuable than a high score you cannot explain.',
        },
        {
          heading: 'The failure modes nobody warns about',
          body:
            'Capstone projects fail in predictable ways, and knowing them in advance saves months.\n\nScope creep is the most common: the project grows until it cannot be finished. The fix is ruthless prioritisation — a simple model that works beats an ambitious model that does not.\n\nLeaderboard chasing is subtler. On platforms like Kaggle, teams optimise the public leaderboard score, which is a proxy for the real metric. The winning solutions often turn out to be overfit to the public leaderboard; the private leaderboard, revealed only at the end, tells a different story. The lesson: optimise for the metric that matters, not the one you can see.\n\nData leakage is the silent killer. If your [[training data|training data]] contains information that would not be available at prediction time — like including the patient\'s diagnosis in the features used to predict the diagnosis — your model will achieve impossible accuracy that evaporates in production. Checking for leakage requires understanding the data generation process, which is why domain knowledge matters.\n\nThe final failure mode is the "demo trap": building something that works in a controlled setting but cannot survive contact with real data. This is exactly the problem [[MLOps|mlops]] was invented to solve, and a capstone that ignores deployment is only half a project.',
        },
        {
          heading: 'What makes a capstone impressive',
          body:
            'Employers and reviewers do not care about your model architecture; they care about evidence that you can do the whole job. The most impressive capstones share certain traits.\n\nThey have a clear problem statement that a non-expert can understand. They document the data: where it came from, what its limitations are, how it was cleaned. They include a baseline and show improvement over it with proper evaluation. They discuss failure cases honestly — every model has them, and acknowledging them demonstrates maturity. And they deploy or simulate deployment, because a model that cannot be served is a research artefact, not a product.\n\nThe Netflix Prize winners are instructive here. They did not win with a single brilliant idea; they won with systematic engineering: dozens of models, careful ensembling, and relentless attention to the metric. That is what capstone projects are meant to teach — that machine learning is a craft of iteration, not a moment of insight.',
        },
        {
          heading: 'From capstone to career',
          body:
            'The capstone is the bridge between learning and doing. The skills it develops — problem framing, data wrangling, evaluation discipline, deployment thinking — are exactly the skills that distinguish people who can talk about machine learning from people who can do it.\n\nFor career purposes, the capstone is your portfolio. A well-documented project on GitHub, with a clear README, reproducible code and honest evaluation, is worth more than a certificate. It demonstrates that you can take a problem from ambiguous to solved, which is what employers actually need.\n\nThe deeper lesson is that machine learning is not a spectator sport. The field rewards people who build things, break things, and fix them again. A capstone is the first time you do that on a problem you chose, at a scale that matters, with real consequences for whether it works. That is where learning ends and craft begins.',
        },
      ],
      connections: [
        'Capstone projects apply everything from [[machine learning|machine learning]] fundamentals to [[MLOps|mlops]] deployment.',
        'The evaluation discipline practiced in capstones is what separates real ML work from Kaggle leaderboard gaming.',
        'Data leakage and distribution shift — the classic capstone failure modes — are the same problems [[MLOps|mlops]] is designed to catch in production.',
      ],
      uncertainty:
        'The optimal scope and depth of a capstone depends heavily on the time available and the learner\'s background. A ten-week project and a semester-long project should not be judged by the same standard.',
      career:
        'Capstone projects are the primary portfolio piece for ML engineers, data scientists and research engineers. They demonstrate end-to-end capability better than any certificate.',
      sources: [
        { label: 'Bennett & Lanning, "The Netflix Prize", KDD Cup 2007 / Netflix Prize documentation', url: 'https://en.wikipedia.org/wiki/Netflix_Prize' },
        { label: 'Google Cloud, "MLOps: Continuous delivery and automation pipelines in machine learning"', url: 'https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning' },
        { label: 'Sculley et al., "Hidden Technical Debt in Machine Learning Systems", NeurIPS 2015', url: 'https://papers.nips.cc/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html' },
        { label: 'fast.ai, "Practical Deep Learning for Coders" — project-based ML curriculum', url: 'https://course.fast.ai/' },
      ],
    },
  ],
};
