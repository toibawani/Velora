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
  ],
};
