export const DEEP_ML_C = {
  id: 'extra-machine-learning-c',
  title: 'Machine Learning: Transformers',
  intro:
    'Transformers are a neural network architecture that uses attention to weigh the importance of different words in a sentence. They have revolutionized natural language processing and are the basis of large language models like GPT.',
  topics: [
    {
      id: 'transformers',
      title: 'Transformers',
      kicker: 'Machine Learning',
      minutes: 30,
      reviewed: false,
      story:
        'In 2017, eight Google researchers published a paper titled "Attention Is All You Need." The title was a boast and a research programme: they proposed a sequence model built entirely from attention, discarding the recurrence that had defined natural language processing for a decade. The paper was cited thousands of times within months, and within three years the architecture it described — the transformer — had become the foundation of GPT-3, BERT, and nearly every large language model. Before transformers, processing text meant reading it word by word, like a human scanning a page left to right. Transformers changed this by letting every word look at every other word at once, in parallel, and decide which ones matter most.',
      sections: [
        {
          heading: 'Why recurrence had to go',
          body:
            'Before 2017, sequence models like RNNs and LSTMs processed text one token at a time, carrying a hidden state forward. This worked, but it had two problems. First, it was slow: tokens had to be processed in order, so a sentence of a thousand words took a thousand sequential steps. Second, it struggled with long-range dependencies: a word early in a sentence had to be compressed into the hidden state and carried through every subsequent step to influence a word at the end. Transformers solved both by abandoning recurrence entirely. Every token attends to every other token simultaneously, in parallel, and the connections between distant words are direct rather than routed through a bottleneck state.',
        },
        {
          heading: 'The attention mechanism',
          body:
            'Attention is a way to combine information from different positions in a sequence. For each word, the model computes three vectors: a query, a key, and a value. The query represents what the word is looking for; the key represents what each word offers; the value is the actual information each word carries. The model compares the query of one word with the keys of all other words to compute attention scores, then uses those scores to weight the values. A word like "bank" in "river bank" attends strongly to "river" and weakly to "money" — not because the model knows what banks are, but because the training data has made that pairing produce better predictions. The output is a weighted sum of the values, where the weights come from the attention scores.',
        },
        {
          heading: 'Self-attention in detail',
          body:
            'Self-attention means every word attends to every other word in the same sequence. The model creates three matrices from the input embeddings: the query matrix Q, the key matrix K, and the value matrix V. The attention scores are computed as the dot product of Q and K, scaled by the square root of the key dimension to keep the numbers in a manageable range, and passed through a softmax function to turn them into weights that sum to one. The output is the weighted sum of the values. This is called scaled dot-product attention, and it is the mathematical heart of the transformer. Multi-head attention runs this process multiple times in parallel with different learned projections, allowing the model to attend to different kinds of relationships simultaneously — one head might track syntax, another coreference, another long-distance topical links.',
        },
        {
          heading: 'Positional encoding and the encoder-decoder',
          body:
            'Because transformers process all tokens in parallel, they have no inherent sense of order — "dog bites man" and "man bites dog" would look identical without help. The original paper solved this by adding positional encodings to the input embeddings: sine and cosine functions of different frequencies that give each position a unique signature. Later models switched to learned positional embeddings or relative position schemes. The original architecture was an encoder-decoder: the encoder reads the input and builds a representation, the decoder generates the output one token at a time while attending to both its own previous outputs and the encoder\'s representation. This design was built for translation, where source and target sequences differ.',
        },
        {
          heading: 'Why it scaled',
          body:
            'The transformer\'s real advantage was not just quality but scalability. Because attention is parallelisable, transformers could be trained on vastly more data and with vastly more parameters than RNNs. GPT-2 (2019) had 1.5 billion parameters; GPT-3 (2020) had 175 billion. The scaling was not just bigger — it produced qualitatively different behaviour. Models began to perform tasks they were never explicitly trained on: GPT-3 could write code, answer trivia, and follow instructions in zero-shot prompts, capabilities that emerged from scale rather than from architectural cleverness. This observation — that capability emerges predictably from scale — became one of the central empirical findings of the field.',
        },
        {
          heading: 'The costs and the limits',
          body:
            'Attention has a quadratic cost: each token attends to every other token, so a sequence of length n requires n² attention computations. For a 1,000-token sentence that is a million operations; for a 100,000-token document it is ten billion. This is why early transformers struggled with long documents, and why later work introduced sparse attention, sliding windows, and linear-time approximations. Transformers also have no built-in notion of truth — they predict likely next tokens, not correct ones, which is why they can produce confident nonsense. The architecture is a tool for sequence modelling; the behaviour that emerges from training on human text is a separate and still poorly understood phenomenon.',
        },
      ],
      connections: [
        'Attention is also used in computer vision and other domains.',
        'Transformers replaced RNNs for many NLP tasks.',
        'The scaling laws that govern transformer performance are still being studied.',
      ],
      uncertainty:
        'The exact reasons why transformers scale so well are still being studied, and researchers continue to explore new architectures that may match or exceed them with less computation.',
      career:
        'AI researchers, machine learning engineers, and anyone working with large language models.',
      sources: [
        { label: 'Vaswani et al., "Attention Is All You Need" (2017)', url: 'https://arxiv.org/abs/1706.03762' },
        { label: 'Brown et al., "Language Models are Few-Shot Learners" (GPT-3, 2020)', url: 'https://arxiv.org/abs/2005.14165' },
        { label: 'Wikipedia, "Transformer (machine learning model)"', url: 'https://en.wikipedia.org/wiki/Transformer_(machine_learning_model)' },
      ],
    },
  ],
};
