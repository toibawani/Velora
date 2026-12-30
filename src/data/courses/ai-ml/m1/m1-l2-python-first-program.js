const LESSON = {
  id: 'm1-l2',
  moduleId: 'm1',
  order: 2,
  title: 'Python: your first program',
  summary:
    'How Python runs your code, writing and running your first script, stdout vs stderr, and reading tracebacks without panicking.',
  readMinutes: 13,
  keywords: [
    'python',
    'interpreter',
    'bytecode',
    'terminal',
    'repl',
    'syntax',
    'syntax error',
    'runtime error',
    'logic error',
    'traceback',
    'string',
    'indentation',
    'comment',
    'argument',
    'parameter',
    'stdout',
    'stderr',
  ],
  overview:
    'By the end of this lesson you will know what actually happens when you type `python3 hello.py`, how to use both the REPL and script files, how to tell syntax, runtime, and logic errors apart, and how to read a Python traceback from the bottom up to fix bugs in seconds.',
  sections: [
    {
      id: 'why-python',
      heading: 'Why AI and ML are written in Python (if Python is slow)',
      paragraphs: [
        'You will sometimes hear experienced engineers say “[[Python|python]] is slow”, and right after that say “almost all AI research is built in Python”. Both statements are true at the same time — and understanding why saves you a lot of confusion later.',
        'Pure Python is slower than languages like C++ or Rust because it runs through an [[interpreter]]. Yet in machine learning, Python is mostly the **conductor**, not the orchestra. When you write one clean Python line like multiplying two huge matrices in NumPy or PyTorch, Python immediately hands the raw arrays off to heavily optimised C, C++, or CUDA (GPU) code underneath.',
        'So you get the best of both worlds: readable, fast-to-experiment code at the top, and bare-metal speed where 99% of the math actually happens.',
      ],
    },
    {
      id: 'how-python-runs',
      heading: 'What happens between pressing Enter and seeing output',
      paragraphs: [
        'When you run a script from your [[terminal]] with `python3 hello.py`, standard Python (CPython) performs three quick steps behind the scenes. First, it reads your text file and checks its [[syntax]] — if a quote or parenthesis is missing, it stops immediately before running a single line. Second, it translates the valid text into compact [[bytecode]] (intermediate instructions for Python’s virtual machine). Third, that virtual machine executes the bytecode step by step, issuing real CPU instructions underneath.',
        'You have two everyday ways to talk to Python. A **script file** (`.py`) is saved on disk so you can edit, run, share, and version-control it. The **[[REPL|repl]]** (started by typing `python3` with no filename) gives you a `>>>` prompt where each line runs the instant you hit Enter — ideal for testing a quick formula or checking how a function behaves.',
      ],
      code: {
        title: 'Your first script (hello.py)',
        filename: 'hello.py',
        language: 'python',
        code: `# A comment starts with # and is completely ignored by Python.
print("Hello, world!")
print("2 + 2 =", 2 + 2)`,
        output: `Hello, world!
2 + 2 = 4`,
        explanation:
          'Save this as `hello.py`, open your terminal in that folder, and run `python3 hello.py`. Every `print(...)` call sends text to [[stdout|stdout]] (your terminal screen). Note that passing multiple [[arguments|argument]] separated by commas automatically prints a single space between them.',
      },
    },
    {
      id: 'anatomy-of-print',
      heading: 'Reading code carefully: strings, comments, arguments, and indentation',
      paragraphs: [
        'Even a one-line program teaches four core habits. Text inside quotes — `"Hello"` or `\'Hello\'` — is a [[string]]. Without quotes, Python thinks `Hello` is the name of a variable and complains if no such variable exists.',
        'Anything inside the parentheses of `print(...)` is an [[argument]] you are handing to the `print` function. Good code also uses [[comments|comment]] starting with `#` to explain *why* something matters, leaving *what* the code does to clear naming.',
        'Finally, Python cares deeply about [[indentation]] (leading spaces at the start of a line). Top-level statements must start flush at column zero with zero extra spaces before them. Inside blocks you will learn in Lesson 4 and 5 (`if`, `for`, `def`), indentation marks which lines belong to the block — by universal convention, exactly 4 spaces per level.',
      ],
      callout: {
        kind: 'mental-model',
        title: 'stdout vs stderr',
        body: 'Programs have two separate text pipes. Normal `print()` output travels down [[stdout]] (standard output). Error messages and crash reports travel down [[stderr]] (standard error). Keeping them separate prevents a crash message from quietly sneaking inside a saved CSV or report file.',
      },
    },
    {
      id: 'three-kinds-of-errors',
      heading: 'The three kinds of errors every programmer hits',
      paragraphs: [
        'Beginners often feel discouraged when Python prints a wall of red text. Flip that mindset: a loud error message is Python helping you. There are three fundamentally different categories of mistake:',
        '1. **[[Syntax errors|syntax error]]** happen *before* the program starts running. You broke Python’s grammar — a missing quote, an unclosed parenthesis, or a stray leading space.',
        '2. **[[Runtime errors|runtime error]]** happen *while* the program is executing valid syntax. Dividing by zero (`10 / 0`), misspelling a variable name (`prnt("hi")`), or adding text to an integer (`"age: " + 20`) crashes at the exact line where Python gets stuck.',
        '3. **[[Logic errors|logic error]]** produce zero error messages at all. Python happily runs to completion and prints the *wrong* answer — for example computing an average as `a + b / 2` instead of `(a + b) / 2`. These are the hardest bugs to spot, which is why testing with known inputs matters so much.',
      ],
      table: {
        caption: 'Common Python exceptions you will meet immediately',
        headers: ['Error name', 'Category', 'What it means', 'Typical trigger'],
        rows: [
          ['SyntaxError', 'Syntax', 'Grammar is invalid; nothing ran', 'print("hi"  (missing closing paren)'],
          ['IndentationError', 'Syntax', 'Unexpected or inconsistent leading spaces', '  print("hi") at top level'],
          ['NameError', 'Runtime', 'Python does not know that name', 'prnt("hi") or using x before defining it'],
          ['TypeError', 'Runtime', 'Operation does not work on those types', '"score: " + 95'],
          ['ZeroDivisionError', 'Runtime', 'Math attempted to divide by zero', 'total / count when count is 0'],
        ],
      },
    },
    {
      id: 'reading-tracebacks',
      heading: 'How to read a traceback from the bottom up',
      paragraphs: [
        'When a runtime error happens, Python prints a [[traceback]]. Do not read it from the top like a novel — **jump straight to the last line first**. The last line tells you *what* went wrong (`ZeroDivisionError: division by zero`). Then look at the line immediately above it to see *which file, which line number, and which exact piece of code* triggered it.',
      ],
      code: {
        title: 'A real traceback (and how to read it)',
        language: 'text',
        code: `Traceback (most recent call last):
  File "avg.py", line 4, in <module>
    average = total / count
              ~~~~~~^~~~~~~
ZeroDivisionError: division by zero`,
        explanation:
          'Bottom line: `ZeroDivisionError: division by zero`. Line above: `total / count` inside `avg.py`, line 4. Even the `~~~^~~~` pointer marks the exact `/` symbol that failed. Fix the bug by checking why `count` was 0.',
      },
    },
  ],
  workedExamples: [
    {
      title: 'Debugging a broken first script step by step',
      prompt: 'Suppose you run this 3-line script and Python refuses to print anything:',
      steps: [
        {
          label: 'Inspect the broken code',
          explanation: 'Look closely at line 1 and line 2.',
          code: `print("Welcome to AI/ML)
prnt("Let us begin")`,
        },
        {
          label: 'Fix the SyntaxError first',
          explanation:
            'Python raises `SyntaxError: unterminated string literal` on line 1 because the opening `"` is never closed before the `)`. Fix it to `print("Welcome to AI/ML")`. Notice Python did NOT even mention `prnt` yet — syntax errors stop execution before runtime begins.',
        },
        {
          label: 'Re-run and fix the Runtime Error',
          explanation:
            'Now line 1 prints `Welcome to AI/ML`, and line 2 crashes with `NameError: name \'prnt\' is not defined`. Fix the typo from `prnt` to `print`.',
          code: `print("Welcome to AI/ML")
print("Let us begin")`,
          output: `Welcome to AI/ML
Let us begin`,
        },
      ],
      takeaway:
        'Fixing one error often reveals the next one underneath it — that is normal progress, not regression. Always fix the first error Python reports and re-run.',
    },
    {
      title: 'Catching a silent logic error in an average calculation',
      prompt:
        'You want the average of 10 and 20 (which must be 15.0). A beginner writes `print(10 + 20 / 2)` and Python prints `20.0` with no error. Why?',
      steps: [
        {
          label: 'Check operator precedence',
          explanation:
            'Python follows standard math order of operations: division (`/`) binds tighter than addition (`+`). So `10 + 20 / 2` is evaluated as `10 + (20 / 2) = 10 + 10.0 = 20.0`.',
        },
        {
          label: 'Add explicit parentheses',
          explanation: 'Write `(10 + 20) / 2` so addition happens first: `30 / 2 = 15.0`.',
        },
      ],
      takeaway:
        'No error message does not mean the answer is right. Always sanity-check your output against one tiny example you can compute in your head.',
    },
  ],
  codeLab: {
    title: 'First Diagnostic & Calculation Script',
    filename: 'first_program.py',
    language: 'python',
    description:
      'Run this clean script to see print formatting, escape characters, operator precedence, and Python’s version info in action.',
    code: `# first_program.py
import sys

print("=== Python Environment ===")
print("Python version:", sys.version.split()[0])

print("\\n=== Formatting with print() ===")
print("Step", 1, "Read the traceback", sep=" | ")
print("First line\\nSecond line")

print("\\n=== Order of Operations ===")
wrong_avg = 10 + 20 / 2
right_avg = (10 + 20) / 2
print("Without parentheses:", wrong_avg)
print("With parentheses:   ", right_avg)`,
    output: `=== Python Environment ===
Python version: 3.14.2

=== Formatting with print() ===
Step | 1 | Read the traceback
First line
Second line

=== Order of Operations ===
Without parentheses: 20.0
With parentheses:    15.0`,
    experiments: [
      'Change `sep=" | "` to `sep=" -> "` and observe how the output updates.',
      'Remove one closing quote from any string and run the script to see the exact `SyntaxError` message Python prints.',
      'Change `print` on the last line to `prnt` and practice reading the `NameError` traceback from the bottom line up.',
    ],
  },
  commonMistakes: [
    {
      title: 'Forgetting quotes around text',
      wrong: `print(Hello)`,
      right: `print("Hello")`,
      why: 'Without quotes, Python searches for a variable named `Hello`. Since none exists, it raises `NameError`.',
      fix: 'Always wrap literal text in matching single (`\'...\')` or double (`"..."`) quotes.',
    },
    {
      title: 'Adding text and a number with `+`',
      wrong: `print("Score: " + 95)`,
      right: `print("Score:", 95)
# or: print(f"Score: {95}")`,
      why: 'Python is strongly typed: it refuses to guess whether `"Score: " + 95` should perform math or text concatenation, raising `TypeError`.',
      fix: 'Pass separate arguments to `print()` with a comma, or use an f-string (`f"Score: {95}"`).',
    },
    {
      title: 'Using curly quotes copied from a document or phone chat',
      wrong: `print(“Hello”)`,
      right: `print("Hello")`,
      why: 'Smart/curly quotes (`“ ”`) look almost identical to straight ASCII quotes (`" "`) to human eyes, but Python treats them as invalid syntax.',
      fix: 'Type code directly in a code editor, never copy smart-quoted snippets from word processors.',
    },
  ],
  exercises: [
    {
      id: 'm1-l2-ex1',
      difficulty: 'Warm-up',
      prompt: 'Print a three-line introduction (your name, the course you are studying, and one concrete thing you want to build with AI) using only a single `print()` call.',
      hint: 'Use the newline escape sequence `\\n` inside the string.',
      solution: 'The `\\n` sequence moves the cursor to a new line inside a single string.',
      solutionCode: `print("Name: Amina\\nCourse: AI & ML\\nGoal: Build a medical triage classifier")`,
    },
    {
      id: 'm1-l2-ex2',
      difficulty: 'Practice',
      prompt:
        'A student wrote `print("Total:", 4 + 6 * 2)` expecting `20`, because they added `4 + 6` first. Fix the line and also explain why Python printed `16`.',
      hint: 'Multiplication has higher precedence than addition.',
      solution:
        'Python evaluated `6 * 2 = 12` first, then `4 + 12 = 16`. Wrap `(4 + 6)` in parentheses so addition runs first and prints `20`.',
      solutionCode: `print("Total:", (4 + 6) * 2)  # 20`,
    },
    {
      id: 'm1-l2-ex3',
      difficulty: 'Stretch',
      prompt:
        'Look at the broken line `print("It\'s working!")` vs `print(\'It\'s working!\')`. Which one raises a `SyntaxError`, why, and give two valid ways to fix the broken one.',
      hint: 'An apostrophe inside single quotes ends the string early.',
      solution:
        '`print(\'It\'s working!\')` fails because the apostrophe in `It\'s` closes the opening single quote, leaving `s working!\'` as invalid syntax. Fix it either by wrapping the string in double quotes (`"It\'s working!"`) or escaping the apostrophe (`\'It\\\'s working!\'`).',
      solutionCode: `print("It's working!")
print('It\\'s working!')`,
    },
  ],
  quiz: [
    {
      id: 'm1-l2-q1',
      question: 'When reading a Python traceback after a crash, where should you look first?',
      options: [
        'The very first line at the top.',
        'The very last line at the bottom (error type and message), then the line above it (file and line number).',
        'Only at line 1 of your file.',
        'Nowhere — tracebacks only apply to syntax errors.',
      ],
      answerIndex: 1,
      explanation:
        'The bottom line states the exact exception and reason; walking upward shows the call path and exact line number that triggered it.',
    },
    {
      id: 'm1-l2-q2',
      question: 'Which of the following is a logic error rather than a syntax or runtime error?',
      options: [
        'Forgetting a closing parenthesis in print("hi".',
        'Running 10 / 0 and getting ZeroDivisionError.',
        'Writing (a + b) / 3 to compute the average of two numbers, getting the wrong output with no crash.',
        'Indented top-level line raising IndentationError.',
      ],
      answerIndex: 2,
      explanation:
        'A logic error executes cleanly without crashing or raising an exception, yet produces an incorrect result because the formula itself is wrong.',
    },
    {
      id: 'm1-l2-q3',
      question: 'Why is Python still fast enough to train massive AI models?',
      options: [
        'Python compiles directly into faster machine code than C++.',
        'Python acts as the readable control layer while libraries like NumPy and PyTorch run the heavy numerical math in optimised C/C++/CUDA underneath.',
        'Neural networks only perform a few dozen calculations per second.',
        'Because print() uses stdout.',
      ],
      answerIndex: 1,
      explanation:
        'Python orchestrates experiments cleanly while delegating dense matrix arithmetic to low-level native and GPU kernels.',
    },
    {
      id: 'm1-l2-q4',
      question: 'What does `print(10 + 20 / 2)` output in Python?',
      options: ['15', '15.0', '20.0', 'TypeError'],
      answerIndex: 2,
      explanation:
        'Division runs before addition (20 / 2 = 10.0), then 10 + 10.0 = 20.0. Always use parentheses when you want addition first.',
    },
  ],
};

export default LESSON;
