export const DEEP_ML_L = {
  id: 'extra-machine-learning-l',
  title: 'Machine Learning: Generative Models',
  intro:
    'Generative models learn to create new data that looks like the data they were trained on. They are the technology behind image generation, text synthesis, music composition and a growing share of what people call "AI".',
  topics: [
    {
      id: 'generative-model',
      title: 'Generative Models',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'In 2014, Ian Goodfellow and colleagues published a paper introducing the Generative Adversarial Network, or GAN. The idea was elegant: two neural networks play a game. One, the generator, tries to create fake data; the other, the discriminator, tries to tell real from fake. As they compete, the generator gets better at producing realistic output. Within two years, GANs could generate photorealistic faces of people who did not exist.\n\nThe field has since exploded into several distinct approaches — VAEs, GANs, autoregressive models, flow models and diffusion models — each with different strengths and failure modes. The [[generative model]] is now the dominant paradigm for creative AI, but the underlying mathematics is subtle and the ethical questions are genuinely hard.',
      sections: [
        {
          heading: 'What "generative" means',
          body:
            'Most machine learning models are discriminative: they learn to classify or predict from input to output. Given an image, they say "cat" or "dog". Given a patient\'s symptoms, they predict a diagnosis.\n\nGenerative models learn the joint distribution of the data itself — the probability of every possible image, sentence or sound wave — and then sample from it. A trained generative model can produce new examples that were never in the training data but look like they could have been. This is fundamentally different from memorisation: the model has learned the structure of the data, not just stored it.\n\nThe distinction matters practically. A discriminative model answers questions; a generative model creates answers. The former powers search and classification; the latter powers [[language models|large language model]], image generators and creative tools. Understanding generative models means understanding how machines learn to be creative, or at least to simulate creativity convincingly.',
        },
        {
          heading: 'The main families',
          body:
            'Generative models cluster into families by how they represent and sample from the data distribution.\n\nAutoregressive models generate data one piece at a time, conditioning each new piece on everything before it. A [[language model]] predicting the next token is autoregressive; so is a model generating images pixel by pixel or audio sample by sample. This is the most common approach for text because it maps naturally onto the sequential structure of language.\n\nVariational Autoencoders, or VAEs, learn a compressed latent representation of the data and then decode random points in that space back into data. They are elegant and fast but tend to produce blurry outputs because they optimise for average reconstruction rather than sharp samples.\n\nGANs use the adversarial game described above. They can produce extremely sharp, realistic samples but are notoriously unstable to train — the generator and discriminator can collapse into degenerate equilibria where the generator produces a narrow set of outputs.\n\nDiffusion models, which now dominate image generation, work by gradually adding noise to data until it becomes pure noise, then learning to reverse the process. Starting from noise, the model iteratively denoises to produce a sample. This approach is stable to train and produces high-quality outputs, which is why it displaced GANs for most image tasks.',
        },
        {
          heading: 'Why diffusion won',
          body:
            'Diffusion models deserve special attention because they represent a genuine advance in both quality and stability. The key insight, developed by Jascha Sohl-Dickstein and colleagues in 2015 and refined by Jonathan Ho and colleagues in 2020, is that the denoising process is easier to learn than direct generation.\n\nInstead of asking a network to produce an image from scratch — a nearly impossible task — you ask it to remove a small amount of noise from a slightly noisy image. Repeat thousands of times and you get a clean image. Each step is a well-posed regression problem, and the errors compound gracefully rather than catastrophically.\n\nThe practical result is that diffusion models can be scaled to billions of parameters and trained on billions of images, producing outputs that are often indistinguishable from photographs. Stable Diffusion and DALL-E are diffusion-based systems. The same architecture has been adapted for audio, video and even molecular design, suggesting it is a genuinely general approach to generation rather than a trick specific to images.',
        },
        {
          heading: 'The evaluation problem',
          body:
            'Evaluating generative models is genuinely hard, and this is an active research problem. For discriminative models you have ground truth: the label is either correct or it is not. For generative models there is no single correct output — a generated image of a cat is not "wrong" because it does not match a specific training image.\n\nThe standard metrics are imperfect proxies. Inception Score and FID measure statistical similarity between generated and real images, but they can be gamed and do not capture semantic correctness. Human evaluation is more reliable but expensive and slow. Recent work on benchmark datasets and automated metrics is trying to close this gap, but there is no consensus on how to measure "good" generation.\n\nThis matters because the field is moving faster than the evaluation methodology. Models are being deployed based on impressive demos rather than rigorous assessment, which creates risks when the outputs are used for consequential purposes like medical imaging or legal document generation.',
        },
        {
          heading: 'The hard questions',
          body:
            'Generative models raise ethical questions that discriminative models do not. The most obvious is [[hallucination|hallucination]]: language models produce fluent, confident text that is false. Unlike a search engine that returns sources, a generative model has no mechanism to distinguish truth from plausible-sounding falsehood. This is not a bug; it is a consequence of training on text without ground truth verification.\n\nThere are also questions about copyright and consent. Models trained on scraped data may reproduce copyrighted text, artistic styles or personal information. The legal status of training data is unsettled, and the technical ability to memorise and regurgitate training examples makes this a real risk rather than a hypothetical one.\n\nFinally, there is the question of labour and environment. Training large generative models requires enormous compute and energy, and the data labelling and content moderation that makes them usable depends on human workers whose conditions are often poor. The technology is impressive; the supply chain behind it is worth examining.',
        },
        {
          heading: 'Where this is going',
          body:
            'Generative models are the current frontier of AI capability, and the pace of progress is difficult to overstate. In five years the field went from blurry GAN faces to photorealistic images, fluent text, and working code generation. The trajectory suggests continued rapid improvement, though with diminishing returns on some tasks and persistent failures on others.\n\nFor practitioners, the practical questions are: which family of models for which task, how to evaluate outputs rigorously, how to deploy them safely, and how to handle the ethical obligations that come with systems that can create convincing falsehoods. The mathematics is accessible; the engineering is where the difficulty lives; and the ethics is where the responsibility lies. The generative model is the first technology that does not just analyse the world but produces artefacts that did not exist before — which is why it feels different from every previous wave of computing, and why it demands a correspondingly different level of care.',
        },
      ],
      connections: [
        'Generative models are the technology behind [[large language model|large language models]] and modern image generation.',
        'The [[neural networks|neural network]] that power discriminative models are the same substrate; generative models differ in what they are trained to do.',
        'AI ethics applies directly: [[hallucination|hallucination]], copyright, and the labour behind training data are all generative model problems.',
      ],
      uncertainty:
        'Whether generative models will develop genuine understanding or remain sophisticated simulators is the central open question. The current evidence supports simulation; the trajectory is unclear.',
      career:
        'Generative AI engineer, ML researcher, AI safety researcher. The field is growing faster than the supply of people who understand both the mathematics and the implications.',
      sources: [
        { label: 'Goodfellow et al., "Generative Adversarial Nets", NeurIPS 2014', url: 'https://arxiv.org/abs/1406.2661' },
        { label: 'Ho, Jain & Abbeel, "Denoising Diffusion Probabilistic Models", NeurIPS 2020', url: 'https://arxiv.org/abs/2006.11239' },
        { label: 'Sohl-Dickstein et al., "Deep Unsupervised Learning using Nonequilibrium Thermodynamics", ICML 2015', url: 'https://arxiv.org/abs/1503.03585' },
        { label: 'Kingma & Welling, "Auto-Encoding Variational Bayes", ICLR 2014', url: 'https://arxiv.org/abs/1312.6114' },
      ],
    },
  ],
};
