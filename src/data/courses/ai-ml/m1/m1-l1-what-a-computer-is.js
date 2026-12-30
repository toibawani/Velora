const LESSON = {
  id: 'm1-l1',
  moduleId: 'm1',
  order: 1,
  title: 'What a computer is',
  summary:
    'Hardware, software, bits, memory hierarchy, the CPU fetch-decode-execute loop, and why GPUs run modern AI.',
  readMinutes: 14,
  keywords: [
    'hardware',
    'software',
    'transistor',
    'bit',
    'byte',
    'binary',
    'utf8',
    'cpu',
    'core',
    'clock cycle',
    'register',
    'alu',
    'cache',
    'ram',
    'storage',
    'ssd',
    'instruction set',
    'machine code',
    'operating system',
    'process',
    'gpu',
    'von neumann bottleneck',
    'bus',
  ],
  overview:
    'By the end of this lesson you will be able to trace what physically happens when you open a program, explain why RAM and an SSD are both needed, estimate the memory footprint of a dataset or AI model in bytes, and understand why GPUs outperform CPUs on neural networks.',
  sections: [
    {
      id: 'no-magic',
      heading: 'A computer is not smart — it is fast and obedient',
      paragraphs: [
        'People often talk about computers as if they understand words, pictures, or goals. Physically, a computer understands nothing. It is a piece of [[hardware]] made mostly of silicon chips containing billions of microscopic switches called [[transistors|transistor]]. Each switch only knows two electrical conditions: low voltage (which we label `0`) and high voltage (which we label `1`).',
        'That single choice — `0` or `1` — is called a [[bit]]. On its own, a bit can only say yes or no, on or off. Group 8 bits together and you get a [[byte]], which can form 256 distinct patterns (from `00000000` to `11111111`). Using agreed-upon conventions, those exact same patterns can represent numbers, text characters, pixels in a photo, audio waves, or the numbers inside an AI model.',
        'What makes the same physical machine behave like a spreadsheet at 9 a.m., a music player at noon, and a neural network trainer at night is [[software]]: sequences of instructions stored as bits. Change the instructions loaded into the machine, and you change what the machine does without rewiring a single [[transistor]].',
      ],
      callout: {
        kind: 'mental-model',
        title: 'Mental model: the same switches, different meanings',
        body: 'The byte `01000001` does not inherently mean “the letter A”. If a text editor reads it using ASCII / UTF-8, it draws `A`. If a calculator reads it as an unsigned integer, it means `65`. If a colour channel reads it, it means a dark shade of red (65 out of 255). Meaning always comes from the [[program]] interpreting the bits, never from the bits themselves.',
      },
    },
    {
      id: 'binary-numbers-text',
      heading: 'How bits represent numbers and text',
      paragraphs: [
        'In everyday decimal (base 10), every column moving left is worth ten times more: ones, tens, hundreds, thousands. In [[binary]] (base 2), every column moving left is worth twice as much: `1`, `2`, `4`, `8`, `16`, `32`, `64`, `128`. So the 8-bit pattern `01000001` is `64 + 1 = 65`.',
        'To represent human text, the world standardised on [[UTF-8|utf8]]. Plain English letters, digits, and punctuation take 1 byte each (`A` is 65, `a` is 97, `0` is 48). Scripts like Arabic, Devanagari, Greek, or Chinese take 2 to 3 bytes per character, and emoji take 4 bytes. Whenever an AI language model reads a document, the very first thing that enters the machine is a sequence of bytes decoded from text.',
      ],
      table: {
        caption: 'Everyday units of digital storage (decimal SI vs binary IEC)',
        headers: ['Unit', 'Exact size', 'What roughly fits in it'],
        rows: [
          ['1 byte (B)', '8 bits', 'One plain English letter (e.g. "A")'],
          ['1 kilobyte (KB)', '1,000 B (1 KiB = 1,024 B)', 'Half a page of plain text'],
          ['1 megabyte (MB)', '1,000,000 B (~1,000 KB)', 'One compressed photo or short novel'],
          ['1 gigabyte (GB)', '1,000,000,000 B', 'A 30-minute HD video or 250M 4-byte AI weights'],
          ['1 terabyte (TB)', '1,000 GB', 'A full laptop SSD or large training dataset'],
        ],
      },
    },
    {
      id: 'memory-hierarchy',
      heading: 'Why your computer has three kinds of memory',
      paragraphs: [
        'A common beginner question is: “If my laptop has a 512 GB [[SSD|ssd]], why does it also need 16 GB of [[RAM|ram]] and a few megabytes of [[cache]]?” The answer is physics and cost. You can make memory **huge and cheap**, or you can make it **tiny and blazing fast**, but current electronics cannot easily give you both in the same chip.',
        'Your [[storage]] (SSD or older spinning hard drive) is non-volatile: it keeps bits even when the battery dies. That is where Python, your code files, photos, and datasets sit permanently. But reading from an SSD takes tens of microseconds — an eternity for a modern processor.',
        'When you open a program, the [[operating system]] copies the active parts of it from storage into [[RAM|ram]]. RAM is hundreds of times faster than an SSD, so the processor can work comfortably there — at the cost of losing everything in RAM the moment power is cut (which is why unsaved documents vanish during a crash).',
        'Even RAM is too slow to keep up with a 3 GHz [[CPU|cpu]], so chip designers place tiny pockets of ultra-fast [[cache]] right on the processor silicon itself (L1, L2, and L3 cache). Think of the whole system like a chef’s kitchen: L1 cache is the cutting board in front of your hands, RAM is the kitchen counter behind you, and the SSD is the pantry down the hallway.',
      ],
      table: {
        caption: 'Approximate access speed and role of each memory tier (typical modern laptop)',
        headers: ['Tier', 'Typical size', 'Typical latency', 'Human-scale analogy (if 1 CPU cycle = 1 sec)'],
        rows: [
          ['CPU Register', '< 1 KB', '~0.3 ns (1 cycle)', '1 second (already in your hand)'],
          ['L1 Cache', '32–128 KB / core', '~1 ns (~4 cycles)', '4 seconds (on the cutting board)'],
          ['L2 / L3 Cache', '1–64 MB', '~4–15 ns (~12–50 cycles)', '15–50 seconds (across the table)'],
          ['RAM', '8–64 GB', '~50–100 ns (~150–300 cycles)', '3–5 minutes (walking to the shelf)'],
          ['NVMe SSD', '256 GB–4 TB', '~20–100 µs (tens of thousands of cycles)', 'A full day or more (trip across town)'],
        ],
      },
      callout: {
        kind: 'key-idea',
        title: 'Why this matters for AI/ML later',
        body: 'In machine learning, your model’s weights and training batches must fit inside fast memory (RAM or GPU memory). A 7-billion-parameter language model stored in 2 bytes per number needs ~14 GB just to sit still — before any intermediate math! That single hardware fact explains why people care about quantisation, batch sizes, and GPU VRAM.',
      },
    },
    {
      id: 'fetch-decode-execute',
      heading: 'Inside the CPU: the fetch–decode–execute cycle',
      paragraphs: [
        'At the centre of the computer is the [[CPU|cpu]], which contains one or more independent engines called [[cores|core]]. Each core has a tiny set of scratchpad slots called [[registers|register]] and an arithmetic circuit called the [[ALU|alu]] (Arithmetic Logic Unit) that can add, subtract, compare, and combine bits.',
        'A CPU only knows a fixed vocabulary of primitive commands called its [[instruction set]] (for example, x86-64 on most Intel/AMD laptops or ARM on Apple Silicon and phones). Programs translated into raw binary commands from that vocabulary are called [[machine code]].',
        'Every time the CPU ticks forward one [[clock cycle]], each core runs variations of the same tiny loop: **Fetch** the next instruction from memory into the core, **Decode** what operation and registers it asks for, **Execute** it (for instance, add register A and register B inside the [[alu|ALU]]), and **Store** the result back. At 3 GHz, a single core repeats this rhythm billions of times every second.',
        'Because the CPU and RAM sit on separate chips joined by a shared [[memory bus|bus]], the processor often wastes cycles waiting for data to arrive from RAM. Computer scientists call this the [[von neumann bottleneck]]. Much of modern hardware design — big caches, prefetchers, and specialised AI chips — exists specifically to feed the arithmetic units without starving them.',
      ],
    },
    {
      id: 'os-and-gpu',
      heading: 'The operating system, processes, and why GPUs power AI',
      paragraphs: [
        'On a real laptop, dozens of programs appear to run simultaneously: your browser, music player, terminal, and Python script. The [[operating system]] (Linux, macOS, or Windows) makes that illusion safe. It launches each running program as an isolated [[process]] with its own private view of memory, switches CPU cores rapidly between processes, and handles files, networking, and keyboards so every app does not have to reinvent hardware control.',
        'A [[CPU|cpu]] typically has 4 to 16 very smart, flexible cores optimised to finish one complicated chain of decisions as fast as possible. A [[GPU|gpu]] flips that design upside down: it packs thousands of simpler cores built to do the exact same simple calculation on huge grids of numbers in parallel.',
        'When you render a 3D video game frame, you run nearly identical math on millions of pixels at once. When you train a neural network, you run nearly identical multiply-and-add math on millions of weights and data values at once. That coincidence is why GPUs — originally sold to gamers — became the engine of modern artificial intelligence.',
      ],
      code: {
        title: 'Inspecting real bytes and hardware facts from Python',
        language: 'python',
        code: `import os

word = "AI"
raw_bytes = word.encode("utf-8")

print("Text:", word)
print("Bytes (decimal):", list(raw_bytes))
print("Bytes (binary):", [format(b, "08b") for b in raw_bytes])
print("CPU cores visible to OS:", os.cpu_count())`,
        output: `Text: AI
Bytes (decimal): [65, 73]
Bytes (binary): ['01000001', '01001001']
CPU cores visible to OS: 8`,
        explanation:
          'Every character turns into concrete bytes (`A` = 65 = `01000001`, `I` = 73 = `01001001`). Your exact CPU core count will match the hardware you run this on.',
      },
    },
  ],
  workedExamples: [
    {
      title: 'How much RAM does an AI model need just to load?',
      prompt:
        'Suppose a neural network has 7,000,000,000 (7 billion) parameters (weights). Each weight is stored as a 32-bit float (4 bytes). How many gigabytes of memory does it need just to sit in memory — and what happens if we compress each weight to 16 bits (2 bytes)?',
      steps: [
        {
          label: 'Convert bits per weight to bytes',
          explanation:
            'There are 8 bits in 1 byte. So 32 bits ÷ 8 = 4 bytes per weight. For 16-bit weights, 16 bits ÷ 8 = 2 bytes per weight.',
        },
        {
          label: 'Multiply by the number of parameters',
          explanation:
            '7,000,000,000 × 4 bytes = 28,000,000,000 bytes (28 GB in decimal units, or about 26.1 GiB in binary units where 1 GiB = 1,024³ bytes).',
        },
        {
          label: 'Recompute for 16-bit weights',
          explanation:
            '7,000,000,000 × 2 bytes = 14,000,000,000 bytes (14 GB). Halving the precision cuts memory usage in half — which is why laptops with 16 GB or 24 GB of memory can run 7B models in 16-bit or 4-bit formats, whereas 32-bit floats would exceed 16 GB and crash or spill painfully to SSD.',
        },
      ],
      takeaway:
        'You do not need magic intuition to reason about AI hardware requirements: parameters × bytes per parameter immediately tells you the floor before activations and working memory are even added.',
    },
    {
      title: 'Decoding a binary byte by hand',
      prompt: 'What decimal number does the 8-bit binary pattern `00101101` represent?',
      steps: [
        {
          label: 'Write the place values above the 8 bits',
          explanation: 'From left to right, the 8 column values are: 128, 64, 32, 16, 8, 4, 2, 1.',
        },
        {
          label: 'Keep only the columns where the bit is 1',
          explanation: 'In `00101101`, the 1s sit under 32, 8, 4, and 1. The 0s sit under 128, 64, 16, and 2.',
        },
        {
          label: 'Sum the active columns',
          explanation: '32 + 8 + 4 + 1 = 45. In ASCII/UTF-8, byte 45 represents the hyphen character `-`.',
        },
      ],
      takeaway:
        'Every number inside a computer is built the exact same way — just powers of 2 switched on or off.',
    },
  ],
  codeLab: {
    title: 'Memory & Binary Explorer',
    filename: 'hardware_explorer.py',
    language: 'python',
    description:
      'Run this script to inspect how Python encodes text in UTF-8, converts decimal numbers to binary, and calculates the memory footprint of datasets and neural network weights.',
    code: `# hardware_explorer.py
# Inspect bytes, binary, and AI model memory footprints.

def estimate_model_gb(num_params, bits_per_param):
    bytes_per_param = bits_per_param / 8
    total_bytes = num_params * bytes_per_param
    return total_bytes / (1024 ** 3)  # GiB (binary gigabytes)

# 1. Text to UTF-8 bytes
samples = ["A", "AI", "नमस्ते"]
print("=== UTF-8 Byte Encoding ===")
for text in samples:
    encoded = text.encode("utf-8")
    print(f"{text!r:10} -> {len(encoded):2} bytes -> {list(encoded)}")

# 2. Decimal to 8-bit binary
print("\\n=== Decimal to Binary ===")
for num in [0, 5, 45, 65, 255]:
    print(f"{num:3} in binary is {num:08b}")

# 3. AI Model Memory Table
print("\\n=== 7B Parameter Model Memory (GiB) ===")
for bits in [32, 16, 8, 4]:
    gib = estimate_model_gb(7_000_000_000, bits)
    print(f"{bits:2}-bit ({bits // 8 if bits >= 8 else bits / 8} B/param): {gib:5.2f} GiB")`,
    output: `=== UTF-8 Byte Encoding ===
'A'        ->  1 bytes -> [65]
'AI'       ->  2 bytes -> [65, 73]
'नमस्ते'   -> 18 bytes -> [224, 164, 168, 224, 164, 174, 224, 164, 184, 224, 165, 141, 224, 164, 164, 224, 165, 135]

=== Decimal to Binary ===
  0 in binary is 00000000
  5 in binary is 00000101
 45 in binary is 00101101
 65 in binary is 01000001
255 in binary is 11111111

=== 7B Parameter Model Memory (GiB) ===
32-bit (4 B/param): 26.08 GiB
16-bit (2 B/param): 13.04 GiB
 8-bit (1 B/param):  6.52 GiB
 4-bit (0.5 B/param):  3.26 GiB`,
    experiments: [
      'Change `7_000_000_000` to `70_000_000_000` (a 70B model) and check how many GiB it requires at 4-bit vs 16-bit.',
      'Add your own name in your native script to the `samples` list and see how many UTF-8 bytes it takes compared to English.',
      'Test `num = 42` and verify by hand using powers of 2 (32 + 8 + 2).',
    ],
  },
  commonMistakes: [
    {
      title: 'Confusing RAM with storage (“I have 500 GB free, why did Python say out of memory?”)',
      wrong: 'Assuming a 20 GB dataset will load smoothly because your SSD has 200 GB of free space.',
      right: 'Checking whether the active dataset + model fit inside RAM (e.g. 16 GB) or GPU VRAM, not just SSD space.',
      why: 'Files live on the SSD, but Python/NumPy/PyTorch operate on data loaded into RAM. Out-of-memory (OOM) errors happen when RAM or GPU VRAM fills up — even if your SSD is nearly empty.',
      fix: 'Load large datasets in chunks or streaming batches instead of reading the entire file into RAM at once.',
    },
    {
      title: 'Assuming more GHz or more CPU cores always equals faster AI training',
      wrong: 'Comparing a 16-core CPU at 5 GHz to a GPU by clock speed alone.',
      right: 'Matching the processor architecture and memory bandwidth to the workload (matrix math loves thousands of GPU cores).',
      why: 'A CPU core is designed for fast, branching logic; a neural network spends most of its time multiplying huge matrices where massive parallelism and high memory bandwidth dominate.',
      fix: 'Use CPUs for data prep, control logic, and small models; use GPUs (or NPUs/TPUs) for large matrix multiplications and deep learning.',
    },
    {
      title: 'Mixing up bits (b) and bytes (B)',
      wrong: 'Thinking a “100 Mbps” internet connection downloads a 100 MB file in 1 second.',
      right: 'Dividing megabits per second by 8: 100 Mbps ÷ 8 = 12.5 MB/s, so a 100 MB file takes ~8 seconds.',
      why: 'Networks and quantization levels are usually measured in bits (lowercase `b`), while file sizes and RAM are measured in bytes (uppercase `B`, 8 bits each).',
      fix: 'Always check whether the unit is bits or bytes before multiplying or dividing.',
    },
  ],
  exercises: [
    {
      id: 'm1-l1-ex1',
      difficulty: 'Warm-up',
      prompt: 'Convert the 8-bit binary number `01010101` to decimal without running Python. Then verify your answer.',
      hint: 'Add the powers of 2 where the bit is 1: 64, 16, 4, and 1.',
      solution: 'The active bits sit at 64 + 16 + 4 + 1 = 85. In ASCII/UTF-8, byte 85 is the uppercase letter `U`.',
      solutionCode: `print(int("01010101", 2), chr(85))  # 85 U`,
    },
    {
      id: 'm1-l1-ex2',
      difficulty: 'Practice',
      prompt:
        'A grayscale image is 28 × 28 pixels (like the classic MNIST handwritten-digit dataset). Each pixel is 1 byte (0 = black to 255 = white). How many megabytes (decimal, 1,000,000 bytes) does a dataset of 60,000 such images take uncompressed?',
      hint: 'First compute bytes per image (28 × 28), then multiply by 60,000, then divide by 1,000,000.',
      solution:
        'One image = 28 × 28 = 784 bytes. 60,000 images = 47,040,000 bytes = 47.04 MB uncompressed — tiny enough to fit comfortably in laptop RAM.',
      solutionCode: `bytes_per_image = 28 * 28
total_bytes = bytes_per_image * 60_000
print(f"{total_bytes / 1_000_000:.2f} MB")  # 47.04 MB`,
    },
    {
      id: 'm1-l1-ex3',
      difficulty: 'Stretch',
      prompt:
        'Estimate the uncompressed memory required for 10,000 RGB colour images of size 224 × 224 pixels, where each pixel stores 3 colour channels (Red, Green, Blue) and each channel is 1 byte. Why does this explain why deep learning loads images in small batches instead of all at once?',
      hint: 'Pixels per image × 3 bytes/pixel × 10,000 images. Remember training also converts them to 4-byte floats!',
      solution:
        'As 1-byte integers: 224 × 224 × 3 = 150,528 bytes per image → ~1.51 GB for 10,000 images. Once converted to 32-bit floats (4 bytes per channel) for a neural network, that balloons 4× to ~6.02 GB — and real datasets like ImageNet have over 1.2 million images (~720 GB in float32!), which is why streaming batches from SSD is mandatory.',
      solutionCode: `uint8_gb = (224 * 224 * 3 * 10_000) / 1e9
float32_gb = uint8_gb * 4
print(f"uint8: {uint8_gb:.2f} GB, float32: {float32_gb:.2f} GB")`,
    },
  ],
  quiz: [
    {
      id: 'm1-l1-q1',
      question: 'Which statement accurately distinguishes RAM from an SSD?',
      options: [
        'RAM stores files permanently when power is off, while an SSD holds running programs temporarily.',
        'RAM is far faster than an SSD and holds active running programs and data, but loses its contents when power is cut.',
        'RAM and an SSD run at the same speed; RAM just uses less electricity.',
        'An SSD is built directly inside the CPU core for 1-cycle arithmetic.',
      ],
      answerIndex: 1,
      explanation:
        'RAM is volatile working memory: fast enough for active programs, cleared when power goes off. The SSD is non-volatile persistent storage for long-term files.',
    },
    {
      id: 'm1-l1-q2',
      question: 'How many distinct patterns can be formed by 1 byte (8 bits)?',
      options: ['8', '16', '128', '256'],
      answerIndex: 3,
      explanation: 'Each bit has 2 choices, so 8 bits give 2^8 = 256 possible patterns (representing 0 through 255).',
    },
    {
      id: 'm1-l1-q3',
      question: 'What is the main reason GPUs became essential for training large neural networks?',
      options: [
        'Each GPU core runs at a much higher clock speed than a CPU core.',
        'GPUs do not need RAM or a memory bus.',
        'GPUs pack thousands of simpler cores built to execute the same math across massive grids of numbers in parallel.',
        'GPUs execute Python source code directly without an interpreter.',
      ],
      answerIndex: 2,
      explanation:
        'Neural networks rely heavily on giant matrix multiplications where millions of simple multiply-and-add operations can run simultaneously — exactly what GPU hardware excels at.',
    },
    {
      id: 'm1-l1-q4',
      question: 'Roughly how much memory does a 2-billion-parameter model need just to store its weights in 16-bit precision (2 bytes per parameter)?',
      options: ['~2 GB', '~4 GB', '~8 GB', '~16 GB'],
      answerIndex: 1,
      explanation: '2,000,000,000 parameters × 2 bytes/parameter = 4,000,000,000 bytes (4 GB decimal, or ~3.73 GiB binary).',
    },
    {
      id: 'm1-l1-q5',
      question: 'Why does a CPU need L1, L2, and L3 caches instead of just fetching everything directly from RAM?',
      options: [
        'RAM cannot store numbers smaller than 64 bits.',
        'Fetching from RAM takes hundreds of CPU cycles, so tiny on-chip caches keep recently used data close and prevent the CPU from idling.',
        'Caches preserve data when the laptop battery dies.',
        'The operating system only allows caches to run machine code.',
      ],
      answerIndex: 1,
      explanation:
        'Because of the Von Neumann bottleneck, RAM latency is orders of magnitude slower than CPU clock cycles. Caches store hot copies of memory right beside the execution units.',
    },
  ],
};

export default LESSON;
