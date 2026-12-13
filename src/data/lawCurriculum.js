import { LAW_PROOF } from './lessonProof';
import { LAW_PUNISHMENT } from './lessonPunishment';
import { LAW_PROPERTY } from './lessonProperty';
import { LAW_TORTURE } from './lessonTorture';
import { LAW_BODY } from './lessonBody';
import { LAW_ALGORITHM } from './lessonAlgorithm';
import { LAW_EMERGENCY } from './lessonEmergency';
import { LAW_CORPORATION } from './lessonCorporation';
import { LAW_COMPLICITY } from './lessonComplicity';

export const LAW_CURRICULUM = {
  title: 'Law',
  modules: [
    {
      id: 'foundations',
      title: 'Foundations of Law',
      intro: 'What law is, why it exists, and how it is interpreted.',
      topics: [
        {
          id: 'rule-of-law',
          title: 'The Rule of Law',
          kicker: 'From Hammurabi to constitutional courts: why law binds power',
          minutes: 24,
          reviewed: false,
          story:
            'Every society has rules. But not every society has the rule of law. The difference is whether the rules bind the rulers as well as the ruled. In a dictatorship, the leader is above the law. In a state with the rule of law, even the president can be sued. This idea is older than democracy. It appears in the Magna Carta of 1215, which forced King John to accept that he was subject to the law. It appears in the US Constitution, which creates a government of laws, not of men. But the rule of law is not just a Western idea. It is a universal aspiration, and it is under threat in many places today. Understanding what the rule of law is, why it matters, and how it can fail is essential for anyone who wants to understand politics, justice and freedom.',
          sections: [
            {
              heading: 'What the rule of law means',
              body:
                'The [[jurisdiction]] of courts matters. The [[jurisprudence]] of law is deep. The [[rule of law]] is the principle that all persons and institutions are subject to and accountable to law that is fairly applied and enforced. It has several elements. First, the law must be clear and accessible, so that people know what is expected of them. Second, it must be applied equally to all, without favour or discrimination. Third, it must be enforced by independent courts, not by the executive. Fourth, it must protect fundamental rights, such as life, liberty and property. The rule of law is not the same as rule by law. A dictatorship can use law as a tool of control. The rule of law requires that the law itself is just and that it binds those who make it.',
            },
            {
              heading: 'Separation of powers',
              body:
                'The [[separation of powers]] is the division of government into legislative, executive and judicial branches. It was articulated by Montesquieu in 1748. The idea is that concentrating power in one branch leads to tyranny. Each branch checks the others: the legislature makes laws, the executive enforces them, and the judiciary interprets them. The [[judicial review]] is the power of courts to declare laws or executive actions unconstitutional. It is a check on the other branches. The separation of powers is not perfect. In practice, the branches overlap and influence each other. But it remains the most effective structural protection against tyranny.',
            },
            {
              heading: 'Common law and civil law',
              body:
                'There are two main legal traditions. [[Common law]] is developed by judges through decisions in cases. It is the basis of legal systems in the UK, the US, Canada, Australia and India. [[Civil law]] is based on written codes and statutes, derived from Roman law. It is used in most of continental Europe, Latin America and parts of Asia. The difference matters. Common law is flexible and evolves through cases. Civil law is more systematic and predictable. Both systems aim to provide justice, but they approach it differently. Common law trusts judges. Civil law trusts legislatures. The two systems are converging in practice, as both adopt elements of the other.',
            },
            {
              heading: 'Constitutional law',
              body:
                '[[Constitutional law]] defines the structure of government and the rights of citizens. It is the supreme law of the land. In most countries, the constitution is a written document. In the UK, it is unwritten, based on statutes, conventions and judicial decisions. Constitutions establish the framework of government: who has power, how it is exercised, and what limits exist. They also protect fundamental rights. The debate about constitutional interpretation is one of the most important in law. [[Originalism]] argues that the constitution should be interpreted according to its original meaning. The [[living constitution]] theory argues that it should be interpreted in light of contemporary values. Both have strengths and weaknesses.',
            },
            {
              heading: 'Criminal and civil law',
              body:
                '[[Criminal law]] defines crimes and their punishments. It is enforced by the state against individuals. The standard of proof is "beyond reasonable doubt," which is high. [[Civil law (disputes)]] governs disputes between private parties, such as contracts and torts. The standard of proof is "on the balance of probabilities," which is lower. A [[tort]] is a civil wrong that causes harm, such as negligence or defamation. A [[contract]] is a legally binding agreement. The distinction between criminal and civil law matters because the consequences differ. Criminal law can imprison. Civil law can only award damages. The two systems reflect different values: criminal law protects society, while civil law compensates victims.',
            },
            {
              heading: 'Due process and habeas corpus',
              body:
                '[[Due process]] is the requirement that the government follow fair procedures before depriving a person of life, liberty or property. It includes the right to a fair trial, the right to legal representation, and the right to be heard. [[Habeas corpus]] is a legal principle that requires a person under arrest to be brought before a judge. It prevents unlawful detention. These principles are ancient. Habeas corpus dates back to medieval England. They are essential protections against arbitrary power. Without them, the government could imprison anyone without cause. They are the minimum guarantees of a free society.',
            },
            {
              heading: 'Precedent and stare decisis',
              body:
                '[[Precedent]] is a previous court decision that guides future cases. It is the basis of common law reasoning. [[Stare decisis]] is the doctrine that courts should follow precedent. It promotes consistency and predictability. But it is not absolute. Courts can overrule precedent when it is clearly wrong or when circumstances have changed. The tension between following precedent and adapting to new circumstances is a constant in law. It reflects the broader tension between stability and change. Law must be stable enough to provide guidance but flexible enough to adapt to new realities.',
            },
            {
              heading: 'Natural law and legal positivism',
              body:
                '[[Natural law]] is the theory that law should reflect universal moral principles. It is associated with thinkers like Aquinas and Locke. [[Positive law]] is law that is enacted by a legitimate authority, regardless of its moral content. [[Legal positivism]] argues that law is what the state enacts. [[Legal realism]] argues that law is what judges actually do, not what they say. The debate between these theories is one of the oldest in jurisprudence. It asks whether an unjust law is really a law. Natural lawyers say no. Positivists say yes, but it may be morally wrong. The debate matters because it affects how judges decide hard cases and how citizens respond to unjust laws.',
            },
            {
              heading: 'Human rights and international law',
              body:
                '[[Human rights]] are rights inherent to all human beings, regardless of nationality, sex, religion or other status. They are enshrined in international law, such as the Universal Declaration of Human Rights. [[International law]] is the set of rules that govern relations between states. It is based on treaties, custom and general principles. [[Sovereignty]] is the supreme authority of a state within its territory. It is the foundation of international law. The tension between sovereignty and human rights is one of the most important in international law. States claim the right to govern themselves, but the international community claims the right to intervene when human rights are violated. The balance is contested and constantly evolving.',
            },
            {
              heading: 'Worked example: a search without a warrant',
              body:
                'Suppose police search a person\'s home without a warrant and find evidence of a crime. In a country with the rule of law, the evidence may be excluded from trial. This is the exclusionary rule. It protects the right to privacy and deters police misconduct. But it can also let guilty people go free. The trade-off is between protecting rights and punishing crime. Different countries balance this differently. The US has a strong exclusionary rule. The UK is more flexible. The example shows that the rule of law is not about perfect outcomes but about fair processes. It is about how decisions are made, not just what decisions are made.',
            },
            {
              heading: 'Insight: law is not justice',
              body:
                'The insight of jurisprudence is that law is not the same as justice. Law is a system of rules. Justice is a moral ideal. The two can diverge. A law can be legal but unjust, as in segregation laws. A just outcome may require breaking the law, as in civil disobedience. The gap between law and justice is where the most important legal and political debates live. Law is necessary for justice, because without rules there is no order. But law is not sufficient for justice, because rules can be unfair. The challenge for every legal system is to narrow the gap between what is legal and what is just.',
            },
            {
              heading: 'The mistake: law is just rules',
              body:
                'The common mistake is to think of law as just a set of rules. Law is also a system of institutions, practices and values. It includes courts, lawyers, procedures and traditions. It is shaped by politics, economics and culture. A second mistake is to assume that law is neutral. It is not. Law reflects the values and interests of those who make it. A third mistake is to assume that more law means more justice. Sometimes it does, but sometimes more law means more complexity, more cost and more injustice. The quality of law matters more than the quantity.',
            },
            {
              heading: 'What is still argued',
              body:
                'The deepest dispute is about the relationship between law and morality. Should law reflect moral principles, or should it be neutral? The debate is not settled. A second dispute is about judicial activism. Should judges interpret the law broadly to achieve just outcomes, or should they stick to the text? The debate divides liberals and conservatives. A third dispute is about international law. Is it really law, or is it just politics? The question matters because international law is the only framework for global governance, and its weakness is a major problem in a globalised world.',
        },
      ],
          connections: [
            'Sovereignty explains why states claim supreme authority within their territory.',
            'Human rights connect to international law and the protection of individuals.',
            'Constitutional law connects to political science and the design of government.',
            'Natural law connects to philosophy and the debate about universal morality.',
          ],
          uncertainty:
            'How to balance sovereignty and human rights, how to interpret constitutions, and how to make international law effective are all open questions.',
          career:
            'Law, judiciary, human rights advocacy, diplomacy and policy all depend on this material.',
          sources: [
            {
              label: 'Wikipedia, Rule of law',
              url: 'https://en.wikipedia.org/wiki/Rule_of_law',
            },
            {
              label: 'Wikipedia, Separation of powers',
              url: 'https://en.wikipedia.org/wiki/Separation_of_powers',
            },
            {
              label: 'Wikipedia, Common law',
              url: 'https://en.wikipedia.org/wiki/Common_law',
            },
            {
              label: 'Wikipedia, Jurisprudence',
              url: 'https://en.wikipedia.org/wiki/Jurisprudence',
            },
          ],
        },
      ],
    },
  ],
};

LAW_CURRICULUM.modules.push(LAW_PROOF);
LAW_CURRICULUM.modules.push(LAW_PUNISHMENT);
LAW_CURRICULUM.modules.push(LAW_PROPERTY);
LAW_CURRICULUM.modules.push(LAW_TORTURE);
LAW_CURRICULUM.modules.push(LAW_BODY);
LAW_CURRICULUM.modules.push(LAW_ALGORITHM);
LAW_CURRICULUM.modules.push(LAW_EMERGENCY);
LAW_CURRICULUM.modules.push(LAW_CORPORATION);
LAW_CURRICULUM.modules.push(LAW_COMPLICITY);
