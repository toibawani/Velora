/**
 * Third content batch: one lesson per empty Atlas topic, in fields that had
 * more map than writing. Each module holds a single topic whose title matches
 * the Atlas exactly, because the resolver matches on the title.
 *
 * The topics were chosen for accuracy rather than for the seed list: Zeno and
 * the calculus fit the Atlas topic "Infinity", the double-slit experiment fits
 * "Superposition", and the rest fill genuinely empty cells in literature,
 * biology and political theory. Music, art and law have no Atlas topic to attach
 * to yet, so those seeds wait rather than being forced onto a wrong title.
 */

export const LITERATURE_EPIC = {
  id: 'extra-epic',
  title: 'The long poem',
  intro: 'How a story told aloud for centuries became a book.',
  topics: [
    {
      id: 'epic',
      title: 'Epic',
      kicker: 'A hero, a world, and a poem built to be remembered',
      minutes: 14,
      reviewed: false,
      story:
        'In 1853 a young Assyrian archaeologist named Hormuzd Rassam was digging at Nineveh, in what is now Iraq, when he found a room full of clay tablets. One of them, broken into pieces, carried a flood story with a man in a boat, a bird sent out to find land, and a mountain where the boat came to rest. The tablet was part of a much longer poem about a king of Uruk called Gilgamesh, written in cuneiform and buried for more than two thousand years. It is older than Homer by at least a millennium. It was not a book that someone sat down to write. It was a version of a story that had been told and copied and edited for centuries, and the copy in the library was one version among many. That is the ordinary condition of the epic, and it is why the form is a better record of how memory works than of how one author wrote.',
      sections: [
        {
          heading: 'The form before the book',
          body:
            'Before writing, a long story survived only if it could be remembered, and memory has rules. The Homeric poems are built from repeated phrases: "swift-footed Achilles", "rosy-fingered dawn", "the wine-dark sea". These are not decoration. They are slots that fit the metre, so a singer can hold the line while the next one is being assembled. Milman Parry and Albert Lord recorded living oral poets in Yugoslavia in the 1930s and found the same technique: the singer does not memorise a fixed text, but composes in performance from a stock of formulas and scenes. Lord called it [[oral-formulaic]] composition, and it changed how the Homeric poems are read. The repetitions are not laziness or a later editor\'s habit. They are the technology that made a poem of 15,000 lines possible without writing.',
        },
        {
          heading: 'The conventions, and what they are for',
          body:
            'The Greek epics are in [[dactylic hexameter]], a line of six metrical feet with a long-short-short rhythm that suits Greek and is hard to reproduce in English. They begin [[in medias res]], in the middle of things: the Iliad opens not with the start of the war but with a quarrel over a captive woman in its tenth year. The poet then fills in the earlier history through flashback, which is a way of starting where the tension is and explaining later. A long list, the catalogue, appears when an army is mustered, because a list is easy to remember and gives the audience a role: they can check that their own city is present. The catalogue also flatters every contingent that sent men, which is a political use of a memory aid. The [[epithet]], a fixed phrase attached to a person or thing, marks identity and fills the line. Virgil, writing the Aeneid in the first century BCE, took all of these conventions from Homer and used them deliberately, as a literary choice rather than a memory aid. That is the moment the epic becomes a written genre rather than a performance.',
        },
        {
          heading: 'What makes it an epic and not a long story',
          body:
            'Length alone is not the test. An epic has a public subject: the founding of a city, the survival of a people, a war that decides a world. It has a hero whose actions stand for more than his own life. It has a cosmic frame, in which gods or fate take an interest, and it has a scene in which the hero goes down to the dead or otherwise learns what the cost is. The Aeneid has all four, and so does Gilgamesh, and so does the Mahabharata, which is about seven times the length of the Iliad and the Odyssey combined and contains a philosophical dialogue, the Bhagavad Gita, in the middle of a battlefield. The form is not a Western one. It appears in Mesopotamia, Greece, India, Persia, West Africa and Iceland, which suggests that the conditions it answers, a society that needs a story about its own origins, are not unusual.',
        },
        {
          heading: 'Worked example: the first lines of the Iliad',
          body:
            'The poem begins with a command: sing, goddess, of the anger of Achilles. In the first seven lines the poet gives the subject (anger), the consequence (countless deaths), the divine plan (the will of Zeus), and the starting point (the quarrel with Agamemnon). Nothing is said about the beginning of the war, and no background is supplied before the action starts. The effect is a narrow beam: the audience hears a poem about a rage, not a history of a war. The epithet comes a few lines later, when Achilles is called swift-footed, and it will recur every time he is mentioned, like a musical phrase. A modern reader who finds the repetitions tedious is reading a script for a performance as if it were a novel. Read aloud, the formulas are a rhythm that lets the ear follow, and the poem is built to be heard over several evenings, not read in one sitting.',
        },
        {
          heading: 'The mistake: an epic is just a very long poem',
          body:
            'The first mistake is to think that length defines the form, which leads people to call any long novel an epic and to miss what the form does. The second is to think that oral poetry is primitive and written poetry is advanced. The oral poems are technically demanding, and the written ones borrow their techniques. The third is to read the repetitions as errors. An epithet that appears fifty times is not a sign that the poet ran out of words; it is a sign that the line is doing a job. The fourth, and the most common in classrooms, is to treat the epic as a container of messages about heroism. The poems are more interested in the cost of heroism than in its glory: the Iliad ends with a funeral and a father begging for his son\'s body, not with a victory. Reading for the message usually means reading past the ending.',
        },
        {
          heading: 'What is not settled',
          body:
            'Whether Homer existed as one person, and whether the Iliad and Odyssey were composed by one poet or assembled from several, is still argued. The oral-formulaic account makes a single author less necessary, but it does not rule one out. The date of the poems is uncertain within a few centuries, and the relationship between the Trojan War as archaeology shows it and the war as the poem tells it is a separate argument. The Gilgamesh tablets are fragmentary, and different versions disagree with each other, so the "standard" text is an editorial construction. Even the question of what counts as an epic is a matter of convention: the boundary between epic, saga, romance and chronicle is drawn differently in different traditions. None of this makes the poems less valuable. It makes them evidence of a process rather than of a single moment, and that is a more interesting thing to be.',
        },
      ],
      connections: [
        'The metaphor lesson explains why the epithet and the simile are not decoration.',
        'History uses the epic as a source, and this lesson explains why that use needs care.',
        'The study of memory is where oral-formulaic composition meets experimental psychology.',
      ],
      uncertainty:
        'The authorship, dating and textual unity of the Homeric poems are unresolved, as is the relation between the Trojan War of the poems and the archaeological site. The Gilgamesh text is reconstructed from fragments.',
      career:
        'Publishing, translation, classics, heritage and any job that has to explain why an old story still works all depend on this material.',
      sources: [
        {
          label: 'Wikipedia, Epic poetry (conventions and the oral tradition)',
          url: 'https://en.wikipedia.org/wiki/Epic_poetry',
        },
        {
          label: 'Wikipedia, Epic of Gilgamesh (the Nineveh tablets and the flood story)',
          url: 'https://en.wikipedia.org/wiki/Epic_of_Gilgamesh',
        },
        {
          label: 'Wikipedia, Oral-formulaic composition (Parry and Lord)',
          url: 'https://en.wikipedia.org/wiki/Oral-formulaic_composition',
        },
      ],
    },
  ],
};
