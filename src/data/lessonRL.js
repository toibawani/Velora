export const DEEP_ML_F = {
  id: 'extra-machine-learning-f',
  title: 'Machine Learning: Reinforcement Learning',
  intro:
    'Reinforcement learning is a type of machine learning where an agent learns to make decisions by interacting with an environment and receiving rewards or penalties. The agent learns a policy that maximizes cumulative reward over time.',
  topics: [
    {
      id: 'reinforcement-learning',
      title: 'Reinforcement Learning',
      kicker: 'Machine Learning',
      minutes: 26,
      reviewed: false,
      story:
        'Imagine training a dog. You give it a treat when it does something good and scold it when it does something bad. Over time, the dog learns to do the good things and avoid the bad things. Reinforcement learning works the same way. An agent takes actions in an environment, receives rewards for good actions, and learns to maximize its total reward. This is how computers learn to play games, control robots, and make decisions. [[reinforcement learning]] is a powerful paradigm for training agents.',
      sections: [
        {
          heading: 'The agent-environment loop',
          body:
            'In reinforcement learning, an agent interacts with an environment. At each step, the agent observes the current state, chooses an action, and receives a reward. The environment then transitions to a new state. The agent learns a policy, a mapping from states to actions, that maximizes the total reward over time. The agent does not know the rules of the environment; it learns them through trial and error.',
        },
        {
          heading: 'Rewards and penalties',
          body:
            'The reward signal tells the agent whether its action was good or bad. A positive reward encourages the agent to repeat the action. A negative reward, or penalty, discourages it. The reward is often delayed, meaning the agent may not know if an action was good until many steps later. This makes learning difficult, as the agent must figure out which actions led to the reward.',
        },
        {
          heading: 'Q-learning and policy gradients',
          body:
            'Q-learning is a popular reinforcement learning algorithm. It learns the value of taking a particular action in a particular state. The value is the expected total reward from that point onward. The agent updates its estimates based on the rewards it receives. Policy gradient methods, on the other hand, learn the policy directly. They adjust the policy parameters to increase the probability of actions that lead to higher rewards.',
        },
      ],
      connections: [
        'Reinforcement learning is used in game playing, robotics, and recommendation systems.',
        'It differs from supervised learning, where the correct answer is given.',
      ],
      uncertainty:
        'The optimal balance between exploration and exploitation is still an open research question.',
      career:
        'AI researchers, machine learning engineers, and anyone working on decision-making systems.',
      sources: [
        { label: 'Wikipedia, "Reinforcement learning"', url: 'https://en.wikipedia.org/wiki/Reinforcement_learning' },
        { label: 'Sutton and Barto, Reinforcement Learning', url: 'https://www.andrew.cmu.edu/course/10-703/textbook/BartoSutton.pdf' },
      ],
    },
  ],
};
