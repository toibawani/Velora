export const MATHEMATICS_ZENO = {
  id: 'extra-infinity',
  title: 'The infinite',
  intro: 'The oldest argument in mathematics, and the definition that ended it.',
  topics: [
    {
      id: 'infinity',
      title: 'Infinity',
      kicker: 'Why a sum of infinitely many numbers can have a finite answer',
      minutes: 18,
      reviewed: false,
      story:
        'Sometime in the fifth century BCE, Zeno of Elea described a race that cannot be run. Achilles, the fastest runner in Greece, gives a tortoise a hundred-metre start. Before he can pass it he must reach the point where it started. By then the tortoise has moved on. Achilles reaches that second point, and the tortoise has moved again. Each time Achilles closes the gap, the tortoise opens a smaller one, and the smaller gaps never run out. So Achilles never passes it. Zeno offered the argument as a paradox about motion, and it survived for two thousand years because nobody had a definition of what it means to add up infinitely many things. Diogenes is said to have answered by standing up and walking, which is a good joke and a poor argument: the walk is exactly what Zeno is asking you to explain. The answer, when it came, was not a clever move in the race. It was a new definition of the word sum, and it took until the 1870s to state cleanly.',
      sections: [
        {
          heading: 'Four arguments, one problem',
          body:
            'Zeno is said to have produced around forty paradoxes, of which four survive in Aristotle\'s report. The dichotomy says you cannot cross a room, because you must first cross half of it, then half of the rest, and so on without end. Achilles and the tortoise says the fast runner cannot overtake the slow one for the same reason. The arrow says a flying arrow is at rest, because at any instant it occupies a space exactly its own length, and a thing that occupies its own space at an instant is not moving. The stadium says equal bodies moving past each other at equal speeds cover different distances in the same time, which seems to make half equal a whole. The first two are about dividing a distance without end. The third is about dividing time without end. The fourth is about the relativity of motion, and it anticipates a question that Einstein would make physical in 1905. None of them is a trick of wording. Each points at a real question: what is a [[continuum]] made of, and how can anything move through one?',
        },
        {
          heading: 'The sum that never ends and still adds up',
          body:
            'Take the simplest version of Achilles. The tortoise is one metre ahead and moves at half Achilles\'s speed. When Achilles reaches the tortoise\'s starting point, the tortoise has gone half a metre. When he reaches that point, it has gone a quarter. The gaps are 1, 1/2, 1/4, 1/8, and so on. Zeno says the list never ends, so the total is unreachable. The modern answer is that the total is not the last item on the list; it is the number the partial sums approach. Add the first term: 1. Add two: 1.5. Three: 1.75. Four: 1.875. The partial sums creep toward 2 and never pass it. In general the sum of the first n terms is 2 minus 1/2^n, which is short of 2 by a quantity that halves each time. We define the [[limit]] of the [[sequence]] of partial sums as 2, and we call the infinite [[series|convergent series]] convergent with sum 2, because for any distance you name, however small, some partial sum is closer to 2 than that. The tortoise is caught at the two-metre mark. Nothing mystical happened. A definition was made and then checked against every case it was supposed to cover. The definition is the epsilon statement: for every positive number epsilon there is a point after which every partial sum is within epsilon of 2. It says nothing about infinity as a place. It only mentions ordinary numbers and a guarantee about how far along you look.',
        },
        {
          heading: 'Why the definition waited until the 19th century',
          body:
            'Newton and Leibniz invented the calculus in the 1660s and 1670s and used [[infinitesimals]], quantities smaller than any positive number but not zero, with enormous success and no rigorous foundation. Bishop Berkeley attacked them in 1734 in a pamphlet called The Analyst, as "the ghosts of departed quantities", and he was right on the mathematics: if an infinitesimal is not zero you cannot discard it, and if it is zero you cannot divide by it. The repair came in stages. Bolzano gave a proof of the intermediate value theorem in 1817 without infinitesimals. Cauchy made the limit idea central in the 1820s but still used language that mixed in infinitely small quantities. Weierstrass, lecturing in Berlin in the 1860s and 1870s, replaced the ghost with a statement about inequalities, and that is the definition a student meets today. Dedekind and Cantor then built the real numbers on a foundation that did not assume a continuum, using cuts and Cauchy sequences respectively. The order matters: the calculus worked for two centuries before its foundation existed, which is normal in mathematics and uncomfortable to admit.',
        },
        {
          heading: 'Worked example: the arrow, and a derivative',
          body:
            'The arrow paradox claims motion is impossible because at each instant the arrow has no speed. The calculus answers with a limit. Take a falling stone. Its height after t seconds, ignoring air, is about 5t² metres. Its average speed between t = 1 and t = 1 + h is [5(1+h)² − 5]/h = (10h + 5h²)/h = 10 + 5h metres per second. That expression is defined for every h except zero. Let h shrink: 5, then 0.5, then 0.005. The average speed approaches 10. We call 10 the instantaneous speed at t = 1, meaning the limit of average speeds over shorter and shorter intervals, and we call it the [[derivative]] of the height function at that point. At no point did we divide by zero or name an infinitely small number. The arrow has a speed at an instant in exactly the sense that this limit exists, and the falling stone is a case where it does. Zeno\'s arrow is not refuted by a sentence. It is made into a question with a precise answer. The same move settles the dichotomy: the walk across the room is a sequence of positions indexed by time, and the limit of the positions at the end of the interval is the far wall. Motion is a function, not a sum of infinitely many completed steps.',
        },
        {
          heading: 'Cantor: some infinities are bigger',
          body:
            'The calculus treats infinity as a limit, never as a number. Cantor asked a different question: can infinite collections be compared in size? His answer, published in 1874, was yes for some cases and no for others, and it broke the subject open. Two collections have the same [[cardinality]] if their members can be paired one to one, a [[bijection]]. By that test the counting numbers and the even numbers are the same size, because n pairs with 2n. Galileo had noticed in 1638 that the squares can be paired with the counting numbers, and concluded that comparisons of infinite sets are meaningless. Cantor disagreed, and showed that the real numbers cannot be paired with the counting numbers at all. The [[diagonal argument]], published in 1891, makes it short: suppose you list every real number between 0 and 1 as a decimal. Build a new number whose first digit differs from the first digit of the first number, whose second differs from the second digit of the second, and so on. The new number differs from every entry in at least one place, so it is not on the list, so no list can contain them all. There are more real numbers than counting numbers. Both sets are infinite, and one is strictly larger. That result was so unwelcome that some mathematicians resisted it for decades, and it is the foundation of the modern theory of the infinite.',
        },
        {
          heading: 'The mistake: infinity is a very large number',
          body:
            'The common mistake is to treat infinity as a number at the end of the counting line. It is not a number in that sense, and treating it as one produces contradictions: infinity plus one equals infinity, so one equals zero. The calculus avoids the mistake by never treating infinity as a value, only as a way of saying "for every bound, eventually". A second mistake is to think that a sequence whose terms shrink to zero must have a finite sum. The harmonic series 1 + 1/2 + 1/3 + 1/4 + ... does not, even though its terms go to zero, because the partial sums pass any bound you name. Whether a series converges is a fact to be proved, not assumed, and the proof usually compares it with a series whose behaviour is known. A third mistake is to think that because infinity can be handled, every infinite process is benign. The Banach-Tarski theorem, proved in 1924, shows that a solid ball can be cut into finitely many pieces and reassembled into two balls of the same size, if you allow the pieces to be non-measurable sets. The result is not a trick with physical matter. It is a warning that the axiom of choice permits constructions that have no volume, and it is the reason the definition of volume is careful.',
        },
        {
          heading: 'What is not settled',
          body:
            'Two questions remain open. The first is physical: whether space and time are continuous or made of discrete pieces at the Planck scale, about 1.6 × 10⁻³⁵ metres. If they are discrete, Zeno\'s division stops somewhere, and the paradox dissolves for a reason nobody has yet observed. Loop quantum gravity predicts discrete area and volume, string theory does not require it, and no experiment can yet tell. The second is mathematical: the [[continuum hypothesis]] asks whether there is a size of infinity between the counting numbers and the real numbers. Cantor believed there was none and could not prove it. In 1940 Kurt Gödel showed that the standard axioms of set theory are consistent with the hypothesis, and in 1963 Paul Cohen showed they are equally consistent with its negation. The question cannot be settled inside the usual rules. Later work showed that adding an answer is a choice of axioms, not a discovery about a fixed universe. That is stranger than a paradox. Zeno asked how motion is possible. The modern reply is that motion is possible if you define the words carefully, and the definitions are still being chosen.',
        },
      ],
      connections: [
        'The calculus built on this definition is the language of the physics lessons in the Atlas.',
        'Topology is the other subject that asks what survives when measurement is removed.',
        'Computer science meets the continuum in floating-point numbers, where it is replaced by a finite grid and the difference is measurable.',
      ],
      uncertainty:
        'Whether spacetime is continuous, and whether the continuum hypothesis has a determinate answer, are both unresolved. The calculus itself is settled; the nature of the continuum is not.',
      career:
        'Engineering, physics, economics and computer graphics all use limits and derivatives daily. The definitions underneath are what make the software trustworthy.',
      sources: [
        {
          label: 'Stanford Encyclopedia of Philosophy, Zeno\'s Paradoxes',
          url: 'https://plato.stanford.edu/entries/paradox-zeno/',
        },
        {
          label: 'Wikipedia, Limit of a sequence (the epsilon definition and its history)',
          url: 'https://en.wikipedia.org/wiki/Limit_of_a_sequence',
        },
        {
          label: 'Wikipedia, Cantor\'s first set theory article (1874) and the diagonal argument',
          url: 'https://en.wikipedia.org/wiki/Cantor%27s_first_set_theory_article',
        },
        {
          label: 'Wikipedia, Continuum hypothesis (Gödel 1940, Cohen 1963)',
          url: 'https://en.wikipedia.org/wiki/Continuum_hypothesis',
        },
      ],
    },
  ],
};
