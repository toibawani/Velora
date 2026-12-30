const LESSON = {
  id: 'm1-l5',
  moduleId: 'm1',
  order: 5,
  title: 'Functions',
  summary:
    'Defining reusable functions, return vs print, scope & LEGB, pure functions, the mutable default argument trap, docstrings, type hints, first-class functions, and testing with assert.',
  readMinutes: 16,
  keywords: [
    'function',
    'parameter',
    'argument',
    'return value',
    'scope',
    'legb',
    'pure function',
    'side effect',
    'call stack',
    'default argument',
    'keyword argument',
    'docstring',
    'type hint',
    'recursion',
    'first-class function',
    'lambda',
    'closure',
    'guard',
    'unit test',
  ],
  overview:
    'By the end of this lesson you will decompose messy scripts into small, testable functions, never confuse `print()` with `return`, understand Python’s LEGB scope rules and call stack, dodge the infamous mutable default argument bug (`def f(items=[])`), and verify your functions with `assert` checks.',
  sections: [
    {
      id: 'why-functions',
      heading: 'Functions let you build big ideas from small, verified pieces',
      paragraphs: [
        'A [[function]] is a named, reusable block of code that takes inputs ([[parameters|parameter]]), runs a focused piece of logic, and hands back a result via `return`. Without functions, a machine learning script becomes a 400-line wall of repeated copy-pasted code where changing one formula means hunting through six places and hoping you did not miss one.',
        'With well-named functions — `load_rows()`, `normalize_scores()`, `compute_accuracy()` — you can read your main pipeline like English, test each piece in isolation, and reuse it across projects.',
        'Document every non-trivial function with a concise [[docstring]] (a triple-quoted string right under `def`) and consider adding optional [[type hints|type hint]] like `def mean(values: list[float]) -> float:` so both humans and editors instantly know what goes in and what comes out.',
      ],
    },
    {
      id: 'return-vs-print',
      heading: 'The crucial difference between print() and return',
      paragraphs: [
        'One of the biggest beginner breakthroughs in Python is realising that `print()` and `return` do **completely different jobs**. `print()` writes human-readable text to the terminal screen and gives back `None`. `return` hands an actual Python object back to the caller so the rest of your program can store it, do math on it, or pass it into another function.',
        'If a function finishes without hitting a `return` statement, Python quietly returns [[None|none]] (its [[return value]]). That is why beginners sometimes see `TypeError: unsupported operand type(s) for +: \'NoneType\' and \'int\'` — the helper function printed its answer instead of returning it!',
      ],
      code: {
        title: 'return lets you compose functions; print() gives back None',
        language: 'python',
        code: `def add_printed(a, b):
    print(a + b)

def add_returned(a, b):
    return a + b

r1 = add_printed(3, 4)   # prints 7, but r1 is None!
r2 = add_returned(3, 4)  # returns 7 silently

print("r1 is:", r1)
print("r2 * 10 is:", r2 * 10)`,
        output: `7
r1 is: None
r2 * 10 is: 70`,
        explanation:
          'Rule of thumb: calculation functions should `return` values; only the outer edge of your script (or a dedicated display helper) should `print()` them.',
      },
    },
    {
      id: 'scope-and-stack',
      heading: 'Scope, LEGB, and the call stack',
      paragraphs: [
        'Variables created inside a function are **local**: they live inside that function’s [[scope]] and disappear the instant the function returns. This protects you from accidentally overwriting a variable of the same name elsewhere in your file.',
        'When you mention a variable name, Python searches in strict **[[LEGB|legb]]** order: **L**ocal (inside the current function) → **E**nclosing (any outer function wrapping it) → **G**lobal (top level of the file) → **B**uilt-in (`len`, `sum`, `print`, etc.).',
        'Every active function call gets a temporary frame pushed onto the [[call stack]]. When a function calls another function, a new frame sits on top; when it returns, its frame pops off. That is why a crash traceback lists functions from outermost caller down to the exact crashing line.',
      ],
      callout: {
        kind: 'key-idea',
        title: 'Prefer pure functions over hidden side effects',
        body: 'A [[pure function]] computes its output solely from its parameters and causes no [[side effect]] (does not alter global variables or mutate lists passed into it). Pure functions are dramatically easier to test and debug — essential once you build multi-step data pipelines.',
      },
    },
    {
      id: 'defaults-kwargs-guards',
      heading: 'Default arguments, keyword arguments, and guard clauses',
      paragraphs: [
        'You can give parameters fallback values using [[default arguments|default argument]] (e.g. `def normalize(values, scale=1.0):`) and pass them by name as [[keyword arguments|keyword argument]] (`normalize(data, scale=100.0)`). Modern ML libraries like PyTorch and scikit-learn rely heavily on keyword arguments because a single model or trainer can have ten or more optional settings.',
        'At the top of a function, handle edge cases early with a **[[guard clause|guard]]** — such as `if not values: return 0.0` — so the main logic stays flat instead of deeply nested inside `if/else` blocks.',
        'One classic Python trap deserves its own warning: **never use a mutable object (`[]`, `{}`) as a default argument**. Default values are evaluated **once** when Python defines the function, not each time you call it! So `def add_item(x, bucket=[]):` silently shares the exact same list across every call. Always default to `None` and create a fresh list inside the function body.',
      ],
      code: {
        title: 'The mutable default argument trap — and the safe fix',
        language: 'python',
        code: `# BUG: bucket=[] is created ONCE at def time and shared forever!
def add_buggy(x, bucket=[]):
    bucket.append(x)
    return bucket

# FIX: default to None, create a fresh list per call
def add_safe(x, bucket=None):
    if bucket is None:
        bucket = []
    bucket.append(x)
    return bucket

print("Buggy:", add_buggy("a"), add_buggy("b"))
print("Safe: ", add_safe("a"), add_safe("b"))`,
        output: `Buggy: ['a', 'b'] ['a', 'b']
Safe:  ['a'] ['b']`,
        explanation:
          'Notice how `add_buggy("b")` returned `[\'a\', \'b\']` — leaking state from the previous call! Defaulting to `None` guarantees a fresh list every time.',
      },
    },
    {
      id: 'first-class-and-testing',
      heading: 'First-class functions, lambdas, recursion, and assert tests',
      paragraphs: [
        'In Python, functions are [[first-class functions|first-class function]]: they are ordinary objects you can store in variables, pass into other functions (like `sorted(words, key=len)`), or return from outer functions (forming a [[closure]]). For tiny one-expression helpers passed inline, Python offers [[lambda]] (`lambda item: item["score"]`) — though whenever a helper deserves a clear name, prefer a regular `def`.',
        'A function can even call itself — a technique called [[recursion]] — as long as it has a base case that stops the chain before filling up the call stack.',
        'Finally, build the habit of checking every important function with `assert` (a mini [[unit test]]). Writing `assert mean([2, 4, 6]) == 4.0` turns your mental worked examples into an automatic alarm that fires the instant a future edit breaks your math.',
      ],
    },
  ],
  workedExamples: [
    {
      title: 'Building a small, pure ML evaluation helper with tests',
      prompt:
        'Write a pure function `classification_metrics(y_true, y_pred, positive_label=1)` that returns a dictionary with `accuracy` and `positive_rate`, handles mismatched lengths cleanly, and verifies itself with `assert`.',
      steps: [
        {
          label: 'Write guard clauses first',
          explanation:
            'Raise a clear `ValueError` if lengths differ or if the lists are empty — loud failures beat silent nonsense metrics.',
        },
        {
          label: 'Compute counts using generators/accumulators',
          explanation: 'No global variables, no mutation of the input lists.',
        },
        {
          label: 'Return a dict and verify with assert',
          explanation: 'Returning structured data makes it easy to log, print, or inspect in later code.',
          code: `def classification_metrics(
    y_true: list[int],
    y_pred: list[int],
    positive_label: int = 1,
) -> dict[str, float]:
    """Return accuracy and predicted positive rate for binary predictions."""
    if len(y_true) != len(y_pred):
        raise ValueError("y_true and y_pred must have the same length")
    if not y_true:
        raise ValueError("Input lists cannot be empty")

    correct = sum(1 for t, p in zip(y_true, y_pred) if t == p)
    positives = sum(1 for p in y_pred if p == positive_label)
    n = len(y_true)
    return {
        "accuracy": correct / n,
        "positive_rate": positives / n,
    }

result = classification_metrics([1, 0, 1, 1], [1, 0, 0, 1])
assert result["accuracy"] == 0.75
assert result["positive_rate"] == 0.5
print(result)`,
          output: `{'accuracy': 0.75, 'positive_rate': 0.5}`,
        },
      ],
      takeaway:
        'Every real ML codebase is built out of clean, focused functions just like this one: explicit guards, clear docstrings, type hints, pure return values, and automated assertions.',
    },
  ],
  codeLab: {
    title: 'Mini Feature-Scaling Pipeline with Tests',
    filename: 'functions_lab.py',
    language: 'python',
    description:
      'Run this end-to-end Module 1 script! It combines variables, types, control flow, and pure functions to implement min–max normalization (a real ML preprocessing step) and tests every edge case automatically.',
    code: `# functions_lab.py
import math

def min_max_scale(values: list[float]) -> list[float]:
    """Scale numbers into the [0.0, 1.0] range without mutating the input."""
    if not values:
        return []
    low = min(values)
    high = max(values)
    span = high - low
    if span == 0:
        return [0.0 for _ in values]
    return [(v - low) / span for v in values]

def summarize(values: list[float]) -> dict[str, float]:
    """Return count, mean, min, and max for a non-empty list of numbers."""
    if not values:
        raise ValueError("Cannot summarize an empty list")
    return {
        "count": len(values),
        "mean": sum(values) / len(values),
        "min": min(values),
        "max": max(values),
    }

# Automated sanity checks (assertions)
raw = [10, 20, 30, 50]
scaled = min_max_scale(raw)
assert math.isclose(scaled[0], 0.0)
assert math.isclose(scaled[-1], 1.0)
assert raw == [10, 20, 30, 50]  # original was NOT mutated
assert min_max_scale([7, 7, 7]) == [0.0, 0.0, 0.0]
assert min_max_scale([]) == []

print("Raw summary:   ", summarize(raw))
print("Scaled values: ", scaled)
print("Scaled summary:", summarize(scaled))
print("All assertions passed!")`,
    output: `Raw summary:    {'count': 4, 'mean': 27.5, 'min': 10, 'max': 50}
Scaled values:  [0.0, 0.25, 0.5, 1.0]
Scaled summary: {'count': 4, 'mean': 0.4375, 'min': 0.0, 'max': 1.0}
All assertions passed!`,
    experiments: [
      'Modify `min_max_scale` to accept optional keyword parameters `target_min=0.0, target_max=1.0` so you can scale into `[-1, 1]` as neural networks often prefer.',
      'Add a new pure function `mean_absolute_error(y_true, y_pred)` that computes the average `abs(t - p)` and write two `assert` tests for it.',
      'Pass a list containing a negative number like `[-10, 0, 10]` and verify the middle value scales to `0.5`.',
    ],
  },
  commonMistakes: [
    {
      title: 'Using `print()` inside a function when you meant `return`',
      wrong: `def square(x):
    print(x * x)

result = square(5) + 1  # TypeError!`,
      right: `def square(x):
    return x * x

result = square(5) + 1  # 26`,
      why: '`print()` sends text to stdout and leaves the function returning `None`, which cannot be used in math or expressions.',
      fix: 'Return computed values; print only at the outer caller level.',
    },
    {
      title: 'Using a mutable default argument (`[]` or `{}`)',
      wrong: `def log(msg, history=[]):
    history.append(msg)
    return history`,
      right: `def log(msg, history=None):
    if history is None:
        history = []
    history.append(msg)
    return history`,
      why: 'Default parameter objects are created once when the function is defined and reused across every subsequent call.',
      fix: 'Always use `None` as the default for mutable containers and instantiate inside the function.',
    },
    {
      title: 'Forgetting to handle edge cases (empty list, zero denominator)',
      wrong: `def average(nums):
    return sum(nums) / len(nums)  # crashes on []`,
      right: `def average(nums):
    if not nums:
        return None
    return sum(nums) / len(nums)`,
      why: 'Real datasets contain missing rows and empty batches. Unprotected division crashes your entire training run hours in.',
      fix: 'Start numeric helpers with a concise guard clause for empty inputs or zero denominators.',
    },
  ],
  exercises: [
    {
      id: 'm1-l5-ex1',
      difficulty: 'Warm-up',
      prompt: 'Write a pure function `celsius_to_fahrenheit(c)` that converts Celsius to Fahrenheit (`c * 9 / 5 + 32`), and verify `0 -> 32.0` and `100 -> 212.0` using `assert`.',
      hint: 'Return the float expression directly instead of printing it.',
      solution: 'Using `return` lets both `assert` statements evaluate the exact numeric result.',
      solutionCode: `def celsius_to_fahrenheit(c: float) -> float:
    return c * 9 / 5 + 32

assert celsius_to_fahrenheit(0) == 32.0
assert celsius_to_fahrenheit(100) == 212.0
print("Passed!")`,
    },
    {
      id: 'm1-l5-ex2',
      difficulty: 'Practice',
      prompt:
        'Write a function `clip(value, low=0.0, high=1.0)` that keeps `value` inside `[low, high]`: if smaller than `low`, return `low`; if larger than `high`, return `high`; otherwise return `value`. Gradient clipping in deep learning uses this exact idea.',
      hint: 'You can use `max(low, min(high, value))` or clean `if` guard clauses.',
      solution: 'Clamping prevents extreme outliers or exploding gradients from destabilising a calculation.',
      solutionCode: `def clip(value: float, low: float = 0.0, high: float = 1.0) -> float:
    if value < low:
        return low
    if value > high:
        return high
    return value

assert clip(-0.5) == 0.0
assert clip(0.4) == 0.4
assert clip(2.7) == 1.0
assert clip(15, low=0, high=10) == 10`,
    },
    {
      id: 'm1-l5-ex3',
      difficulty: 'Stretch',
      prompt:
        'Sort a list of model results `runs = [{"name": "mlp", "acc": 0.81}, {"name": "cnn", "acc": 0.92}, {"name": "linear", "acc": 0.74}]` from highest accuracy to lowest using `sorted()`, `key=lambda ...`, and `reverse=True`.',
      hint: 'Pass `key=lambda run: run["acc"]` to `sorted()`.',
      solution: 'Functions (including lambdas) are first-class objects in Python, so `sorted()` calls your key function on each dict to decide ordering.',
      solutionCode: `runs = [
    {"name": "mlp", "acc": 0.81},
    {"name": "cnn", "acc": 0.92},
    {"name": "linear", "acc": 0.74},
]
ranked = sorted(runs, key=lambda run: run["acc"], reverse=True)
print([r["name"] for r in ranked])  # ['cnn', 'mlp', 'linear']`,
    },
  ],
  quiz: [
    {
      id: 'm1-l5-q1',
      question: 'What does a Python function return if it finishes without executing a `return` statement?',
      options: ['0', 'False', 'None', 'An empty string ""'],
      answerIndex: 2,
      explanation: 'Every Python function returns `None` by default unless it hits an explicit `return <value>`.',
    },
    {
      id: 'm1-l5-q2',
      question: 'What is the bug in `def append_item(x, items=[]): items.append(x); return items`?',
      options: [
        'Lists cannot be passed to functions.',
        'The default list `[]` is created once at definition time and shared across every call that omits `items`.',
        'Python forbids modifying parameters.',
        '`append()` raises a SyntaxError.',
      ],
      answerIndex: 1,
      explanation: 'Always use `items=None` and initialize `if items is None: items = []` inside the function body.',
    },
    {
      id: 'm1-l5-q3',
      question: 'In what order does Python search scopes (the LEGB rule)?',
      options: [
        'Global → Local → Built-in → Enclosing',
        'Local → Enclosing → Global → Built-in',
        'Built-in → Global → Enclosing → Local',
        'Enclosing → Local → Global → Built-in',
      ],
      answerIndex: 1,
      explanation: 'LEGB stands for Local, Enclosing, Global, Built-in — innermost scope wins first.',
    },
    {
      id: 'm1-l5-q4',
      question: 'What makes a function “pure”?',
      options: [
        'It uses no loops.',
        'It only contains print statements.',
        'Its output depends solely on its inputs and it produces no side effects (like mutating globals or input lists).',
        'It is written with `lambda` instead of `def`.',
      ],
      answerIndex: 2,
      explanation: 'Pure functions are predictable, easy to test, and safe to compose in data and ML pipelines.',
    },
    {
      id: 'm1-l5-q5',
      question: 'In `def train(epochs): ...` called with `train(10)`, what is `epochs` and what is `10`?',
      options: [
        'Both are return values.',
        '`epochs` is the parameter; `10` is the argument.',
        '`epochs` is the argument; `10` is the parameter.',
        'Both are global variables.',
      ],
      answerIndex: 1,
      explanation: 'A parameter is the placeholder name inside `def`; an argument is the actual value passed when calling the function.',
    },
  ],
};

export default LESSON;
