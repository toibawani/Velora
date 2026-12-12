export const ECONOMICS_MONEY_BANKING = {
  id: 'money-and-banking',
  title: 'Money & Banking',
  intro: 'How money is created, why banks are special, and what happens when they fail.',
  topics: [
    {
      id: 'money-and-banking',
      title: 'Money and banking',
      kicker: 'From gold coins to digital ledgers: how money works and why it matters',
      minutes: 24,
      reviewed: false,
      story:
        'Most people think money is printed by governments. It is not. Most money is created by banks, when they make loans. When a bank lends you 100,000 dollars to buy a house, it does not hand you cash from a vault. It creates a new deposit in your account. The money did not exist before. It exists because the bank promised to pay it. This is [[credit creation]], and it is how the vast majority of money in modern economies is made. The system works because most people do not withdraw their deposits at the same time, and because central banks stand behind the banks as [[lender of last resort]]. But it is fragile. When confidence breaks, the result is a [[bank run]], and the damage can be enormous. Understanding money and banking is not a specialist subject. It is the foundation of how modern economies work, and it explains why financial crises happen and why they are so hard to prevent.',
      sections: [
        {
          heading: 'What money is and what it does',
          body:
            'Money is anything that people accept in exchange for goods and services. It does not need to be valuable in itself. [[Fiat money]], like the dollar or the euro, has no intrinsic value. It works because people trust that others will accept it. Before fiat money, most money was [[commodity money]], like gold or silver, which had value independent of its use as money. Money serves three functions: it is a medium of exchange, a store of value, and a unit of account. As a medium of exchange, it eliminates the need for barter. As a store of value, it allows people to save. As a unit of account, it provides a common measure for prices. All three functions depend on trust. If trust breaks, money stops working, and the economy reverts to barter or to a foreign currency.',
        },
        {
          heading: 'How money is measured',
          body:
            'Economists measure the money supply in layers. [[M1]] is the narrowest: cash in circulation plus demand deposits in banks. It is the most liquid form of money, the money you can spend immediately. [[M2]] is broader: it adds savings deposits and small time deposits. M2 is the most commonly cited measure. The gap between M1 and M2 matters because it shows how much money is sitting in savings rather than being spent. Central banks track these measures, but they cannot control them precisely, because the amount of money in circulation depends on how much banks lend and how much people deposit. The money supply is not a tap that the central bank can turn. It is the result of millions of decisions by banks and their customers.',
        },
        {
          heading: 'How banks create money',
          body:
            'Banks do not just store money. They create it. When you deposit 1,000 dollars in a bank, the bank keeps a fraction as reserves and lends the rest. The borrower spends the money, and the recipient deposits it in another bank, which keeps a fraction and lends the rest. This process continues, and the total money supply becomes a multiple of the original deposit. This is the [[money multiplier]], and it is the mechanism of [[credit creation]]. In a [[fractional reserve banking]] system, banks keep only a fraction of deposits as reserves. The reserve requirement sets the minimum fraction. If the requirement is 10 percent, the theoretical money multiplier is 10. In practice, the multiplier is smaller because banks hold excess reserves and people hold cash. The key point is that banks create money by lending, and the money supply expands and contracts with the volume of lending.',
        },
        {
          heading: 'Maturity transformation and the risk it creates',
          body:
            'Banks borrow short-term and lend long-term. Your deposit can be withdrawn tomorrow, but your mortgage is repaid over thirty years. This is [[maturity transformation]], and it is the core of banking. It is profitable because long-term interest rates are usually higher than short-term rates. But it creates liquidity risk: if too many depositors withdraw at once, the bank cannot sell its long-term loans quickly enough to pay them. This is the fundamental fragility of banking. The bank is solvent, because its assets exceed its liabilities, but it is illiquid, because it cannot convert assets to cash fast enough. The [[lender of last resort]], usually the central bank, exists to solve this problem by providing emergency liquidity to solvent but illiquid banks.',
        },
        {
          heading: 'Bank runs and deposit insurance',
          body:
            'A [[bank run]] occurs when depositors, fearing that a bank will fail, rush to withdraw their money. Even a solvent bank can collapse if the run is fast enough, because it cannot sell its assets in time. Bank runs are self-fulfilling: the fear of failure causes the failure. [[Deposit insurance]] is the main defence. If depositors know their money is guaranteed up to a limit, they have no reason to run. The guarantee removes the incentive to withdraw, and the run does not start. Deposit insurance was introduced in the United States in 1933, after thousands of bank failures during the Great Depression. It has been adopted worldwide. The limit matters: deposits above the limit are not insured, so large depositors still have an incentive to monitor the bank and to run if they think it is in trouble.',
        },
        {
          heading: 'The central bank and monetary policy',
          body:
            'The [[central bank]] manages the currency, the money supply and interest rates. Its main tools are [[open market operations]], the [[reserve requirement]], the [[discount rate]] and the [[repo rate]]. Open market operations involve buying and selling government securities: buying injects money into the system, selling withdraws it. The reserve requirement sets the minimum reserves banks must hold. The discount rate is the rate at which the central bank lends directly to banks. The repo rate is the rate at which it lends against collateral. These tools allow the central bank to influence the money supply and the cost of credit. [[Central bank independence]] is the degree to which the central bank can set policy without political interference. It is thought to improve inflation control, because politicians have an incentive to stimulate the economy before elections, which can cause inflation. Independent central banks can take a longer view.',
        },
        {
          heading: 'Seigniorage and the cost of money',
          body:
            '[[Seigniorage]] is the profit a government makes from issuing money. It is the difference between the face value of a coin or note and the cost of producing it. For a 100 dollar note that costs 10 cents to print, the seigniorage is 99.90 dollars. Seigniorage is a source of government revenue, and it is usually modest. But when a government relies on it too heavily, the result is inflation. Printing money to pay government bills is the simplest form of inflation, and it is how hyperinflation usually starts. The [[seigniorage]] is largest when the demand for money is high and the cost of production is low, which is why fiat money, which costs almost nothing to produce, is profitable for governments. The temptation to overuse it is the reason central bank independence matters.',
        },
        {
          heading: 'The 2008 financial crisis: a case study',
          body:
            'The [[banking crisis]] of 2008 showed how fragile the banking system can be. Banks had lent heavily to the housing market, using complex securities that spread risk but also obscured it. When house prices fell, the securities lost value, and banks found themselves insolvent or illiquid. The [[shadow banking]] system, which performed banking functions without being regulated as banks, was particularly vulnerable. The central banks responded with massive liquidity provision and, eventually, bailouts. The [[too big to fail]] problem became acute: some banks were so large and interconnected that their failure would have damaged the whole economy, so governments had to save them. The bailouts prevented a depression but created [[moral hazard]]: banks that expect to be saved have an incentive to take more risk. The crisis led to new regulation, including higher capital requirements and stress tests, but whether the reforms are sufficient is debated.',
        },
        {
          heading: 'Shadow banking and financial innovation',
          body:
            'The [[shadow banking]] system includes institutions that perform banking functions, such as lending and maturity transformation, without being regulated as banks. Money market funds, hedge funds and special purpose vehicles are examples. Shadow banking grew rapidly in the 2000s because it offered higher returns than regulated banks, partly by avoiding capital requirements. The 2008 crisis revealed that shadow banking was not a separate system but an extension of the banking system, and that its failure could be just as damaging. Regulators have since tried to bring shadow banking under supervision, but the sector is large and innovative, and regulation always lags behind. The challenge is that financial innovation creates new risks faster than regulators can identify them, and the next crisis is likely to come from a part of the system that is not currently regulated.',
        },
        {
          heading: 'Narrow banking and the debate about reform',
          body:
            '[[Narrow banking]] is a proposal to require banks to hold 100 percent reserves against deposits, eliminating their ability to create money through lending. Under this system, banks would be safe: they could always pay depositors. Lending would be done by other institutions, funded by equity or long-term debt, not by short-term deposits. The proposal has been debated for decades. Its supporters argue that it would eliminate bank runs and financial crises. Its critics argue that it would reduce credit creation, raise the cost of borrowing, and push lending into the shadow banking system, where it would be less regulated. The debate is not settled, and narrow banking has never been implemented at scale. But it is a serious idea, and it surfaces after every financial crisis.',
        },
        {
          heading: 'Insight: why banking is both essential and dangerous',
          body:
            'Banking is essential because it transforms short-term savings into long-term investment. Without it, savers would have to find borrowers directly, which is costly and risky. Banks solve this by pooling savings and spreading risk. But the same process creates fragility. The maturity transformation that makes banking profitable also makes it vulnerable to runs. The credit creation that expands the money supply also creates debt that can default. The leverage that magnifies returns also magnifies losses. The insight is that banking is not a neutral intermediary but a risk-taking enterprise, and the risks it takes are socialised when they go wrong. This is why banking is regulated more heavily than other industries, and why the debate about regulation never ends. The question is not whether to regulate banks but how much, and the answer depends on how much risk society is willing to bear.',
        },
        {
          heading: 'Worked example: how a bank run spreads',
          body:
            'Suppose Bank A has 100 million dollars in deposits and 10 million in reserves. A rumour starts that Bank A has bad loans. Depositors withdraw 20 million. Bank A sells assets at a discount to raise cash, realising a loss. The loss reduces its capital, confirming the rumour. More depositors withdraw. Bank A fails. The failure causes depositors at Bank B to worry, even though Bank B is solvent. They withdraw from Bank B. Bank B sells assets, takes losses, and fails. The contagion spreads. This is how the 2008 crisis worked, and it is why central banks provide liquidity freely in a crisis. The [[lender of last resort]] can stop the contagion by lending to solvent banks, but it cannot save insolvent ones. The distinction between liquidity and solvency is the most important distinction in banking, and it is often blurred in practice.',
        },
        {
          heading: 'The mistake: banks lend out deposits',
          body:
            'The common mistake is to think that banks take deposits and then lend them out. They do not. Banks create new money when they lend. The deposit comes after the loan, not before. This is counterintuitive but it is how the system works. A second mistake is to think that a bank with more deposits is stronger. Deposits are liabilities, not assets. A bank with more deposits has more obligations, not more resources. What matters is the quality of its assets and the stability of its funding. A third mistake is to assume that deposit insurance eliminates all risk. It protects depositors, but it does not protect the bank, and it does not prevent the economic damage of a bank failure. The insurance is a safety net, not a cure.',
        },
        {
          heading: 'What is still argued',
          body:
            'The deepest dispute is about the size and role of banks in the economy. Some argue that large banks are efficient and necessary. Others argue that they are too powerful and too risky, and should be broken up. The debate has not been settled. A second dispute is about the future of money. Cryptocurrencies and central bank digital currencies challenge the traditional banking model. Whether they will replace banks or complement them is unknown. A third dispute is about financial inclusion. Billions of people lack access to the [[payment system]] and [[financial inclusion]] is the goal to banking services, and the effort to include them raises questions about cost, regulation and risk. The debate about how to include the poor without exposing them to predatory lending is ongoing.',
        },
      ],
      connections: [
        'Inflation is the macroeconomic consequence of money creation gone wrong.',
        'Supply and demand explains how interest rates are determined in money markets.',
        'International trade explains how capital flows affect exchange rates and money supply.',
        'Sovereignty explains why governments insist on controlling their own currency.',
      ],
      uncertainty:
        'How to regulate shadow banking, whether narrow banking would work, and what the future of money looks like are all open questions with enormous consequences.',
      career:
        'Banking, central banking, financial regulation, fintech and corporate finance all depend on this material.',
      sources: [
        {
          label: 'Wikipedia, Money creation',
          url: 'https://en.wikipedia.org/wiki/Money_creation',
        },
        {
          label: 'Wikipedia, Fractional-reserve banking',
          url: 'https://en.wikipedia.org/wiki/Fractional-reserve_banking',
        },
        {
          label: 'Wikipedia, Bank run',
          url: 'https://en.wikipedia.org/wiki/Bank_run',
        },
        {
          label: 'Wikipedia, Central bank',
          url: 'https://en.wikipedia.org/wiki/Central_bank',
        },
      ],
    },
  ],
};
