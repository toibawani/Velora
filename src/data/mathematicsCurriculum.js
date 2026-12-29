import { MATHEMATICS_REMAINING } from './lessonMathematicsRemaining';
import { MATHEMATICS_ZENO } from './lessonInfinity';
import { MATHEMATICS_TOPOLOGY } from './lessonTopology';
/**
 * Mathematics lessons.
 *
 * The field is new to the Atlas, so the first lesson is the one every later
 * argument leans on: what a prime is, why there are infinitely many, and why
 * finding a big one is still worth a supercomputer.
 */
export const MATHEMATICS_CURRICULUM = {
  title: 'Mathematics',
  modules: [
    {
      id: 'number-theory',
      title: 'Number Theory',
      intro: 'The whole numbers, and the surprising things they do.',
      topics: [
        {
          id: 'prime-numbers',
          title: 'Prime Numbers',
          kicker: 'The atoms of arithmetic, and the pattern nobody can see',
          minutes: 15,
          reviewed: false,
          story:
            'In December 2018 a computer in Florida finished a calculation that had been running for days and printed a number with 24,862,048 digits. It was the largest [[prime]] anyone had ever found, and it is written as 2 to the power 82,589,933 minus one. Nobody needs that number. It is not used in a bank, a rocket or a phone. A volunteer ran a program on hardware he paid for because the question was there, and thousands of other volunteers ran the same program hoping to beat him. Mathematics has this odd feature: a question can be completely useless and still be irresistible. The primes begin simply, 2, 3, 5, 7, 11, and then refuse to fall into any pattern anyone has been able to write down.',
          sections: [
            {
              heading: 'A definition that does all the work',
              body:
                'A prime is a whole number greater than one whose only divisors are one and itself. Two is prime. One is not, and that exclusion is not fussiness: if one counted, every number could be factored in infinitely many ways by multiplying by one, and the unique factorisation that makes the subject work would collapse. Nine is not prime because three divides it. A number that is not prime and is greater than one is called composite. The first few primes are 2, 3, 5, 7, 11, 13, 17, 19, 23, 29. Notice that 2 is the only even prime, because every other even number is divisible by 2. That single exception is the first hint that primes do not behave like a tidy sequence.',
            },
            {
              heading: 'Every number is built from them',
              body:
                'The reason primes matter is a theorem, not a definition: every whole number greater than one can be written as a product of primes, and in exactly one way if you ignore the order. That statement is called the fundamental theorem of arithmetic. 360 is 2 cubed times 3 squared times 5, and there is no other way to do it with primes. This is why primes are called the atoms of arithmetic. It also explains why they turn up in places that look unrelated. A fraction has a terminating decimal exactly when its denominator has no prime factors except 2 and 5, because those are the primes that divide 10. The repeating part of 1/7 is six digits long because 7 divides 999,999, and the length of that repeat is set by the smallest power of 10 that is one more than a multiple of 7.',
            },
            {
              heading: 'Euclid, and the proof that never wears out',
              body:
                'Euclid proved around 300 BCE that there are infinitely many primes, and the proof takes about five lines. Suppose, he said, that there were only finitely many, and list them all: p1, p2, up to pn. Multiply them together and add one. Call that number N. Now N is either prime or composite. If it is prime, it is a prime not on the list, because it is larger than every number on the list, so the list was incomplete. If it is composite, it has a prime factor, and that factor cannot be any of the listed primes, because dividing N by any listed prime leaves a remainder of one. So there is a prime that is not on the list, and the same argument works for any finite list. The list was never complete. This is a [[proof]] in the strict sense: it does not test examples, it closes the question for every case at once.',
            },
            {
              heading: 'One of these is not like the others',
              body:
                'If you multiply the first few primes and add one, Euclid\'s construction gives 2 plus 1 equals 3, prime. Times 3 plus 1 is 7, prime. Times 5 plus 1 is 31, prime. Times 7 plus 1 is 211, prime. Times 11 plus 1 is 2,311, which is prime. The pattern looks like a machine for making primes, and then it breaks. Take the first six primes, 2 times 3 times 5 times 7 times 11 times 13, which is 30,030, and add one: 30,031 is 59 times 509. The proof only guarantees a new prime factor somewhere in the number, not that the number itself is prime. This is a good habit to carry into any argument: a construction that produces the right answer five times can still be doing something other than what you think.',
            },
            {
              heading: 'How many primes below a number',
              body:
                'The primes thin out as numbers grow, but slowly and irregularly. There are 25 primes below 100, 168 below 1,000, and 78,498 below a million. The fraction of numbers that are prime falls roughly as one divided by the natural logarithm of the number, a result conjectured by Gauss and Legendre around 1800 and proved independently by Hadamard and de la Vallée Poussin in 1896. The proof is called the prime number theorem, and it is one of the great achievements of nineteenth-century mathematics. It says that the fall is smooth on average while the individual gaps jump around. Between 24 and 28 there are two primes. Between 90 and 96 there are none. A smooth average and a jagged reality sit in the same sentence, which is why the primes are easy to describe statistically and hard to describe exactly.',
            },
            {
              heading: 'Why a bank cares about a 2,000-year-old question',
              body:
                'For most of history, primes were a pure subject. Then in the 1970s came public-key cryptography, and the practical world changed sides. The RSA system, published by Rivest, Shamir and Adleman in 1977, rests on a gap between two tasks. Multiplying two large primes is easy: a computer does it in microseconds. Taking the product and finding the two primes again is believed to be very hard. That asymmetry lets you publish a key that anyone can use to lock a message, while only the person who knows the primes can open it. The security is not proved in the way Euclid proved his theorem. It rests on the fact that no efficient factoring method is known, which is a statement about the state of human knowledge rather than about numbers. A fast algorithm, or a working quantum computer running Shor\'s algorithm, would break it. That is why the search for big primes and the search for factoring methods are the same search seen from two sides.',
            },
            {
              heading: 'Worked example: is 91 prime?',
              body:
                'You do not need to test every number below 91. If 91 has a factor greater than its square root, it also has one smaller than the square root, because the two factors multiply to 91. The square root of 91 is between 9 and 10, so test the primes up to 9: 2, 3, 5 and 7. 91 is odd, so not divisible by 2. Its digits sum to 10, so not divisible by 3. It does not end in 0 or 5, so not divisible by 5. Divide by 7: 7 times 13 is 91. So 91 is composite, and the work was four divisions instead of ninety. That square-root bound is the reason a computer can test a 20-digit number in a reasonable time and a 200-digit number cannot: the work grows with the number of digits, not with the number, and for 200 digits even that growth is too much.',
            },
            {
              heading: 'The gap where the answer should be',
              body:
                'The deepest open question about primes is the Riemann hypothesis, proposed in 1859. It makes a precise claim about where a certain function is zero, and if it is true then the error in the prime number theorem is as small as anyone could hope. It has been checked for the first ten trillion zeros and holds every time. It has not been proved. A million-dollar prize is attached, which is the least interesting thing about it. Thousands of results in number theory begin with the words "assuming the Riemann hypothesis" because so much follows from it. The second open question is whether there are infinitely many pairs of primes that differ by two, such as 11 and 13 or 41 and 43. In 2013 Yitang Zhang proved that there are infinitely many pairs differing by some fixed gap below 70 million, and a collaboration of mathematicians reduced the bound to 246 within a year. The gap of 2 is still open. Nobody knows whether the primes hide a pattern or whether the pattern is the absence of one, and that is the tension the subject runs on.',
            },
          ],
          connections: [
            'Cryptography is the applied edge of number theory, and it is why a pure question has a budget.',
            'Proof is the method philosophy also claims, and the two subjects argue about what counts as one in different ways.',
            'The distribution of primes is a problem in analysis as much as arithmetic, which is why complex numbers appear in a chapter that began with counting.',
          ],
          uncertainty:
            'The Riemann hypothesis is unproved. Whether there are infinitely many twin primes is unknown. Even the practical claim that factoring is hard is a belief about the absence of a method, not a theorem.',
          career:
            'Cryptography, coding theory, computer algebra and the design of error-correcting codes all rely on number theory, and so does any security argument that says a system is safe because a problem is hard.',
          sources: [
            {
              label: 'Wikipedia, Prime number (Euclid, the prime number theorem and the largest known prime)',
              url: 'https://en.wikipedia.org/wiki/Prime_number',
            },
            {
              label: 'Wikipedia, Riemann hypothesis (statement and status)',
              url: 'https://en.wikipedia.org/wiki/Riemann_hypothesis',
            },
            {
              label: 'Wikipedia, RSA (cryptosystem) (the factoring assumption)',
              url: 'https://en.wikipedia.org/wiki/RSA_(cryptosystem)',
            },
          ],
        },
      ],
    },
  ],
};

MATHEMATICS_CURRICULUM.modules.push(MATHEMATICS_ZENO);
MATHEMATICS_CURRICULUM.modules.push(MATHEMATICS_TOPOLOGY);

MATHEMATICS_CURRICULUM.modules.push(MATHEMATICS_REMAINING);
