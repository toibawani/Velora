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
  ],
};
