export const DEEP_ML_L = {
  id: 'extra-machine-learning-l',
  title: 'Machine Learning: Generative Models',
  intro:
    'A generative model is a type of machine learning model that learns the underlying distribution of data and can generate new samples. Examples include variational autoencoders (VAEs), generative adversarial networks (GANs), and diffusion models.',
  topics: [
    {
      id: 'generative-model',
      title: 'Generative Models',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'Generative models learn the underlying structure of data and can create new samples that resemble the training data. A [[generative model]] is a powerful tool. They are used to generate images, text, music, and other types of content. The key challenge is learning a complex distribution and sampling from it efficiently. Different architectures approach this challenge in different ways.',
      sections: [
        {
          heading: 'Variational autoencoders',
          body:
            'VAEs consist of an encoder and a decoder. The encoder maps input data to a latent space, and the decoder maps latent vectors back to data. The latent space is regularized to be a known distribution, such as a Gaussian. This allows the model to generate new data by sampling from the latent space and passing the sample through the decoder.',
        },
        {
          heading: 'Generative adversarial networks',
          body:
            'GANs consist of a generator and a discriminator. The generator creates fake data, and the discriminator tries to distinguish fake from real data. The two networks are trained adversarially: the generator tries to fool the discriminator, and the discriminator tries to catch the generator. This competition drives both networks to improve.',
        },
        {
          heading: 'Diffusion models',
          body:
            'Diffusion models learn to reverse a gradual noising process. They start with pure noise and learn to remove noise step by step, eventually producing a clean sample. This approach has achieved state-of-the-art results in image generation. The training process is stable and the models are easy to scale.',
        },
      ],
      connections: [
        'Generative models are used in image generation, text generation, and music composition.',
        'They build on neural networks and deep learning.',
      ],
      uncertainty:
        'The optimal architecture and training procedures for generative models are still active research areas.',
      career:
        'Generative AI researchers, machine learning engineers, and creative AI practitioners.',
      sources: [
        { label: 'Goodfellow et al., Generative Adversarial Nets', url: 'https://arxiv.org/abs/1406.2661' },
        { label: 'Kingma and Welling, Auto-Encoding Variational Bayes', url: 'https://arxiv.org/abs/1312.6114' },
      ],
    },
  ],
};