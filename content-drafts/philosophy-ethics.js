export const REPLACES = 'philosophy/ethics';

export const GLOSSARY = [
  {
    term: 'ethics',
    definition:
      'The study of what makes actions right or wrong, what kind of person one should be, and how to justify those judgements.',
  },
  {
    term: 'normative ethics',
    definition:
      'The branch of ethics that asks which actions or character traits are morally right, good or required, rather than merely describing what people believe.',
  },
  {
    term: 'consequentialism',
    definition:
      'The family of theories that judge an action by its consequences. Utilitarianism is the classic example.',
  },
  {
    term: 'utilitarianism',
    definition:
      'A consequentialist theory that judges actions by how much overall good they produce, classically pleasure or happiness and the absence of pain.',
  },
  {
    term: 'deontology',
    definition:
      'The family of theories that judge actions by duties, rules or rights rather than only by their outcomes. Kant is its central figure.',
  },
  {
    term: 'categorical imperative',
    definition:
      'Kant\'s test of moral duty: act only on a principle that could be willed as a universal law, and do not treat people merely as means to an end.',
  },
  {
    term: 'virtue ethics',
    definition:
      'The family of theories that focuses on character traits such as honesty, courage and generosity, and on what a flourishing human life requires.',
  },
  {
    term: 'eudaimonia',
    definition:
      'An ancient Greek term usually translated as happiness or flourishing. Aristotle treats it as the goal of a good human life.',
  },
  {
    term: 'practical wisdom',
    definition:
      'The capacity to see what a situation calls for and to act well. In virtue ethics it is phronesis, the wisdom that guides the virtues.',
  },
  {
    term: 'doctrine of double effect',
    definition:
      'A traditional moral doctrine that distinguishes intended harm from foreseen side effects, and is used to defend some actions that produce both good and bad results.',
  },
  {
    term: 'trolley problem',
    definition:
      'A thought experiment in which a runaway trolley threatens several people and the agent can redirect it toward one person. It is used to test intuitions about consequences, intentions and doing versus allowing.',
  },
];

const lesson = {
  id: 'ethics',
  title: 'Ethics',
  kicker: 'Three ways to ask what is right',
  minutes: 16,
  replaces: 'philosophy/ethics',
  story:
    'A runaway trolley is heading toward five people. You can pull a lever and send it onto a side track where it will hit one person. Most people say they would pull the lever. Now suppose you could only stop the trolley by pushing a large stranger onto the track, where he would be killed but the five would live. Many people who pulled the lever hesitate here. The outcomes look similar, yet the actions feel different. That gap is the starting point of modern [[normative ethics]]. It asks whether rightness depends on results, on rules and intentions, or on the character of the person who acts.',
  sections: [
    {
      heading: 'Three families of answer',
      body:
        'Ethics is not one question but several. What should I do? What kind of person should I be? How should a society distribute benefits and burdens? [[Normative ethics]] tries to give a systematic answer to the first two. Philosophers usually sort the main approaches into three families, each with its own entry in the Stanford Encyclopedia of Philosophy: [[consequentialism]], which emphasizes the consequences of actions; [[deontology]], which emphasizes duties or rules; and [[virtue ethics]], which emphasizes moral character.\n\nThese families are not simply three flavours of the same thing. They disagree about what makes an action right. A consequentialist looks at what the action brings about. A deontologist asks whether the action respects a moral norm or uses someone as a mere means. A virtue ethicist asks what a person of good character would do and how the action fits a flourishing life. In practice, most people use all three ways of thinking, often without noticing the tensions between them.'
    },
    {
      heading: 'Consequences: the greatest good',
      body:
        'The classic consequentialist theory is [[utilitarianism]]. The Stanford Encyclopedia of Philosophy traces it to Jeremy Bentham (1789), John Stuart Mill (1861) and Henry Sidgwick (1907). Classic utilitarians held that an act is right if and only if it maximizes the good, and they identified the good with pleasure and the bad with pain. The familiar slogan is the greatest happiness for the greatest number.\n\nThe encyclopedia warns that the slogan is misleading. An act might increase happiness for most people yet still fail to maximize total good if a smaller number lose much more than the larger number gains. Bentham and Mill also disagreed about whether all pleasures are equal: Mill distinguished higher and lower qualities of pleasure, while Bentham was willing to treat a simple game and poetry alike if they produced equal pleasure. Later consequentialists have asked whether the good includes things besides pleasure, and whether rules or motives matter indirectly. The result is a family of theories, not a single arithmetic of happiness.'
    },
    {
      heading: 'Duties: some acts are off limits',
      body:
        '[[Deontology]] takes its name from the Greek word for duty. Deontological theories judge choices by criteria other than the states of affairs they bring about. The most familiar forms hold that some actions are morally forbidden no matter how good their consequences might be: one may not deliberately kill an innocent person to save others. What makes a choice right is its conformity with a moral norm, not its usefulness.\n\nImmanuel Kant is the central figure. The Stanford Encyclopedia of Philosophy explains that for Kant the only thing unconditionally good is a good will, and that the moral quality of an act lies in the principle or maxim on which the agent acts. Kant\'s [[categorical imperative]] has several formulations: act only on maxims that could be willed as universal laws, and treat persons not merely as means to ends. The same article discusses the [[doctrine of double effect]], a traditional Catholic doctrine that distinguishes intended evils from foreseen side effects, and the distinction between doing harm and allowing it to happen. These distinctions explain why many people judge the lever case differently from the pushing case, though critics argue that the distinctions are morally insignificant or conceptually unclear.'
    },
    {
      heading: 'Character: what would a good person do?',
      body:
        '[[Virtue ethics]] shifts the question from individual acts to character. A virtue is an excellent trait of character, a stable disposition to notice, feel, choose and act in certain ways. The Stanford Encyclopedia of Philosophy identifies three ancient Greek concepts at its root: arete, excellence or virtue; phronesis, practical or moral wisdom; and [[eudaimonia]], usually translated as happiness or flourishing. A virtuous person is not merely someone who follows a rule; she sees what a situation calls for and responds well.\n\nAristotle held that virtue is necessary for eudaimonia but not sufficient. External goods such as health, friendship and enough material resources also matter, and luck can affect how well a life goes. Later virtue ethicists disagree about whether virtues are defined by their contribution to flourishing, by the motives of an exemplary person, or by what each virtue targets in a situation. The shared core is that ethics is about becoming a certain kind of person, not only about passing judgement on isolated choices.'
    },
    {
      heading: 'A worked example: one ventilator, two patients',
      body:
        'Suppose a hospital has one ventilator and two patients who will die without it. One is a seventy-year-old with a good chance of recovery; the other is a younger person with a poorer prognosis. A consequentialist asks which choice produces the greatest overall benefit: more years of life saved, or a higher chance of survival, or the greatest net welfare for everyone affected. A deontologist asks whether both patients have an equal claim of respect and whether any rule being used would treat one merely as a means to saving the other. A virtue ethicist asks what a wise and compassionate clinician would do in this situation, what character the decision expresses, and what habits of judgement the institution should cultivate.\n\nThe three approaches do not always produce different answers, but they often produce different reasons. A policy might be defended by consequences and criticized as unfair to a particular person. The [[trolley problem]] and the ventilator case both show that moral reasoning is not simply choosing between kindness and cruelty. It is choosing between different ways of explaining why a choice is justified.'
    },
    {
      heading: 'Why reasonable people still disagree',
      body:
        'The disagreements are not a sign that ethics is hopeless. They are partly disagreements about the right level of description. A consequentialist can become a rule consequentialist and evaluate rules rather than isolated acts. A deontologist can become a threshold deontologist and hold that duties give way in extreme catastrophes, though the encyclopedia notes that this raises its own questions about where the threshold lies. A virtue ethicist can acknowledge that different cultures and traditions cultivate different virtues.\n\nThere are also unresolved philosophical questions. The encyclopedia records serious criticism of the doctrine of double effect and of the doing-allowing distinction: critics ask whether intending harm and foreseeing it are really so different, and whether failing to prevent a death one could easily prevent is as blameworthy as causing it. These are live arguments, not settled textbook answers. Ethics gives you better questions and more articulate reasons; it does not always give you a single answer that reasonable people must accept.'
    },
    {
      heading: 'What remains unknown',
      body:
        'The central open problem is whether any one framework is correct, or whether each captures part of moral life that the others miss. There is also the problem of moral disagreement: people who agree on the facts can still differ about what ought to be done. The boundaries of the doctrine of double effect, the weight of intentions, and the place of luck in praise and blame remain contested. The Stanford Encyclopedia of Philosophy presents these as active problems, not resolved facts.\n\nWhat is known is that the three approaches are not interchangeable. They ask different questions, highlight different features of a situation, and can be combined in various ways. A person who can recognize which framework is doing the work in a disagreement is harder to mislead and better able to explain their own view.'
    },
  ],
  connections: [
    'Political philosophy: justice asks how ethical principles apply to institutions and laws.',
    'Existentialism: freedom and responsibility make moral choice unavoidable.',
    'Science and evidence: consequentialism needs empirical predictions about what actions will cause.',
    'Economics: utilitarianism is one root of welfare economics and cost-benefit analysis.',
  ],
  uncertainty:
    'Whether consequentialism, deontology or virtue ethics is the best framework is disputed, and so are specific doctrines such as double effect. The Stanford Encyclopedia of Philosophy also notes unresolved disagreements about the right level of moral description and the relevance of intentions and omissions.',
  career:
    'Ethics is used in medicine, engineering, law, public policy, business, artificial intelligence and design. Ethics committees, compliance roles and policy analysts apply these frameworks to concrete decisions.',
  sources: [
    {
      label: 'Stanford Encyclopedia of Philosophy, "Consequentialism"',
      url: 'https://plato.stanford.edu/entries/consequentialism/',
    },
    {
      label: 'Stanford Encyclopedia of Philosophy, "Deontological Ethics"',
      url: 'https://plato.stanford.edu/entries/ethics-deontological/',
    },
    {
      label: 'Stanford Encyclopedia of Philosophy, "Virtue Ethics"',
      url: 'https://plato.stanford.edu/entries/ethics-virtue/',
    },
  ],
};

export default lesson;
