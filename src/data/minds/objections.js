/**
 * The strongest documented objection to each Mind's position, and the reply the
 * position can make.
 *
 * WHY THIS FILE IS SEPARATE FROM minds.js
 * ---------------------------------------
 * A position is what a figure argued. An objection is what someone else argued
 * back, and it carries its own author and its own source. Keeping them in one
 * object would invite the two to be written by the same hand in the same voice,
 * which is how a "debate" turns into a ventriloquist act. Here every entry names
 * a real critic or a real counter-result, gives a primary or scholarly source,
 * and then states the reply the position is entitled to.
 *
 * OBJECTIONS ARE NOT INVENTED
 * ---------------------------
 * An entry exists only where the objection is on the record and the source can
 * be opened. Where none is recorded, the screen says so in a sentence and the
 * test counts the gap rather than filling it. A plausible-sounding critic with a
 * citation-shaped string would be the worst thing this file could contain,
 * because it would read exactly like the entries that are real.
 *
 * `statement` is a reconstruction in plain prose, not a quotation. `reply` is
 * the strongest answer available to the position, so the reader gets an exchange
 * rather than a verdict.
 */

export const OBJECTIONS = {
  'time-is-relative': {
    by: 'Kurt Gödel',
    statement:
      'Gödel found an exact solution of Einstein’s equations — a rotating universe filled with dust — in which there are closed timelike curves, so a traveller can return to their own past. If the equations permit that, the ordering of events is not merely frame-dependent: in some solutions it is not an ordering at all, which is a stronger and stranger claim than “there is no universal now”.',
    source: {
      label:
        'K. Gödel, “An Example of a New Type of Cosmological Solutions of Einstein’s Field Equations of Gravitation”, Reviews of Modern Physics 21, 447 (1949)',
      url: 'https://doi.org/10.1103/RevModPhys.21.447',
    },
    reply:
      'The solution is a solution, and Einstein took it seriously enough to be troubled. But it requires matter rotating in a particular way, and no observation selects it. The position claims that simultaneity depends on the frame; a closed curve is a further possibility the theory allows, not a consequence of the claim.',
  },

  'quantum-incomplete': {
    by: 'Niels Bohr',
    statement:
      'Bohr answered in the same journal five months later. The EPR argument assumes that a measurement on one particle cannot affect the description of the other, and that assumption is what quantum mechanics denies. There is no element of physical reality that the theory leaves out; there is a demand for one that cannot be met, and the demand is the mistake.',
    source: {
      label:
        'N. Bohr, “Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?”, Physical Review 48, 696 (1935)',
      url: 'https://doi.org/10.1103/PhysRev.48.696',
    },
    reply:
      'Bohr’s reply is about what can be said, not about what exists, and it was read as evasive by Einstein and by most later commentators. The position stands or falls with a criterion of completeness that Bohr states but never derives, and a criterion asserted is not a criterion defended.',
  },

  'god-does-not-dice': {
    by: 'John Stewart Bell',
    statement:
      'Bell turned the objection into a theorem. Any theory that assigns definite values before measurement and keeps influences local must satisfy an inequality that quantum mechanics violates. If the experiments are right, no local deterministic completion of the kind Einstein wanted can reproduce the predictions, so the missing order cannot be hiding locally in the particles.',
    source: {
      label: 'J. S. Bell, “On the Einstein Podolsky Rosen paradox”, Physics 1, 195 (1964)',
      url: 'https://doi.org/10.1103/PhysicsPhysiqueFizika.1.195',
    },
    reply:
      'Bell rules out local hidden variables, not determinism. A deterministic theory that gives up locality — de Broglie–Bohm is the working example — reproduces every prediction of quantum mechanics. “The old one does not throw dice” survives, but only in a form Einstein would not have accepted, because the price is the locality he took for granted.',
  },

  'geometry-is-experimental': {
    by: 'Henri Poincaré',
    statement:
      'Poincaré argued that geometry is a convention. Any experiment can be described either as Euclidean geometry with a distorting physics or as non-Euclidean geometry with a simpler physics, so no measurement decides between them. The choice is made for convenience, and convenience is not a fact about space.',
    source: {
      label: 'H. Poincaré, Science and Hypothesis (1902; English translation 1905)',
      url: 'https://archive.org/details/scienceandhypoth00poinuoft',
    },
    reply:
      'Conventionalism treats geometry in isolation. Once geometry is coupled to the rest of physics — light rays, rods, clocks, the perihelion of Mercury — the freedom to redefine it stops being free, because every redefinition has to be paid for elsewhere. Which total system is simplest is an empirical question, and that is all the position needs.',
  },

  'science-and-mystery': {
    by: 'Bertrand Russell',
    statement:
      'Russell argued that mystical experience cannot yield knowledge. It produces conviction without a test, and where the reports of different traditions conflict there is no procedure for adjudicating between them. Wonder may be what starts an inquiry; it is not what finishes one, and it cannot be cited as though it were a result.',
    source: {
      label: 'B. Russell, “Mysticism and Logic”, in Mysticism and Logic and Other Essays (1917)',
      url: 'https://archive.org/details/mysticismlogicot0000russ',
    },
    reply:
      'The position does not claim that wonder is evidence. It claims that the feeling of the incomprehensible is the beginning of a question, and that the question is settled by measurement rather than by the feeling. Russell and Einstein agree about the method and disagree only about what the feeling is worth.',
  },

  complementarity: {
    by: 'David Bohm',
    statement:
      'Bohm produced a formulation with definite particle trajectories guided by a wave function, reproducing the predictions of quantum mechanics. If one description can be complete in the way Bohr said was impossible, then complementarity is a feature of the Copenhagen formulation rather than a constraint on what can be said about nature at all.',
    source: {
      label: 'D. Bohm, “A Suggested Interpretation of the Quantum Theory in Terms of ‘Hidden’ Variables. I”, Physical Review 85, 166 (1952)',
      url: 'https://doi.org/10.1103/PhysRev.85.166',
    },
    reply:
      'Bohm’s theory is explicitly nonlocal: the guidance of each particle depends on the configuration of the whole system at once. Bohr’s claim was about what can be described within a classical framework, and a theory that needs a preferred frame and instantaneous connections is less a counter-example than a different price for the same predictions.',
  },

  'classical-language': {
    by: 'John Stewart Bell',
    statement:
      'Bell attacked the practice of taking “measurement” as a primitive. The theory is written in terms of macroscopic apparatus and a split between quantum and classical that can be moved at will, and Bohr treated that boundary as a condition of description rather than as something the theory explains. A principle whose location is adjustable is not a principle.',
    source: {
      label: 'J. S. Bell, “Against ‘measurement’”, Physics World 3(8), 33 (1990)',
      url: 'https://doi.org/10.1088/2058-7058/3/8/26',
    },
    reply:
      'Bohr would answer that the split is fixed by the arrangement, and an arrangement is a physical fact rather than an arbitrary choice. Bell’s objection is strongest against the vague uses of “measurement” that followed Bohr and weakest against the claim that a description must include the apparatus that makes it possible.',
  },

  'epr-reply': {
    by: 'Alain Aspect, Philippe Grangier and Gérard Roger',
    statement:
      'The experiment measured the correlations that Bell’s inequality bounds and found them violated, with the result holding when the analyser settings were switched while the photons were in flight. Whatever EPR’s argument needed, it cannot have been locality together with values that exist before measurement.',
    source: {
      label:
        'A. Aspect, P. Grangier, G. Roger, “Experimental Realization of Einstein-Podolsky-Rosen-Bohm Gedankenexperiment: A New Violation of Bell’s Inequalities”, Physical Review Letters 49, 91 (1982)',
      url: 'https://doi.org/10.1103/PhysRevLett.49.91',
    },
    reply:
      'Nothing travels between the detectors, so the claim that there is no mechanical disturbance survives locally. What the experiment rules out is the combination of locality with definite pre-measurement values — which is what EPR required — rather than the assertion that no signal passes between the wings.',
  },

  'nobody-understands': {
    by: 'Hugh Everett III',
    statement:
      'Everett derived the theory without collapse: the wave function always obeys the Schrödinger equation, every outcome occurs in a branch, and the appearance of a single result is what a branch-relative observer sees. A formulation that supplies a complete picture and needs no special measurement postulate undercuts the claim that no picture is available.',
    source: {
      label:
        'H. Everett III, “‘Relative State’ Formulation of Quantum Mechanics”, Reviews of Modern Physics 29, 454 (1957)',
      url: 'https://doi.org/10.1103/RevModPhys.29.454',
    },
    reply:
      'Everett’s picture is available at the cost of an unobservable multiplicity of branches and a preferred-basis problem that the formalism does not solve. Feynman’s claim was about picturability in ordinary terms; a branching universe is not an ordinary picture but a formalism with an interpretation attached to it.',
  },

  'cargo-cult': {
    by: 'Paul Feyerabend',
    statement:
      'Feyerabend surveyed Galileo, the Copernican revolution and the development of quantum mechanics and concluded that there is no single method separating science from non-science. The rules Feynman states were broken in the episodes science counts as its successes, so “do not fool yourself” is a virtue that has to be cultivated rather than an algorithm that can be followed.',
    source: {
      label: 'P. Feyerabend, Against Method (1975)',
      url: 'https://archive.org/details/againstmethodout0000feye',
    },
    reply:
      'The position never claimed that a method guarantees honesty. It claims that the specific practice of trying to falsify your own result is what separates inquiry from advocacy, and Feyerabend’s cases show that rules get broken, not that self-criticism is dispensable.',
  },

  'self-overcoming': {
    by: 'Bertrand Russell',
    statement:
      'Russell argued that the will to power cannot be tested. Any behaviour can be read as an expression of it, the “strong” are identified after the fact by their success, and a principle that explains every outcome explains none. What remains is admiration for a temperament, not an account of human motivation.',
    source: {
      label: 'B. Russell, A History of Western Philosophy (1945), chapter on Nietzsche',
      url: 'https://archive.org/details/historyofwestern0000russ_w1y2',
    },
    reply:
      'The position is offered as a diagnosis of drives rather than as a predictive law, and it carries its own test: whether a valuation comes from abundance or from resentment, which is a claim about its origin. Russell’s demand that the principle be falsifiable is a demand the position explicitly refuses.',
  },

  'underground-freedom': {
    by: 'B. F. Skinner',
    statement:
      'Skinner argued that the sense of choosing against one’s own interest is itself a product of contingencies. The man who destroys himself to spite a plan is under aversive control, and the behaviour is fully explained without an uncaused will. Freedom of the kind Dostoevsky describes is the name we give to our ignorance of the causes.',
    source: {
      label: 'B. F. Skinner, Beyond Freedom and Dignity (1971)',
      url: 'https://archive.org/details/beyondfreedomdig00skin',
    },
    reply:
      'The reply is that Skinner’s account leaves no room for the difference between acting for a reason and being caused to act, and the Underground Man’s point is precisely about reasons: he can give one for refusing the good, and giving it is what makes him a person rather than a system with an output.',
  },

  'problem-of-evil': {
    by: 'Alvin Plantinga',
    statement:
      'Plantinga’s free-will defence holds that a world containing significantly free creatures is more valuable than one without them, and that such creatures must be able to choose evil. God cannot actualise a world in which they always choose well without removing the freedom that makes the world good in the first place.',
    source: {
      label: 'A. Plantinga, God, Freedom, and Evil (1974)',
      url: 'https://archive.org/details/godfreedomevil0000plan',
    },
    reply:
      'The defence answers the logical problem, for a god who could not have done better. Ivan’s argument is not that evil is logically incompatible with God; it is that the price is not worth paying. That is a claim about value rather than possibility, and the free-will defence is silent about it.',
  },

  'love-the-person': {
    by: 'Paul Slovic',
    statement:
      'Slovic’s studies of “compassion collapse” found that donations fall as the number of identified victims rises: one named child elicits more than eight, and statistical lives elicit least of all. The preference for the person in front of you is not a moral achievement but a bias in attention that scales badly.',
    source: {
      label:
        'P. Slovic, “‘If I look at the mass I will never act’: Psychic numbing and genocide”, Judgment and Decision Making 2(2), 79–95 (2007)',
      url: 'https://journal.sjdm.org/jdm7303a.pdf',
    },
    reply:
      'The finding is about attention and affect, not about what is right. Dostoevsky’s claim is that abstract love is cheap and the concrete person is hard, which is consistent with people giving more to one child: the difficulty is exactly what the bias avoids, and avoiding it is not answering it.',
  },

  'history-as-science': {
    by: 'R. G. Collingwood',
    statement:
      'Collingwood argued that the historian does not explain by general causes but by re-enacting the thought behind an action. The object of history is the inside of an event, and no law of social causation captures it. A science of causes would be a different discipline, not a better history.',
    source: {
      label: 'R. G. Collingwood, The Idea of History (1946)',
      url: 'https://archive.org/details/ideaofhistory0000coll',
    },
    reply:
      'Re-enacting a thought does not explain why the same solidarity builds a dynasty in one century and a ruin in the next. Causes and reasons are not rivals: the position asks for the social conditions under which a reason becomes effective, and those conditions are what a history of causes supplies.',
  },

  'no-facts-only-interpretations': {
    by: 'Donald Davidson',
    statement:
      'Davidson argued that the idea of a radically different conceptual scheme is incoherent. To recognise something as a scheme we must translate it, and successful translation shows that it shares our standards of truth and falsity. “Only interpretations” needs a contrast with uninterpreted facts that cannot be stated without reinstating them.',
    source: {
      label:
        'D. Davidson, “On the Very Idea of a Conceptual Scheme”, Proceedings and Addresses of the American Philosophical Association 47, 5–20 (1974)',
      url: 'https://www.jstor.org/stable/3129898',
    },
    reply:
      'The position never claims that a view from nowhere is available to someone else; it claims that the pretence of one hides the perspective that produced it. Davidson shows that total incommensurability cannot be described, which is compatible with every description being partial, situated and interested.',
  },

  'name-versus-know': {
    by: 'Thomas Kuhn',
    statement:
      'Kuhn argued that a paradigm is carried by its vocabulary. Learning what “mass” or “element” means is learning a practice — what counts as an answer, which instrument settles it, what would be an anomaly — so naming is not the opposite of knowing but one of its instruments.',
    source: {
      label: 'T. S. Kuhn, The Structure of Scientific Revolutions (1962)',
      url: 'https://archive.org/details/structureofscie00kuhn',
    },
    reply:
      'Kuhn’s point is about technical terms inside a discipline that has trained its users. Feynman’s target is the student who can say “energy” and predict nothing. A name that carries no practice is exactly what he describes, and Kuhn’s account of training is a description of how a name stops being merely a name.',
  },

  'imitation-game': {
    by: 'John Searle',
    statement:
      'The Chinese Room: a person who follows rules for manipulating Chinese symbols produces correct answers without understanding a word of Chinese. If a machine does the same, passing the game shows symbol manipulation rather than thought, because the same procedure can run with no understanding anywhere inside it.',
    source: {
      label:
        'J. R. Searle, “Minds, Brains, and Programs”, Behavioral and Brain Sciences 3(3), 417–457 (1980)',
      url: 'https://doi.org/10.1017/S0140525X00005756',
    },
    reply:
      'The systems reply holds that the room as a whole understands even though the person inside does not, just as a brain understands though no single neuron does. Searle’s answer is that the person could memorise the rules and the system would then be inside one head with still no understanding — the step of the debate that has never been settled.',
  },

  'computable-numbers': {
    by: 'David Deutsch',
    statement:
      'Deutsch argued that the Church–Turing thesis is a physical hypothesis rather than a mathematical theorem, and described a universal quantum computer whose behaviour cannot be efficiently simulated by any Turing machine. If the thesis is about what physics can compute, then its truth is settled by experiment rather than by a definition.',
    source: {
      label:
        'D. Deutsch, “Quantum theory, the Church–Turing principle and the universal quantum computer”, Proceedings of the Royal Society A 400, 97 (1985)',
      url: 'https://doi.org/10.1098/rspa.1985.0070',
    },
    reply:
      'A quantum computer still computes a Turing-computable function; what changes is the resources required, not the class of functions. Turing’s claim was about what a finite procedure can compute in principle, and no experiment has produced a function outside that class — only one that is cheaper to reach.',
  },
  'no-ordinary-reality': {
    by: 'N. David Mermin',
    statement:
      'Mermin’s device makes the point physically: any assignment of pre-existing values to the three measurement directions has to contradict what is observed, no matter how the values are chosen. If no such assignment exists, then a property that is there whether or not anyone looks is not something the theory can be read as describing.',
    source: {
      label: 'N. D. Mermin, “Is the moon there when nobody looks? Reality and the quantum theory”, Physics Today 38(4), 38 (1985)',
      url: 'https://doi.org/10.1063/1.880968',
    },
    reply:
      'That is the position restated in a physical register rather than an objection to it. Mermin shows which assignments fail; he does not say what the correlations are correlations of, and the position’s claim is about the grammar of “reality in itself” rather than about the furniture of the world.',
  },

  'science-cannot-settle-values': {
    by: 'Hilary Putnam',
    statement:
      'Putnam argued that the fact/value dichotomy collapses. Descriptions already carry evaluation — calling an act cruel is not a neutral report — and values can be objective without being measurable. If that is right, the line “science tells you consequences, not what is right” draws a border that does not exist.',
    source: {
      label: 'H. Putnam, The Collapse of the Fact/Value Dichotomy and Other Essays (2002)',
      url: 'https://archive.org/details/collapseoffactva0000putn',
    },
    reply:
      'The claim is narrower than Putnam attacks. It says that no imperative follows from a measured description alone, which is compatible with descriptions being value-laden. Putnam shows that the border is entangled; he does not show that an ought can be deduced from a measurement.',
  },

  'genealogy-of-morals': {
    by: 'Max Scheler',
    statement:
      'Scheler accepted the psychology and reversed the verdict: ressentiment explains some moralities, but the Christian ethic of love is not a slave revolt. It arose, he argued, from strength and abundance, and Nietzsche mistook one origin for the origin of morality as such.',
    source: {
      label: 'M. Scheler, “Über Ressentiment und moralisches Werturteil” (1912; translated as Ressentiment)',
      url: 'https://archive.org/details/SchelerRessentimentWerturteil',
    },
    reply:
      'The counter-example narrows the scope of the diagnosis rather than refuting it, and it uses the position’s own test: whether a valuation comes from abundance or from resentment. Scheler and Nietzsche disagree about which one the Christian ethic is, which is a disagreement inside the method.',
  },

  'against-interpretation': {
    by: 'Fredric Jameson',
    statement:
      'Jameson argued that interpretation is not optional. Every text is already a social symptom, and refusing to interpret does not escape ideology — it leaves the ideology unexamined. “Against interpretation” is itself an interpretation, and one with political consequences.',
    source: {
      label: 'F. Jameson, The Political Unconscious: Narrative as a Socially Symbolic Act (1981)',
      url: 'https://archive.org/details/politicalunconsc0000jame',
    },
    reply:
      'Sontag’s target is a specific practice: the hunt for a hidden content that replaces the encounter with the work. Jameson offers a different interpretation, not an argument that the encounter is dispensable. The disagreement is about which interpretation earns its keep, not about whether to look.',
  },

  'photography-as-acquisition': {
    by: 'Roland Barthes',
    statement:
      'Barthes located what is distinctive about a photograph in the fact that the thing was there: the referent adheres to the image. That is the opposite of appropriation — the photograph certifies a presence, and it is the viewer who is held by it rather than the world that is taken.',
    source: {
      label: 'R. Barthes, Camera Lucida: Reflections on Photography (1980)',
      url: 'https://archive.org/details/cameralucidarefl0000bart',
    },
    reply:
      'The presence certified is a presence someone chose to frame, at a moment someone chose to keep. Barthes’s own punctum is a wound delivered by that choice, so indexicality does not remove the act of taking; it makes the taking harder to see.',
  },

  asabiyya: {
    by: 'Ernest Gellner',
    statement:
      'Gellner argued that asabiyya names the thing it is meant to explain. Solidarity is inferred from the outcome — a group acting together — and then used to account for that outcome, so the model is circular unless solidarity is measured independently. It fits the Maghreb Ibn Khaldun observed better than states in general.',
    source: {
      label: 'E. Gellner, Muslim Society (1981)',
      url: 'https://archive.org/details/muslimsociety0000gell',
    },
    reply:
      'The term is given observable conditions — kinship, shared hardship, a common history — and it yields a prediction: a dynasty that stops sharing hardship loses the willingness to act together. Gellner’s objection is about scope, and Ibn Khaldun limited the model to the societies he studied.',
  },

  'being-ignored': {
    by: 'Nathaniel Comfort',
    statement:
      'Comfort’s biography argues that the popular story is wrong in both directions: McClintock was funded, cited and honoured, not dismissed. What she did not get was acceptance of transposition as a general mechanism, and her later isolation owed something to her own withdrawal from the field after the 1950s.',
    source: {
      label: 'N. C. Comfort, The Tangled Field: Barbara McClintock’s Search for the Patterns of Genetic Control (2001)',
      url: 'https://archive.org/details/tangledfieldbarb00comf_0',
    },
    reply:
      'That is the position stated more precisely: the claim is that the work was not generalised, not that she was unknown. Comfort’s research strengthens it by removing the myth around it, and the distinction between being read and being believed is the point.',
  },
};

/** The objection recorded for a position, or null when none is. */
export const objectionFor = (positionId) => OBJECTIONS[positionId] || null;

/**
 * What the interface says when no objection is recorded.
 *
 * A sentence, not an empty card and not a prompt to imagine one: the absence is
 * a fact about the library's coverage, and saying it is how the coverage stays
 * visible instead of being rounded up.
 */
export const NO_OBJECTION_LINE =
  'No objection is recorded for this position yet. It is listed here as a gap rather than filled with a plausible critic.';

export default OBJECTIONS;
