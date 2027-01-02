import { LITERATURE_EXTRA } from './secondBatchLessons';
import { LITERATURE_EPIC } from './lessonEpic';
import { LITERATURE_ALLEGORY } from './lessonAllegory';
import { LITERATURE_MODERNISM } from './lessonModernism';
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
        { id: "sonnet", title: "Sonnet", kicker: "Fourteen lines with a hinge in the middle", minutes: 14,
        story: "A sonnet is fourteen lines, a rhyme scheme, and a turn. That is the whole machine, and it has been running for seven hundred years. Francesco Petrarca fixed the shape in fourteenth-century Italy, mostly in poems about a woman called Laura he almost certainly never spoke to. English poets took it up in the 1530s, made it clumsier, then made it their own, and then spent four centuries arguing with Petrarch inside his own form. The subject is free. The length and the turn are not.",
        sections: [
          { heading: "The shape, counted", body: "Fourteen lines in {{iambic pentameter}}, which is ten syllables per line with the beat on every second syllable. The Italian arrangement is an eight-line {{petrarchan}} opening, rhyming abbaabba, then six lines rhyming cdecde or cdcdcd. The English arrangement, which Henry Howard, Earl of Surrey, worked out around 1540, is three {{quatrain}}s rhyming abab cdcd efef and a closing couplet, gg. Neither arrangement is a rule of nature. They are two solutions to the same problem: how to build an argument that a reader can hear building." },
          { heading: "Two rooms and a door", body: "The eight-line opening, the octave, sets out a situation or a complaint. The six-line sestet answers it, complicates it, or gives up on it. The moment of change is the {{volta}}, and the whole form is built to deliver it. In an Italian sonnet the door usually opens at line nine. John Milton kept the Italian rhyme in “When I Consider How My Light Is Spent” but delayed his turn to the word “But” in the middle of the eighth line, and the pause lands harder for arriving early. Wordsworth opened “The world is too much with us” with an accusation and let the sestet begin with “Great God!”, which is nearer a shout than a turn." },
          { heading: "What Shakespeare does with the turn", body: "In Sonnet 18 the first eight lines compare a friend to a summer’s day and find the friend better: less windy, less short-lived, less extreme. Then line nine begins, “But thy eternal summer shall not fade”, and the poem stops talking about summer. From there it talks about the poem itself, and the couplet says the quiet part out loud: as long as people can breathe and see, this verse lives, and it is what keeps the friend alive. The form allows a compliment to become a claim about immortality in twelve lines, and a reader feels the swerve rather than being told about it." },
          { heading: "The one idea", body: "A sonnet is fourteen lines that change their mind: the shape is fixed so that the turn can be felt." },
          { heading: "Worked example", body: "Mark Sonnet 18 on paper. Lines 1 and 3 rhyme (day, May), so do 2 and 4 (temperate, date): that is quatrain one. Lines 5 to 8 rhyme shines, dimm’d, declines, untrimm’d, so that is quatrain two. Lines 9 to 12 (fade, ow’st, shade, grow’st) are quatrain three, and 13 and 14 are the couplet. Count line 1 aloud: “Shall I com-PARE thee TO a SUM-mer’s DAY” is ten syllables with five beats. Then find the sentence that stops the previous sentence’s work. It is line 9. You have just found the volta by reading, not by being told where it is." },
          { heading: "Common mistake", body: "People treat “sonnet” as a word for a love poem. It is a length and a [[structure|structure]], and poets have used it for politics, for grief, for a bad review of their own face. Sonnet 130 spends twelve lines saying the mistress is nothing like the usual comparisons and one couplet saying the comparison was always the wrong test. Others assume Shakespeare invented the form, or that every line must be strictly regular. Gerard Manley Hopkins wrote “Pied Beauty” as a curtal sonnet of ten and a half lines, and it is still a sonnet because the argument still turns." },
          { heading: "Remember it", body: "Fourteen lines, a rhyme scheme, a turn. Three checks: (1) Where does the octave end in a Petrarchan sonnet, and why does that matter to the reader? (2) What changes at line nine of Sonnet 18? (3) Recite one line of iambic pentameter and count the beats on your fingers." },
          { heading: "Go deeper", body: "Take Petrarch’s Rime 190 and Sir Thomas Wyatt’s “I find no peace, and all my war is done”, which is the same poem in English and a different animal. Then read Shakespeare’s Sonnet 130 beside Sonnet 18, because the second is the first with the joke removed. Then read Edna St Vincent Millay’s “What lips my lips have kissed, and where, and why” (1923), a Petrarchan sonnet by a woman taking the tradition’s own furniture apart." },
          { heading: "Difficult words", body: "{{volta}}: the turn. {{iambic pentameter}}: five stressed beats in ten syllables. {{quatrain}}: a four-line rhyming unit. {{petrarchan}}: the Italian eight-plus-six shape. Tap any of them in the text above to read the definition without leaving the page." },
          { heading: "Where the 14 lines came from", body: "The form began in the 13th century among court poets in Sicily, who borrowed from the love poetry of Provençal troubadours. It moved to Tuscany, where Guittone d'Arezzo wrote almost 250 sonnets. Its high point came with Petrarch in the 14th century. His Canzoniere holds 317 sonnets addressed to a woman he called Laura.\n\nPetrarch fixed the Italian shape. The octave of eight lines rhymes abbaabba and raises a problem or a tension. The sestet of six lines answers it, usually rhymed cdecde or cdccdc. Dante also wrote sonnets in La Vita Nuova before Petrarch. From Italy the form spread to Spain, Portugal and France, where poets often used the 12-syllable alexandrine instead of the 10-syllable line.\n\nEngland received it in the 16th century through Sir Thomas Wyatt and Henry Howard, Earl of Surrey. Some 25 of Wyatt's poems draw on Petrarch, as translations or imitations. Surrey handled iambic pentameter more smoothly and used the pattern that later took Shakespeare's name: three quatrains and a couplet, abab cdcd efef gg. Because English has fewer rhymes than Italian, the new shape uses more rhyme sounds and is easier to sustain." },
          { heading: "Spenser, Shakespeare and after", body: "Edmund Spenser's Amoretti, published in 1591, used a linked variant: abab bcbc cdcd ee. The Spenserian sonnet keeps the English three-quatrain room but ties each quatrain to the next by rhyme.\n\nShakespeare's sonnets were first printed in 1609 in a quarto published by Thomas Thorpe. There are 154 of them. Two, Sonnets 138 and 144, had already appeared in the 1599 miscellany The Passionate Pilgrim. In 1640 John Benson reprinted the sequence in a different order, with [[individual|individual]] titles. Modern editions, including the Folger, follow the 1609 text.\n\nBritannica describes the sequence as addressed to a young man and a dark lady. The Folger says almost all are love poems, and that the reflections on time and art, growth and decay, and fame and fortune matter more than the story. Later writers took the form away from love. John Donne wrote religious sonnets, and in the Romantic age Wordsworth, Keats and Elizabeth Barrett Browning returned to the Petrarchan shape." },
        ],
        connections: ["The turn is a dramatic device, so the sonnet leads straight into tragedy.", "Fixed forms in other literatures, such as the ghazal, solve the same problem differently.", "Reading for structure is the skill that literary analysis asks for by name."],
        uncertainty: "How strictly a sonnet has to keep iambic pentameter is argued rather than settled, and the argument is really about whether metre is a rule or a pattern. Hopkins, Milton and Wyatt all failed the textbook test in different ways, and all three are taught as sonneteers.",
        career: "Copywriting, songwriting, speechwriting and editorial work all use the same skill: knowing where a sentence should turn so that the last line lands.",
        sources: [
          { label: "Encyclopaedia Britannica, “Sonnet” (the Italian and English arrangements)", url: "https://www.britannica.com/art/sonnet" },
          { label: "Folger Shakespeare Library, Shakespeare’s Sonnets", url: "https://www.folger.edu/explore/shakespeares-works/shakespeares-sonnets/" },
          { label: "Wikipedia, “Sonnet” (Wyatt, Surrey and the 1530s import into English)", url: "https://en.wikipedia.org/wiki/Sonnet" },
        ] },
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
      id: 'short-forms',
      title: 'Short forms',
      intro: 'Two shapes that do a lot in a small space: the story read in one sitting, and the poem built from separate couplets.',
      topics: [
        {
          id: 'short-story',
          title: 'Short Story',
          kicker: 'A form built to be read without stopping',
          minutes: 15,
          story: 'A novel can afford to lose you for twenty pages and win you back. A short story cannot, which is why it is not a small novel but a different machine. Edgar Allan Poe said the whole thing in 1842: a tale should be read at a single sitting, because any interruption breaks the spell it is trying to work. Everything about the form follows from that one constraint.',
          sections: [
            {
              heading: 'Poe’s rule, and what it costs',
              body: 'Poe’s review of Hawthorne’s tales argued for {{unity of effect}}: a story should aim at one impression and let nothing distract from it. That rules out subplots, most of a childhood, and the kind of detail a novel uses to build a world. What is left is compression, and compression is the form’s whole pleasure. A story can begin after the argument has started and end before the consequences arrive, which is why the best ones feel like a window opened on something already in progress.',
            },
            {
              heading: 'Where the form came from',
              body: 'The short story has two parents. One is the oral tale, and its written descendant is Boccaccio’s Decameron of 1353, a hundred stories told by ten people hiding from a plague. The other is the nineteenth-century magazine. Cheap printing created a market for fiction that would fit between advertisements, and writers wrote to that size: Maupassant in France, Chekhov in Russia, and in the twentieth century Katherine Mansfield, whose “The Garden Party” is about a party and a death and does not raise its voice once. The form is a product of its market as much as of its art.',
            },
            {
              heading: 'The ending that is not a twist',
              body: 'Twist endings are the form’s cheapest trick and its most imitated. The more durable modern ending is the {{epiphany}}: a character realises something the story has quietly been arranging, and nothing else happens. Joyce built Dubliners out of these moments, and “The Dead” ends with snow falling over Ireland while Gabriel Conroy understands something about himself that he cannot use. The reader gets the understanding and the character gets it a second too late, which is the effect no longer fiction can reach as cleanly. Alice Munro, who won the Nobel Prize in 2013, worked at this scale for fifty years and arranged her collections so that separate stories share a town, a family and a history, which is how a writer of stories ends up with a body of work that reads like one long book about a place.',
            },
            {
              heading: 'The one idea',
              body: 'A short story is built to produce one effect in one sitting, and its craft is the removal of everything that would dilute that effect.',
            },
            {
              heading: 'Worked example',
              body: 'Take Chekhov’s “The Lady with the Dog” and notice what he refuses to explain. Two people meet in Yalta, begin an affair, and the story follows them back to their ordinary lives, where each is married and neither can leave. The final paragraph does not resolve anything: it says they see that the hardest part is only beginning. Now imagine the same material as a novel and you would get the marriages, the negotiations, the children, the money. Chekhov gives you the moment when the possibility is understood and stops. The stopping is the form.',
            },
            {
              heading: 'Common mistake',
              body: 'People treat a short story as a novel that ran out of material. It is more useful to think of the opposite: the story is the form that can only do one thing, and does it completely. The second mistake is to read flash fiction, which is usually anything under a thousand words, as a stunt. It is the same discipline taken to a smaller budget, and the six-word story attributed to Hemingway is a reminder that the constraint is the point, not a party trick.',
            },
            {
              heading: 'Remember it',
              body: 'One sitting, one effect. Three checks: (1) What does Poe’s rule forbid, and why? (2) Find an epiphany ending and say what the character now knows. (3) Name the two parents of the form: the tale and the magazine.',
            },
            {
              heading: 'Go deeper',
              body: 'Read Poe’s review of Hawthorne, which is short and still the clearest statement of the form’s rules. Then read Dubliners in order, because Joyce arranged the stories so that childhood gives way to public life and public life to death, which is a unity of effect built across a whole book. Then read a contemporary story from a magazine and count how much it assumes you already know.',
            },
            {
              heading: 'Difficult words',
              body: '{{unity of effect}}: one impression, nothing wasted. {{epiphany}}: the quiet moment of understanding that ends a modern story.',
            },
          ],
          connections: [
            'The novel is the same material at a different scale, and the two forms borrow endings from each other.',
            'Magazine publishing is the economic history behind the form, which is literary history with numbers in it.',
            'The epiphany is a narrative device, so it belongs with point of view and characterization.',
          ],
          uncertainty: 'What separates a short story from a novella is a matter of convention rather than of length, and the boundaries move with the market. Whether the modern story is in decline, as the collapse of the paying magazine market suggests, or merely moved online, is a question nobody can answer yet with data.',
          career: 'Journalism, screenwriting, game narrative and advertising all work inside the same discipline: say one thing completely in the space you are given.',
          sources: [
            { label: 'Encyclopaedia Britannica, “Short story” (the form and its history)', url: 'https://www.britannica.com/art/short-story' },
            { label: 'Wikipedia, “Short story” (Poe, the magazine market and the modern form)', url: 'https://en.wikipedia.org/wiki/Short_story' },
            { label: 'Wikipedia, “Epiphany (narrative)” (Joyce and the modern ending)', url: 'https://en.wikipedia.org/wiki/Epiphany_(narrative)' },
          ],
        },
        { id: "ghazal", title: "Ghazal", kicker: "A poem of separate rooms with the same door", minutes: 17,
        story: "Imagine a poem that refuses to build a single argument. Its first pair of lines ends on the same rhyme and the same repeated word. Every later pair keeps that repeated word, but the lines between the endings can leap from a lost lover to a wine cup, from a city street to God. Somehow the poem holds together. That form is the [[ghazal]]. It began as an Arabic love [[lyric]] more than thirteen centuries ago, became one of the great forms of Persian poetry, and travelled through Turkish and Urdu before reaching English-language poets. Its strangest feature is also its engine: each couplet is a separate room, and the repeating sound at the end is the door that connects them. Read one couplet and you have a complete thought. Read the whole poem and you have a sequence of moods, images and questions that do not have to explain themselves to one another.",
        sections: [
          { heading: "From a love prelude to a whole form", body: "The ghazal grew out of older Arabic poetry. According to Encyclopaedia Britannica, it developed in Arabia in the late seventh century from the [[nasib]], the often amorous opening passage of a longer ode called the [[qasida]]. Early ghazals came from two main regions, the Hejaz and Iraq. The poems of Umar ibn Abi Rabi’ah, who died around 712 or 719, are among the oldest surviving examples and are lively and urbane. Another early poet, Jamīl, who died in 701, helped fix the theme of hopeless, idealistic love that later readers came to associate with the form.\n\nFrom Arabic, the form spread into Persian, Turkish and Urdu poetry. The Persian poet Hafez, who died around 1389 or 1390, is especially important: Britannica calls him one of Persia’s finest lyric poets and credits his imagery with perfecting the ghazal. The form also became part of many Central and South Asian literatures. German Romantic writers, especially Friedrich von Schlegel and Goethe, helped introduce it to Western readers. That history matters because the ghazal is not a single tradition with one rulebook. Arabic, Persian, Turkish and Urdu poets used it in related but distinct ways." },
          { heading: "The machine inside the poem", body: "The Poetry Foundation describes the ghazal as a series of syntactically and grammatically complete [[couplets|couplet]]. The couplets are not usually enjambed, meaning a sentence does not normally spill over from one couplet into the next. Each couplet can be read alone. The form holds together through sound and theme rather than through a plot.\n\nAt the end of each couplet comes the [[radif]], the same word or phrase repeated exactly. Just before it comes the [[qafia]], the rhyming word. In the first couplet, the qafia appears twice, once at the end of each line. In later couplets it appears once, before the radif. The closing couplet traditionally includes a proper name, often the poet’s own name. In the Persian tradition, every couplet shares the same [[meter]] and length.\n\nThat sounds rigid, but the rigidity is only at the edges. The middle of each couplet is free. A poet can move from complaint to praise, from observation to paradox, from the street to the cosmos. The repeated ending acts like a refrain in music: it does not tell you what the next line means, but it tells you that the next line belongs to the same song." },
          { heading: "Building a ghazal, couplet by couplet", body: "Suppose a ghazal uses the radif \"again\" and rhymes its qafia on the long sound in \"rain\". The first couplet must rhyme twice before the radif. It could have the shape:\n\n\"Rain on the roof, and then the sound of rain again,\nThe street fills up with silver, and I hear rain again.\"\n\nA later couplet need not rhyme inside itself. It only needs its qafia before the same radif:\n\n\"The train goes north without me, leaving streaks of rain again,\nI count the stations backwards and I say your name again.\"\n\nNotice what is fixed. Every line ends with the same radif, \"again\". The word before it rhymes with \"rain\". Notice what is free: the first couplet has two rhymes, while the later couplet has one; the images can change completely. In a real ghazal the poet would handle meter and syntax with far more care, and the repeated ending would gather meaning as the poem went on. But the sketch shows why the form can feel both strict and loose at once." },
          { heading: "Why the separate couplets do not fall apart", body: "A ghazal can jump between earthly love and [[mysticism]] without warning. The Poetry Foundation notes that Persian ghazals took up both erotic longing and religious belief. A beloved can be a person, a ruler, a prophet, God or an image of the soul. Wine can be a drink, a forbidden pleasure or a symbol of ecstatic knowledge. The form does not resolve those readings. It lets them sit together.\n\nThis is not randomness. Each couplet is an independent unit of attention, like a proverb or a small scene. The repeated ending creates a musical frame, and the shared themes create a field of associations. A reader does not ask, \"What happened next?\" A reader asks, \"What does the image of the cup do to the image of the ruined house?\" The [[metaphor]] does the work that narrative does in a novel.\n\nMany ghazals also keep a delicate balance between complaint and praise, separation and union. The lover may be cruel, distant or absent. The poet may be foolish, drunk or dazzled. The poem can be funny and heartbreaking in neighbouring couplets. That range is why the ghazal has attracted poets who want to write about desire, politics, faith and loss without choosing a single tone." },
          { heading: "The ghazal leaves home", body: "The form travelled far. Britannica records its presence in Arabic, Persian, Turkish and Urdu poetry and in many literatures of Central and South Asia. In the twentieth century, poets writing in English began to make their own ghazals. The Poetry Foundation names Adrienne Rich, John Hollander and Agha Shahid Ali among them, and points to Ali’s \"Tonight\" and Patricia Smith’s \"Hip-Hop Ghazal\". A related page on the Poetry Foundation also shows Yusef Komunyakaa’s \"Ghazal, After Ferguson\" and Jamila Woods’s \"Ghazal for White Hen Pantry\". These poets do not simply copy a Persian or Urdu poem. They borrow the structure of separate couplets, the repeated ending and the jumps of image, then adapt them to English and to their own subjects.\n\nThis raises a real problem. In Persian and Urdu, the qafia depends on sound patterns that do not map neatly onto English. Should an English poet repeat the exact radif? Allow a near rhyme? Drop the radif? Different poets choose differently. A ghazal in English can be strict, loose or deliberately broken. The form survives because it is a way of arranging attention, not because there is one correct set of rules for every language." },
          { heading: "What readers often get wrong", body: "The first mistake is to treat the ghazal as a song chorus with verses attached. A pop song often repeats one refrain after different verses, and the refrain stays the same while the story moves forward. A ghazal repeats the radif, but the couplets are not chapters of one plot. They are separate units, and the repeated ending is an architectural support rather than a summary of the poem.\n\nThe second mistake is to assume every ghazal is only about romantic love. Love is central in the early Arabic tradition, and it remains a major theme. But Persian and later traditions also use the form for religious longing, philosophical reflection and social criticism. The beloved can be human or divine. A poem that seems to be about a beautiful face may also be about the difficulty of knowing anything at all.\n\nA third mistake is to demand that the symbols mean one thing. If the wine is always wine, or the beloved is always one person, the poem can collapse into a puzzle with a single key. The ghazal often works because several meanings remain possible at once." },
          { heading: "Who owns the ghazal?", body: "Scholars and translators still argue about how to define the ghazal across its many histories. How much of the Persian mystical reading is built into the poems, and how much is supplied by later readers? How should a translator handle the radif when the target language does not have the same sounds? Can an English poem with no qafia still be a ghazal, or is it a poem in the ghazal spirit? These are not minor technicalities. They decide which poems are taught as part of the tradition and which are treated as experiments.\n\nThere is also the question of what the repeated ending does to meaning. Does the radif close each couplet, or does it keep opening it? Does the last couplet, with the poet’s name, feel like a signature, an ending, or a shift into another voice? The sources here describe the structure clearly, but they do not settle how a reader should weigh each element. That is left to the reader and the poet." },
        ],
        connections: ["Poetry: the ghazal is a compact lesson in how rhyme and repetition can hold together poems without a plot.", "Translation: its qafia and radif change when the poem moves into a new language.", "History: Arabic, Persian, Turkish and Urdu ghazals show how one literary form travels across regions and languages.", "Religion and literature: the same poem can speak of human love and divine longing without choosing between them."],
        uncertainty: "The broad history and structure are documented in the sources. The interpretation of individual ghazals remains contested, especially where earthly and mystical love overlap, and there is no agreed rule for what makes an English-language poem a true ghazal.",
        career: "Poets, translators, literary scholars, teachers and lyricists work with the form. The practical skills are close reading, sound awareness and the ability to carry a pattern across languages.",
        sources: [
          { label: "Encyclopaedia Britannica, \"Ghazal\"", url: "https://www.britannica.com/art/ghazal" },
          { label: "Poetry Foundation, \"Ghazal\"", url: "https://www.poetryfoundation.org/learn/glossary-terms/ghazal" },
          { label: "Academy of American Poets: Ghazal", url: "https://poets.org/glossary/ghazal" },
        ] },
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
        { id: "shakespeare", title: "Shakespeare", kicker: "The most famous English writer is also one of the least documented", minutes: 19,
        story: "William Shakespeare was baptized in Stratford-upon-Avon on 26 April 1564 and died on 23 April 1616. In between he became an actor, a playwright, a business partner in a leading acting company and a property owner. Yet no record tells us when he moved to London, what he did during the missing years from 1585 to 1592, or what caused his death. His exact birthdate is unknown, though it is traditionally celebrated on 23 April. We have no direct descendants of his line. Only two likenesses are considered authentic: the memorial bust at Holy Trinity Church, which was approved by people who knew him, and the engraving by Martin Droeshout in the 1623 First Folio. The strange result is that the most famous writer in English is a man we know mainly through his work and a thin trail of legal and theatrical records.",
        sections: [
          { heading: "The paper trail", body: "Shakespeare’s life revolved around two places: Stratford-upon-Avon and London. He grew up in Stratford, married Anne Hathaway in late 1582, and bought property in the town. Anne was 26 and William was 18; she was already expecting their first child. Their daughter Susanna was baptized on 26 May 1583, and twins Hamnet and Judith were baptized on 2 February 1585. Hamnet died in 1596 at the age of 11. The Folger Shakespeare Library notes that Shakespeare’s father, John, was a leatherworker who rose through local offices to become town bailiff, and that William almost certainly attended Stratford’s [[grammar school]], where the curriculum focused on Latin classics, memorisation, writing and acting classic Latin plays.\n\nAfter the twins’ baptism in 1585, the records go quiet. When Shakespeare appears again, it is in London in 1592, already established enough to be mocked by a rival as a \"Shake-scene\" and associated with an early history play, Henry VI, Part 3. In 1593 he published a long poem, Venus and Adonis. The first [[quarto]] editions of his early plays appeared in 1594. He became a partner in the Lord Chamberlain’s Men, which was renamed the King’s Men in 1603. He prospered as the company’s actor, playwright and partner, and bought New Place in Stratford in 1597. The 1623 [[First Folio]] was assembled after his death by his fellow actors, who gave the world the collected edition of his plays." },
          { heading: "A writer shaped by the theatre business", body: "Shakespeare’s [[sonnets|sonnet]] number 154, and Britannica gives the general consensus for his plays as 37, though the exact count is disputed. Britannica describes his plays as written in the late sixteenth and early seventeenth centuries for a small [[repertory theatre]]. That detail matters. He was not a solitary genius writing for readers in a quiet study. He wrote for actors who had to hold an audience, for a company that needed new plays, and for a theatre that was a commercial enterprise. His name did not even appear on the first quartos of some early plays; later title pages used it as a selling point. Most of the plays are in [[blank verse]], unrhymed lines with a pulse close to speech.\n\nHis output crossed genres. There were [[tragedies|tragedy]] such as Hamlet, King Lear, Macbeth and Othello, histories such as Richard III and Henry V, and comedies such as A Midsummer Night’s Dream and Much Ado About Nothing. The Folger Shakespeare Library notes that he collaborated with other playwrights, including John Fletcher on The Two Noble Kinsmen, likely in 1613. The plays include lines still quoted without anyone remembering where they came from, and characters who seem to have a life beyond the page. Ben Jonson, a contemporary, predicted that Shakespeare \"was not of an age, but for all time.\" That prediction now looks modest. His plays are performed and read more widely than ever." },
          { heading: "Why his characters feel alive", body: "Britannica’s judgement is not just that Shakespeare used clever language. It is that the keenness of his mind was applied to human beings and the full range of their emotions and conflicts rather than to remote abstractions. He wrote about family quarrels, falling in love, jealousy, ambition, grief, war and ageing. And he wrote for stage impersonation, which demands that actors command sympathy and invite the audience to imagine themselves in someone else’s place.\n\nThe plays can therefore survive translation, adaptation and radical staging. The words change; the situations do not. A production set in modern dress or another country can still find the jealousy of Othello or the political guilt of Macbeth. The works are not only great literature on a shelf. They are scripts that require bodies, voices and an audience to become what they are." },
          { heading: "Close reading without inventing a life", body: "Because the documentary record is thin, readers have long been tempted to fill the gaps with biography. The Folger Shakespeare Library says that later stories about Shakespeare’s missing years — deer stealing, schoolmastering, holding horses outside a theatre — have been given currency long after his death without good evidence. Britannica makes a sharper point about method. One cannot conclude that Shakespeare was a lawyer simply because his plays contain legal [[allusions|allusion]]. He was clearly a writer who could gather whatever knowledge he needed for a play.\n\nThis is a useful rule for reading any writer. A character’s opinion is not automatically the author’s opinion. A plot twist is not a confession. What we can check is the text, the publication history and the records of performance. Beyond that, we should mark inference as inference. The plays contain studious references to law, medicine, mythology, trade and politics, which tells us that Shakespeare was well read and curious. It does not tell us which profession he trained for.\n\nThe same caution applies to famous stories about his will. Folger notes that Shakespeare left his wife his “second best bed” and that people have long read this as a snub. The will is dated 25 March 1616. But the best bed was usually kept as an heirloom for the heir and was probably reserved for guests. The second-best bed was likely the one Shakespeare and Anne shared. The document is real; the insult is an interpretation." },
          { heading: "The authorship question", body: "The thinness of the record has also fed the [[authorship question]]. Some people argue that the actor from Stratford could not have written the plays, and they propose alternative writers. Britannica’s entry treats Shakespeare as the author and calls him the English national poet. The Folger Shakespeare Library likewise treats him as the author, and the First Folio was compiled by fellow actors who had worked with him. His name appeared on later title pages of printed plays, and contemporaries such as Ben Jonson praised his work. That is direct documentary evidence, even if it does not satisfy every reader.\n\nThat does not end the curiosity. The gap between a provincial grammar-school education and the range of the plays is exactly why the debate persists. But the gap is not proof of a conspiracy. Grammar schools gave intensive training in Latin texts and rhetoric, and theatre companies were collaborative workshops. The plays were written for performance, not for an examination in modern authorship studies." },
          { heading: "What one line can, and cannot, prove", body: "Take Sonnet 18, which begins \"Shall I compare thee to a summer’s day?\" and Sonnet 130, which begins \"My mistress’ eyes are nothing like the sun.\" Britannica uses both as examples of his sonnets. A reader might ask why Sonnet 130 opens by rejecting the usual comparisons of love poetry. The sonnet then goes on to answer that question through its own structure. The poem lists the beloved’s ordinary features one by one, then turns at the end to insist that the beloved is as rare as anyone praised with false comparisons. A reader might then claim, \"Shakespeare is mocking romantic love,\" or \"Shakespeare had a dark mistress.\" Neither claim is secure from the poem alone: the first ignores the turn, and the second turns a speaking voice into a biography.\n\nA better worked example is the legal reference. If a play stages a trial and uses technical legal language, what follows? It proves that the playwright had access to legal vocabulary or source material. It does not prove that he was a lawyer. The line of reasoning is simple: evidence supports a modest conclusion, and readers should not turn a possibility into a fact. For Shakespeare, the strongest evidence is the work itself, the professional theatre records and the First Folio compiled by fellow actors. Everything else is a story built around a gap." },
          { heading: "The gaps in the paper trail", body: "Several things about Shakespeare remain genuinely unknown. His exact birthdate is not recorded. The years between 1585 and 1592 are almost blank. The cause of his death is uncertain. We do not know for sure how many plays he wrote without collaborators.\n\nEven the cause of his death has a strange documentary history. Britannica records that the vicar of the local church wrote some fifty years later that Shakespeare, Michael Drayton and Ben Jonson had a merry meeting and that Shakespeare died of a fever caught there. The account cannot be verified, though it has led some to speculate about typhus. That is a neat emblem of Shakespeare studies: a vivid story, recorded long after the fact, with no independent proof. It makes sense to enjoy the plays and hold the biography lightly." },
        ],
        connections: ["Theatre: Shakespeare’s plays were written for a commercial acting company, not for solitary readers.", "History: the English history plays draw on older chronicles and on the politics of their own time.", "Language: his vocabulary and turns of phrase shaped centuries of English writing and speech.", "Literary criticism: the thinness of his biography raises questions about how much an author’s life can explain their work."],
        uncertainty: "Britannica and the Folger Shakespeare Library both treat Shakespeare as the author of the plays, and the main facts of his life are documented. His exact birthdate, the years 1585–1592, the cause of his death and the precise number of plays he wrote are uncertain.",
        career: "Actors, directors, teachers, editors, dramaturgs and translators work with Shakespeare’s plays every day. The practical skills are close reading, theatre history and an alertness to the difference between evidence and speculation.",
        sources: [
          { label: "Encyclopaedia Britannica, \"William Shakespeare\"", url: "https://www.britannica.com/biography/William-Shakespeare" },
          { label: "Folger Shakespeare Library, \"Shakespeare’s life\"", url: "https://www.folger.edu/explore/shakespeares-life/" },
          { label: "Royal Shakespeare Company: Shakespeare's life and times", url: "https://www.rsc.org.uk/shakespeares-life-and-times" },
          { label: "Encyclopaedia Britannica: Blank Verse", url: "https://www.britannica.com/art/blank-verse" },
        ] },
      ],
    },
  ],
};

LITERATURE_CURRICULUM.modules.push(LITERATURE_EXTRA);
LITERATURE_CURRICULUM.modules.push(LITERATURE_EPIC);
LITERATURE_CURRICULUM.modules.push(LITERATURE_ALLEGORY);
LITERATURE_CURRICULUM.modules.push(LITERATURE_MODERNISM);
