export const DEEP_ML_D = {
  id: 'extra-machine-learning-d',
  title: 'Machine Learning: Attention',
  intro:
    'Attention is the mechanism that lets a model focus on the most relevant parts of its input. It is the core of the transformer architecture and has transformed natural language processing.',
  topics: [
    {
      id: 'attention',
      title: 'Attention',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'When you read a sentence, you do not give equal importance to every word. You focus on the words that matter most for understanding the meaning. Attention in neural networks works the same way. It lets the model dynamically weigh different parts of the input when making a prediction. This is the key idea behind transformers and large language models. The [[attention]] mechanism is what makes it possible.',
      sections: [
        {
          heading: 'How attention works',
          body:
            'Attention computes a weighted sum of all input positions. The weights are determined by how relevant each position is to the current one. For each position, the model creates three vectors: a query, a key, and a value. The query represents what the position is looking for. The key represents what each position offers. The value is the actual information each position carries. The model compares the query of one position with the keys of all positions to compute attention scores. These scores are passed through a softmax function to get weights. The output is the weighted sum of the values, where the weights come from the attention scores.',
        },
        {
          heading: 'Why attention matters',
          body:
            'Before attention, sequence models processed words one at a time, maintaining a hidden state that summarized the past. This made it hard to capture long-range dependencies. Attention allows the model to look back at all previous words directly, without compressing them into a single hidden state. This makes it much easier to learn relationships between words that are far apart in the sentence. Attention also makes the computation parallelizable, since all positions can be processed at once.',
        },
        {
          heading: 'Self-attention and multi-head attention',
          body:
            'Self-attention means each position attends to all positions in the same sequence. This allows the model to build a representation that captures the context of each word. Multi-head attention runs self-attention multiple times in parallel, with different learned projections. This allows the model to focus on different aspects of the relationships between words, such as syntax, semantics, and coreference. The outputs of the different heads are concatenated and projected to get the final representation.',
        },
      ],
      connections: [
        'Attention is the foundation of the transformer architecture.',
        'Multi-head attention allows the model to capture different types of relationships.',
      ],
      uncertainty:
        'The optimal number of attention heads and the best way to combine them is still an active research area.',
      career:
        'AI researchers, machine learning engineers, and anyone working with attention-based models.',
      sources: [
        { label: 'Wikipedia, "Attention (machine learning)"', url: 'https://en.wikipedia.org/wiki/Attention_(machine_learning)' },
        { label: 'Bahdanau et al., 2015', url: 'https://arxiv.org/abs/1409.0473' },
      ],
    },
  ],
};