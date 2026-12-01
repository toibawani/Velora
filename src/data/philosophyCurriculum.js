// Human-written philosophy curriculum for VELORA.
/**
 * Philosophy curriculum for VELORA.
 */
export const PHILOSOPHY_CURRICULUM = {
  name: 'Philosophy',
  description: 'Careful questions about what we know, what we should do, and what it means to be free.',
  modules: [
    { id: 'knowing', title: 'How do we know?', intro: 'Some questions have no final answer, but asking them badly still costs you something.', topics: [
      { id: 'stoicism', title: 'Stoicism', kicker: 'A practical philosophy for a noisy mind', minutes: 13,
        story: 'A philosopher, a doctor, and a ship captain worry about things they cannot control. Stoicism does not tell them to pretend nothing matters. It asks them to spend effort where action is still possible.',
        sections: [
          { heading: 'Control and action', body: 'Stoics separate what depends on us from what does not. Judgement, choices, and effort are closer to our control. Reputation, weather, other people, and the past are not. This is not a promise of good outcomes; it is a way to stop wasting energy on a steering wheel you do not have.' },
          { heading: 'The three figures', body: 'Epictetus taught that freedom begins with noticing what is in our power. Marcus Aurelius wrote Meditations while governing an empire. Seneca wrote about time, anger, and friendship. They were thinkers in a Greek and Roman world, not life coaches in a self-help studio.' },
          { heading: 'Not “don’t care”', body: '“Whatever happens, happens” can sound like giving up. Stoicism is more demanding: accept the facts before deciding what a good response looks like. You can care deeply about an exam or a diagnosis without confusing caring with controlling.' },
          { heading: 'A modern use', body: 'When anxiety tells you to rehearse every disaster, write three columns: facts, influence, next action. It is a pause that makes a worry different from a decision.' },
          { heading: 'The one idea', body: 'Stoicism is not indifference; it is spending effort only where action is still possible.' },
          { heading: 'Worked example', body: 'A job interview goes badly. You cannot control the interviewer\'s mood, the other candidates, or the company\'s budget. You can control whether you prepare, how you answer, and whether you ask for feedback. The Stoic move is to do the second list fully and stop rehearsing the first.' },
          { heading: 'Common mistake', body: 'People think Stoicism means feeling nothing. It does not. It means not adding a second layer of suffering by arguing with facts you cannot change.' },
          { heading: 'Remember it', body: 'Control has two columns. Fill the action column and drop the rest. Three checks: (1) What is actually in your power in this situation? (2) Where did Epictetus, Marcus Aurelius and Seneca each write from? (3) Explain to a friend why Stoicism is not the same as not caring.' }
        ], connections: ['Control resembles action versus reaction.', 'It connects to ethics because character shapes action.', 'It overlaps with Buddhism on attention, though the traditions differ.'], uncertainty: 'Stoicism can be misused to excuse unfairness: a manager who calls layoffs \'outside my control\' has stopped thinking. Read it skeptically.', career: 'Stoic ideas show up in cognitive behavioural therapy, leadership coaching, resilience training, and ethical decisions.',
        sources: [
          { label: 'Stanford Encyclopedia of Philosophy, "Stoicism"', url: 'https://plato.stanford.edu/entries/stoicism/' },
          { label: 'Epictetus, Enchiridion, translated by Elizabeth Carter (Internet Classics Archive)', url: 'https://classics.mit.edu/Epictetus/epicench.html' }
        ]
      },
      { id: 'epistemology', title: 'Epistemology', kicker: 'What would count as knowing?', minutes: 14,
        story: 'You look up from this page because the floor is holding you up. Epistemology asks what makes confidence reasonable rather than merely lucky.',
        sections: [
          { heading: 'Empirical and rational', body: 'Empiricism leans on observation. Rationalism leans on reason and concepts. We observe patterns and need concepts such as cause and number before observation becomes an explanation.' },
          { heading: 'A priori and a posteriori', body: 'A priori knowledge is meant to be knowable without experience; a posteriori knowledge depends on it. Mathematics is often used as an a priori example, though even arithmetic is taught by experience. “Water boils at 100°C at sea level” is empirical, but it depends on concepts and instruments too.' },
          { heading: 'Skepticism', body: 'How do we know we are not dreaming right now, or running inside a simulation? The question is not whether we can answer it; it is what an answer would have to look like. Skepticism asks us to notice that evidence can mislead. Say which claims are supported, which are assumptions, and what would change your mind.' },
          { heading: 'Why it matters', body: 'Learning without checking evidence is confident storage: you remember a lot and cannot tell which parts are true. Epistemology gives vocabulary for uncertainty, explanation, and revision. It is underneath good science and honest disagreement.' },
          { heading: 'The one idea', body: 'Knowledge is not just true belief; it is belief you can defend, and the defence has to survive the question "how do you know?"' },
          { heading: 'Worked example', body: 'You believe the floor will hold you because it held you yesterday and the day before. That is induction, and it is not proof: a floor that held you a thousand times can still give way once. The honest version of the belief is "I have strong reason, not certainty."' },
          { heading: 'Common mistake', body: 'People confuse being sure with being right. You can be completely certain and completely wrong, and the difference between the two is the whole subject.' },
          { heading: 'Remember it', body: 'Knowledge needs a defence, not just confidence. Three checks: (1) What is the difference between a priori and a posteriori knowledge, with one example each? (2) Why is the dream argument hard to answer? (3) Explain to a friend why "I saw it" is not always enough.' }
        ], connections: ['Epistemology asks about knowledge.', 'Ontology asks what exists.', 'Metaphysics examines the structure of reality.', 'Logic studies what follows from reasons.'], uncertainty: 'Many problems stay unresolved because the two sides are answering different questions and calling them the same thing.', career: 'Research, medicine, law, data science, and journalism require separating evidence from confidence.',
        sources: [
          { label: 'Stanford Encyclopedia of Philosophy, "Epistemology"', url: 'https://plato.stanford.edu/entries/epistemology/' },
          { label: 'Stanford Encyclopedia of Philosophy, "Rationalism vs. Empiricism"', url: 'https://plato.stanford.edu/entries/rationalism-empiricism/' }
        ]
      },
      { id: 'ethics', title: 'Ethics', kicker: 'Three ways to ask what is right', minutes: 13,
        story: 'A friend asks you to cover for a small lie. A rule says one thing, consequences say another, and your sense of character asks a third question.',
        sections: [
          { heading: 'Deontology: rules', body: 'This view asks whether an action respects a duty, right, or rule. A promise matters even when breaking it is convenient, because the rule is about what you can universalise, not about what pays. It is strong when consequences are uncertain, though duties can conflict.' },
          { heading: 'Consequentialism: outcomes', body: 'This view judges an action by its results. Whose results count? How far into the future do we look? Helping many people can still be unfair to one person, which is why consequentialism has to answer whose results count and how far into the future we look.' },
          { heading: 'Virtue ethics: character', body: 'This view asks what a good person would do. Kindness, courage, honesty, and practical wisdom are habits built through practice.' },
          { heading: 'Use them as lenses', body: 'These frameworks are not a vote where one wins forever; they are lenses, and a real decision usually needs more than one. Ask who bears the cost, who has a voice, and whether you would accept the result if it happened to you.' },
          { heading: 'The one idea', body: 'Ethics asks what is right, and three lenses - rules, outcomes, character - each catch something the others miss.' },
          { heading: 'Worked example', body: 'A friend asks you to lie to cover a small mistake. Deontology says the lie breaks a rule about honesty. Consequentialism weighs the harm of the lie against the harm of the truth. Virtue ethics asks what an honest person would do. All three matter, and none of them alone settles it.' },
          { heading: 'Common mistake', body: 'People treat ethics as a search for the one right answer. Most real decisions involve competing duties, uncertain outcomes and imperfect character, and the work is in holding all three at once.' },
          { heading: 'Remember it', body: 'Rules, outcomes, character. Three checks: (1) What is deontology, and when is it strongest? (2) Why can helping many still be unfair to one? (3) Explain to a friend why ethics is not just a rule.' }
        ], connections: ['Ethics needs evidence about consequences.', 'Character connects to Stoic practice.', 'Reasoning belongs to logic and epistemology.'], uncertainty: 'Ethics is not only a rule. It also involves judgment, relationships, and consequences that cannot be calculated cleanly.', career: 'Medicine, design, engineering, public policy, and product teams use more than one framework.',
        sources: [
          { label: 'Stanford Encyclopedia of Philosophy, "Consequentialism"', url: 'https://plato.stanford.edu/entries/consequentialism/' },
          { label: 'Stanford Encyclopedia of Philosophy, "Deontological Ethics"', url: 'https://plato.stanford.edu/entries/ethics-deontological/' },
          { label: 'Stanford Encyclopedia of Philosophy, "Virtue Ethics"', url: 'https://plato.stanford.edu/entries/ethics-virtue/' }
        ]
      },
      { id: 'existentialism', title: 'Existentialism', kicker: 'Freedom has a shadow', minutes: 14,
        story: 'You can inherit a language, family, and options without inheriting the whole answer to what to do with them. Existentialism begins in that gap between what you were given and what you choose.',
        sections: [
          { heading: 'Freedom and responsibility', body: 'Sartre argued that we are condemned to be free: no hidden essence tells us what we must become. That can sound lonely. It also means choices are not secretly written by someone else.' },
          { heading: 'Authenticity', body: 'Authenticity is not being a rebel for a costume. It is owning the fact that a decision is yours, including its values, which is harder than it sounds because most of our values arrive already chosen by someone else.' },
          { heading: 'The absurd', body: 'Camus compared a person searching for meaning with a universe that offers no guaranteed answer. He did not say nothing can matter. He said a search should not be dismissed just because it has no promise attached, which is a different claim and a more hopeful one.' },
          { heading: 'The weight of choice', body: 'Kierkegaard, Sartre, and Camus write differently, but they return to the fact that a decision changes a life. A meaningful life is not one that never hesitates; it is one where you notice what you choose and why.' },
          { heading: 'The one idea', body: 'You are free, and that freedom is a burden as well as a gift: no hidden essence tells you what you must become.' },
          { heading: 'Worked example', body: 'You inherit a language, a family and a set of options, but not the answer to what to do with them. Two people with the same inheritance can choose differently, and neither choice was secretly written by someone else. That gap is where responsibility lives.' },
          { heading: 'Common mistake', body: 'People think existentialism is pessimism. It is not: it says the absence of a guaranteed meaning is what makes your choices yours, which is a heavier responsibility, not a lighter one.' },
          { heading: 'Remember it', body: 'Freedom, responsibility, authenticity. Three checks: (1) What did Sartre mean by "condemned to be free"? (2) Why is authenticity not the same as rebellion? (3) Explain to a friend why Camus did not say nothing matters.' }
        ], connections: ['Authenticity connects to ethics.', 'Freedom changes responsibility.', 'Absurdism questions guaranteed meaning.'], uncertainty: 'Existentialism is a family of positions, not a single creed, and the members disagree about almost everything except the starting point: that you are free and that it matters.',career: 'Literature, psychology, design, activism, and ethics examine the life behind a decision.',
        sources: [
          { label: 'Stanford Encyclopedia of Philosophy, "Existentialism"', url: 'https://plato.stanford.edu/entries/existentialism/' }
        ]
    }
    ] }
  ]
};
