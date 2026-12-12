/**
 * Computer science lessons that are single lessons rather than the levelled
 * deep read. The deep read owns the topics it names; this file covers the
 * Atlas topics that had no page of their own.
 */
export const COMPUTER_SCIENCE_CURRICULUM = {
  title: 'Computer Science',
  modules: [
    {
      id: 'foundations',
      title: 'Foundations',
      intro: 'The machine underneath the program.',
      topics: [
        {
          id: 'operating-systems',
          title: 'Operating Systems',
          kicker: 'The program that lies to every other program, on purpose',
          minutes: 15,
          reviewed: false,
          story:
            'A computer has less memory than the programs running on it would like. A modern browser can ask for several gigabytes, a game can ask for more, and the machine may have eight. Somehow they all run, and none of them knows where the others are. This is not a small trick. It is the central deception of an operating system: each program is given the impression that it owns the machine, and a layer of software keeps that impression true by moving pieces of memory to disk, by switching the processor between programs thousands of times a second, and by refusing requests that would let one program touch another. Every time you open a new tab, something underneath is deciding what to put aside. The deception is so complete that most programmers never see it.',
          sections: [
            {
              heading: 'The lie of a private machine',
              body:
                'When a program runs, it sees a flat range of addresses that appear to be its own. That range is virtual memory. The processor and the operating system translate each address to a physical location through a table, page by page. A page is usually 4 kilobytes. If the page is in memory, the translation is fast, done by a small unit on the chip. If it is not, the processor raises a fault, the operating system finds the page on disk, loads it, updates the table and restarts the instruction. The program never learns that anything happened unless it measures the time. This is why a machine can run more programs than it has memory for, and why it slows down when it does: the disk is orders of magnitude slower than memory, and the processor spends its time waiting for pages.',
            },
            {
              heading: 'The scheduler decides what runs',
              body:
                'A single processor core runs one instruction stream at a time. The impression of many programs running at once comes from switching quickly, saving one program\'s registers and loading another\'s. The scheduler chooses which program gets the core next, and the choice is a policy question with no single right answer. Give each program a short slice and the system feels responsive, but the switching itself costs time. Give long slices and throughput improves while a keystroke waits. A real scheduler balances priority, fairness, latency and power. On a phone the same decision has a battery consequence, which is why the operating system will happily delay a background download to keep the screen smooth. There is no measurement of "fast" that is independent of what the user is doing.',
            },
            {
              heading: 'The cache is why the numbers are strange',
              body:
                'A [[cache]] is a small, fast memory that keeps copies of recently used data. The hierarchy runs roughly like this: a register access takes under a nanosecond, a level-one cache a few nanoseconds, main memory around a hundred nanoseconds, and a disk read tens of thousands of nanoseconds. Those gaps are not engineering details. They explain why an [[algorithm]] with fewer operations can be slower than one with more, if the first walks through memory in a scattered pattern and the second reads it in order. It explains why a database keeps an index in memory and why a program that fits in cache can run many times faster than the same code one size larger. Programming languages and libraries are shaped by these numbers, and a programmer who ignores them writes code that is correct and mysteriously slow.',
            },
            {
              heading: 'Worked example: two sums, one difference',
              body:
                'Suppose you must add a million numbers stored in a two-dimensional table. Version one walks across each row and then down to the next. Version two walks down each column and then across. Both read every number once, both do the same additions, and both are correct. On a typical machine the row version can be several times faster, because memory is fetched in blocks of about 64 bytes, and the row version uses every byte of each block before moving on. The column version jumps to a new block on almost every read, so the cache fills with data it will not need again. The count of operations, which is what [[complexity]] analysis measures, is identical. The constant factor is not. This is not a trick question; it is the ordinary reason performance work exists, and it is why a complexity estimate is a first filter rather than a verdict.',
            },
            {
              heading: 'Files, permissions and the encryption question',
              body:
                'A file is an abstraction too. The disk stores blocks, not documents, and the file system keeps a map from names to blocks. Permissions are a second layer, deciding which user may read or write. Neither layer is security on its own. A stolen laptop gives an attacker the disk, and permissions are enforced by the operating system that is no longer in charge. That is the case for [[encryption]] at rest: the data is scrambled with a key, so removing the disk does not expose the contents. Full-disk encryption protects a powered-off machine. It does nothing while the machine is running and logged in, which is why an attacker who can run code on a live system does not need to break the encryption. Security is a property of the whole arrangement, not of one feature.',
            },
            {
              heading: 'The mistake: abstraction means the details do not matter',
              body:
                'Abstractions hide detail until the detail becomes the problem, and then it arrives all at once. A program that works on a developer\'s laptop and fails under load is usually meeting a limit the abstraction hid: the number of open files, the size of a queue, the cost of a page fault. This is sometimes called a leaky abstraction, and the phrase is useful because it names the failure mode rather than blaming the programmer. The practical response is to know which layer you are relying on and what it costs. You do not need to write a scheduler to use one, but you do need to know that a blocking disk read on the main thread will freeze the interface, because the operating system will schedule something else while your program waits.',
            },
            {
              heading: 'What is still argued',
              body:
                'Two arguments are live. The first is about where the operating system should end and the application should begin. A browser now runs a sandbox, a scheduler and a file system of its own, and a container pretends to be a machine. Each move blurs the boundary, and the security model has to be rebuilt each time. The second is about verification. Most operating system kernels are too large to prove correct, and the parts that have been formally verified are small. seL4, a microkernel, has a machine-checked proof of functional correctness, and it is a milestone precisely because the rest of the field cannot do that yet. Whether the future is a small verified core with everything else outside it, or a large conventional kernel with careful testing, is a genuine disagreement among people who build both.',
            },
          ],
          connections: [
            'The computer science deep read covers algorithms from the other side: how to measure them rather than how to run them.',
            'Physics explains why memory and disk have the latencies they do: distance and the speed of signals set the floor.',
            'The mathematics lesson on proof is the same idea the seL4 kernel uses, applied to software instead of numbers.',
          ],
          uncertainty:
            'How to make a large kernel provably correct is unsolved. The boundary between operating system and application is moving, and the security consequences of that move are not fully understood.',
          career:
            'Systems programming, site reliability, security engineering and performance work all depend on the layer this lesson describes, even when the job title never mentions it.',
          sources: [
            {
              label: 'Wikipedia, Virtual memory (paging and page faults)',
              url: 'https://en.wikipedia.org/wiki/Virtual_memory',
            },
            {
              label: 'Wikipedia, CPU cache (the memory hierarchy and its latencies)',
              url: 'https://en.wikipedia.org/wiki/CPU_cache',
            },
            {
              label: 'Wikipedia, seL4 (the formally verified microkernel)',
              url: 'https://en.wikipedia.org/wiki/SeL4',
            },
          ],
        },
      ],
    },
  ],
};
