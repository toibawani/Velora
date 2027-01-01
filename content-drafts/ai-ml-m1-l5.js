export const REPLACES = 'ai-ml/m1-l5';

export const GLOSSARY = [
  {
    term: 'function',
    definition:
      'A reusable block of code that performs a specific task. You define it once and call it many times, passing different arguments each time.',
  },
  {
    term: 'argument',
    definition:
      'A value that you pass to a function when you call it. The function can use the argument inside its body.',
  },
  {
    term: 'parameter',
    definition:
      'A variable listed inside the function definition that receives the argument value when the function is called.',
  },
  {
    term: 'return',
    definition:
      'A statement that causes a function to stop executing and send a result back to the caller.',
  },
  {
    term: 'scope',
    definition:
      'The part of the program where a variable name is recognized. Variables defined inside a function are local to that function; variables defined at the top level are global.',
  },
  {
    term: 'recursion',
    definition:
      'A function that calls itself, either directly or indirectly, until some base case stops the recursion.',
  },
  {
    term: 'higher-order function',
    definition:
      'A function that either takes one or more functions as arguments or returns a function as its result.',
  },
  {
    term: 'default argument',
    definition:
      'A parameter that assumes a default value if no argument is supplied during the function call.',
  },
  {
    term: 'keyword argument',
    definition:
      'An argument identified by its parameter name rather than by position, written as `name=value` when calling the function.',
  },
];

const lesson = {
  id: 'm1-l5',
  title: 'Functions',
  kicker: 'Reusable blocks of code. Arguments, return values, and why they keep code clean',
  minutes: 14,
  replaces: 'ai-ml/m1-l5',
  story:
    'Functions are the primary way to organise code into reusable pieces. Instead of copying and pasting the same five lines in three different places, you write one function with a name like `predict_price()` and call it from three locations. This not only reduces repetition but also makes the code easier to debug: if the function has a bug, you fix it in one place and all callers benefit immediately. In machine learning, functions appear at every level: from the forward pass of a single layer to the training loop that runs for millions of steps.',
  sections: [
    {
      heading: 'Defining and calling functions',
      body:
        'A function definition starts with the `def` keyword, followed by the function name and a parenthesised list of [[parameter|parameters]]. The body is indented and ends with an optional `return` statement that sends a value back to the caller. To call (or invoke) the function, use the name followed by parentheses and optionally supply [[argument|arguments]] for each parameter.\n\nExample:\n```python\ndef add(a, b):\n    return a + b\n\nresult = add(3, 5)  # result is 8\n```\n\nPython evaluates the function body, and the `return` value becomes the result of the function call.',
    },
    {
      heading: 'Arguments vs parameters',
      body:
        'A [[parameter]] is a variable listed inside the function definition that receives the argument value when the function is called. An [[argument]] is the actual value you supply in the call. Python supports positional arguments (position matters), default arguments (the parameter assumes a value if you omit it), and keyword arguments (identified by parameter name, not position).\n\nExample:\n```python\ndef greet(name, greeting="Hello"):\n    return f"{greeting}, {name}!"\n\nprint(greet("Alice"))           # "Hello, Alice!" — uses default\nprint(greet("Alice", "Hi"))    # "Hi, Alice!" — overrides default\nprint(greet(greeting="Hey", "Bob"))  # "Hey, Bob!" — keyword first, then positional'`,\n      ',
    },
    {
      heading: 'Scope: local vs global',
      body:
        'Variables defined inside a function are [[local|scope]] to that function: they exist only while the function is running, and you cannot access them from outside. Variables defined at the top level of a script are [[global|scope]]: they can be read from anywhere, but can be shadowed by a local variable with the same name.\n\nPython looks for a variable in the local scope first, then in the enclosing function scopes, then in the global (module) scope, and finally in built‑ins. This "LEGB rule" explains why a local variable with the same name as a global one inside a function appears to "override" the global.',
    },
    {
      heading: 'Recursion and higher‑order functions',
      body:
        'A [[recursion|function]] that calls itself, either directly or indirectly, until some base case stops the recursion. Recursion is natural for problems that have a self‑similar structure, such as traversing a tree or computing a factorial.\n\nA [[higher-order function]] is a function that either takes one or more functions as arguments or returns a function as its result. Python\'s built‑in higher‑order functions include `map(f, seq)` (applies `f` to each element), `filter(pred, seq)` (keeps elements where `pred` is True), and `sorted(seq, key=f)` (sorts by the result of `f`).',
    },
    {
      heading: 'A worked example: function for model hyperparameter config',
      body:
        'Suppose you want to create configuration dictionaries for three ML experiments, each with a different learning rate and number of layers. Instead of writing the dictionary three times, you can write one function that returns the dict with different values each time you call it.\n\n```python\ndef make_config(layers, lr):\n    return {"layers": layers, "lr": lr}\n\nexp_a = make_config([64, 32], 0.01)\nexp_b = make_config([128, 64, 32], 0.001)\nexp_c = make_config([256], 0.1)\n\nprint("A:", exp_a)\nprint("B:", exp_b)\nprint("C:", exp_c)\n```\n\nThis pattern prevents the aliasing bug: each call to `make_config` creates a brand‑new dictionary object, so `exp_a`, `exp_b`, and `exp_c` are independent. If you had written the dictionaries by hand and then did `exp_b = exp_a`, both variables would point to the same object (aliasing), and changing one would silently change the other.\n\n**Takeaway**. Whenever you find yourself writing the same code structure with only the data changing, wrap it in a function. It reduces repetition, prevents aliasing bugs, and makes your intent clearer.',
      },
    },
    {
      heading: 'Default and keyword arguments',
      body:
        'A [[default argument]] is a parameter that assumes a default value if no argument is supplied during the function call. For example, `def greet(name, greeting="Hello")` lets you call `greet("Alice")` and get `"Hello, Alice!"`, or `greet("Alice", "Hi")` and get `"Hi, Alice!"`.\n\nA [[keyword argument]] is an argument identified by its parameter name rather than by position, written as `name=value` when calling the function. This makes function calls more readable and allows you to skip parameters that have default values. For example, `greet(greeting="Hey", name="Bob")` works even though the order is different from the definition.\n\nBe careful with default arguments that are mutable objects like lists or dictionaries. Python evaluates the default value once when the function is defined, not each time the function is called. So `def add_item(item, items=[])` creates one shared list that all calls use, which can cause surprising bugs. The safe pattern is `def add_item(item, items=None): if items is None: items = []`.\n\nExample:\n```python\ndef add_item(item, items=None):\n    if items is None:\n        items = []\n    items.append(item)\n    return items\n\nprint(add_item(1))  # [1]\nprint(add_item(2))  # [2], not [1, 2] — each call gets a fresh list\n```',
    },
    {
      heading: 'Self‑check questions',
      body:
        '1. What is the difference between a function\'s [[parameter]] and its [[argument]]?\n   Answer: A parameter is a variable in the function definition; an argument is the value you pass when calling the function.\n\n   [[Self-check answer|Show answer]]\n\n2. What will the following code print?\n   ```python\ndef f(x):\n    return x + 1\n\nprint(f(5))\n```\n   Answer: `6`.\n\n   [[Self-check answer 2|Show answer]]\n\n3. What does the LEGB rule stand for?\n   Answer: Local, Enclosing, Global, Built‑ins. It is the order Python uses to resolve variable names.\n\n   [[Self-check answer 3|Show answer]]\n\n4. Write a function `square(n)` that returns `n` squared, and call it with `square(7)`.\n\n   Answer: `def square(n): return n * n; print(square(7))` prints `49`.\n\n   [[Self-check answer 4|Show answer]]',
    },
  ],
  connections: [
    'Variables: function parameters are just another kind of variable label.',
    'Control flow: functions let you encapsulate conditional and loop logic.',
    'ML pipeline: the forward pass, loss computation, and optimizer step are all implemented as functions.',
  ],
  uncertainty:
    'The exact number of nested function calls that Python can handle before hitting the recursion limit depends on the interpreter implementation and available stack size. Tail‑call optimisation is not guaranteed in standard Python, so very deep recursion can raise `RecursionError`.',
  career:
    'Software engineer, data engineer, ML engineer. The work combines clean code practices, problem decomposition, and system design.',
  sources: [
    {
      label: 'OpenStax College Physics, Chapter on Programming and AI',
      url: 'https://openstax.org/books/physics/functions',
    },
    {
      label: 'Flatt, Programming in Python 3: A Complete Introduction to the Python Language, 2nd edition',
      url: 'https://www.amazon.com/Programming-Python-3-Complete-Introduction/dp/0134278525',
    },
    {
      label: 'Wikipedia, "Function (computer programming)"',
      url: 'https://en.wikipedia.org/wiki/Function_(computer_programming)',
    },
  ],
};

export default lesson;
