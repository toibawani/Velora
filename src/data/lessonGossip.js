export const SOCIOLOGY_GOSSIP = {
  id: 'gossip-and-reputation',
  title: 'Gossip & Reputation',
  intro: 'Why people talk about each other, how talk keeps a group honest, and what the internet did to it.',
  topics: [
    {
      id: 'gossip-and-reputation',
      title: 'Gossip and reputation',
      kicker: 'Two thirds of conversation, a rating out of five and the law of libel',
      minutes: 25,
      reviewed: false,
      story:
        'The anthropologist Robin Dunbar counted what people actually talk about and found that the large majority of conversation is about other people: who is doing what, with whom, and whether it is fair. His explanation was evolutionary. In a group of primates, social bonds are maintained by grooming, and grooming takes time: a primate can groom only one animal at a time. Language, on his account, is grooming at scale, because a person can talk about several absent people at once, which means a group can maintain its social order without physical contact. The hypothesis is contested and the measurement is rough, and the core observation is hard to dispute. Humans spend an enormous amount of time discussing everyone who is not in the room. We treat this as a vice, and the research suggests it is also a form of regulation. A group that gossips can identify a cheat, warn others and withdraw cooperation, all without a court. The internet has not changed the impulse. It has changed the size of the room, the speed of the talk and the permanence of the record, and that is where the trouble starts.',
      sections: [
        {
          heading: 'What gossip is',
          body:
            '[[Gossip]] is talk about an absent third person, usually evaluative, usually about conduct rather than facts. The definition matters because it separates gossip from news and from insult. News is about events, and gossip is about people and their behaviour. An insult is addressed to its subject, and gossip is addressed to someone else. The category is broad enough to include a warning about a dishonest trader, a judgement about a neighbour marriage and a speculation about a colleague promotion. Most of it is not malicious. The research finds that a large share of gossip is neutral or positive, and that the negative kind is used for a purpose: to establish a norm, to signal shared values or to protect a third party.',
        },
        {
          heading: 'Reputation and indirect reciprocity',
          body:
            '[[Reputation]] is the information a group holds about a person, and it solves a problem that small groups face. Direct reciprocity, I help you because you helped me, requires that we meet again. [[indirect reciprocity]], I help you because others will hear about it and help me, works in a larger group where we may not meet, as long as information about behaviour travels. The mechanism was modelled in 1998 by Martin Nowak and Karl Sigmund, who showed that a simple rule of helping those with a good image can sustain cooperation in a population of strangers. The model has a fragility that the mathematics makes clear: it depends on the accuracy of the information and on the honesty of the reports. If people can lie about a reputation, or if they can spread a rumour cheaply, the system that makes strangers trustworthy becomes a weapon for making them untrustworthy. Every reputation system since has this problem, from village gossip to a credit score.',
        },
        {
          heading: 'The experiment: gossip as punishment',
          body:
            'In 2012 a team of researchers ran a set of economic games in which participants could pay a small cost to send a message about a selfish player to the rest of the group. The result was that gossip worked as a punishment. Players who could be talked about gave more, and the groups with gossip sustained cooperation better than the groups without it. The finding matches what everyone knows about small communities: the fear of being talked about is cheaper and more effective than a fine. It also produces a darker result. When the gossip is inaccurate, the punishment lands on the wrong person, and the group has no procedure for correcting the record. A system that works on reputation has no [[due process]], and that is its main cost.',
        },
        {
          heading: 'The village panopticon',
          body:
            'In a small community, [[social control]] works through visibility. Everyone knows what everyone does, and the knowledge is stored in conversation rather than in a file. This is why village life is described as warm and oppressive in the same breath. The same network that provides help in a crisis also monitors who is sleeping with whom, who has money and who is failing. The city, as Simmel saw, breaks the network by making most people strangers, and the result is a kind of freedom that is also a kind of exposure, because the person who is not known is also not protected. The trade-off is not a matter of taste. It is a structural fact about how much information a community holds about its members, and every society sits somewhere on the line.',
        },
        {
          heading: 'The rating and the score',
          body:
            'Modern institutions have industrialised gossip. A marketplace asks buyers to rate sellers, a taxi app asks riders to rate drivers, a bank turns payment history into a score, and an employer asks for references. Each is a reputation system, and each solves the same problem that the village solved, at a scale the village could not reach. The differences matter. A village reputation is held by people who know you and can be argued with. A platform reputation is held by an algorithm and cannot. A village can forgive, and a score does not. The research on algorithmic reputation finds the same pathologies that the models predicted, including the problem of the false report, the problem of the person who is rated on a dimension they cannot control, and the problem of the record that becomes a [[stigma]] in contexts where it is irrelevant.',
        },
        {
          heading: 'Context collapse',
          body:
            'A social network flattens several audiences into one. A remark made to friends is read by employers, a joke made to a small group is seen by strangers, and a photograph from ten years ago sits beside a professional profile. The researcher danah boyd called this [[context collapse]], and it explains a great deal of the trouble that people get into online. The old gossip had a boundary: the village, the workplace, the school. The new gossip has no boundary, and the record is searchable and permanent. The consequence is not that people gossip more. It is that the consequences of a single remark are no longer proportionate, and the person has no way to know which audience is watching. A society that regulates conduct through reputation needs the possibility of a fresh start, and the internet has made that possibility expensive.',
        },
        {
          heading: 'Worked example: the review that closes a business',
          body:
            'A restaurant receives a hundred reviews. Ninety are positive, and ten are negative, three of them from people who never ate there. The platform shows an average of 4.3, and the owner cannot remove the false reviews, only reply. A rival pays for a burst of one star reviews, and the average falls to 3.9, which crosses a threshold that customers use to filter. Now apply the analysis. The reputation system is doing what it was designed to do: it aggregates information cheaply. It is also vulnerable to a coordinated attack, because the cost of a false report is close to zero and the cost of correcting it is high. The village solution was the known liar, whose reports stopped being believed. The platform has no equivalent, because a reviewer has no history that the audience checks. The case shows that a reputation system is only as good as its account of who is speaking, and that most platforms have made the account invisible.',
        },
        {
          heading: 'The law of reputation',
          body:
            'Where reputation is damaged, the law offers [[defamation]]: a civil wrong for a false statement that harms a person standing. The rules differ sharply between countries. In the United States, a public figure must prove that the statement was false and made with actual malice, which is a high bar designed to protect criticism of power. In England and Wales, the burden has historically been on the defendant to prove the statement true, and a 2013 statute added a requirement that the harm be serious. Online, the law struggles with three questions: who published, which country law applies, and what a platform owes to a person who is being defamed by its users. The answers vary, and the variation means that the same post can be lawful in one country and actionable in another.',
        },
        {
          heading: 'Insight: reputation is infrastructure',
          body:
            'The insight is that reputation is not a private matter of feelings. It is infrastructure, in the same sense as a road or a currency, because it lets strangers cooperate. A market in which nobody trusts anybody is a market with very high costs, and a society in which nobody can be trusted needs an enormous apparatus of contracts, courts and guarantees. The gossip that maintains reputation is therefore part of the economy, even when it happens at a kitchen table. This is why the design of reputation systems is a public question and not only a product decision. A platform that designs a five star scale is designing a piece of social infrastructure, and it is doing so without the accountability that a public institution would face.',
        },
        {
          heading: 'The mistake: gossip is only a vice',
          body:
            'The common view is that gossip is idle, female and harmful, and every part of that view is wrong or incomplete. It is not idle, because it carries the information that makes cooperation possible. It is not only female, and the stereotype has been used to dismiss women conversation as trivial. It is not always harmful, because a warning about a predator is gossip and it protects people. A second misconception is that the solution is to stop talking about each other. A group that cannot talk about its members cannot enforce a norm, and the enforcement moves to something less accountable, such as exclusion or violence. A third is that online reputation is a new phenomenon. It is an old mechanism with a new scale, and the old problems, false reports, permanent records and no appeal, came with it.',
        },
        {
          heading: 'What is still argued',
          body:
            'The live question is whether a person should have a right to be forgotten, and what that right would mean for a record that others rely on. A second is whether platforms should be liable for what their users say, and the two models in place, broad immunity in the United States and a notice and takedown regime in Europe, produce very different public spheres. A third is about the morality of the pile on. When thousands of people comment on one person error, the aggregate is a punishment that no court imposed and no procedure limits, and the person has no way to answer at scale. Whether that is accountability or a new kind of mob is the argument that the internet has not settled, and it is the same argument that the village had about the woman at the well.',
        },
      ],
      connections: [
        'Cities and strangers explains what is lost when the village network disappears.',
        'Surveillance shows how reputation systems became technical and commercial.',
        'Moral panics are what happens when gossip about a group becomes a national story.',
        'Deviance is the label that gossip is one of the ways of applying.',
      ],
      uncertainty:
        'Whether a right to be forgotten can work, and whether a platform should answer for its users, are open.',
      career:
        'Platform policy, media law, trust and safety, journalism and human resources all use this material.',
      sources: [
        {
          label: 'Wikipedia, Gossip',
          url: 'https://en.wikipedia.org/wiki/Gossip',
        },
        {
          label: 'Wikipedia, Indirect reciprocity',
          url: 'https://en.wikipedia.org/wiki/Indirect_reciprocity',
        },
        {
          label: 'Wikipedia, Context collapse',
          url: 'https://en.wikipedia.org/wiki/Context_collapse',
        },
        {
          label: 'Wikipedia, Defamation',
          url: 'https://en.wikipedia.org/wiki/Defamation',
        },
        {
          label: 'Wikipedia, Reputation system',
          url: 'https://en.wikipedia.org/wiki/Reputation_system',
        },
      ],
    },
  ],
};
