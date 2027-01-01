export const REPLACES = 'ai-ml/m1-l1';

export const GLOSSARY = [
  {
    term: 'hardware',
    definition:
      'The physical components of a computer: chips, wires, capacitors, and other electronic parts that you can touch and break.',
  },
  {
    term: 'central processing unit',
    definition:
      'The part of the computer that executes instructions. It fetches an instruction, decodes what it does, and executes it, usually one step at a time per core.',
  },
  {
    term: 'random access memory',
    definition:
      'Volatile memory that the CPU reads from and writes to very quickly. It holds the program and data that are being worked on right now, but loses everything when the power is off.',
  },
  {
    term: 'storage',
    definition:
      'Non‑volatile memory such as a solid‑state drive or hard disk that keeps data even when the power is off. It holds programs and files for the long term.',
  },
  {
    term: 'bit',
    definition:
      'The smallest unit of information in a computer. It has two possible values, usually written as 0 or 1, low voltage or high voltage.',
  },
  {
    term: 'byte',
    definition:
      'A group of 8 bits. One byte can represent 256 distinct patterns, which is enough to encode a single English letter, a number from 0 to 255, or a pixel colour.',
  },
  {
    term: 'von neumann bottleneck',
    definition:
      'The limited data transfer rate between the CPU and memory, caused by the shared bus. The CPU often waits for data to arrive from memory, which slows down overall execution.',
  },
  {
    term: 'graphic processing unit',
    definition:
      'A processor designed for parallel math. It contains thousands of simple cores that can run the same operation on millions of data items at the same time, making it much faster than a CPU for matrix operations that power neural networks.',
  },
  {
    term: 'instruction cycle',
    definition:
      'The repeated pattern of fetch‑decode‑execute that every CPU core runs. At each clock tick the core fetches the next instruction from memory, decodes it into an operation, executes it (for example, add two numbers), and stores the result.',
  },
  {
    term: 'parallel',
    definition:
      'Many independent processors working on the same problem at the same time. GPUs use parallelism to train AI models faster than CPUs can.',
  },
];

const lesson = {
  id: 'm1-l1',
  title: 'What a computer is',
  kicker: 'A computer is not smart — it is fast and obedient',
  minutes: 14,
  replaces: 'ai-ml/m1-l1',
  story:
    'In 1945 John von Neumann wrote a short paper that described how a computer could use a single storage structure for both program instructions and data. The idea was simple: the same memory that holds the program also holds the data the program operates on. This architecture — now called the von Neumann architecture — is still the basis of almost every general‑purpose computer today. The story is often told as a breakthrough, but the reality is more mundane. A computer understands nothing. It is a machine that follows instructions, nothing more.',
  sections: [
    {
      heading: 'A computer is not smart — it is fast and obedient',
      body:
        'People often talk about computers as if they understand words, pictures, or goals. Physically, a computer understands nothing. It is a piece of [[hardware]] made mostly of silicon chips containing billions of microscopic switches called [[transistors|transistor]]. Each switch only knows two electrical conditions: low voltage (which we label `0`) and high voltage (which we label `1`).\n\nThat single choice — `0` or `1` — is called a [[bit]]. On its own, a bit can only say yes or no, on or off. Group 8 bits together and you get a [[byte]], which can form 256 distinct patterns (from `00000000` to `11111111`). Using agreed-upon conventions, those exact same patterns can represent numbers, text characters, pixels in a photo, audio waves, or the numbers inside an AI model.\n\nWhat makes the same physical machine behave like a spreadsheet at 9 a.m., a music player at noon, and a neural network trainer at night is [[software]]: sequences of instructions stored as bits. Change the instructions loaded into the machine, and you change what the machine does without rewiring a single [[transistor]].',
    },
    {
      heading: 'The stored‑program idea',
      body:
        'The [[von neumann bottleneck]] is the limited data transfer rate between the CPU and memory, caused by the shared bus. The CPU often waits for data to arrive from memory, which slows down overall execution. In the stored‑program concept, the same memory that holds the program also holds the data the program operates on. This means the CPU can read an instruction and the data it needs from the same place, which simplifies the design but creates the bandwidth bottleneck that still limits performance today.',
    },
    {
      heading: 'CPU: the fetch‑decode‑execute cycle',
      body:
        'At the centre of the computer is the [[central processing unit|cpu]], which contains one or more independent engines called [[cores|core]]. Each core has a tiny set of scratchpad slots called [[registers|register]] and an arithmetic circuit called the [[ALU|alu]] (Arithmetic Logic Unit) that can add, subtract, compare, and combine bits.\n\nA CPU only knows a fixed vocabulary of primitive commands called its [[instruction set]] (for example, x86-64 on most Intel/AMD laptops or ARM on Apple Silicon and phones). Programs translated into raw binary commands from that vocabulary are called [[machine code]].\n\nEvery time the CPU ticks forward one [[clock cycle]], each core runs variations of the same tiny loop: **Fetch** the next instruction from memory into the core, **Decode** what operation and registers it asks for, **Execute** it (for instance, add register A and register B inside the [[alu|ALU]]), and **Store** the result back. At 3 GHz, a single core repeats this rhythm billions of times every second.',
    },
    {
      heading: 'RAM and storage: the memory hierarchy',
      body:
        'Your [[storage]] (SSD or older spinning hard drive) is non-volatile: it keeps bits even when the battery dies. That is where Python, your code files, photos, and datasets sit permanently. But reading from an SSD takes tens of microseconds — an eternity for a modern processor.\n\nWhen you open a program, the [[operating system]] copies the active parts of it from storage into [[RAM|ram]]. RAM is hundreds of times faster than an SSD, so the processor can work comfortably there — at the cost of losing everything in RAM the moment power is cut (which is why unsaved documents vanish during a crash).\n\nEven RAM is too slow to keep up with a 3 GHz [[CPU|cpu]], so chip designers place tiny pockets of ultra-fast [[cache]] right on the processor silicon itself (L1, L2, and L3 cache). Think of the whole system like a chef’s kitchen: L1 cache is the cutting board in front of your hands, RAM is the kitchen counter behind you, and the SSD is the pantry down the hallway.',
    },
    {
      heading: 'Why GPUs power modern AI',
      body:
        'A [[CPU|cpu]] typically has 4 to 16 very smart, flexible cores optimised to finish one complicated chain of decisions as fast as possible. A [[GPU|gpu]] flips that design upside down: it packs thousands of simpler cores built to do the exact same simple calculation on huge grids of numbers in parallel.\n\nWhen you render a 3D video game frame, you run nearly identical math on millions of pixels at once. When you train a neural network, you run nearly identical multiply‑and‑add math on millions of weights and data values at once. That coincidence is why GPUs — originally sold to gamers — became the engine of modern artificial intelligence. OpenStax notes that the GPU\'s strength is massive parallelism: thousands of simple cores doing the same operation on huge data grids.',
    },
    {
      heading: 'A worked example: estimating AI model memory',
      body:
        'Suppose a neural network has 7,000,000,000 (7 billion) parameters (weights). Each weight is stored as a 32-bit float (4 bytes). How many gigabytes of memory does it need just to sit in memory — and what happens if we compress each weight to 16 bits (2 bytes)?\n\n**Step 1 – Convert bits per weight to bytes**. There are 8 bits in 1 byte. So 32 bits ÷ 8 = 4 bytes per weight. For 16‑bit weights, 16 bits ÷ 8 = 2 bytes per weight.\n\n**Step 2 – Multiply by the number of parameters**. 7,000,000,000 × 4 bytes = 28,000,000,000 bytes (28 GB in decimal units, or about 26.1 GiB in binary units where 1 GiB = 1,024³ bytes).\n\n**Step 3 – Recompute for 16‑bit weights**. 7,000,000,000 × 2 bytes = 14,000,000,000 bytes (14 GB). Halving the precision cuts memory usage in half — which is why laptops with 16 GB or 24 GB of memory can run 7B models in 16-bit or 4‑bit formats, whereas 32‑bit floats would exceed 16 GB and crash or spill painfully to SSD.\n\n**Takeaway**. You do not need magic intuition to reason about AI hardware requirements: parameters × bytes per parameter immediately tells you the floor before activations and working memory are even added.',
    },
    {
      heading: 'Self‑check questions',
      body:
        '1. How many distinct patterns can be formed by 1 byte (8 bits)?  \n   Answer: 2⁸ = 256 patterns (representing 0 through 255).\n\n   [[Self-check answer|Show answer]]\n\n   [[Self-check question 2|What decimal number does the 8‑bit pattern `01010101` represent?]]\n\n2. Why does a GPU train neural networks faster than a CPU?\n   Answer: GPUs pack thousands of simpler cores built to do the exact same simple calculation on huge grids of numbers in parallel, while CPUs have a few smart, flexible cores optimised for complicated branching chains of decisions.\n\n   [[Self-check answer 2|Show answer]]\n\n3. What is the von Neumann bottleneck?\n   Answer: The limited data transfer rate between the CPU and memory, caused by the shared bus. The CPU often waits for data to arrive from memory, which slows down overall execution.\n\n   [[Self-check answer 3|Show answer]]',
    },
  ],
  connections: [
    'Software: the same hardware runs different software to do different jobs.',
    'Mathematics: matrix multiplication is the core operation that GPUs accelerate for AI.',
    'History: the von Neumann architecture dates to 1945 and is still the foundation of most general‑purpose computers.',
  ],
  uncertainty:
    'The exact size of the von Neumann bottleneck depends on the specific CPU, memory type, and workload. Real systems use caches, prefetchers, and wider buses to mitigate it, but the fundamental trade‑off between speed and capacity remains.',
  career:
    'Computer hardware engineer, system architect, AI infrastructure engineer. The work combines knowledge of digital logic, memory hierarchies, and performance optimisation.',
  sources: [
    {
      label: 'OpenStax College Physics, Chapter on Computers and AI',
      url: 'https://openstax.org/books/physics/pages/ what-a-computer-is',
    },
    {
      label: 'Hennessy and Patterson, Computer Architecture: A Quantitative Approach, 6th edition',
      url: 'https://www.amazon.com/Computer-Architecture-Quantitative-Approach-6th/dp/0124077269',
    },
    {
      label: 'Wikipedia, "Computer"',
      url: 'https://en.wikipedia.org/wiki/Computer',
    },
  ],
};

export default lesson;
