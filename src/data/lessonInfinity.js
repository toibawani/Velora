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

export const MATHEMATICS_ZENO = {
  id: 'extra-infinity',
  title: 'The infinite',
  intro: 'The oldest argument in mathematics, and the definition that ended it.',
  topics: [
    {
      id: 'infinity',
      title: 'Infinity',
      kicker: 'Why a sum of infinitely many numbers can have a finite answer',
      minutes: 15,
      reviewed: false,
      story:
        'Sometime in the fifth century BCE, Zeno of Elea described a race that cannot be run. Achilles, the fastest runner in Greece, gives a tortoise a hundred-metre start. Before he can pass it he must reach the point where it started. By then the tortoise has moved on. Achilles reaches that second point, and the tortoise has moved again. Each time Achilles closes the gap, the tortoise opens a smaller one, and the smaller gaps never run out. So Achilles never passes. Zeno offered the argument as a paradox about motion, and it survived for two thousand years because nobody had a definition of what it means to add up infinitely many things. The answer, when it came, was not a clever move in the race. It was a new definition of the word sum.',
      sections: [
        {
          heading: 'Four arguments, one problem',
          body:
            'Zeno is said to have produced around forty paradoxes, of which four survive in Aristotle\'s report. The dichotomy says you cannot cross a room, because you must first cross half of it, then half of the rest, and so on. Achilles and the tortoise says the fast runner cannot overtake the slow one. The arrow says a flying arrow is at rest, because at any instant it occupies a space exactly its own length, and a thing that occupies its own space at an instant is not moving. The stadium says equal bodies moving past each other at equal speeds cover different distances in the same time, which seems to make half equal a whole. The first two are about dividing a distance without end. The third is about dividing time without end. The fourth is about the relativity of motion. None of them is a trick of wording. Each points at a real question: what is a continuum made of, and how can anything move through one?',
        },
        {
          heading: 'The sum that never ends and still adds up',
          body:
            'Take the simplest version of Achilles. The tortoise is one metre ahead and moves at half Achilles\'s speed. When Achilles reaches the tortoise\'s starting point, the tortoise has gone half a metre. When he reaches that point, it has gone a quarter. The gaps are 1, 1/2, 1/4, 1/8, and so on. Zeno says the list never ends, so the total is unreachable. The modern answer is that the total is not the last item on the list; it is the number the partial sums approach. Add the first term: 1. Add two: 1.5. Three: 1.75. Four: 1.875. The partial sums creep toward 2 and never pass it. We define the [[limit]] of the sequence as 2, and the infinite sum as 2, because for any distance you name, however small, some partial sum is closer to 2 than that. The tortoise is caught at the two-metre mark. Nothing mystical happened. A definition was made and then checked against every case it was supposed to cover.',
        },
        {
          heading: 'Why the definition took until the 19th century',
          body:
            'Newton and Leibniz invented the calculus in the 1660s and 1670s and used [[infinitesimals]], quantities smaller than any positive number but not zero, with enormous success and no rigorous foundation. Bishop Berkeley attacked them in 1734 as "the ghosts of departed quantities", and he was right: if an infinitesimal is not zero you cannot discard it, and if it is zero you cannot divide by it. The repair came from Bolzano, Cauchy and finally Weierstrass, who replaced the ghost with a statement about inequalities. To say a sequence approaches a limit L is to say that for every positive number epsilon there is a point after which every term is within epsilon of L. No infinitely small quantity appears in that sentence. It only mentions ordinary numbers and a guarantee about how far along you look. The definition is harder to read than the ghost and it does the job, which is the usual trade in mathematics.',
        },
        {
          heading: 'Worked example: the arrow, and a derivative',
          body:
            'The arrow paradox claims motion is impossible because at each instant the arrow has no speed. The calculus answers with a limit. Take a falling stone. Its height after t seconds, ignoring air, is about 5t² metres. Its average speed between t = 1 and t = 1 + h is [5(1+h)² − 5]/h = (10h + 5h²)/h = 10 + 5h metres per second. That expression is defined for every h except zero. Let h shrink: 5, then 0.5, then 0.005. The average speed approaches 10. We call 10 the instantaneous speed at t = 1, meaning the limit of average speeds over shorter and shorter intervals. At no point did we divide by zero or name an infinitely small number. The arrow has a speed at an instant in exactly the sense that this limit exists, and the falling stone is a case where it does. Zeno\'s arrow is not refuted by a sentence. It is made into a question with a precise answer.',
        },
        {
          heading: 'The mistake: infinity is a very large number',
          body:
            'The common mistake is to treat infinity as a number at the end of the counting line. It is not a number in that sense, and treating it as one produces contradictions: infinity plus one equals infinity, so one equals zero. The calculus avoids the mistake by never treating infinity as a value, only as a way of saying "for every bound, eventually". A second mistake is to think that all infinite collections are the same size. Cantor showed in 1874 that the real numbers cannot be listed in a sequence, while the counting numbers can, so there are strictly more real numbers than counting numbers. Both sets are infinite; one is larger. That result was so unwelcome that some mathematicians resisted it for decades, and it is the foundation of the modern theory of [[cardinality]]. The third mistake is the opposite: to think that because infinity can be handled, every infinite process has a limit. The sum 1 + 1/2 + 1/3 + 1/4 + ... does not, even though its terms shrink to zero, because the partial sums pass any bound you name. Whether a series converges is a fact to be proved, not assumed.',
        },
        {
          heading: 'What is not settled',
          body:
            'Two questions remain open. The first is physical: whether space and time are continuous or made of discrete pieces at the Planck scale, about 10⁻³⁵ metres. If they are discrete, Zeno\'s division stops somewhere, and the paradox dissolves for a reason nobody has yet observed. The second is mathematical: Cantor\'s [[continuum hypothesis]] asks whether there is a size of infinity between the counting numbers and the real numbers. In 1963 Paul Cohen proved that the standard axioms of set theory cannot decide the question, and later work showed that adding an answer is a choice, not a discovery. That is stranger than a paradox. It means the question has no answer until mathematicians agree on a richer rule, and the agreement is a convention rather than a fact about the world. Zeno asked how motion is possible. The modern reply is that motion is possible if you define the words carefully, and the definitions are still being chosen.',
        },
      ],
      connections: [
        'The calculus built on this definition is the language of every physics lesson in the Atlas.',
        'The philosophy of the continuum is the same question as Zeno\'s, asked with better tools.',
        'Computer science meets it in floating-point numbers, where the continuum is replaced by a finite grid.',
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
          label: 'Wikipedia, Limit of a sequence (the epsilon definition)',
          url: 'https://en.wikipedia.org/wiki/Limit_of_a_sequence',
        },
        {
          label: 'Wikipedia, Continuum hypothesis (Gödel 1940, Cohen 1963)',
          url: 'https://en.wikipedia.org/wiki/Continuum_hypothesis',
        },
      ],
    },
  ],
};
