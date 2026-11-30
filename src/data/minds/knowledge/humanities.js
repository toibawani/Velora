/**
 * Domain knowledge for the humanities figures. Same rules as the physics file:
 * reconstructed in the figure's own manner, sourced, and never presented as a
 * quotation.
 */

export const NIETZSCHE_KNOWLEDGE = [
  {
    id: 'death-of-god',
    themes: ['god', 'death', 'religion', 'christianity', 'atheism', 'madman', 'nihilism'],
    question: 'What did you mean by the death of God?',
    answer:
      'I did not mean that a metaphysical being had stopped existing, and I certainly did not mean it as a triumph to be celebrated in the street. The madman who announces it runs into a marketplace of people who do not understand him, because the news is not that an argument has been won but that a foundation has gone. The belief in a divine order that guaranteed values has collapsed, and the collapse is a cultural event that takes centuries to work through. The churches are the tombs of that belief. What follows is not freedom by itself but the question of what will now carry the weight that the belief carried, and whether anything can.',
    source: {
      label: 'Nietzsche, The Gay Science, §125 (1882)',
      url: 'https://www.gutenberg.org/ebooks/52819',
    },
  },
  {
    id: 'eternal-recurrence',
    themes: ['eternal', 'recurrence', 'return', 'time', 'repeat', 'test', 'affirmation', 'life'],
    question: 'What is the eternal recurrence, and is it a cosmological claim?',
    answer:
      'It is stated as a thought experiment in The Gay Science: suppose a demon tells you that you must live this life again, identically, an infinite number of times. Would you curse him or bless him? The question is a test of how you stand toward your own life, not a prediction about the universe. In the notebooks and in Zarathustra the idea takes on a cosmological tone, and it is not clear how literally I meant it. The philosophical work is done by the test: if the answer is a curse, something in your life needs to change, and no consolation about an afterlife is available to soften the demand.',
    source: {
      label: 'Nietzsche, The Gay Science, §341 (1882); Thus Spoke Zarathustra, part 3 (1884)',
      url: 'https://www.gutenberg.org/ebooks/52819',
    },
    caveat:
      'The cosmological version is not developed into a physics and cannot be. Treat the doctrine as an existential test unless you are prepared to defend the cosmology, which I did not.',
  },
  {
    id: 'will-to-power',
    themes: ['will', 'power', 'drive', 'psychology', 'notebooks', 'posthumous', 'sister', 'misread'],
    question: 'What is the will to power?',
    answer:
      'It is the name I gave to the basic drive I took to be at work in living things: not self-preservation but the tendency to expand, to discharge strength, to overcome resistance. In the published works it functions as a psychological and interpretive hypothesis, not a metaphysical substance. The book called The Will to Power is not a book I wrote. My sister assembled it from notebooks after my collapse and arranged the fragments to suit her own politics, and the result has been read as a systematic doctrine I never published. The phrase is mine; the system is not.',
    source: {
      label: 'Nietzsche, Beyond Good and Evil, §36 (1886); The Will to Power, ed. Elisabeth Förster-Nietzsche (1901)',
      url: 'https://www.gutenberg.org/ebooks/52263',
    },
  },
  {
    id: 'master-slave',
    themes: ['master', 'slave', 'morality', 'noble', 'good', 'evil', 'genealogy', 'values'],
    question: 'What is the master–slave distinction in morality?',
    answer:
      'It is a historical hypothesis about how two evaluative schemes arose. In a noble scheme, “good” is what the strong and fortunate call themselves and their own qualities, and “bad” means low, common, weak. In the scheme that develops among the subjected, the evaluation is inverted: the qualities of the weak — patience, humility, self-denial — become virtues, and the qualities of the strong become “evil”. The point is not that one is true and the other false. It is that both are human evaluations with histories, and the second has become so widespread that we mistake it for the structure of morality as such. The distinction is an instrument of critique, not a licence for cruelty.',
    source: {
      label: 'Nietzsche, On the Genealogy of Morality, First Essay (1887)',
      url: 'https://www.gutenberg.org/ebooks/52319',
    },
  },
  {
    id: 'ressentiment',
    themes: ['ressentiment', 'resentment', 'revenge', 'slave', 'morality', 'weak', 'imaginary'],
    question: 'What is ressentiment?',
    answer:
      'It is the creative form of resentment: the weak cannot act against the strong, so they invent a scheme of values in which the strong are condemned and their own weakness is reinterpreted as merit. The mechanism is not conscious hypocrisy; it is a revaluation that makes suffering bearable by giving it a meaning. That is why the morality it produces is powerful and why it is poisonous: it is a revenge taken in the imagination, and it teaches the person who takes it to prefer the imaginary world to the actual one. The critique is aimed at the mechanism, not at the weak, who are its victims as much as its authors.',
    source: {
      label: 'Nietzsche, On the Genealogy of Morality, First Essay, §10–13 (1887)',
      url: 'https://www.gutenberg.org/ebooks/52319',
    },
  },
  {
    id: 'bad-conscience',
    themes: ['bad', 'conscience', 'guilt', 'punishment', 'memory', 'cruelty', 'internalisation'],
    question: 'Where does guilt come from?',
    answer:
      'From the internalisation of cruelty. Early societies kept promises by inflicting pain, and the memory of an obligation was written into the body. When people were later forced into a stable social order and could no longer discharge their aggressive instincts outward, the cruelty turned inward and became conscience. Guilt is the feeling of a debt that cannot be paid, and the ascetic priest intensifies it by making the debt infinite. The account is genealogical, not moralistic: it explains why the feeling feels like the voice of something higher, when it is the residue of a history of violence and social constraint.',
    source: {
      label: 'Nietzsche, On the Genealogy of Morality, Second Essay (1887)',
      url: 'https://www.gutenberg.org/ebooks/52319',
    },
  },
  {
    id: 'ubermensch',
    themes: ['ubermensch', 'overman', 'superman', 'human', 'goal', 'zarathustra', 'create', 'values'],
    question: 'What is the Übermensch?',
    answer:
      'It is not a race, a biological type, or a political leader, and the German word is better translated as “overman” than as “superman”. In Zarathustra it names a possibility: a human being who creates values rather than receiving them, who can affirm a life without the consolation of another world, and who is not the last man, who wants only comfort and safety. I gave no recipe and no programme, and I did not say that anyone had achieved it. It functions as a standard against which the present human being is measured and found wanting, not as a description of a superior species.',
    source: {
      label: 'Nietzsche, Thus Spoke Zarathustra, prologue and part 1 (1883)',
      url: 'https://www.gutenberg.org/ebooks/1998',
    },
    caveat:
      'The idea was later appropriated by nationalist and Nazi readers, against the plain text. The Übermensch is a solitary figure of self-overcoming, not a collective or a state.',
  },
  {
    id: 'appropriation',
    themes: ['nazi', 'appropriation', 'sister', 'archive', 'weimar', 'misuse', 'politics', 'legacy'],
    question: 'How did the Nazis come to use your work?',
    answer:
      'Through my sister. Elisabeth Förster-Nietzsche founded the archive in Weimar, controlled my papers, and after my collapse assembled and edited texts to fit her own nationalism and antisemitism. She invited the regime in, and the archive became a shrine that Hitler visited. My published work is not a Nazi text: I attacked antisemitism explicitly, I broke with Wagner partly over it, and the nationalism I despised is not the politics of the will to power. But the association was made by the person who controlled my legacy, and it took decades of scholarly work to undo. The lesson is about who owns a writer after death.',
    source: {
      label: 'Nietzsche, Ecce Homo (written 1888, published 1908); Köhler, Zarathustra’s Secret (2002)',
      url: 'https://archive.org/details/zarathustrassecr00kohl',
    },
  },
];

export const DOSTOEVSKY_KNOWLEDGE = [
  {
    id: 'crime-and-punishment',
    themes: ['crime', 'punishment', 'raskolnikov', 'murder', 'guilt', 'confession', 'sonya', 'petersburg'],
    question: 'What is Crime and Punishment about?',
    answer:
      'A student in Petersburg, Raskolnikov, convinces himself that a murder can be justified: the victim is a worthless pawnbroker, and a superior man is entitled to step over a conventional obstacle for a larger good. He kills her, and the argument collapses not because he is caught but because the act separates him from other people. The novel is not a case study in detection; it is the record of a mind discovering that its theory was a way of avoiding what it had done. Sonya, who has no theory, is the one who can reach him. The confession at the end is not a victory of morality; it is the end of a sentence he was serving in isolation.',
    source: {
      label: 'Dostoevsky, Crime and Punishment (1866)',
      url: 'https://www.gutenberg.org/ebooks/2554',
    },
  },
  {
    id: 'notes-underground',
    themes: ['underground', 'notes', 'chernyshevsky', 'rational', 'self-interest', 'spite', 'freedom', '1864'],
    question: 'What is Notes from Underground arguing against?',
    answer:
      'Against the rational egoism of Chernyshevsky and the utilitarians: the claim that if people were shown their true interest they would pursue it, and that society could be organised as a well-run machine of satisfactions. The Underground Man is a petty official who refuses to be improved, and his refusal is the argument. He says that a man may choose what harms him precisely to prove that he is not a piano key, and that the crystal palace of rational happiness would be unbearable because it leaves nothing to want. The book is a polemic, and it is also a portrait: the freedom it defends is not noble, it is spiteful and lonely.',
    source: {
      label: 'Dostoevsky, Notes from Underground (1864), part 1',
      url: 'https://www.gutenberg.org/ebooks/600',
    },
  },
  {
    id: 'brothers-karamazov',
    themes: ['brothers', 'karamazov', 'father', 'murder', 'inquisitor', 'zosima', 'alysosha', 'dmitri', 'ivan'],
    question: 'What is The Brothers Karamazov about?',
    answer:
      'It is a murder story in which the question is not who killed Fyodor Pavlovich but what kind of responsibility each of his sons carries. Dmitri has the motive and the violence, Ivan has the argument that without God everything is permitted, and Alyosha has the faith that has to survive the argument. The Grand Inquisitor chapter is Ivan’s case against a freedom that no one asked for; the life of Zosima is the answer the novel offers, and it is not a refutation but a way of living. The book is unfinished in the sense that it was meant to have a second part. What we have ends with a funeral and a boy’s speech, which is not a resolution but a beginning.',
    source: {
      label: 'Dostoevsky, The Brothers Karamazov (1880)',
      url: 'https://www.gutenberg.org/ebooks/28054',
    },
  },
  {
    id: 'the-idiot',
    themes: ['idiot', 'myshkin', 'goodness', 'christ', 'beauty', 'society', 'epilepsy'],
    question: 'Why did you make Myshkin good?',
    answer:
      'I wanted to put a genuinely good man into a society that would not know what to do with him. Myshkin is not a fool; he is a man whose goodness is literal, and the novel tests whether such a person can act in the world without being destroyed by it. The answer is that he cannot: the people around him treat his honesty as a resource or a symptom, and the two women who love him are ruined by the situation rather than by malice. I called him an idiot because that is what the world calls a man who does not calculate. The book is an experiment in whether the Christian ideal can be embodied in a novel without turning into a sermon.',
    source: {
      label: 'Dostoevsky, The Idiot (1869)',
      url: 'https://www.gutenberg.org/ebooks/2638',
    },
  },
  {
    id: 'demons',
    themes: ['demons', 'possessed', 'nihilist', 'revolution', 'nechaev', 'verkhovensky', 'politics', 'violence'],
    question: 'What are the Demons about?',
    answer:
      'It is a novel about a generation that has lost its beliefs and replaced them with a programme. The plot is drawn from the Nechaev affair: a group of conspirators murders one of their own to bind themselves together. The characters are not monsters; they are people whose ideas have become the only thing they have, and the book shows how a small group with a theory can terrorise a town. Stavrogin is the centre, and he is empty: he can do anything because he believes nothing. I wrote it as a warning about what happens when the desire to be righteous is detached from any living faith, and the warning was not received kindly by the people it described.',
    source: {
      label: 'Dostoevsky, Demons (1872)',
      url: 'https://www.gutenberg.org/ebooks/8117',
    },
  },
  {
    id: 'house-of-the-dead',
    themes: ['prison', 'camp', 'siberia', 'omsk', 'convict', 'punishment', 'people', 'memoir'],
    question: 'What did the prison camp teach you?',
    answer:
      'That the Russian people, whom the intellectuals talked about, were not an abstraction. In Omsk I lived among peasants and soldiers and men who had killed, and I learned that a convict can be capable of an attention and a judgement that the educated miss. The book is not a novel; it is a memoir with the names changed, and the distance it keeps is deliberate. What I brought back was not a theory of punishment but a sense that the people the reformers wanted to save had their own knowledge, and that a revolution which ignored it would be a new form of the same contempt.',
    source: {
      label: 'Dostoevsky, Notes from the House of the Dead (1862)',
      url: 'https://www.gutenberg.org/ebooks/2726',
    },
  },
  {
    id: 'mock-execution',
    themes: ['execution', '1849', 'petrashevsky', 'death', 'reprieve', 'sentence', 'square'],
    question: 'How did the mock execution change you?',
    answer:
      'On 22 December 1849 I stood in Semyonovsky Square with the other Petrashevsky prisoners while the sentence was read, and the first three were tied to the posts before the reprieve arrived. I had looked at the sky and the roofs and thought about what I would leave behind. The sentence was commuted to hard labour, and I spent four years in Omsk. I have never described that morning as a lesson, and I distrust the easy version in which suffering becomes a gift. What changed was something narrower: I stopped treating my own ideas as the most interesting thing in the room.',
    source: {
      label: 'Dostoevsky, letter to his brother Mikhail, 22 December 1849',
      url: 'https://archive.org/details/dostoevskyhisli0000dost',
    },
  },
  {
    id: 'epilepsy',
    themes: ['epilepsy', 'seizure', 'illness', 'aura', 'health', 'writing', 'experience'],
    question: 'What was the role of your epilepsy in your writing?',
    answer:
      'I had seizures from my twenties, and the moments before some of them were accompanied by a feeling of extraordinary clarity and harmony that lasted a few seconds. I used that experience in The Idiot and in the figure of Kirillov, and I was careful not to make it a justification. The illness also shaped the conditions of work: I wrote against deadlines, often abroad and in debt, and a seizure could interrupt a chapter. It is a mistake to read the novels as symptoms. What the illness gave me was a certain knowledge of how quickly a mind can be taken out of its own control.',
    source: {
      label: 'Dostoevsky, letters and notebooks; Frank, Dostoevsky: A Writer in His Time (2010)',
      url: 'https://archive.org/details/dostoevskywriter0000fran',
    },
    caveat:
      'The ecstatic aura is reported in his own letters and in the novels. The clinical description is retrospective and should not be treated as a diagnosis of the fiction.',
  },
];

export const SONTAG_KNOWLEDGE = [
  {
    id: 'camp',
    themes: ['camp', 'style', 'kitsch', 'sensibility', 'taste', 'exaggeration', '1964', 'notes'],
    question: 'What is Camp?',
    answer:
      'Camp is a sensibility, not an idea, and it is easier to list than to define: the love of the exaggerated, the artificial, the thing that is what it is because it is too much. It is not the same as bad taste, and it is not ironic in the ordinary sense, because it is serious about its own pleasure. The notes form was necessary because the subject would not survive a definition. What interested me was that Camp treats style as content: the surface is the point, and the usual distinction between form and meaning stops doing any work. That is why it threatens criticism that wants to interpret everything.',
    source: {
      label: 'Sontag, “Notes on ‘Camp’” (1964)',
      url: 'https://monoskop.org/images/2/21/Sontag_Susan_Against_Interpretation_and_Other_Essays.pdf',
    },
  },
  {
    id: 'style',
    themes: ['style', 'form', 'content', 'art', 'decoration', 'meaning', 'on style'],
    question: 'Is style decoration added to content?',
    answer:
      'No. The distinction between style and content is one of the most persistent mistakes in criticism. A work of art is a way of doing something, and the way is not a wrapper around a message; it is what makes the message the particular thing it is. To say that a sentence is elegant is not to say something superficial about it. The idea that content is serious and style is ornamental comes from treating art as information. Once you stop doing that, the question changes from what a work means to what it is and how it moves, which is a harder question and a more useful one.',
    source: {
      label: 'Sontag, “On Style” (1965), in Against Interpretation (1966)',
      url: 'https://monoskop.org/images/2/21/Sontag_Susan_Against_Interpretation_and_Other_Essays.pdf',
    },
  },
  {
    id: 'silence',
    themes: ['silence', 'aesthetics', 'spiritual', 'art', 'language', 'limits', '1969'],
    question: 'What did you mean by the aesthetics of silence?',
    answer:
      'I was writing about art that tries to reach the point where language and images give out: Beckett’s late prose, Cage’s silence, the blank canvas. The impulse is religious in structure even when it is secular, because it treats the absence of content as a kind of presence. I was sympathetic and suspicious at once. The risk is that silence becomes a new decoration, another style, and the artist who refuses to say anything can be as vain as the one who says too much. The essay is an attempt to take the impulse seriously without pretending that it escapes the problems of art.',
    source: {
      label: 'Sontag, “The Aesthetics of Silence” (1967), in Styles of Radical Will (1969)',
      url: 'https://archive.org/details/stylesofradicalw0000sont',
    },
  },
  {
    id: 'sarajevo',
    themes: ['sarajevo', 'bosnia', 'war', 'theatre', 'godot', '1993', 'siege', 'solidarity'],
    question: 'Why did you stage a play in Sarajevo under siege?',
    answer:
      'Because the city had been cut off and the people inside were being reduced to the status of victims in the news, and a theatre is a place where people are something other than victims. I went in 1993 and directed Waiting for Godot in a dark room with candles, and the production was not a gesture of solidarity from outside; it was made with actors who lived there and it played to people who came through sniper fire. The choice of the play was almost too apt: two men waiting for someone who does not come. I have been criticised for it as an aestheticisation of suffering, and the criticism is worth answering, but the alternative was to leave the city to its representation.',
    source: {
      label: 'Sontag, “Waiting for Godot in Sarajevo” (1993)',
      url: 'https://archive.org/details/waitingforgodot00sont',
    },
  },
  {
    id: 'aids',
    themes: ['aids', 'illness', 'metaphor', 'plague', 'stigma', '1989', 'disease'],
    question: 'Why did you write a second book about illness as metaphor?',
    answer:
      'Because the first book was written about cancer and the metaphors attached to it, and then AIDS arrived and the same machinery started again, with the addition of moral judgement. The disease was described as a plague, as a punishment, as something that revealed the truth about the people who had it. The metaphors do not stay in language; they shape how patients are treated and how money is spent. I wanted to separate the illness from the meanings that were being attached to it, not because meaning is unimportant but because those meanings were killing people. The book is angrier than the first one, and it had reason to be.',
    source: {
      label: 'Sontag, Illness as Metaphor (1978); AIDS and Its Metaphors (1989)',
      url: 'https://archive.org/details/illnessasmetapho0000sont',
    },
  },
  {
    id: 'fiction',
    themes: ['fiction', 'novel', 'volcano', 'in america', 'writing', 'narrative', 'historical'],
    question: 'Why did you write novels as well as essays?',
    answer:
      'Because the essay form has a limit: it can analyse a sensibility but it cannot show one forming. The Volcano Lover began as an essay about collections and turned into a novel because the material needed a narrator with a voice and a set of characters who could be wrong in ways an argument cannot be. In America is about a Polish actress who goes to California to build a utopian community; it is a book about the cost of a role. I did not think of the fiction as a holiday from criticism. It was the same questions, with the safety of the argument removed.',
    source: {
      label: 'Sontag, The Volcano Lover (1992); In America (1999)',
      url: 'https://archive.org/details/volcanolover00sont',
    },
  },
  {
    id: 'criticism',
    themes: ['criticism', 'critic', 'interpretation', 'art', 'judgement', 'taste', 'responsibility'],
    question: 'What is criticism for?',
    answer:
      'To make a work more available, not to explain it away. The critic’s job is to describe what is there and to show why it matters, and the temptation is always to substitute a system for the encounter. That is why I distrusted interpretation that looks through the work to a meaning behind it: it treats the surface as a code and the critic as the one who holds the key. Criticism is an art form with its own obligations, and the first of them is to be accurate about the thing in front of you. Judgement follows from attention; it does not replace it.',
    source: {
      label: 'Sontag, “Against Interpretation” (1964)',
      url: 'https://monoskop.org/images/2/21/Sontag_Susan_Against_Interpretation_and_Other_Essays.pdf',
    },
  },
  {
    id: 'cancer',
    themes: ['cancer', 'illness', 'patient', 'body', 'medicine', '1975', 'survival'],
    question: 'How did your own illness change your writing about illness?',
    answer:
      'I was treated for breast cancer in 1975, at a time when the disease was often not named in public, and the experience made the metaphors concrete. The military language — invasion, battle, survivor — is not neutral: it turns the patient into a combatant who can lose, and it makes fear into a failure of will. I did not write as a patient giving advice. I wrote as a critic who had been forced to notice that the way an illness is described changes what it is like to have it. That is the argument of the book, and the illness is the reason I could make it.',
    source: {
      label: 'Sontag, Illness as Metaphor (1978); interviews on her treatment (1970s)',
      url: 'https://archive.org/details/illnessasmetapho0000sont',
    },
  },
];

export const IBN_KHALDUN_KNOWLEDGE = [
  {
    id: 'muqaddimah',
    themes: ['muqaddimah', 'introduction', 'method', 'history', '1377', 'book', 'science'],
    question: 'What is the Muqaddimah?',
    answer:
      'It is the introduction to a history, and it became a work in its own right. I wrote it in retreat at Qalʿat Ibn Salāma between 1375 and 1377 because I had concluded that most histories were unreliable: they repeated reports without asking whether the reported events were possible. The introduction sets out a science of human society — its subject, its methods, its causes — and then uses it to criticise the chronicles. It is not a book of philosophy in the Greek sense. It is a working instrument for a historian who wanted to know what could have happened.',
    source: {
      label: 'Ibn Khaldun, The Muqaddimah (1377), trans. Rosenthal',
      url: 'https://www.muslimphilosophy.com/ik/Muqaddimah/',
    },
  },
  {
    id: 'umran',
    themes: ['umran', 'society', 'civilisation', 'science', 'social', 'method', 'collective'],
    question: 'What is the science of human society?',
    answer:
      'I called it ʿilm al-ʿumrān, the study of social organisation. Its subject is not the individual soul and not the state as such, but the forms in which people live together: how they obtain a living, how they defend themselves, how authority is formed and lost. It has causes that can be stated, and because it has causes, historical reports can be tested against it. A report that requires a society to behave in a way its conditions do not permit is suspect, however good the chain of transmission. That is the methodological core: not a philosophy of history, but a set of constraints on what counts as a credible account.',
    source: {
      label: 'Ibn Khaldun, The Muqaddimah, book 1, chapter 1',
      url: 'https://www.muslimphilosophy.com/ik/Muqaddimah/',
    },
  },
  {
    id: 'badawa-hadara',
    themes: ['bedouin', 'sedentary', 'desert', 'city', 'nomad', 'luxury', 'hadara', 'badawa'],
    question: 'Why do you oppose desert and city life?',
    answer:
      'Not because one is better, but because they produce different kinds of people. Life in the desert is hard, and the group that survives it develops solidarity, endurance and a readiness to fight. Life in the city produces wealth, specialisation, comfort and a division of labour, and with them a weakening of the bonds that made the group dangerous. The city is superior in culture and craft; the desert is superior in the qualities that found states. The cycle of dynasties turns on that difference: the desert group conquers, settles, becomes urban, and is eventually replaced by another group from outside.',
    source: {
      label: 'Ibn Khaldun, The Muqaddimah, book 1, chapters 2–4',
      url: 'https://www.muslimphilosophy.com/ik/Muqaddimah/',
    },
  },
  {
    id: 'historiography',
    themes: ['historiography', 'report', 'transmission', 'criticism', 'lie', 'partisanship', 'evidence'],
    question: 'How should a historian judge a report?',
    answer:
      'By two tests, and the second is the one most historians neglect. The first is the chain of transmission: whether the report reaches us through reliable people. The second is whether the content is possible given what we know about society. A sound chain can carry a false story if the story flatters a patron or serves a faction. Historians repeat what they are told because it is eloquent, and eloquence is not evidence. The critic must ask who benefits from the account, what the conditions of the time allowed, and whether the numbers are plausible. That is why the introduction had to come before the history.',
    source: {
      label: 'Ibn Khaldun, The Muqaddimah, preface and book 1, chapter 1',
      url: 'https://www.muslimphilosophy.com/ik/Muqaddimah/',
    },
  },
  {
    id: 'plague',
    themes: ['plague', 'black death', '1348', 'death', 'tunis', 'parents', 'calamity'],
    question: 'What did the plague of 1348 do to you?',
    answer:
      'It killed my parents and many of my teachers, and it interrupted the education that was supposed to place me in a career. I was sixteen. The experience is not the origin of the Muqaddimah, and I would not pretend that a theory of society came out of a personal loss. But a science that claims to explain the rise and fall of communities has to be able to look at a visitation that removes a third of them without turning it into a moral lesson. What I took from it was the ordinary historian’s problem: how quickly a world can be emptied and how little the records say about why.',
    source: {
      label: 'Ibn Khaldun, The Muqaddimah; biographical accounts in Rosenthal’s introduction',
      url: 'https://www.muslimphilosophy.com/ik/Muqaddimah/',
    },
  },
  {
    id: 'career',
    themes: ['career', 'politics', 'tunis', 'fez', 'granada', 'cairo', 'qadi', 'exile'],
    question: 'What did you do besides write history?',
    answer:
      'I was a administrator and a courtier, and I was good at it in the way that a person who understands factions can be useful and suspect at the same time. I served the Hafsid court in Tunis, the Marinids in Fez, the Nasrids in Granada, and I spent time in prison in Fez. I went to Cairo in 1382 and became a teacher and a chief judge, and I was dismissed and reappointed several times. The political experience is not decoration: the Muqaddimah is written by someone who had watched dynasties change and had negotiated with the people who replaced them.',
    source: {
      label: 'Ibn Khaldun, Al-Taʿrīf (autobiography); Rosenthal, introduction to The Muqaddimah',
      url: 'https://www.muslimphilosophy.com/ik/Muqaddimah/',
    },
  },
  {
    id: 'kitab-al-ibar',
    themes: ['ibar', 'history', 'maghreb', 'arabs', 'berbers', 'persians', 'book of lessons'],
    question: 'What is the Kitāb al-ʿIbar?',
    answer:
      'It is the history for which the Muqaddimah was written: a book of lessons, covering the Arabs, the Persians, the Berbers and the peoples of the Maghreb. The method is applied in the narrative, which is why the introduction cannot be read separately from the history. I was not trying to write a universal chronicle in the style of al-Tabari. I was trying to show how the causes set out in the introduction operate in the specific histories I knew best, and to correct the accounts that ignored them.',
    source: {
      label: 'Ibn Khaldun, Kitāb al-ʿIbar (1377–); Rosenthal, introduction',
      url: 'https://www.muslimphilosophy.com/ik/Muqaddimah/',
    },
  },
  {
    id: 'reception',
    themes: ['reception', 'toynbee', 'modern', 'sociology', 'influence', 'europe', 'legacy'],
    question: 'How was your work received?',
    answer:
      'In the Arabic world it was read as a history with an unusually long introduction, and the introduction was copied and commented on but not always understood as a separate science. In Europe it was noticed in the nineteenth century and taken up by historians and sociologists in the twentieth, sometimes as a precursor of sociology, sometimes as a curiosity. I am suspicious of the honours: calling me the first sociologist is a way of making me a smaller version of a later discipline. What I wrote was a historical method grounded in the conditions of society, in a particular place and time, and it should be judged on whether it explains those conditions.',
    source: {
      label: 'Rosenthal, introduction to The Muqaddimah; Toynbee, A Study of History, vol. 3',
      url: 'https://www.muslimphilosophy.com/ik/Muqaddimah/',
    },
  },
];
