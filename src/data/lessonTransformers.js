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
        'Before transformers, processing text meant reading it word by word, like a human scanning a page left to right. Transformers changed this by letting every word look at every other word at once. This parallel attention mechanism made it possible to train much larger models on much more data, leading to the large language models that can write essays, answer questions, and generate code. The idea is simple: instead of remembering the past in a hidden state, the model explicitly looks back at all previous words and decides which ones matter most for the next word. This is the attention mechanism, and it is the heart of the [[transformer]].',
      sections: [
        {
          heading: 'The attention mechanism',
          body:
            'Attention is a way to combine information from different positions in a sequence. For each word, the model computes three vectors: a query, a key, and a value. The query represents what the word is looking for. The key represents what each word offers. The value is the actual information each word carries. The model compares the query of one word with the keys of all other words to compute attention scores. These scores determine how much each word contributes to the output. The result is a weighted sum of the values, where the weights come from the attention scores. This allows the model to focus on the most relevant words for each prediction.',
        },
        {
          heading: 'Self-attention in detail',
          body:
            'Self-attention means every word attends to every other word in the same sentence. The model creates three matrices from the input embeddings: the query matrix Q, the key matrix K, and the value matrix V. The attention scores are computed as the dot product of Q and K, scaled by the square root of the key dimension, and passed through a softmax function. The output is the weighted sum of the values, where the weights are the attention scores. This allows the model to capture long-range dependencies and relationships between words that are far apart in the sentence. Multi-head attention runs this process multiple times in parallel, allowing the model to focus on different aspects of the relationships between words.',
        },
        {
          heading: 'Positional encoding',
          body:
            'Since transformers process all words in parallel, they lose the order of the words. To fix this, positional encodings are added to the input embeddings. These encodings use sine and cosine functions of different frequencies to give each position a unique signature. This allows the model to know where each word appears in the sequence. The positional encodings are added to the word embeddings before they enter the transformer layers. This simple addition is enough to let the model understand word order without changing the parallel nature of the computation.',
        },
      ],
      connections: [
        'Attention is also used in computer vision and other domains.',
        'Transformers replaced RNNs for many NLP tasks.',
      ],
      uncertainty:
        'The exact reasons why transformers scale so well are still being studied, and researchers continue to explore new architectures.',
      career:
        'AI researchers, machine learning engineers, and anyone working with large language models.',
      sources: [
        { label: 'Wikipedia, "Transformer (machine learning model)"', url: 'https://en.wikipedia.org/wiki/Transformer_(machine_learning_model)' },
        { label: 'Vaswani et al., 2017', url: 'https://arxiv.org/abs/1706.03762' },
      ],
    },
  ],
};