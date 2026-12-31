export const DEEP_ML_F = {
  id: 'extra-machine-learning-f',
  title: 'Machine Learning: Reinforcement Learning',
  intro:
    'Reinforcement learning is the branch of machine learning where agents learn by acting in an environment and receiving rewards or penalties, rather than by being shown examples. It is the approach behind game-playing AI, robotics and a growing share of systems that must make sequential decisions under uncertainty.',
  topics: [
    {
      id: 'reinforcement-learning',
      title: 'Reinforcement Learning',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'In 2016, DeepMind\'s AlphaGo defeated Lee Sedol, one of the world\'s best Go players, in a five-game match watched by over 200 million people. Go had long been considered too complex for AI because its branching factor dwarfs chess: more possible positions than atoms in the observable universe. AlphaGo won by combining [[reinforcement learning]] with [[deep learning]] and human expertise, using self-play to generate millions of games and a neural network to evaluate positions. The victory was not just a milestone in game-playing; it demonstrated that reinforcement learning could master domains previously thought to require human intuition.\n\nReinforcement learning is fundamentally different from the supervised learning that dominates most of machine learning. Instead of learning from labelled examples, an agent learns from experience: it takes actions, observes outcomes, and adjusts its behaviour to maximise cumulative reward. This makes it the natural framework for sequential decision-making, but it also makes it much harder — there is no answer key, only feedback that arrives after the fact.',
      sections: [
        {
          heading: 'The agent-environment loop',
          body:
            'Reinforcement learning formalises learning as an interaction between an agent and an environment. At each time step, the agent observes the current [[state]] of the environment, takes an [[action]], and receives a [[reward]] and a new state. The goal is to learn a [[policy]] — a mapping from states to actions — that maximises the expected cumulative reward over time.\n\nThis is fundamentally different from supervised learning. In supervised learning, you have input-output pairs and the goal is to learn the mapping. In reinforcement learning, you have a sequence of states, actions and rewards, and the goal is to learn a strategy that maximises long-term outcomes. The challenge is that rewards may be delayed: an action taken now may not pay off for hundreds of steps, and the agent must learn to attribute credit to the right actions.\n\nThe [[Markov decision process|markov decision process]] (MDP) is the mathematical framework that formalises this. An MDP consists of states, actions, transition probabilities, rewards and a discount factor. The agent\'s task is to find an optimal policy that maximises the expected discounted return. This is a well-defined optimisation problem, but solving it exactly is intractable for all but the smallest problems, which is why approximation methods dominate.',
        },
        {
          heading: 'The main approaches',
          body:
            'Reinforcement learning methods cluster into several families. Value-based methods, like Q-learning and Deep Q-Networks (DQN), learn to estimate the value of taking each action in each state, then act greedily with respect to those values. They work well for discrete action spaces but struggle with continuous ones.\n\nPolicy-based methods, like REINFORCE and actor-critic algorithms, learn the policy directly rather than learning values and deriving a policy from them. They handle continuous action spaces naturally and can learn stochastic policies, but they often have higher variance and require careful tuning.\n\nThe most successful modern approach combines both: actor-critic methods use a critic to estimate values and guide the actor\'s policy updates. Proximal Policy Optimisation (PPO) is the most widely used algorithm in this family, balancing sample efficiency and stability. [[RL|reinforcement learning]] from human feedback (RLHF) is a special case where the reward comes from human preferences rather than an environment, and it is the technique that made [[large language models|large language model]] useful for instruction following.',
        },
        {
          heading: 'Why it is hard',
          body:
            'Reinforcement learning is notoriously difficult to apply in practice, for several reasons. First, the exploration-exploitation trade-off: the agent must balance trying new actions (exploration) against taking actions it already knows are good (exploitation). Too much exploration wastes time; too little and the agent gets stuck in suboptimal strategies.\n\nSecond, the credit assignment problem: rewards may be delayed by hundreds or thousands of steps, and the agent must figure out which actions caused them. This is especially hard in environments with sparse rewards, where most actions produce no feedback at all.\n\nThird, the environment may be non-stationary or partially observable. The agent may not see the full state, only observations that depend on the hidden state. This is the [[POMDP|partially observable markov decision process]] setting, which is strictly harder than the MDP and requires the agent to maintain a belief state or use memory.\n\nFourth, sample efficiency is terrible. Supervised learning can learn from thousands of examples; RL may need millions of interactions. This is why RL is mostly applied to simulated environments (games, robotics simulators) or to problems where the cost of mistakes is low enough to allow extensive trial and error.',
        },
        {
          heading: 'Applications that matter',
          body:
            'Reinforcement learning has produced genuine breakthroughs in specific domains. Game playing is the most famous: AlphaGo and AlphaZero mastered Go, chess and shogi through self-play; OpenAI Five and DeepMind\'s AlphaStar defeated professional players at Dota 2 and StarCraft II. These systems demonstrate that RL can master domains of extraordinary complexity when the environment is fully observable and the reward is well-defined.\n\nRobotics is the most promising practical application. RL can train robots to walk, grasp objects and manipulate tools, often in simulation before transfer to real hardware. The challenge is the "sim-to-real" gap: policies trained in simulation often fail on real robots due to differences in physics, sensors and dynamics. Domain randomisation — randomising simulation parameters during training — helps bridge this gap.\n\n[[RLHF|RLHF]] has become the dominant technique for aligning [[large language models|large language model]] with human preferences. Instead of training on next-token prediction alone, models are fine-tuned using RL where the reward is human feedback on the quality of outputs. This is how ChatGPT and similar systems learn to be helpful, harmless and honest rather than merely fluent.',
        },
        {
          heading: 'The evaluation problem',
          body:
            'Evaluating RL systems is harder than evaluating supervised systems because performance depends on the environment and the interaction history, not just on a static test set. A policy that achieves high reward in one environment may fail completely in another.\n\nThe standard evaluation is to measure cumulative reward over episodes in a held-out environment. But this assumes the environment is stationary and the reward is well-defined, which is often not true. In robotics, the "reward" may be task success, but success is hard to define and measure. In RLHF, the reward is human preference, which is noisy and subjective.\n\nThis is why RL evaluation often relies on human evaluation: experts assess whether the system\'s behaviour is sensible, safe and aligned with human values. Automated metrics can measure reward but not whether the behaviour is desirable. This is the same evaluation problem that afflicts [[generative models|generative model]] more broadly.',
        },
        {
          heading: 'Where reinforcement learning is going',
          body:
            'Reinforcement learning is moving beyond games and into real-world sequential decision-making: robotics, autonomous vehicles, resource allocation, recommendation systems and scientific discovery. The challenge is scaling from simulated environments to the messy, partially observable, non-stationary environments of the real world.\n\nThe most exciting frontier is combining RL with [[deep learning]] in ways that go beyond game playing. AlphaFold used RL-inspired techniques to predict protein structures; RL is being applied to drug discovery, materials science and climate modelling. The common thread is that RL provides a framework for sequential decision-making under uncertainty, which is what most real-world problems require.\n\nFor practitioners, the practical questions are: which algorithm for which problem, how to design rewards that capture what you actually care about, how to evaluate safely before deployment, and how to handle the exploration-exploitation trade-off in high-stakes settings. The mathematics is accessible; the engineering is where the difficulty lives; and the safety is where the responsibility lies.',
        },
      ],
      connections: [
        'Reinforcement learning is [[machine learning]] applied to sequential decision-making under uncertainty.',
        'The [[deep learning|deep learning]] techniques that power RL are the same substrate as those in supervised learning.',
        'RLHF is the technique that makes [[large language models|large language model]] useful for instruction following.',
      ],
      uncertainty:
        'Whether RL will achieve human-level performance on real-world sequential tasks, or whether it will remain confined to simulated environments and narrow domains, is an open question.',
      career:
        'RL researcher, robotics engineer, AI safety researcher. The field is growing faster than the supply of people who understand both the mathematics and the applications.',
      sources: [
        { label: 'Sutton & Barto, "Reinforcement Learning: An Introduction" (2nd ed., free online)', url: 'https://incompleteideas.net/book/the-book.html' },
        { label: 'Silver et al., "Mastering the game of Go with deep neural networks and tree search", Nature 2016', url: 'https://www.nature.com/articles/nature16961' },
        { label: 'Mnih et al., "Human-level control through deep reinforcement learning", Nature 2015', url: 'https://www.nature.com/articles/nature14236' },
      ],
    },
  ],
};
