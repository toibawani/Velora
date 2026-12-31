export const DEEP_ML_G = {
  id: 'extra-machine-learning-d',
  title: 'Machine Learning: Deep Learning',
  intro:
    'Deep learning is machine learning with [[neural network|neural networks]] deep enough to learn their own features. It is the approach behind every headline-grabbing AI result of the last decade, and it works because of a simple mathematical fact: stacking many simple nonlinear functions can represent almost anything.',
  topics: [
    {
      id: 'deep-learning',
      title: 'Deep Learning',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'In October 2012, a team at the University of Toronto led by Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton submitted AlexNet to the ImageNet competition: a [[convolutional neural network]] with eight layers, trained on two consumer gaming GPUs over the course of a week. It achieved a top-5 error rate of 15.3 percent, compared with 26.2 percent for the second-place traditional system. The margin was so large that the field understood immediately: something had changed.\n\nThe "something" was depth. Previous systems had been shallow because training deep networks was unstable — gradients vanished or exploded as they propagated backwards through many layers. AlexNet showed that with enough data, enough compute and a few architectural tricks (rectified linear units, dropout, GPU parallelism), depth was not a liability but an asset. Deep learning was born.',
      sections: [
        {
          heading: 'What "deep" actually means',
          body:
            'A neural network is "deep" when it has many layers — typically tens or hundreds, compared with the handful in classical networks. The depth is not arbitrary; it enables hierarchical feature learning. In a vision network, early layers detect edges and textures, middle layers detect parts and shapes, and late layers detect objects and scenes. Each layer builds on the representations learned below it.\n\nThis is fundamentally different from classical [[machine learning]], where features were engineered by hand. In deep learning, the network learns the features itself from raw data. You do not tell it what an edge is; it discovers that edges are useful for distinguishing objects. This automatic feature learning is why deep networks can work on raw pixels, raw text or raw audio without domain-specific preprocessing.\n\nThe price of this power is data and compute. A shallow network might learn from thousands of examples; a deep network may need millions. The AlexNet result was only possible because ImageNet provided 1.2 million labelled images and two GPUs could train the network in a week. Deep learning is as much an engineering achievement as a mathematical one.',
        },
        {
          heading: 'Why depth works mathematically',
          body:
            'The theoretical justification for deep learning comes from the universal approximation theorem and its deep variants. A single hidden layer of sufficient width can approximate any continuous function, but the required width can be astronomical. Depth provides a more efficient path: each layer can compose simpler functions into more complex ones, so a deep network of modest width can represent functions that a shallow network would need exponential width to approximate.\n\nThis is analogous to how you can write any number as a sum of powers of ten, or any function as a composition of simpler functions. Depth is a form of compositionality: complex patterns are built from simple ones, and the network learns the composition automatically.\n\nIn practice, the advantage of depth is empirical as much as theoretical. Deep networks generalise better because they learn more abstract, more reusable representations. They are also more parameter-efficient: a deep network with fewer total parameters can outperform a wide shallow network because it shares structure across layers.',
        },
        {
          heading: 'The training challenges of depth',
          body:
            'Training deep networks is difficult because the loss landscape becomes increasingly complex as depth increases. Gradients can vanish (become too small to update early layers) or explode (become too large and destabilise training). This was the central obstacle that kept neural networks in the wilderness for decades.\n\nSeveral techniques solved this. [[ReLU|rectified linear unit]] activations avoid the vanishing gradient problem of sigmoid functions by having a constant gradient for positive inputs. [[batch normalization]] stabilises the distribution of activations across layers, allowing higher learning rates. Residual connections, introduced in ResNet, let gradients flow directly through skip connections, enabling networks hundreds of layers deep. Careful weight initialisation ensures that signals propagate at the right scale from the start.\n\nThese are not minor tweaks; they are the difference between a network that trains and one that does not. The modern deep learning stack is a collection of such tricks, each addressing a specific failure mode. Understanding them is essential for anyone who wants to train or debug deep networks.',
        },
        {
          heading: 'The architectures that matter',
          body:
            'Deep learning has produced several architecture families, each suited to different data types. [[Convolutional networks|convolutional neural network]] (CNNs) use weight sharing and local connectivity to process images efficiently; they dominated computer vision until [[Transformers|transformer]] began to displace them. [[Recurrent networks|recurrent neural network]] (RNNs) process sequences one element at a time with a hidden state; they dominated NLP until attention replaced them.\n\nThe [[transformer]] architecture, introduced in 2017, uses [[attention]] to let every position in a sequence access every other position directly. This seemingly small change enabled [[large language models|large language model]] and is now being applied to vision, audio and even protein structure prediction. The transformer is the current dominant architecture across most of AI.\n\nOther important architectures include [[generative models|generative model]] (GANs, VAEs, diffusion models) for creating new data, graph neural networks for relational data, and mixture-of-experts models that activate only a subset of parameters per input for efficiency. The field is still evolving, but the transformer is the substrate for most current progress.',
        },
        {
          heading: 'What deep learning cannot do',
          body:
            'Deep networks are function approximators, not reasoners. They learn correlations in data, not causal relationships or world models. A network trained to recognise objects in images has no idea what an object is — only what object-images look like. This is why adversarial examples exist: tiny perturbations invisible to humans can completely change a network\'s output.\n\nThey are also uninterpretable. You cannot ask a trained network why it made a decision, only probe its behaviour. This is a serious problem for high-stakes applications like medical diagnosis or criminal sentencing, where explanations are legally and ethically required.\n\nThey inherit every bias in their [[training data]], amplified by their capacity to memorise. A model trained on biased data will faithfully reproduce the bias, and its complexity makes the bias harder to detect and harder to fix. These limitations are not bugs; they are properties of the approach that practitioners must design around.',
        },
        {
          heading: 'Why deep learning matters now',
          body:
            'Deep learning is the engine under almost every modern AI system: the [[CNNs|convolutional neural network]] in your phone\'s camera, the [[Transformers|transformer]] in your chat assistant, the [[RNNs|recurrent neural network]] still used in some speech systems, the [[generative models|generative model]] producing images and code. Understanding deep learning is not optional for anyone working in the field; it is the shared vocabulary.\n\nThe mathematics is accessible: weighted sums, matrix multiplication, calculus for gradients. None of it requires advanced mathematics to understand; the difficulty is in the scale and the engineering, not the concepts. The engineering is where the difficulty lives: choosing architectures, tuning hyperparameters, debugging training runs that fail silently. The field rewards people who can do both — who understand why a network works and can make it work on real data. Deep learning is not a single technique but a family of approaches united by the principle that depth, properly regularised, buys representational power that shallow models cannot match.',
        },
      ],
      connections: [
        'Deep learning is [[neural network|neural networks]] with enough depth to learn their own [[feature|features]].',
        'The [[transformer]] architecture that powers modern AI is a deep learning architecture with [[attention]] replacing recurrence.',
        'Model evaluation for deep learning requires the same discipline as any [[machine learning]] system, but the stakes are higher because failures are subtler.',
      ],
      uncertainty:
        'Whether deep learning will continue to scale to qualitatively new capabilities, or whether it will plateau at sophisticated pattern matching, is the central open question in AI research.',
      career:
        'ML engineer, deep learning researcher, AI infrastructure engineer. The demand for people who can train and deploy deep networks far exceeds the supply.',
      sources: [
        { label: 'Krizhevsky, Sutskever & Hinton, "ImageNet Classification with Deep Convolutional Neural Networks", NeurIPS 2012', url: 'https://proceedings.neurips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html' },
        { label: 'LeCun, Bengio & Hinton, "Deep learning", Nature 2015', url: 'https://www.nature.com/articles/nature14539' },
        { label: 'Goodfellow, Bengio & Courville, "Deep Learning" (MIT Press, free online)', url: 'https://www.deeplearningbook.org/' },
      ],
    },
  ],
};
