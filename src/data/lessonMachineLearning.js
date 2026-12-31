export const DEEP_ML_J = {
  id: 'extra-machine-learning-j',
  title: 'Machine Learning: Introduction',
  intro:
    'Machine learning is the part of [[AI|artificial intelligence]] that builds systems which improve at a task from experience rather than from instructions written by hand. The field has a precise founding definition, a surprising amount of borrowed vocabulary, and a small number of ideas that explain almost everything it does.',
  topics: [
    {
      id: 'machine-learning',
      title: 'Machine Learning',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'In 1959 Arthur Samuel, working on a checkers program at IBM, needed a word for what his program was doing. The program was not following rules he had written; it was improving by playing games against itself and remembering which moves worked. He called it "machine learning", and the phrase stuck. The field sits inside the broader [[AI|artificial intelligence]] research programme. The modern definition is sharper. Tom Mitchell, in his 1997 textbook, defined a learning problem as: a computer program is said to learn from experience E with respect to some task T and some performance measure P, if its performance on T, as measured by P, improves with experience E. That definition is worth memorising, because almost every argument in the field is secretly an argument about which of E, T or P a researcher is allowed to change.\n\nThe reason the field exploded is that three things became cheap at once: data, computation and a mathematical trick for training large models efficiently. What follows is the machinery underneath.',
      sections: [
        {
          heading: 'What counts as learning',
          body:
            'Mitchell\'s definition quietly rules out a lot of impressive-looking software. A program that plays chess by searching through every possible position has not learned anything; it has been told everything. A spam filter that blocks mail because a human wrote "if the subject contains the word \'winner\', flag it" has not learned either. Learning means the program itself adjusts its behaviour based on outcomes it was not explicitly programmed to expect. A [[model]] that gets better at sorting cat photos after seeing ten thousand labelled examples has learned in Mitchell\'s sense: its performance on the task of classification, measured by accuracy, improved with experience.\n\nThis is why the word "AI" causes confusion. Most working machine learning systems today are narrow. They are excellent at one task and useless at everything else, which is exactly what a learned skill looks like in a narrow domain. The deep learning systems behind [[large language models|large language model]] are different only in scale, not in kind: they are still systems whose parameters were adjusted to reduce error on a huge corpus of text.',
        },
        {
          heading: 'The three ingredients: data, task, measure',
          body:
            'Every [[machine learning]] problem decomposes into the same three parts, and naming them correctly solves half the problem before any code is written.\n\nData is experience E: the examples the system learns from. For a house price predictor, each example is a sale record with [[features|feature]] (size, bedrooms, location) and a [[label]] (the sale price). For a language model, each example is a fragment of text with the next token hidden, and the task is to guess it.\n\nTask is T: what the system must do with new inputs. The common tasks are [[classification]], assigning a category; [[regression]], predicting a number; and ranking or generation, producing ordered output.\n\nMeasure is P: the number that says whether performance improved. For classification it might be accuracy or the [[f1-score|F1 score]], a balance of precision and recall; for regression, error against held-out examples. Choosing P is a value judgement disguised as a technical one, because a measure that ignores rare but important cases will produce a system that ignores them too.',
        },
        {
          heading: 'How a model actually learns',
          body:
            'Strip away the branding and nearly all modern [[machine learning]] is one loop: predict, measure the error, adjust, repeat. A model starts as a vast collection of adjustable numbers called parameters. Given an input, it produces a prediction. A [[loss function]] compares the prediction to the truth and returns a single number representing how wrong the system was. The [[gradient descent]] algorithm then nudges every parameter a tiny amount in the direction that would have reduced that error, and the loop runs again.\n\nThe reason this works at all is that modern models are differentiable: the error can be traced backwards through the computation to every parameter, a procedure called [[backpropagation]]. One pass through the training data is an [[epoch]], and models typically need dozens to hundreds of epochs. Training a large model is a marathon of arithmetic, which is why it needs [[GPUs|gpu]]: the same matrix operations that make a video game render quickly also make gradient updates fast.\n\nThe danger in this loop is [[overfitting]]. A model with enough parameters can memorise the training data and score perfectly on it while being useless on anything new. The standard defence is to hold back a [[validation set|validation]] and a [[test set]] the model never sees during training, and to stop or simplify when performance on the held-out data stops improving. The gap between training accuracy and test accuracy is the single most informative number in the field.',
        },
        {
          heading: 'The main families',
          body:
            'Learning problems sort into families by what the labels look like. In [[supervised learning]], every training example comes with the answer: spam or not spam, price or price, next word or next word. The model learns a mapping from inputs to outputs, and it generalises to new inputs it has never seen. Most commercial systems are supervised, because labels are cheap to collect at scale and the task is clear.\n\nIn [[unsupervised learning]], there are no labels at all. The system finds structure on its own: clusters of similar customers, directions of variation in a dataset, compressed representations. Clustering and dimensionality reduction are the workhorses. Unsupervised methods are powerful but harder to evaluate, because there is no answer key to check against.\n\nIn [[reinforcement learning]], the system learns by acting and receiving rewards or penalties rather than by being shown answers. A game-playing agent, a robot arm or a recommendation system tuned by clicks all fit this family. The agent must balance exploring new actions against exploiting what already works, which is the same explore-exploit trade-off you face when deciding whether to order the usual or try the new restaurant.\n\nBetween these sit semi-supervised methods that use a few labels and many unlabelled examples, and self-supervised methods where the data provides its own supervision, as when a model predicts a missing word or the next frame of video.',
        },
        {
          heading: 'Why it took off when it did',
          body:
            'The ingredients existed separately for decades. The perceptron, the ancestor of the modern [[neural network]], was demonstrated in 1958. [[backpropagation]] was popularised in the 1980s. What changed around 2012 was scale. AlexNet, a [[convolutional neural network]] trained on the [[imagenet]] dataset of 1.2 million labelled images, cut the image classification error rate roughly in half compared with the previous best systems, and it ran on two consumer graphics cards. That result announced that the limiting factor had been computation and data, not ideas.\n\nSince then the pattern has repeated. [[Transformer|transformer]] architectures, introduced in 2017 for translation, turned out to be the right substrate for [[language models|large language model]] once trained on enough text. Each leap came from the same recipe: more data, more compute, a better architecture, and an evaluation that could tell the difference. The field now has a name for this observation: [[scaling laws]] describe how performance improves predictably as models, data and compute grow, which is why the largest labs spend billions on training runs.',
        },
        {
          heading: 'What machine learning cannot do',
          body:
            'A learned system is only as good as its [[training data]], and training data is a sample of the past. If the world changes, the model does not notice: a fraud detector trained on last year\'s fraud patterns will miss this year\'s. This is [[concept drift]], and it is why deployed models need retraining, not just training. Similarly, a model learns correlations, not causes. It will happily learn that ice cream sales predict drowning deaths, because both rise in summer, and it has no way to know which caused which.\n\nThe field also cannot tell you what it does not know. [[confidence scores|confidence score]] are often miscalibrated: a model can be confidently wrong. And a model trained on biased data will faithfully reproduce the bias, because bias in, bias out is not a slogan but a mathematical property of learning from examples. These limits are why [[machine learning]] is a tool with a maintenance bill, not a magic box, and why the next lesson on MLOps exists at all.',
        },
        {
          heading: 'Where to go next',
          body:
            'The vocabulary here is deliberately small: model, task, measure, data, and the loop of predict-error-adjust. Every advanced topic is a variation on those five. Supervised classification leads to deep learning and [[neural networks|neural network]]. Unsupervised structure leads to representation learning and the embeddings that power modern search. Reinforcement learning leads to agents and alignment research. And the engineering of keeping a learned system honest in production is the entire subject of MLOps, which is where most machine learning jobs actually live.',
        },
      ],
      connections: [
        'Deep learning is machine learning with [[neural networks|neural network]] deep enough to learn their own [[features|feature]].',
        'Natural language processing is machine learning applied to text, and it produced the [[large language models|large language model]] reshaping the field.',
        'MLOps is the engineering discipline that keeps learned systems accurate after deployment.',
        'AI ethics asks what happens when the systems described here make decisions about people.',
      ],
      uncertainty:
        'Whether scaling continues to produce qualitatively new capabilities, or whether the field hits diminishing returns, is genuinely contested. Scaling laws fit the data so far, but nobody knows where the curve bends.',
      career:
        'Machine learning engineer, data scientist, research scientist. The field rewards people who can move between the math, the data and the deployed system.',
      sources: [
        { label: 'Tom M. Mitchell, "Machine Learning" (McGraw-Hill, 1997) — the standard definition of a learning problem', url: 'https://www.cs.cmu.edu/~tom/mlbook.html' },
        { label: 'Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton, "ImageNet Classification with Deep Convolutional Neural Networks", NeurIPS 2012', url: 'https://proceedings.neurips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html' },
        { label: 'Jordan & Mitchell, "Machine learning: trends, perspectives, and prospects", Science 2015', url: 'https://www.science.org/doi/10.1126/science.aaa8415' },
      ],
    },
  ],
};
