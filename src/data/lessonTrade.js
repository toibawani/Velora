export const ECONOMICS_TRADE = {
  id: 'international-trade',
  title: 'International Trade',
  intro: 'Why countries trade, who gains, who loses, and why the argument never ends.',
  topics: [
    {
      id: 'international-trade',
      title: 'International trade',
      kicker: 'From comparative advantage to deglobalisation: the economics and politics of trade',
      minutes: 24,
      reviewed: false,
      story:
        'In 1950, trade accounted for about 8 percent of global GDP. By 2008, it was over 25 percent. The expansion was the most rapid in human history, and it lifted hundreds of millions of people out of poverty. Then it stalled. The financial crisis of 2008 slowed trade growth, and the pandemic and the war in Ukraine disrupted supply chains. The result is a debate about whether globalisation has peaked. The economics of trade is well understood: countries gain by specialising in what they do best and trading for the rest. The politics is not. Trade creates winners and losers within countries, and the losers are often concentrated and vocal. This lesson covers the theory, the history, the costs, and the open questions.',
      sections: [
        {
          heading: 'Comparative advantage: the foundation',
          body:
            'The theory of [[comparative advantage]] was developed by David Ricardo in 1817. It shows that even if one country is better at producing everything, both countries gain by specialising in what they are relatively better at and trading. The key insight is that trade is determined by opportunity cost, not by absolute productivity. A country has a comparative advantage in a good if it gives up less of other goods to produce it. The theory is one of the oldest and most robust in economics, and it is the basis for the case for free trade. But it rests on assumptions that are often violated: no transport costs, no barriers to trade, and factors of production that move freely within countries but not between them.',
        },
        {
          heading: 'Absolute advantage and the limits of Ricardo',
          body:
            '[[Absolute advantage]] is the ability to produce more of a good with the same resources. Adam Smith introduced it in 1776. It is intuitive but incomplete: it does not explain why trade occurs when one country is better at everything. Comparative advantage does. But Ricardo\'s model is also incomplete. It assumes one factor of production (labour), constant returns to scale, and no transport costs. The [[Heckscher-Ohlin model]] adds capital and land, and predicts that countries export goods that use their abundant factors. The [[Stolper-Samuelson theorem]] shows that trade benefits the abundant factor and harms the scarce factor, creating distributional conflict within countries. These extensions are important because they explain why trade, even when it raises total income, can make some people worse off.',
        },
        {
          heading: 'The gains from trade and their measurement',
          body:
            'The gains from trade come from specialisation and from access to larger markets. Specialisation allows economies of scale: a factory that produces for the world is more efficient than one that produces for a village. Access to larger markets means more variety and lower prices for consumers. The [[terms of trade shock]] can be severe. The [[terms of trade]] measure how much import a unit of export can buy. If the terms of trade improve, a country gets more imports for the same exports. The gains are real but unevenly distributed. Consumers gain from lower prices. Exporters gain from larger markets. Workers in import-competing industries lose from competition. A [[trade surplus]] is not always good. The aggregate gain is positive, but the distribution matters for politics.',
        },
        {
          heading: 'Tariffs, quotas and protectionism',
          body:
            'A [[tariff]] is a tax on imports. It raises the price of imported goods, protecting domestic producers but reducing consumer choice and creating [[deadweight loss]]. A [[quota]] is a limit on the quantity of imports. It has similar effects but generates no government revenue. Both are forms of protectionism. The case for protectionism rests on several arguments: the infant industry argument, the national security argument, and the argument that trade with countries that have lower labour or environmental standards is unfair. The case against rests on the gains from trade and the costs of protection. The [[infant industry argument]] is the most respectable: new industries may need temporary protection to become competitive. But it is hard to implement without capture, and protected industries often remain uncompetitive indefinitely.',
        },
        {
          heading: 'Worked example: the cotton and cloth trade',
          body:
            'Suppose England can produce 100 units of cloth or 50 units of cotton per worker per year. Portugal can produce 90 units of cloth or 80 units of cotton. England has an absolute advantage in both. But England\'s opportunity cost of cloth is 0.5 cotton, while Portugal\'s is 0.89 cotton. England has a comparative advantage in cloth. Portugal\'s opportunity cost of cotton is 1.125 cloth, while England\'s is 2 cloth. Portugal has a comparative advantage in cotton. If England specialises in cloth and Portugal in cotton, both can trade and both gain. The example shows that trade is not about who is better at everything but about who is relatively better at what. It also shows that the gains depend on the [[terms of trade]]: the exchange rate between cloth and cotton must be between the two opportunity costs for both to benefit.',
        },
        {
          heading: 'Exchange rates and the balance of payments',
          body:
            'The [[exchange rate]] is the price of one currency in terms of another. It determines how much foreign goods cost in domestic currency. If the domestic currency appreciates, imports become cheaper and exports become more expensive. The [[balance of payments]] records all economic transactions between a country and the rest of the world. It has two main parts: the [[current account]], which records trade in goods and services, income and transfers, and the [[capital account]], which records investment flows. The balance of payments always balances, by accounting identity. A current account deficit must be financed by a capital account surplus. The [[purchasing power parity]] theory says that exchange rates should adjust so that identical goods cost the same in different countries. It holds in the long run but not the short run, because prices are sticky and capital flows dominate exchange rate movements in the short term.',
        },
        {
          heading: 'Globalisation: the rise and the stall',
          body:
            '[[Globalisation]] is the increasing integration of economies through trade, investment, migration and technology. It accelerated after 1980, driven by containerisation, the internet and the reduction of trade barriers. It lifted hundreds of millions of people out of poverty, especially in China and India. But it also created losers: workers in manufacturing industries in developed countries lost jobs to competition from lower-wage countries. The political backlash produced protectionist policies and a stall in trade growth after 2008. [[Deglobalisation]] is the reversal, driven by geopolitical tension, supply chain concerns and protectionist policies. Whether it is happening is debated. Trade as a share of GDP has plateaued but not fallen sharply. Supply chains are being restructured, with more emphasis on resilience and less on efficiency, but they are not being dismantled.',
        },
        {
          heading: 'The winners and losers of trade',
          body:
            'Trade creates aggregate gains but distributional losses. The [[Stolper-Samuelson theorem]] predicts that trade benefits the abundant factor and harms the scarce factor. In a capital-abundant country like the United States, capital gains and labour loses. In a labour-abundant country like China, labour gains and capital loses. The theorem is a simplification, but the basic insight holds: trade creates winners and losers, and the losers are often concentrated in specific industries and regions. The political challenge is that the gains are diffuse and the losses are concentrated, so the losers are more vocal and more organised. This is why trade policy is politically contentious even when economists agree that free trade raises aggregate income.',
        },
        {
          heading: 'Trade policy and the WTO',
          body:
            'The [[World Trade Organization]] sets rules for global trade and resolves disputes between members. It was founded in 1995, replacing the GATT. Its core principle is most-favoured-nation treatment: all members must be treated equally. It also allows free trade agreements between groups of countries. The [[free trade agreement]] is a key tool. The WTO has been effective at reducing tariffs, which are now low in most developed countries. But it has struggled with non-tariff barriers, subsidies, and the rise of China. The dispute settlement mechanism has been weakened by the United States blocking the appointment of judges. The question of whether the WTO can adapt to a world of geopolitical competition and digital trade is open.',
        },
        {
          heading: 'Development strategies: import substitution and export-led growth',
          body:
            'Developing countries have tried two main strategies. [[Import substitution]] replaces imports with domestic production, often through tariffs and subsidies. It was common in Latin America in the 1950s and 1960s. It protected domestic industries but also created inefficiency and dependence on state support. [[Export-led growth]] focuses on expanding exports. It was used successfully by Japan, South Korea, Taiwan and China. The strategy requires competitive industries, open markets and investment in education and infrastructure. The debate between the two strategies is not settled, and the right choice depends on the country\'s circumstances. But the evidence favours export-led growth for countries that can compete globally.',
        },
        {
          heading: 'Insight: why trade is never just economics',
          body:
            'Trade is never just economics because it involves sovereignty, security and identity. A country that depends on another for critical goods, like energy or semiconductors, is vulnerable. A country that loses manufacturing jobs to trade faces social and political disruption. A country that opens its markets to foreign competition changes its culture and its distribution of power. The insight is that trade policy is not a technical question of maximising efficiency. It is a political question about what kind of economy and society a country wants. Economists can show the gains from trade, but they cannot decide how to distribute them or whether the gains are worth the costs. That is a question for politics, and it is why the trade debate never ends.',
        },
        {
          heading: 'Worked example: a tariff on steel',
          body:
            'Suppose a country imposes a 25 percent tariff on imported steel. The domestic price of steel rises. Domestic steel producers gain: they sell more at a higher price. Domestic steel consumers, such as car makers, lose: they pay more for steel. The government gains tariff revenue. But there is a deadweight loss: some transactions that would have benefited both buyer and seller no longer happen. The tariff also invites retaliation: other countries may impose tariffs on this country\'s exports. The result can be a trade war, in which everyone is worse off. The example shows that tariffs have concentrated benefits and diffuse costs, which is why they are politically popular despite being economically costly.',
        },
        {
          heading: 'The mistake: trade deficits are bad',
          body:
            'The common mistake is to treat a [[trade deficit]] as a sign of economic weakness. A trade deficit means a country imports more than it exports. It is not necessarily bad. It can reflect strong domestic demand, investment inflows, or a country\'s role as a consumer of last resort. The United States has run trade deficits for decades and remains the world\'s largest economy. The deficit is financed by capital inflows, which reflect confidence in the US economy. A second mistake is to assume that trade always benefits everyone. It does not. It benefits consumers and exporters but harms workers in import-competing industries. The aggregate gain is positive, but the distribution matters. A third mistake is to assume that free trade is the same as fair trade. Free trade means no barriers. Fair trade means equal rules. The two are not the same, and the gap between them is where much of the trade debate lives.',
        },
        {
          heading: 'What is still argued',
          body:
            'The deepest dispute is about the future of globalisation. Some argue that the era of globalisation is ending, driven by geopolitical competition and supply chain concerns. Others argue that it is evolving, not ending, with more regional trade and more emphasis on resilience. The evidence is mixed. A second dispute is about the role of the state. Some argue that governments should actively shape trade policy to protect workers and industries. Others argue that markets should determine trade patterns. The debate is not settled, and the answer depends on the country and the industry. A third dispute is about China. Its rise has changed the global trading system, and the question of how to integrate it, or whether to, is the central trade policy question of the twenty-first century.',
        },
      ],
      connections: [
        'Supply and demand is the microeconomic machinery that underlies trade.',
        'Money and banking explains how capital flows affect exchange rates.',
        'Inflation explains how exchange rate movements affect domestic prices.',
        'Geography explains why some countries trade more than others.',
      ],
      uncertainty:
        'Whether globalisation is ending or evolving, how to manage the rise of China, and how to compensate the losers from trade are all open questions.',
      career:
        'Trade policy, international business, diplomacy, logistics and development economics all depend on this material.',
      sources: [
        {
          label: 'Wikipedia, Comparative advantage',
          url: 'https://en.wikipedia.org/wiki/Comparative_advantage',
        },
        {
          label: 'Wikipedia, International trade',
          url: 'https://en.wikipedia.org/wiki/International_trade',
        },
        {
          label: 'Wikipedia, Globalization',
          url: 'https://en.wikipedia.org/wiki/Globalization',
        },
        {
          label: 'Wikipedia, World Trade Organization',
          url: 'https://en.wikipedia.org/wiki/World_Trade_Organization',
        },
      ],
    },
  ],
};
