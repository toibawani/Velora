/**
 * AI & Machine Learning course curriculum.
 *
 * A course is a list of modules. Each module has a title, a short description,
 * and a list of lessons. Each lesson has an id, a title, a summary, and a
 * list of keywords that are explained in place. Adding a new course means adding
 * a new file like this one and registering it in src/data/courses.js (which
 * does not exist yet). For now this is the only course.
 */

export const AI_ML_COURSE = {
  id: 'ai-ml',
  title: 'Artificial Intelligence and Machine Learning: From Zero to Advanced',
  subtitle: 'Computers, Python, maths, data, classic ML, neural networks, deep learning, computer vision, NLP, transformers and LLMs, generative models, reinforcement learning, evaluation, MLOps, ethics and safety, and capstone projects.',
  modules: [
    {
      id: 'm1',
      title: 'Module 1: Computers and Python',
      summary: 'What a computer actually is, how to talk to it in Python, and how to store and move data.',
      lessons: [
        { id: 'm1-l1', title: 'What a computer is', summary: 'Hardware, software, memory, storage, and the CPU. Why a computer is a machine that follows instructions.', keywords: ['CPU', 'RAM', 'storage', 'program', 'instruction'] },
        { id: 'm1-l2', title: 'Python: your first program', summary: 'Install Python, write print("Hello"), run it, and read the error when you make a typo.', keywords: ['Python', 'interpreter', 'syntax', 'error'] },
        { id: 'm1-l3', title: 'Variables and types', summary: 'Numbers, text, booleans, lists, dictionaries. What a variable is and why names matter.', keywords: ['variable', 'integer', 'float', 'string', 'boolean', 'list', 'dictionary'] },
        { id: 'm1-l4', title: 'Control flow', summary: 'If, else, for, while. How a program chooses and repeats.', keywords: ['if', 'else', 'for', 'while', 'loop'] },
        { id: 'm1-l5', title: 'Functions', summary: 'Reusable blocks of code. Arguments, return values, and why they keep code clean.', keywords: ['function', 'argument', 'return', 'scope'] },
      ],
    },
    {
      id: 'm2',
      title: 'Module 2: Mathematics for Machine Learning',
      summary: 'Linear algebra, calculus, probability and statistics, explained for people who have not seen them before.',
      lessons: [
        { id: 'm2-l1', title: 'Vectors and matrices', summary: 'A vector is a list of numbers. A matrix is a table of numbers. Why they are the language of data.', keywords: ['vector', 'matrix', 'dimension', 'scalar'] },
        { id: 'm2-l2', title: 'Derivatives and gradients', summary: 'How fast something changes. The gradient tells a model which way to adjust.', keywords: ['derivative', 'gradient', 'slope', 'rate of change'] },
        { id: 'm2-l3', title: 'Probability and statistics', summary: 'Chance, distributions, mean, variance, and how to measure uncertainty.', keywords: ['probability', 'distribution', 'mean', 'variance', 'standard deviation'] },
        { id: 'm2-l4', title: 'Linear algebra: dot product and matrix multiplication', summary: 'How to multiply vectors and matrices, and why dot products measure similarity.', keywords: ['dot product', 'matrix multiplication', 'similarity'] },
        { id: 'm2-l5', title: 'Calculus: chain rule', summary: 'How to differentiate composed functions. Essential for training neural networks.', keywords: ['chain rule', 'composition', 'backpropagation'] },
      ],
    },
    {
      id: 'm3',
      title: 'Module 3: Data',
      summary: 'How to collect, clean, explore, and store data for machine learning.',
      lessons: [
        { id: 'm3-l1', title: 'What data is', summary: 'Rows, columns, features, labels. The difference between input and output.', keywords: ['dataset', 'feature', 'label', 'row', 'column'] },
        { id: 'm3-l2', title: 'Cleaning data', summary: 'Missing values, outliers, duplicates. Why dirty data ruins models.', keywords: ['missing value', 'outlier', 'duplicate', 'cleaning'] },
        { id: 'm3-l3', title: 'Exploring data', summary: 'Summary statistics, histograms, scatter plots. Seeing patterns before modelling.', keywords: ['histogram', 'scatter plot', 'correlation', 'EDA'] },
        { id: 'm3-l4', title: 'Storing data', summary: 'CSV, JSON, databases, parquet. Choosing the right format.', keywords: ['CSV', 'JSON', 'database', 'parquet'] },
      ],
    },
    {
      id: 'm4',
      title: 'Module 4: Classic Machine Learning',
      summary: 'Linear regression, logistic regression, decision trees, random forests, and support vector machines.',
      lessons: [
        { id: 'm4-l1', title: 'Linear regression', summary: 'Fitting a line to points. Loss, gradient descent, and predictions.', keywords: ['linear regression', 'loss', 'gradient descent', 'prediction'] },
        { id: 'm4-l2', title: 'Logistic regression', summary: 'Predicting probabilities and classes. Sigmoid, threshold, and odds.', keywords: ['logistic regression', 'sigmoid', 'probability', 'threshold'] },
        { id: 'm4-l3', title: 'Decision trees', summary: 'Splitting data by questions. Gini, entropy, and overfitting.', keywords: ['decision tree', 'split', 'gini', 'entropy', 'overfit'] },
        { id: 'm4-l4', title: 'Random forests', summary: 'Many trees voting together. Why ensembles reduce variance.', keywords: ['random forest', 'ensemble', 'variance', 'bagging'] },
        { id: 'm4-l5', title: 'Support vector machines', summary: 'Finding the widest gap between classes. Margins, kernels, and support vectors.', keywords: ['SVM', 'margin', 'kernel', 'support vector'] },
      ],
    },
    {
      id: 'm5',
      title: 'Module 5: Neural Networks',
      summary: 'Perceptrons, layers, activation functions, and how a network learns.',
      lessons: [
        { id: 'm5-l1', title: 'The perceptron', summary: 'A single neuron: weighted sum plus bias, passed through an activation.', keywords: ['perceptron', 'weight', 'bias', 'activation'] },
        { id: 'm5-l2', title: 'Layers and depth', summary: 'Stacking neurons into layers. Hidden layers and why depth helps.', keywords: ['layer', 'hidden layer', 'depth', 'width'] },
        { id: 'm5-l3', title: 'Activation functions', summary: 'ReLU, sigmoid, tanh. Why non-linearities matter.', keywords: ['ReLU', 'sigmoid', 'tanh', 'non-linearity'] },
        { id: 'm5-l4', title: 'Backpropagation', summary: 'How the network computes gradients and updates weights.', keywords: ['backpropagation', 'gradient', 'weight update'] },
        { id: 'm5-l5', title: 'Training loop', summary: 'Forward pass, loss, backward pass, optimizer step. Repeat.', keywords: ['forward pass', 'loss', 'optimizer', 'epoch'] },
      ],
    },
    {
      id: 'm6',
      title: 'Module 6: Deep Learning',
      summary: 'Convolutional networks, recurrent networks, and training at scale.',
      lessons: [
        { id: 'm6-l1', title: 'Convolutional neural networks', summary: 'Filters, feature maps, pooling. Why images need special structure.', keywords: ['CNN', 'filter', 'feature map', 'pooling'] },
        { id: 'm6-l2', title: 'Recurrent neural networks', summary: 'Remembering the past. Sequences, hidden state, and vanishing gradients.', keywords: ['RNN', 'sequence', 'hidden state', 'vanishing gradient'] },
        { id: 'm6-l3', title: 'Training tricks', summary: 'Batch normalisation, dropout, learning rate schedules.', keywords: ['batch normalisation', 'dropout', 'learning rate'] },
        { id: 'm6-l4', title: 'Transfer learning', summary: 'Starting from a pre-trained model. Why it saves time and data.', keywords: ['transfer learning', 'pre-trained', 'fine-tune'] },
      ],
    },
    {
      id: 'm7',
      title: 'Module 7: Computer Vision',
      summary: 'Image classification, object detection, segmentation, and face recognition.',
      lessons: [
        { id: 'm7-l1', title: 'Image classification', summary: 'Labeling an image. From pixels to class probabilities.', keywords: ['image classification', 'pixel', 'probability'] },
        { id: 'm7-l2', title: 'Object detection', summary: 'Finding where objects are. Bounding boxes and confidence scores.', keywords: ['object detection', 'bounding box', 'confidence'] },
        { id: 'm7-l3', title: 'Segmentation', summary: 'Labeling every pixel. Semantic vs instance segmentation.', keywords: ['segmentation', 'semantic', 'instance'] },
        { id: 'm7-l4', title: 'Face recognition', summary: 'Identifying people from faces. Embeddings and similarity.', keywords: ['face recognition', 'embedding', 'similarity'] },
      ],
    },
    {
      id: 'm8',
      title: 'Module 8: Natural Language Processing',
      summary: 'Tokenisation, embeddings, sentiment analysis, and text generation.',
      lessons: [
        { id: 'm8-l1', title: 'Tokenisation', summary: 'Splitting text into pieces a model can read. Words, subwords, characters.', keywords: ['tokenisation', 'token', 'subword'] },
        { id: 'm8-l2', title: 'Word embeddings', summary: 'Turning words into vectors. Similar words live close together.', keywords: ['embedding', 'vector', 'similarity'] },
        { id: 'm8-l3', title: 'Sentiment analysis', summary: 'Is this text positive or negative? Classifying emotion in language.', keywords: ['sentiment', 'classification', 'polarity'] },
        { id: 'm8-l4', title: 'Text generation', summary: 'Predicting the next word. From n-grams to neural language models.', keywords: ['text generation', 'n-gram', 'language model'] },
      ],
    },
    {
      id: 'm9',
      title: 'Module 9: Transformers and Large Language Models',
      summary: 'Attention, self-attention, transformer architecture, and how LLMs are built.',
      lessons: [
        { id: 'm9-l1', title: 'Attention', summary: 'Focusing on the right words. Queries, keys, and values.', keywords: ['attention', 'query', 'key', 'value'] },
        { id: 'm9-l2', title: 'Self-attention', summary: 'Every word looks at every other word. The core of the transformer.', keywords: ['self-attention', 'transformer'] },
        { id: 'm9-l3', title: 'Transformer architecture', summary: 'Encoder, decoder, multi-head attention, feed-forward layers.', keywords: ['encoder', 'decoder', 'multi-head', 'feed-forward'] },
        { id: 'm9-l4', title: 'Large language models', summary: 'Scaling up. Training data, parameters, and emergent abilities.', keywords: ['LLM', 'scale', 'parameters', 'emergent'] },
      ],
    },
    {
      id: 'm10',
      title: 'Module 10: Generative Models',
      summary: 'VAEs, GANs, diffusion models, and how machines create new content.',
      lessons: [
        { id: 'm10-l1', title: 'Variational autoencoders', summary: 'Encoding and decoding. Learning a latent space.', keywords: ['VAE', 'latent space', 'encoder', 'decoder'] },
        { id: 'm10-l2', title: 'Generative adversarial networks', summary: 'Two networks competing. Generator vs discriminator.', keywords: ['GAN', 'generator', 'discriminator'] },
        { id: 'm10-l3', title: 'Diffusion models', summary: 'Adding noise and learning to remove it. How image generators work.', keywords: ['diffusion', 'noise', 'denoising'] },
        { id: 'm10-l4', title: 'Multimodal generation', summary: 'Text to image, image to text. Combining modalities.', keywords: ['multimodal', 'text-to-image', 'modality'] },
      ],
    },
    {
      id: 'm11',
      title: 'Module 11: Reinforcement Learning',
      summary: 'Agents, environments, rewards, and learning by trial and error.',
      lessons: [
        { id: 'm11-l1', title: 'Agent and environment', summary: 'An agent acts, the environment responds. States, actions, rewards.', keywords: ['agent', 'environment', 'state', 'action', 'reward'] },
        { id: 'm11-l2', title: 'Q-learning', summary: 'Learning the value of actions. The Q-table and updates.', keywords: ['Q-learning', 'Q-table', 'value', 'update'] },
        { id: 'm11-l3', title: 'Policy gradients', summary: 'Learning a policy directly. REINFORCE and advantage.', keywords: ['policy gradient', 'REINFORCE', 'advantage'] },
        { id: 'm11-l4', title: 'Deep reinforcement learning', summary: 'Combining neural networks with RL. DQN and PPO.', keywords: ['deep RL', 'DQN', 'PPO'] },
      ],
    },
    {
      id: 'm12',
      title: 'Module 12: Evaluation',
      summary: 'Metrics, cross-validation, bias-variance tradeoff, and model selection.',
      lessons: [
        { id: 'm12-l1', title: 'Metrics', summary: 'Accuracy, precision, recall, F1, AUC. Choosing the right one.', keywords: ['accuracy', 'precision', 'recall', 'F1', 'AUC'] },
        { id: 'm12-l2', title: 'Cross-validation', summary: 'Splitting data fairly. K-fold and stratification.', keywords: ['cross-validation', 'k-fold', 'stratification'] },
        { id: 'm12-l3', title: 'Bias-variance tradeoff', summary: 'Too simple vs too complex. Underfitting and overfitting.', keywords: ['bias', 'variance', 'underfit', 'overfit'] },
        { id: 'm12-l4', title: 'Model selection', summary: 'Comparing models fairly. Hyperparameters and grid search.', keywords: ['model selection', 'hyperparameter', 'grid search'] },
      ],
    },
    {
      id: 'm13',
      title: 'Module 13: MLOps',
      summary: 'Deploying, monitoring, and maintaining machine learning systems.',
      lessons: [
        { id: 'm13-l1', title: 'Deployment', summary: 'From notebook to API. Containers, servers, and endpoints.', keywords: ['deployment', 'API', 'container', 'server'] },
        { id: 'm13-l2', title: 'Monitoring', summary: 'Watching models in production. Drift, latency, and errors.', keywords: ['monitoring', 'drift', 'latency', 'error'] },
        { id: 'm13-l3', title: 'Versioning', summary: 'Tracking data, code, and models. Reproducibility.', keywords: ['versioning', 'reproducibility', 'model registry'] },
        { id: 'm13-l4', title: 'Pipelines', summary: 'Automating training and deployment. CI/CD for ML.', keywords: ['pipeline', 'CI/CD', 'automation'] },
      ],
    },
    {
      id: 'm14',
      title: 'Module 14: Ethics and Safety',
      summary: 'Bias, fairness, privacy, transparency, and responsible AI.',
      lessons: [
        { id: 'm14-l1', title: 'Bias and fairness', summary: 'Where bias comes from and how to measure it.', keywords: ['bias', 'fairness', 'discrimination'] },
        { id: 'm14-l2', title: 'Privacy', summary: 'Protecting personal data. Differential privacy and anonymisation.', keywords: ['privacy', 'differential privacy', 'anonymisation'] },
        { id: 'm14-l3', title: 'Transparency', summary: 'Explaining model decisions. Interpretability and accountability.', keywords: ['transparency', 'interpretability', 'accountability'] },
        { id: 'm14-l4', title: 'Safety', summary: 'Preventing harm. Red-teaming, guardrails, and alignment.', keywords: ['safety', 'red-teaming', 'guardrails', 'alignment'] },
      ],
    },
    {
      id: 'm15',
      title: 'Module 15: Capstone Projects',
      summary: 'End-to-end projects that bring everything together.',
      lessons: [
        { id: 'm15-l1', title: 'Project 1: House price prediction', summary: 'A classic regression project from data to deployment.', keywords: ['regression', 'project', 'deployment'] },
        { id: 'm15-l2', title: 'Project 2: Image classifier', summary: 'Classify images with a CNN and deploy it.', keywords: ['image classification', 'CNN', 'project'] },
        { id: 'm15-l3', title: 'Project 3: Chatbot', summary: 'Build a chatbot with a language model.', keywords: ['chatbot', 'language model', 'project'] },
        { id: 'm15-l4', title: 'Project 4: Reinforcement learning agent', summary: 'Train an agent to play a simple game.', keywords: ['RL', 'agent', 'game', 'project'] },
      ],
    },
  ],
};

export const COURSES = [AI_ML_COURSE];