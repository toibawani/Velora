export const ECONOMICS_PUBLIC = {
  id: 'public-economics',
  title: 'Public Economics',
  intro: 'How governments raise and spend money, and what it costs.',
  topics: [
    {
      id: 'public-economics',
      title: 'Public economics',
      kicker: 'From tax incidence to the welfare state: the economics of government',
      minutes: 24,
      reviewed: false,
      story:
        'The [[deficit]] matters. Governments in developed countries spend about 40 percent of GDP. They tax, borrow and spend on defence, health, education, pensions and welfare. Public economics studies how governments should raise and spend this money. The questions are old and still contested: how much should the government do? How should it pay for it? Who bears the burden? The field combines efficiency, which is about maximising total welfare, and equity, which is about fairness. The two often conflict. A policy that maximises efficiency may be unfair. A policy that is fair may be inefficient. Public economics provides the tools to analyse these trade-offs, even if it cannot resolve them.',
      sections: [
        {
          heading: 'What public economics studies',
          body:
            '[[Public economics]] is the study of government taxation, spending and debt. It asks how governments should raise and spend money. The field covers tax design, public goods, externalities, social insurance and the welfare state. The starting point is market failure: markets do not always produce efficient outcomes. When there are [[public good]]s, [[externality|externalities]] or information asymmetries, government intervention can improve outcomes. But government intervention also has costs: taxes distort behaviour, and governments can fail too. Public economics weighs the costs and benefits of intervention.',
        },
        {
          heading: 'Taxation and its burden',
          body:
            'Taxes raise revenue but also distort behaviour. A tax on labour reduces the incentive to work. A tax on capital reduces investment. The [[deadweight loss]] is the loss of efficiency beyond the revenue raised. The size of the deadweight loss depends on how responsive behaviour is to the tax. [[Tax incidence]] studies who actually bears the burden. It is not always the person who pays the tax. A tax on employers may be passed to workers through lower wages. A tax on corporations may be passed to consumers through higher prices. Understanding incidence is essential for designing fair and efficient taxes.',
        },
        {
          heading: 'Progressive, regressive and flat taxes',
          body:
            'A [[progressive tax]] is one where the rate rises with income. It reduces inequality but may reduce incentives to work. A [[regressive tax]] is one where the rate falls with income. Sales taxes and excise duties are often regressive. A flat tax applies the same rate to all incomes. The choice between them involves a trade-off between equity and efficiency. Most developed countries have progressive income taxes and regressive consumption taxes, which partly offset each other. The [[value added tax]] is a consumption tax levied at each stage of production. It is efficient but regressive unless exemptions are used for necessities.',
        },
        {
          heading: 'The Laffer curve and tax rates',
          body:
            'The [[Laffer curve]] is the idea that there is an optimal tax rate that maximises revenue. At a zero rate, revenue is zero. At a 100 percent rate, revenue is also zero, because no one works. Between the two, there is a rate that maximises revenue. The curve is a useful conceptual tool but it is hard to estimate in practice. The optimal rate depends on how responsive behaviour is to taxes. For most taxes in most countries, the current rate is below the peak, so raising rates would raise revenue. But for some taxes, like top income tax rates, the rate may be near the peak. The debate about where the peak lies is one of the most contested in public economics.',
        },
        {
          heading: 'Public goods and market failure',
          body:
            'A [[public good]] is non-excludable and non-rivalrous: once it is provided, no one can be excluded, and one person\'s use does not reduce another\'s. National defence, clean air and basic research are examples. Markets underprovide public goods because providers cannot charge users. Government provision is the solution, funded by taxes. But government provision has its own problems: governments may not know what people want, and political processes may lead to over- or under-provision. [[Cost-benefit analysis]] is a method for evaluating public goods by comparing costs and benefits. It is widely used but has limits, especially for goods that are hard to value, like human life or environmental quality.',
        },
        {
          heading: 'Externalities and their correction',
          body:
            'An [[externality]] is a cost or benefit that affects a third party not involved in a transaction. Pollution is a negative externality: the producer does not bear the full cost. Education is a positive externality: society benefits beyond the individual. Externalities cause markets to produce too much of harmful goods and too little of beneficial ones. The solutions are taxes on negative externalities (Pigouvian taxes), subsidies for positive externalities, and regulation. The choice between them depends on the context. Taxes are efficient but require information. Regulation is simpler but may be less efficient. The Coase theorem says that if property rights are well-defined and transaction costs are low, parties can negotiate a solution without government intervention. But in practice, transaction costs are often high.',
        },
        {
          heading: 'Fiscal policy and the business cycle',
          body:
            '[[Fiscal policy]] is the use of government spending and taxation to influence the economy. In a recession, governments can increase spending or cut taxes to boost demand. In a boom, they can do the opposite to prevent inflation. The [[fiscal multiplier]] measures how much GDP increases for each unit of government spending. It is larger in recessions and when interest rates are low. [[Austerity]] is the policy of cutting spending to reduce deficits. It can restore confidence but may deepen recessions. The debate about [[tax evasion]] and [[tax avoidance]] is ongoing. The debate about fiscal policy is one of the oldest in economics. Keynesians argue that governments should actively manage demand. Monetarists and fiscal conservatives argue that governments should balance budgets and let markets adjust. The evidence supports active fiscal policy in deep recessions but not in normal times.',
        },
        {
          heading: 'Government debt and sustainability',
          body:
            '[[Government debt]] is the total amount a government owes. It is the accumulation of past deficits. High debt can be sustainable or dangerous depending on growth and interest rates. [[Debt sustainability]] is the condition where a government can service its debt without defaulting. It depends on the growth rate, the interest rate and the primary balance (revenue minus spending excluding interest). If growth exceeds the interest rate, debt can be sustainable even with modest deficits. If interest exceeds growth, debt becomes explosive. [[Crowding out]] is the reduction in private investment caused by government borrowing, which raises interest rates. It is a risk of high debt but not an inevitability.',
        },
        {
          heading: 'Social insurance and the welfare state',
          body:
            '[[Social insurance]] protects people against risks like unemployment, illness and old age. [[Welfare state]]s provide these protections, along with health care and education. They reduce poverty and inequality but require high taxes. The design of social insurance involves trade-offs. Generous benefits reduce poverty but may reduce the incentive to work. Targeted benefits are cheaper but create poverty traps and stigma. Universal benefits are expensive but avoid these problems. The [[universal basic income]] is a regular payment to every citizen, regardless of income or work status. It is debated as a response to automation and as a simplification of the welfare state. The evidence from experiments is mixed: it reduces poverty and stress but may reduce work effort.',
        },
        {
          heading: 'Worked example: a carbon tax',
          body:
            'Suppose a government imposes a carbon tax of 50 dollars per tonne of CO2. The price of petrol and electricity rises. Consumers and firms reduce their emissions. The government raises revenue, which can be used to cut other taxes or fund green investment. The tax corrects the negative externality of carbon emissions. But it also has costs: it raises energy prices, which hurts the poor disproportionately. The design of the tax matters: a higher rate reduces emissions more but costs more. The revenue can be used to compensate the poor through rebates. The example shows that correcting externalities is not just about efficiency but also about distribution, and that policy design must account for both.',
        },
        {
          heading: 'Insight: government is not a household',
          body:
            'The insight of public economics is that the government is not a household. A household must balance its budget. A government can run deficits because it can tax and borrow over long time horizons. The government\'s budget constraint is not a fixed limit but a relationship between revenue, spending, growth and interest rates. This does not mean that debt does not matter. It means that the right question is not whether the government should balance its budget but whether its spending is productive and its debt is sustainable. The mistake of treating government like a household leads to bad policy: cutting spending in a recession, which deepens the recession, or refusing to invest in infrastructure, which lowers future growth.',
        },
        {
          heading: 'The mistake: taxes are theft',
          body:
            'The common mistake is to treat taxes as pure extraction. Taxes are the price of civilisation: they fund the institutions, infrastructure and services that make a modern economy possible. Without taxes, there would be no courts, no roads, no defence and no social insurance. A second mistake is to assume that all government spending is wasteful. Some is, but much is not. The question is not whether to spend but how much and on what. A third mistake is to assume that the rich pay all the taxes. In most countries, the tax system is less progressive than it appears, because consumption taxes and payroll taxes are regressive. Understanding who pays what is essential for informed debate.',
        },
        {
          heading: 'What is still argued',
          body:
            'The deepest dispute is about the size of government. Some argue that government should be small and that markets should provide most goods and services. Others argue that government should be large and provide a broad range of services. The debate is not settled, and the answer depends on values as much as economics. A second dispute is about taxation. Some argue for lower taxes to encourage work and investment. Others argue for higher taxes on the rich to fund public services and reduce inequality. The debate is ongoing. A third dispute is about the welfare state. Some argue that it creates dependency and reduces incentives. Others argue that it is essential for social cohesion and human dignity. The debate is one of the most important in politics.',
        },
      ],
      connections: [
        'Supply and demand explains how taxes affect market outcomes.',
        'Money and banking explains how government debt is financed.',
        'Development economics explains why welfare states differ between countries.',
        'Inequality connects to progressive taxation and redistribution.',
      ],
      uncertainty:
        'The optimal size of government, the right level of taxation, and how to design sustainable welfare states are all open questions.',
      career:
        'Public policy, tax advisory, government, think tanks and NGOs all depend on this material.',
      sources: [
        {
          label: 'Wikipedia, Public economics',
          url: 'https://en.wikipedia.org/wiki/Public_economics',
        },
        {
          label: 'Wikipedia, Fiscal policy',
          url: 'https://en.wikipedia.org/wiki/Fiscal_policy',
        },
        {
          label: 'Wikipedia, Public good',
          url: 'https://en.wikipedia.org/wiki/Public_good',
        },
        {
          label: 'Wikipedia, Welfare state',
          url: 'https://en.wikipedia.org/wiki/Welfare_state',
        },
      ],
    },
  ],
};
