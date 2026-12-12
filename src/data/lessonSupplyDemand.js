export const ECONOMICS_SUPPLY_DEMAND = {
  id: 'supply-and-demand',
  title: 'Supply & Demand',
  intro: 'The most famous diagram in economics, and the machinery it hides.',
  topics: [
    {
      id: 'supply-and-demand',
      title: 'Supply and demand',
      kicker: 'How prices are set, why they move, and what markets get right and wrong',
      minutes: 24,
      reviewed: false,
      story:
        'Every morning, in every city, millions of people decide what to buy and millions of firms decide what to sell. Nobody coordinates them. There is no central plan. Yet the price of bread is roughly stable, the price of strawberries rises in winter, and the price of oil responds to wars on the other side of the world within hours. The mechanism that produces this coordination is [[supply and demand]], and it is the first thing an economics student learns and the last thing a working economist stops using. The idea is simple: buyers want lower prices, sellers want higher prices, and the price that clears the market is where the two sides meet. But the simplicity is deceptive. Behind the diagram is a set of assumptions about information, competition and rationality that hold in some markets and fail in others, and the failures are where most of the interesting economics lives. This lesson takes the diagram apart, shows how it works, where it breaks, and what happens when it breaks.',
      sections: [
        {
          heading: 'The law of demand',
          body:
            'The [[law of demand]] states that, all else being equal, as the price of a good rises, the quantity demanded falls. The reason is not that people are stubborn. It is that a higher price makes the good relatively more expensive compared to alternatives, and it reduces the real income of buyers. The demand curve slopes downward, and [[marginal utility]] falls as consumption rises. The amount by which quantity responds to price is called the [[elasticity]] of demand. If a small price change causes a large change in quantity, demand is elastic. If quantity barely changes, demand is inelastic. Necessities like insulin tend to be inelastic. Luxuries like restaurant meals tend to be elastic. The elasticity also depends on the time horizon: in the short run, consumers cannot easily change their habits, so demand is inelastic. In the long run, they can switch to alternatives, so demand becomes more elastic. This is why a tax on petrol raises revenue immediately but may lose revenue over time as drivers switch to electric cars.',
        },
        {
          heading: 'The law of supply',
          body:
            'The [[law of supply]] states that, all else being equal, as the price of a good rises, the quantity supplied rises. The reason is that higher prices make production more profitable, and firms respond by producing more. The supply curve slopes upward. The [[marginal cost]] of production is the key concept: a firm will produce an additional unit only if the price covers the cost of making it. As production increases, marginal cost usually rises, because the firm must use less efficient resources. The supply curve is therefore the marginal cost curve. The elasticity of supply depends on how quickly firms can adjust production. In agriculture, supply is inelastic in the short run because crops take time to grow. In manufacturing, supply is more elastic because firms can add shifts or open new lines.',
        },
        {
          heading: 'Market equilibrium',
          body:
            '[[Market equilibrium]] is the price at which the quantity demanded equals the quantity supplied. At this price, there is no [[shortage]] and no [[surplus]]. The market clears. If the price is too high, producers make more than consumers want, and the surplus pushes the price down. If the price is too low, consumers want more than producers make, and the shortage pushes the price up. The adjustment is not instantaneous. Prices are sticky in the short run, especially in labour and housing markets, so shortages and surpluses can persist. But the tendency is toward equilibrium, and the speed of adjustment depends on how flexible prices are. The [[opportunity cost]] of choosing one market outcome over another is real. The equilibrium price is not necessarily fair or just. It is simply the price that balances supply and demand. Whether that balance is desirable is a question for policy, not for the market.',
        },
        {
          heading: 'Consumer and producer surplus',
          body:
            'The benefit that consumers receive from a market is measured by [[consumer surplus]]: the difference between what they are willing to pay and what they actually pay. The benefit to producers is [[producer surplus]]: the difference between the price they receive and the minimum they would accept. Together, these surpluses measure the total gains from trade. The equilibrium maximises the sum of consumer and producer surplus, which is why economists say that markets are efficient. But efficiency is not the same as fairness. A market can be efficient and still produce outcomes that most people consider unjust. The distribution of surplus between consumers and producers depends on elasticity: the side of the market that is less elastic gets less surplus and more of the price.',
        },
        {
          heading: 'Worked example: a tax on cigarettes',
          body:
            'Suppose the market for cigarettes is in equilibrium at 5 dollars a pack, with 10 million packs sold per week. The government imposes a tax of 2 dollars per pack. The tax drives a wedge between the price consumers pay and the price producers receive. If demand is inelastic and supply is elastic, consumers bear most of the tax: the price rises to nearly 7 dollars, and quantity falls slightly. If demand is elastic and supply is inelastic, producers bear most of the tax: the price rises only slightly, and quantity falls sharply. The tax also creates a [[deadweight loss]]: the transactions that no longer happen because the tax made them unprofitable. The size of the deadweight loss depends on elasticity. The more elastic either side of the market, the larger the deadweight loss. This is why taxes on goods with inelastic demand, like cigarettes and petrol, raise more revenue with less deadweight loss, but they also place a heavier burden on consumers who cannot easily reduce consumption.',
        },
        {
          heading: 'Price controls: ceilings and floors',
          body:
            'A [[price ceiling]] is a legal maximum price. If set above the equilibrium, it has no effect. If set below, it creates a shortage: consumers want more than producers are willing to supply at that price. Rent control is the standard example. It benefits tenants who keep their apartments but hurts those who cannot find one, and it reduces the incentive to build new housing. A [[price floor]] is a legal minimum price. If set below the equilibrium, it has no effect. If set above, it creates a surplus: producers make more than consumers want to buy. The minimum wage is the standard example. It raises wages for workers who keep their jobs but may reduce employment if set above the market-clearing wage. Both price controls are well-intentioned, and both have unintended consequences that economists spend a lot of time explaining. The lesson is not that price controls are always wrong. It is that they have costs that are often larger than their benefits, and that the costs fall on people who are not the intended beneficiaries.',
        },
        {
          heading: 'Externalities and market failure',
          body:
            'Markets fail when the price does not reflect the full cost or benefit of a transaction. A negative [[externalities]], like pollution, means that the cost to society is greater than the cost to the producer, so the market produces too much. A positive externality, like vaccination, means that the benefit to society is greater than the benefit to the consumer, so the market produces too little. [[Public goods]], which are non-excludable and non-rivalrous, cannot be provided by markets at all because there is no way to charge users. National defence, clean air and basic research are public goods. The standard solutions are taxes on negative externalities (a carbon tax), subsidies for positive externalities (vaccine subsidies), and direct government provision for public goods. The challenge is measuring the externality accurately enough to set the tax or subsidy at the right level. In practice, the measurement is often imprecise, and the policy is a compromise between efficiency and feasibility.',
        },
        {
          heading: 'Market power: monopoly and oligopoly',
          body:
            'In [[perfect competition]], no firm has market power. In a [[monopoly]], a single firm controls the market and sets price above marginal cost, creating deadweight loss. In an [[oligopoly]], a few firms dominate, and their behaviour depends on whether they compete or collude. The monopolist maximises profit by producing where marginal revenue equals marginal cost, then charging the price that consumers are willing to pay for that quantity. The result is a higher price and lower quantity than in competition. The monopolist also has an incentive to price discriminate: charge different prices to different customers based on their willingness to pay. [[Price discrimination]] can increase output and reduce deadweight loss, but it can also be used to extract more surplus from consumers. The policy response to monopoly is antitrust law, which aims to prevent or break up monopolies and to prevent collusion. The challenge is that some monopolies are natural, arising from economies of scale, and breaking them up can raise costs. Utilities and railways are examples where regulation, rather than break-up, is the standard approach.',
        },
        {
          heading: 'Elasticity and its applications',
          body:
            'Elasticity is the most useful tool in applied microeconomics. The price elasticity of demand tells a firm how much it can raise prices without losing too many customers. It tells a government how much revenue a tax will raise. It tells a central bank how sensitive consumption is to interest rate changes. The cross-price elasticity tells how much demand for one good changes when the price of another good changes: a positive value means the goods are substitutes, a negative value means they are complements. The income elasticity tells how demand changes with income: a positive value means the good is normal, a negative value means it is inferior. These measures are estimated from data, and the estimates are imperfect. But they are far better than guessing, and they are the foundation of evidence-based policy.',
        },
        {
          heading: 'Insight: why markets are both powerful and incomplete',
          body:
            'Markets are powerful because they aggregate information that no single person possesses. The price of wheat reflects the weather in Ukraine, the cost of fuel in Argentina and the demand for bread in Egypt, all without anyone knowing all three. This is Hayek\'s insight, and it is why planned economies failed: no central planner could gather and process that information. But markets are incomplete because they only price what can be bought and sold. They do not price clean air, social cohesion or the future. They do not account for power imbalances between buyers and sellers. They do not ensure that the gains from trade are distributed fairly. The insight is that markets are a tool, not a religion. They are very good at some things and very bad at others, and the art of economic policy is knowing which is which. The mistake is to treat the market as either always right or always wrong. It is neither. It is a mechanism that produces efficient outcomes under certain conditions, and those conditions are not always met.',
        },
        {
          heading: 'The mistake: price equals value',
          body:
            'The common mistake is to assume that the price of something reflects its true value. Price reflects scarcity and demand, not value in any moral sense. Water is essential for life but cheap because it is abundant. Diamonds are not essential but expensive because they are scarce. The mistake matters because it leads people to argue that markets are unfair when they produce low prices for essential goods, or that high prices are justified because the good is valuable. Neither follows. A second mistake is to assume that supply and demand always reach equilibrium. In practice, prices are sticky, information is imperfect, and adjustment takes time. Markets can be stuck in disequilibrium for long periods, especially in labour and housing markets. A third mistake is to ignore the role of power. In theory, supply and demand determine prices. In practice, firms with market power set prices, workers with weak bargaining power accept low wages, and the outcome reflects power as much as scarcity.',
        },
        {
          heading: 'Worked example: rent control in a city',
          body:
            'A city has 100,000 rental apartments. At the market price of 1,500 dollars a month, all are occupied. The city imposes rent control at 1,000 dollars a month. At that price, 120,000 families want apartments but only 80,000 landlords are willing to supply them. A shortage of 40,000 apartments results. The shortage is allocated by queuing, connections or discrimination rather than by price. Landlords reduce maintenance, convert apartments to condos, or leave them vacant. New construction falls because the return is too low. Over time, the housing stock deteriorates and shrinks. The intended beneficiaries, low-income renters, are helped in the short run if they keep their apartment, but hurt in the long run as the supply shrinks. The example shows that price controls have dynamic effects that are often larger than their static effects, and that the long-run supply response can undermine the policy.',
        },
        {
          heading: 'What is still argued',
          body:
            'The deepest dispute is about the scope of markets. Libertarians argue that markets should be allowed to operate freely in almost all domains. Social democrats argue that markets should be regulated and supplemented by public provision in health, education and housing. The disagreement is not about whether markets work but about where they should apply. A second dispute is about market power. Some economists argue that monopoly is rare and self-correcting, because high profits attract entry. Others argue that network effects, patents and data advantages create durable monopolies that require regulation. The evidence from the technology sector supports the second view. A third dispute is about behavioural economics. The standard model assumes rational, self-interested actors. Behavioural economists show that people are systematically irrational in predictable ways. The question is whether these deviations matter for aggregate outcomes or whether they cancel out. The evidence is mixed, and the debate continues.',
        },
      ],
      connections: [
        'Inflation is the macroeconomic counterpart to the microeconomic price movements described here.',
        'Money and banking explains how the money supply affects demand and hence prices.',
        'International trade extends supply and demand to the global level.',
        'Statistics is the tool used to estimate elasticities and test market models.',
      ],
      uncertainty:
        'How quickly markets adjust, how much market power exists in practice, and how important behavioural deviations are for aggregate outcomes are all actively researched and not settled.',
      career:
        'Consulting, finance, policy analysis, business strategy and any role that involves pricing, market entry or regulation use this material daily.',
      sources: [
        {
          label: 'Wikipedia, Supply and demand',
          url: 'https://en.wikipedia.org/wiki/Supply_and_demand',
        },
        {
          label: 'Wikipedia, Price elasticity of demand',
          url: 'https://en.wikipedia.org/wiki/Price_elasticity_of_demand',
        },
        {
          label: 'Wikipedia, Market failure',
          url: 'https://en.wikipedia.org/wiki/Market_failure',
        },
        {
          label: 'Wikipedia, Externality',
          url: 'https://en.wikipedia.org/wiki/Externality',
        },
      ],
    },
  ],
};
