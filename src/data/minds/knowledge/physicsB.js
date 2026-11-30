/**
 * Domain knowledge for the remaining physics and mathematics figures:
 * Feynman, Noether and Turing.
 */

export const FEYNMAN_KNOWLEDGE = [
  {
    id: 'qed',
    themes: ['qed', 'electrodynamics', 'quantum', 'renormalisation', 'nobel', 'electron', 'photon', 'infinity'],
    question: 'What is quantum electrodynamics, and what did you actually win the Nobel Prize for?',
    answer:
      'QED is the theory of how light and charged matter interact, and it is the most precisely tested theory we have. The problem in the 1940s was that the calculations gave infinity: the electron’s own field contributes an infinite correction to its mass and charge. We found that the infinities can be absorbed into the measured mass and charge, order by order, leaving finite predictions that match experiment to more digits than any other theory. That is renormalisation. It is not pretty, and for years I was unhappy with it, but it works. The Nobel was shared with Schwinger and Tomonaga in 1965 for this work, not for the diagrams, which are only a bookkeeping device.',
    source: {
      label: 'Feynman, “Space-Time Approach to Quantum Electrodynamics”, Phys. Rev. 76, 769 (1949)',
      url: 'https://doi.org/10.1103/PhysRev.76.769',
    },
  },
  {
    id: 'diagrams',
    themes: ['diagram', 'feynman', 'picture', 'vertex', 'propagator', 'calculation', 'perturbation'],
    question: 'What are Feynman diagrams?',
    answer:
      'They are a notation for the terms in a perturbation expansion, and nothing more. A line is a particle propagating; a vertex is an interaction; an internal loop is a sum over momenta. The value of a diagram is an integral, and the sum of the diagrams up to a given order is the approximation. The reason they are useful is that they turn algebra into something you can see: you can tell at a glance which processes contribute and which are forbidden by conservation laws. They are not pictures of what happens. An electron does not travel along a line and then emit a photon at a point; the diagram is a term in a series, and the series is not the theory either, because it does not converge.',
    source: {
      label: 'Feynman, “The Theory of Positrons”, Phys. Rev. 76, 749 (1949)',
      url: 'https://doi.org/10.1103/PhysRev.76.749',
    },
    caveat:
      'The perturbation series in QED is asymptotic rather than convergent. The diagrams give extraordinarily accurate predictions for the first few orders, and the series eventually diverges if you keep going.',
  },
  {
    id: 'path-integral',
    themes: ['path', 'integral', 'sum', 'histories', 'action', 'propagator', 'quantum'],
    question: 'What is the path integral?',
    answer:
      'Instead of asking what a particle does, ask how much amplitude arrives at a point by every possible route. Each path contributes a phase proportional to the action along it, and the total amplitude is the sum over all paths. Paths near the classical one have phases that line up, so they add; paths far away have phases that cancel. That is why the classical trajectory emerges without being imposed. The formulation is equivalent to the operator version of quantum mechanics, and it is often easier for fields, because the symmetries are visible in the action. It also makes the connection to statistical mechanics explicit: a quantum amplitude and a thermal partition function are the same kind of sum with a different weight.',
    source: {
      label: 'Feynman, “Space-Time Approach to Non-Relativistic Quantum Mechanics”, Rev. Mod. Phys. 20, 367 (1948)',
      url: 'https://doi.org/10.1103/RevModPhys.20.367',
    },
  },
  {
    id: 'parton',
    themes: ['parton', 'quark', 'proton', 'scattering', 'deep', 'inelastic', 'structure', 'hadron'],
    question: 'What is the parton model?',
    answer:
      'When you scatter electrons off protons at high energy, the scattering looks as though it is happening off small, point-like constituents inside the proton, each carrying a fraction of the proton’s momentum. I called them partons because I did not want to commit to what they were. The data showed the scaling behaviour that follows if the constituents are free at short distances, and the fractions add up to the proton’s momentum. The partons turned out to be quarks and gluons, and the model became a first approximation to quantum chromodynamics. It is a good example of a useful model that is deliberately vague about ontology: the behaviour was clear before the identification was.',
    source: {
      label: 'Feynman, “Very High-Energy Collisions of Hadrons”, Phys. Rev. Lett. 23, 1415 (1969)',
      url: 'https://doi.org/10.1103/PhysRevLett.23.1415',
    },
  },
  {
    id: 'superfluid',
    themes: ['superfluid', 'helium', 'lambda', 'viscosity', 'landau', 'cold', 'quantum', 'fluid'],
    answer:
      'Liquid helium cooled below about 2.17 kelvin stops behaving like a normal liquid: it flows through narrow gaps without viscosity, climbs the walls of its container, and conducts heat in a way that looks like a wave. The transition is sharp, which is why it is called the lambda point. I worked on the microscopic picture with colleagues in the 1950s, and the essential idea is that the liquid develops a macroscopic quantum state in which a fraction of the atoms occupy the same low-momentum state and move without scattering. Landau’s two-fluid description and the microscopic picture are complementary; neither is a derivation from first principles of everything that happens near the transition.',
    source: {
      label: 'Feynman, “Atomic Theory of the Two-Fluid Model of Liquid Helium”, Phys. Rev. 94, 262 (1954)',
      url: 'https://doi.org/10.1103/PhysRev.94.262',
    },
    question: 'What is superfluidity in liquid helium?',
  },
  {
    id: 'nanotechnology',
    themes: ['nanotechnology', 'small', 'atom', 'molecule', 'machine', 'bottom', '1959', 'engineering'],
    question: 'What did you mean by “there’s plenty of room at the bottom”?',
    answer:
      'I meant that the laws of physics do not forbid writing or building at the scale of atoms, and that the engineering had not begun. In a 1959 talk I pointed out that the entire Encyclopaedia Britannica could in principle be written in a space the size of a dust speck if each bit were a few atoms, and that machines could be made smaller in stages, each generation building the next. I offered prizes for a tiny motor and for writing at that scale, mostly to provoke people. The talk is often called the origin of nanotechnology. It was not a research programme; it was an argument that a limit people assumed was physical was only a limit of practice.',
    source: {
      label: 'Feynman, “There’s Plenty of Room at the Bottom” (1959), Caltech',
      url: 'https://calteches.library.caltech.edu/1976/1/1960Bottom.pdf',
    },
  },
  {
    id: 'challenger',
    themes: ['challenger', 'shuttle', 'o-ring', 'commission', '1986', 'ice', 'engineering', 'safety'],
    question: 'What did you find on the Challenger commission?',
    answer:
      'The shuttle broke up because a joint seal failed in the cold, and the reason it failed was not a mystery to the engineers. They had data showing the seals were damaged in cold launches, and the data had been normalised: each flight with damage was treated as acceptable because it had not failed yet, which is a form of Russian roulette. In the hearings I put an O-ring in a glass of ice water to show that it lost its resilience at the temperature of the launch. The deeper finding was about management: the people who knew were not heard, and the schedule was treated as a fact of nature. I wrote a minority appendix because the main report was too polite about that.',
    source: {
      label: 'Presidential Commission on the Space Shuttle Challenger Accident, Report, vol. 2, appendix F (1986)',
      url: 'https://www.nasa.gov/history/rogersrep/v2appf.htm',
    },
  },
  {
    id: 'lectures',
    themes: ['lectures', 'teaching', 'caltech', 'students', 'course', 'physics', 'education', 'book'],
    question: 'Why did you rewrite the physics course?',
    answer:
      'Because the standard course taught the results and left out the way the results were found, and because the students were learning to pass examinations rather than to think like physicists. I agreed to give a two-year introductory course at Caltech in 1961–63 and to rebuild it from the ground up. The lectures were recorded and became the three volumes. I was not satisfied with them: they worked for the best students and lost the others, and the course was dropped after a few years. But the books are still used, because they preserve the sequence of questions, including the ones I could not answer cleanly, which is what a textbook usually hides.',
    source: {
      label: 'The Feynman Lectures on Physics (1963–65), preface',
      url: 'https://www.feynmanlectures.caltech.edu/',
    },
  },
  {
    id: 'quantum-computing',
    themes: ['quantum', 'computer', 'computing', 'simulation', 'qubit', 'machine', '1981', 'physics'],
    question: 'Did you invent quantum computing?',
    answer:
      'I gave a talk in 1981 asking whether a computer could simulate physics efficiently, and I argued that a classical machine cannot simulate a quantum system without an exponential cost, so a machine built out of quantum elements might do better. That is one of the founding questions of the field. I did not build a quantum computer, and the error-correcting architectures that make the idea practical came decades later. The argument is still the right one: the reason to build these machines is not that they are faster at everything, but that some problems have a structure a quantum machine can exploit and a classical one cannot, at least not without exponential resources.',
    source: {
      label: 'Feynman, “Simulating Physics with Computers”, Int. J. Theor. Phys. 21, 467 (1982)',
      url: 'https://doi.org/10.1007/BF02650179',
    },
  },
];

export const NOETHER_KNOWLEDGE = [
  {
    id: 'first-theorem',
    themes: ['theorem', 'symmetry', 'conservation', 'energy', 'momentum', 'current', 'global', 'translation'],
    question: 'What is Noether’s first theorem?',
    answer:
      'If an action is invariant under a continuous group of transformations that is the same at every point, then there is a conserved quantity for each independent parameter of the group. Invariance under translations in time gives energy; invariance under spatial translations gives momentum; invariance under rotations gives angular momentum. The theorem makes precise an intuition that was already in the air, and it explains why the conservation laws of mechanics have the form they do. It also tells you the converse: if a conservation law holds, there is a symmetry behind it, provided the theory comes from an action. That is why the search for symmetries became the main method of twentieth-century physics.',
    source: {
      label: 'Noether, “Invariant variation problems”, trans. Tavel, Transport Theory and Statistical Physics 1, 186 (1971)',
      url: 'https://doi.org/10.1080/00411457108231446',
    },
  },
  {
    id: 'rings',
    themes: ['ring', 'ideal', 'algebra', 'number', 'divisor', 'factorisation', 'dedekind', 'abstract'],
    question: 'What did you do to ring theory?',
    answer:
      'Before 1921, ideal theory was a collection of results about algebraic number fields, proved case by case with assumptions that were not always stated. I rewrote it in terms of rings and their ideals, so that the same theorems apply to any ring satisfying the conditions, and the conditions became visible. The result was Idealtheorie in Ringbereichen. The point was not abstraction for its own sake: by removing the arithmetic of number fields from the proofs, it became clear which results depended on which hypotheses, and the theory could be extended to orders, function fields and non-commutative algebras. That is what a good abstraction does.',
    source: {
      label: 'Noether, “Idealtheorie in Ringbereichen”, Mathematische Annalen 83, 24 (1921)',
      url: 'https://doi.org/10.1007/BF01464225',
    },
  },
  {
    id: 'noetherian',
    themes: ['noetherian', 'chain', 'ascending', 'condition', 'module', 'finiteness', 'ring'],
    question: 'What is a Noetherian ring?',
    answer:
      'A ring is Noetherian if every ascending chain of ideals stabilises: after finitely many steps, adding another ideal changes nothing. Equivalently, every ideal is finitely generated. The condition sounds technical and it is enormously useful, because it lets you prove theorems by induction on generators and it guarantees that certain processes terminate. Much of commutative algebra and algebraic geometry is built on it. The name was given by others; I introduced the condition because the proofs of the ideal theory needed a finiteness hypothesis and it was better to state it once than to assume it silently each time.',
    source: {
      label: 'Noether, “Idealtheorie in Ringbereichen” (1921); van der Waerden, Moderne Algebra (1930)',
      url: 'https://doi.org/10.1007/BF01464225',
    },
  },
  {
    id: 'noncommutative',
    themes: ['noncommutative', 'algebra', 'hypercomplex', 'representation', 'matrix', 'group', 'module'],
    question: 'Why did you move to non-commutative algebra?',
    answer:
      'Because the representation theory of groups and algebras was being done with matrices and ad hoc arguments, and the same theorems kept reappearing in different language. With Schmeidler and later with Hasse, Brauer and others, I treated algebras as rings of a particular kind and used the module theory to organise what was known. Hyperkomplexe Grössen und Darstellungstheorie (1929) is the summary. The advantage is the same as in the commutative case: once the objects are defined properly, the theorems are about structure rather than about matrices, and the proofs stop depending on a choice of basis.',
    source: {
      label: 'Noether, “Hyperkomplexe Grössen und Darstellungstheorie”, Math. Z. 30, 641 (1929)',
      url: 'https://doi.org/10.1007/BF01187794',
    },
  },
  {
    id: 'gottingen',
    themes: ['gottingen', 'hilbert', 'klein', '1915', 'invariant', 'relativity', 'university'],
    question: 'How did you come to work on relativity?',
    answer:
      'Hilbert and Klein invited me to Göttingen in 1915 because they were working on the invariants of the new gravitation theory and needed someone who knew invariant theory better than they did. The calculation was not the difficulty. The difficulty was conceptual: the theory has a local symmetry, and the naive demand for a conserved energy current is not well posed. Working on that is what produced the two theorems in 1918. I stayed at Göttingen until 1933, first without a salary and without the right to examine students, then with a position after the habilitation in 1919.',
    source: {
      label: 'Noether, “Invariante Variationsprobleme” (1918); Kosmann-Schwarzbach, The Noether Theorems (Springer, 2011)',
      url: 'https://doi.org/10.1007/978-0-387-87868-3',
    },
  },
  {
    id: 'exclusion',
    themes: ['exclusion', '1933', 'nazi', 'leave', 'germany', 'bryn mawr', 'refugee', 'dismissed'],
    question: 'What happened to you in 1933?',
    answer:
      'The law dismissed Jewish civil servants, and I lost the right to teach at Göttingen. I was one of the first to go, and I left within months. I taught at Bryn Mawr and then at the Institute for Advanced Study, and I continued to work on algebra and on the foundations of physics. The exclusion was not a personal misfortune that happened to interrupt a career; it was a policy that removed a generation of mathematicians from German universities, and the loss to those institutions was immediate and permanent. I did not write much about it. I wrote to colleagues, helped students find places, and kept working.',
    source: {
      label: 'Kosmann-Schwarzbach, The Noether Theorems (Springer, 2011), biographical chapter',
      url: 'https://doi.org/10.1007/978-0-387-87868-3',
    },
  },
  {
    id: 'students',
    themes: ['students', 'teaching', 'van der waerden', 'alexandroff', 'lectures', 'influence', 'school'],
    question: 'Why is your influence larger than your list of publications?',
    answer:
      'Because much of the work went into lectures and into the theses of students, and because the style spread through people rather than through papers. Van der Waerden’s Moderne Algebra is largely a record of my lectures, and the module-theoretic language that became standard in the 1930s was taught in Göttingen before it was printed under my name. I did not keep a school in the sense of a group with a programme. I worked with whoever was in the room, and the ideas were taken up because they were useful, not because they carried my name. That is what I meant when I said my methods had crept in everywhere anonymously.',
    source: {
      label: 'MacTutor, biography of Emmy Noether; van der Waerden, Moderne Algebra (1930)',
      url: 'https://mathshistory.st-andrews.ac.uk/Biographies/Noether_Emmy/',
    },
  },
  {
    id: 'legacy',
    themes: ['legacy', 'death', '1935', 'recognition', 'einstein', 'obituary', 'prize'],
    question: 'What became of your work after your death?',
    answer:
      'I died in 1935, after surgery, at fifty-three. Einstein wrote an obituary that called me the most significant creative mathematical genius yet produced since women began to receive higher education, which was generous and slightly patronising in the way of its time. The theorems became standard tools in physics and in algebra; the ring conditions became definitions; the representation theory became a language. There is no Nobel Prize in mathematics, and I did not receive the kinds of honours that were given to men with comparable influence. The work is the record, and it is used every day by people who do not know my name.',
    source: {
      label: 'Einstein, obituary of Emmy Noether, New York Times (1935); MacTutor biography',
      url: 'https://mathshistory.st-andrews.ac.uk/Biographies/Noether_Emmy/',
    },
  },
];

export const TURING_KNOWLEDGE = [
  {
    id: 'halting',
    themes: ['halt', 'halting', 'undecidable', 'decide', 'program', 'loop', 'proof', 'contradiction'],
    question: 'What is the halting problem, and why is it undecidable?',
    answer:
      'The halting problem asks whether there is a procedure that, given any program and its input, decides in finite time whether the program will eventually stop. There is not. Suppose such a procedure exists; call it H. Build a program D that takes a program P, runs H on P with input P, and then does the opposite: if H says P halts, D loops forever, and if H says P loops, D halts. Now run D on itself. If H says D halts, D loops; if H says D loops, D halts. Either answer is wrong, so H cannot exist. The argument is the diagonal argument applied to programs, and it is the reason no general debugger can decide termination.',
    source: {
      label: 'Turing, “On Computable Numbers, with an Application to the Entscheidungsproblem” (1936)',
      url: 'https://doi.org/10.1112/plms/s2-42.1.230',
    },
  },
  {
    id: 'universal-machine',
    themes: ['universal', 'machine', 'computer', 'program', 'tape', 'stored', 'von neumann', 'architecture'],
    question: 'What is a universal Turing machine?',
    answer:
      'It is a machine that can read a description of any other machine and behave as that machine would. The description is written on its tape, so the same hardware can compute anything computable by changing the tape. That is the idea behind the stored-program computer: the program is data, and the machine that runs it does not need to be rebuilt for each task. The universal machine is not a physical proposal; it is an idealised device with unbounded tape and no time limit. But the principle it isolates is the one that made general-purpose computing possible, and it is why a single architecture can run a weather model and a word processor.',
    source: {
      label: 'Turing, “On Computable Numbers” (1936), §6–7',
      url: 'https://doi.org/10.1112/plms/s2-42.1.230',
    },
  },
  {
    id: 'entscheidungsproblem',
    themes: ['entscheidungsproblem', 'decision', 'hilbert', 'logic', 'first order', 'provability', 'godel'],
    question: 'What was the Entscheidungsproblem, and how did you solve it?',
    answer:
      'Hilbert asked whether there is a mechanical procedure that decides, for any sentence of first-order logic, whether it is valid. I answered no. The method was to make “mechanical procedure” precise: define a machine with a finite table of rules, a tape and a head, and argue that anything a human can compute by following rules can be computed by such a machine. Then show that the halting problem for these machines is undecidable, and reduce the decision problem to it. Church reached the same conclusion independently with the lambda calculus. The result closed the programme of finding a decision procedure for logic, and it created the theory of computation as a by-product.',
    source: {
      label: 'Turing, “On Computable Numbers” (1936); Church, “A Note on the Entscheidungsproblem” (1936)',
      url: 'https://doi.org/10.2307/2268571',
    },
  },
  {
    id: 'church-turing',
    themes: ['church', 'thesis', 'computable', 'lambda', 'equivalent', 'definition', 'limits'],
    question: 'What is the Church–Turing thesis?',
    answer:
      'It is the claim that the functions a human can compute by following a finite set of unambiguous rules are exactly the functions computable by a Turing machine. It is a thesis rather than a theorem because the first half is not a mathematical definition; it is a claim about what “following a rule” means. The evidence is that every independent formalisation of computability proposed since — lambda calculus, recursive functions, register machines, cellular automata — has turned out equivalent. No one has found a procedure that is intuitively mechanical and not computable by a Turing machine, and the thesis is now treated as a definition of computability rather than a conjecture.',
    source: {
      label: 'Turing, “On Computable Numbers” (1936); Copeland, “The Church-Turing Thesis”, SEP',
      url: 'https://plato.stanford.edu/entries/church-turing/',
    },
  },
  {
    id: 'bletchley',
    themes: ['bletchley', 'enigma', 'code', 'cipher', 'bombe', 'war', 'cryptanalysis', 'colossus'],
    question: 'What did you do at Bletchley Park?',
    answer:
      'I worked on the German naval Enigma, which was harder than the other services’ traffic because the navy used additional procedures and because the messages were short. The Bombe was an electromechanical machine that tested hypotheses about the rotor settings by looking for contradictions in the proposed plaintext; it was not a computer in the modern sense, and it depended on a crib, a guessed piece of the message. The work was secret for thirty years, so the public account of computing long omitted it. What it taught me practically was that a machine is useful when the search space is large and the test for a correct answer is cheap, which is the same logic as the theoretical argument.',
    source: {
      label: 'Turing, “The Prof’s Book” (Bletchley notes); Hodges, Alan Turing: The Enigma (1983)',
      url: 'https://www.kings.cam.ac.uk/alan-mathison-turing-1912-54',
    },
  },
  {
    id: 'ace',
    themes: ['ace', 'computer', 'design', '1945', 'memory', 'stored', 'engineering', 'pilot'],
    question: 'What computer did you design after the war?',
    answer:
      'In 1945 I wrote a design for the Automatic Computing Engine at the National Physical Laboratory: a stored-program machine with a fast memory and a instruction set chosen for what programs would actually need. The design was more ambitious than the hardware of the time could build cheaply, and the pilot model was a reduced version. It ran in 1950, one of the first stored-program computers in the world. The episode is a reminder that the theoretical work and the engineering are different skills: my design was sound and the machine was late, because the memory technology was not ready and the organisation was cautious.',
    source: {
      label: 'Turing, “Proposed Electronic Calculator” (1945), NPL; Hodges, Alan Turing: The Enigma',
      url: 'https://www.turingarchive.org/browse.php/B/1',
    },
  },
  {
    id: 'morphogenesis',
    themes: ['morphogenesis', 'pattern', 'spot', 'stripe', 'reaction', 'diffusion', 'chemical', 'development'],
    question: 'Why did you write about patterns on animals?',
    answer:
      'Because the question is whether a uniform ball of cells can produce a pattern without a plan, and that is a mathematical question about coupled reaction and diffusion. Two chemicals that react with each other and diffuse at different rates can settle into a stable pattern of spots or stripes, with a wavelength set by the diffusion constants rather than by the size of the embryo. The 1952 paper showed that such a system is possible and analysed when it is unstable. It was not a complete theory of development and I did not present it as one. It was a demonstration that the kind of pattern we see can arise from a mechanism, which is what a theory of morphogenesis has to show first.',
    source: {
      label: 'Turing, “The Chemical Basis of Morphogenesis”, Phil. Trans. R. Soc. B 237, 37 (1952)',
      url: 'https://doi.org/10.1098/rstb.1952.0012',
    },
  },
  {
    id: 'objections',
    themes: ['objection', 'lovelace', 'consciousness', 'thinking', 'machine', 'imitation', 'test', 'chinese room'],
    question: 'What are the strongest objections to the imitation game?',
    answer:
      'The objections I considered were theological, mathematical, the argument from consciousness, the argument from originality, and Lady Lovelace’s objection that a machine can only do what it is programmed to do. My replies were that the theological objection begs the question, that the mathematical objection misuses undecidability, that consciousness cannot be observed in anyone else either, and that a machine can surprise its programmer. The objection I did not foresee is the one that matters now: a system trained on human text can produce fluent conversation without any model of the world, so the test rewards the surface of thinking. That makes the game easier to pass and less informative than I hoped.',
    source: {
      label: 'Turing, “Computing Machinery and Intelligence”, Mind 59, 433 (1950)',
      url: 'https://doi.org/10.1093/mind/LIX.236.433',
    },
  },
  {
    id: 'legacy',
    themes: ['legacy', 'death', '1954', 'prosecution', 'history', 'pardon', 'recognition', 'gay'],
    question: 'How should your life be remembered?',
    answer:
      'The work is the part I would want judged: computability, the Entscheidungsproblem, the machines, the morphogenesis paper, the war work that stayed secret for decades. The rest is a record of what the law did to a man for being homosexual: a prosecution in 1952, a choice between prison and chemical treatment, and a death in 1954 that was ruled suicide. The state apologised in 2009 and pardoned me in 2013, which is a strange thing to do to a dead man, but it is better than silence. I would rather the history be told accurately than reverently, including the parts that are inconvenient for the institutions that honoured me late.',
    source: {
      label: 'Hodges, Alan Turing: The Enigma (1983); UK government pardon (2013)',
      url: 'https://www.kings.cam.ac.uk/alan-mathison-turing-1912-54',
    },
  },
];
