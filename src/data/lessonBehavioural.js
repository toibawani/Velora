export const ECONOMICS_BEHAVIOURAL = {
  id: 'behavioural-economics',
  title: 'Behavioural Economics',
  intro: 'Why people do not behave as economic models predict, and what that means for policy.',
  topics: [
    {
      id: 'behavioural-economics',
      title: 'Behavioural economics',
      kicker: 'From bounded rationality to nudges: the psychology of economic decisions',
      minutes: 24,
      reviewed: false,
      story:
        'Economic models assume that people are rational: they maximise utility, process all available information, and have consistent preferences. Behavioural economics shows that this is wrong. People are not rational in the way models assume. They use mental shortcuts, are influenced by framing, and make systematic errors. The field combines psychology and economics to understand how people actually make decisions. It has transformed policy, marketing and finance. The key insight is not that people are irrational but that they are predictably irrational. Their errors follow patterns, and those patterns can be understood and, in some cases, corrected. This has profound implications for how markets work and how governments should design policy.',
      sections: [
        {
          heading: 'The challenge to rational choice',
          body:
            '[[Rational choice theory]] assumes that individuals make decisions by maximising utility given their constraints. It is the foundation of standard economics. [[Behavioural economics]] challenges this by showing that people systematically deviate from rational behaviour. The deviations are not random. They follow patterns that can be predicted and explained by psychology. The field does not reject economics but enriches it. It keeps the focus on incentives and constraints but adds the reality of human cognition. The result is a more accurate and more useful model of behaviour.',
        },
        {
          heading: 'Bounded rationality and heuristics',
          body:
            '[[Bounded rationality]] is the idea that people have limited cognitive capacity and cannot optimise fully. They use [[heuristic]]s, which are mental shortcuts that simplify decision-making. Heuristics are efficient but can lead to systematic errors. Herbert Simon introduced the concept in 1955. He argued that people "satisfice" rather than optimise: they choose the first option that meets their threshold rather than searching for the best. The insight is that rationality is not about perfect calculation but about adaptation to cognitive limits. Heuristics are not mistakes. They are adaptations that work well most of the time but fail in specific contexts.',
        },
        {
          heading: 'Prospect theory and loss aversion',
          body:
            '[[Prospect theory]], developed by Daniel Kahneman and Amos Tversky, describes how people evaluate risk. It has two key features. First, people evaluate outcomes relative to a [[reference point]], not in absolute terms. Second, they are [[loss aversion]]: losses feel about twice as painful as equivalent gains feel pleasurable. This explains why people hold losing investments, why they buy insurance, and why they reject fair gambles. The theory was a major breakthrough because it explained behaviour that standard theory could not. It is the foundation of much of behavioural economics and earned Kahneman a Nobel Prize in 2002.',
        },
        {
          heading: 'Framing and anchoring',
          body:
            'The [[framing effect]] is the influence of how a choice is presented on the decision made. The same information, framed differently, leads to different choices. For example, a medical treatment described as having a 90 percent survival rate is preferred to one described as having a 10 percent mortality rate, even though they are identical. [[Anchoring]] is the tendency to rely too heavily on the first piece of information encountered. It affects negotiations, pricing and estimates. Both effects show that preferences are not stable but are constructed in the moment, depending on context. This challenges the standard assumption that people have well-defined preferences that they simply reveal.',
        },
        {
          heading: 'Nudges and choice architecture',
          body:
            'A [[nudge]] is a small change in the choice environment that influences behaviour without restricting options. [[Choice architecture]] is the design of the environment in which people make decisions. It can influence outcomes without coercion. The concept was popularised by Richard Thaler and Cass Sunstein in their book "Nudge." Examples include placing healthy food at eye level, making organ donation the default, and sending reminders to save. The [[default effect]] is powerful. Nudges are cheap, effective and preserve freedom of choice. They have been adopted by governments worldwide. The philosophy behind them is [[libertarian paternalism]]: governments can help people make better choices without restricting their freedom.',
        },
        {
          heading: 'Time inconsistency and hyperbolic discounting',
          body:
            '[[Time inconsistency]] is the tendency to prefer smaller, sooner rewards over larger, later ones, even when the later ones are better. [[Hyperbolic discounting]] is a model of this behaviour: people discount the future too heavily in the short term. It explains procrastination, undersaving and overeating. The classic example is the person who plans to start a diet tomorrow but never does. The insight is that people have two selves: a planner who wants long-term benefits and a doer who wants immediate gratification. The doer usually wins. Policy responses include commitment devices, automatic enrolment in savings plans, and cooling-off periods for big purchases.',
        },
        {
          heading: 'Worked example: organ donation defaults',
          body:
            'In countries where organ donation is the default (opt-out), donation rates are above 90 percent. In countries where it is not the default (opt-in), rates are below 20 percent. The difference is not due to preferences or culture. It is due to the [[endowment effect]] and [[status quo bias]]: people stick with the pre-selected option. This is one of the most powerful nudges. It shows that small changes in choice architecture can have enormous effects. It also raises ethical questions: is it legitimate for governments to use defaults to steer behaviour? The answer depends on whether the default serves the person\'s true preferences. If most people want to donate but do not get around to opting in, the default helps. If people are indifferent, the default may not reflect their preferences.',
        },
        {
          heading: 'The scarcity mindset',
          body:
            'The [[scarcity mindset]] is the cognitive burden of poverty. When people are poor, they must constantly make trade-offs, which reduces mental bandwidth and leads to worse decisions. This was documented by Sendhil Mullainathan and Eldar Shafir. The implication is that poverty is not just a lack of money but a lack of cognitive resources. Policies that reduce the cognitive burden of poverty, like simplifying forms and automating benefits, can improve outcomes. The insight also explains why the poor make decisions that seem irrational: they are not irrational but overwhelmed. Addressing scarcity requires not just money but also cognitive relief.',
        },
        {
          heading: 'Behavioural finance and market anomalies',
          body:
            'Behavioural finance applies behavioural economics to financial markets. It explains anomalies that standard finance cannot: why bubbles form, why investors hold losing stocks, and why markets are not always efficient. [[Overconfidence]] leads investors to trade too much and take too much risk. [[Confirmation bias]] leads them to ignore warning signs. [[Loss aversion]] leads them to hold losers too long. [[Social proof]] leads to herding. These biases are not just individual quirks. They aggregate to market-level phenomena, like bubbles and crashes. Behavioural finance has changed how we understand markets, but it has not replaced standard finance. It complements it by adding the psychology of market participants.',
        },
        {
          heading: 'Insight: people are not rational, but they are predictable',
          body:
            'The insight of behavioural economics is that people are not rational in the way models assume, but they are predictably irrational. Their errors follow patterns, and those patterns can be understood. This is both humbling and empowering. It is humbling because it shows that we are not the rational agents we think we are. It is empowering because it means that we can design environments that help people make better choices. The challenge is to do this without being manipulative. The line between nudging and manipulation is thin, and behavioural economics does not provide a clear answer. The field has given us powerful tools, but it has also raised profound ethical questions.',
        },
        {
          heading: 'The mistake: behavioural economics proves people are stupid',
          body:
            'The common mistake is to treat behavioural economics as proof that people are stupid. They are not. They are human, with limited cognition and competing goals. Behavioural economics does not show that people are irrational. It shows that rationality is more complex than standard models assume. A second mistake is to assume that nudges can solve all problems. They cannot. Nudges work for small, frequent decisions but not for large, structural ones. A third mistake is to assume that behavioural economics replaces standard economics. It does not. It complements it. Standard economics provides the framework; behavioural economics fills in the psychology.',
        },
        {
          heading: 'What is still argued',
          body:
            'The deepest dispute is about the ethics of nudging. Some argue that nudges are a form of manipulation that undermines autonomy. Others argue that they are a legitimate way to help people make better choices. The debate is not settled. A second dispute is about the size of behavioural effects. Some argue that they are large and transformative. Others argue that they are small and fade over time. The evidence is mixed. A third dispute is about the future of the field. Some argue that behavioural economics will be absorbed into mainstream economics. Others argue that it will remain a distinct field. The debate reflects the broader tension between psychology and economics.',
        },
      ],
      connections: [
        'Labour economics explains why workers do not always maximise earnings.',
        'Public economics explains how nudges can improve policy design.',
        'Development economics explains how poverty affects cognition.',
        'Supply and demand assumes rational behaviour that behavioural economics questions.',
      ],
      uncertainty:
        'The ethics of nudging, the durability of behavioural effects, and how to scale successful interventions are all open questions.',
      career:
        'Policy design, marketing, UX, behavioural finance and public health all depend on this material.',
      sources: [
        {
          label: 'Wikipedia, Behavioural economics',
          url: 'https://en.wikipedia.org/wiki/Behavioral_economics',
        },
        {
          label: 'Wikipedia, Prospect theory',
          url: 'https://en.wikipedia.org/wiki/Prospect_theory',
        },
        {
          label: 'Wikipedia, Nudge theory',
          url: 'https://en.wikipedia.org/wiki/Nudge_theory',
        },
        {
          label: 'Wikipedia, Bounded rationality',
          url: 'https://en.wikipedia.org/wiki/Bounded_rationality',
        },
      ],
    },
  ],
};
