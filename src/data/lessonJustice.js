export const POLITICS_JUSTICE = {
  id: 'extra-justice',
  title: 'Who gets what',
  intro: 'The argument about fairness, and the thought experiment that sharpened it.',
  topics: [
    {
      id: 'justice',
      title: 'Justice',
      kicker: 'The rules we would choose if we did not know our place',
      minutes: 14,
      reviewed: false,
      story:
        'In 1971 a Harvard philosopher named John Rawls published A Theory of Justice, and it opened with a thought experiment that is easy to state and hard to escape. Imagine choosing the rules of your society from an [[original position|original position]], before you know who you will be in it: rich or poor, healthy or ill, talented or ordinary, born to a comfortable family or a struggling one. What rules would you pick? Rawls argued that you would pick two: equal basic liberties, and inequalities only where they benefit the worst-off. The argument is not that people are generous. It is that a rational person behind a [[veil of ignorance|veil of ignorance]] cannot rig the rules in her own favour, because she does not know which favour she needs. The experiment has been attacked for fifty years and it has not been replaced, which is the usual sign that a question has been well posed.',
      sections: [
        {
          heading: 'Three answers, and what each is measuring',
          body:
            'One tradition measures justice by outcomes: who ends up with what, and whether the distribution is fair. Another measures it by procedures: were the rules the same for everyone, were the contracts voluntary, was the trial fair? A third measures it by desert: did people get what they earned? The three are not the same question, and most political argument is an argument about which one is being asked. A market can produce a fair procedure and a grossly unequal outcome. A redistribution can produce a fairer outcome by an unfair procedure, if it takes from someone who acquired the thing lawfully. Rawls tried to combine the first two: fair procedures behind a veil, chosen without knowing where you would land, and a principle for judging the result. Whether the combination works is the subject.',
        },
        {
          heading: 'Rawls, and the difference principle',
          body:
            'Rawls\'s two principles are ordered. First, each person has an equal right to the most extensive basic liberties compatible with the same liberties for others. Second, social and economic inequalities are just only if they are attached to positions open to all under fair equality of opportunity, and only if they are to the greatest benefit of the least advantaged members of society. The second clause is the famous one, and it is widely misread as equality. It permits inequality, sometimes large inequality, provided the worst-off group is better off than it would be under any alternative arrangement. A surgeon may earn more than a cleaner if the arrangement that produces surgeons also produces better health care for the poorest. The test is a comparison of institutions, not of individuals, which is why the principle is so hard to apply.',
        },
        {
          heading: 'The libertarian objection',
          body:
            'Robert Nozick answered in 1974 with Anarchy, State, and Utopia. His argument is historical rather than patterned: a distribution is just if it arose from just acquisition and just transfer, whatever shape it has. If I own a ball and give it to you, the resulting distribution is just even if it is unequal, because no one was wronged in the process. Nozick\'s Wilt Chamberlain example makes the point vivid: a million people each pay a quarter to watch a basketball player, and he becomes rich. Each payment was voluntary, so on Nozick\'s account the result is just, and a state that taxes it to equalise is treating him as a means. Rawlsians reply that the initial holdings were never just, because they depend on talents and inheritance nobody earned, and that a rule which ignores that will entrench it. The disagreement is not about facts. It is about whether justice is a pattern or a history.',
        },
        {
          heading: 'Worked example: two admissions policies',
          body:
            'A university has 100 places and 1,000 applicants. Policy A admits by test score alone. Policy B admits the top 80 by score and reserves 20 places for applicants from schools with fewer resources. Test A against three questions. First, is the procedure fair? Both use a rule; A\'s rule is neutral on its face, B\'s is not. Second, what does the rule measure? The test measures preparation as much as ability, and preparation is bought. Third, what outcome does each produce? A produces a cohort drawn mostly from well-resourced schools; B changes the cohort and may lower the average score. A Rawlsian would ask which arrangement benefits the least advantaged group over time, and would accept B if the evidence supports it, while insisting that the evidence be produced rather than assumed. A Nozickean would ask whether anyone\'s rights were violated, and would object that a place was taken from a higher scorer. Neither answer is a calculation. Both are arguments about what the numbers mean.',
        },
        {
          heading: 'The mistake: justice means equality',
          body:
            'The common mistake is to treat justice and equality as synonyms. They are related, and they are not the same. A just society may be unequal, and an equal society may be unjust. A second mistake is to think that because people disagree about justice, the concept is empty. The disagreement is not random: it is organised around a small number of questions, and the same questions recur in every legal system that has to decide who pays for what. The disagreements are structured: almost everyone accepts that like cases should be treated alike, that punishment requires fault, that promises bind, and that nobody should be judge in his own cause. The argument is about how those principles apply when they conflict, and that is a normal condition for a moral concept rather than a defect. A third mistake is to confuse justice with law. A legal system can be unjust, and the history of reform is largely the history of people saying so.',
        },
        {
          heading: 'What is not settled',
          body:
            'Whether the veil of ignorance is the right device is disputed: critics say it assumes a risk-averse chooser and a particular conception of the person. Whether the difference principle can be applied without a measure of wellbeing is a technical problem that has occupied welfare economics for decades. Whether global justice requires the same principles across borders is a live question, and Rawls himself thought it did not, which many of his followers reject. And the empirical question, whether redistribution actually helps the worst-off or traps them, is not settled by philosophy. Amartya Sen and Martha Nussbaum proposed a third measure, capabilities: what people are actually able to do and be, rather than what they hold. Two people with the same income can have very different capabilities if one is disabled, or faces discrimination, or lives in a place with no clinic. The capability approach does not produce a formula either, but it changes what counts as evidence. A policy that raises incomes while leaving capabilities unchanged looks different under the two measures, and the choice between them is a moral choice rather than a statistical one. The thought experiment does not answer these questions. It makes them precise enough to argue about, and that is the most a device can do.',
        },
      ],
      connections: [
        'The sovereignty lesson asks who decides; this one asks what they should decide.',
        'Economics supplies the measurement of inequality that the argument needs.',
        'The history of welfare states is the record of attempts to apply these principles.',
      ],
      uncertainty:
        'The correct principle of justice, the validity of the veil of ignorance and the empirical effects of redistribution are all contested. The structure of the argument is stable; the conclusions are not.',
      career:
        'Law, policy, public finance and any organisation that allocates scarce places or funds is doing this argument in practice.',
      sources: [
        {
          label: 'Stanford Encyclopedia of Philosophy, Justice',
          url: 'https://plato.stanford.edu/entries/justice/',
        },
        {
          label: 'Stanford Encyclopedia of Philosophy, John Rawls',
          url: 'https://plato.stanford.edu/entries/rawls/',
        },
        {
          label: 'Wikipedia, A Theory of Justice (1971)',
          url: 'https://en.wikipedia.org/wiki/A_Theory_of_Justice',
        },
      ],
    },
  ],
};
