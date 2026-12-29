/**
 * AI & Machine Learning course curriculum.
 *
 * A course is a list of modules. Each module has a title, a short description,
 * and a list of lessons. Each lesson has an id, a title, a summary, and a
 * list of keywords that are explained in place. Adding a new course means adding
 * a new file like this one and registering it in src/data/courses.js (which
 * does not exist yet). For now this is the only course.
 */

export const AI_ML_COURSE = {
  id: 'ai-ml',
  title: 'Artificial Intelligence and Machine Learning: From Zero to Advanced',
  subtitle: 'Computers, Python, maths, data, classic machine learning, neural networks, deep learning, computer vision, natural language processing, transformers and large language models, generative models, reinforcement learning, evaluation, MLOps, ethics and safety, and capstone projects.',
  modules: [
    {
      id: 'm1',
      title: 'Module 1: Computers and Python',
      summary: 'What a computer actually is, how to talk to it in Python, and how to store and move data.',
      lessons: [
        {
          id: 'm1-l1',
          title: 'What a computer is',
          summary: 'Hardware, software, memory, storage, and the CPU. Why a computer is a machine that follows instructions.',
          keywords: ['CPU', 'RAM', 'storage', 'program', 'instruction'],
        },
        {
          id: 'm1-l2',
          title: 'Python: your first program',
          summary: 'Install Python, write print("Hello"), run it, and read the error when you make a typo.',
          keywords: ['Python', 'interpreter', 'syntax', 'error'],
        },
        {
          id: 'm1-l3',
          title: 'Variables and types',
          summary: 'Numbers, text, booleans, lists, dictionaries. What a variable is and why names matter.',
          keywords: ['variable', 'integer', 'float', 'string', 'boolean', 'list', 'dictionary'],
        },
      ],
    },
    {
      id: 'm2',
      title: 'Module 2: Mathematics for Machine Learning',
      summary: 'Linear algebra, calculus, probability and statistics, explained for people who have not seen them before.',
      lessons: [
        {
          id: 'm2-l1',
          title: 'Vectors and matrices',
          summary: 'A vector is a list of numbers. A matrix is a table of numbers. Why they are the language of data.',
          keywords: ['vector', 'matrix', 'dimension', 'scalar'],
        },
        {
          id: 'm2-l2',
          title: 'Derivatives and gradients',
          summary: 'How fast something changes. The gradient tells a model which way to adjust.',
          keywords: ['derivative', 'gradient', 'slope', 'rate of change'],
        },
        {
          id: 'm2-l3',
          title: 'Probability and statistics',
          summary: 'Chance, distributions, mean, variance, and how to measure uncertainty.',
          keywords: ['probability', 'distribution', 'mean', 'variance', 'standard deviation'],
        },
      ],
    },
  ],
};

export const COURSES = [AI_ML_COURSE];