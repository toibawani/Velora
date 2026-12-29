import { ECONOMICS_BEHAVIOURAL } from './lessonBehavioural';
import { ECONOMICS_PUBLIC } from './lessonPublic';
import { ECONOMICS_LABOUR } from './lessonLabour';
import { ECONOMICS_DEVELOPMENT } from './lessonDevelopment';
import { ECONOMICS_TRADE } from './lessonTrade';
import { ECONOMICS_MONEY_BANKING } from './lessonMoneyBanking';
import { ECONOMICS_SUPPLY_DEMAND } from './lessonSupplyDemand';
import { ECONOMICS_GENUINE } from './lessonEconomicsGenuine';
import { ECONOMICS_GENUINE2 } from './lessonEconomicsGenuine2';
import { ECONOMICS_GENUINE3 } from './lessonEconomicsGenuine3';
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
          kicker: 'Why the same note buys less, who decides how much less, and why the answer is still argued',
          minutes: 24,
          reviewed: false,
          story:
            'In June 2022 the price of a basket of goods in the United States was 9.1 percent higher than a year earlier. It was the fastest annual rise since 1981, and it changed the political weather in a way that no single speech could have. A year later the same measure was near 3 percent. Nothing in the shops had been rebuilt. The same economy, roughly the same people and the same factories, produced a number that doubled and then halved. [[inflation|Inflation]] is a rate, not a price, and that difference is where most confusion starts. A loaf that costs more is not inflation. Inflation is the ongoing change in the level of prices, and the level is an average across things nobody buys in the same proportions. To understand inflation you have to understand three things at once: how the number is made, what causes it, and who is hurt by it. Each of those is harder than it looks, and the three interact in ways that make inflation one of the most studied and least settled subjects in economics.',
          sections: [
            {
              heading: 'How the number is made',
              body:
                'Statisticians choose a basket of goods and services that represents what a typical household buys, price it every month, and weight each item by its share of spending. The result is a [[consumer price index]]. The annual inflation rate is the percentage change in that index from the same month a year earlier. This design has consequences. If the price of something you buy every week rises and the price of something you buy rarely falls, your personal rate can be much higher than the official one. If housing is measured by rents rather than house prices, a boom in prices takes years to show up. None of this is a conspiracy. It is a measurement decision, and every measure of a large system has them. The useful response is to ask which basket and which weights, not to assume the number is either perfect or fake. The [[producer price index]] measures prices at the factory gate and often leads consumer prices, because cost changes pass through the supply chain with a lag. Central banks watch both, and the gap between them tells them whether inflation is coming from the cost side or the demand side.',
            },
            {
              heading: 'Three sources, and an argument about their sizes',
              body:
                '[[supply and demand]] sets the price. Economists usually describe inflation as coming from three places, though they disagree about how much each one matters at any moment. The first is demand: if people and governments spend more while the supply of goods cannot rise as fast, prices are bid up. This is [[demand-pull inflation]]. The second is supply: if an input becomes scarce or expensive, the cost passes along the chain. An oil shock is the standard example, and the 1970s are the standard case study. This is [[cost-push inflation]]. The third is expectations: if workers and firms believe prices will rise, they ask for higher wages and set higher prices, and the belief can become the cause. This is [[built-in inflation]]. These three interact. A supply shock can raise expectations, which then keep inflation going after the shock has passed. That is why central banks care about surveys of expected inflation as much as about the current rate. The argument about their sizes is not academic. In 2021 and 2022, some economists argued that inflation was mostly supply-driven and would fade on its own, while others argued that demand, fuelled by fiscal spending and monetary easing, was the main cause and required tighter policy. The answer matters because the cure for supply inflation is patience, while the cure for demand inflation is pain.',
            },
            {
              heading: 'The instrument: the interest rate',
              body:
                'A [[central bank]] cannot set prices. It can set the [[interest rate]] at which it lends to commercial banks, and that rate spreads through the economy. Raise it and mortgages, car loans and business borrowing become more expensive. Households spend less, firms invest less, demand cools, and the pressure on prices eases. Lower it and the opposite happens. The mechanism has a lag: the change affects spending over months, and inflation over a year or more, which is why central banks are always steering by looking in the rear-view mirror. It also has side effects. Higher rates slow investment and can raise unemployment. That trade-off is the reason a central banker\'s job is described as taking away the punch bowl just as the party gets going, a line attributed to William McChesney Martin in the 1950s. The rate that neither stimulates nor restrains the economy is called the [[neutral rate]], and it is unobservable. Central banks estimate it with models that disagree, which is why two reasonable economists can look at the same economy and disagree about whether policy is tight or loose.',
            },
            {
              heading: 'Monetary policy versus fiscal policy',
              body:
                'Inflation is not only a central bank problem. [[Monetary policy]] controls the money supply and interest rates. [[Fiscal policy]] is the use of government spending and taxation to influence the economy. The two interact constantly. If a government runs large deficits, it borrows from the same pool of savings that the central bank is trying to manage, and the competition can push interest rates up. If a government cuts taxes and increases spending during an inflationary period, it adds demand that the central bank then has to offset with higher rates. This is why central bankers often complain that fiscal policy is working against them. The division of labour is supposed to be clear: monetary policy handles inflation, fiscal policy handles growth and redistribution. In practice, both affect both, and the coordination between them is one of the hardest problems in macroeconomic management. The 2021 to 2023 episode showed this clearly: large fiscal stimulus in the United States, combined with monetary easing, produced demand that the supply side could not meet, and the resulting inflation was a joint product of both policies.',
            },
            {
              heading: 'The Volcker shock',
              body:
                'In 1979 the United States had inflation near 14 percent and a new Federal Reserve chair, Paul Volcker. He raised the policy rate sharply: the monthly average peaked at 19.1 percent in June 1981 and the daily effective rate reached 22.36 percent on 22 July 1981. The 30-year mortgage rate peaked at 18.63 percent in October of that year. Inflation fell, and so did output. Unemployment reached 10.8 percent in November and December 1982, the highest of the post-war period. Volcker was widely blamed at the time and is widely credited afterwards, which is a good illustration of how the judgement of a policy depends on the window you look through. The episode is used to argue two opposite things: that only a severe recession can break expectations once they are set, and that a central bank should never let expectations get that far. Both are consistent with what happened, and the data cannot choose between them. That is a fair description of a lot of macroeconomics. The Volcker shock also established the credibility of the Federal Reserve, and that credibility is an asset that central banks spend when they need to. The 2022 rate rises were possible partly because markets believed the Fed would follow through, a belief rooted in the memory of 1979.',
            },
            {
              heading: 'Stagflation and the breakdown of the Phillips curve',
              body:
                'The 1970s produced a phenomenon that the existing theory could not explain. Inflation rose, but so did unemployment. The [[Phillips curve]], which showed an inverse relationship between the two, appeared to break. The combination of high inflation and high unemployment was called [[stagflation]], and it was the central economic problem of the decade. The explanation came from Milton Friedman and Edmund Phelps, who argued that the Phillips curve only held in the short run. In the long run, inflation and unemployment were independent, and trying to hold unemployment below its natural rate would only produce accelerating inflation. This insight, that there is a natural rate of unemployment and that pushing below it causes inflation, became the foundation of modern monetary policy. It also meant that the trade-off between inflation and unemployment was not a menu from which policymakers could choose but a temporary illusion. The 1970s lesson was that a central bank that tries to hold unemployment too low ends up with both high inflation and high unemployment, which is worse than either alone.',
            },
            {
              heading: 'The money supply debate: monetarism and its critics',
              body:
                '[[Monetarism]], associated with Milton Friedman, holds that inflation is always and everywhere a monetary phenomenon, meaning too much money chasing too few goods. The policy implication is that central banks should control the [[money supply]] and let the market handle the rest. In the 1980s, several central banks tried this, targeting money supply growth rather than interest rates. The experiment failed. The relationship between money supply and inflation proved unstable, because the [[velocity of money]] changed unpredictably. People and banks held money differently in response to financial innovation and interest rate changes, so the same money supply produced different amounts of inflation. By the 1990s, most central banks had abandoned money supply targeting and returned to interest rates. The monetarist insight, that inflation is ultimately a monetary phenomenon, survived in a weaker form: central banks control inflation through the price of money, even if they cannot control the quantity precisely. The 2008 to 2020 period, when central banks created enormous amounts of money and inflation stayed low, revived the debate. The monetarist prediction failed because velocity collapsed: the money sat in bank reserves rather than circulating. The 2021 to 2023 episode then revived it again, as the same money, now spent, met supply constraints.',
            },
            {
              heading: 'Hyperinflation: when money dies',
              body:
                '[[Hyperinflation]] is extreme inflation, usually defined as above 50 percent per month. It is not just a bigger version of ordinary inflation. It is a collapse of confidence in a currency, in which people abandon money for goods or foreign currency, and the government prints more to pay its bills, accelerating the collapse. The classic cases are Germany in 1923, where prices doubled every few days, and Zimbabwe in 2008, where the currency was abandoned. Hyperinflation usually ends with a new currency, often backed by a foreign one or by a currency board. The lesson of hyperinflation is that money is a social convention, not a physical object, and that convention can break. It also shows that inflation is not always a policy choice in the normal sense. Sometimes it is the result of a fiscal crisis so severe that the state has no other way to pay its obligations. The boundary between high inflation and hyperinflation is not a number but a regime change, in which the normal mechanisms of monetary policy stop working.',
            },
            {
              heading: 'Deflation and disinflation: the other dangers',
              body:
                '[[Deflation]], a sustained fall in the price level, is the mirror image of inflation and can be as damaging. When prices fall, consumers delay purchases, expecting lower prices later. Debt becomes more expensive in real terms, because the money repaid is worth more than the money borrowed. Firms cut wages and investment, and unemployment rises. Japan experienced this for much of the 1990s and 2000s, and the lesson shaped central bank thinking: avoiding deflation became as important as controlling inflation. [[Disinflation]], by contrast, is a slowing of the rate of inflation. Prices are still rising, but more slowly. It is not the same as deflation, and confusing the two is a common error. The 2022 to 2024 period was a disinflation: inflation fell from 9 percent to 3 percent, but prices did not fall. The distinction matters because disinflation can be achieved without the pain of deflation, though it still requires some slowdown in the economy.',
            },
            {
              heading: 'Quantitative easing and quantitative tightening',
              body:
                'When interest rates hit zero in 2008, central banks could not cut further. They turned to [[quantitative easing]], buying large amounts of government bonds and other assets to lower long-term interest rates and stimulate the economy. The policy expanded central bank balance sheets to unprecedented sizes. It worked, in the sense that it prevented a deeper recession, but its effects on inflation were debated. The money created sat in bank reserves rather than circulating, and inflation stayed low for a decade. When the money was spent after 2021, inflation rose. The reversal, [[quantitative tightening]], involves letting bonds mature or selling them, reducing the balance sheet and tightening financial conditions. The two policies are the modern frontier of monetary policy, and their effects are still being studied. The honest position is that the transmission mechanism from central bank balance sheets to consumer prices is less well understood than the transmission from interest rates, and that the 2008 to 2023 period is the first real test of these tools at scale.',
            },
            {
              heading: 'Worked example: a wage and a price',
              body:
                'Suppose a bakery sells 1,000 loaves a week at 2 dollars, and its costs are 1,200 dollars a week in flour, rent and wages. Its margin is 800 dollars, and the [[output gap]] in the bakery market is zero. Flour rises 20 percent and accounts for 400 dollars of the costs, so costs rise by 80 dollars. If the baker keeps the price, profit falls to 720. If the baker raises the price to 2.10, the same 1,000 loaves bring 2,100, and profit returns to about 820, but some customers may buy less. Now suppose every bakery faces the same rise and all raise prices by 5 percent. Their customers see higher prices everywhere. Workers ask for higher wages to keep up, and if they get them, the baker\'s costs rise again and the [[nominal wage]] must follow. That is the [[wage-price spiral]] in miniature, and the important point is that no single actor caused it. Each was responding rationally to the last move. Inflation of this kind is a coordination problem, which is why expectations and credibility matter more than any one price. The [[purchasing power]] of the baker\'s customers has fallen: the same wage buys fewer loaves, and the baker\'s [[real wage]] bill, adjusted for inflation, has fallen unless he raises wages.',
            },
            {
              heading: 'The 2021 to 2023 episode: a case study in disagreement',
              body:
                'The inflation of 2021 to 2023 was the first major inflation in forty years, and it produced the sharpest disagreement in economics since the 1970s. In 2020, central banks cut rates to zero and bought assets on a massive scale. Governments spent trillions on pandemic relief. In 2021, as economies reopened, demand surged. Supply chains were disrupted, energy prices rose after Russia invaded Ukraine, and labour markets were tight. Inflation reached 9 percent in the United States and over 10 percent in Europe. The debate about causes was immediate and fierce. One side argued that inflation was mostly supply-driven and would fade as supply chains healed. The other argued that demand, fuelled by fiscal and monetary stimulus, was the main cause and required aggressive tightening. Central banks initially sided with the first view, calling inflation transitory, then reversed course and raised rates sharply. By late 2023, inflation had fallen to near 3 percent, but the question of what caused it and what cured it was not settled. The episode is a good example of how economics works in real time: the same data supports multiple interpretations, and the truth is only clear, if it is ever clear, in retrospect.',
            },
            {
              heading: 'Inflation targeting and the 2 percent question',
              body:
                'Most central banks now operate under [[inflation targeting]], a framework in which they set a specific inflation rate as their goal and adjust interest rates to achieve it. The most common target is 2 percent, a number adopted by New Zealand in 1990 and copied widely. But there is no theorem that says 2 is right. The number was chosen partly because it was low enough to be credible and high enough to avoid deflation. Whether a slightly higher target would make future recessions shallower is a serious proposal with serious critics. The argument for a higher target is that it would give central banks more room to cut rates before hitting zero. The argument against is that it would erode the credibility of the target and that the cost of a higher steady-state inflation is not zero. The debate is live, and the answer depends on assumptions about how expectations work that nobody can test until they are tried.',
            },
            {
              heading: 'Forward guidance and the communication of policy',
              body:
                'Modern central banking relies heavily on [[forward guidance]], communication about the likely future path of interest rates. The idea is that if the central bank can convince markets that rates will stay low for a long time, long-term rates fall, stimulating the economy. The tool was developed after 2008, when rates hit zero. It has been used to great effect in some periods and to confusing effect in others. The risk is that the central bank commits to a path and then has to reverse it, damaging credibility. The 2021 episode, in which central banks described inflation as transitory and then had to raise rates rapidly, is a case in point. Forward guidance is a powerful tool, but it requires that the central bank be right about the future, which is not guaranteed.',
            },
            {
              heading: 'The mistake: inflation is not one price going up',
              body:
                'A common mistake is to point at one expensive thing, usually fuel or housing, and call it inflation. If fuel doubles and everything else stays flat, the index rises and then stops rising. Inflation is the continuing rate of change, so a one-off jump changes the level, not the rate, after the first year. The second mistake is to treat inflation as a simple moral failure, either of greedy firms or of spendthrift governments. Both can contribute. Neither is a complete account, and a story that names one villain cannot explain why inflation was low for a decade when the same firms and governments were present. The third mistake is to confuse inflation with the cost of living. Inflation can be zero while housing is unaffordable, because affordability is about income and supply, not only about the rate of change. The fourth mistake is to assume that inflation affects everyone equally. It does not. A borrower with a fixed-rate mortgage benefits, because the debt is repaid in money that is worth less. A saver on a fixed income loses. A firm with pricing power can raise prices faster than its costs. A worker without bargaining power cannot. This distribution is why the same inflation number can be experienced as a crisis by one household and a manageable inconvenience by another.',
            },
            {
              heading: 'Who is hurt, and who is not',
              body:
                'Inflation is not a uniform tax. The distribution depends on balance sheets, contracts and bargaining power. Debtors benefit and creditors lose. Workers with strong unions can keep their [[real wage]] by negotiating increases that match inflation. Workers without bargaining power see their real wage fall. Firms with market power can pass cost increases to consumers. Firms in competitive markets absorb them. Retirees on fixed pensions lose. Homeowners with fixed-rate mortgages gain. This distribution is why the political reaction to inflation is often sharper than the economic size would suggest, and why central banks talk about credibility. If people believe the bank will bring inflation down, expectations fall sooner, and the recession needed to do it is shorter. If they do not, the same policy costs more. The credibility of a central bank is not an abstract virtue. It is an asset that reduces the cost of disinflation, and it is built or destroyed over decades.',
            },
            {
              heading: 'Insight: why inflation is hard to control',
              body:
                'Inflation is hard to control not because economists do not understand it but because it is a coordination problem with no single cause and no single cure. Every actor in the economy responds to what the others do, and the responses are rational individually but collectively destabilising. A firm raises prices because its costs rose. A worker asks for higher wages because prices rose. A central bank raises rates because inflation rose. Each response is sensible, but the result is a spiral that nobody intended. The central bank can break the spiral by raising rates enough to cause a recession, but that is costly and politically difficult. The alternative is to anchor expectations so that the spiral never starts, but that requires credibility that takes years to build and can be lost in months. The insight is that inflation control is not a technical problem with a technical solution. It is a social problem of coordination, credibility and trust, and it depends on institutions and expectations that are built over generations.',
            },
            {
              heading: 'What is still argued',
              body:
                'The deepest dispute is about the relative weight of money, demand and supply. Monetarists, following Milton Friedman, argue that inflation is always and everywhere a monetary phenomenon. Others point to the 2008 to 2020 period, when central banks created enormous amounts of money and inflation stayed low, as evidence that the link is looser than the slogan suggests. The 2021 to 2023 episode revived the argument without settling it, because supply chains, fiscal spending and energy prices all moved at once. A second dispute is about the target. Whether 2 percent is right, whether a higher target would help, and whether inflation targeting itself is the right framework are all live questions. A third dispute is about the role of fiscal policy. Some economists argue that fiscal stimulus was the main cause of the 2021 to 2023 inflation. Others argue that supply shocks were dominant and that fiscal policy was secondary. The evidence is consistent with both, and the debate continues. A fourth dispute is about the future: whether the era of low inflation is over, whether deglobalisation and the energy transition will produce structurally higher inflation, and whether central banks can adapt their tools to a world where supply shocks are more frequent.',
        },
          ],
          connections: [
            'Supply and demand is the microeconomic machinery that sits under the aggregate story.',
            'Money and banking explains how the money supply is created and why central banks cannot control it precisely.',
            'International trade explains how globalisation lowered inflation for decades and why deglobalisation may raise it.',
            'History is where the extreme cases live, and the 1923 German hyperinflation is a lesson in what happens when a state prints to pay its bills.',
            'Statistics is the discipline that decides what the inflation number actually measures.',
          ],
          uncertainty:
            'How much of any inflation episode is demand, supply or expectations is argued after the fact and rarely agreed. Whether the 2 percent target is the right one is a live policy question, not a settled result. Whether the era of low inflation is over is an open question with enormous consequences.',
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
            {
              label: 'Wikipedia, Stagflation',
              url: 'https://en.wikipedia.org/wiki/Stagflation',
            },
            {
              label: 'Wikipedia, Quantitative easing',
              url: 'https://en.wikipedia.org/wiki/Quantitative_easing',
            },
          ],
        },
      ],
    },
  ],
};

ECONOMICS_CURRICULUM.modules.push(ECONOMICS_SUPPLY_DEMAND);
ECONOMICS_CURRICULUM.modules.push(ECONOMICS_MONEY_BANKING);
ECONOMICS_CURRICULUM.modules.push(ECONOMICS_TRADE);
ECONOMICS_CURRICULUM.modules.push(ECONOMICS_DEVELOPMENT);
ECONOMICS_CURRICULUM.modules.push(ECONOMICS_LABOUR);
ECONOMICS_CURRICULUM.modules.push(ECONOMICS_PUBLIC);
ECONOMICS_CURRICULUM.modules.push(ECONOMICS_BEHAVIOURAL);
ECONOMICS_CURRICULUM.modules.push(ECONOMICS_GENUINE);
ECONOMICS_CURRICULUM.modules.push(ECONOMICS_GENUINE2);
ECONOMICS_CURRICULUM.modules.push(ECONOMICS_GENUINE3);
