export const POLITICS_RIGHTS = {
  id: 'extra-rights',
  title: 'Claims against power',
  intro: 'The oldest legal remedy, and what it is actually for.',
  topics: [
    {
      id: 'rights',
      title: 'Rights',
      kicker: 'What you can demand of the state, and who enforces it',
      minutes: 14,
      reviewed: false,
      story:
        'In 1670 a London jury refused to convict two Quakers of unlawful assembly, and the judge, furious, locked them up without food until they changed their verdict. They did not change it, and one of them, Edward Bushell, applied to the Court of King\'s Bench for a writ of habeas corpus. The court ruled that a jury could not be punished for its verdict, and the jurors walked free. The case is remembered as a foundation of jury independence, but the instrument that freed them was older and narrower: a command to bring a prisoner before a court and show lawful cause for holding him. Habeas corpus does not decide whether you are guilty. It asks whether anyone can say why you are locked up. That is a small question with large consequences, and it is the clearest example of what a right is: not a feeling, but a claim that some institution is obliged to answer.',
      sections: [
        {
          heading: 'What a right is, precisely',
          body:
            'A right is a claim that imposes an obligation on someone else. My right to speak imposes a duty on the state not to stop me, and a duty on others not to drown me out by force. The obligation is the part that matters, and it is why rights are legal instruments rather than moral moods. A claim with no duty attached is a wish. This is why the history of rights is a history of remedies: the [[habeas corpus|habeas corpus]] writ, the jury, the independent court, the damages award. Each is a procedure that makes a claim enforceable, and each was fought for by people who had been on the wrong end of its absence. A right without a procedure is a sentence in a document; a procedure without a right is a machine with nothing to protect. The [[due process|due process]] guarantee is the general name for that machinery, and it is the reason a legal system can be judged by what it does to an unpopular person rather than by what it says about a popular one. Rights without procedures are declarations, and declarations are what governments issue when they do not intend to be held to them.',
        },
        {
          heading: 'The two families, and the argument between them',
          body:
            'One family is negative: freedom from interference. Freedom of speech, freedom from torture, freedom of movement. These require the state to refrain, and they are cheap to grant in principle because they cost nothing until someone wants to interfere. The other family is positive: a claim to a provision, such as education, health care or a fair trial with a lawyer. These require resources and administration. The distinction is real and it is also used dishonestly, because the two are entangled. A fair trial needs courts, and a court needs money. Free speech needs a press that can afford to print. The argument about which family is primary has run for two centuries, and the practical answer is that neither works alone: a right to vote is worthless without a right to be free from intimidation, and a right to be free from interference is worthless to someone who cannot read the ballot.',
        },
        {
          heading: 'Where rights come from',
          body:
            'Three answers are on offer. The first says rights are natural: they belong to people as people, and the state merely recognises them. The second says they are legal: a right exists when a legal system provides a remedy, and talk of natural rights is talk about what we wish the law said. The third says they are political achievements, won by struggle and maintained by institutions that could be dismantled. The three answers are not just academic. If rights are natural, a law that violates them is wrong even if every court upholds it. If rights are legal, the question is what the courts will do. If they are political, the question is who will defend them when the courts fail. The Universal Declaration of Human Rights, adopted in 1948, is a document in the first idiom, written by people who had just seen what a state can do when it recognises no limit. It is not a law and has never bound a government by itself. Its force comes from the treaties and constitutions that copied it.',
        },
        {
          heading: 'Worked example: a detention with no charge',
          body:
            'Suppose the police arrest a man and hold him without charge. Work through the layers. First, is there a law permitting detention without charge? In most countries there is, for a short period, and the period is the first thing a court will examine. Second, has the period expired? If yes, the detention is unlawful and a habeas application should succeed, which means a judge orders the authorities to produce the prisoner and either charge or release him. Third, if the period has not expired, is the detention necessary and proportionate? That is a harder question, and it is where the right becomes a argument rather than a rule. Fourth, what happens if the authorities ignore the order? In a functioning system, someone is held in contempt, and the order is enforced by the same police who made the arrest. That last step is the one that reveals the truth about rights: they depend on the state being divided against itself, with one part willing to command another. Where that division is absent, the writ is a piece of paper, and the prisoner stays where he is.',
        },
        {
          heading: 'The mistake: rights are absolute',
          body:
            'The common mistake is to think a right either exists completely or not at all. Almost every right is limited, and the limits are where the real arguments happen. Free speech does not protect a threat or a lie that causes measurable harm, and the boundary is drawn differently in different countries. Freedom of movement does not include entering another country. The right to life is limited by the right to self-defence. The question is never "is this a right?" but "what is the scope of this right, who decides, and what happens when two rights collide?". A second mistake is to think that because rights conflict, they are arbitrary, or that a court which balances them is doing something other than law. They conflict because they protect different things, and the conflicts are resolved by procedures: a court, a legislature, a constitutional amendment. The procedures are the substance. A country with a long list of rights and no independent court has a list, not a system.',
        },
        {
          heading: 'What is not settled',
          body:
            'Whether social and economic rights are justiciable, meaning a court can enforce them, is argued. South Africa\'s constitution includes them and its Constitutional Court has ordered the state to provide housing and medicine in specific cases, which shows that it can be done. Whether it should be done by courts rather than legislatures is a different question, and the answer depends on whether you trust judges or parliaments more. A second open question is whether rights should be universal or sensitive to local conditions. A third is what to do when a right is protected in law and ignored in practice, which is the situation for most people in most countries most of the time. The documents are easy to write. The remedies are the hard part, and the gap between them is where the subject actually lives.',
        },
      ],
      connections: [
        'The sovereignty lesson asks who has the last word; rights are the limits a state accepts on its own last word.',
        'Constitutional law is the machinery that turns a right into a remedy.',
        'The history of the jury is a case study in an institution that protects a right by refusing to obey.',
      ],
      uncertainty:
        'Whether economic rights are enforceable by courts, whether rights are natural or legal, and how to close the gap between a declared right and an available remedy are all contested.',
      career:
        'Law, policing, journalism, civil service and any organisation that has to answer a complaint all depend on these procedures.',
      sources: [
        {
          label: 'Wikipedia, Habeas corpus (Bushell\'s Case and the writ)',
          url: 'https://en.wikipedia.org/wiki/Habeas_corpus',
        },
        {
          label: 'Stanford Encyclopedia of Philosophy, Rights',
          url: 'https://plato.stanford.edu/entries/rights/',
        },
        {
          label: 'United Nations, Universal Declaration of Human Rights (1948)',
          url: 'https://www.un.org/en/about-us/universal-declaration-of-human-rights',
        },
      ],
    },
  ],
};
