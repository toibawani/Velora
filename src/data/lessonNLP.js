export const DEEP_ML_I = {
  id: 'extra-machine-learning-i',
  title: 'Machine Learning: Natural Language Processing',
  intro:
    'Natural language processing is the branch of machine learning that deals with text. It is simultaneously the oldest goal of artificial intelligence — getting machines to understand language — and the field that produced the most visible AI breakthroughs of the last decade.',
  topics: [
    {
      id: 'natural-language-processing',
      title: 'Natural Language Processing',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'In 1966, Joseph Weizenbaum at MIT wrote a program called ELIZA that simulated a Rogerian psychotherapist. It worked by pattern-matching: reflect the user\'s words back as questions, and occasionally say "please go on". Users poured their hearts out to it anyway, and some demanded to be left alone with it. Weizenbaum was so disturbed that he spent the rest of his career warning about what he had accidentally demonstrated — that people will treat a shallow pattern-matcher as if it understood them.\n\nFifty years later, the same basic architecture — predict the next word — produces systems that write essays, pass bar exams and hold conversations. The difference is not the goal but the scale: modern [[NLP|natural language processing]] systems are trained on trillions of words and billions of parameters. Understanding how that happened is understanding the last decade of AI.',
      sections: [
        {
          heading: 'Why language is hard for machines',
          body:
            'Language looks simple until you try to formalise it. The core difficulty is [[ambiguity]]: almost every sentence has multiple valid readings. "I saw the man with the telescope" — did I use the telescope or did he have one? "Bank" means a river edge or a money institution depending on context. Humans resolve this effortlessly because we bring a lifetime of world knowledge; a machine must learn all of it from data.\n\nThere is also the problem of [[semantics]] versus [[syntax]]. Syntax is the structure of a sentence — which word modifies which, where the clauses break. Semantics is what it means — the difference between "the dog bit the man" and "the man bit the dog" is pure syntax, but "I gave the bank my money" versus "I sat by the river bank" is semantics. Early NLP systems were good at syntax and terrible at semantics, which is why they could parse sentences but not understand them.\n\nThe modern approach sidesteps explicit linguistic analysis. Instead of writing rules for grammar, modern systems learn representations of meaning directly from data. The shift from rule-based to statistical to neural approaches is the central story of the field.',
        },
        {
          heading: 'The statistical revolution',
          body:
            'From the 1990s to the early 2010s, NLP was dominated by statistical methods. Instead of encoding grammar rules, researchers counted patterns in massive [[corpora|corpus]]. The key insight was the [[distributional hypothesis]]: words that appear in similar contexts tend to have similar meanings. "King" and "queen" appear in similar contexts, so their representations should be similar.\n\nThis led to [[embeddings|embedding]]: dense vectors of numbers where each word is a point in a high-dimensional space. In a well-trained embedding space, the vector for "king" minus "man" plus "woman" lands near "queen" — the model has learned that gender is a direction in meaning-space. [[word2vec]], published by Mikolov and colleagues in 2013, showed this could be learned efficiently from raw text with no linguistic supervision.\n\nThe statistical era produced real systems: [[translation]], spell-checking, information extraction. But it hit a ceiling. Statistical models could capture surface patterns but struggled with long-range dependencies — understanding that a pronoun at the end of a paragraph refers back to a noun at the beginning. The next breakthrough came from a change in architecture.',
        },
        {
          heading: 'Attention and the Transformer',
          body:
            'The [[transformer]] architecture, introduced by Vaswani and colleagues in 2017 in the paper "Attention Is All You Need", replaced the recurrent networks that had dominated sequence modelling. The key innovation was [[attention]]: a mechanism that lets each word in a sentence directly "look at" every other word, weighted by relevance. When processing \"the animal did not cross the street because it was too tired\", attention can learn that \"it\" refers to \"animal\" not \"street\" by learning which words attend to which.\n\nThe paper reported 28.4 [[BLEU|bleu]] on English-to-German translation and 41.8 on English-to-French, beating all previous systems while training in a fraction of the time. More importantly, the architecture turned out to be general: the same [[Transformer|transformer]] that translated could be repurposed for almost any sequence task.\n\nThe reason attention matters is that it solves the long-range dependency problem that statistical models could not. A [[recurrent neural network]] processes text left to right and must compress everything it has seen into a fixed-size memory; by the end of a long sentence, the beginning is forgotten. Attention lets every position access every other position directly, so nothing is forgotten. This single change opened the modern era.',
        },
        {
          heading: 'BERT, GPT and the two paradigms',
          body:
            'The [[Transformer|transformer]] architecture spawned two distinct families of models, and understanding the difference explains most of the current AI landscape.\n\nBERT, from Google in 2018, is an encoder model. It reads text bidirectionally — every word sees both the words before and after it — and is trained to predict masked words in context. BERT is excellent at understanding tasks: classification, [[named entity recognition]], question answering. It does not generate text fluently; it understands rather than creates.\n\nGPT, from OpenAI, is a decoder model. It reads text left to right and is trained to predict the next token — exactly what ELIZA did in 1966, but at a scale that makes the difference qualitative. GPT models generate text, answer questions, write code, hold conversations. The [[large language models|large language model]] that dominate the news are decoder-only [[Transformer|transformer]] models trained on trillions of tokens.\n\nThe two paradigms are converging: modern models often combine understanding and generation, and the distinction between "understanding" and "generation" is blurrier than the architecture names suggest.',
        },
        {
          heading: 'What NLP systems can and cannot do',
          body:
            'Modern NLP is genuinely impressive and genuinely limited, and knowing the difference is the difference between a useful tool and a liability.\n\nThe systems are good at: classification (is this review positive or negative?), extraction (find all the names and dates in this document), translation (between high-resource languages), and summarisation (condense a long text into a short one). They are getting better at reasoning, coding and multi-step tasks, though still unreliably.\n\nThe systems are bad at: genuine understanding, common sense reasoning about the physical world, and knowing what they do not know. A language model will produce fluent, confident nonsense when it does not know the answer — this is called [[hallucination]], and it is the field\'s most serious unsolved problem. The model has no internal mechanism to distinguish "I know this" from "I am generating plausible text".\n\nThis is why [[prompt|prompt]] engineering and [[fine-tuning|fine-tuning]] matter: they are ways to constrain the model\'s behaviour and inject knowledge it does not have. But they are workarounds, not solutions. The fundamental limitation — that the model predicts likely text rather than understanding meaning — remains.',
        },
        {
          heading: 'The frontier and the future',
          body:
            'NLP is currently the most commercially important branch of machine learning, because language is the universal interface. Every application — search, translation, chatbots, code generation, document analysis — runs on [[NLP|natural language processing]] systems. The economic stakes are enormous, which is why the field attracts the most talent and the most investment.\n\nThe open problems are clear: hallucination, reasoning, efficiency (current models are enormously wasteful), and evaluation (how do you measure "understanding"?). The field is also grappling with the ethics questions covered in the AI ethics lesson: copyright on training data, labour in data labelling, bias in language models that reflect the biases of their [[corpora|corpus]].\n\nFor someone entering the field, the path is clearer than ever. The foundational concepts — [[tokens|token]], [[embeddings|embedding]], [[attention|attention]], [[Transformers|transformer]] — are well-documented and accessible. The tooling is mature: PyTorch, HuggingFace, and dozens of open-source models let you experiment without training from scratch. The bottleneck is no longer access to technology but the judgment to use it well.',
        },
      ],
      connections: [
        'NLP is machine learning applied to text, and it produced the [[large language models|large language model]] that dominate current AI.',
        'The [[Transformer|transformer]] architecture that powers modern NLP was introduced for [[machine translation|translation]].',
        'AI ethics applies directly: [[hallucinating|hallucination]] models, biased [[corpora|corpus]], and the labour of data labelling are all NLP ethics problems.',
        'MLOps is essential for deploying NLP systems, which are among the most expensive models to serve.',
      ],
      uncertainty:
        'Whether scaling language models will lead to genuine understanding or merely more convincing simulation is the central open question in the field. Nobody knows, and the answer may determine whether AI is a tool or something else.',
      career:
        'NLP engineer, applied scientist, prompt engineer, AI safety researcher. The field is growing faster than the supply of people who understand both the linguistics and the engineering.',
      sources: [
        { label: 'Vaswani et al., "Attention Is All You Need", NeurIPS 2017', url: 'https://arxiv.org/abs/1706.03762' },
        { label: 'Mikolov et al., "Efficient Estimation of Word Representations in Vector Space", arXiv 2013', url: 'https://arxiv.org/abs/1301.3781' },
        { label: 'Devlin et al., "BERT: Pre-training of Deep Bidirectional Transformers", NAACL 2019', url: 'https://arxiv.org/abs/1810.04805' },
        { label: 'Jurafsky & Martin, "Speech and Language Processing" (3rd ed. draft, Stanford)', url: 'https://web.stanford.edu/~jurafsky/slp3/' },
      ],
    },
  ],
};
