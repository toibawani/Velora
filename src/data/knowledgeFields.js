import { DEEP_DIVE_FIELDS } from './deepDivesAtlas';

const list = (...items) => items;
const makeModule = (name, topics) => ({ name, topics: list(...topics) });

/**
 * Metadata-only editorial curriculum for the authenticated home page. Keeping
 * this separate from curriculum.js prevents the home screen from loading every
 * full lesson payload before the learner chooses a subject.
 */
export const KNOWLEDGE_FIELDS = [
  {
    id: 'science',
    label: 'Science',
    eyebrow: 'The natural world',
    description: 'From classical mechanics to quantum information, explore the rules that make the universe predictable.',
    lessonFieldId: 'physics',
    disciplines: [
      {
        id: 'physics',
        name: 'Physics',
        description: 'Motion, matter, energy, space, time, and the fundamental forces.',
        modules: [
          makeModule('Classical Mechanics', ['Motion', 'Force', 'Work, Energy & Power', 'Momentum', 'Gravitation', 'Rotational Motion', 'Oscillations']),
          makeModule('Thermodynamics', ['Heat', 'Temperature', 'Laws of Thermodynamics', 'Entropy', 'Heat Engines']),
          makeModule('Electromagnetism', ['Electric Charge', 'Electric Fields', 'Electric Potential', 'Current Electricity', 'Magnetism', 'Electromagnetic Induction', 'Maxwell’s Equations']),
          makeModule('Optics', ['Reflection', 'Refraction', 'Lenses', 'Mirrors', 'Interference', 'Diffraction', 'Polarization']),
          makeModule('Waves', ['Mechanical Waves', 'Sound', 'Wave Motion', 'Resonance']),
          makeModule('Modern Physics', ['Special Relativity', 'General Relativity', 'Photoelectric Effect', 'Atomic Physics', 'Nuclear Physics', 'Particle Physics']),
          makeModule('Quantum Physics', ['Wave-Particle Duality', 'Quantum States', 'Uncertainty Principle', 'Superposition', 'Quantum Entanglement', 'Quantum Tunneling', 'Quantum Field Theory', 'Quantum Computing', 'Quantum Information']),
          makeModule('Condensed Matter Physics', ['Solids', 'Crystals', 'Semiconductors', 'Superconductivity', 'Nanophysics']),
          makeModule('Plasma Physics', ['Plasma Physics']),
          makeModule('Astrophysics', ['Astrophysics']),
          makeModule('Cosmology', ['Cosmology']),
          makeModule('Biophysics', ['Biophysics']),
          makeModule('Computational Physics', ['Computational Physics'])
        ]
      },
      {
        id: 'chemistry',
        name: 'Chemistry',
        description: 'Matter, its properties, its reactions, and the molecular machinery of life.',
        modules: [
          makeModule('Physical Chemistry', ['Atomic Structure', 'Chemical Bonding', 'Thermodynamics', 'Chemical Equilibrium', 'Chemical Kinetics', 'Electrochemistry', 'Solutions']),
          makeModule('Organic Chemistry', ['Hydrocarbons', 'Functional Groups', 'Reactions', 'Polymers', 'Biomolecules']),
          makeModule('Inorganic Chemistry', ['Periodic Table', 'Metals', 'Non-metals', 'Coordination Chemistry', 'Minerals']),
          makeModule('Analytical Chemistry', ['Chemical Analysis', 'Spectroscopy', 'Chromatography']),
          makeModule('Biochemistry', ['Proteins', 'Carbohydrates', 'Lipids', 'Enzymes', 'DNA & RNA', 'Metabolism']),
          makeModule('Nuclear Chemistry', ['Nuclear Chemistry']),
          makeModule('Environmental Chemistry', ['Environmental Chemistry']),
          makeModule('Industrial Chemistry', ['Industrial Chemistry']),
          makeModule('Materials Chemistry', ['Materials Chemistry']),
          makeModule('Computational Chemistry', ['Computational Chemistry']),
          makeModule('Medicinal Chemistry', ['Medicinal Chemistry'])
        ]
      },
      {
        id: 'biology',
        name: 'Biology',
        description: 'The structures, processes, and histories of living organisms.',
        modules: [
          makeModule('Cell Biology', ['Cell Structure', 'Organelles', 'Cell Division', 'Cell Signaling']),
          makeModule('Molecular Biology', ['DNA', 'RNA', 'Gene Expression', 'Protein Synthesis']),
          makeModule('Genetics', ['Heredity', 'Mutations', 'Genetic Disorders', 'Genomics']),
          makeModule('Microbiology', ['Bacteria', 'Viruses', 'Fungi', 'Protozoa']),
          makeModule('Botany', ['Plant Structure', 'Plant Physiology', 'Reproduction', 'Plant Evolution']),
          makeModule('Zoology', ['Animal Anatomy', 'Animal Physiology', 'Animal Behaviour']),
          makeModule('Human Biology', ['Anatomy', 'Physiology', 'Nervous System', 'Circulatory System', 'Respiratory System', 'Digestive System', 'Endocrine System']),
          makeModule('Ecology', ['Ecosystems', 'Food Chains', 'Biodiversity', 'Conservation']),
          makeModule('Evolution', ['Natural Selection', 'Adaptation', 'Speciation']),
          makeModule('Specialized Fields', ['Biotechnology', 'Bioinformatics', 'Neuroscience', 'Immunology', 'Marine Biology', 'Genetics & Genomics'])
        ]
      },
      {
        id: 'earth-environmental-science',
        name: 'Earth & Environmental Science',
        description: 'The systems that shape our planet, its resources, and its future.',
        modules: [
          makeModule('Earth Systems', ['Geology', 'Geophysics', 'Meteorology', 'Climatology', 'Oceanography', 'Hydrology', 'Soil Science', 'Environmental Science']),
          makeModule('Natural Disasters', ['Earthquakes', 'Volcanoes', 'Tsunamis', 'Landslides']),
          makeModule('Environmental Futures', ['Climate Change', 'Conservation', 'Pollution', 'Natural Resources'])
        ]
      },
      {
        id: 'space-science',
        name: 'Space Science',
        description: 'Observation, exploration, and the physics of the universe beyond Earth.',
        modules: [
          makeModule('Astronomy', ['Stars', 'Planets', 'Moons', 'Asteroids', 'Comets', 'Meteors']),
          makeModule('Astrophysics', ['Stellar Physics', 'Black Holes', 'Neutron Stars', 'Galaxies']),
          makeModule('Cosmology', ['Big Bang', 'Dark Matter', 'Dark Energy', 'Expansion of Universe', 'Multiverse Theories']),
          makeModule('Planetary Science', ['Planetary Science']),
          makeModule('Space Exploration', ['Rockets', 'Satellites', 'Space Stations', 'Space Missions']),
          makeModule('Emerging Frontiers', ['Exoplanets', 'Astrobiology', 'Space Technology'])
        ]
      },
      {
        id: 'computer-science',
        name: 'Computer Science',
        description: 'Computation, information, intelligent systems, and the architecture of the digital world.',
        modules: [
          makeModule('Foundations', ['Programming', 'Algorithms & Data Structures', 'Computer Architecture', 'Operating Systems', 'Databases', 'Computer Networks']),
          makeModule('Intelligence & Robotics', ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Computer Vision', 'Natural Language Processing', 'Robotics']),
          makeModule('Computing Systems', ['Cloud Computing', 'Distributed Systems', 'Quantum Computing']),
          makeModule('Human-Centered Computing', ['Web Development', 'Software Engineering', 'Human-Computer Interaction', 'Cybersecurity'])
        ]
      }
    ]
  },
  {
    id: 'philosophy',
    label: 'Philosophy',
    eyebrow: 'How to think and live',
    description: 'Study reality, knowledge, morality, logic, beauty, and the traditions that shaped human thought.',
    lessonFieldId: 'philosophy',
    disciplines: [
      {
        id: 'philosophy-branches',
        name: 'Branches',
        description: 'The core questions and methods that define philosophy.',
        modules: [
          makeModule('Metaphysics', ['Reality', 'Existence', 'Being', 'Time', 'Space', 'Free Will', 'Determinism']),
          makeModule('Epistemology', ['Knowledge', 'Truth', 'Belief', 'Skepticism', 'Reason']),
          makeModule('Ethics', ['Morality', 'Virtue', 'Duty', 'Consequentialism', 'Applied Ethics']),
          makeModule('Logic', ['Deductive Reasoning', 'Inductive Reasoning', 'Arguments', 'Fallacies']),
          makeModule('Aesthetics', ['Beauty', 'Art', 'Taste']),
          makeModule('Political Philosophy', ['Justice', 'Liberty', 'Equality', 'Rights', 'State']),
          makeModule('Philosophy of Mind', ['Consciousness', 'Identity', 'Mind-Body Problem', 'Artificial Consciousness']),
          makeModule('Foundations', ['Philosophy of Science', 'Philosophy of Language', 'Philosophy of Religion', 'Philosophy of Mathematics'])
        ]
      },
      {
        id: 'philosophical-traditions',
        name: 'Philosophical Traditions',
        description: 'Enduring schools of thought across cultures and centuries.',
        modules: [
          makeModule('Ancient & Hellenistic', ['Ancient Greek Philosophy', 'Socrates', 'Plato', 'Aristotle', 'Stoicism', 'Epicureanism', 'Skepticism']),
          makeModule('Modern Traditions', ['Existentialism', 'Nihilism', 'Absurdism', 'Rationalism', 'Empiricism', 'Idealism', 'Materialism', 'Pragmatism', 'Analytic Philosophy', 'Continental Philosophy']),
          makeModule('Global Traditions', ['Islamic Philosophy', 'Indian Philosophy', 'Hindu Philosophy', 'Buddhist Philosophy', 'Jain Philosophy', 'Chinese Philosophy', 'Confucianism', 'Taoism'])
        ]
      },
      {
        id: 'major-philosophers',
        name: 'Major Philosophers',
        description: 'A reading path through the thinkers who changed the questions.',
        modules: [
          makeModule('Ancient & Hellenistic Thinkers', ['Socrates', 'Plato', 'Aristotle', 'Marcus Aurelius', 'Epictetus', 'Seneca']),
          makeModule('Medieval Thinkers', ['Augustine', 'Avicenna', 'Al-Ghazali', 'Ibn Rushd']),
          makeModule('Early Modern Thinkers', ['Descartes', 'Spinoza', 'Locke', 'Hume', 'Kant']),
          makeModule('Nineteenth-Century Thinkers', ['Hegel', 'Kierkegaard', 'Nietzsche', 'Marx']),
          makeModule('Modern & Contemporary Thinkers', ['Dostoevsky', 'Sartre', 'Camus', 'Simone de Beauvoir', 'Wittgenstein', 'Hannah Arendt', 'Michel Foucault'])
        ]
      }
    ]
  },
  {
    id: 'history',
    label: 'History',
    eyebrow: 'Human time',
    description: 'Follow the forces, decisions, and encounters that shaped societies from prehistory to the present.',
    lessonFieldId: 'history',
    disciplines: [
      {
        id: 'prehistory', name: 'Prehistory', description: 'Human life before written records.',
        modules: [makeModule('Early Ages', ['Stone Age', 'Paleolithic', 'Mesolithic', 'Neolithic', 'Bronze Age', 'Iron Age'])]
      },
      {
        id: 'ancient-history', name: 'Ancient History', description: 'Early states, empires, and urban civilizations.',
        modules: [makeModule('Ancient Worlds', ['Mesopotamia', 'Ancient Egypt', 'Ancient Greece', 'Ancient Rome', 'Persian Empires', 'Ancient China', 'Indus Valley Civilization', 'Ancient India', 'Maya Civilization', 'Aztec Civilization', 'Inca Civilization'])]
      },
      {
        id: 'medieval-history', name: 'Medieval History', description: 'Connected worlds of trade, faith, empire, and innovation.',
        modules: [makeModule('Medieval Worlds', ['Medieval Europe', 'Byzantine Empire', 'Islamic Golden Age', 'Abbasid Caliphate', 'Ottoman Empire', 'Medieval India', 'Delhi Sultanate', 'Mughal Empire', 'Medieval China', 'Medieval Japan'])]
      },
      {
        id: 'early-modern-history', name: 'Early Modern History', description: 'Transformations in knowledge, power, and global exchange.',
        modules: [makeModule('Early Modern Transformations', ['Renaissance', 'Reformation', 'Age of Exploration', 'Scientific Revolution', 'Enlightenment', 'Colonialism', 'Industrial Revolution'])]
      },
      {
        id: 'modern-history', name: 'Modern History', description: 'Revolution, empire, world war, and globalization.',
        modules: [makeModule('Modern Transformations', ['American Revolution', 'French Revolution', 'Nationalism', 'Imperialism', 'World War I', 'Russian Revolution', 'World War II', 'Holocaust', 'Cold War', 'Decolonization', 'Civil Rights Movements', 'Globalization'])]
      },
      {
        id: 'indian-history', name: 'Indian History', description: 'Continuities and transformations across the Indian subcontinent.',
        modules: [makeModule('Indian Historical Traditions', ['Indus Valley Civilization', 'Vedic Period', 'Mahajanapadas', 'Mauryan Empire', 'Gupta Empire', 'Medieval India', 'Delhi Sultanate', 'Mughal Empire', 'Marathas', 'Sikh Empire', 'British Rule', 'Indian Rebellion of 1857', 'Indian National Movement', 'Independence', 'Partition', 'Post-Independence India'])]
      },
      {
        id: 'regional-history', name: 'Regional History', description: 'Place-specific histories connected to wider currents.',
        modules: [makeModule('Regional Histories', ['Kashmir History', 'Jammu History', 'Ladakh History', 'Punjab History', 'Himalayan History', 'Central Asian History'])]
      },
      {
        id: 'history-themes', name: 'History Themes', description: 'Read history through forces that cross borders and generations.',
        modules: [makeModule('Historical Themes', ['Military History', 'Economic History', 'Social History', 'Cultural History', 'Religious History', 'Intellectual History', 'History of Science', 'History of Art', 'History of Technology', 'Women’s History'])]
      }
    ]
  },
  {
    id: 'political-science',
    label: 'Political Science',
    eyebrow: 'Power and public life',
    description: 'Examine institutions, political ideas, public policy, governance, and relations between nations.',
    disciplines: [
      {
        id: 'political-theory', name: 'Political Theory', description: 'The concepts behind power, legitimacy, and justice.',
        modules: [makeModule('Foundations of Political Thought', ['State', 'Government', 'Power', 'Authority', 'Sovereignty', 'Liberty', 'Equality', 'Justice', 'Rights', 'Democracy', 'Citizenship', 'Nationalism', 'Secularism', 'Socialism', 'Liberalism', 'Conservatism', 'Marxism', 'Feminism', 'Anarchism'])]
      },
      {
        id: 'political-institutions', name: 'Political Institutions', description: 'How constitutions and institutions distribute authority.',
        modules: [makeModule('Institutional Foundations', ['Constitution', 'Legislature', 'Executive', 'Judiciary', 'Bureaucracy', 'Political Parties', 'Elections', 'Electoral Systems', 'Federalism', 'Local Government'])]
      },
      {
        id: 'comparative-politics', name: 'Comparative Politics', description: 'How political systems differ across countries.',
        modules: [makeModule('System Comparisons', ['Democracies', 'Authoritarian Systems', 'Presidential Systems', 'Parliamentary Systems', 'Federal Systems', 'Unitary Systems', 'Political Institutions Across Countries'])]
      },
      {
        id: 'indian-politics', name: 'Indian Politics', description: 'The institutions and constitutional ideas of India.',
        modules: [makeModule('Indian Political System', ['Indian Constitution', 'Parliament', 'President', 'Prime Minister & Council of Ministers', 'Supreme Court', 'High Courts', 'State Governments', 'Panchayati Raj', 'Election Commission', 'Political Parties', 'Centre-State Relations', 'Fundamental Rights', 'Directive Principles', 'Public Policy', 'Kashmir', 'India after independence'])]
      },
      {
        id: 'international-relations', name: 'International Relations', description: 'How states and institutions interact across borders.',
        modules: [makeModule('Global Affairs', ['Diplomacy', 'Foreign Policy', 'International Organizations', 'United Nations', 'International Law', 'Geopolitics', 'International Security', 'War & Peace', 'Nuclear Politics', 'Globalization', 'International Trade', 'Human Rights', 'Regional Organizations'])]
      },
      {
        id: 'public-administration', name: 'Public Administration & Policy', description: 'How societies turn public values into decisions and services.',
        modules: [makeModule('Governance & Policy', ['Governance', 'Public Administration', 'Public Policy', 'Development', 'Welfare State', 'Corruption & Accountability', 'Public Finance', 'Policy Analysis'])]
      }
    ]
  },
  {
    id: 'geography',
    label: 'Geography',
    eyebrow: 'Our inhabited earth',
    description: 'Connect physical systems, human societies, economies, regions, and geospatial evidence.',
    disciplines: [
      {
        id: 'physical-geography', name: 'Physical Geography', description: 'Earth’s land, water, atmosphere, climate, and life-support systems.',
        modules: [
          makeModule('Geomorphology', ['Mountains', 'Plateaus', 'Plains', 'Rivers', 'Glaciers', 'Caves']),
          makeModule('Climatology', ['Weather', 'Climate', 'Atmospheric Circulation', 'Monsoons', 'Climate Change']),
          makeModule('Oceanography', ['Oceans', 'Currents', 'Tides', 'Waves']),
          makeModule('Biogeography & Hydrology', ['Ecosystems', 'Biomes', 'Biodiversity', 'Soil Geography', 'Hydrology'])
        ]
      },
      {
        id: 'human-geography', name: 'Human Geography', description: 'How people organize space, movement, settlement, and culture.',
        modules: [makeModule('Human Landscapes', ['Population Geography', 'Migration', 'Settlements', 'Urban Geography', 'Rural Geography', 'Cultural Geography', 'Social Geography', 'Political Geography', 'Economic Geography'])]
      },
      {
        id: 'economic-geography', name: 'Economic Geography', description: 'The spatial organization of production, exchange, and resources.',
        modules: [makeModule('Economic Systems', ['Agriculture', 'Industry', 'Mining', 'Energy', 'Trade', 'Transportation', 'Tourism', 'Resources'])]
      },
      {
        id: 'regional-geography', name: 'Regional Geography', description: 'Regional character and place-specific systems.',
        modules: [makeModule('World Regions', ['Asia', 'Europe', 'Africa', 'North America', 'South America', 'Australia & Oceania', 'Antarctica', 'Middle East', 'South Asia', 'Central Asia', 'India', 'Jammu & Kashmir'])]
      },
      {
        id: 'geospatial-science', name: 'Geospatial Science', description: 'Tools for measuring and understanding place.',
        modules: [makeModule('Spatial Methods', ['Cartography', 'GIS', 'Remote Sensing', 'GPS', 'Satellite Geography', 'Geographic Data Science'])]
      }
    ]
  },
  {
    id: 'literature',
    label: 'Literature',
    eyebrow: 'Language and imagination',
    description: 'Read across forms, movements, traditions, authors, themes, and the craft of interpretation.',
    disciplines: [
      {
        id: 'literary-forms', name: 'Literary Forms', description: 'The shapes stories and language take.',
        modules: [
          makeModule('Poetry', ['Lyric', 'Epic', 'Sonnet', 'Haiku', 'Ghazal', 'Free Verse']),
          makeModule('Fiction', ['Novel', 'Novella', 'Short Story', 'Flash Fiction']),
          makeModule('Drama', ['Tragedy', 'Comedy', 'Historical Drama', 'Absurdist Drama']),
          makeModule('Non-fiction & Criticism', ['Essays', 'Memoir', 'Biography', 'Autobiography', 'Diaries', 'Letters', 'Literary Criticism', 'Literary Theory'])
        ]
      },
      {
        id: 'literary-movements', name: 'Literary Movements', description: 'Ideas and styles that shaped periods and generations.',
        modules: [makeModule('Literary Movements', ['Classical Literature', 'Romanticism', 'Realism', 'Naturalism', 'Modernism', 'Postmodernism', 'Symbolism', 'Surrealism', 'Existentialist Literature', 'Absurdist Literature', 'Magical Realism', 'Feminist Literature', 'Postcolonial Literature', 'Gothic Literature', 'Beat Literature'])]
      },
      {
        id: 'world-literature', name: 'World Literature', description: 'Literary traditions across languages and regions.',
        modules: [makeModule('World Traditions', ['English Literature', 'American Literature', 'Russian Literature', 'French Literature', 'German Literature', 'Latin American Literature', 'African Literature', 'Arabic Literature', 'Persian Literature', 'Chinese Literature', 'Japanese Literature', 'Indian Literature'])]
      },
      {
        id: 'indian-literature', name: 'Indian Literature', description: 'The multilingual literary traditions of India.',
        modules: [makeModule('Indian Languages & Traditions', ['Sanskrit Literature', 'Urdu Literature', 'Hindi Literature', 'Kashmiri Literature', 'Bengali Literature', 'Punjabi Literature', 'Tamil Literature', 'Malayalam Literature', 'Marathi Literature', 'Gujarati Literature', 'Telugu Literature', 'Kannada Literature'])]
      },
      {
        id: 'literary-analysis', name: 'Literary Analysis', description: 'Tools for reading form, language, context, and meaning.',
        modules: [makeModule('Analytical Elements', ['Themes', 'Characters', 'Plot', 'Setting', 'Symbolism', 'Metaphor', 'Allegory', 'Narrative', 'Point of View', 'Language & Style', 'Characterization', 'Literary Devices', 'Context & Interpretation'])]
      },
      {
        id: 'major-authors', name: 'Major Authors', description: 'An index of writers whose work reshaped literary culture.',
        modules: [makeModule('Major Authors', ['Shakespeare', 'Dostoevsky', 'Tolstoy', 'Kafka', 'Nietzsche', 'Virginia Woolf', 'Sylvia Plath', 'George Orwell', 'Gabriel García Márquez', 'Franz Kafka', 'Albert Camus', 'Fyodor Dostoevsky', 'Rumi', 'Gibran', 'Mirza Ghalib', 'Faiz Ahmed Faiz', 'Rabindranath Tagore', 'Premchand'])]
      }
    ]
  },
  {
    id: 'mathematics',
    label: 'Mathematics',
    eyebrow: 'The shape of argument',
    description: 'Numbers, space, chance and the proofs that hold them together.',
    lessonFieldId: 'mathematics',
    disciplines: [
      {
        id: 'pure-mathematics',
        name: 'Pure Mathematics',
        description: 'Numbers and structures for their own sake.',
        modules: [
          makeModule('Number Theory', ['Prime Numbers', 'Infinity', 'Modular Arithmetic']),
          makeModule('Algebra', ['Groups', 'Polynomials', 'Linear Algebra']),
          makeModule('Geometry', ['Euclidean Geometry', 'Topology', 'Symmetry'])
        ]
      },
      {
        id: 'applied-mathematics',
        name: 'Applied Mathematics',
        description: 'Mathematics aimed at the physical and social world.',
        modules: [
          makeModule('Probability & Statistics', ['Probability', 'Statistics', 'Regression']),
          makeModule('Modelling', ['Differential Equations', 'Chaos Theory', 'Optimisation'])
        ]
      }
    ]
  },
  {
    id: 'psychology',
    label: 'Psychology',
    eyebrow: 'How the mind works',
    description: 'Memory, attention, emotion and the experiments that test what people say about themselves.',
    lessonFieldId: 'psychology',
    disciplines: [
      {
        id: 'cognitive-psychology',
        name: 'Cognitive Psychology',
        description: 'How people take in, store and use information.',
        modules: [
          makeModule('Cognition', ['Memory', 'Attention', 'Decision Making', 'Language Processing']),
          makeModule('Neuroscience', ['The Brain', 'Neurotransmitters', 'Sleep'])
        ]
      },
      {
        id: 'social-psychology',
        name: 'Social Psychology',
        description: 'How other people change what we do.',
        modules: [
          makeModule('Social Influence', ['Conformity', 'Obedience', 'Group Behaviour', 'Persuasion']),
          makeModule('Clinical Psychology', ['Anxiety', 'Depression', 'Therapy'])
        ]
      }
    ]
  },
  {
    id: 'economics',
    label: 'Economics',
    eyebrow: 'How societies pay for things',
    description: 'Prices, money, trade and the incentives that decide who gets what.',
    lessonFieldId: 'economics',
    disciplines: [
      {
        id: 'macroeconomics',
        name: 'Macroeconomics',
        description: 'The economy as a whole: money, prices and growth.',
        modules: [
          makeModule('Money & Prices', ['Inflation', 'Interest Rates', 'Money', 'Central Banking']),
          makeModule('Growth & Work', ['Economic Growth', 'Unemployment', 'Inequality'])
        ]
      },
      {
        id: 'microeconomics',
        name: 'Microeconomics',
        description: 'How individuals and firms decide.',
        modules: [
          makeModule('Markets', ['Supply and Demand', 'Price', 'Competition', 'Externalities']),
          makeModule('Trade', ['Tariffs', 'Comparative Advantage', 'Globalisation'])
        ]
      }
    ]
  },
  {
    id: 'medicine',
    label: 'Medicine',
    eyebrow: 'The body and its repair',
    description: 'How disease works, how treatments are tested, and what the evidence can and cannot show.',
    lessonFieldId: 'medicine',
    disciplines: [
      {
        id: 'medical-sciences',
        name: 'Medical Sciences',
        description: 'The biology behind illness and treatment.',
        modules: [
          makeModule('Infectious Disease', ['Antibiotics', 'Vaccines', 'Pandemics']),
          makeModule('The Body', ['Immunity', 'Cancer', 'The Heart'])
        ]
      },
      {
        id: 'public-health',
        name: 'Public Health',
        description: 'Health at the scale of a population.',
        modules: [
          makeModule('Evidence', ['Epidemiology', 'Clinical Trials', 'Screening'])
        ]
      }
    ]
  },
  {
    id: 'law',
    label: 'Law',
    eyebrow: 'Rules that bind power',
    description: 'How rules are made, argued, enforced and used against the people who write them.',
    lessonFieldId: 'law',
    disciplines: [
      {
        id: 'law',
        name: 'Law',
        description: 'Courts, statutes, evidence and the limits of legal order.',
        modules: [
          makeModule('Foundations of Law', ['The Rule of Law']),
          makeModule('Proof & Evidence', ['Proof and evidence']),
          makeModule('Punishment & Prisons', ['Punishment and prisons']),
          makeModule('Property & Ownership', ['Property and ownership']),
          makeModule('Torture & Necessity', ['Torture and necessity']),
          makeModule('The Body as Property', ['The body as property']),
          makeModule('Law and the Algorithm', ['Law and the algorithm']),
          makeModule('Emergency Powers', ['Emergency powers']),
          makeModule('The Corporation as a Person', ['The corporation as a person']),
          makeModule('Complicity & Bystanders', ['Complicity and bystanders'])
        ]
      }
    ]
  },
  {
    id: 'religion',
    label: 'Religion',
    eyebrow: 'The sacred and its institutions',
    description: 'Belief, ritual, law and the social forms that religion takes.',
    lessonFieldId: 'religion',
    disciplines: [
      {
        id: 'religion',
        name: 'Religion',
        description: 'How religious traditions think, practise and organise.',
        modules: [
          makeModule('Foundations of Religion', ['What Religion Is']),
          makeModule('Apocalypse & End Times', ['Apocalypse and end times']),
          makeModule('Sacred Space & Pilgrimage', ['Sacred space and pilgrimage']),
          makeModule('New Religious Movements', ['New religious movements']),
          makeModule('Death & the Dead', ['Death and the dead']),
          makeModule('Possession & Exorcism', ['Possession and exorcism']),
          makeModule('Religion & Science', ['Religion and science']),
          makeModule('Sacrifice', ['Sacrifice']),
          makeModule('Silence & Mysticism', ['Silence and mysticism']),
          makeModule('Religious Law', ['Religious law'])
        ]
      }
    ]
  },
  {
    id: 'sociology',
    label: 'Sociology',
    eyebrow: 'How societies hold together',
    description: 'Institutions, groups and the unwritten rules that shape ordinary life.',
    lessonFieldId: 'sociology',
    disciplines: [
      {
        id: 'sociology',
        name: 'Sociology',
        description: 'The study of social structures, interaction and change.',
        modules: [
          makeModule('Foundations of Sociology', ['What Sociology Is']),
          makeModule('Surveillance & the Panopticon', ['Surveillance and the panopticon']),
          makeModule('Caste', ['Caste']),
          makeModule('Moral Panics', ['Moral panics']),
          makeModule('Cities & Strangers', ['Cities and strangers']),
          makeModule('Gossip & Reputation', ['Gossip and reputation']),
          makeModule('Money as a Social Fact', ['Money as a social fact']),
          makeModule('Trust', ['Trust']),
          makeModule('Stigma', ['Stigma']),
          makeModule('Bureaucracy', ['Bureaucracy'])
        ]
      }
    ]
  },

  ...DEEP_DIVE_FIELDS,
];

export const KNOWLEDGE_STATS = KNOWLEDGE_FIELDS.reduce((stats, field) => {
  stats.fields += 1;
  field.disciplines.forEach((discipline) => {
    stats.disciplines += 1;
    discipline.modules.forEach((moduleItem) => {
      stats.topics += moduleItem.topics.length;
    });
  });
  return stats;
}, { fields: 0, disciplines: 0, topics: 0 });

export function findKnowledgeTopic(fieldId, disciplineId, moduleName, topic) {
  const field = KNOWLEDGE_FIELDS.find((item) => item.id === fieldId);
  const discipline = field?.disciplines.find((item) => item.id === disciplineId);
  const parentModule = discipline?.modules.find((item) => item.name === moduleName);

  return parentModule?.topics.includes(topic)
    ? { field, discipline, module: parentModule, topic }
    : undefined;
}
