import { POLITICS_SOVEREIGNTY } from './lessonSovereignty';
import { POLITICS_ANARCHISM } from './lessonAnarchism';
import { POLITICS_RIGHTS } from './lessonRights';
import { POLITICS_JUSTICE } from './lessonJustice';
import { POLITICS_NUCLEAR } from './lessonNuclearPolitics';
import { POLITICS_KASHMIR } from './lessonKashmir';
import { POLITICS_INDIA_POST } from './lessonIndiaPost';
import { POLITICAL_SCIENCE_GENUINE } from './lessonPoliticalScienceGenuine';
// Human-written curriculum for VELORA. Political Science had 71 Atlas topics and
// no curriculum, so every one of them reported itself as a field with nothing
// written behind it. Topic titles here match the Atlas exactly, because the
// resolver matches on the title and a near miss is the same as no lesson.
export const POLITICAL_SCIENCE_CURRICULUM = {
  name: 'Political Science',
  description: 'Who gets to decide, on what authority, and what stops them.',
  modules: [
    {
      id: 'foundations-of-political-thought',
      title: 'Foundations of political thought',
      intro: 'Two words that carry most of the subject: the thing that rules, and the rule that the ruled have a say.',
      topics: [
        {
          id: 'state',
          title: 'State',
          kicker: 'The organisation that claims the right to use force',
          minutes: 15,
          story: 'A state is not a country on a map or a government in a building. It is an organisation that claims two things at once: that it may use physical force inside a territory, and that nobody else may. Everything else about it - tax, courts, borders, the passport in your drawer - follows from that claim being accepted by enough people that it does not have to be enforced every morning.',
          sections: [
            {
              heading: 'The definition that stuck',
              body: 'Max Weber gave the standard answer in a 1919 lecture, Politics as a Vocation: a state is a human community that successfully claims the {{monopoly of violence}} within a given territory. Two words in that sentence are doing the work. Monopoly means rival claimants are not tolerated, which is what separates a state from a militia, a gang or a company with guards. Successfully means the claim is a claim, not a fact: it holds while people accept it, and the study of states that stopped being accepted is the study of civil war.',
            },
            {
              heading: 'Four words people use as one',
              body: 'A nation is a group of people who believe they belong together, usually through language, history or a story about descent. A state is the organisation that rules a territory. A government is the group currently in charge of that organisation. A country is the whole package as a piece of geography and international paperwork. The distinctions earn their keep because the interesting cases are mismatches: a nation with no state (the Kurds), a state with many nations (India, Nigeria), and a state whose government has fled or collapsed while the state’s seat at the United Nations stays exactly where it was.',
            },
            {
              heading: 'The legal test, and the fight over its last line',
              body: 'The 1933 Montevideo Convention lists four qualifications: a permanent population, a defined territory, a government, and the capacity to enter into relations with other states. The first three are checkable. The fourth is where the argument lives. If recognition by others is what makes a state, then a functioning country can be denied statehood by its neighbours, which is the constitutive theory. If meeting the four tests is enough, recognition merely acknowledges what already exists, which is the declaratory theory. Most international lawyers prefer the declaratory reading and most diplomacy behaves as though the constitutive one were true, which is not a comfortable place for a discipline to sit.',
            },
            {
              heading: 'The one idea',
              body: 'A state is the organisation that claims a monopoly on legitimate force inside a territory, and the claim holds only while it is accepted.',
            },
            {
              heading: 'Worked example',
              body: 'Take a territory with a permanent population, defined borders, a government that collects tax and runs schools, and its own passport and foreign ministry. Three of the four Montevideo tests pass without argument. The fourth depends on how many other states will deal with it: Taiwan meets the criteria and is recognised by roughly a dozen governments, so the declaratory theory calls it a state and the constitutive theory calls it a claimant. Run the same test on the Republic of China in 1945 and on Somaliland today and you get three different answers from the same four rules, which is the point of working an example rather than memorising the list.',
            },
            {
              heading: 'Common mistake',
              body: 'People say “the state” when they mean the government of the day, and then cannot explain why a state can survive a revolution that replaces every minister. The state is the permanent apparatus: the tax office, the courts, the army, the records. A government is a tenant. The second mistake is to think a {{failed state}} has no government. It usually has several, which is the problem: rival authorities, no single monopoly, and a seat in New York that nobody can take away.',
            },
            {
              heading: 'Remember it',
              body: 'Monopoly, territory, acceptance. Three checks: (1) Which word in Weber’s definition does the most work, and why? (2) Name the four Montevideo tests and say which one is argued over. (3) Explain the difference between a nation and a state using one example of each.',
            },
            {
              heading: 'Go deeper',
              body: 'Read Weber’s lecture, which is short and was given to students rather than to lawyers. Then read Charles Tilly’s chapter “War Making and State Making as Organized Crime” (1985), which argues that European states were protection rackets that grew up, and then his Coercion, Capital, and European States for the full case. For the myth-busting, Andreas Osiander’s 2001 article on the “Westphalian myth” shows that the 1648 treaties did not establish the sovereign state system people say they did.',
            },
            {
              heading: 'Difficult words',
              body: '{{monopoly of violence}}: only the state may use force legitimately. {{sovereignty}}: no higher authority inside the territory. {{legitimacy}}: the belief that makes obedience voluntary. {{failed state}}: a state that keeps the seat and loses the control.',
            },
          ],
          connections: [
            'Sovereignty is the legal claim the state makes, and legitimacy is the social one.',
            'Hobbes’ social contract is the classic argument for why anyone would accept a state at all.',
            'War and state formation are one history, which is where Tilly and military history meet.',
          ],
          uncertainty: 'Whether recognition creates statehood or merely acknowledges it has never been settled, because settling it would decide several live disputes at once. Weber’s definition is also weaker than it sounds: many states never achieve a monopoly and are still called states, which suggests the definition describes an aspiration as much as a fact.',
          career: 'Diplomacy, international law, humanitarian logistics and public administration all turn on the same question: which authority is entitled to decide here, and who will obey it.',
          sources: [
            { label: 'Encyclopaedia Britannica, “State” (the concept and its history)', url: 'https://www.britannica.com/topic/state-sovereign-political-entity' },
            { label: 'Wikipedia, “State (polity)” (definitions, including Weber’s)', url: 'https://en.wikipedia.org/wiki/State_(polity)' },
            { label: 'Wikipedia, “Montevideo Convention” (the 1933 criteria for statehood)', url: 'https://en.wikipedia.org/wiki/Montevideo_Convention' },
          ],
        },
        { id: "democracy", title: "Democracy", kicker: "Rule by the people, after you decide who counts as the people", minutes: 19,
        story: "The word dēmokratia was coined in the middle of the fifth century BCE from two Greek words: dēmos, the people, and kratos, rule. It named the political systems of some Greek city-states, especially Athens. The translation sounds simple enough: rule by the people. Athens, however, had a narrower idea. The [[demos]] was not everyone who lived there. It was a minority of free adult males. Encyclopaedia Britannica notes that democracy is generally understood since the mid-twentieth century to include all or nearly all adult citizens, but that is a recent understanding, not an ancient one. The word has always carried a fight inside it. Before you can ask whether a country is democratic, you have to ask who was allowed to count, who was left outside, and what those inside were actually allowed to decide.",
        sections: [
          { heading: "A method, not a mood", body: "The Stanford Encyclopedia of Philosophy defines [[democracy]] broadly as a method of collective decision making in which the participants have a kind of equality at an essential stage of the process. That definition is deliberately spare. It tells you what to look for: decisions that bind the whole group, and a process in which members have equal standing at a point that matters.\n\nDemocracy can take many institutional forms. In a [[direct democracy]], citizens themselves decide laws or policies through assemblies or referendums. In a [[representative democracy]], citizens choose representatives who decide for them. The equality can be thin, as when every adult has one vote in a competitive election, or thicker, as when people also have real access to information, deliberation and the ability to organise. The Stanford entry stresses that \"democracy\" may refer to any of these arrangements, and that the job of normative theory is to judge which forms are morally desirable, not merely to define the word.\n\nArguments about democracy often talk past each other. One person is asking whether a country has free elections. Another is asking whether money dominates those elections. A third is asking whether citizens have enough time, education and information to take part. All three are asking about equality, but at different stages of the process." },
          { heading: "Who belongs? The boundary comes first", body: "Before a group can rule itself, it must decide who is in the group. The Stanford Encyclopedia calls this the [[boundary problem]]. Should all adults in a territory have the right to participate? Should long-term residents who are not citizens? Should children? Once the boundary is drawn, a second question follows: who is bound by the decision? People who are excluded from the vote may still have to obey the laws.\n\nBritannica lists the unit and the demos as the first two fundamental questions of democracy. What is the appropriate association: a town, a country, a business corporation, a university or an international organisation? And within that association, who should enjoy full citizenship? The historical record shows how much the answer can change. The demos in ancient Athens was a small minority of the population. Britain in the nineteenth century limited the vote to sufficiently propertied adult males before extending it over time. A country can hold impeccable elections and still be far from political equality if a large share of the people who live under its laws has no voice in making them." },
          { heading: "How should the people govern?", body: "Britannica lays out five opening questions: what the unit should be, who belongs to the demos, how citizens should govern, whose views should prevail when they disagree, and what should count as a proper majority. To those it adds the deepest question: why should the people rule at all? Why is democracy better than an aristocracy of the most qualified or a single ruler?\n\nThe practical answers vary. A small town may use a citizens’ assembly; a large country may use a parliament, a president, courts and elections. The choice is not just technical. It changes who can be heard and what kind of reason counts in debate. It also determines how a losing minority can challenge a decision later. A crude version of [[majority rule]] says that whichever side gets more votes wins. But during [[equal|political equality]] participation, the character of the vote matters: was the issue explained? Could the minority speak? Is there a next election? Does a court or a constitution protect basic rights against a temporary majority?" },
          { heading: "Two kinds of reason to support it", body: "The Stanford Encyclopedia separates the justification of democracy into two broad families. An [[instrumental justification]] says that democracy is good because it tends to produce good outcomes. An [[intrinsic justification]] says that democracy is good because some value is built into the process itself.\n\nInstrumental arguments come in several forms. One says democracy produces relatively good laws and policies. Another, often called an [[epistemic justification]] of democracy, says that under the right conditions democracy is more reliable than alternatives at getting decisions right. Rousseau argued that a sufficiently informed populace, with no communication among citizens, would produce a general will from the many small differences among their views. John Dewey argued that democracy involves consultation and discussion that uncover social needs and troubles. A third instrumental argument says participation improves the characters of citizens: people who must justify themselves to others learn to listen and to think in terms of the common good. Mill and others have made this kind of argument. A fourth, associated with James Buchanan and Gordon Tullock, treats constitutional democracy as a way for people to agree on rules that protect their rights and manage problems markets cannot solve.\n\nIntrinsic arguments do not dismiss outcomes. They add that certain forms of decision making are valuable in themselves. One appeals to liberty: if each person should be master of their own life, and collective decisions shape that life, then each should have an equal voice. Another appeals to [[public justification]]: laws are legitimate when they can be justified to each citizen through free and reasoned debate among equals. Jürgen Habermas’s deliberative theory and the work of John Rawls and Joshua Cohen are important versions of this view. A third appeals to equality: when people disagree about how to shape their shared society, giving each an equal say is a public way to treat them as equals even though decisions may go against them." },
          { heading: "The case against, and the problem of participation", body: "The Stanford Encyclopedia does not present democracy as an obvious winner. It records serious instrumental objections. Hobbes argued that democracy encourages destabilising disagreement, and that individual citizens or politicians may lack a strong sense of responsibility for legislation because no single person makes a large difference. Modern research also documents motivated reasoning: citizens often process information to confirm their political identity rather than to find the truth. Some theorists use such findings to argue against democracy, while more modest versions argue for improving it.\n\nThere is also a structural problem with participation. Robust deliberative democracy asks citizens to understand politics, follow arguments and take part intelligently. That takes time and attention, and most people also have jobs, families and other obligations. If only a few participate intensively, equality of political power can suffer. The Stanford Encyclopedia calls this the problem of democratic participation. It reviews replies such as elite theories of democracy, interest-group pluralism and the idea of a division of democratic labour. In a complex society, no single citizen can investigate every policy. A [[deliberative democracy]] can work through many institutions and associations, with different people contributing in different ways. But the question of who carries the burden and who gets heard remains open." },
          { heading: "What citizens owe each other", body: "Democracy is not only a set of rules for governments. It also makes demands on citizens. The Stanford Encyclopedia discusses duties to vote, duties to promote justice through principled disobedience, and duties to accommodate disagreement through compromise and public justification. Rawls calls one version a duty of civility: citizens and officials should be ready to give mutually acceptable reasons for important laws. That does not mean everyone must agree. It means that when deep disagreement remains, people are still expected to treat one another as free and equal partners in a shared political project.\n\nThis is the everyday edge of the theory. The question of [[political authority]] asks whether a person has a reason to obey a democratic decision they opposed. If a person believes a law is seriously unjust, should they obey it? If a compromise gives them only part of what they think is right, when is that a sell-out and when is it respect for fellow citizens? The Stanford Encyclopedia treats these as live moral questions, not settled by the definition of democracy." },
          { heading: "When a town closes its library", body: "Suppose a city of 100,000 people votes, 51 percent to 49 percent, to close a neighbourhood library. Is that democratic? The percentage alone cannot answer the question. Start with the boundary: were all adult residents entitled to vote, including tenants and recent arrivals? Were the people who used the library but could not vote, such as children, represented in the debate? Next, the process: did voters know the budget alternatives, or was the choice framed as \"close the library or raise taxes\" when other options existed? Was the losing side given time and information to argue? Then, the aftermath: can the decision be challenged in an election or a court, or is it final and insulated from review?\n\nThe example also shows the difference between instrumental and intrinsic reasons. A supporter might argue that the library is inefficient and closing it will improve city services. A critic might answer that even a correct budget decision made without fair participation fails to treat residents as equals. Both are arguments about democracy. They are not measuring the same thing, and a city can fail one standard while passing the other." },
          { heading: "The boundary problem never ends", body: "The sources leave several deep disagreements open. Should democracy be valued mainly for better outcomes, or mainly because it respects liberty and equality? How much participation is actually required for a system to be democratic? When is a majority constrained by courts, constitutions or minority rights? How should the boundary problem be handled for migrants, children, future generations or people affected by a country’s decisions without living in it?\n\nThere is also disagreement about what the evidence shows. If citizens rely on motivated reasoning, does that mean they should have less say, or that the conditions under which they deliberate and receive information should be improved? The Stanford Encyclopedia’s instrumental objections and intrinsic defences do not resolve that question. Democracy remains a method whose defenders agree that equality matters, while disagreeing about where equality must operate and how far it must reach." },
        ],
        connections: ["Philosophy: democracy raises questions about authority, liberty, equality and what makes a law legitimate.", "Constitutions and law: courts and written rules can protect minorities from temporary majorities.", "Economics: public choice theory treats democratic rules as devices for managing conflict and externalities.", "Media and information: citizens cannot deliberate well if they cannot tell truth from propaganda."],
        uncertainty: "There is broad agreement that democracy involves collective decision making with some form of equality among participants. There is no consensus on whether its best defence is instrumental or intrinsic, how much participation is required, or how the boundary of the demos should be drawn.",
        career: "Political scientists, policy analysts, election observers, lawyers and civil society organisers work on these questions. The practical task is often to make an institution more equal and more responsive; the theoretical task is to say what standard it should meet.",
        sources: [
          { label: "Encyclopaedia Britannica, \"Democracy\"", url: "https://www.britannica.com/topic/democracy" },
          { label: "Stanford Encyclopedia of Philosophy, \"Democracy\"", url: "https://plato.stanford.edu/entries/democracy/" },
          { label: "United Nations: Democracy", url: "https://www.un.org/en/global-issues/democracy" },
        ] },
      ],
    },
    {
      id: 'institutional-foundations',
      title: 'Institutional foundations',
      intro: 'The rules that decide who may do what, and the counting rule that decides who wins.',
      topics: [
        {
          id: 'constitution',
          title: 'Constitution',
          kicker: 'The rulebook that the rulers cannot rewrite when they lose',
          minutes: 16,
          story: 'A constitution is not a description of how a country is governed. It is an attempt to make some of those arrangements hard to change, and to make the ones that are easy to change go through a process that takes longer than a temper. The United States wrote one in 1787 that has been amended twenty-seven times in more than two centuries. India wrote one that took three years and is now the longest in the world. The United Kingdom never wrote one at all, and still runs on rules that bind ministers as tightly as any document.',
          sections: [
            {
              heading: 'What a constitution actually does',
              body: 'Three jobs, and only the first is obvious. It constitutes: it creates offices and says who fills them and how. It limits: it says what those offices may not do, which is the part that makes it worth the paper. And it preserves: it sets out how it can be changed, usually in a way that a single election cannot achieve. {{Constitutionalism}} is the name for the second job, and a document that does only the first is a description of power, not a limit on it.',
            },
            {
              heading: 'Rigid and flexible, and the price of each',
              body: 'The American amendment rule is the standard example of {{entrenchment}}: two-thirds of both houses of Congress propose, and three-quarters of the state legislatures ratify. That is 290 representatives, 67 senators and 38 states, which is why the Equal Rights Amendment passed Congress in 1972 and still failed, because too few states ratified before the deadline. A flexible constitution, which the United Kingdom has by convention, can change with an ordinary act of Parliament and therefore responds quickly. The trade is real in both directions: rigidity protects a minority from a temporary majority and also protects a bad rule from a good one.',
            },
            {
              heading: 'Who decides what the words mean',
              body: 'A written limit is only a limit if someone can enforce it, and in most systems that someone is a court exercising {{judicial review}}. The United States established the power in Marbury v. Madison in 1803, when Chief Justice Marshall struck down part of a law in a case he had been asked to decide the other way. India wrote the power in more cautiously and then made it permanent in Kesavananda Bharati in 1973, where a thirteen-judge bench held that Parliament may amend the Constitution but may not destroy its {{basic structure}}. The United Kingdom takes the opposite position, called {{parliamentary sovereignty}}: courts apply statutes and cannot set them aside.',
            },
            {
              heading: 'The one idea',
              body: 'A constitution is a set of rules about power that is deliberately harder to change than ordinary law, enforced by someone other than the people it limits.',
            },
            {
              heading: 'Worked example',
              body: 'Follow a proposed amendment in the United States. It needs 290 votes in the House and 67 in the Senate, which is a supermajority no party has held comfortably in decades. Then it goes to the states, and 38 must ratify, which means the thirteen least enthusiastic states effectively hold a veto. Now compare India: an amendment needs a special majority in each house, and only amendments touching federalism or the courts need half the states. Two countries, both calling the result a constitution, with different arithmetic deciding what is possible. That arithmetic is the constitution, more than the prose is.',
            },
            {
              heading: 'Common mistake',
              body: 'People assume a written constitution means protected rights, and cite the document rather than the enforcement. The Weimar Constitution of 1919 had an unusually generous bill of rights and was suspended by emergency decree in 1933. The second mistake is to say Britain has no constitution. It has one, spread across statutes, common law, conventions and works of authority, and it is not written down in one place, which is a different claim. The third is to think the text settles disputes by itself: every hard case is a fight over a sentence that both sides can quote.',
            },
            {
              heading: 'Remember it',
              body: 'Constitute, limit, preserve. Three checks: (1) Why is an amendment rule more important than a bill of rights? (2) What did Kesavananda Bharati decide, and why was it 7 to 6? (3) Explain how the United Kingdom limits power without a written constitution.',
            },
            {
              heading: 'Go deeper',
              body: 'Read Federalist 78, where Hamilton argues for judicial review in a few pages and does it better than most textbooks. Then read a summary of Kesavananda Bharati and notice how narrowly the doctrine survived: seven judges to six, and a case that has been cited in dozens of countries since. For the opposite view, read Dicey on parliamentary sovereignty, which is a defence of a system without review rather than an attack on one.',
            },
            {
              heading: 'Difficult words',
              body: '{{constitutionalism}}: power limited by rules the powerful cannot rewrite. {{judicial review}}: courts striking down unconstitutional law. {{entrenchment}}: change requires more than a majority. {{basic structure}}: the Indian limit on what an amendment may destroy. {{parliamentary sovereignty}}: Parliament may pass any law, and no court may set it aside.',
            },
          ],
          connections: [
            'Democracy is the theory a constitution tries to make durable.',
            'Electoral systems are fixed in the same documents, and the choice is often the contested part.',
            'Rights in a constitution are a branch of political philosophy before they are a branch of law.',
          ],
          uncertainty: 'Whether judges or legislatures should have the last word on rights is one of the live arguments of the subject, and it does not resolve, because the two answers protect different things. Whether the Indian basic structure doctrine is legitimate, given that no article of the Constitution names it, is still argued inside India.',
          career: 'Constitutional drafting, legislative counsel, election administration and rights litigation all begin with the same skill: reading a clause and asking who can enforce it.',
          sources: [
            { label: 'Encyclopaedia Britannica, “Constitution” (codified and uncodified forms)', url: 'https://www.britannica.com/topic/constitution-politics-and-law' },
            { label: 'Wikipedia, “Constitution of India” (adopted 1949, in force 1950)', url: 'https://en.wikipedia.org/wiki/Constitution_of_India' },
            { label: 'Wikipedia, “Basic structure doctrine” (Kesavananda Bharati, 1973)', url: 'https://en.wikipedia.org/wiki/Basic_structure_doctrine' },
          ],
        },
        {
          id: 'electoral-systems',
          title: 'Electoral Systems',
          kicker: 'The counting rule decides who wins before anyone votes',
          minutes: 16,
          story: 'Two countries can hold a free and fair election on the same day and produce parliaments that look nothing alike. The difference is not the voters. It is the counting rule, chosen years earlier, usually by people who expected to benefit from it. A voting system is a machine that takes a pile of preferences and turns it into seats, and every machine of that kind has a bias built into its shape.',
          sections: [
            {
              heading: 'The plurality machine',
              body: '{{First-past-the-post}} divides the country into single-member districts and gives each to whoever has the most votes, majority or not. Three candidates on 40, 35 and 25 per cent produce a winner opposed by 60 per cent of the people in that seat. Its defenders say the arithmetic is transparent and that it produces one-party government with a clear mandate. Its critics say the 25 per cent is not represented at all, which is true, and that the party with fewer votes nationwide can win more seats, which has happened in the United Kingdom more than once.',
            },
            {
              heading: 'The proportional machines',
              body: '{{Proportional representation}} starts from the other end: a party’s share of seats should roughly match its share of votes. List systems do this by electing several members per district from a published list. The single transferable vote does it by letting voters rank candidates in multi-member districts and transferring surplus votes until every seat is filled by a quota, usually the Droop quota: total votes divided by seats plus one, plus one vote. Mixed systems, such as Germany’s and New Zealand’s, elect half the house by district and then top up from a list until the total is proportional, which is why a party below a threshold can be shut out entirely.',
            },
            {
              heading: 'Why the rule shapes the party system',
              body: 'Maurice Duverger observed in 1951 that plurality districts tend towards two parties and proportional systems towards several, and the observation is now called {{duverger law}}, though it is a tendency rather than a law. The mechanism is psychological as much as mechanical: if your preferred candidate cannot win in your district, you vote for the least bad of the two who can, which is {{tactical voting}}, and the party you actually wanted never gets the vote that would have kept it alive. The exceptions matter: India uses plurality districts and has a genuinely multi-party system, which is the standard counterexample and the reason the word “law” is contested.',
            },
            {
              heading: 'The one idea',
              body: 'An electoral system is a counting rule with a built-in bias, and choosing it is a political act, not a technical one.',
            },
            {
              heading: 'Worked example',
              body: 'Run a three-seat election under a list system with 100,000 valid votes and four parties on 45,000, 30,000, 15,000 and 10,000. The Droop quota is 100,000 divided by four, plus one, which is 25,001. The first party elects one member and has 19,999 left over. The second elects one and has 4,999 left. The third and fourth have less than a quota, so the last seat goes to whoever has the largest remainder, which is the first party’s surplus. Final result: two seats to the largest party, one to the second. Now run the same votes through three single-member districts of equal size and the answer could be three seats to the first party, because a plurality in every district is not the same as a majority of the country.',
            },
            {
              heading: 'Common mistake',
              body: 'People assume proportional means fair and stop there. Every proportional system has a threshold, a district size or a rounding rule that can exclude a minority entirely, which is why a five per cent cut-off decides more outcomes in Germany than most voters realise. The second mistake is to think {{gerrymandering}} is an American curiosity. Drawing boundaries to favour a party was named after Elbridge Gerry in Massachusetts in 1812 and has been practised wherever the line-drawer also benefits from the line. The third is to believe one person one vote means one person one influence: district size, boundary and threshold all break the equality that sentence implies.',
            },
            {
              heading: 'Remember it',
              body: 'Rules produce outcomes before votes do. Three checks: (1) How can a party lose the vote and win the most seats? (2) Compute a Droop quota for 60,000 votes and four seats. (3) Name the psychological mechanism Duverger uses, not just the mechanical one.',
            },
            {
              heading: 'Go deeper',
              body: 'Read Duverger on the two-party tendency, then look up the Gallagher index and calculate disproportionality for one election you followed. For an experiment that worked, read how New Zealand replaced first-past-the-post with a mixed system after a 1993 referendum, and what happened to the number of parties afterwards. For the defences of plurality, read anything by its defenders on the value of a single party being able to govern alone.',
            },
            {
              heading: 'Difficult words',
              body: '{{first-past-the-post}}: most votes wins, majority not needed. {{proportional representation}}: seats follow vote share. {{tactical voting}}: voting for who can win, not who you want. {{duverger law}}: plurality tends to two parties. {{gerrymandering}}: boundaries drawn to win.',
            },
          ],
          connections: [
            'The party system a country gets is largely set by the counting rule written into its constitution.',
            'Turnout and representation are the two measurements that make these differences visible.',
            'Comparative politics is built on exactly this comparison, system against system.',
          ],
          uncertainty: 'Which system produces better government is unresolved, and the studies that claim an answer usually measure one thing and infer another. Turnout, representation, stability and accountability pull in different directions, and no rule wins on all four, which is why the argument is really about which of the four a country values.',
          career: 'Election administration, boundary review, political risk analysis and campaign strategy all rest on knowing precisely how the counting rule converts votes into power.',
          sources: [
            { label: 'Encyclopaedia Britannica, “Proportional representation” (list systems and quotas)', url: 'https://www.britannica.com/topic/proportional-representation' },
            { label: 'Wikipedia, “First-past-the-post voting” (the plurality rule and its criticism)', url: 'https://en.wikipedia.org/wiki/First-past-the-post_voting' },
            { label: 'Wikipedia, “Duverger’s law” (the 1951 observation and its exceptions)', url: 'https://en.wikipedia.org/wiki/Duverger%27s_law' },
          ],
        },
      ],
    },
    {
      id: 'political-theory-contested',
      title: 'Political theory, contested',
      intro: 'A body of argument that began by asking who was left out of the word citizen.',
      topics: [
        {
          id: 'feminism',
          title: 'Feminism',
          kicker: 'A political argument that started with a question about who counts',
          minutes: 16,
          story: 'In 1792 a woman published an argument that the rights being claimed for men in France and America belonged to women too, and that the reason they did not have them was education rather than nature. Mary Wollstonecraft’s Vindication was not the first thing written on the subject and it was the first to make the political case in public. Two centuries later, the argument has split into schools that disagree about almost everything except the premise: the arrangements that distribute power between men and women are political, and therefore changeable.',
          sections: [
            {
              heading: 'The first demand was legal, not personal',
              body: 'The nineteenth-century movement organised around specific legal incapacities. A married woman in England could not own property separately from her husband until the Married Women’s Property Acts of 1870 and 1882. The vote came later and unevenly: New Zealand in 1893, most of the United Kingdom in 1918 with a property qualification and equal franchise in 1928, the United States in 1920 through the Nineteenth Amendment, Switzerland in 1971, and Saudi Arabia at municipal level in 2015. The dates are the argument: {{suffrage}} was not granted at a natural moment in the development of democracy. It was won, repeatedly, against people who said the time was not right.',
            },
            {
              heading: 'The second wave moves the boundary of the political',
              body: 'Simone de Beauvoir’s The Second Sex (1949) made the philosophical move that everything after it had to answer: one is not born a woman, one becomes one, and the becoming is done by a society with an interest in the result. Betty Friedan’s The Feminine Mystique (1963) named the unhappiness of educated housewives as a political problem rather than a private failing. Carol Hanisch’s 1970 essay put the slogan on it: the personal is political. The claim is not that everything is a state matter. It is that the distribution of labour inside a household is a distribution of power, and that a question nobody counted as political was being settled without argument.',
            },
            {
              heading: 'The critique that changed the subject',
              body: 'Kimberlé Crenshaw’s 1989 paper on {{intersectionality}} showed that disadvantages do not add. In DeGraffenreid v General Motors in 1976, Black women argued that the company’s hiring practices discriminated against them; the court rejected the claim on the reasoning that the company hired women, and hired Black men, so there was no discrimination against a protected class. The category the law offered could not see the position the women were in. That is the general point: a movement that speaks for women as a single group will represent the most advantaged women in it, and the same is true of any movement that speaks for a class or a race.',
            },
            {
              heading: 'The one idea',
              body: 'Feminism is the argument that the distribution of power between men and women is political, and the correction that no single category captures how that distribution falls on everyone.',
            },
            {
              heading: 'Worked example',
              body: 'Take a policy that looks neutral: a workplace requirement to be available for overtime at short notice. Now trace it twice. For a worker with no caring responsibilities it is a scheduling inconvenience. For a worker who is the default carer for a child or a parent, it is a filter that removes her from promotion, and it does so without anyone deciding to exclude her. Crenshaw’s point adds the next step: the carer who is also a recent immigrant, or the only person of her ethnicity on the floor, faces the same filter plus a set of others that do not combine arithmetically. The policy did not mention gender or race, and it still sorted people by both.',
            },
            {
              heading: 'Common mistake',
              body: 'The first mistake is to treat feminism as a single position. It contains arguments between radical, liberal, socialist, Black, postcolonial and {{patriarchy}}-sceptical traditions that disagree about causes and remedies, and Judith Butler’s Gender Trouble (1990) goes as far as questioning the category of woman that the movement had been built on. The second mistake is to think it finished with the vote. The gaps that remain are measurable: pay, unpaid care, political representation and violence, each documented annually and each disputed annually. The third is to read the word as a claim about men rather than about a structure.',
            },
            {
              heading: 'Remember it',
              body: 'Legal exclusion, then the private as political, then the correction. Three checks: (1) What did the property acts of 1870 and 1882 change, and why did it matter before the vote? (2) State Crenshaw’s argument without using the word intersectionality. (3) Why does the wave metaphor mislead?',
            },
            {
              heading: 'Go deeper',
              body: 'Read Wollstonecraft’s dedication and first three chapters, which are angrier and more concrete than their reputation. Then Beauvoir’s introduction to The Second Sex, where the philosophical claim is set out, and Crenshaw’s 1989 paper, which is short and does the work with cases rather than abstractions. For the contemporary argument, read about the #MeToo movement, which began with Tarana Burke in 2006 and became a mass event in 2017, and note how quickly it moved from testimony to legal change and back.',
            },
            {
              heading: 'Difficult words',
              body: '{{suffrage}}: the right to vote, and the record of who was denied it. {{patriarchy}}: authority held by men by default. {{intersectionality}}: Crenshaw’s argument that disadvantages combine rather than add.',
            },
          ],
          connections: [
            'Democracy is the theory this argument holds to its own promises about who counts.',
            'Rights and equality are the two concepts in political philosophy it works through most often.',
            'The history of suffrage is a case study in how law changes, which is the history field beside it.',
          ],
          uncertainty: 'Whether the wave metaphor describes anything real is disputed, and many historians now treat it as a story that flattens a continuous argument. Whether legal equality is the right target, given how much disadvantage is produced by arrangements nobody legislated, is the live disagreement between the liberal and structural traditions.',
          career: 'Policy analysis, human resources, international development, law and journalism all run into the same questions about who a rule actually fits.',
          sources: [
            { label: 'Encyclopaedia Britannica, “Feminism” (the movement and its schools)', url: 'https://www.britannica.com/topic/feminism' },
            { label: 'Wikipedia, “Intersectionality” (Crenshaw, 1989, and the General Motors case)', url: 'https://en.wikipedia.org/wiki/Intersectionality' },
            { label: 'Wikipedia, “Women’s suffrage” (the dates by country)', url: 'https://en.wikipedia.org/wiki/Women%27s_suffrage' },
          ],
        },
      ],
    },
    {
      id: 'between-states',
      title: 'Between states, and inside them',
      intro: 'Two ways a system of separate powers is held together: by negotiation, and by a written division of authority.',
      topics: [
        { id: "diplomacy", title: "Diplomacy", kicker: "Words backed by the power of a state", minutes: 18,
        story: "A foreign diplomat can be protected from arrest in the host country, yet not above the law. If a diplomat breaks the law, the host government can declare them [[persona non grata]] and expel them. The diplomat’s own country can prosecute them, or waive their immunity and let the host country do it. That mixture of protection and accountability is one of the strangest arrangements in international law. It exists for a practical reason: diplomats must be able to speak honestly and negotiate with a foreign government without fearing coercion or harassment. The word itself comes from the Greek diplōma, a document folded in two that granted a privilege, often a permit to travel. Diplomacy is the business of turning words, documents and access into agreements — and sometimes into peace.",
        sections: [
          { heading: "What diplomacy is, and what it is not", body: "Britannica defines [[diplomacy]] as the established method of influencing the decisions and behaviour of foreign governments and peoples through dialogue, negotiation and other measures short of war or violence. It is often confused with [[foreign policy]], but they are not the same. Foreign policy sets the goals, strategies and broad tactics. Diplomacy is the chief, though not the only, instrument for carrying them out.\n\nThat distinction matters. A government may decide to threaten sanctions, spend more on its military or seek an alliance. Diplomats try to achieve those aims through talks and pressure. Britannica notes that diplomacy may be coercive, backed by the threat of punitive measures or force, but it is overtly nonviolent. Its primary tools are international dialogue and negotiation, usually conducted by accredited [[envoys|envoy]] and other political leaders. When diplomacy fails, war may follow. Yet diplomacy is useful even during war: it can carry protests, ultimatums, peace talks and reconciliation." },
          { heading: "From folded documents to global practice", body: "Modern diplomatic practice is a product of the post-Renaissance European state system. Historically, diplomacy meant official relations, usually [[bilateral]], between sovereign states. By the twentieth century, European practices had spread around the world. Diplomacy expanded to cover summit meetings, international conferences, parliamentary diplomacy, the activities of supranational and subnational entities, unofficial diplomacy by non-governmental groups, and the work of international civil servants.\n\nThe word’s history is equally practical. Britannica explains that it comes through French from the Greek diplōma, a folded document. Such a document granted a privilege, often a permit to travel, and the term came to mean documents through which princes granted favours. Only in the eighteenth century did the French term diplomate come to mean a person authorised to negotiate on behalf of a state. The early history of envoys is also a history of safe-conduct: societies protected messengers so that information could pass between rulers." },
          { heading: "What diplomats and embassies actually do", body: "Britannica describes [[diplomats|diplomat]] as specialists in carrying messages and negotiating adjustments in relations and the resolution of quarrels between states and peoples. Their weapons are words, backed by the power of the state or organisation they represent. They help leaders understand the attitudes and actions of foreigners and develop strategies to shape foreign behaviour.\n\nAn [[embassy]] does much more than host parties. It represents its country to the host government, protects the interests of its citizens, negotiates agreements, gathers information for the home government and promotes friendly relations through cultural and scientific exchanges. It also promotes trade and addresses disputes with the host state. The [[ambassador]] heads the mission. Britannica notes that diplomatic personnel are carefully selected and trained, with exams testing writing, analysis, problem-solving and persuasiveness, and that knowledge of foreign languages, economics, international politics and law is valuable.\n\nDiplomats are not the only practitioners. Heads of state, ministers, international civil servants, non-governmental organisations and even ordinary citizens in some forms of exchange take part. Britannica points out that unofficial diplomacy by non-governmental elements is now part of the wider field." },
          { heading: "Tools of peace and pressure", body: "Diplomats resolve disagreements through negotiation, compromise and, when useful, [[mediation]]. In mediation, a neutral third party helps the disputing states reduce their differences. International law recognises several peaceful methods: negotiation, mediation, inquiry and conciliation. Diplomacy also builds and tends alliances, tries to keep potential enemies neutral and helps end wars.\n\nNot every diplomatic tool is gentle. Britannica says diplomacy may involve coercive threats of economic or other punitive measures, or demonstrations of military capability. A government might threaten sanctions, expel diplomats, recall its ambassador or stage military exercises to signal resolve. The aim is often to force the other side to negotiate on better terms without actually going to war. Diplomats often keep negotiations confidential: private talks allow governments to make small concessions without losing face in public." },
          { heading: "The strange rules of diplomatic immunity", body: "[[Diplomatic immunity]] is the set of protections that let diplomats work without fear. Britannica explains that envoys and their families are protected from arrest and prosecution and are largely exempt from the host country’s criminal and civil laws. Their homes and the embassy property are inviolable, and the host state must protect the mission from intrusion or damage. They are generally exempt from taxes and military obligations. The [[Vienna Convention]] on Diplomatic Relations of 1961 codified many of these rules and restricted some of the wider privileges that had grown up over centuries.\n\nThe concept has deep roots. Traditional societies gave messengers safe-conduct, often backed by religious rules of hospitality. Custom and reciprocity strengthened the protection. After the Reformation, states turned to the legal fiction of [[extraterritoriality]], treating diplomats and their residences as if they were outside the host country. Hugo Grotius developed the idea of quasi extra territorio — as if outside the territory. Over time, critics pointed to abuses, such as giving asylum in embassies to criminals and smugglers, and legal positivists pushed for narrower privileges based on treaties and precedent. The 1961 convention was the result.\n\nImmunity is not absolute. Staff members generally receive immunity only for acts committed in the course of their official duties. The host country can declare a diplomat persona non grata and expel them. The sending country can waive immunity so the host can prosecute. Immunity protects the mission, not a licence for crime without consequences." },
          { heading: "A fishing dispute at the negotiating table", body: "Suppose two neighbouring countries claim the same fishing ground. Their leaders set a foreign-policy goal: secure access for their fishing fleets without starting a shooting conflict. Diplomats from both sides meet. They exchange catch data, propose a temporary quota and argue over monitoring. A neutral third country offers mediation. If the talks succeed, the foreign ministers sign an agreement and embassies explain it to the public and to industry groups. If the talks fail, one side may impose port restrictions or naval patrols, and diplomats continue meeting through the crisis.\n\nThe example shows how foreign policy and diplomacy differ. The leaders decide what they want and what pressure they are willing to use. The diplomats try to turn those goals into an agreement that the other side will accept. They also gather information: how serious is the other government’s threat? Which fishing communities have political influence? What can be offered without looking weak? The work is mostly talk, but the talk has consequences measured in fish, money and peace." },
          { heading: "Accountability in an unequal system", body: "Diplomacy faces several open arguments. How much secrecy should negotiations have? Confidential talks can make compromise easier, but the public may distrust deals made out of sight. [[Public diplomacy]], aimed at foreign publics rather than only governments, is increasingly important, yet its effects are hard to measure.\n\nThere is also disagreement about coercion. Economic sanctions can pressure a government to negotiate, but they also harm ordinary people and may entrench the regime they target. Small countries can sometimes play a large role in [[multilateral]] negotiations because they are acceptable brokers; at other times they are squeezed out by larger powers. Non-governmental organisations influence diplomacy, but their authority is not democratic and their accountability varies.\n\nThe protective rules of diplomatic immunity remain contested when they shield officials from serious crimes. The Iran embassy seizure in November 1979, when supporters of the Islamic revolution held more than 50 American diplomatic personnel hostage for 444 days, remains a stark example of how fragile diplomatic protection can be. Diplomacy is a system built on mutual restraint. When restraint breaks, the consequences can last for years." },
        ],
        connections: ["International law: treaties and conventions set the rules diplomats work within.", "History: modern diplomacy grew out of the European state system and spread around the world.", "Economics: trade negotiations and sanctions are diplomatic tools with direct effects on livelihoods.", "Media: public diplomacy and press coverage shape how foreign publics see a state’s intentions."],
        uncertainty: "The day-to-day practice and legal framework of diplomacy are well documented. There is continuing disagreement about secrecy, sanctions, the influence of non-governmental actors and how to hold diplomats accountable when immunity shields serious misconduct.",
        career: "Diplomats, foreign-service officers, interpreters, international lawyers and policy analysts work in this field. The core skills are negotiation, languages, careful writing and understanding other political systems.",
        sources: [
          { label: "Encyclopaedia Britannica, \"Diplomacy\"", url: "https://www.britannica.com/topic/diplomacy" },
          { label: "Encyclopaedia Britannica, \"Diplomatic immunity\"", url: "https://www.britannica.com/topic/diplomatic-immunity" },
          { label: "CFR Education: What Is Diplomacy?", url: "https://education.cfr.org/learn/reading/what-diplomacy" },
        ] },
        {
          id: 'federalism',
          title: 'Federalism',
          kicker: 'Two governments, each with its own claim to decide',
          minutes: 16,
          story: 'In a federal country, the state or province is not an office of the national government. It has its own constitutional authority over its own list of subjects, and the centre cannot abolish it by passing a law. That is the difference between a federation and a country with a habit of local administration, and it is why federal systems argue so much about lists.',
          sections: [
            {
              heading: 'The word, and the three arrangements',
              body: '{{Federalism}} divides power between a central government and regional ones, each with authority the other cannot simply take away. Confederalism is looser: the centre is a creature of the regions. Unitarism is tighter: the centre may create and abolish regional powers. There are about twenty-five federations, holding a large share of the world’s people, and they include the United States, India, Germany, Canada, Australia, Switzerland, Brazil and Nigeria. The interesting thing is that one word covers all of them, and no two of those constitutions divide power the same way.',
            },
            {
              heading: 'India’s three lists',
              body: 'The Indian Constitution puts subjects on the Union List, the State List and the Concurrent List. Defence and currency are Union; police and public health are State; criminal law and, since the 42nd Amendment in 1976, education and forests are Concurrent, which means both may legislate and a central law prevails if they clash. The constitution calls the country a Union of States, and Kenneth Wheare described the arrangement as {{quasi-federal}}, because the centre has powers that a textbook federation would not give it. Article 356, under which the President may take over a state’s administration, is the clearest example of that tilt.',
            },
            {
              heading: 'Why the details decide the outcomes',
              body: 'Germany gives the states little independent legislative space and a large role in administration: most federal law is carried out by the Länder, and their governments sit in the Bundesrat and can block parts of it. The United States reserves undeclared powers to the states through the Tenth Amendment and then lets the Supreme Court arbitrate, which is why American federalism fights happen in court rather than in cabinets. India added the Goods and Services Tax Council by amendment in 2016, which makes tax a shared decision. None of these details is decoration. Each one decides who has to be persuaded.',
            },
            {
              heading: 'The one idea',
              body: 'Federalism is a division of power that neither level can end by itself, and the allocation of subjects is where the real politics happens.',
            },
            {
              heading: 'Worked example',
              body: 'Ask who legislates on schooling in India. Education is on the Concurrent List, so Parliament may set a national standard, which it did with the Right to Education Act of 2009, while a state may legislate on its own syllabus, language policy and school recognition. Both acts of legislation are valid, and the central one prevails only where the two conflict. Now ask the same question in the United States: education is not an enumerated federal power at all, so federal influence works through money attached to conditions rather than through a national act. Same question, two institutional answers, two completely different political fights.',
            },
            {
              heading: 'Common mistake',
              body: 'People use federalism for any decentralisation, which erases the thing that makes it interesting. A {{devolution}} settlement, such as the one Scotland and Wales received in 1998, hands power to regional institutions by ordinary law that Westminster can change, because Parliament remains sovereign. Federalism is a limit, devolution is a delegation. The second mistake is to assume federal systems are created by splitting an existing state. Some come together from separate units, as the American and Swiss did, and some hold together a diverse country by agreeing to share power, as India and Nigeria did, and the difference shapes what the system can survive.',
            },
            {
              heading: 'Remember it',
              body: 'Two governments, neither dismissible by the other. Three checks: (1) Which list would a new subject most likely land on, and who decides? (2) Why is the United Kingdom not a federation? (3) Name one thing a court decides in a federation that a cabinet decides in a unitary state.',
            },
            {
              heading: 'Go deeper',
              body: 'Read the Seventh Schedule of the Indian Constitution, which is a list of the country’s arguments written in advance, and then find one central and one state law that both touch a subject on it. Read Wheare for the definition and for the phrase quasi-federal. Then read Alfred Stepan on coming-together and holding-together federations, which is the clearest short argument for why two countries with the same design behave differently.',
            },
            {
              heading: 'Difficult words',
              body: '{{federalism}}: two levels, neither removable by the other. {{devolution}}: power lent by law and revocable by law. {{quasi-federal}}: federal in form, centralised in practice.',
            },
          ],
          connections: [
            'The constitution is the document the lists live in, and the amendment rule decides whether they can change.',
            'Electoral systems decide who controls each level, which is why federal and state election results can differ sharply.',
            'Federalism is the standard answer to a country with many languages, which makes it a question for political theory too.',
          ],
          uncertainty: 'Whether India is federal, quasi-federal or something the vocabulary has not named is still argued, and the argument turns on how much weight the emergency powers carry. Whether federal systems hold large countries together better than unitary ones is a question the evidence does not answer cleanly, because the countries that choose federation are not a random sample.',
          career: 'Constitutional law, intergovernmental relations, tax policy, urban planning and any organisation with regional units all run into the same design question.',
          sources: [
            { label: 'Encyclopaedia Britannica, “Federalism” (the form and its variants)', url: 'https://www.britannica.com/topic/federalism' },
            { label: 'Wikipedia, “Federalism in India” (the three lists and the 42nd Amendment)', url: 'https://en.wikipedia.org/wiki/Federalism_in_India' },
            { label: 'Wikipedia, “Seventh Schedule to the Constitution of India” (the lists themselves)', url: 'https://en.wikipedia.org/wiki/Seventh_Schedule_to_the_Constitution_of_India' },
          ],
        },
      ],
    },
  ],
};

POLITICAL_SCIENCE_CURRICULUM.modules.push(POLITICS_SOVEREIGNTY);

POLITICAL_SCIENCE_CURRICULUM.modules.push(POLITICS_ANARCHISM);

POLITICAL_SCIENCE_CURRICULUM.modules.push(POLITICS_RIGHTS);
POLITICAL_SCIENCE_CURRICULUM.modules.push(POLITICS_JUSTICE);
POLITICAL_SCIENCE_CURRICULUM.modules.push(POLITICS_NUCLEAR);
POLITICAL_SCIENCE_CURRICULUM.modules.push(POLITICS_KASHMIR);
POLITICAL_SCIENCE_CURRICULUM.modules.push(POLITICS_INDIA_POST);
POLITICAL_SCIENCE_CURRICULUM.modules.push(POLITICAL_SCIENCE_GENUINE);
