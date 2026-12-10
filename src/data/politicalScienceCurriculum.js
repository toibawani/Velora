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
        {
          id: 'democracy',
          title: 'Democracy',
          kicker: 'Rule by the people, defined very differently by different people',
          minutes: 15,
          story: 'The word is Greek and it is a compound: dēmos, the people, and kratos, rule. Athens put it into practice around 508 BCE, and the practice was stranger than the word. Most officials were chosen by lottery, not by election, because election was understood as a device for putting the rich in charge. The Athenians also excluded almost everyone from the dēmos. What they built and what they left out are both part of the definition we are still arguing about.',
          sections: [
            {
              heading: 'What Athens actually ran',
              body: 'Cleisthenes reorganised the citizen body in 508 or 507 BCE, and the system that followed had three working parts. The assembly, the ekklesia, met on a hill and decided war, law and money, with a quorum of 6,000 for the most important votes. The council of 500 prepared its agenda, chosen by lot, fifty men from each tribe, serving one year and no more. The courts were juries of hundreds, also chosen by lot, with no judge to instruct them on the law. {{Sortition}} was everywhere because it could not be bought, and Athenians said so.',
            },
            {
              heading: 'Who was left outside',
              body: 'Women could not attend, vote or hold office. Enslaved people, a large share of the population, had no political standing at all. Resident foreigners, the metics, paid taxes and served in the army and could not vote. Estimates of who could participate run from about one in ten to one in five of the people living in Attica. A quorum of 6,000 therefore meant something like one adult male citizen in five had to climb the hill for the assembly to be legal, and the men who did not come were fined for the privilege of skipping it.',
            },
            {
              heading: 'The modern redefinition',
              body: 'Modern democracy is representative, and the twentieth century rebuilt the word around elections. Joseph Schumpeter gave the minimalist version in 1942: a democracy is an arrangement in which people acquire the power to decide by competing for the vote. Robert Dahl widened it in 1971 into {{polyarchy}}, with organised opposition, free press and association, and repeated elections that an incumbent can actually lose. That last clause is the practical test, because a country with ballots and no way to remove the government is a {{oligarchy}} with a polling station.',
            },
            {
              heading: 'The one idea',
              body: 'Democracy is rule by a defined people, and every real example has been a fight over where the boundary of that people is drawn.',
            },
            {
              heading: 'Worked example',
              body: 'Use Athens to test any modern claim. Suppose a country holds an election that the incumbent wins with 70 per cent and no observer disputes the count. Under Schumpeter’s definition that is a democracy, because the competition was real. Under Dahl’s it depends on whether the opposition could organise, publish and win. Under the Athenian test it depends on who was allowed to be a citizen, and Athens itself would fail it, because four out of five adults were outside. Each answer is a different definition, not a different opinion about the same facts, which is why “is X a democracy” is a badly formed question until you say which test you mean.',
            },
            {
              heading: 'Common mistake',
              body: 'People treat democracy as a synonym for voting. Voting is one instrument, and history is full of elections that produced no accountability at all. The second mistake is nostalgia: the assumption that Athens was a purer democracy. It was more direct in its decisions and far narrower in its membership, and a modern reader has to hold both facts at once rather than choosing the flattering one. The third is technical: {{suffrage}} was not universal anywhere until the twentieth century, and not for long. Equal women’s voting came to Switzerland in 1971 and to South Africa in 1994.',
            },
            {
              heading: 'Remember it',
              body: 'A people, a method, and a boundary that is always contested. Three checks: (1) Why did Athens fill offices by lot rather than by election? (2) What does Dahl’s polyarchy add to Schumpeter’s definition? (3) Name one country that holds elections and fails the incumbent-can-lose test.',
            },
            {
              heading: 'Go deeper',
              body: 'Read Aristotle’s Politics, Book IV, on why democracies fail, which is a colder book than its reputation. Then Dahl’s Polyarchy for the eight conditions, which is still the checklist most indices are descended from. For the modern experiment, read about Ireland’s citizens’ assemblies of 2016 to 2018: 99 randomly selected people, a chair, expert briefings, and two constitutional referendums that followed.',
            },
            {
              heading: 'Difficult words',
              body: '{{sortition}}: choosing by lottery. {{polyarchy}}: Dahl’s name for a system where opposition can really win. {{oligarchy}}: rule by a small group. {{suffrage}}: the right to vote, and the history of who was denied it.',
            },
          ],
          connections: [
            'Constitutions are where a democracy writes down what a majority may not do.',
            'Electoral systems decide how votes turn into seats, which is where the theory meets arithmetic.',
            'The state is what a democracy captures or fails to capture, depending on the century.',
          ],
          uncertainty: 'There is no agreed threshold at which a country counts as a democracy, and the indices that publish scores - V-Dem, Freedom House, the Economist’s - disagree on the borderline cases every year. Whether sortition should return is also live: it removes campaign money from the equation and removes the accountability that elections provide.',
          career: 'Election observation, constitutional drafting, civic technology and public-interest journalism all depend on being precise about which model of democracy a claim is using.',
          sources: [
            { label: 'Encyclopaedia Britannica, “Democracy” (the concept and its history)', url: 'https://www.britannica.com/topic/democracy' },
            { label: 'Wikipedia, “Athenian democracy” (the assembly, the council of 500 and the exclusions)', url: 'https://en.wikipedia.org/wiki/Athenian_democracy' },
            { label: 'Wikipedia, “Polyarchy” (Robert Dahl, 1971)', url: 'https://en.wikipedia.org/wiki/Polyarchy' },
          ],
        },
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
  ],
};
