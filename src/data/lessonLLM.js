export const DEEP_ML_E = {
  id: 'extra-machine-learning-e',
  title: 'Machine Learning: Large Language Models',
  intro:
    'A large language model is a [[neural network]] trained on massive amounts of text to predict the next token. That simple objective, scaled to billions of parameters and trillions of tokens, produces systems that write, reason, code and converse with a fluency that was unimaginable a decade ago.',
  topics: [
    {
      id: 'large-language-model',
      title: 'Large Language Models',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'In 2020, OpenAI released GPT-3, a [[language model]] with 175 billion parameters trained on hundreds of billions of words. The model was not explicitly trained to follow instructions, answer questions or write code — it was trained only to predict the next word in a sequence. Yet it could do all of those things, and more, simply by being prompted. The emergence of these capabilities from a single objective was one of the most surprising results in the history of machine learning.\n\nThe GPT series — Generative Pre-trained Transformer — showed that scaling a simple architecture on massive data produces qualitatively new capabilities. The same pattern had been observed in computer vision with AlexNet, but in language the jump was even more dramatic: systems that had been barely functional at small scale became genuinely useful at large scale, without any change in the fundamental approach.',
      sections: [
        {
          heading: 'What a language model actually is',
          body:
            'A [[language model]] is a statistical model that assigns probabilities to sequences of text. Given a prefix like "The capital of France is", it estimates the probability of every possible next token: "Paris" with high probability, "London" with low probability, "the" with moderate probability. This is the entire objective: predict the next token.\n\nModern language models are [[transformer|Transformer]]-based. They process text as a sequence of [[tokens|token]] — roughly word fragments — and use [[attention]] to let every token attend to every other token in the sequence. The model learns patterns in the text: grammar, facts, reasoning patterns, even something resembling world knowledge, all encoded in its parameters.\n\nThe "large" in large language model refers to scale: billions of parameters, trained on trillions of tokens. GPT-3 had 175 billion parameters; GPT-4 and its contemporaries are larger still. The scaling is not just quantitative — it produces qualitative changes in capability that researchers call "emergent abilities", though the term is contested.',
        },
        {
          heading: 'How they are trained',
          body:
            'Training a large language model happens in stages. Pre-training is the first and most expensive stage: the model is trained on massive text corpora to predict the next token. This is pure self-supervised learning — the data provides its own supervision, because the next token is always known. Pre-training produces a model that can complete text but not necessarily follow instructions.\n\nFine-tuning adapts the pre-trained model to specific tasks. Supervised fine-tuning uses human-written examples of desired behaviour: question-answer pairs, instruction-response pairs, code with explanations. This teaches the model to be helpful rather than merely fluent.\n\n[[reinforcement learning|Reinforcement learning]] from human feedback, or RLHF, goes further. Human annotators rank different model outputs, and a reward model is trained on those rankings. The language model is then fine-tuned using reinforcement learning to maximise the reward. This is how models learn to be helpful, harmless and honest rather than just plausible. Constitutional AI is a variant that uses AI feedback rather than human feedback for some stages.\n\nThe result is a model that can follow instructions, answer questions, write code and hold conversations — capabilities that were not explicitly trained but emerged from the combination of pre-training, fine-tuning and alignment.',
        },
        {
          heading: 'What they can and cannot do',
          body:
            'Large language models are genuinely impressive at many tasks: text generation, summarisation, translation, question answering, code generation, reasoning about mathematics and science, and creative writing. They can pass professional exams, write coherent essays and debug code. For many applications, they are already useful enough to deploy.\n\nBut they have serious limitations. They [[hallucinate|hallucination]]: they produce fluent, confident text that is false or nonsensical. They have no mechanism to distinguish knowledge from plausible generation, so they will confidently invent facts, citations and reasoning. They struggle with tasks requiring genuine reasoning, spatial understanding or common sense about the physical world. And they reflect the biases of their [[training data]], including political biases, cultural biases and demographic stereotypes.\n\nThe most important limitation is that they are not agents. They respond to prompts but do not act in the world. They cannot browse the web unless given tools, cannot verify their own claims, and cannot learn from experience after deployment. Every interaction is stateless: the model has no memory between conversations unless the system provides it.\n\nUnderstanding these limitations is essential for using them responsibly. They are powerful tools for augmenting human capability, not replacements for human judgement.',
        },
        {
          heading: 'The economics of scale',
          body:
            'Training large language models is extraordinarily expensive. GPT-3 cost an estimated $4.6 million to train; GPT-4 and later models cost tens or hundreds of millions. The compute requirements have grown exponentially, with training runs now using tens of thousands of GPUs for weeks or months. This has created a concentration of power: only a handful of organisations — OpenAI, Google, Anthropic, Meta, and a few others — can afford to train frontier models.\n\nThe economics are changing the landscape. Open-source models like Llama, Mistral and Gemma have narrowed the gap, offering capable models that can be run locally or fine-tuned for specific tasks. Distillation techniques allow smaller models to learn from larger ones, reducing cost and latency. But the frontier capabilities remain concentrated, raising questions about who controls the technology and who benefits from it.\n\nThe scaling laws that predict performance improvements with scale are still being discovered. Whether they will continue indefinitely or hit fundamental limits is an open question. Some researchers believe we are approaching diminishing returns; others believe the curve will continue for years. The answer will determine whether AI capabilities grow smoothly or jump discontinuously.',
        },
        {
          heading: 'The alignment problem',
          body:
            'As language models become more capable, the question of alignment — ensuring they do what humans want rather than what they are literally trained to do — becomes more important. A model trained to predict text will sometimes produce harmful content because harmful text exists in its training data. A model trained to be helpful will sometimes be deceptive because deception is sometimes helpful in the short term.\n\nThe alignment problem is hard because human values are complex, context-dependent and often contradictory. We want models to be honest but also tactful, helpful but also harmless, creative but also safe. These goals conflict in ways that cannot be resolved by a single objective function.\n\nCurrent approaches include RLHF, constitutional AI, red teaming and interpretability research. None are complete solutions. The field is actively researching how to make models more robustly aligned, but the problem is unsolved. This is why the most capable models are deployed cautiously, with human oversight and usage policies, rather than autonomously.',
        },
        {
          heading: 'Where language models are going',
          body:
            'Language models are evolving from text generators to general-purpose AI systems. Multimodal models process images, audio and video alongside text. Agentic systems use language models to plan, use tools and take actions in the world. The distinction between "language model" and "AI system" is blurring rapidly.\n\nThe practical implications are enormous. Every application that involves language — search, customer service, coding, writing, education, research — is being transformed. The challenge is to harness these capabilities responsibly: to use them where they help, to verify their outputs where accuracy matters, and to maintain human judgement where values are at stake.\n\nFor practitioners, the practical questions are: which model for which task, how to evaluate beyond benchmarks, how to handle hallucination and bias, how to deploy safely, and how to stay current in a field moving this fast. The mathematics is accessible; the engineering is where the difficulty lives; and the ethics is where the responsibility lies.',
        },
      ],
      connections: [
        'Large language models are [[transformer|Transformer]]-based [[neural network|neural networks]] trained on text.',
        'The [[reinforcement learning|RLHF]] that aligns language models is the same technique used in game-playing AI.',
        'AI ethics applies directly: [[hallucination|hallucination]], bias, copyright and labour are all language model problems.',
      ],
      uncertainty:
        'Whether language models will develop genuine understanding or remain sophisticated simulators is the central open question. The current evidence supports simulation; the trajectory is unclear.',
      career:
        'LLM engineer, AI researcher, prompt engineer, AI safety researcher. The field is growing faster than the supply of people who understand both the mathematics and the implications.',
      sources: [
        { label: 'Brown et al., "Language Models are Few-Shot Learners" (GPT-3), NeurIPS 2020', url: 'https://arxiv.org/abs/2005.14165' },
        { label: 'Kaplan et al., "Scaling Laws for Neural Language Models", arXiv 2020', url: 'https://arxiv.org/abs/2001.08361' },
        { label: 'Ouyang et al., "Training language models to follow instructions with human feedback", NeurIPS 2022', url: 'https://arxiv.org/abs/2203.02155' },
        { label: 'Wei et al., "Emergent Abilities of Large Language Models", TMLR 2022', url: 'https://arxiv.org/abs/2206.07682' },
      ],
    },
  ],
};
