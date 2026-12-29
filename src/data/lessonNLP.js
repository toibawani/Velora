export const DEEP_ML_I = {
  id: 'extra-machine-learning-i',
  title: 'Machine Learning: Natural Language Processing',
  intro:
    'Natural language processing is a subfield of artificial intelligence concerned with the interaction between computers and human language. NLP tasks include text classification, named entity recognition, machine translation, and sentiment analysis.',
  topics: [
    {
      id: 'natural-language-processing',
      title: 'Natural Language Processing',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'Natural language processing is about teaching computers to understand and generate human language. From spam filters to machine translation, NLP systems process text and extract meaning. [[natural language processing]] has come a long way. The field has been transformed by deep learning and transformers, which have enabled breakthroughs in many NLP tasks. The key challenge is that language is ambiguous, context-dependent, and constantly evolving.',
      sections: [
        {
          heading: 'Text classification',
          body:
            'Text classification assigns a label to a piece of text. Examples include spam detection, sentiment analysis, and topic classification. Traditional approaches use bag-of-words and TF-IDF features with classifiers like Naive Bayes and SVM. Modern approaches use deep learning models like CNNs, RNNs, and transformers, which can capture semantic meaning and context.',
        },
        {
          heading: 'Named entity recognition',
          body:
            'Named entity recognition (NER) identifies and classifies named entities in text, such as people, organizations, locations, and dates. NER is used in information extraction, question answering, and content recommendation. Modern NER systems use sequence labeling models like BiLSTM-CRF and transformer-based models like BERT.',
        },
        {
          heading: 'Machine translation',
          body:
            'Machine translation converts text from one language to another. Early systems used rule-based and statistical methods. Modern systems use neural machine translation (NMT), which uses encoder-decoder architectures with attention. Transformer-based models like Google Translate and DeepL have achieved near-human performance on many language pairs.',
        },
      ],
      connections: [
        'NLP relies heavily on deep learning and transformers.',
        'It enables applications like chatbots and translation services.',
      ],
      uncertainty:
        'The optimal balance between accuracy and efficiency is still an active research area.',
      career:
        'NLP researchers, machine learning engineers, and anyone working on language AI systems.',
      sources: [
        { label: 'Wikipedia, "Natural language processing"', url: 'https://en.wikipedia.org/wiki/Natural_language_processing' },
        { label: 'Jurafsky and Martin, Speech and Language Processing', url: 'https://web.stanford.edu/~jurafsky/slp3/' },
      ],
    },
  ],
};