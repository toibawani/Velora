/**
 * Course inline glossary.
 *
 * Every difficult word used in the structured courses is defined here in plain,
 * accurate English so readers can tap any dotted term directly inside a lesson
 * and understand it without leaving the page.
 *
 * Kept separate from the older subject glossaries (black holes, philosophy,
 * history, CS, humanities) so we never trigger cross-glossary collision tests.
 * CourseText checks this map first and falls back to the global GlossaryTerm
 * lookup when a course borrows a term defined elsewhere.
 */

export const COURSE_GLOSSARY = {
  // --- Hardware & Computer Architecture (AI/ML M1 L1) ---
  cpu: {
    term: 'CPU (Central Processing Unit)',
    definition:
      'The chip that actually executes your program’s instructions — fetching numbers from memory, doing arithmetic or comparisons on them, and writing results back. Modern CPUs have multiple cores, each running billions of simple cycles per second.',
    see: 'clock cycle',
  },
  core: {
    term: 'CPU core',
    definition:
      'An independent instruction-running engine inside a single CPU chip. A 4-core CPU can genuinely work on four separate threads of instructions at the same moment instead of taking turns on one.',
    see: 'cpu',
  },
  'clock cycle': {
    term: 'Clock cycle',
    definition:
      'One tick of the CPU’s internal metronome. At 3 GHz, that metronome ticks 3 billion times per second; simple operations take one or a few ticks, while fetching data from RAM can cost hundreds of ticks.',
  },
  transistor: {
    term: 'Transistor',
    definition:
      'A microscopic electronic switch controlled by voltage rather than a finger. A modern laptop chip packs tens of billions of them; wiring them together turns tiny voltages into logic gates, arithmetic, and memory.',
  },
  bit: {
    term: 'Bit',
    definition:
      'The smallest unit of digital information: a single choice between two states, written 0 or 1 (physically a low or high voltage). Everything inside a computer — text, photos, neural network weights — is ultimately a long sequence of bits.',
    see: 'byte',
  },
  byte: {
    term: 'Byte',
    definition:
      'A group of 8 bits, which can represent 256 different patterns (from 0 to 255). A single plain English letter takes 1 byte in ASCII, and a typical single-precision neural network weight takes 4 bytes.',
    see: 'bit',
  },
  binary: {
    term: 'Binary',
    definition:
      'A base-2 numbering system that only uses the digits 0 and 1. Each column to the left doubles in value (1, 2, 4, 8, 16, ...) instead of multiplying by ten like everyday decimal numbers.',
    see: 'bit',
  },
  ram: {
    term: 'RAM (Random Access Memory)',
    definition:
      'The computer’s fast, temporary workbench where running programs and the data they are actively using live. It is orders of magnitude faster than an SSD, but everything in RAM disappears the instant power is cut.',
    see: 'storage',
  },
  storage: {
    term: 'Persistent storage (SSD / HDD)',
    definition:
      'Where files, programs, and datasets live permanently, even after you shut the computer down. Much larger and cheaper per gigabyte than RAM, but far slower to read and write.',
    see: 'ram',
  },
  ssd: {
    term: 'SSD (Solid-State Drive)',
    definition:
      'Modern persistent storage that saves data as trapped electric charges in flash memory chips with no moving parts. Much faster than older spinning hard drives (HDDs), though still tens of times slower than RAM.',
    see: 'storage',
  },
  cache: {
    term: 'CPU cache',
    definition:
      'A tiny, ultra-fast memory built right onto the CPU chip (in layers called L1, L2, L3) that holds copies of recently used bytes from RAM. Reading from L1 cache takes about 1 nanosecond; reading from RAM takes closer to 50–100 nanoseconds.',
    see: 'ram',
  },
  'instruction set': {
    term: 'Instruction set (ISA)',
    definition:
      'The exact list of primitive machine commands a CPU knows how to execute — things like “add these two registers”, “load a byte from this address”, or “jump here if the result was zero”. x86-64 and ARM are two common instruction sets.',
    see: 'machine code',
  },
  'machine code': {
    term: 'Machine code',
    definition:
      'Raw binary instructions written directly in the CPU’s own instruction set. Humans almost never type it by hand; compilers and interpreters translate human-readable languages into machine code.',
    see: 'instruction set',
  },
  register: {
    term: 'Register',
    definition:
      'One of a tiny handful of ultra-fast storage slots directly inside a CPU core — typically holding a single 64-bit number. Before a CPU can add two numbers from RAM, it must first load them into registers.',
    see: 'cpu',
  },
  alu: {
    term: 'ALU (Arithmetic Logic Unit)',
    definition:
      'The circuit inside a CPU core that actually performs arithmetic (add, subtract) and logic (AND, OR, compare). Everything higher-level in software eventually boils down to values flowing through the ALU.',
    see: 'cpu',
  },
  'operating system': {
    term: 'Operating system (OS)',
    definition:
      'The master software layer (Linux, macOS, Windows) that sits between hardware and your apps. It decides which program gets CPU time, isolates each program’s memory, and manages files, screens, and networks safely.',
    see: 'process',
  },
  process: {
    term: 'Process',
    definition:
      'A running instance of a program, given its own private virtual memory space and resources by the operating system. Opening two browser windows or running two Python scripts creates separate processes so one cannot accidentally scribble over the other’s variables.',
    see: 'operating system',
  },
  hardware: {
    term: 'Hardware',
    definition:
      'The physical objects you can touch: CPU, RAM sticks, SSD, motherboard, battery, GPU, keyboard. Hardware provides the physical capability; software supplies the instructions telling it what to do.',
    see: 'software',
  },
  software: {
    term: 'Software',
    definition:
      'Instructions and data stored as bits that tell hardware what to do. The exact same laptop hardware becomes a video editor, a code editor, or a chess engine depending purely on the software loaded into RAM.',
    see: 'hardware',
  },
  program: {
    term: 'Program',
    definition:
      'A finite, exact sequence of instructions stored on disk that solves a task when executed. A recipe written for a human leaves room for judgment; a program has to be unambiguous down to every edge case.',
    see: 'software',
  },
  instruction: {
    term: 'Instruction',
    definition:
      'A single step a CPU can execute directly — such as adding two numbers, comparing them, or jumping to a different line of machine code. A Python line like x = a + b typically turns into many machine instructions.',
    see: 'machine code',
  },
  gpu: {
    term: 'GPU (Graphics Processing Unit)',
    definition:
      'A processor packed with thousands of simpler cores built to do the same math across huge grids of numbers at once. Designed for drawing pixels on screens, it turned out to be ideal for training neural networks because AI models are mostly giant matrix multiplications.',
    see: 'cpu',
  },
  'von neumann bottleneck': {
    term: 'Von Neumann bottleneck',
    definition:
      'The speed limit caused by the CPU and memory being separate parts connected by a shared wire (bus). Even a blazing-fast CPU sits idle if it cannot fetch data and instructions from RAM fast enough — which is why caches and GPUs with massive memory bandwidth matter so much in AI.',
    see: 'cache',
  },
  utf8: {
    term: 'UTF-8',
    definition:
      'The standard system for turning characters from almost every human language — plus math symbols and emoji — into sequences of bytes. Common English letters stay 1 byte long, while characters from Hindi, Arabic, or Chinese take 2–4 bytes.',
    see: 'byte',
  },
  bus: {
    term: 'Memory bus',
    definition:
      'The electrical pathways connecting the CPU to RAM and other components. Its width and speed cap how many gigabytes per second can travel between memory and the processor.',
    see: 'von neumann bottleneck',
  },

  // --- Python Basics & Execution (AI/ML M1 L2) ---
  python: {
    term: 'Python',
    definition:
      'A high-level, readable programming language widely used in AI and machine learning because it lets you express ideas concisely while handing the heavy numerical crunching off to fast C/C++/CUDA libraries underneath.',
    see: 'interpreter',
  },
  interpreter: {
    term: 'Interpreter',
    definition:
      'A program that reads and runs your source code step by step without first requiring you to manually compile a standalone machine-code binary. Standard Python (CPython) compiles your .py file into bytecode first, then executes that bytecode inside a virtual machine.',
    see: 'bytecode',
  },
  bytecode: {
    term: 'Bytecode',
    definition:
      'An intermediate, compact set of instructions that sits halfway between readable Python text and raw CPU machine code. CPython compiles your script into bytecode automatically in memory (and caches it in __pycache__) before running it.',
    see: 'interpreter',
  },
  syntax: {
    term: 'Syntax',
    definition:
      'The grammar rules of a programming language — where parentheses, colons, quotes, and indentation are allowed. A syntax error means Python could not even understand the sentence structure of your code before running a single line.',
    see: 'syntax error',
  },
  'syntax error': {
    term: 'SyntaxError',
    definition:
      'An error raised before your program starts running because a line breaks Python’s grammar rules (for example, a missing closing quote or forgotten colon after if). Python refuses to guess what you meant.',
    see: 'runtime error',
  },
  'runtime error': {
    term: 'Runtime error (Exception)',
    definition:
      'An error that happens while valid Python code is actually running — such as dividing by zero (ZeroDivisionError), misspelling a variable name (NameError), or adding text to a number (TypeError).',
    see: 'traceback',
  },
  'logic error': {
    term: 'Logic error',
    definition:
      'The sneakiest kind of bug: Python runs cleanly with zero error messages, yet the answer is wrong because your formula, condition, or assumption does not match the problem you meant to solve.',
    see: 'runtime error',
  },
  traceback: {
    term: 'Traceback',
    definition:
      'The diagnostic report Python prints when an exception crashes a program. Read it from the bottom up: the last line names the error and reason, and the lines above show the exact file, line number, and call path that led there.',
    see: 'runtime error',
  },
  repl: {
    term: 'REPL',
    definition:
      'Stands for Read–Eval–Print Loop — the interactive Python prompt (>>>) where you type one line, Python evaluates it immediately, prints the result, and waits for the next line. Great for quick experiments.',
  },
  terminal: {
    term: 'Terminal (Shell)',
    definition:
      'A text-based window where you run programs directly by typing commands instead of clicking icons. Knowing how to navigate folders and run python3 script.py in a terminal is essential for AI/ML work on local machines and remote servers.',
  },
  string: {
    term: 'String (str)',
    definition:
      'Text data wrapped in quotes, like "hello" or \'AI\'. Even "42" in quotes is a string of two characters, not the number 42 — you cannot do arithmetic on it until you convert it.',
    see: 'integer',
  },
  indentation: {
    term: 'Indentation',
    definition:
      'The leading spaces at the start of a line. Unlike languages that use curly braces { }, Python uses indentation (by convention 4 spaces per level) to define which lines belong inside an if, loop, or function.',
  },
  comment: {
    term: 'Comment',
    definition:
      'Text in your code starting with # that Python completely ignores when running. Good comments explain why a tricky line exists, not what the syntax obviously already says.',
  },
  argument: {
    term: 'Argument',
    definition:
      'An actual value you pass into a function when you call it. In print("Hello"), the string "Hello" is the argument handed to the print function.',
    see: 'parameter',
  },
  parameter: {
    term: 'Parameter',
    definition:
      'The named placeholder inside a function’s definition that waits to receive an argument when the function is called. In def greet(name):, name is the parameter; in greet("Amina"), "Amina" is the argument.',
    see: 'argument',
  },
  stdout: {
    term: 'Standard output (stdout)',
    definition:
      'The default text stream a program writes normal output to — usually your terminal screen. Python’s print() writes to stdout, which is why terminal tools can redirect it into files or pipe it into other programs.',
  },
  stderr: {
    term: 'Standard error (stderr)',
    definition:
      'A separate text stream reserved for error messages and tracebacks, kept apart from normal program output so diagnostic errors do not silently corrupt your saved data files.',
    see: 'stdout',
  },

  // --- Variables & Types (AI/ML M1 L3) ---
  variable: {
    term: 'Variable',
    definition:
      'A human-readable name bound (like a sticky-note label) to an object living in memory. In Python, assigning x = 10 does not carve out a fixed-size box called x; it attaches the label x to the integer object 10.',
    see: 'object',
  },
  object: {
    term: 'Object',
    definition:
      'Any value stored in Python’s memory, complete with its own data, type, and identity (memory address). Even simple numbers like 42 and functions are objects in Python.',
    see: 'reference',
  },
  reference: {
    term: 'Reference',
    definition:
      'The link from a variable name (or list slot) to the object it points to in memory. If two variables reference the same list, mutating that list through one name changes what the other name sees too.',
    see: 'mutability',
  },
  'dynamic typing': {
    term: 'Dynamic typing',
    definition:
      'A language rule where types belong to values (objects), not to variable names. You can bind x = 5 and later x = "five" without declaring a type first — flexible, though it means type mistakes only show up at runtime unless checked.',
    see: 'strong typing',
  },
  'strong typing': {
    term: 'Strong typing',
    definition:
      'A language rule that refuses to silently convert incompatible types behind your back. Python is strongly typed: "5" + 3 raises a TypeError instead of guessing whether you meant 8 or "53".',
    see: 'dynamic typing',
  },
  integer: {
    term: 'Integer (int)',
    definition:
      'A whole number with no decimal point, positive, negative, or zero (like -7, 0, 42). Python ints grow arbitrarily large automatically, so they never silently overflow at 32 or 64 bits.',
    see: 'float',
  },
  float: {
    term: 'Floating-point number (float)',
    definition:
      'A number with a fractional part represented in binary scientific notation (like 3.14 or 0.1). Because base-2 cannot represent every base-10 fraction exactly, 0.1 + 0.2 evaluates to 0.30000000000000004.',
    see: 'integer',
  },
  boolean: {
    term: 'Boolean (bool)',
    definition:
      'A truth value with only two possible states: True or False (capitalised in Python). Comparisons like score >= 0.8 evaluate to booleans, which steer every decision inside a program.',
  },
  none: {
    term: 'None',
    definition:
      'Python’s special singleton value representing the deliberate absence of a value — distinct from 0, False, or an empty string "". A function without a return statement automatically returns None.',
  },
  list: {
    term: 'List (list)',
    definition:
      'An ordered, mutable sequence of items wrapped in square brackets, like [12, 18, 25]. Items are accessed by zero-based index (nums[0] is 12), and you can append, remove, or replace elements in place.',
    see: 'tuple',
  },
  tuple: {
    term: 'Tuple (tuple)',
    definition:
      'An ordered, immutable sequence wrapped in parentheses, like (1920, 1080). Use a tuple when the group of values represents one fixed record (coordinates, image dimensions, RGB color) that should not be accidentally modified.',
    see: 'list',
  },
  dictionary: {
    term: 'Dictionary (dict)',
    definition:
      'A collection of key → value pairs wrapped in curly braces, like {"name": "Amina", "score": 92}. Built on a hash table, looking up a value by its key stays nearly instant even when the dictionary holds a million entries.',
  },
  set: {
    term: 'Set (set)',
    definition:
      'An unordered collection of unique items, like {"cat", "dog"}. Sets automatically discard duplicates and answer membership checks (“is x in here?”) almost instantaneously.',
    see: 'dictionary',
  },
  mutability: {
    term: 'Mutability',
    definition:
      'Whether an object’s contents can be changed in place after it is created. Lists, dicts, and sets are mutable; ints, floats, strings, and tuples are immutable (operations on them always build a brand-new object).',
    see: 'aliasing',
  },
  aliasing: {
    term: 'Aliasing',
    definition:
      'When two variable names point to the exact same mutable object in memory (b = a with a list). Calling b.append(4) also mutates a because there was only ever one list — a classic source of bugs when preparing ML datasets.',
    see: 'mutability',
  },
  'type casting': {
    term: 'Type casting (Conversion)',
    definition:
      'Explicitly converting a value from one type to another using functions like int("42"), float(5), or str(3.14). Essential when reading CSV files or user input, where everything arrives as strings.',
  },
  truthy: {
    term: 'Truthy and falsy',
    definition:
      'How Python evaluates non-boolean values inside an if or while condition. Empty containers ([], {}, ""), 0, 0.0, and None are falsy (behave like False); almost everything else is truthy (behaves like True).',
    see: 'boolean',
  },
  index: {
    term: 'Zero-based index',
    definition:
      'A position counter starting at 0 rather than 1. The first item of a list is items[0], the second is items[1], and negative index items[-1] reaches the last item from the back.',
  },
  'f-string': {
    term: 'f-string',
    definition:
      'A formatted string prefixed with f, like f"Accuracy: {acc:.2%}". Expressions inside { } are evaluated directly and formatted inline — cleaner, faster, and less error-prone than gluing strings with +.',
  },

  // --- Control Flow (AI/ML M1 L4) ---
  'control flow': {
    term: 'Control flow',
    definition:
      'The order in which a program’s statements execute. Without control flow, code simply runs top-to-bottom once; with conditionals and loops, it can branch, repeat, and stop early based on data.',
  },
  conditional: {
    term: 'Conditional (if / elif / else)',
    definition:
      'A branching statement that tests boolean conditions from top to bottom and executes only the first branch whose condition is True, skipping the rest.',
    see: 'boolean',
  },
  'short-circuit': {
    term: 'Short-circuit evaluation',
    definition:
      'Python’s rule for stopping early in boolean expressions: in A and B, if A is False, B is never evaluated; in A or B, if A is True, B is never evaluated. Useful for safe guards like count > 0 and total / count > 5.',
  },
  iteration: {
    term: 'Iteration',
    definition:
      'Repeating a block of code — once per item in a collection (for loop) or as long as a condition remains True (while loop). One pass through the loop body is called an iteration.',
    see: 'iterable',
  },
  iterable: {
    term: 'Iterable',
    definition:
      'Any Python object you can step through one element at a time in a for loop — such as a list, tuple, string, dict (iterating its keys), set, or range().',
    see: 'iteration',
  },
  loop: {
    term: 'Loop',
    definition:
      'A structure (for or while) that runs the same indented block of code multiple times instead of copying and pasting the block by hand.',
    see: 'iteration',
  },
  'infinite loop': {
    term: 'Infinite loop',
    definition:
      'A while loop whose condition never becomes False (or never hits break), causing the program to spin forever until interrupted (Ctrl+C). Almost always caused by forgetting to update the variable checked in the condition.',
  },
  'off-by-one': {
    term: 'Off-by-one error',
    definition:
      'A bug where a loop or slice stops one step too early or runs one step too far — most often from forgetting that range(0, 5) produces 0, 1, 2, 3, 4 (five numbers, stopping before 5).',
    see: 'index',
  },
  sentinel: {
    term: 'Sentinel value',
    definition:
      'A special value (like "quit", -1, or None) used to signal “stop reading input” or “end of data” inside a loop when you do not know in advance how many items will arrive.',
  },
  'list comprehension': {
    term: 'List comprehension',
    definition:
      'A compact Python syntax for building a new list from an iterable in one readable line, like [x * x for x in nums if x > 0]. Equivalent to an explicit for loop with .append(), just clearer when kept short.',
    see: 'iterable',
  },
  accumulator: {
    term: 'Accumulator pattern',
    definition:
      'A classic loop pattern where a variable starts at a neutral value (like total = 0 or results = []) before the loop and gets updated on every iteration — the foundation of sums, averages, counters, and training loss tracking.',
  },

  // --- Functions (AI/ML M1 L5) ---
  function: {
    term: 'Function',
    definition:
      'A named, reusable block of code defined with def that accepts inputs (parameters), performs a focused job, and optionally hands back a result with return. Good functions let you reason about a piece of logic once and reuse it everywhere.',
    see: 'return value',
  },
  'return value': {
    term: 'Return value',
    definition:
      'The object a function sends back to the line that called it via return. Unlike print() (which only displays text on screen and gives back None), a returned value can be saved in a variable, tested, or fed into another function.',
    see: 'function',
  },
  scope: {
    term: 'Scope',
    definition:
      'The region of code where a variable name exists and can be read. Variables created inside a function live in local scope and vanish when the function finishes; names defined at the top level of a file live in global scope.',
    see: 'legb',
  },
  legb: {
    term: 'LEGB rule',
    definition:
      'The exact order Python searches when resolving a variable name: Local (inside current function), Enclosing (outer nested function), Global (top level of the module), then Built-in (like len, print, sum).',
    see: 'scope',
  },
  'pure function': {
    term: 'Pure function',
    definition:
      'A function whose output depends strictly on its inputs and that causes no side effects (does not mutate global state, modify passed-in lists, or write files). Pure functions are dramatically easier to test, debug, and reason about.',
    see: 'side effect',
  },
  'side effect': {
    term: 'Side effect',
    definition:
      'Any observable change a function makes beyond returning a value — mutating a list argument, printing to the screen, changing a global variable, or saving a file. Sometimes necessary, always worth making explicit.',
    see: 'pure function',
  },
  'call stack': {
    term: 'Call stack',
    definition:
      'The stack of active function calls Python keeps in memory. Calling a function pushes a new frame holding its local variables; returning pops that frame off. A Python traceback literally prints the call stack at the moment of the crash.',
    see: 'traceback',
  },
  'default argument': {
    term: 'Default argument',
    definition:
      'A fallback value given to a parameter in def f(x, lr=0.01):. If the caller omits lr, Python uses 0.01. Never use a mutable object like [] or {} as a default because it is created once and shared across every call.',
    see: 'parameter',
  },
  'keyword argument': {
    term: 'Keyword argument',
    definition:
      'Passing an argument by naming its parameter explicitly, like train(epochs=10, lr=0.001). Keyword arguments can be passed in any order and make function calls self-documenting — huge in ML libraries like PyTorch and scikit-learn.',
    see: 'argument',
  },
  docstring: {
    term: 'Docstring',
    definition:
      'A triple-quoted string placed as the very first statement inside a function (or module) describing what it does, its inputs, and its return value. Tools, editors, and help(my_func) read it directly.',
  },
  'type hint': {
    term: 'Type hint',
    definition:
      'Optional annotations like def mean(values: list[float]) -> float: that document the expected input and output types. Python does not enforce them at runtime, but editors and tools like mypy use them to catch bugs before you run your code.',
    see: 'dynamic typing',
  },
  recursion: {
    term: 'Recursion',
    definition:
      'When a function calls itself on a smaller version of the same problem until it hits a base case that stops the chain. Elegant for trees and nested structures; dangerous without a guaranteed base case because the call stack overflows.',
    see: 'call stack',
  },
  'first-class function': {
    term: 'First-class function',
    definition:
      'In Python, functions are ordinary objects: you can store them in variables, put them in lists or dicts, pass them as arguments to other functions (like sorted(items, key=len)), and return them from functions.',
    see: 'object',
  },
  lambda: {
    term: 'Lambda function',
    definition:
      'A tiny anonymous one-expression function written inline as lambda x: x * 2. Handy for short sorting keys or callbacks; for anything with more than one line or worth naming, prefer a normal def.',
    see: 'first-class function',
  },
  closure: {
    term: 'Closure',
    definition:
      'An inner function that remembers variables from its enclosing outer function even after the outer function has finished returning — how decorators and configurable helper functions work in Python.',
    see: 'scope',
  },
  guard: {
    term: 'Guard clause',
    definition:
      'An early return at the top of a function that handles invalid or edge-case inputs immediately (such as if not values: return None). Keeps the main logic flat and readable instead of deeply nested inside if/else blocks.',
  },
  'unit test': {
    term: 'Assertion / Unit test',
    definition:
      'A small automated check (using assert or pytest) that calls a function with known inputs and verifies the exact output matches expectations. Turning worked examples into assertions catches bugs the instant you refactor.',
  },
};

export const lookupCourseTerm = (term) => {
  const key = String(term || '').trim().toLowerCase();
  if (!key) return undefined;
  return COURSE_GLOSSARY[key];
};
