export const REPLACES = 'philosophy/philosophy-of-science';

export const GLOSSARY = [
  {
    term: 'philosophy of science',
    definition:
      'The study of the nature of scientific knowledge, how scientific theories are justified, and the logical structure of scientific reasoning.',
  },
  {
    term: 'falsifiability',
    definition:
      'The idea, proposed by Popper, that a theory is scientific only if it is incompatible with some possible observation, so it could in principle be refuted.',
  },
  {
    term: 'paradigm',
    definition:
      'Kuhn\'s term for the shared theories, methods, values and exemplars that a scientific community uses to solve problems.',
  },
  {
    term: 'scientific revolution',
    definition:
      'Kuhn\'s term for a period when one paradigm is replaced by another, following a crisis in normal science.',
  },
  {
    term: 'induction',
    definition:
      'Reasoning from specific observations to a general conclusion. The problem of induction asks whether such reasoning can be logically justified.',
  },
  {
    term: 'underdetermination',
    definition:
      'The idea that the available evidence may be compatible with more than one theory, so the evidence alone does not pick out a single winner.',
  },
  {
    term: 'realism',
    definition:
      'The view that successful scientific theories are approximately true and describe the world, including unobservable entities such as electrons.',
  },
  {
    term: 'anti-realism',
    definition:
      'The view that scientific theories are instruments for prediction and need not be read as describing an underlying reality.',
  },
  {
    term: 'theory',
    definition:
      'A well-substantiated explanation of some aspect of the natural world that has been repeatedly tested through observation and experiment.',
  },
  {
    term: 'demarcation',
    definition:
      'The problem of drawing a line between science and non-science. Popper\'s proposed answer was falsifiability.',
  },
];

const lesson = {
  id: 'philosophy-of-science',
  title: 'Philosophy of Science',
  kicker: 'What makes a theory scientific',
  minutes: 15,
  replaces: 'philosophy/philosophy-of-science',
  story:
    'As a young man in Vienna, Karl Popper compared two kinds of theory. Einstein\'s general relativity made risky predictions: light from distant stars should bend near the Sun, and if the 1919 eclipse observations had turned out otherwise, the theory would have been in trouble. Freud\'s psychoanalysis and Adler\'s individual psychology, Popper thought, could explain any behaviour after the fact. He came to see this difference as the heart of a question: what separates a scientific theory from one that only looks scientific?',
  sections: [
    {
      heading: 'Falsifiability: the demarcation criterion',
      body:
        'Popper\'s answer was [[falsifiability]]. A theory is scientific, he argued, only if it is incompatible with some possible observation, so that the theory could be refuted if the world turned out that way. The Stanford Encyclopedia of Philosophy describes this as Popper\'s criterion of [[demarcation]].\n\nThe test is not whether a theory has been verified, because no number of confirming cases can prove a general law. The test is whether it forbids something. According to the SEP, Popper argued that psychoanalytic theories were "simply non-testable, irrefutable" because no conceivable human behaviour could contradict them. He also argued that Marxism had once been scientific, since it made predictions, but lost that status when its failed predictions were rescued by adding extra assumptions. The SEP notes where Popper drew the line: physics and chemistry count as sciences, psychoanalysis as a pre-science, and astrology and phrenology as pseudo-sciences.'
    },
    {
      heading: 'What falsifiability does not settle',
      body:
        'The criterion is influential and disputed. The SEP records two problems. First, Popper himself accepted that in practice one conflicting observation is never enough to reject a theory; scientists often keep a theory while anomalies are still unresolved. Second, critics have challenged his reading of particular cases. The philosopher Adolf Grünbaum, for example, argued that psychoanalysis does make claims that can be tested, so Popper\'s dismissal was too quick.\n\nMany working scientists also do not think of their daily work as trying to falsify theories. They often try to confirm a model or measure a quantity more precisely. Falsifiability is better read as a logical standard for what would count as evidence against a claim than as a description of how scientists behave.'
    },
    {
      heading: 'The problem of induction',
      body:
        'Science builds general claims from limited observations. That reasoning is called [[induction]]. The Stanford Encyclopedia of Philosophy explains that David Hume raised the central problem: why should past observations justify expectations about the future? Hume\'s own example is bread. Every piece of bread of a certain appearance has so far nourished him, so he expects the next one to nourish him too. But nothing in the past observations logically guarantees the next case. In Hume\'s analysis, we expect it because custom and habit lead us to, not because the inference can be proved.\n\nThe SEP describes modern responses, including probabilistic and Bayesian accounts and pragmatic arguments that induction is a reasonable way to learn. None has produced universal agreement. Hume himself did not conclude that we should stop making inductive inferences; the problem appears only when we ask philosophy for a justification.'
    },
    {
      heading: 'Paradigms and scientific revolutions',
      body:
        'Thomas Kuhn took a different view in The Structure of Scientific Revolutions (1962). Science, he argued, alternates between two phases. In normal science, researchers work inside a shared [[paradigm]]: a set of theories, instruments, values and examples. They solve puzzles that the paradigm defines, and they do not question its foundations.\n\nProblems that resist solution pile up as anomalies. When confidence in the paradigm\'s ability to solve them is lost, the field enters a crisis. A crisis can end in a [[scientific revolution]], when a rival paradigm replaces the old one. The SEP explains that Kuhn claimed science guided by one paradigm is "incommensurable" with science developed under another: the standards, problems and even the meanings of terms shift. Kuhn also denied that revolutions can be shown to bring us closer to the truth, even though they increase puzzle-solving power.\n\nThis picture differs sharply from Popper\'s. For Popper the revolutionary overthrow of a theory is forced by an anomaly. For Kuhn it is a social and historical process, not simply a logical consequence of contrary evidence.'
    },
    {
      heading: 'Realism and anti-realism',
      body:
        'Scientific [[realism]] holds that successful theories are approximately true and that the entities they posit, such as electrons or quarks, are real. [[anti-realism|Anti-realism]] holds that theories are instruments for prediction, and that we should be cautious about reading reality off them.\n\nThe Stanford Encyclopedia of Philosophy describes the main argument for realism as the no-miracles argument: if a theory makes precise novel predictions and they come true, the best explanation is that the theory is at least approximately true. The main argument against realism is the pessimistic meta-induction. The history of science contains many successful theories that were later abandoned, and in the nineteenth century the luminiferous ether was a standard example. If past theories were successful and false, why should we think ours are true?\n\nThe SEP also records the realists\' replies. Some argue that the inference from past failures to present theories is weak without knowing the base rate of false successful theories; others argue that past theories got the observable structure right even when they were wrong about deeper entities. The debate also turns on what counts as success: a theory that only fits data already known is weaker evidence than one that predicts something new.'
    },
    {
      heading: 'Underdetermination',
      body:
        '[[Underdetermination]] is the idea that the evidence may not decide between competing theories. The Stanford Encyclopedia of Philosophy traces the holist version to Pierre Duhem. Hypotheses are never tested alone; they are tested together with auxiliary assumptions and background beliefs. If a prediction fails, some belief must be given up, but the evidence never tells us exactly which one.\n\nDuhem drew a striking conclusion: no single experiment can decide a dispute between two theories, because one theory can always be defended by adjusting its helpers. Quine later extended this holist picture. The SEP notes a further kind of problem, contrastive underdetermination, which asks whether for any body of evidence there could be another theory that fits it equally well.'
    },
    {
      heading: 'A worked example: the ether and light',
      body:
        'In the nineteenth century most physicists assumed that light must travel through some medium, the luminiferous ether. The Michelson-Morley experiment of 1887 tried to measure the speed of Earth through the ether. Its negative outcome suggested that the ether did not exist, and later experiments confirmed the finding. Einstein\'s special theory of relativity gave a framework for light and motion without an ether.\n\nWikipedia\'s account describes this as one of the episodes that ended the ether. For the philosophy of science it is a standard case to test both views. A realist reads it as the replacement of a false theory by a better one. A Kuhnian sees a paradigm shift. A defender of underdetermination asks why the experiment could not have been explained by other helpers. One example does not settle the debate, but it makes the debates concrete.'
    },
    {
      heading: 'What remains unknown',
      body:
        'There is no consensus on a single correct account of scientific reasoning. The problems of induction, underdetermination and theory choice remain open, and the role of values in accepting a theory is still argued.\n\nNew challenges come from machine learning models and large simulations, which may be hard to interpret and hard to test in the usual ways. Science policy and public understanding of science also depend on knowing how evidence and theory fit together. The role of values in accepting a theory is still argued, and no single framework explains every case.'
    },
    {
      heading: 'Career connections',
      body:
        'Philosophers of science work in universities, research institutes and science policy. Many scientists reflect on the logic of their own methods, and courses in philosophy of science are part of many science degrees.\n\nScience journalists, policy analysts and researchers who review evidence all benefit from understanding how scientific knowledge is built and justified. The skill is not memorising labels; it is asking what evidence would count against a claim.'
    },
  ],
  connections: [
    'Ethics: questions about scientific responsibility and the use of knowledge.',
    'Politics: science policy, funding decisions and the role of expertise in democracy.',
    'Physics: relativity and the ether case connect the philosophy directly to a theory.',
  ],
  uncertainty:
    'There is no consensus on a single correct account of scientific reasoning. The problems of induction, underdetermination and theory choice remain open, and new challenges arise as research methods evolve.',
  career:
    'Professor of philosophy of science, researcher, science policy analyst, science journalist. The work combines logical analysis, historical knowledge and curiosity.',
  sources: [
    {
      label: 'Stanford Encyclopedia of Philosophy, "Karl Popper"',
      url: 'https://plato.stanford.edu/entries/popper/',
    },
    {
      label: 'Stanford Encyclopedia of Philosophy, "Thomas Kuhn"',
      url: 'https://plato.stanford.edu/entries/thomas-kuhn/',
    },
    {
      label: 'Stanford Encyclopedia of Philosophy, "Scientific Realism"',
      url: 'https://plato.stanford.edu/entries/scientific-realism/',
    },
    {
      label: 'Stanford Encyclopedia of Philosophy, "Underdetermination of Scientific Theory"',
      url: 'https://plato.stanford.edu/entries/scientific-underdetermination/',
    },
    {
      label: 'Stanford Encyclopedia of Philosophy, "The Problem of Induction"',
      url: 'https://plato.stanford.edu/entries/induction-problem/',
    },
    {
      label: 'Wikipedia, "Luminiferous aether"',
      url: 'https://en.wikipedia.org/wiki/Luminiferous_aether',
    },
  ],
};

export default lesson;
