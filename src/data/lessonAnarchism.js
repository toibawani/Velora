/**
 * Third content batch: one lesson per empty Atlas topic, in fields that had
 * more map than writing. Each module holds a single topic whose title matches
 * the Atlas exactly, because the resolver matches on the title.
 *
 * The topics were chosen for accuracy rather than for the seed list: Zeno and
 * the calculus fit the Atlas topic "Infinity", the double-slit experiment fits
 * "Superposition", and the rest fill genuinely empty cells in literature,
 * biology and political theory. Music, art and law have no Atlas topic to attach
 * to yet, so those seeds wait rather than being forced onto a wrong title.
 */

export const POLITICS_ANARCHISM = {
  id: 'extra-anarchism',
  title: 'Order without the state',
  intro: 'The oldest objection to government, and the hardest case to test.',
  topics: [
    {
      id: 'anarchism',
      title: 'Anarchism',
      kicker: 'The claim that order does not need a ruler',
      minutes: 14,
      reviewed: false,
      story:
        'In 1840 a French printer named Pierre-Joseph Proudhon published a book that asked a question and answered it in the same sentence: what is property? His answer was theft. He meant not that nothing should be owned, but that the legal title by which a few people claim the products of everyone else\'s work is a claim backed by force and dressed as right. He called himself an anarchist, and the word has been doing two jobs ever since. It names a political position, that the state should be abolished, and it names a fear, that abolition means chaos. The interesting argument is not whether the fear is vivid. It is whether the position has a mechanism, and that is what this lesson is about.',
      sections: [
        {
          heading: 'What anarchism is not',
          body:
            'The word comes from the Greek for without a ruler, and it does not mean without rules. Every serious anarchist writer assumes that people will disagree, that some will try to take what others have, and that a society needs ways to settle disputes. The disagreement with the state is about who does the settling and how the settler is controlled. A state claims a monopoly on legitimate force, which means it does not have to ask permission to use it and cannot easily be sued for using it wrongly. Anarchists argue that this arrangement concentrates [[coercion]] in a place where it is hardest to check, and that the same problems can be handled by institutions that are smaller, temporary and accountable. Whether that argument is right is an empirical question, and the evidence is thin in both directions.',
        },
        {
          heading: 'The mechanisms people actually proposed',
          body:
            'Proudhon proposed [[mutual aid]] and a bank that would lend at cost, an attempt to make credit a public utility rather than a source of rent. Peter Kropotkin argued in 1902 that cooperation is as common in nature as competition, and used animal and human examples to argue that mutual support is a survival strategy rather than a sentimental hope. Mikhail Bakunin argued for a federation of communes and for the destruction of the state as a necessary first step, which is the position that made anarchism frightening to governments. His federation was meant to run upward: the commune keeps its autonomy and sends a delegate, not a ruler. The proposals differ in almost everything except one point: decisions should be made by the people affected, and delegates should be recallable. That is a mechanism, not a mood, and the details matter. A recallable delegate is not a representative with a fixed term; the people who sent her can replace her at any meeting, and she has no independent authority to bargain away. A federation is not a state in waiting; it is a standing agreement between groups that keep their own rules and send delegates upward for specific jobs. The design is meant to make power visible and temporary. It is also hard to run at scale, which is the central problem the tradition has never solved. The larger the group, the more the delegate must be trusted, and the more the trust resembles the authority the arrangement was supposed to avoid.',
        },
        {
          heading: 'The Spanish test case',
          body:
            'In July 1936, when the Spanish army rose against the Republic, workers in Barcelona and much of Catalonia took the factories and the railways and ran them. The collectives were not a thought experiment. They had to keep the trains running, pay wages and feed a city while a war was being fought. George Orwell, who fought in Catalonia and wrote Homage to Catalonia in 1938, described a city where waiters addressed customers as equals and where the old forms of deference had gone. The collectives also had to deal with the Communist Party, which wanted central control, and with the Republic, which wanted the same. The anarchist experiment was defeated partly by Franco\'s army and partly by its own allies, and the story is a reminder that a political form is tested not only by its ideals but by whether it can survive a fight with the people who are supposed to be on its side.',
        },
        {
          heading: 'Worked example: a dispute in a stateless town',
          body:
            'Two neighbours disagree about a wall. In a state, one of them can sue, and a court with a monopoly on enforcement will decide. In an anarchist arrangement, the options are different. They can go to a mediator chosen by both sides, whose decision is binding only if they agreed in advance to be bound. They can each belong to an association that negotiates on their behalf, which is how much of medieval Icelandic society worked, and the threat of arbitration is the threat of a feud that costs more than the wall. They can put the question to a town meeting, where the decision is by majority and the loser has to live with it. Each option has a failure mode: the mediator has no police, the associations can become small states, and the meeting can be captured by whoever speaks best. The exercise is not to show that one works. It is to see that "without the state" does not mean "without a procedure", and that the procedure\'s failure modes are concrete and can be compared.',
        },
        {
          heading: 'The mistake: anarchism means no order',
          body:
            'The common mistake is to hear the word and picture a riot. The opposite mistake is to treat every anarchist proposal as a blueprint for a perfect society. The tradition has produced serious criticism of the state and very little evidence that its alternatives can hold a large, industrial society together. Its experiments have been local, short-lived or crushed, which means the sample is biased: the ones that survived are the ones in friendly conditions, and the ones that failed rarely get a fair account. A second mistake is to confuse anarchism with libertarianism. Both distrust the state, but libertarianism typically defends private property and markets, while anarchism usually treats concentrations of private property as another form of coercive power. The words sound similar and the politics is often opposite.',
        },
        {
          heading: 'What is not settled',
          body:
            'Whether a stateless society can defend itself against a state is the oldest objection and it has not been answered. Whether large-scale coordination without a state is possible is the second, and the evidence from federations, cooperatives and mutual-aid networks is suggestive rather than decisive. Whether the state is a cause of the problems anarchists name or a response to them is the third, and it is the one that decides the argument. The tradition is more useful as a set of questions than as a set of answers: who holds the force, who can recall them, and what happens when they refuse. Those questions apply to a state, a company, a union or a commune, and a reader who keeps asking them has got the main thing the lesson has to give.',
        },
      ],
      connections: [
        'The sovereignty lesson is the other side of the same question: who has the last word, and why.',
        'The history of Spain in the 1930s shows how a political idea is tested by war and by its allies.',
        'The study of cooperation in biology is where mutual aid gets its evidence and its limits.',
      ],
      uncertainty:
        'Whether a large stateless society can defend itself and coordinate is not settled. The historical cases are few, short and unusual, and both supporters and critics read them selectively.',
      career:
        'Politics, community organising, labour relations and conflict resolution all use these questions, and the habit of asking who can be recalled is useful in any institution.',
      sources: [
        {
          label: 'Stanford Encyclopedia of Philosophy, Anarchism',
          url: 'https://plato.stanford.edu/entries/anarchism/',
        },
        {
          label: 'Wikipedia, Anarchism (Proudhon, Bakunin and Kropotkin)',
          url: 'https://en.wikipedia.org/wiki/Anarchism',
        },
        {
          label: 'Wikipedia, Spanish Revolution of 1936 (the collectives in Catalonia)',
          url: 'https://en.wikipedia.org/wiki/Spanish_Revolution_of_1936',
        },
      ],
    },
  ],
};
