export const REPLACES = 'ai-ml/m1-l4';

export const GLOSSARY = [
  {
    term: 'control flow',
    definition:
      'The order in which individual statements, instructions, or function calls are executed or skipped by the program.',
  },
  {
    term: 'conditional',
    definition:
      'A programming structure that lets the program choose between two or more paths based on whether a condition is true or false.',
  },
  {
    term: 'if',
    definition:
      'A conditional that runs its body only when its test expression evaluates to True.',
  },
  {
    term: 'elif',
    definition:
      'Short for "else if". A conditional that checks another condition if the preceding if and elif conditions were all False.',
  },
  {
    term: 'else',
    definition:
      'A conditional body that runs when no preceding if or elif condition was True.',
  },
  {
    term: 'boolean',
    definition:
      'A value that is either True or False. Used in conditions to decide which branch to take.',
  },
  {
    term: 'short-circuit',
    definition:
      'In Python, the evaluation of a boolean expression stops as soon as the result is determined. In `count > 0 and total / count > 5`, if `count` is 0, Python stops immediately at the left side and never attempts the division.',
  },
  {
    term: 'iteration',
    definition:
      'Repeating a block of code once for each element of an iterable or while a condition remains true.',
  },
  {
    term: 'loop',
    definition:
      'A control-structure that lets you repeat a block of code multiple times.',
  },
  {
    term: 'off-by-one error',
    definition:
      'A common bug where a loop runs one iteration too many or too few, usually because `range(n)` yields `0` to `n-1`, stopping before `n`.',
  },
  {
    term: 'infinite loop',
    definition:
      'A loop whose condition always evaluates to True, so the loop never terminates on its own.',
  },
  {
    term: 'sentinel',
    definition:
      'A special value used to mark the end of a list or sequence, such as `None` or `-1`, so the loop knows when to stop.',
  },
  {
    term: 'list comprehension',
    definition:
      'A compact way to create a new list by applying an expression to each element of an existing iterable, written as `[x**2 for x in range(5)]`.',
  },
  {
    term: 'accumulator',
    definition:
      'A variable that collects (accumulates) values across iterations, such as a running total or count.',
  },
];

const lesson = {
  id: 'm1-l4',
  title: 'Control flow',
  kicker: 'Conditionals (if/elif/else), short-circuit logic, for and while loops, accumulator patterns, break/continue, off-by-one bugs, and list comprehensions',
  minutes: 15,
  replaces: 'ai-ml/m1-l4',
  story:
    'Without [[control flow]], a script runs every line from top to bottom once and stops. A [[conditional]] lets your program inspect data and pick exactly one branch. Python tests conditions strictly from top to bottom and executes the first branch whose expression evaluates to True, skipping all remaining `elif` and `else` blocks. The order matters enormously: if you check `score >= 60` before `score >= 90`, a score of `95` matches `>= 60` first and never reaches the `>= 90` branch!',
  sections: [
    {
      heading: 'Choosing paths: if, elif, and else',
      body:
        'Without [[control flow]], a script runs every line from top to bottom once and stops. A [[conditional]] lets your program inspect data and pick exactly one branch. Python tests conditions strictly from top to bottom and executes the first branch whose expression evaluates to True, skipping all remaining `elif` and `else` blocks. That order matters enormously: if you check `score >= 60` before `score >= 90`, a score of `95` matches `>= 60` first and never reaches the `>= 90` branch!\n\nCombine conditions with `and`, `or`, and `not`. Python uses [[short-circuit evaluation|short-circuit]]: in `count > 0 and total / count > 5`, if `count` is `0`, Python stops immediately at the left side and never attempts the division — preventing a `ZeroDivisionError`.',
    },
    {
      heading: 'Repeating over data: for loops and iterables',
      body:
        'A `for` [[loop]] steps through every element of an [[iterable]] (a list, string, tuple, dict, set, or `range()`) one [[iteration]] at a time. In Python, you iterate directly over the **items themselves** (`for label in labels:`), not by awkwardly indexing `range(len(labels))`.\n\nWhen you genuinely need both the position number *and* the item, use `enumerate(items)`. And when you need to walk two parallel lists together — like `predictions` and `ground_truth` when computing ML model accuracy — use `zip(predictions, ground_truth)`.\n\nWatch out for `range(start, stop, step)`: the `stop` value is **always excluded**. `range(5)` yields `0, 1, 2, 3, 4` (five numbers, stopping before `5`). Forgetting that half-open rule is the #1 cause of [[off-by-one]] errors.',
    },
    {
      heading: 'While loops and break/continue',
      body:
        'A `while` loop repeats as long as its condition remains True. If the condition starts as True and never changes inside the loop, you create an [[infinite loop]] that never terminates on its own — use `break` to exit early.\n\nThe `break` statement exits the innermost loop immediately. The `continue` statement skips the rest of the current iteration and moves to the next iteration of the loop.',
    },
    {
      heading: 'The accumulator pattern',
      body:
        'An [[accumulator]] is a variable that collects (accumulates) values across iterations, such as a running total or count. The classic pattern is: initialise the accumulator before the loop, then update it inside the loop body on each iteration. For example, to sum a list of numbers:\n\n```python\ntotal = 0\nfor num in numbers:\n    total = total + num\nprint(total)\n```\nThis pattern is used everywhere in ML: counting correct predictions, tracking loss across batches, and computing epoch-level metrics.',
    },
    {
      heading: 'List comprehensions',
      body:
        'A [[list comprehension]] is a compact way to create a new list by applying an expression to each element of an existing iterable, written as `[x**2 for x in range(5)]`. The result is a new list containing `[0, 1, 4, 9, 16]`. List comprehensions are often more readable and faster than a `for` loop with `.append()`, but complex logic inside a comprehension can make the code hard to read.',
    },
  ],
  workedExamples: [
    {
      title: 'Ordered grading branches & safe short-circuit check',
      prompt: 'The following script processes a list of scores and prints a grade for each one. It also safely checks whether a division by zero can occur.',
      steps: [
        {
          label: 'Ordered grading branches',
          explanation: 'Notice how checking the highest threshold first ensures `94` receives `"A"` instead of being swallowed by `>= 60`.',
          code: `scores = [94, 76, 52, 0]\n\nfor score in scores:\n    if score >= 90:\n        grade = "A"\n    elif score >= 75:\n        grade = "B"\n    elif score >= 60:\n        grade = "C"\n    else:\n        grade = "Needs review"\n    print(f"Score {score:3} -> {grade}")`,
        output: `Score  94 -> A\nScore  76 -> B\nScore  52 -> Needs review\nScore   0 -> Needs review`,
        },
        {
          label: 'Safe short-circuit check',
          explanation: 'The `count > 0 and (total / count) > 5` pattern prevents crashing when `count == 0`. Python evaluates `count > 0` first; if it is False, the whole expression is False without ever attempting the division.',
          code: `count, total = 0, 0\nif count > 0 and (total / count) > 5:\n    print("Average above 5")\nelse:\n    print("Safe: avoided dividing by zero")`,
        output: `Safe: avoided dividing by zero`,
        },
      ],
      takeaway: 'Fixing one error often reveals the next one underneath it — that is normal progress, not regression. Always fix the first error Python reports and re-run.',
    },
  ],
  commonMistakes: [
    {
      title: 'Using `=` (assignment) instead of `==` (equality check)',
      wrong: `if x = 5:\n    print("five")`,
      right: `if x == 5:\n    print("five")`,
      why: 'Single `=` attaches a label to a value. Double `==` asks "are these two values equal?" and returns a boolean.',
      fix: 'Use `==` in conditions and `=` only when assigning variables.',
    },
    {
      title: 'Forgetting that `range(5)` stops before `5`',
      wrong: `for i in range(5):\n    print(i)  # prints 0,1,2,3,4,5 — one too many`,
      right: `for i in range(5):\n    print(i)  # prints 0,1,2,3,4`,
      why: '`range(5)` yields `0, 1, 2, 3, 4` (five numbers, stopping before `5`). The half-open interval is the most common source of off-by-one bugs.',
      fix: 'Always remember: `range(n)` yields numbers from `0` to `n-1`. Use `range(start, stop)` for custom ranges.',
    },
    {
      title: 'Modifying a list while iterating over it',
      wrong: `names = ["Alice", "Bob", "Charlie"]\nfor name in names:\n    if name == "Bob":\n        names.remove("Bob")  # skips the next element or raises an error`,
      right: `names = ["Alice", "Bob", "Charlie"]\nfor name in names[:]:  # iterate over a copy\n    if name == "Bob":\n        names.remove("Bob")`,
      why: 'Removing an item from a list while Python is iterating over it changes the indices of the remaining items, causing some items to be skipped or the loop to behave unexpectedly.',
      fix: 'Iterate over a copy of the list (`names[:]` or `list(names)`) if you must mutate the original list inside the loop.',
    },
  ],
  exercises: [
    {
      id: 'm1-l4-ex1',
      difficulty: 'Warm-up',
      prompt: 'Given `scores = [85, 92, 78, 60, 45]`, write a `for` loop that prints each score and its grade (A: >=90, B: >=80, C: >=70, D: >=60, F: <60).',
      hint: 'Use `if/elif/else` inside the loop, checking thresholds from highest to lowest.',
      solution: 'Loop over scores, check `>= 90` first, then `>= 80`, etc.',
      solutionCode: `scores = [85, 92, 78, 60, 45]\nfor s in scores:\n    if s >= 90:\n        print(f"{s}: A")\n    elif s >= 80:\n        print(f"{s}: B")\n    elif s >= 70:\n        print(f"{s}: C")\n    elif s >= 60:\n        print(f"{s}: D")\n    else:\n        print(f"{s}: F")`,
    },
    {
      id: 'm1-l4-ex2',
      difficulty: 'Practice',
      prompt: 'A student wrote `for i in range(10): print(i)` expecting the output `1 2 3 4 5 6 7 8 9 10`. Fix the line and also explain why Python printed `0 1 2 3 4 5 6 7 8 9`.',
      hint: 'Remember that `range(10)` yields `0` to `9`, stopping before `10`.',
      solution: 'Python counts from 0 by default. To start at 1, use `range(1, 11)`.',
      solutionCode: `for i in range(1, 11):\n    print(i)  # prints 1 2 3 4 5 6 7 8 9 10`,
    },
    {
      id: 'm1-l4-ex3',
      difficulty: 'Stretch',
      prompt: 'Look at the broken line `for name in names: names.remove(name)` vs `for name in names[:]: names.remove(name)`. Which one skips elements, why, and give the fix.',
      hint: 'Removing an item changes the indices of remaining items.',
      solution: '`for name in names: names.remove(name)` skips every other element because removal shifts indices. The fix is to iterate over a copy: `for name in names[:]:`.',
      solutionCode: `names = ["Alice", "Bob", "Charlie"]\nfor name in names[:]:\n    if name == "Bob":\n        names.remove("Bob")`,
    },
  ],
  quiz: [
    {
      id: 'm1-l4-q1',
      question: 'When reading a Python traceback after a crash, where should you look first?',
      options: [
        'The very first line at the top.',
        'The very last line at the bottom (error type and message), then the line above it (file and line number).',
        'Only at line 1 of your file.',
        'Nowhere — tracebacks only apply to syntax errors.',
      ],
      answerIndex: 1,
      explanation: 'The bottom line states the exact exception and reason; walking upward shows the call path and exact line number that triggered it.',
    },
    {
      id: 'm1-l4-q2',
      question: 'Which of the following is a logic error rather than a syntax or runtime error?',
      options: [
        'Forgetting a closing parenthesis in print("hi".',
        'Running 10 / 0 and getting ZeroDivisionError.',
        'Writing (a + b) / 3 to compute the average of two numbers, getting the wrong output with no crash.',
        'Indented top-level line raising IndentationError.',
      ],
      answerIndex: 2,
      explanation: 'A logic error executes cleanly without crashing or raising an exception, yet produces an incorrect result because the formula itself is wrong.',
    },
    {
      id: 'm1-l4-q3',
      question: 'Why is Python still fast enough to train massive AI models?',
      options: [
        'Python compiles directly into faster machine code than C++.',
        'Python acts as the readable control layer while libraries like NumPy and PyTorch run the heavy numerical math in optimised C/C++/CUDA underneath.',
        'Neural networks only perform a few dozen calculations per second.',
        'Because print() uses stdout.',
      ],
      answerIndex: 1,
      explanation: 'Python orchestrates experiments cleanly while delegating dense matrix arithmetic to low-level native and GPU kernels.',
    },
    {
      id: 'm1-l4-q4',
      question: 'What does `print(10 + 20 / 2)` output in Python?',
      options: ['15', '15.0', '20.0', 'TypeError'],
      answerIndex: 2,
      explanation: 'Division runs before addition (20 / 2 = 10.0), then 10 + 10.0 = 20.0. Always use parentheses when you want addition first.',
    },
  ],
  sources: [
    {
      label: 'Python Tutorial, "More Control Flow Tools"',
      url: 'https://docs.python.org/3/tutorial/controlflow.html',
    },
    {
      label: 'Python Tutorial, "Data Structures"',
      url: 'https://docs.python.org/3/tutorial/datastructures.html',
    },
    {
      label: 'Python Tutorial, "Errors and Exceptions"',
      url: 'https://docs.python.org/3/tutorial/errors.html',
    },
  ],
};

export default lesson;
