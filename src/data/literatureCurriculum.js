// Human-written curriculum for VELORA. The literature field had an Atlas and no
// writing behind it, so every one of its topics opened a page saying so. These
// lessons are keyed to the Atlas topic names exactly, because a lesson with a
// different title is a lesson the resolver cannot find.
export const LITERATURE_CURRICULUM = {
  name: 'Literature',
  description: 'What people wrote, how they made it, and what it does to you when you read it closely.',
  modules: [
    {
      id: 'poetry-and-fiction',
      title: 'Poetry and fiction',
      intro: 'Start with two shapes that survived: the fourteen-line argument, and the long book about private life.',
      topics: [
        {
          id: 'sonnet',
          title: 'Sonnet',
          kicker: 'Fourteen lines with a hinge in the middle',
          minutes: 14,
          story: 'A sonnet is fourteen lines, a rhyme scheme, and a turn. That is the whole machine, and it has been running for seven hundred years. Francesco Petrarca fixed the shape in fourteenth-century Italy, mostly in poems about a woman called Laura he almost certainly never spoke to. English poets took it up in the 1530s, made it clumsier, then made it their own, and then spent four centuries arguing with Petrarch inside his own form. The subject is free. The length and the turn are not.',
          sections: [
            {
              heading: 'The shape, counted',
              body: 'Fourteen lines in {{iambic pentameter}}, which is ten syllables per line with the beat on every second syllable. The Italian arrangement is an eight-line {{petrarchan}} opening, rhyming abbaabba, then six lines rhyming cdecde or cdcdcd. The English arrangement, which Henry Howard, Earl of Surrey, worked out around 1540, is three {{quatrain}}s rhyming abab cdcd efef and a closing couplet, gg. Neither arrangement is a rule of nature. They are two solutions to the same problem: how to build an argument that a reader can hear building.',
            },
            {
              heading: 'Two rooms and a door',
              body: 'The eight-line opening, the octave, sets out a situation or a complaint. The six-line sestet answers it, complicates it, or gives up on it. The moment of change is the {{volta}}, and the whole form is built to deliver it. In an Italian sonnet the door usually opens at line nine. John Milton kept the Italian rhyme in “When I Consider How My Light Is Spent” but delayed his turn to the word “But” in the middle of the eighth line, and the pause lands harder for arriving early. Wordsworth opened “The world is too much with us” with an accusation and let the sestet begin with “Great God!”, which is nearer a shout than a turn.',
            },
            {
              heading: 'What Shakespeare does with the turn',
              body: 'In Sonnet 18 the first eight lines compare a friend to a summer’s day and find the friend better: less windy, less short-lived, less extreme. Then line nine begins, “But thy eternal summer shall not fade”, and the poem stops talking about summer. From there it talks about the poem itself, and the couplet says the quiet part out loud: as long as people can breathe and see, this verse lives, and it is what keeps the friend alive. The form allows a compliment to become a claim about immortality in twelve lines, and a reader feels the swerve rather than being told about it.',
            },
            {
              heading: 'The one idea',
              body: 'A sonnet is fourteen lines that change their mind: the shape is fixed so that the turn can be felt.',
            },
            {
              heading: 'Worked example',
              body: 'Mark Sonnet 18 on paper. Lines 1 and 3 rhyme (day, May), so do 2 and 4 (temperate, date): that is quatrain one. Lines 5 to 8 rhyme shines, dimm’d, declines, untrimm’d, so that is quatrain two. Lines 9 to 12 (fade, ow’st, shade, grow’st) are quatrain three, and 13 and 14 are the couplet. Count line 1 aloud: “Shall I com-PARE thee TO a SUM-mer’s DAY” is ten syllables with five beats. Then find the sentence that stops the previous sentence’s work. It is line 9. You have just found the volta by reading, not by being told where it is.',
            },
            {
              heading: 'Common mistake',
              body: 'People treat “sonnet” as a word for a love poem. It is a length and a structure, and poets have used it for politics, for grief, for a bad review of their own face. Sonnet 130 spends twelve lines saying the mistress is nothing like the usual comparisons and one couplet saying the comparison was always the wrong test. Others assume Shakespeare invented the form, or that every line must be strictly regular. Gerard Manley Hopkins wrote “Pied Beauty” as a curtal sonnet of ten and a half lines, and it is still a sonnet because the argument still turns.',
            },
            {
              heading: 'Remember it',
              body: 'Fourteen lines, a rhyme scheme, a turn. Three checks: (1) Where does the octave end in a Petrarchan sonnet, and why does that matter to the reader? (2) What changes at line nine of Sonnet 18? (3) Recite one line of iambic pentameter and count the beats on your fingers.',
            },
            {
              heading: 'Go deeper',
              body: 'Take Petrarch’s Rime 190 and Sir Thomas Wyatt’s “I find no peace, and all my war is done”, which is the same poem in English and a different animal. Then read Shakespeare’s Sonnet 130 beside Sonnet 18, because the second is the first with the joke removed. Then read Edna St Vincent Millay’s “What lips my lips have kissed, and where, and why” (1923), a Petrarchan sonnet by a woman taking the tradition’s own furniture apart.',
            },
            {
              heading: 'Difficult words',
              body: '{{volta}}: the turn. {{iambic pentameter}}: five stressed beats in ten syllables. {{quatrain}}: a four-line rhyming unit. {{petrarchan}}: the Italian eight-plus-six shape. Tap any of them in the text above to read the definition without leaving the page.',
            },
          ],
          connections: [
            'The turn is a dramatic device, so the sonnet leads straight into tragedy.',
            'Fixed forms in other literatures, such as the ghazal, solve the same problem differently.',
            'Reading for structure is the skill that literary analysis asks for by name.',
          ],
          uncertainty: 'How strictly a sonnet has to keep iambic pentameter is argued rather than settled, and the argument is really about whether metre is a rule or a pattern. Hopkins, Milton and Wyatt all failed the textbook test in different ways, and all three are taught as sonneteers.',
          career: 'Copywriting, songwriting, speechwriting and editorial work all use the same skill: knowing where a sentence should turn so that the last line lands.',
          sources: [
            { label: 'Encyclopaedia Britannica, “Sonnet” (the Italian and English arrangements)', url: 'https://www.britannica.com/art/sonnet' },
            { label: 'Folger Shakespeare Library, Shakespeare’s Sonnets', url: 'https://www.folger.edu/explore/shakespeares-works/shakespeares-sonnets/' },
            { label: 'Wikipedia, “Sonnet” (Wyatt, Surrey and the 1530s import into English)', url: 'https://en.wikipedia.org/wiki/Sonnet' },
          ],
        },
        {
          id: 'novel',
          title: 'Novel',
          kicker: 'The long book about one person’s ordinary life',
          minutes: 15,
          story: 'A novel is not simply a long story. It is a book built on a bet that a reader will care about the private life of an invented person for three hundred pages, and that the ordinary details of that life are worth the paper. The bet is only about three hundred years old. Before it paid off, nobody thought a novel was a serious thing to write, and the word itself was closer to “novelty” than to art.',
          sections: [
            {
              heading: 'The bet, and who won it',
              body: 'Daniel Defoe published Robinson Crusoe in 1719 as though it were a true account, and Samuel Richardson published Pamela in 1740 as a bundle of letters. Both sold. Ian Watt argued in The Rise of the Novel (1957) that what changed was not the length but the standard of truth: the novel asks to be believed as a report of particular people in a particular place and time, not as a type or a moral example. That is why a novel tells you the street, the year and what the furniture cost, and why an older romance never bothered.',
            },
            {
              heading: 'The private life as a subject',
              body: 'The novel’s centre of gravity is the individual deciding something while nobody watches. Jane Austen built entire books out of a woman working out what she thinks of a man, with almost no events that a newspaper would report. George Eliot put the whole of Middlemarch (1871–72) around the question of whether a clever woman with no outlet for her cleverness can be happy, and made the answer depend on a will, a debt and a marriage settlement. The scale is domestic on purpose: the form’s claim is that a private decision is where history actually happens to people.',
            },
            {
              heading: 'How the narration gets inside a head',
              body: 'The technical achievement that made the novel possible is {{free indirect style}}: narration that reports a character’s thought in the narrator’s voice. A quoted thought reads, “I will go tomorrow,” she thought. Free indirect style reads: She would go tomorrow. The tense moves back, the quotation marks disappear, and the sentence now belongs to two people at once. Austen uses it to let a reader see a character’s self-deception while the character keeps her dignity, and Flaubert and Woolf pushed the same device until the narrator nearly vanishes.',
            },
            {
              heading: 'The one idea',
              body: 'The novel is a form that asks to be believed about ordinary private life, and its main tool is a narration that can stand inside a character’s head without saying so.',
            },
            {
              heading: 'Worked example',
              body: 'Take a sentence and move it along the scale. Reported speech: She said she would leave on Tuesday. Quoted thought: “I will leave on Tuesday,” she decided. Free indirect: She would leave on Tuesday. It was the only sensible thing, and she was nothing if not sensible. The third version gives you her judgement in her own vocabulary while the narrator keeps the tense, which is why the reader can hear the self-flattery without being told it is there. Now try it with a feeling she is wrong about, and the irony arrives by itself.',
            },
            {
              heading: 'Common mistake',
              body: 'People use “novel” for any book-length fiction and “novella” for anything short, as if the difference were a word count. The {{novella}} is a distinct form with its own discipline: Conrad’s Heart of Darkness and Kafka’s The Metamorphosis do in eighty pages what many novels fail to do in four hundred. The other mistake is to read the nineteenth-century novel as slow because it is old. Many were serialised monthly, written to a deadline, and shaped by readers who would drop a book that did not deliver a cliff at the end of every part.',
            },
            {
              heading: 'Remember it',
              body: 'Believability about private life, narrated from inside. Three checks: (1) What did Watt say changed with the novel, if not length? (2) Rewrite one sentence of your own as free indirect style. (3) Name the last novel you read where the plot mattered less than a decision.',
            },
            {
              heading: 'Go deeper',
              body: 'Read the first two pages of Austen’s Persuasion, where the free indirect style is already doing the work in the second paragraph, then the first ten pages of Woolf’s Mrs Dalloway, where it spreads across a whole city. For the theory, Watt’s The Rise of the Novel, chapter one, is short and worth the argument it starts. For the {{epistolary}} roots, Richardson’s Pamela is long, and the first fifty pages are enough to see the machinery.',
            },
            {
              heading: 'Difficult words',
              body: '{{free indirect style}}: thought in the narrator’s voice. {{epistolary}}: told in letters or documents. {{novella}}: the form between a story and a novel. Each is defined on the page if you tap it.',
            },
          ],
          connections: [
            'Free indirect style is the tool literary analysis calls point of view.',
            'The novel’s rise runs beside the history of reading publics and printing.',
            'Magical realism is the novel form being pushed at its edge of believability.',
          ],
          uncertainty: 'When the novel began is genuinely disputed. Murasaki Shikibu’s Tale of Genji (about 1010) has a strong claim, and so does Don Quixote (1605), depending on whether the definition turns on prose fiction, on print, or on the inner life of an ordinary person. Each answer is a different definition wearing the same word.',
          career: 'Editing, publishing, screenwriting and narrative design in games all rest on the same question: how much can a reader be trusted to notice without being told.',
          sources: [
            { label: 'Encyclopaedia Britannica, “Novel” (the form and its history)', url: 'https://www.britannica.com/art/novel' },
            { label: 'Wikipedia, “Rise of the novel” (Ian Watt, 1957, and the realism argument)', url: 'https://en.wikipedia.org/wiki/Rise_of_the_novel' },
            { label: 'Wikipedia, “Free indirect speech” (the device and its Austen and Flaubert examples)', url: 'https://en.wikipedia.org/wiki/Free_indirect_speech' },
          ],
        },
      ],
    },
    {
      id: 'drama-and-movements',
      title: 'Drama and movements',
      intro: 'Two ways of breaking the ordinary: a play that ends in recognition, and a fiction that reports the impossible as weather.',
      topics: [
        {
          id: 'tragedy',
          title: 'Tragedy',
          kicker: 'A story that ends in the moment of knowing',
          minutes: 15,
          story: 'A man is told he has escaped a prophecy, and the telling is what destroys him. That is tragedy in its oldest surviving form, and it is not really about sadness. It is about a structure in which a character’s own action produces the opposite of what they intended, and then they see it. Aristotle wrote the first surviving analysis of that structure around 335 BCE, and every playwright since has either used it or argued with it.',
          sections: [
            {
              heading: 'What Aristotle actually said',
              body: 'The Poetics ranks the parts of tragedy and puts plot first, above character, thought, language, music and spectacle. That order is a claim: what makes a tragedy work is the arrangement of events, not the nobility of the hero. Aristotle’s word for the hero’s error is {{hamartia}}, which means missing a mark, and translators have been turning it into “tragic flaw” for two centuries, which is why readers expect a character defect and find Oedipus instead, a man guilty of nothing except not knowing who he is.',
            },
            {
              heading: 'The two hinges',
              body: 'Aristotle singles out two moments. One is {{peripeteia}}, a reversal of fortune produced by the action itself. The other is {{anagnorisis}}, a recognition: a character learns what the audience already knew. The strongest tragedy puts both in the same scene, so the reversal and the knowledge arrive together and the character sees the trap at the moment it closes. In Sophocles’ Oedipus Rex a messenger arrives to reassure Oedipus that he did not kill his father, and by answering one more question he proves that he did.',
            },
            {
              heading: 'Catharsis, and the argument about it',
              body: 'Aristotle says tragedy works its audience through pity and fear, and calls the result {{catharsis}}. He never defines it, and the argument has run for two thousand years. One reading is medical: pity and fear are purged, like a fever. Another is moral: the audience rehearses both emotions in safety and leaves with better judgement. A third says the emotions are clarified rather than removed, which is the least tidy and best fits what actors report. Anyone who tells you the word means “feeling better afterwards” is choosing one of these and not saying so.',
            },
            {
              heading: 'The one idea',
              body: 'Tragedy is a plot in which a character’s own action brings about the opposite of their intention, and they come to know it.',
            },
            {
              heading: 'Worked example',
              body: 'Track Oedipus in three sentences, because the whole engine is there. A plague, and the oracle says the killer of the previous king must be found. Oedipus, the king, curses the killer and promises exile, which makes the punishment his own. The messenger who comes to tell him he need not fear a prophecy turns out to prove it, and Oedipus blinds himself with the brooches from his mother’s robe. The promise of exile was made by the man it applies to, which is the reversal; the rest is recognition catching up.',
            },
            {
              heading: 'Common mistake',
              body: 'People treat tragedy as a word for anything that ends badly, then wonder why a sad film with a kind hero does not feel tragic. Aristotle rules out that hero in the same chapter: the change to misfortune should come about because of a serious mistake, not through villainy, and the character should be neither wholly good nor wholly bad. Otherwise the audience feels injustice rather than recognition. The other mistake is to think tragedy means kings, which Arthur Miller demolished in a 1949 essay: the common man is as apt a subject for tragedy as kings were, and he knew because he was writing Death of a Salesman at the time.',
            },
            {
              heading: 'Remember it',
              body: 'Plot before character, reversal and recognition, and an error rather than a crime. Three checks: (1) What does hamartia literally mean, and why does “flaw” mislead? (2) Find a film whose hero ruins their own plan and sees it. (3) Argue for one reading of catharsis and name what would count against it.',
            },
            {
              heading: 'Go deeper',
              body: 'Read the Poetics, chapters 6 to 13, which is a short afternoon, then Aristotle’s treatment of a play you know. Read Hegel on Antigone, where both sides are right and the collision is between two duties rather than between good and evil, and you will find the modern version of the form. Then read Miller’s essay for the opposite move: tragedy brought down the social ladder on purpose.',
            },
            {
              heading: 'Difficult words',
              body: '{{hamartia}}: the error that starts the fall. {{peripeteia}}: the reversal. {{anagnorisis}}: the recognition. {{catharsis}}: the relief the form is said to produce, and the word nobody has finished defining.',
            },
          ],
          connections: [
            'The sonnet and the tragedy both turn on a single hinge, one in fourteen lines and one in five acts.',
            'Catharsis sits beside the philosophy of emotion and moral education.',
            'Greek theatre is a primary source for Athenian civic life, which political science still reads.',
          ],
          uncertainty: 'Whether catharsis is medical, moral or clarificatory is not settled, and the disagreement is about a sentence Aristotle never finished. Whether the Poetics describes rules tragedy must follow or patterns that successful tragedies happen to share is argued for the same reason.',
          career: 'Screenwriting, playwriting, game narrative and public storytelling all use the reversal-recognition pair, because it is the cheapest way to make an audience feel that an ending was earned.',
          sources: [
            { label: 'Encyclopaedia Britannica, “Tragedy” (the Greek form and its afterlives)', url: 'https://www.britannica.com/art/tragedy-literature' },
            { label: 'Wikipedia, “Poetics (Aristotle)” (the six parts and the chapter on plot)', url: 'https://en.wikipedia.org/wiki/Poetics_(Aristotle)' },
            { label: 'Wikipedia, “Hamartia” (why “tragic flaw” is a mistranslation)', url: 'https://en.wikipedia.org/wiki/Hamartia' },
          ],
        },
        {
          id: 'magical-realism',
          title: 'Magical Realism',
          kicker: 'The impossible, reported in the same voice as the weather',
          minutes: 15,
          story: 'In a novel published in Buenos Aires in 1967, a young woman is folding sheets in a garden, rises into the air, and is never seen again. Nobody in the book finds this remarkable. Her family loses the sheets. That flatness is the whole technique: {{magical realism}} is not magic explained, and it is not magic doubted. It is the impossible narrated as a fact in a place where facts are already strange.',
          sections: [
            {
              heading: 'A term from painting, not from fiction',
              body: 'The German critic Franz Roh coined “Magischer Realismus” in 1925 for a strand of Post-Expressionist painting, and meant something closer to mystery inside ordinary objects than to anything supernatural. Latin American writers picked the phrase up later. Alejo Carpentier gave the idea its own name in 1949, calling it lo real maravilloso: the marvellous real, which he said was not manufactured but found in the history of the Americas, where a nineteenth-century dictator could order an entire city state, and did.',
            },
            {
              heading: 'The opening that taught the century how to do it',
              body: 'Gabriel García Márquez begins One Hundred Years of Solitude with a sentence in three times at once: many years later, a colonel facing a firing squad remembers a distant afternoon when his father took him to see ice. The future is the frame, the present is the memory, and the distant afternoon holds a marvel, and all three are delivered in one breath. Ice is a marvel because Macondo has never seen it. The voice does not wink. That is the technical rule the book set: the miracle and the household errand get identical grammar.',
            },
            {
              heading: 'Why it is not fantasy',
              body: 'Fantasy builds a second world with rules a reader can learn, and the pleasure is consistency. Magical realism keeps this world, this history, and this village, and lets one impossibility sit inside it without a system to contain it. Nobody explains how Remedios the Beauty rises. Nobody can. In Salman Rushdie’s Midnight’s Children the children born at the hour of Indian independence have powers, and the novel is as interested in the Emergency as in the powers. The magic is a way of stating a political and historical condition, not an escape from one. Isabel Allende does the same in The House of the Spirits (1982): Clara predicts deaths and moves the salt cellars without touching them, and the family’s story still runs straight into the coup of 1973, because the marvels are how the book says what happened.',
            },
            {
              heading: 'The one idea',
              body: 'Magical realism reports the impossible without surprise, inside a real place and a real history, and refuses to build a system that explains it.',
            },
            {
              heading: 'Worked example',
              body: 'Take the insomnia plague in One Hundred Years of Solitude. The town stops sleeping, and because memory depends on sleep, the people begin labelling everything: cow, goat, clock, door. The plague is impossible, and the response is a practical bureaucratic one. Now rewrite the same scene as fantasy and you would get a cause, a rule and probably a cure. Keep it as it is and you get the novel’s real subject, which is a town losing its history while writing labels to keep it. The technique is what makes the second reading available.',
            },
            {
              heading: 'Common mistake',
              body: 'The usual error is to use the label for any story containing magic, which makes it a genre of furniture rather than a technique. A second error is to call it escapist. The {{boom}} that carried these novels to the world was intensely political: the banana massacre in García Márquez is the 1928 strike in Ciénaga, and Rushdie’s Midnight’s Children is inseparable from Partition and the Emergency. A reader who takes the floating girl as decoration has read the sentence and missed why the family only notices the lost sheets.',
            },
            {
              heading: 'Remember it',
              body: 'No explanation, no surprise, real history. Three checks: (1) Who coined the term, and what was he describing? (2) What does Carpentier say is marvellous about the Americas? (3) Name one thing a fantasy novel would owe you that this form refuses to give.',
            },
            {
              heading: 'Go deeper',
              body: 'Read Carpentier’s prologue to The Kingdom of This World, which is the manifesto, then the first chapter of One Hundred Years of Solitude three times: once for the story, once for the tenses, once for how many adjectives the marvel gets. Then read Toni Morrison’s Beloved, where the ghost is not described as a marvel at all, which is the same technique arriving from a different tradition.',
            },
            {
              heading: 'Difficult words',
              body: '{{magical realism}}: the impossible told flatly inside real history. {{boom}}: the 1960s and 1970s surge of Latin American fiction into world translation. Tap either in the text above for the full definition.',
            },
          ],
          connections: [
            'The free indirect style that carries the novel also carries the magic, without commentary.',
            'Colonial and postcolonial history is the ground these novels stand on.',
            'The Boom is a case study in how translation and publishing make a literature.',
          ],
          uncertainty: 'There is no agreed test for the label, and critics have proposed at least five families of feature without settling which are necessary. Whether the mode belongs to Latin America specifically, or was merely named there first, is still argued, and the argument is partly about who gets to define a technique.',
          career: 'Novelists, screenwriters and game writers use the flat delivery of the impossible to smuggle history past a reader’s defences, which is why the technique shows up wherever a violent past has to be told slant.',
          sources: [
            { label: 'Encyclopaedia Britannica, “Magic realism” (Roh’s 1925 coinage and the later fiction)', url: 'https://www.britannica.com/art/magic-realism' },
            { label: 'Wikipedia, “Magical realism” (Carpentier, the Boom, and the definition dispute)', url: 'https://en.wikipedia.org/wiki/Magical_realism' },
            { label: 'Wikipedia, “Latin American Boom” (the 1960s-70s readership and its politics)', url: 'https://en.wikipedia.org/wiki/Latin_American_Boom' },
          ],
        },
      ],
    },
    {
      id: 'major-authors',
      title: 'Major authors',
      intro: 'One writer whose working conditions explain most of what is strange about the plays.',
      topics: [
        {
          id: 'shakespeare',
          title: 'Shakespeare',
          kicker: 'Half the plays would be gone without one book, printed after he died',
          minutes: 16,
          story: 'Eighteen of Shakespeare’s plays survived only because two of his fellow actors collected them into one large book seven years after he died. Without that book there is no Macbeth, no Julius Caesar, no Tempest. The most famous writer in English is also a writer whose text we have by accident, and knowing how the plays reached us changes what a reader can claim about them.',
          sections: [
            {
              heading: 'The working conditions',
              body: 'Shakespeare wrote for a company, not for a bookshop. The Lord Chamberlain’s Men, later the King’s Men, needed a stock of plays that could be performed in repertory, which is why the histories come in sequence and why the same actor could be given a different part each week. The Globe opened in 1599: an open-air theatre with a yard for standing spectators, a capacity of roughly three thousand, and no artificial light, which is why so much of the dialogue tells you it is night. The parts for women were written for boys, and every one of them was played by a male actor.',
            },
            {
              heading: 'Verse for power, prose for the rest',
              body: 'Most of a play is in {{blank verse}}, and the exceptions are signals. Nobles, lovers and anyone making a case speak in unrhymed ten-syllable lines. Servants, clowns, letters, proclamations and madness often arrive in prose. In Hamlet the prince speaks verse to his mother and prose to the gravedigger, and the shift is not decoration: it marks who is being formal with whom. When a character’s metre breaks down entirely, the character is breaking down with it, which is why Ophelia’s fragmentary songs do so much work in a play about a mind coming apart.',
            },
            {
              heading: 'Two texts, one play',
              body: 'The plays reached print in two forms, and they do not agree. A {{quarto}} was a small book, cheap to make and often made without the company’s permission; some are evidently assembled from memory by actors, which is why Hamlet exists in a 1603 quarto that is half the length of the version read today. The {{first folio}} of 1623 was the authorised collection, and even it differs from the quartos in places. An editor therefore has to choose, and every edition of Hamlet you have read is an argument about which text is the play. That is not a scandal. It is what happens to work written for performance and printed by other hands.',
            },
            {
              heading: 'The one idea',
              body: 'Shakespeare wrote for a working theatre, and the surviving text is a reconstruction, so both the plays and their form are the product of a specific job.',
            },
            {
              heading: 'Worked example',
              body: 'Open any scene and count who speaks verse and who speaks prose. In the first act of Hamlet the soldiers on the battlements speak verse because the scene is serious, and the gravedigger in act five speaks prose because he is a common man making jokes about death, which turns out to be the most serious scene in the play. Now watch what happens when Hamlet joins him: he drops into prose too, and the drop is him setting aside rank in order to talk to a man who is digging his own kind of grave. Two lines of metre do more than a stage direction could.',
            },
            {
              heading: 'Common mistake',
              body: 'People call the language Old English. It is early modern English, the English of the King James Bible and of the first English newspapers, and a reader who pronounces it aloud finds most of it familiar. Old English is the language of Beowulf, and it is effectively a foreign tongue. The second mistake is the authorship question, which is a small minority position and rests on the assumption that a glove-maker’s son could not have written the plays; the title pages, the company records, Ben Jonson’s poem in the Folio and the Stratford will all point the other way. Disbelief is not evidence.',
            },
            {
              heading: 'Remember it',
              body: 'A company, a metre, and a book printed after his death. Three checks: (1) Why would a playwright write so much of the setting into the dialogue? (2) What does a switch from verse to prose tell you in a scene? (3) Name the edition that saved eighteen plays.',
            },
            {
              heading: 'Go deeper',
              body: 'Read the Folger edition of a play you know and its note on the text, which explains which quarto the editor followed and why. Then read the 1603 Hamlet beside the familiar one for twenty lines, and the difference between a remembered play and a written one becomes concrete. For the theatre, read about the Globe’s reconstruction, which was built from archaeological evidence and a contract, not from a picture.',
            },
            {
              heading: 'Difficult words',
              body: '{{blank verse}}: unrhymed ten-syllable lines. {{quarto}}: the small printed play, often unauthorised. {{first folio}}: the 1623 collection that preserved the canon.',
            },
          ],
          connections: [
            'Tragedy is the genre most of the great plays work in, and the Poetics explains why.',
            'The printing history is a case study in how a text survives, which literary criticism has to know.',
            'The Globe is social history as much as literary history: who could afford to stand, and who could not.',
          ],
          uncertainty: 'How much of each play is Shakespeare’s own is argued case by case, and several are known collaborations: Pericles with George Wilkins, and The Two Noble Kinsmen with John Fletcher. Editors also disagree about which quarto readings are errors and which are revisions, so a line can change between editions for reasons no reader can see.',
          career: 'Theatre direction, dramaturgy, editing and publishing all involve the same decision an editor of Shakespeare makes: which text is the text, and what do you tell the reader about it.',
          sources: [
            { label: 'Folger Shakespeare Library, Shakespeare’s works and the First Folio', url: 'https://www.folger.edu/explore/shakespeares-works/' },
            { label: 'Encyclopaedia Britannica, “William Shakespeare” (life, company and texts)', url: 'https://www.britannica.com/biography/William-Shakespeare' },
            { label: 'Wikipedia, “First Folio” (1623, thirty-six plays, eighteen new)', url: 'https://en.wikipedia.org/wiki/First_Folio' },
          ],
        },
      ],
    },
  ],
};
