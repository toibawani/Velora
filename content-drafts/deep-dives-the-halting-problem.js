export const REPLACES = 'deep-dives/the-halting-problem';

export const GLOSSARY = [
  {
    term: 'halting problem',
    definition:
      'The decision problem of deciding, for every program and input, whether the program will eventually stop or run forever.',
  },
  {
    term: 'decision problem',
    definition:
      'A question that expects a yes-or-no answer for every possible input, such as “does this program halt?”.',
  },
  {
    term: 'algorithm',
    definition:
      'A finite, step-by-step procedure for solving a problem. A halting decider would have to be an algorithm that always ends with an answer.',
  },
  {
    term: 'turing machine',
    definition:
      'An abstract computing machine with an endless tape, a head that reads and writes symbols, and a finite set of rules. It is a simple formal model of computation.',
  },
  {
    term: 'undecidability',
    definition:
      'The property of a decision problem for which no general algorithm can always give a correct yes-or-no answer.',
  },
  {
    term: 'diagonalization',
    definition:
      'A proof technique that builds an object differing from every item on a list, showing that some case escapes the list or that a supposed universal procedure contradicts itself.',
  },
  {
    term: 'self-reference',
    definition:
      'When a statement, program or proof refers to itself. The halting proof uses a program that takes its own code as input.',
  },
  {
    term: 'busy beaver',
    definition:
      'For an n-state Turing machine, the maximum number of symbols it can leave on a blank tape before halting. The busy beaver function grows faster than any computable function.',
  },
  {
    term: 'reduction',
    definition:
      'Translating one problem into another so that a solution to the second would solve the first. Reductions spread undecidability from one problem to many others.',
  },
  {
    term: 'church-turing thesis',
    definition:
      'The proposal that any reasonably effective computation can be carried out by a Turing machine. It lets results about Turing machines apply to ordinary programming languages.',
  },
];

const lesson = {
  id: 'the-halting-problem',
  title: 'The Halting Problem',
  kicker: 'Why no program can predict every infinite loop',
  minutes: 20,
  replaces: 'deep-dives/the-halting-problem',
  story:
    'A perfect debugging tool would be worth a fortune. Give it any program and any input, and it would tell you whether the program eventually finishes or runs forever. No more frozen screens. No more guessing whether a long calculation will end tomorrow or never. This is the [[halting problem]], and in 1936 Alan Turing showed that no such general tool can exist. The result is not about slow computers or bad programmers. It is a mathematical proof that every algorithm has a blind spot. The blind spot is not hard to state. To decide whether an arbitrary program stops, a decider must itself stop on every possible program, including programs that are built to behave badly when they are analysed. When a program turns that analysis back on itself, the answer flips inside out. The same trick that produces paradox in the sentence “this sentence is false” becomes a rigorous proof about computation.',
  sections: [
    {
      heading: 'What the problem asks',
      body:
        'Formally, the [[decision problem]] is simple. Input: a program P and an input x. Question: does P(x) eventually halt? A solution would be an [[algorithm]] that always finishes and answers yes or no correctly for every P and x. The algorithm is sometimes called a halting decider.\n\nThe question is unusually stubborn because “it has not halted yet” is not evidence that it never will. The Stanford Encyclopedia of Philosophy describes [[turing machine]]s as abstract devices that formalise the idea of an effective procedure. A Turing machine is not a physical laptop; it is a tape divided into cells, a head that reads and writes symbols, and a finite table of instructions. A program that runs for a million steps and then stops looks exactly like a program that runs forever, until the millionth step arrives. And some programs that do stop take unimaginably long.\n\nA halting decider cannot just simulate the program until it stops. If the program never stops, the simulation never ends, so the decider fails to answer. If the decider gives up after a fixed number of steps, it may condemn a program that was about to finish. The need for both correctness and guaranteed termination is what makes the problem deep.',
    },
    {
      heading: 'The diagonal trap',
      body:
        'The proof is a proof by contradiction. Assume, for the sake of argument, that a program Halt(P, x) exists. Like a perfect oracle, it returns true if P(x) finishes and false if P(x) runs forever. Halt itself always finishes.\n\nNow build a second program, Strange(P). It takes a program P as input and asks Halt what P does when given its own code: Halt(P, P). If Halt says “P(P) halts”, then Strange enters an infinite loop. If Halt says “P(P) does not halt”, then Strange immediately stops. This is a perfectly ordinary piece of programming. It has an if-statement and a loop. There is nothing mystical about it.\n\nFinally, run Strange on itself: Strange(Strange). By the construction, if Strange(Strange) halts, then Halt must have said that Strange(Strange) does not halt, so it must loop forever. If Strange(Strange) loops forever, Halt must have said that it halts, so it must halt. Both outcomes contradict the assumption. The only way out is that Halt(P, x) never existed. That is, the halting problem is [[undecidable|undecidability]].\n\nThe proof does not say that no program can ever be analysed. It says that no single algorithm can analyse all programs correctly and always terminate. Specific programs can be proved to halt or loop with specific reasoning. The general problem is what escapes.',
    },
    {
      heading: 'Why self-reference is not a trick',
      body:
        'It is tempting to object that a program cannot “take itself as input”. But programs are text, and text can be fed to programs. Compilers read source code as input. An interpreter runs programs described in data. A virus scanner reads files that may contain code. Once a language can represent programs as data, a program can inspect another program’s code, including its own.\n\nPrinceton’s computability notes compare the proof to a grid. List all programs down the rows and all inputs across the columns. The [[diagonalization]] entries are Halt(P, P), where each program is applied to its own description. The program Strange is constructed to disagree with the diagonal at every point. If it is on the list, it must disagree with itself, which is impossible. Therefore the list cannot contain a correct universal decider.\n\nThis is the same diagonal idea Georg Cantor used to show that the real numbers cannot be listed, and that Gödel used to construct an undecidable sentence in arithmetic. The formal setting changes; the move is the same. [[Self-reference]] is not a bug in the argument. It is the heart of why a universal procedure fails.',
    },
    {
      heading: 'What the result does not mean',
      body:
        'The halting problem is often misunderstood in two opposite directions. One mistake is to think it means computers can never know whether a program terminates. In practice, programmers prove termination for huge classes of programs and tools detect many obvious infinite loops. A loop with a counter that increments until a fixed bound is easy to analyse. A compiler that rejects every infinite loop is not impossible for a restricted language with restricted programs. The impossibility is for the fully general case.\n\nThe other mistake is to treat undecidability as a mysterious curse. It is a precise fact with precise consequences. Princeton’s notes list other undecidable problems: the totality problem (does a program halt on every input?), program equivalence (do two programs give the same output on every input?), dead-code elimination (can a particular line ever be reached?), and Rice’s theorem, which says that any non-trivial property of what a Turing machine computes is undecidable in general.\n\nSome consequences are practical. A compiler can optimise, but it cannot have a button that perfectly removes all dead code for every program. A security tool can check many properties, but not every program property that would be useful to know. The failure is not a temporary gap in engineering that a larger computer will fix. It is a boundary on what any algorithm can guarantee.',
    },
    {
      heading: 'The compiler that cannot test itself',
      body:
        'Suppose a company sells a compiler that promises to flag every infinite loop. It would be a remarkable product, so we should ask how it works. Feed the compiler a specially constructed program in its own language. That program asks the compiler’s own analyser whether the program halts. Then it does the opposite.\n\nIn pseudocode, the program looks like this:\n\n    program Strange(P):\n        if Halt(P, P) says “halts”:\n            loop forever\n        else:\n            stop\n\nThe crucial step is feeding Strange itself as P. If the compiler says Strange is safe, the program loops. If the compiler says Strange loops, the program stops. The compiler cannot be right about this program. Therefore the promise to flag every infinite loop is false.\n\nThe same logic applies beyond infinite loops. If a tool could always decide whether two programs are equivalent, we could use it to decide halting: make one program loop forever and ask whether a second program is equivalent to it. If a tool could always decide dead code, we could reduce halting to that. Each reduction transfers the impossibility from one problem to another. [[Reduction]] is therefore the standard tool of computability theory. The undecidability is not confined to toy programs; it travels wherever a problem is expressive enough to encode computation.',
    },
    {
      heading: 'The long silence of short programs',
      body:
        'How bad is the simulation problem? Princeton’s notes give an eye-opening example. A [[busy beaver]] is a Turing machine that leaves as many symbols as possible on its tape before stopping. For a small number of states, the values are beyond comprehension. The five-state, two-symbol record leaves 4,098 ones after 47,176,870 steps. For six-state machines, researchers have found machines that leave more than 10 to the 865th power ones after more than 10 to the 1730th power steps. These are lower bounds from machines that halt, not exact maxima.\n\nThose numbers are not proof that the machines never stop. They do stop. They just take a length of time that makes the age of the universe look like a blink. If you waited a year and saw no result, you would have learned almost nothing. The halting problem asks for a decision in advance, not a very long wait.\n\nThere are also innocent-looking programs whose termination on all inputs is still unknown. Princeton’s notes give a student-style program, Perfect.java, that searches for odd perfect numbers. It is not known whether it ever terminates: mathematicians have proved only that it would not stop before n reaches at least 10 to the 300th power. A short program can hide a mathematical mystery.',
    },
    {
      heading: 'Questions that outlast the proof',
      body:
        'The undecidability of the halting problem is a settled theorem. What remains open are questions around it. The [[church-turing thesis]] is not a proved theorem in the ordinary mathematical sense; it is a claim about what “effective computation” means, supported by the equivalence of many models. Physicists and philosophers debate whether every physical process can be simulated by a Turing machine, whether quantum computation changes the class of decidable problems, and whether models with exotic features such as closed time-like curves would change the boundary. The SEP discusses several such variations.\n\nOpen mathematical questions also remain. The busy beaver function is not computable, but its exact values are known only for small numbers of states. The termination of some short programs, such as Perfect.java, is unproved. Practical program verification remains hard, even though many specific programs can be verified.\n\nWhy does this matter outside a theory course? Every claim that software can be fully checked, every promise of a perfect security scanner, and every dream of a general-purpose “does this code do what I want?” tool runs into the same boundary. The right response is not defeatism. It is to ask which restricted properties can be verified, which ones can be approximated with warnings, and where a human proof is still required. Turing’s result does not say human reasoning is useless. It says that no finite algorithmic shortcut can replace reasoning for every possible program.',
    },
  ],
  connections: [
    'Logic: the proof uses the same diagonal self-reference that appears in Gödel’s incompleteness theorems.',
    'Computer engineering: compilers can optimise and warn, but not perfectly decide every program property.',
    'Philosophy: the result raises questions about the limits of logic and the relation between minds and machines.',
    'Security: deciding whether code can reach a dangerous state is another undecidable property in the general case.',
  ],
  uncertainty:
    'The halting problem is proved undecidable. Open questions include the exact values of busy beaver functions, the termination of specific short programs such as Perfect.java, the scope of the Church–Turing thesis, and whether non-standard physical models of computation change the boundary.',
  career:
    'Theoretical computer scientists, logicians, compiler engineers, formal verification specialists and security researchers use these ideas. The work combines mathematics with the practical art of stating exactly what a program is supposed to do.',
  sources: [
    {
      label: 'Stanford Encyclopedia of Philosophy, “Turing Machines”',
      url: 'https://plato.stanford.edu/entries/turing-machine/',
    },
    {
      label: 'Princeton University, Computer Science 126, “5.4 Computability”',
      url: 'https://introcs.cs.princeton.edu/java/54computability/',
    },
    {
      label: "Pascal Michel: Historical Survey of Busy Beavers",
      url: "https://bbchallenge.org/~pascal.michel/ha.html",
    },
  ],
};

export default lesson;
