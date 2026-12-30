const LESSON = {
  id: 'm1-l3',
  moduleId: 'm1',
  order: 3,
  title: 'Variables and types',
  summary:
    'Labels vs boxes, Python’s core types (int, float, str, bool, None), floating-point quirks, lists vs tuples vs dicts vs sets, and aliasing bugs.',
  readMinutes: 16,
  keywords: [
    'variable',
    'object',
    'reference',
    'dynamic typing',
    'strong typing',
    'integer',
    'float',
    'string',
    'boolean',
    'none',
    'list',
    'tuple',
    'dictionary',
    'set',
    'mutability',
    'aliasing',
    'type casting',
    'truthy',
    'index',
    'f-string',
  ],
  overview:
    'By the end of this lesson you will picture Python variables accurately as labels pointing to objects, pick the right container (`list`, `tuple`, `dict`, or `set`) for any problem, explain why `0.1 + 0.2 != 0.3`, safely convert input types, and avoid the aliasing bug that silently corrupts datasets.',
  sections: [
    {
      id: 'labels-not-boxes',
      heading: 'A Python variable is a label, not a box',
      paragraphs: [
        'Many tutorials tell you “a [[variable]] is a box that holds a value”. That metaphor works for about ten minutes and then causes baffling bugs. In Python, values live as [[objects|object]] in memory, and a variable name is simply a **sticky-note label** tied to an object by a [[reference]].',
        'When you write `x = 10`, Python creates the integer object `10` in memory and attaches the label `x` to it. If you then write `x = "hello"`, Python does not erase `10` inside a box — it moves the sticky note `x` to point to a brand-new string object `"hello"`.',
        'This means Python uses [[dynamic typing]] (types live on *objects*, not variable names) paired with [[strong typing]] (Python refuses to silently mix incompatible types, so `"5" + 3` raises a `TypeError` instead of guessing).',
      ],
      callout: {
        kind: 'mental-model',
        title: 'Why clear variable names beat clever short names',
        body: 'Write `learning_rate = 0.001` and `num_epochs = 20`, not `lr1 = 0.001` and `n = 20`. Python follows `snake_case` (lowercase words separated by underscores). Clear names let you debug your own ML pipeline six weeks later without decoding abbreviations.',
      },
    },
    {
      id: 'scalar-types',
      heading: 'The five everyday single-value types',
      paragraphs: [
        'Almost every program starts from five built-in scalar types: [[integer|integer]] (`int`) for exact whole numbers like `0`, `-4`, or `1_000_000`; [[float|float]] for fractional numbers like `3.14` or `0.001`; [[string|string]] (`str`) for text wrapped in quotes; [[boolean|boolean]] (`bool`) for `True` or `False`; and [[None|none]] to explicitly mark “no value here yet”.',
        'One classic shock awaits every newcomer to computing: **[[float]] arithmetic is slightly imprecise in binary**. Just as `1/3` cannot terminate in base 10 (`0.3333...`), `0.1` and `0.2` cannot terminate cleanly in base 2. So `0.1 + 0.2` evaluates to `0.30000000000000004`, and `0.1 + 0.2 == 0.3` is `False`! Never compare two floats for exact equality — check whether their difference is smaller than a tiny tolerance like `abs(a - b) < 1e-9` (or use `math.isclose(a, b)`).',
        'Also remember [[type casting]]: when data arrives from a user or a CSV file, numbers arrive as strings like `"42"`. Convert them explicitly with `int("42")` or `float("0.75")`. And for displaying values cleanly inside text, prefer an [[f-string]] like `f"Loss: {loss:.4f}"`.',
      ],
      code: {
        title: 'Core types, float precision, and f-strings',
        language: 'python',
        code: `import math

epochs = 10            # int
loss = 0.1 + 0.2       # float
model_name = "resnet"  # str
is_trained = True      # bool
best_checkpoint = None # NoneType

print(type(epochs).__name__, type(loss).__name__, type(best_checkpoint).__name__)
print("0.1 + 0.2 =", loss)
print("Exact == 0.3?", loss == 0.3)
print("math.isclose?", math.isclose(loss, 0.3))
print(f"Model={model_name} | epochs={epochs} | loss={loss:.2f}")`,
        output: `int float NoneType
0.1 + 0.2 = 0.30000000000000004
Exact == 0.3? False
math.isclose? True
Model=resnet | epochs=10 | loss=0.30`,
        explanation:
          '`type(x)` tells you the class of any object. `math.isclose()` is the safe way to compare floating-point values, and `:.2f` inside an f-string rounds for display without changing the stored number.',
      },
    },
    {
      id: 'collections',
      heading: 'Four containers: list, tuple, dict, and set',
      paragraphs: [
        'Machine learning is about collections of data, not one number at a time. Python gives you four workhorse containers, each tuned for a different job:',
        '• A **[[list]]** (`[10, 20, 30]`) is ordered and changeable. You reach items by [[zero-based index|index]] (`scores[0]` is `10`, `scores[-1]` is `30`), and slice ranges with `scores[0:2]` (which gives `[10, 20]`).',
        '• A **[[tuple]]** (`(224, 224, 3)`) is ordered and *unchangeable* (immutable). Use tuples for fixed records like image dimensions, RGB colours, or coordinates that should never accidentally lose an element.',
        '• A **[[dictionary]]** (`{"lr": 0.001, "batch_size": 32}`) maps keys to values. Built on a hash table, looking up `config["lr"]` stays nearly instant even with a million keys.',
        '• A **[[set]]** (`{"cat", "dog"}`) stores unique values with no duplicates and fast membership tests (`"cat" in labels` is `True`). Perfect for finding unique vocabulary words or class labels in a dataset.',
      ],
      table: {
        caption: 'Choosing the right Python container',
        headers: ['Type', 'Syntax', 'Ordered?', 'Mutable?', 'Best used for'],
        rows: [
          ['list', '[1, 2, 3]', 'Yes', 'Yes', 'Sequences that grow/change (loss history, rows)'],
          ['tuple', '(224, 224)', 'Yes', 'No', 'Fixed structure (shape, coordinate, RGB colour)'],
          ['dict', '{"a": 1}', 'Yes (3.7+)', 'Yes', 'Key → value lookups (hyperparameters, counts)'],
          ['set', '{"a", "b"}', 'No', 'Yes', 'Deduplicating and fast "x in s" checks'],
        ],
      },
    },
    {
      id: 'mutability-aliasing',
      heading: 'Mutability and aliasing: the #1 sneaky Python bug',
      paragraphs: [
        'Remember that variables are labels, not boxes. Now combine that with [[mutability]] (whether an object can be modified in place). Integers, floats, strings, and tuples are **immutable**: you can never alter `"hi"` in place, only build a new string. Lists, dicts, and sets are **mutable**: you can call `.append()` or assign `d["k"] = v` and change the existing object directly.',
        'Here is where [[aliasing]] bites almost every beginner. When you write `b = a` on a list, Python does **not** copy the list — it sticks a second label `b` onto the exact same list object! Changing `b.append(99)` silently changes `a` too. If you wanted an independent copy, write `b = a.copy()` (or `list(a)`).',
      ],
      code: {
        title: 'Aliasing vs making a real copy',
        language: 'python',
        code: `original = [1, 2, 3]
alias = original          # SAME list object!
clone = original.copy()   # NEW list object!

alias.append(99)
clone.append(500)

print("original:", original)
print("alias:   ", alias)
print("clone:   ", clone)
print("original is alias?", original is alias)
print("original is clone?", original is clone)`,
        output: `original: [1, 2, 3, 99]
alias:    [1, 2, 3, 99]
clone:    [1, 2, 3, 500]
original is alias? True
original is clone? False`,
        explanation:
          '`is` checks whether two labels point to the exact same object in memory. `alias` and `original` share identity, so mutating `alias` mutated `original`.',
      },
    },
    {
      id: 'truthiness',
      heading: 'Truthiness: what Python treats as empty or false',
      paragraphs: [
        'Python lets non-boolean values stand in for `True` or `False` inside conditions — a rule called [[truthy and falsy|truthy]]. The falsy values are compact and easy to memorise: `False`, `None`, `0`, `0.0`, and empty containers (`""`, `[]`, `()`, `{}`, `set()`). Nearly everything else is truthy.',
        'This makes Python checks clean: `if items:` asks “does this list have at least one item?” rather than `if len(items) > 0:`. Just be careful with numbers: `if score:` is `False` when `score == 0`, so when `0` is a valid measurement, always test `if score is not None:` instead.',
      ],
    },
  ],
  workedExamples: [
    {
      title: 'Representing one ML experiment config and safely copying it',
      prompt:
        'You run experiment A with `{"lr": 0.01, "layers": [64, 32]}` and want experiment B to use `lr = 0.001` without modifying experiment A’s config.',
      steps: [
        {
          label: 'Use dict.copy() (and notice nested lists!)',
          explanation:
            'A shallow copy `exp_b = exp_a.copy()` creates a new top-level dictionary, so changing `exp_b["lr"] = 0.001` leaves `exp_a["lr"]` untouched at `0.01`.',
        },
        {
          label: 'Watch out for nested mutable objects',
          explanation:
            'Both dicts still share the inner list `[64, 32]`! If you plan to append a layer to `exp_b["layers"]`, use `copy.deepcopy(exp_a)` so nested containers are copied too.',
          code: `import copy
exp_a = {"lr": 0.01, "layers": [64, 32]}
exp_b = copy.deepcopy(exp_a)
exp_b["lr"] = 0.001
exp_b["layers"].append(16)
print("A:", exp_a)
print("B:", exp_b)`,
          output: `A: {'lr': 0.01, 'layers': [64, 32]}
B: {'lr': 0.001, 'layers': [64, 32, 16]}`,
        },
      ],
      takeaway:
        'Whenever you clone a config or dataset containing lists inside dicts, ask yourself: “Am I copying only the outer wrapper, or the inner mutable objects too?”',
    },
  ],
  codeLab: {
    title: 'Dataset Record Inspector',
    filename: 'variables_lab.py',
    language: 'python',
    description:
      'Run this script to see real ML-style data represented with Python’s core types: list, tuple, dict, set, type casting, safe lookup, and f-string formatting.',
    code: `# variables_lab.py
raw_scores = ["88", "92", "88", "75", "95"]

# Type cast strings from CSV/input to integers
scores = [int(s) for s in raw_scores]
unique_scores = set(scores)
image_shape = (224, 224, 3)  # fixed tuple: (height, width, channels)

# Experiment metadata dictionary
run = {
    "name": "baseline_v1",
    "accuracy": 0.87654,
    "image_shape": image_shape,
    "notes": None,
}

print("Raw (str):     ", raw_scores)
print("Parsed (int):  ", scores)
print("Unique count:  ", len(unique_scores), sorted(unique_scores))
print("First & Last:  ", scores[0], "and", scores[-1])
print(f"Run {run['name']}: acc={run['accuracy']:.2%}, shape={run['image_shape']}")
print("Safe missing key:", run.get("dropout", 0.0))`,
    output: `Raw (str):      ['88', '92', '88', '75', '95']
Parsed (int):   [88, 92, 88, 75, 95]
Unique count:   4 [75, 88, 92, 95]
First & Last:   88 and 95
Run baseline_v1: acc=87.65%, shape=(224, 224, 3)
Safe missing key: 0.0`,
    experiments: [
      'Change `run.get("dropout", 0.0)` to `run["dropout"]` and observe the `KeyError` you get when reading a missing dict key directly.',
      'Try converting `"88.5"` with `int("88.5")` vs `float("88.5")` and read the `ValueError`.',
      'Try mutating `image_shape[0] = 128` to confirm tuples cannot be modified in place.',
    ],
  },
  commonMistakes: [
    {
      title: 'Using `=` (assignment) instead of `==` (equality check)',
      wrong: `if x = 5:
    print("five")`,
      right: `if x == 5:
    print("five")`,
      why: 'Single `=` attaches a label to a value. Double `==` asks “are these two values equal?” and returns a boolean.',
      fix: 'Use `==` in conditions and `=` only when assigning variables.',
    },
    {
      title: 'Expecting `b = a` to copy a list',
      wrong: `train = [1, 2, 3]
backup = train
train.append(4)  # backup now has 4 too!`,
      right: `train = [1, 2, 3]
backup = train.copy()
train.append(4)  # backup stays [1, 2, 3]`,
      why: 'Assignment only attaches another name label to the same list object in memory (aliasing).',
      fix: 'Call `.copy()` (or `copy.deepcopy()` for nested lists/dicts) when you need an independent duplicate.',
    },
    {
      title: 'Writing `if value:` when `0` is a legitimate value',
      wrong: `error_rate = 0.0
if error_rate:
    print("Recorded:", error_rate)  # skipped!`,
      right: `error_rate = 0.0
if error_rate is not None:
    print("Recorded:", error_rate)`,
      why: '`0` and `0.0` are falsy in Python, so `if error_rate:` treats a perfect 0.0 error rate the same as missing data.',
      fix: 'Check `is not None` explicitly whenever zero or empty string could be a valid measurement.',
    },
  ],
  exercises: [
    {
      id: 'm1-l3-ex1',
      difficulty: 'Warm-up',
      prompt: 'Given `labels = ["cat", "dog", "cat", "bird", "dog", "cat"]`, compute the number of total samples and the number of unique classes.',
      hint: 'Use `len(labels)` and `len(set(labels))`.',
      solution: 'There are 6 total samples and 3 unique classes (`cat`, `dog`, `bird`).',
      solutionCode: `labels = ["cat", "dog", "cat", "bird", "dog", "cat"]
print("Total:", len(labels), "Unique classes:", len(set(labels)))`,
    },
    {
      id: 'm1-l3-ex2',
      difficulty: 'Practice',
      prompt:
        'A user types their exam score `"84"` and bonus `"5"` (both strings). Write code that prints the numeric total `89` and formats it as `"Final score: 89/100"`. What would happen if you skipped `int()`?',
      hint: 'Cast both strings with `int()` before adding.',
      solution:
        'Without `int()`, `"84" + "5"` concatenates two strings into `"845"`. Casting gives `84 + 5 = 89`.',
      solutionCode: `score = "84"
bonus = "5"
total = int(score) + int(bonus)
print(f"Final score: {total}/100")`,
    },
    {
      id: 'm1-l3-ex3',
      difficulty: 'Stretch',
      prompt:
        'Predict what `a` and `b` print below before running it, and explain why `x` and `y` behave differently from `a` and `b`.',
      hint: 'Strings and ints are immutable; lists are mutable.',
      solution:
        '`a` and `b` both print `[1, 2, 3]` because both labels point to the same mutable list object. `x` prints `10` and `y` prints `11` because integers are immutable — `y = y + 1` builds a brand-new `11` object and moves the label `y` to it.',
      solutionCode: `a = [1, 2]
b = a
b.append(3)
print("a:", a, "b:", b)

x = 10
y = x
y = y + 1
print("x:", x, "y:", y)`,
    },
  ],
  quiz: [
    {
      id: 'm1-l3-q1',
      question: 'Which Python container is ordered, immutable, and best for a fixed image shape like `(224, 224, 3)`?',
      options: ['list', 'tuple', 'dict', 'set'],
      answerIndex: 1,
      explanation: 'A tuple is ordered and immutable, preventing accidental edits to fixed structural dimensions.',
    },
    {
      id: 'm1-l3-q2',
      question: 'Why does `0.1 + 0.2 == 0.3` evaluate to `False` in Python?',
      options: [
        'Python has a bug in its addition operator.',
        'Because `0.1` and `0.2` cannot be represented exactly in finite binary floating-point.',
        'Because `==` only works on integers.',
        'Because floats are mutable objects.',
      ],
      answerIndex: 1,
      explanation:
        'Binary floating-point approximates certain base-10 fractions (like 0.1 and 0.2), so the sum is `0.30000000000000004`. Use `math.isclose()` for comparisons.',
    },
    {
      id: 'm1-l3-q3',
      question: 'What happens after running `a = [10, 20]; b = a; b.append(30)`?',
      options: [
        '`a` is `[10, 20]` and `b` is `[10, 20, 30]`.',
        'Both `a` and `b` are `[10, 20, 30]` because they reference the same list object.',
        'Python raises a TypeError because lists cannot be assigned twice.',
        '`a` is cleared and becomes `[]`.',
      ],
      answerIndex: 1,
      explanation:
        'Assignment creates an alias (a second label pointing to the same list). Use `b = a.copy()` to make an independent list.',
    },
    {
      id: 'm1-l3-q4',
      question: 'What does `dict.get("timeout", 30)` return when `"timeout"` is NOT in the dictionary?',
      options: ['Raises KeyError', 'Returns None', 'Returns 30', 'Returns False'],
      answerIndex: 2,
      explanation:
        '`.get(key, default)` safely returns the fallback value (`30`) instead of crashing with `KeyError`.',
    },
  ],
};

export default LESSON;
