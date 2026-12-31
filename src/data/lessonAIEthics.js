export const DEEP_ML_N = {
  id: 'extra-machine-learning-n',
  title: 'Machine Learning: AI Ethics',
  intro:
    'AI ethics is the attempt to answer a deceptively simple question: when a machine learning system makes or informs a decision about a person, what obligations does the people who built it have? The field exists because the answer turned out to be much harder than "just don\'t be biased."',
  topics: [
    {
      id: 'ai-ethics',
      title: 'AI Ethics',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'In 2016, ProPublica published an analysis of COMPAS, a risk-assessment tool used in US courts to predict whether a defendant would reoffend. Their finding was stark: the tool flagged black defendants as high-risk at roughly twice the rate of white defendants, and it was wrong about them more often too. The case became the canonical example of [[algorithmic bias]] because it showed a system could be statistically "fair" by one measure and deeply unfair by another, and that nobody using it could easily tell.\n\nThree years later, Joy Buolamwini and Timnit Gebru published Gender Shades, showing that commercial facial analysis systems had error rates above 30 percent for darker-skinned women and under 1 percent for lighter-skinned men. The pattern was the same: the systems were accurate on average and badly wrong for the people least represented in their training data.\n\nThese two cases frame the whole subject. [[AI ethics|AI ethics]] is not a list of prohibitions; it is the study of how learned systems distribute benefits and harms, and who gets to decide.',
      sections: [
        {
          heading: 'What the guidelines actually say',
          body:
            'Between 2016 and 2019, hundreds of organisations — companies, universities, governments — published AI ethics guidelines. Anna Jobin, Marcello Ienca and Effy Vayena mapped them in a 2019 paper for Nature Machine Intelligence and found something both reassuring and troubling. On the surface there was convergence: nearly every document endorsed some version of the same five principles — [[transparency]], [[justice and fairness|fairness]], non-maleficence, [[responsibility|accountability]] and [[privacy]].\n\nBut beneath the agreement, the paper found deep divergence. Organisations disagreed about what each principle meant, which issues it covered, who it applied to, and how it should be implemented. "Fairness" for a healthcare company means something different from "fairness" for a military contractor. "Transparency" can mean publishing a model card or opening the training data, and the difference matters enormously to the people affected.\n\nThe lesson of the guidelines literature is that consensus on words is cheap. The hard work is operationalising principles into systems that can actually be audited.',
        },
        {
          heading: 'Where bias actually comes from',
          body:
            'Algorithmic bias is rarely a bug in the code; it is a property of the pipeline that produced the model. The sources are worth knowing because each has a different fix.\n\nThe first is biased training data. If a dataset under-represents a group, the model learns less about them and performs worse on them — exactly what Gender Shades measured. If the labels themselves encode past discrimination, such as historical hiring decisions that favoured one group, the model learns to reproduce it faithfully. The second is biased design choices: choosing an [[accuracy metric|accuracy]] that ignores minority groups, or defining "success" in a way that privileges the majority. The third is biased deployment: a model trained on one population applied to another, or a feedback loop where the model\'s own outputs shape the data it is retrained on.\n\nThis is why "debiasing" is not a single technique but a practice. You audit the data, the labels, the metrics and the deployment context separately, because fixing one does not fix the others.',
        },
        {
          heading: 'The measurement problem',
          body:
            'Fairness in machine learning is mathematically harder than it looks, and this is not a hand-wave — it is a proven result. Different fairness criteria can be provably incompatible. You cannot simultaneously guarantee that a classifier has equal error rates across groups, equal selection rates across groups, and equal predictive value across groups, except in trivial cases. The COMPAS debate turned on exactly this: Northpointe, the tool\'s maker, could defend it as fair on one metric while ProPublica attacked it on another, and both were mathematically correct.\n\nThis means "make it fair" is not a well-posed request. Someone has to choose which fairness definition matters for this decision, and that choice is a value judgement, not a technical one. The ethical work is making that choice explicit and defensible rather than hidden inside a metric.\n\nThe practical consequence is that fairness audits must be specific: report error rates disaggregated by group, publish the chosen fairness criterion, and be honest about the trade-offs it entails.',
        },
        {
          heading: 'Transparency and the explainability trap',
          body:
            '[[Transparency]] in AI ethics means different things to different audiences. To a regulator it might mean disclosing that an algorithm made a decision. To an affected person it means being able to understand why. To a researcher it means access to training data and code. Conflating these leads to systems that are "transparent" in the weakest sense while remaining opaque in the ways that matter.\n\nThe field of explainable AI, or XAI, produces tools like feature importance scores and [[attention visualisations|attention]] that show which inputs influenced a prediction. These are useful but limited: they explain the model\'s behaviour, not its correctness. A model can faithfully show you that it relied on a zip code while remaining wrong about why zip code predicts the outcome.\n\nThe deeper problem is that even perfect explanations may not satisfy [[accountability]]. If a model denies someone a loan and the explanation is "your income was too low", the person still has no way to challenge whether the income threshold itself was fair. Explanation is necessary but not sufficient; it must be paired with a process for contesting decisions.',
        },
        {
          heading: 'From principles to law',
          body:
            'Ethics guidelines are voluntary. The real pressure comes when they harden into law, and that is happening. The European Union\'s AI Act, which entered into force in 2024, takes a risk-based approach: it bans certain uses outright (like social scoring and real-time biometric identification in public spaces), imposes strict requirements on "high-risk" systems (hiring, credit, law enforcement), and leaves low-risk systems mostly unregulated. It is the first comprehensive AI law and it will shape global practice.\n\nOther jurisdictions are moving too: New York City requires bias audits for hiring algorithms, the US has executive orders on AI safety, and China has its own algorithmic recommendation rules. The direction is clear — the era of deploying AI systems with no legal accountability is ending.\n\nFor practitioners this means ethics is no longer optional reading. The systems you build may need conformity assessments, documentation of training data, human oversight mechanisms and the ability to explain decisions to non-experts. Building these in from the start is far cheaper than retrofitting them after a scandal.',
        },
        {
          heading: 'What you can actually do',
          body:
            'The most useful thing an individual can do is treat AI ethics as an engineering discipline rather than a philosophy seminar. Concretely: document your training data and its known gaps; evaluate performance disaggregated by relevant groups, not just on average; choose your fairness metric deliberately and write down why; keep a human in the loop for high-stakes decisions; and test your system on the populations it will actually serve, not just the ones in your data.\n\nNone of this is easy, and none of it is finished. The field is young, the mathematics is genuinely hard, and the incentives often point the wrong way. But the cases that made this field famous — COMPAS, Gender Shades, the hiring algorithms that replicate old discrimination — were not failures of intention. They were failures of process: systems deployed without anyone checking whether they worked for everyone. The fix is to build the checking in from the start.',
        },
      ],
      connections: [
        'The [[algorithmic bias]] in AI systems comes from the same [[training data|training data]] problems that limit machine learning generally.',
        'MLOps determines whether an AI system can be audited: you cannot check fairness on a model you cannot reproduce.',
        'Natural language processing systems raise specific ethics questions around [[hallucination|hallucination]], copyright and the labour used to label training data.',
      ],
      uncertainty:
        'Whether the current wave of AI regulation will meaningfully reduce harm or primarily consolidate the position of large incumbents who can afford compliance is genuinely contested.',
      career:
        'AI ethicist, responsible AI lead, algorithmic auditor. The role sits between engineering, law and policy and is one of the fastest-growing specialisations as regulation arrives.',
      sources: [
        { label: 'Jobin, Ienca & Vayena, "The global landscape of AI ethics guidelines", Nature Machine Intelligence 2019', url: 'https://www.nature.com/articles/s42256-019-0088-2' },
        { label: 'Buolamwini & Gebru, "Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification", FAT* 2018', url: 'https://dl.acm.org/doi/10.1145/3178876.3186144' },
        { label: 'Angwin et al., "Machine Bias", ProPublica 2016 — the COMPAS investigation', url: 'https://www.propublica.org/article/machine-bias-risk-assessments-in-criminal-sentencing' },
        { label: 'European Commission, "Regulation (EU) 2024/1689 — the Artificial Intelligence Act"', url: 'https://artificialintelligenceact.eu/' },
      ],
    },
  ],
};
