const LESSON = {
  id: 'm1-l4',
  moduleId: 'm1',
  order: 4,
  title: 'Control flow',
  summary:
    'Conditionals (if/elif/else), short-circuit logic, for and while loops, accumulator patterns, break/continue, off-by-one bugs, and list comprehensions.',
  readMinutes: 15,
  keywords: [
    'control flow',
    'conditional',
    'boolean',
    'short-circuit',
    'iteration',
    'iterable',
    'loop',
    'infinite loop',
    'off-by-one',
    'sentinel',
    'list comprehension',
    'accumulator',
    'indentation',
  ],
  overview:
    'By the end of this lesson you will write clean branching logic with `if`/`elif`/`else`, avoid classic loop mistakes (off-by-one errors, infinite loops, and mutating a list while iterating), implement the accumulator pattern used in ML training loops, and use list comprehensions judiciously.',
  sections: [
    {
      id: 'branching',
      heading: 'Choosing paths: if, elif, and else',
      paragraphs: [
        'Without [[control flow]], a script runs every line from top to bottom once and stops. A [[conditional]] lets your program inspect data and pick exactly one branch.',
        'Python tests conditions strictly **from top to bottom** and executes the **first** branch whose expression evaluates to `True`, skipping all remaining `elif` and `else` blocks. That order matters enormously: if you check `score >= 60` before `score >= 90`, a score of `95` matches `>= 60` first and never reaches the `>= 90` branch!',
        'Combine conditions with `and`, `or`, and `not`. Python uses [[short-circuit evaluation|short-circuit]]: in `count > 0 and total / count > 5`, if `count` is `0`, Python stops immediately at the left side and never attempts the division — preventing a `ZeroDivisionError`.',
      ],
      code: {
        title: 'Ordered grading branches & safe short-circuit check',
        language: 'python',
        code: `scores = [94, 76, 52, 0]

for score in scores:
    if score >= 90:
        grade = "A"
    elif score >= 75:
        grade = "B"
    elif score >= 60:
        grade = "C"
    else:
        grade = "Needs review"
    print(f"Score {score:3} -> {grade}")

count, total = 0, 0
if count > 0 and (total / count) > 5:
    print("Average above 5")
else:
    print("Safe: avoided dividing by zero")`,
        output: `Score  94 -> A
Score  76 -> B
Score  52 -> Needs review
Score   0 -> Needs review
Safe: avoided dividing by zero`,
        explanation:
          'Notice how checking highest threshold first ensures `94` receives `"A"` instead of being swallowed by `>= 60`. The short-circuit `count > 0 and ...` prevents crashing when `count == 0`.',
      },
    },
    {
      id: 'for-loops',
      heading: 'Repeating over data: for loops and iterables',
      paragraphs: [
        'A `for` [[loop]] steps through every element of an [[iterable]] (a list, string, tuple, dict, set, or `range()`) one [[iteration]] at a time. In Python, you iterate directly over the **items themselves** (`for label in labels:`), not by awkwardly indexing `range(len(labels))`.',
        'When you genuinely need both the position number *and* the item, use `enumerate(items)`. And when you need to walk two parallel lists together — like `predictions` and `ground_truth` when computing ML model accuracy — use `zip(predictions, ground_truth)`.',
        'Watch out for `range(start, stop, step)`: the `stop` value is **always excluded**. `range(5)` yields `0, 1, 2, 3, 4` (five numbers, stopping before `5`). Forgetting that half-open rule is the #1 cause of [[off-by-one]] errors.',
      ],
      table: {
        caption: 'Python loop helpers every ML programmer uses daily',
        headers: ['Helper', 'Example', 'What it gives you'],
        rows: [
          ['range(stop)', 'range(3)', '0, 1, 2 (stop excluded!)'],
          ['enumerate(seq)', 'enumerate(["a", "b"])', '(0, "a"), (1, "b")'],
          ['zip(a, b)', 'zip(preds, truth)', 'Pairs items side by side'],
          ['dict.items()', 'config.items()', '(key, value) pairs'],
        ],
      },
    },
    {
      id: 'while-and-control',
      heading: 'Repeating until a condition changes: while, break, and continue',
      paragraphs: [
        'Use a `for` loop when you know *what collection* you are looping over. Use a `while` loop when you want to keep repeating **until some condition becomes false** — for example, training a model until the error drops below a target threshold, or reading user commands until they type a [[sentinel value|sentinel]] like `"quit"`.',
        'Inside any loop, `break` exits the loop immediately, and `continue` skips the rest of the current iteration and jumps straight to the next one.',
        'Every `while` loop carries one strict responsibility: something inside the loop body must eventually make the condition `False` (or hit `break`). Forget to update that variable and you create an [[infinite loop]] that spins until you press `Ctrl+C`.',
      ],
      code: {
        title: 'Simulated training loop using while + break',
        language: 'python',
        code: `loss = 1.0
epoch = 0
max_epochs = 10
target_loss = 0.25

while loss > target_loss:
    epoch += 1
    loss = loss * 0.7  # simulated drop each epoch
    print(f"Epoch {epoch:2}: loss = {loss:.4f}")
    if epoch >= max_epochs:
        print("Stopped: reached max_epochs safety cap.")
        break`,
        output: `Epoch  1: loss = 0.7000
Epoch  2: loss = 0.4900
Epoch  3: loss = 0.3430
Epoch  4: loss = 0.2401`,
        explanation:
          'This mirrors real ML early stopping: stop as soon as `loss <= target_loss`, OR stop at `max_epochs` so a broken learning rate can never trap your machine in an infinite loop.',
      },
    },
    {
      id: 'accumulator-and-comprehensions',
      heading: 'The accumulator pattern and list comprehensions',
      paragraphs: [
        'Most real loops follow the [[accumulator pattern|accumulator]]: start a variable before the loop (`total = 0`, `correct = 0`, or `clean = []`), update it inside each pass, and inspect it after the loop finishes.',
        'When your loop simply transforms or filters a list into a new list, a [[list comprehension]] expresses the same logic in one clean line: `[x for x in values if x > 0]`. Read it as English: “give me `x` for each `x` in `values` if `x > 0`.” If the logic needs multiple branches or nested steps, stick with a regular `for` loop — clarity always beats cleverness.',
      ],
    },
  ],
  workedExamples: [
    {
      title: 'Computing classification accuracy from predictions and labels',
      prompt:
        'Given `y_true = ["cat", "dog", "cat", "bird", "dog"]` and `y_pred = ["cat", "cat", "cat", "bird", "dog"]`, compute the fraction of correct predictions and print the percentage.',
      steps: [
        {
          label: 'Guard against an empty list',
          explanation: 'If there are no items, dividing by `len(y_true)` would crash with `ZeroDivisionError`.',
        },
        {
          label: 'Pair predictions and truth with zip()',
          explanation:
            'Use an accumulator `correct = 0`. Loop `for truth, pred in zip(y_true, y_pred):` and increment `correct += 1` whenever `truth == pred`.',
        },
        {
          label: 'Check by hand',
          explanation: 'Matches are index 0 (cat), index 2 (cat), index 3 (bird), index 4 (dog) → 4 out of 5 = `80.0%`.',
          code: `y_true = ["cat", "dog", "cat", "bird", "dog"]
y_pred = ["cat", "cat", "cat", "bird", "dog"]

correct = 0
for truth, pred in zip(y_true, y_pred):
    if truth == pred:
        correct += 1

accuracy = correct / len(y_true)
print(f"Correct: {correct}/{len(y_true)} ({accuracy:.1%})")`,
          output: `Correct: 4/5 (80.0%)`,
        },
      ],
      takeaway:
        'You just implemented the core accuracy metric used to evaluate classifiers across machine learning — using only `zip`, `for`, `if`, and an accumulator.',
    },
  ],
  codeLab: {
    title: 'Data Cleaning & Accuracy Loop',
    filename: 'control_flow_lab.py',
    language: 'python',
    description:
      'Run this script to filter bad sensor readings with `continue`, detect early stopping, and compute summary stats and prediction accuracy.',
    code: `# control_flow_lab.py
raw_readings = [21.5, None, 22.0, -999, 23.1, 22.4, None]

# 1. Clean readings (skip missing and sentinel -999 values)
clean = []
skipped = 0
for value in raw_readings:
    if value is None or value == -999:
        skipped += 1
        continue
    clean.append(value)

print("Clean readings:", clean)
print("Skipped bad values:", skipped)
print(f"Mean reading: {sum(clean) / len(clean):.2f}")

# 2. List comprehension: readings strictly above 22.0
warm = [r for r in clean if r > 22.0]
print("Warm (> 22.0):", warm)

# 3. Enumerate example: flag the first reading above 23.0
for idx, r in enumerate(clean):
    if r > 23.0:
        print(f"First spike at index {idx}: {r}")
        break`,
    output: `Clean readings: [21.5, 22.0, 23.1, 22.4]
Skipped bad values: 3
Mean reading: 22.25
Warm (> 22.0): [23.1, 22.4]
First spike at index 2: 23.1`,
    experiments: [
      'Change the threshold `r > 23.0` to `r > 25.0` and notice nothing prints. Add an `else:` clause after the `for` loop (Python supports `for...else`!) to print `"No spike found"`.',
      'Rewrite the cleaning step as a single list comprehension: `[v for v in raw_readings if v is not None and v != -999]`.',
      'Replace `continue` with `break` and see how many readings get processed.',
    ],
  },
  commonMistakes: [
    {
      title: 'Checking `if` conditions in the wrong order',
      wrong: `if score >= 50:
    grade = "Pass"
elif score >= 90:
    grade = "Distinction"  # never reached!`,
      right: `if score >= 90:
    grade = "Distinction"
elif score >= 50:
    grade = "Pass"`,
      why: 'Python stops at the very first matching branch. A score of 95 matches `>= 50` and silently skips `>= 90`.',
      fix: 'Order overlapping numeric ranges strictly from most specific (highest or lowest) to broadest.',
    },
    {
      title: 'Off-by-one mistake with `range()`',
      wrong: `# Meant to print 1 through 5
for i in range(1, 5):
    print(i)  # prints 1, 2, 3, 4`,
      right: `for i in range(1, 6):
    print(i)  # prints 1, 2, 3, 4, 5`,
      why: '`range(start, stop)` always stops *before* `stop` (half-open interval).',
      fix: 'Add `+ 1` to the upper bound whenever you want an inclusive end number.',
    },
    {
      title: 'Removing items from a list while looping over that same list',
      wrong: `nums = [1, 2, 3, 4]
for n in nums:
    if n % 2 == 0:
        nums.remove(n)  # skips elements!`,
      right: `nums = [1, 2, 3, 4]
odds = [n for n in nums if n % 2 != 0]`,
      why: 'Deleting an element shifts every later element left by one index while the loop’s internal pointer still advances, causing Python to skip right over the neighbour.',
      fix: 'Build a new filtered list instead of mutating the list you are currently iterating.',
    },
  ],
  exercises: [
    {
      id: 'm1-l4-ex1',
      difficulty: 'Warm-up',
      prompt: 'Use a `for` loop and an accumulator to compute the sum of all even numbers from 1 to 20 (inclusive). Expected answer: `110`.',
      hint: 'Check `n % 2 == 0` inside `range(1, 21)`.',
      solution: 'Using `range(1, 21)` includes `20`. The even numbers sum to `110`.',
      solutionCode: `total = 0
for n in range(1, 21):
    if n % 2 == 0:
        total += n
print(total)  # 110`,
    },
    {
      id: 'm1-l4-ex2',
      difficulty: 'Practice',
      prompt:
        'Given `losses = [1.4, 0.9, 0.65, 0.64, 0.635, 0.4]`, find the **first** epoch index (1-based) where the loss drops below `0.7`, print it, and stop looping immediately.',
      hint: 'Use `enumerate(losses, start=1)` and `break`.',
      solution: 'Epoch 3 has loss `0.65`, which is the first value below `0.7`.',
      solutionCode: `losses = [1.4, 0.9, 0.65, 0.64, 0.635, 0.4]
for epoch, loss in enumerate(losses, start=1):
    if loss < 0.7:
        print(f"First below 0.7 at epoch {epoch}: {loss}")
        break`,
    },
    {
      id: 'm1-l4-ex3',
      difficulty: 'Stretch',
      prompt:
        'Count how many times each class appears in `labels = ["spam", "ham", "spam", "spam", "ham", "promo"]` using a plain dictionary (without importing `Counter`).',
      hint: 'Use `counts[label] = counts.get(label, 0) + 1` inside the loop.',
      solution: '`.get(label, 0)` avoids a `KeyError` on the first sighting of a label.',
      solutionCode: `labels = ["spam", "ham", "spam", "spam", "ham", "promo"]
counts = {}
for label in labels:
    counts[label] = counts.get(label, 0) + 1
print(counts)  # {'spam': 3, 'ham': 2, 'promo': 1}`,
    },
  ],
  quiz: [
    {
      id: 'm1-l4-q1',
      question: 'Which numbers does `list(range(2, 6))` produce?',
      options: ['[2, 3, 4, 5, 6]', '[2, 3, 4, 5]', '[3, 4, 5, 6]', '[0, 1, 2, 3, 4, 5]'],
      answerIndex: 1,
      explanation: '`range(start, stop)` starts at `start` (inclusive) and ends before `stop` (exclusive), giving `[2, 3, 4, 5]`.',
    },
    {
      id: 'm1-l4-q2',
      question: 'What does `continue` do inside a loop?',
      options: [
        'Immediately terminates the entire program.',
        'Exits the loop completely.',
        'Skips the rest of the current iteration and jumps to the next iteration of the loop.',
        'Restarts the loop from index 0.',
      ],
      answerIndex: 2,
      explanation: '`continue` skips only the remainder of the current pass; `break` exits the loop entirely.',
    },
    {
      id: 'm1-l4-q3',
      question: 'Why does `count > 0 and (total / count) > 5` NOT crash when `count` is `0`?',
      options: [
        'Python ignores division by zero inside if statements.',
        'Short-circuit evaluation stops after `count > 0` is False, so `total / count` is never executed.',
        '`total / 0` returns 0.0 in Python.',
        'Because `and` evaluates right-to-left.',
      ],
      answerIndex: 1,
      explanation: 'For `A and B`, if `A` is already `False`, the whole expression must be `False`, so Python never evaluates `B`.',
    },
    {
      id: 'm1-l4-q4',
      question: 'What is the safest way to filter out even numbers from `nums = [1, 2, 3, 4]`?',
      options: [
        'Call `nums.remove(n)` inside `for n in nums:`.',
        'Build a new list: `[n for n in nums if n % 2 != 0]`.',
        'Use `while True:` without a break.',
        'Replace `nums` with a tuple before calling `.remove()`.',
      ],
      answerIndex: 1,
      explanation: 'Mutating a list while iterating over it skips elements due to index shifting; constructing a new list avoids the bug cleanly.',
    },
  ],
};

export default LESSON;
