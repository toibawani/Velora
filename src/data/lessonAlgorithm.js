export const LAW_ALGORITHM = {
  id: 'law-and-the-algorithm',
  title: 'Law and the Algorithm',
  intro: 'When a formula decides bail, hire and fault, who is responsible, and how does a court check it?',
  topics: [
    {
      id: 'law-and-the-algorithm',
      title: 'Law and the algorithm',
      kicker: 'COMPAS, the self driving car and the contract that runs itself',
      minutes: 25,
      reviewed: false,
      story:
        'In 2013 two men were arrested in Florida for separate burglaries. One was held before trial at a high risk score, the other released at a low one. A newsroom obtained the risk scores of thousands of defendants and compared them with what happened next. The analysis found that the scores were roughly equally accurate for both racial groups, and that the errors were distributed differently: black defendants who did not reoffend were more likely to have been labelled high risk, and white defendants who did reoffend were more likely to have been labelled low risk. The company that made the tool disputed the analysis, and the argument that followed is the most instructive dispute in the field. Both sides were right. The tool was calibrated, meaning that a score of seven meant the same chance of reoffending whoever received it. It was also unequal in its error rates. These two properties cannot both hold when the underlying rates differ, and they cannot both be satisfied by any algorithm. That is not a bug that better data will fix. It is a theorem. A court that adopts a risk score is therefore not adopting a neutral instrument. It is choosing which kind of fairness it wants, usually without knowing that it has chosen.',
      sections: [
        {
          heading: 'The tool in the courtroom',
          body:
            '[[Risk assessment]] tools are now used at several stages of a criminal case: to decide bail, to inform a sentence, to allocate supervision and to decide parole. They began as actuarial tables and became machine learning models that use dozens of variables, from age at first arrest to employment history to answers on a questionnaire. Judges report finding them useful, and the evidence suggests that a well built model is at least as accurate as a human being at predicting rearrest, and cheaper. The legal question is not whether the tool is accurate. It is whether the process around it is fair. In 2016 the Wisconsin Supreme Court considered a case in which a judge had used a COMPAS score at sentencing. The court allowed it, with conditions, and the ruling became a [[precedent]] that other courts now cite: the score must be accompanied by a warning about its limits, it cannot be the sole basis for a sentence, and the defendant must be told that it is being used.',
        },
        {
          heading: 'The black box problem',
          body:
            'A [[black box]] model is one whose internal logic cannot be explained by the people who use it. A neural network with millions of parameters may predict well and be unable to say why. The law has a standard for scientific evidence, which in the United States comes from a 1993 case and asks whether a technique has been tested, whether it has a known error rate and whether it is generally accepted. Most machine learning models are tested and have error rates. What they often lack is an account of the reasoning, and cross examination is a procedure for testing reasoning. A defence lawyer who cannot ask why a score is high cannot do the thing that a trial is for. Some jurisdictions have responded by requiring an explanation of the factors, which turns a black box into a weighted list and loses accuracy. The trade-off between accuracy and explainability is now one of the central design problems in legal technology.',
        },
        {
          heading: 'The fairness theorem',
          body:
            'The COMPAS dispute is often presented as a scandal, and it is better understood as a mathematical result. Suppose two groups have different base rates of reoffending. A model that is equally accurate for each, in the sense of predicting the same probability for the same score, will produce different false positive rates. A model that produces equal false positive rates will produce different predictive values. A model that gives equal scores to equally risky people cannot also equalise the errors. This was proved in a 2016 paper by Jon Kleinberg and colleagues, and the result is that fairness is not one thing. There are at least three definitions in use, they are mutually incompatible when base rates differ, and choosing one is a value judgement. A vendor who says the tool is fair is telling the truth about one definition and staying silent about the others. A court that accepts the tool without asking which definition is being used has delegated a moral choice to a spreadsheet.',
        },
        {
          heading: 'What the judge is allowed to do',
          body:
            'The legal question underneath the technical one is delegation. A sentencing decision is assigned to a judge by law, and the judge must give reasons. If the judge adopts a score, the reasons become the score. In the Wisconsin case the court was alert to this and insisted that the score was one factor among many. The European approach has gone further. The General Data Protection Regulation gives a person a right not to be subject to a decision based solely on automated processing that produces legal effects, and the AI Act of 2024 classifies systems used in law enforcement and justice as high risk, with obligations on documentation, human oversight and logging. Neither regime bans the tool. Both try to keep a human being in the position of deciding, which is easier to legislate than to achieve, because a human being who is told a number tends to agree with it.',
        },
        {
          heading: 'Automation bias',
          body:
            'The reason human oversight is a weak guarantee is a well documented effect. [[Automation bias]] is the tendency to accept a machine suggestion more readily than the same suggestion from a person, and to stop looking for contrary evidence once the machine has spoken. Studies of clinical decision support find that doctors follow incorrect advice more often when it comes from a system than when it comes from a colleague. The same effect is likely in a courtroom, where the score arrives with an aura of science and the judge has a caseload. The policy response is to require that the human record their own reasoning before seeing the score, or that they record a justification for departing from it. Both are attempts to make the human being a real decision maker rather than a signature. Neither has been evaluated at scale in a criminal justice setting.',
        },
        {
          heading: 'The self driving car and the fault question',
          body:
            'When a person drives badly, the law asks whether they were negligent. When a system drives, the question is who was negligent: the manufacturer, the software supplier, the owner who failed to update, or nobody. The answer in most jurisdictions is still the product liability framework, which asks whether the product was defective and whether the defect caused the harm. That framework was built for a machine that does not change after it is sold, and a car that receives an over the air update every month does not fit. The United Kingdom passed a law in 2024 that creates a regime for automated vehicles, with the manufacturer liable when the vehicle is driving itself, and a shift of responsibility away from the human in the seat. Germany had already required that a black box recorder be fitted so that the question of who was driving at the moment of the crash can be answered. The technical solution is a record. The legal solution is a rule about who is answerable.',
        },
        {
          heading: 'Worked example: the contract that runs itself',
          body:
            'A [[smart contract]] is code that executes an agreement automatically, usually on a blockchain. Party A deposits funds, party B delivers data, and the code releases the payment when a condition is met. Suppose the data is wrong because the feed was manipulated, and the code pays out. What is the legal position? The contract was performed exactly as written, and the loss was caused by a third party. A court asked to intervene must decide whether the code is the agreement or a mechanism for performing a different agreement. If the code is the agreement, then the parties got what they bargained for, including the risk of a bad feed. If the code is a mechanism, then the ordinary law of mistake and misrepresentation applies and the payment can be reversed. The two answers lead to different outcomes on identical facts, and most legal systems have not chosen. The 2016 collapse of a large blockchain fund, in which a coding error allowed an attacker to drain about sixty million dollars, showed the practical version of the problem: the code did what it said, and the community that ran the network decided by vote to reverse the result, which is exactly the discretionary intervention that the design was meant to exclude.',
        },
        {
          heading: 'Pricing algorithms and collusion',
          body: 'Competition law has one of the sharpest algorithmic problems, because an agreement to fix prices is illegal and an algorithm that learns to fix prices may never have been told to. If two firms use the same pricing software, and the software learns that matching a rival price is more profitable than undercutting it, the market outcome resembles a cartel without any communication between the firms. Regulators have brought cases against algorithmic pricing in several jurisdictions and the legal theory is unsettled. Is the firm liable for the output of a tool it did not program to collude? Does it matter whether the firm knew? The European Commission and the UK competition authority have both signalled that a firm cannot escape liability by pointing at its software, on the principle that a company is responsible for the market conduct it causes. The alternative view is that punishing an unintended outcome chills the use of a tool that lowers prices, which is the ordinary benefit of competition.',
        },
        {
          heading: 'Insight: the law is a procedure for assigning reasons',
          body:
            'The insight is that law is not mainly a set of rules about outcomes. It is a procedure for producing reasons that a person can inspect and contest. A decision by a human being can be appealed because the reasons are written down. A decision by a model has no reasons in that sense, only weights, and the appeal has nothing to aim at. This is why the interesting legal work on algorithms is not about banning them. It is about forcing them into the form that law can handle: a statement of the factors, a record of the input, a named person who is answerable, and a route to challenge through [[judicial review]]. The [[rule of law]] is a demand for reasons, not only for results. Where a system cannot be put in that form, the law has a choice between accepting a decision it cannot review and refusing to use the system. Most jurisdictions are drifting towards the first while saying the second, which is the normal condition of law under a new technology.',
        },
        {
          heading: 'The mistake: the algorithm is unbiased because it is mathematical',
          body:
            'The first misconception is that a formula cannot discriminate because it does not see race. A model trained on arrest data learns the patterns of policing, and policing is not uniform across neighbourhoods. Removing the race variable does not remove the pattern, because the pattern is in the other variables. The second misconception is that a biased algorithm can be fixed by better data. Some bias is in the data and can be reduced. Some is in the choice of objective, and no data fixes a choice. The third is that human decisions are the fair alternative. Human judges are less consistent, more exposed to irrelevant factors and harder to audit, and the research on pretrial decisions finds real disparities. The choice is not between a biased machine and a neutral human. It is between two imperfect decision procedures, one of which can be measured.',
        },
        {
          heading: 'What is still argued',
          body:
            'The live question is whether a defendant has a right to inspect the model that judged them. Trade secret law says the vendor owns it. [[Due process]] says the accused may confront the evidence. Courts have mostly preferred the trade secret, with the result that the accused is told a score and not the logic. A second question is whether there should be a right to a human decision, and what that right means when the human follows the number. A third is about the profession. Lawyers have already been sanctioned for filing briefs containing invented cases produced by a language model, and courts are experimenting with disclosure rules. Whether a judge may use such a tool to draft a judgment, and whether the parties must be told, is being decided case by case, and the answer will shape how the legal system writes its reasons for a generation.',
        },
      ],
      connections: [
        'Proof and evidence supplies the standard that any new form of evidence has to meet.',
        'Punishment and prisons is where risk scores do the most damage, because a sentence is hard to reverse.',
        'Surveillance explains where the data in the model comes from.',
        'The rule of law requires that a decision can be explained and contested.',
      ],
      uncertainty:
        'Whether a defendant may inspect a proprietary model, and which definition of fairness a court should adopt, are open.',
      career:
        'Technology law, data protection, competition regulation, judicial administration and policy design all use this material.',
      sources: [
        {
          label: 'ProPublica, Machine Bias',
          url: 'https://www.propublica.org/article/machine-bias-risk-assessments-in-criminal-sentencing',
        },
        {
          label: 'Wikipedia, COMPAS (software)',
          url: 'https://en.wikipedia.org/wiki/COMPAS_(software)',
        },
        {
          label: 'Wikipedia, Algorithmic bias',
          url: 'https://en.wikipedia.org/wiki/Algorithmic_bias',
        },
        {
          label: 'Wikipedia, Smart contract',
          url: 'https://en.wikipedia.org/wiki/Smart_contract',
        },
        {
          label: 'EU Artificial Intelligence Act',
          url: 'https://artificialintelligenceact.eu/',
        },
      ],
    },
  ],
};
