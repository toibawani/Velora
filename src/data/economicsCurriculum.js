/**
 * Economics lessons.
 *
 * Inflation first, because it is the economic number a person feels in a shop
 * and the one most often explained with a metaphor instead of a mechanism.
 */
export const ECONOMICS_CURRICULUM = {
  title: 'Economics',
  modules: [
    {
      id: 'money-and-prices',
      title: 'Money & Prices',
      intro: 'What money does, and what happens when its value moves.',
      topics: [
        {
          id: 'inflation',
          title: 'Inflation',
          kicker: 'Why the same note buys less, and who decides how much less',
          minutes: 15,
          reviewed: false,
          story:
            'In June 2022 the price of a basket of goods in the United States was 9.1 percent higher than a year earlier. It was the fastest annual rise since 1981, and it changed the political weather in a way that no single speech could have. A year later the same measure was near 3 percent. Nothing in the shops had been rebuilt. The same economy, roughly the same people and the same factories, produced a number that doubled and then halved. [[inflation|Inflation]] is a rate, not a price, and that difference is where most confusion starts. A loaf that costs more is not inflation. Inflation is the ongoing change in the level of prices, and the level is an average across things nobody buys in the same proportions.',
          sections: [
            {
              heading: 'How the number is made',
              body:
                'Statisticians choose a basket of goods and services that represents what a typical household buys, price it every month, and weight each item by its share of spending. The result is a consumer price index. The annual inflation rate is the percentage change in that index from the same month a year earlier. This design has consequences. If the price of something you buy every week rises and the price of something you buy rarely falls, your personal rate can be much higher than the official one. If housing is measured by rents rather than house prices, a boom in prices takes years to show up. None of this is a conspiracy. It is a measurement decision, and every measure of a large system has them. The useful response is to ask which basket and which weights, not to assume the number is either perfect or fake.',
            },
            {
              heading: 'Three sources, and an argument about their sizes',
              body:
                'Economists usually describe inflation as coming from three places, though they disagree about how much each one matters at any moment. The first is demand: if people and governments spend more while the supply of goods cannot rise as fast, prices are bid up. The second is [[supply|supply and demand]]: if an input becomes scarce or expensive, the cost passes along the chain. An oil shock is the standard example, and the 1970s are the standard case study. The third is expectations: if workers and firms believe prices will rise, they ask for higher wages and set higher prices, and the belief can become the cause. These three interact. A supply shock can raise expectations, which then keep inflation going after the shock has passed. That is why central banks care about surveys of expected inflation as much as about the current rate.',
            },
            {
              heading: 'The instrument: the interest rate',
              body:
                'A central bank cannot set prices. It can set the [[interest rate]] at which it lends to commercial banks, and that rate spreads through the economy. Raise it and mortgages, car loans and business borrowing become more expensive. Households spend less, firms invest less, demand cools, and the pressure on prices eases. Lower it and the opposite happens. The mechanism has a lag: the change affects spending over months, and inflation over a year or more, which is why central banks are always steering by looking in the rear-view mirror. It also has side effects. Higher rates slow investment and can raise unemployment. That trade-off is the reason a central banker\'s job is described as taking away the punch bowl just as the party gets going, a line attributed to William McChesney Martin in the 1950s.',
            },
            {
              heading: 'The Volcker shock',
              body:
                'In 1979 the United States had inflation near 14 percent and a new Federal Reserve chair, Paul Volcker. He raised the policy rate sharply: the monthly average peaked at 19.1 percent in June 1981 and the daily effective rate reached 22.36 percent on 22 July 1981. The 30-year mortgage rate peaked at 18.63 percent in October of that year. Inflation fell, and so did output. Unemployment reached 10.8 percent in November and December 1982, the highest of the post-war period. Volcker was widely blamed at the time and is widely credited afterwards, which is a good illustration of how the judgement of a policy depends on the window you look through. The episode is used to argue two opposite things: that only a severe recession can break expectations once they are set, and that a central bank should never let expectations get that far. Both are consistent with what happened, and the data cannot choose between them. That is a fair description of a lot of macroeconomics.',
            },
            {
              heading: 'Worked example: a wage and a price',
              body:
                'Suppose a bakery sells 1,000 loaves a week at 2 dollars, and its costs are 1,200 dollars a week in flour, rent and wages. Its margin is 800 dollars. Flour rises 20 percent and accounts for 400 dollars of the costs, so costs rise by 80 dollars. If the baker keeps the price, profit falls to 720. If the baker raises the price to 2.10, the same 1,000 loaves bring 2,100, and profit returns to about 820, but some customers may buy less. Now suppose every bakery faces the same rise and all raise prices by 5 percent. Their customers see higher prices everywhere. Workers ask for higher wages to keep up, and if they get them, the baker\'s costs rise again. That is the wage-price spiral in miniature, and the important point is that no single actor caused it. Each was responding rationally to the last move. Inflation of this kind is a coordination problem, which is why expectations and credibility matter more than any one price.',
            },
            {
              heading: 'The mistake: inflation is not one price going up',
              body:
                'A common mistake is to point at one expensive thing, usually fuel or housing, and call it inflation. If fuel doubles and everything else stays flat, the index rises and then stops rising. Inflation is the continuing rate of change, so a one-off jump changes the level, not the rate, after the first year. The second mistake is to treat inflation as a simple moral failure, either of greedy firms or of spendthrift governments. Both can contribute. Neither is a complete account, and a story that names one villain cannot explain why inflation was low for a decade when the same firms and governments were present. The third mistake is to confuse inflation with the cost of living. Inflation can be zero while housing is unaffordable, because affordability is about income and supply, not only about the rate of change.',
            },
            {
              heading: 'Who is hurt, and who is not',
              body:
                'Inflation is not a uniform tax. A borrower with a fixed-rate mortgage benefits, because the debt is repaid in money that is worth less. A saver on a fixed income loses. A firm with pricing power can raise prices faster than its costs. A worker without bargaining power cannot. This distribution is why the same inflation number can be experienced as a crisis by one household and a manageable inconvenience by another, and why the political reaction is often sharper than the economic size would suggest. It also explains why central banks talk about credibility: if people believe the bank will bring inflation down, expectations fall sooner, and the recession needed to do it is shorter. If they do not, the same policy costs more.',
            },
            {
              heading: 'What is still argued',
              body:
                'The deepest dispute is about the relative weight of money, demand and supply. Monetarists, following Milton Friedman, argue that inflation is always and everywhere a monetary phenomenon, meaning too much money chasing too few goods. Others point to the 2008 to 2020 period, when central banks created enormous amounts of money and inflation stayed low, as evidence that the link is looser than the slogan suggests. The 2021 to 2023 episode revived the argument without settling it, because supply chains, fiscal spending and energy prices all moved at once. A second dispute is about the target. Most central banks aim at 2 percent, a number adopted by New Zealand in 1990 and copied widely, but there is no theorem that says 2 is right. Whether a slightly higher target would make future recessions shallower is a serious proposal with serious critics, and the answer depends on assumptions nobody can test until it is tried.',
            },
          ],
          connections: [
            'Supply and demand is the microeconomic machinery that sits under the aggregate story.',
            'History is where the extreme cases live, and the 1923 German hyperinflation is a lesson in what happens when a state prints to pay its bills.',
            'Statistics is the discipline that decides what the inflation number actually measures.',
          ],
          uncertainty:
            'How much of any inflation episode is demand, supply or expectations is argued after the fact and rarely agreed. Whether the 2 percent target is the right one is a live policy question, not a settled result.',
          career:
            'Central banking, public finance, journalism and any business that sets prices or wages for a living all use this material, usually under time pressure.',
          sources: [
            {
              label: 'US Bureau of Labor Statistics, Consumer Price Index (method and data)',
              url: 'https://www.bls.gov/cpi/',
            },
            {
              label: 'Wikipedia, Inflation (causes, measurement and the 2021-2023 episode)',
              url: 'https://en.wikipedia.org/wiki/Inflation',
            },
            {
              label: 'Federal Reserve History, Paul Volcker and the disinflation of 1979-1982',
              url: 'https://www.federalreservehistory.org/people/paul-a-volcker',
            },
          ],
        },
      ],
    },
  ],
};
