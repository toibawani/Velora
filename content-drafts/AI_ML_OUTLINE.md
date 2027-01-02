# AI & Machine Learning Course Outline: Zero to Advanced

**Course**: Artificial Intelligence and Machine Learning: From Zero to Advanced  
**Total modules**: 15  
**Total lessons**: 64 (plus capstone)  
**Author**: toibawani <toibawani14@gmail.com>  
**Branch**: content/launch-quality  

---

## Module 1: Computers and Python (m1)
**Summary**: What a computer actually is, how to talk to it in Python, and how to store and move data.

### Lessons (5 total)

| Lesson ID | Title | Key Concepts |
|-----------|-------|-------------|
| m1-l1 | What a computer is | Hardware (CPU, RAM, storage, GPU), von Neumann architecture, bits and bytes, instruction cycle, why GPUs power AI |
| m1-l2 | Python: your first program | Python interpreter, REPL vs script, print(), syntax vs runtime vs logic errors, tracebacks, stdout vs stderr |
| m1-l3 | Variables and types | int, float, str, bool, None, dynamic typing, strong typing, float imprecision, lists vs tuples vs dicts vs sets, aliasing bug |
| m1-l4 | Control flow | if/elif/else, boolean operators, short-circuit evaluation, for loops, while loops, range(), off-by-one errors, infinite loops, list comprehensions |
| m1-l5 | Functions | Defining and calling functions, arguments vs parameters, return values, scope, recursion, higher-order functions |

---

## Module 2: Mathematics for Machine Learning (m2)
**Summary**: Linear algebra, calculus, probability and statistics, explained for people who have not seen them before.

### Lessons (5 total)

| Lesson ID | Title | Key Concepts |
|-----------|-------|-------------|
| m2-l1 | Vectors and matrices | Vector as a list of numbers, matrix as a table, dimension, scalar multiplication, matrix addition |
| m2-l2 | Derivatives and gradients | Slope/rate of change, derivative, gradient descent, partial derivatives, gradient as vector of partials |
| m2-l3 | Probability and statistics | Probability, distributions (uniform, normal), mean, variance, standard deviation, conditional probability |
| m2-l4 | Linear algebra: dot product and matrix multiplication | Dot product, matrix multiplication as composition, why dot products measure similarity, transpose |
| m2-l5 | Calculus: chain rule | Chain rule for composed functions, derivative of f(g(x)), backpropagation connection, Jacobian |

---

## Module 3: Data (m3)
**Summary**: How to collect, clean, explore, and store data for machine learning.

### Lessons (4 total)

| Lesson ID | Title | Key Concepts |
|-----------|-------|-------------|
| m3-l1 | What data is | Rows, columns, features, labels, input vs output, dataset structure |
| m3-l2 | Cleaning data | Missing values, outliers, duplicates, why dirty data ruins models, imputation strategies |
| m3-l3 | Exploring data | Summary statistics, histograms, scatter plots, correlation, EDA workflow |
| m3-l4 | Storing data | CSV, JSON, databases (SQLite, PostgreSQL), parquet, choosing format based on use case |

---

## Module 4: Classic Machine Learning (m4)
**Summary**: Linear regression, logistic regression, decision trees, random forests, and support vector machines.

### Lessons (5 total)

| Lesson ID | Title | Key Concepts |
|-----------|-------|-------------|
| m4-l1 | Linear regression | Fitting a line to points, loss function (MSE), gradient descent, predictions, overfitting vs underfitting |
| m4-l2 | Logistic regression | Sigmoid function, probability output, threshold classification, odds, log-loss |
| m4-l3 | Decision trees | Recursive splitting, Gini impurity, entropy, overfitting, pruning |
| m4-l4 | Random forests | Ensemble method, many trees voting together, bagging, variance reduction, feature randomness |
| m4-l5 | Support vector machines | Maximum margin hyperplane, support vectors, kernels (linear, RBF), soft margin, slack variables |

---

## Module 5: Neural Networks (m5)
**Summary**: Perceptrons, layers, activation functions, and how a network learns.

### Lessons (5 total)

| Lesson ID | Title | Key Concepts |
|-----------|-------|-------------|
| m5-l1 | The perceptron | Single neuron: weighted sum plus bias, step activation or sigmoid, forward pass, training rule |
| m5-l2 | Layers and depth | Stacking neurons into layers, hidden layers, depth vs width, universal approximation theorem |
| m5-l3 | Activation functions | ReLU, sigmoid, tanh, non-linearities, vanishing gradient, dying ReLU |
| m5-l4 | Backpropagation | Forward pass, loss computation, gradient computation, weight update via chain rule, computational graph |
| m5-l5 | Training loop | Forward pass, loss, backward pass, optimizer step (SGD, Adam), epoch, batch, iteration |

---

## Module 6: Deep Learning (m6)
**Summary**: Convolutional networks, recurrent networks, and training at scale.

### Lessons (4 total)

| Lesson ID | Title | Key Concepts |
|-----------|-------|-------------|
| m6-l1 | Convolutional neural networks | Filters, feature maps, pooling, stride, padding, CNNs for images, parameter sharing |
| m6-l2 | Recurrent neural networks | Sequences, hidden state, vanishing/exploding gradients, BPTT, LSTM, GRU |
| m6-l3 | Training tricks | Batch normalisation, dropout, learning rate schedules, weight decay, gradient clipping |
| m6-l4 | Transfer learning | Pre-trained models (ImageNet, BERT), fine-tuning, feature extraction, when data is scarce |

---

## Module 7: Computer Vision (m7)
**Summary**: Image classification, object detection, segmentation, and face recognition.

### Lessons (4 total)

| Lesson ID | Title | Key Concepts |
|-----------|-------|-------------|
| m7-l1 | Image classification | From pixels to class probabilities, CNN pipeline, softmax, top-k prediction |
| m7-l2 | Object detection | Bounding boxes, confidence scores, non-maximum suppression, anchor boxes, Faster R-CNN |
| m7-l3 | Segmentation | Semantic segmentation (per-pixel class), instance segmentation (individual objects), U-Net, Mask R-CNN |
| m7-l4 | Face recognition | Face embeddings, 128-d or 512-d vectors, cosine similarity, triplet loss, verification vs identification |

---

## Module 8: Natural Language Processing (m8)
**Summary**: Tokenisation, embeddings, sentiment analysis, and text generation.

### Lessons (5 total)

| Lesson ID | Title | Key Concepts |
|-----------|-------|-------------|
| m8-l1 | Tokenisation and word embeddings | Tokenisers (WordPiece, BPE, Unigram), vocabulary, embedding matrices, dense vectors, semantics |
| m8-l2 | Sequence models | RNNs, LSTMs, GRUs for text, packing padded sequences, bidirectional processing |
| m8-l3 | Sentiment analysis | Classification of positive/negative/neutral, bag-of-words, TF-IDF, fine-tuning BERT |
| m8-l4 | Language modeling | Next-token prediction, autoregressive generation, perplexity, teacher forcing |
| m8-l5 | Text generation | Autoregressive sampling, top-k and top-p (nucleus) sampling, temperature, prompt engineering |

---

## Module 9: Transformers and LLMs (m9)
**Summary**: The architecture that powers ChatGPT and modern large language models.

### Lessons (5 total)

| Lesson ID | Title | Key Concepts |
|-----------|-------|-------------|
| m9-l1 | The transformer architecture | Self-attention, query/key/value vectors, scaled dot-product attention, multi-head attention, positional encodings |
| m9-l2 | Self-attention in detail | Scoring query against all keys, softmax over scores, weighted sum of values, attention matrix intuition |
| m9-l3 | Pre-training and masking | Masked language modeling (BERT), replaced token detection, causal masking for GPT, next-token prediction |
| m9-l4 | Fine-tuning LLMs | Prompt engineering, few-shot, zero-shot, LoRA, adapter layers, updating vs freezing parameters |
| m9-l5 | Evaluation and risks | Perplexity, truthfulness, hallucination, bias detection, toxicity, prompt injection, safety guidelines |

---

## Module 10: Reinforcement Learning (m10)
**Summary**: Agents that learn from interaction, rewards, and policies.

### Lessons (4 total)

| Lesson ID | Title | Key Concepts |
|-----------|-------|-------------|
| m10-l1 | Markov decision processes | States, actions, rewards, transitions, discount factor γ, policy π, value function V(s) |
| m10-l2 | Q-learning | Q-table, Q-learning update rule, ε-greedy exploration, discrete action spaces |
| m10-l3 | Policy gradients | REINFORCE algorithm, actor-critic methods, advantage estimation, policy network |
| m10-l4 | Modern RL | Proximal policy optimisation (PPO), distributed RL, sample efficiency, sim-to-real transfer |

---

## Module 11: MLOps and Production (m11)
**Summary**: Moving from notebook to production: model serving, monitoring, and automation.

### Lessons (4 total)

| Lesson ID | Title | Key Concepts |
|-----------|-------|-------------|
| m11-l1 | Model serialisation | Saving and loading models (pickle, joblib, ONNX), versioning, model registry |
| m11-l2 | APIs and serving | REST APIs, FastAPI or Flask, request/response cycles, batch inference, real-time serving |
| m11-l3 | Monitoring and drift | Data drift, concept drift, model performance degradation, automated alerts, pandas-evidence |
| m11-l4 | CI/CD for ML | Automated testing, model retraining triggers, GitHub Actions, DAGs, reproducibility |

---

## Module 12: Ethics and Safety (m12)
**Summary**: Fairness, accountability, and responsible AI deployment.

### Lessons (4 total)

| Lesson ID | Title | Key Concepts |
|-----------|-------|-------------|
| m12-l1 | Bias and fairness | Measurement (demographic parity, equalized odds), sources (training data, model design), mitigation |
| m12-l2 | Privacy | Differential privacy, data minimisation, federated learning, GDPR and CCPA compliance |
| m12-l3 | Misuse and harm | Dual-use risks, malicious prompts, rate limiting, content filters, when to decline requests |
| m12-l4 | Transparency and accountability | Model cards, data sheets, audit trails, explainable AI (XAI), stakeholder involvement |

---

## Module 13: Capstone Project (m13)
**Summary**: Apply everything from the course to a real-world problem.

### Lessons (3 total)

| Lesson ID | Title | Key Concepts |
|-----------|-------|-------------|
| m13-l1 | Project definition | Problem statement, success metrics, dataset selection, ethical constraints, timeline |
| m13-l2 | Implementation | End-to-end pipeline: data ingestion → cleaning → modelling → evaluation → documentation |
| m13-l3 | Presentation | Demo video or notebook, results summary, limitations discussion, next steps, Q&A |

---

## Module 14: Advanced Topics (m14)
**Summary**: Cutting‑edge research directions and open problems.

### Lessons (3 total)

| Lesson ID | Title | Key Concepts |
|-----------|-------|-------------|
| m14-l1 | Diffusion models | Forward diffusion process, reverse denoising, DDPM, latent diffusion, image and text generation |
| m14-l2 | Mixture-of-experts | Sparse activation, expert networks, routing, parameter efficiency, Switch Transformer |
| m14-l3 | Neuroscience-inspired AI | Neural oscillations, predictive coding, brain-inspired architectures, energy-based models |

---

## Module 15: Emerging Frontiers (m15)
**Summary**: Future directions and speculative research areas.

### Lessons (3 total)

| Lesson ID | Title | Key Concepts |
|-----------|-------|-------------|
| m15-l1 | Neuromorphic computing | Brain‑like chips, spiking neural networks, in-memory computing, energy efficiency |
| m15-l2 | Quantum machine learning | Quantum circuits for linear algebra, quantum advantage prospects, hybrid classical‑quantum models |
| m15-l3 | Artificial general intelligence | Definitions and criteria, current bottlenecks, research agendas, safety considerations |

---

**Course progression**: Modules 1–5 build the computational foundation. Modules 6–9 deepen deep learning expertise. Modules 10–12 cover production, ethics, and operations. Modules 13–15 culminate in a capstone, advanced research topics, and emerging frontiers.

**Prerequisites**: Basic algebra, high-school geometry, comfort with Python syntax (covered in Module 1).

**Estimated time**: 150–200 hours for the full course, 40–60 hours for the zero-to-advanced track (Modules 1–9).
