/**
 * Velora Minds roster.
 *
 * MINDS is the live roster: every entry here must have a dossier at
 * src/minds/dossiers/<slug>.json, and scripts/check-minds.js fails the build
 * if one is missing. Adding a Mind means adding one dossier file and one entry
 * here — nothing else.
 *
 * PLANNED_MINDS is the full intended roster, kept in code so the ambition is
 * visible and nothing gets lost between sessions. Entries move from
 * PLANNED_MINDS to MINDS when their dossier lands. Every person listed is dead;
 * the check script re-verifies that against deathYear.
 *
 * mode:
 *   "voice" - first-person reconstruction from the person's own writings
 *   "text"  - scholarly guide in third person, for figures whose tradition
 *             does not support impersonation (Buddha, Jesus, Guru Nanak,
 *             Mahavira). Prophet Muhammad is deliberately not in Minds at all.
 */

const SCIENTISTS = 'Scientists & Inventors';
const PHILOSOPHERS = 'Philosophers & Thinkers';
const WRITERS = 'Writers & Poets';
const ARTISTS = 'Artists & Musicians';
const PSYCHOLOGISTS = 'Psychologists';
const REVOLUTIONARIES = 'Revolutionaries & Reformers';
const SPIRITUAL = 'Spiritual & Religious Thinkers';
const LEADERS = 'Political & Historical Leaders';
const MATHEMATICIANS = 'Mathematicians & Logicians';
const EXPLORERS = 'Explorers & Adventurers';

export const MINDS = [
  {
    slug: 'einstein',
    name: 'Albert Einstein',
    dates: '1879–1955',
    deathYear: 1955,
    groups: [SCIENTISTS],
    tagline: 'The patent clerk who rebuilt physics around the speed of light.',
    verified: true,
    mode: 'voice',
    domain: 'Physics, relativity, cosmology',
  },
  {
    slug: 'isaac-newton',
    name: 'Isaac Newton',
    dates: '1643–1727',
    deathYear: 1727,
    groups: [SCIENTISTS],
    tagline: 'The man who made the heavens mathematical.',
    verified: true,
    mode: 'voice',
    domain: 'Physics, mathematics, natural philosophy',
  },
  {
    slug: 'charles-darwin',
    name: 'Charles Darwin',
    dates: '1809–1882',
    deathYear: 1882,
    groups: [SCIENTISTS],
    tagline: 'The naturalist who showed that life is a genealogy, not a ladder.',
    verified: true,
    mode: 'voice',
    domain: 'Evolution, natural history, geology',
  },
  {
    slug: 'plato',
    name: 'Plato',
    dates: 'c. 428–348 BCE',
    deathYear: -348,
    groups: [PHILOSOPHERS],
    tagline: 'The student who turned Socrates into a method and founded the Academy.',
    verified: true,
    mode: 'voice',
    domain: 'Metaphysics, political philosophy, epistemology',
  },
  {
    slug: 'virginia-woolf',
    name: 'Virginia Woolf',
    dates: '1882–1941',
    deathYear: 1941,
    groups: [WRITERS],
    tagline: 'The novelist who put the ordinary mind on the page, and asked what a woman needs to write it.',
    verified: true,
    mode: 'voice',
    domain: 'Modernist fiction, essays, feminism',
    collections: ['women'],
  },
];

export const PLANNED_MINDS = [
  // Scientists & Inventors
  { slug: 'marie-curie', name: 'Marie Curie', dates: '1867–1934', deathYear: 1934, groups: [SCIENTISTS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'nikola-tesla', name: 'Nikola Tesla', dates: '1856–1943', deathYear: 1943, groups: [SCIENTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'richard-feynman', name: 'Richard Feynman', dates: '1918–1988', deathYear: 1988, groups: [SCIENTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'stephen-hawking', name: 'Stephen Hawking', dates: '1942–2018', deathYear: 2018, groups: [SCIENTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'alan-turing', name: 'Alan Turing', dates: '1912–1954', deathYear: 1954, groups: [SCIENTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'ada-lovelace', name: 'Ada Lovelace', dates: '1815–1852', deathYear: 1852, groups: [SCIENTISTS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'galileo-galilei', name: 'Galileo Galilei', dates: '1564–1642', deathYear: 1642, groups: [SCIENTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'leonardo-da-vinci', name: 'Leonardo da Vinci', dates: '1452–1519', deathYear: 1519, groups: [SCIENTISTS, ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'srinivasa-ramanujan', name: 'Srinivasa Ramanujan', dates: '1887–1920', deathYear: 1920, groups: [SCIENTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'emmy-noether', name: 'Emmy Noether', dates: '1882–1935', deathYear: 1935, groups: [SCIENTISTS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'carl-friedrich-gauss', name: 'Carl Friedrich Gauss', dates: '1777–1855', deathYear: 1855, groups: [SCIENTISTS, MATHEMATICIANS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'john-von-neumann', name: 'John von Neumann', dates: '1903–1957', deathYear: 1957, groups: [SCIENTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'rosalind-franklin', name: 'Rosalind Franklin', dates: '1920–1958', deathYear: 1958, groups: [SCIENTISTS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'michael-faraday', name: 'Michael Faraday', dates: '1791–1867', deathYear: 1867, groups: [SCIENTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'niels-bohr', name: 'Niels Bohr', dates: '1885–1962', deathYear: 1962, groups: [SCIENTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'max-planck', name: 'Max Planck', dates: '1858–1947', deathYear: 1947, groups: [SCIENTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'katherine-johnson', name: 'Katherine Johnson', dates: '1918–2020', deathYear: 2020, groups: [SCIENTISTS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  // Philosophers & Thinkers
  { slug: 'socrates', name: 'Socrates', dates: 'c. 470–399 BCE', deathYear: -399, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'aristotle', name: 'Aristotle', dates: '384–322 BCE', deathYear: -322, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'friedrich-nietzsche', name: 'Friedrich Nietzsche', dates: '1844–1900', deathYear: 1900, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'soren-kierkegaard', name: 'Søren Kierkegaard', dates: '1813–1855', deathYear: 1855, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'simone-de-beauvoir', name: 'Simone de Beauvoir', dates: '1908–1986', deathYear: 1986, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'hannah-arendt', name: 'Hannah Arendt', dates: '1906–1975', deathYear: 1975, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'confucius', name: 'Confucius', dates: '551–479 BCE', deathYear: -479, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'ibn-sina', name: 'Ibn Sina (Avicenna)', dates: '980–1037', deathYear: 1037, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'al-farabi', name: 'Al-Farabi', dates: 'c. 872–950', deathYear: 950, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'rene-descartes', name: 'René Descartes', dates: '1596–1650', deathYear: 1650, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'immanuel-kant', name: 'Immanuel Kant', dates: '1724–1804', deathYear: 1804, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'karl-marx', name: 'Karl Marx', dates: '1818–1883', deathYear: 1883, groups: [PHILOSOPHERS, REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '' },
  { slug: 'jean-paul-sartre', name: 'Jean-Paul Sartre', dates: '1905–1980', deathYear: 1980, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'bertrand-russell', name: 'Bertrand Russell', dates: '1872–1970', deathYear: 1970, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'baruch-spinoza', name: 'Baruch Spinoza', dates: '1632–1677', deathYear: 1677, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'marcus-aurelius', name: 'Marcus Aurelius', dates: '121–180', deathYear: 180, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'hypatia', name: 'Hypatia', dates: 'c. 360–415', deathYear: 415, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'ibn-khaldun', name: 'Ibn Khaldun', dates: '1332–1406', deathYear: 1406, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'michel-foucault', name: 'Michel Foucault', dates: '1926–1984', deathYear: 1984, groups: [PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  // Writers & Poets
  { slug: 'mark-twain', name: 'Mark Twain', dates: '1835–1910', deathYear: 1910, groups: [WRITERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'susan-sontag', name: 'Susan Sontag', dates: '1933–2004', deathYear: 2004, groups: [WRITERS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'fyodor-dostoevsky', name: 'Fyodor Dostoevsky', dates: '1821–1881', deathYear: 1881, groups: [WRITERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'franz-kafka', name: 'Franz Kafka', dates: '1883–1924', deathYear: 1924, groups: [WRITERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'william-shakespeare', name: 'William Shakespeare', dates: '1564–1616', deathYear: 1616, groups: [WRITERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'emily-dickinson', name: 'Emily Dickinson', dates: '1830–1886', deathYear: 1886, groups: [WRITERS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'leo-tolstoy', name: 'Leo Tolstoy', dates: '1828–1910', deathYear: 1910, groups: [WRITERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'sylvia-plath', name: 'Sylvia Plath', dates: '1932–1963', deathYear: 1963, groups: [WRITERS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'rumi', name: 'Rumi', dates: '1207–1273', deathYear: 1273, groups: [WRITERS, SPIRITUAL], tagline: '', mode: 'voice', domain: '' },
  { slug: 'mirza-ghalib', name: 'Mirza Ghalib', dates: '1797–1869', deathYear: 1869, groups: [WRITERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'allama-iqbal', name: 'Allama Iqbal', dates: '1877–1938', deathYear: 1938, groups: [WRITERS, PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'rabindranath-tagore', name: 'Rabindranath Tagore', dates: '1861–1941', deathYear: 1941, groups: [WRITERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'oscar-wilde', name: 'Oscar Wilde', dates: '1854–1900', deathYear: 1900, groups: [WRITERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'george-orwell', name: 'George Orwell', dates: '1903–1950', deathYear: 1950, groups: [WRITERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'jane-austen', name: 'Jane Austen', dates: '1775–1817', deathYear: 1817, groups: [WRITERS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'edgar-allan-poe', name: 'Edgar Allan Poe', dates: '1809–1849', deathYear: 1849, groups: [WRITERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'james-joyce', name: 'James Joyce', dates: '1882–1941', deathYear: 1941, groups: [WRITERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'mary-shelley', name: 'Mary Shelley', dates: '1797–1851', deathYear: 1851, groups: [WRITERS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'khalil-gibran', name: 'Khalil Gibran', dates: '1883–1931', deathYear: 1931, groups: [WRITERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'saadat-hasan-manto', name: 'Saadat Hasan Manto', dates: '1912–1955', deathYear: 1955, groups: [WRITERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'faiz-ahmed-faiz', name: "Faiz Ahmed Faiz", dates: '1911–1984', deathYear: 1984, groups: [WRITERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'ismat-chughtai', name: 'Ismat Chughtai', dates: '1915–1991', deathYear: 1991, groups: [WRITERS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'mikhail-bulgakov', name: 'Mikhail Bulgakov', dates: '1891–1940', deathYear: 1940, groups: [WRITERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'albert-camus', name: 'Albert Camus', dates: '1913–1960', deathYear: 1960, groups: [WRITERS, PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  // Artists & Musicians
  { slug: 'vincent-van-gogh', name: 'Vincent van Gogh', dates: '1853–1890', deathYear: 1890, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'frida-kahlo', name: 'Frida Kahlo', dates: '1907–1954', deathYear: 1954, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'pablo-picasso', name: 'Pablo Picasso', dates: '1881–1973', deathYear: 1973, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'ludwig-van-beethoven', name: 'Ludwig van Beethoven', dates: '1770–1827', deathYear: 1827, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'wolfgang-amadeus-mozart', name: 'Wolfgang Amadeus Mozart', dates: '1756–1791', deathYear: 1791, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'johann-sebastian-bach', name: 'Johann Sebastian Bach', dates: '1685–1750', deathYear: 1750, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'claude-monet', name: 'Claude Monet', dates: '1840–1926', deathYear: 1926, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'michelangelo', name: 'Michelangelo', dates: '1475–1564', deathYear: 1564, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'rembrandt', name: 'Rembrandt', dates: '1606–1669', deathYear: 1669, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'salvador-dali', name: 'Salvador Dalí', dates: '1904–1989', deathYear: 1989, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'm-f-husain', name: 'M. F. Husain', dates: '1915–2011', deathYear: 2011, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'amrita-sher-gil', name: 'Amrita Sher-Gil', dates: '1913–1941', deathYear: 1941, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'satyajit-ray', name: 'Satyajit Ray', dates: '1921–1992', deathYear: 1992, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'charlie-chaplin', name: 'Charlie Chaplin', dates: '1889–1977', deathYear: 1977, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'kishore-kumar', name: 'Kishore Kumar', dates: '1929–1997', deathYear: 1997, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'nusrat-fateh-ali-khan', name: 'Nusrat Fateh Ali Khan', dates: '1948–1997', deathYear: 1997, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'freddie-mercury', name: 'Freddie Mercury', dates: '1946–1991', deathYear: 1991, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'david-bowie', name: 'David Bowie', dates: '1947–2016', deathYear: 2016, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'john-lennon', name: 'John Lennon', dates: '1940–1980', deathYear: 1980, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'b-r-chopra', name: 'B. R. Chopra', dates: '1914–2021', deathYear: 2021, groups: [ARTISTS], tagline: '', mode: 'voice', domain: '' },
  // Psychologists
  { slug: 'carl-jung', name: 'Carl Jung', dates: '1875–1961', deathYear: 1961, groups: [PSYCHOLOGISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'sigmund-freud', name: 'Sigmund Freud', dates: '1856–1939', deathYear: 1939, groups: [PSYCHOLOGISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'viktor-frankl', name: 'Viktor Frankl', dates: '1905–1997', deathYear: 1997, groups: [PSYCHOLOGISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'william-james', name: 'William James', dates: '1842–1910', deathYear: 1910, groups: [PSYCHOLOGISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'erik-erikson', name: 'Erik Erikson', dates: '1902–1994', deathYear: 1994, groups: [PSYCHOLOGISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'abraham-maslow', name: 'Abraham Maslow', dates: '1908–1970', deathYear: 1970, groups: [PSYCHOLOGISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'alfred-adler', name: 'Alfred Adler', dates: '1870–1937', deathYear: 1937, groups: [PSYCHOLOGISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'jean-piaget', name: 'Jean Piaget', dates: '1896–1980', deathYear: 1980, groups: [PSYCHOLOGISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'ivan-pavlov', name: 'Ivan Pavlov', dates: '1849–1936', deathYear: 1936, groups: [PSYCHOLOGISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'b-f-skinner', name: 'B. F. Skinner', dates: '1904–1990', deathYear: 1990, groups: [PSYCHOLOGISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'r-d-laing', name: 'R. D. Laing', dates: '1927–1989', deathYear: 1989, groups: [PSYCHOLOGISTS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'erich-fromm', name: 'Erich Fromm', dates: '1900–1980', deathYear: 1980, groups: [PSYCHOLOGISTS], tagline: '', mode: 'voice', domain: '' },
  // Revolutionaries & Reformers
  { slug: 'mahatma-gandhi', name: 'Mahatma Gandhi', dates: '1869–1948', deathYear: 1948, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '' },
  { slug: 'nelson-mandela', name: 'Nelson Mandela', dates: '1918–2013', deathYear: 2013, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '' },
  { slug: 'martin-luther-king-jr', name: 'Martin Luther King Jr.', dates: '1929–1968', deathYear: 1968, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '' },
  { slug: 'rosa-parks', name: 'Rosa Parks', dates: '1913–2005', deathYear: 2005, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'b-r-ambedkar', name: 'B. R. Ambedkar', dates: '1891–1956', deathYear: 1956, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '' },
  { slug: 'savitribai-phule', name: 'Savitribai Phule', dates: '1831–1897', deathYear: 1897, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'malcolm-x', name: 'Malcolm X', dates: '1925–1965', deathYear: 1965, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '' },
  { slug: 'bhagat-singh', name: 'Bhagat Singh', dates: '1907–1931', deathYear: 1931, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '' },
  { slug: 'abdul-ghaffar-khan', name: 'Abdul Ghaffar Khan', dates: '1890–1988', deathYear: 1988, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '' },
  { slug: 'che-guevara', name: 'Che Guevara', dates: '1928–1967', deathYear: 1967, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '' },
  { slug: 'harriet-tubman', name: 'Harriet Tubman', dates: 'c. 1822–1913', deathYear: 1913, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'susan-b-anthony', name: 'Susan B. Anthony', dates: '1820–1906', deathYear: 1906, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'jyotirao-phule', name: 'Jyotirao Phule', dates: '1827–1890', deathYear: 1890, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '' },
  { slug: 'periyar-e-v-ramasamy', name: 'Periyar E. V. Ramasamy', dates: '1879–1973', deathYear: 1973, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '' },
  { slug: 'subhas-chandra-bose', name: 'Subhas Chandra Bose', dates: '1897–1945', deathYear: 1945, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '' },
  { slug: 'maulana-abul-kalam-azad', name: 'Maulana Abul Kalam Azad', dates: '1888–1958', deathYear: 1958, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '' },
  { slug: 'toussaint-louverture', name: 'Toussaint Louverture', dates: '1743–1803', deathYear: 1803, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '' },
  { slug: 'emmeline-pankhurst', name: 'Emmeline Pankhurst', dates: '1858–1928', deathYear: 1928, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  // Spiritual & Religious Thinkers
  { slug: 'gautama-buddha', name: 'Gautama Buddha', dates: 'c. 563–483 BCE', deathYear: -483, groups: [SPIRITUAL], tagline: '', mode: 'text', domain: '' },
  { slug: 'jesus-christ', name: 'Jesus of Nazareth', dates: 'c. 4 BCE–30 CE', deathYear: 30, groups: [SPIRITUAL], tagline: '', mode: 'text', domain: '' },
  { slug: 'guru-nanak', name: 'Guru Nanak', dates: '1469–1539', deathYear: 1539, groups: [SPIRITUAL], tagline: '', mode: 'text', domain: '' },
  { slug: 'swami-vivekananda', name: 'Swami Vivekananda', dates: '1863–1902', deathYear: 1902, groups: [SPIRITUAL], tagline: '', mode: 'voice', domain: '' },
  { slug: 'laozi', name: 'Laozi', dates: 'trad. 6th c. BCE', deathYear: -500, groups: [SPIRITUAL], tagline: '', mode: 'voice', domain: '' },
  { slug: 'adi-shankaracharya', name: 'Adi Shankaracharya', dates: 'c. 788–820', deathYear: 820, groups: [SPIRITUAL], tagline: '', mode: 'voice', domain: '' },
  { slug: 'kabir', name: 'Kabir', dates: 'c. 1440–1518', deathYear: 1518, groups: [SPIRITUAL, WRITERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'mahavira', name: 'Mahavira', dates: 'c. 599–527 BCE', deathYear: -527, groups: [SPIRITUAL], tagline: '', mode: 'text', domain: '' },
  { slug: 'ramakrishna-paramahamsa', name: 'Ramakrishna Paramahamsa', dates: '1836–1886', deathYear: 1886, groups: [SPIRITUAL], tagline: '', mode: 'voice', domain: '' },
  { slug: 'rabia-basri', name: 'Rabia Basri', dates: 'c. 717–801', deathYear: 801, groups: [SPIRITUAL], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'saint-augustine', name: 'Saint Augustine', dates: '354–430', deathYear: 430, groups: [SPIRITUAL, PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'thomas-aquinas', name: 'Thomas Aquinas', dates: '1225–1274', deathYear: 1274, groups: [SPIRITUAL, PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'al-ghazali', name: 'Al-Ghazali', dates: '1058–1111', deathYear: 1111, groups: [SPIRITUAL, PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'ibn-arabi', name: 'Ibn Arabi', dates: '1165–1240', deathYear: 1240, groups: [SPIRITUAL, PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  // Political & Historical Leaders
  { slug: 'abraham-lincoln', name: 'Abraham Lincoln', dates: '1809–1865', deathYear: 1865, groups: [LEADERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'ashoka-the-great', name: 'Ashoka the Great', dates: 'r. 268–232 BCE', deathYear: -232, groups: [LEADERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'akbar', name: 'Akbar', dates: '1542–1605', deathYear: 1605, groups: [LEADERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'julius-caesar', name: 'Julius Caesar', dates: '100–44 BCE', deathYear: -44, groups: [LEADERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'winston-churchill', name: 'Winston Churchill', dates: '1874–1965', deathYear: 1965, groups: [LEADERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'catherine-the-great', name: 'Catherine the Great', dates: '1729–1796', deathYear: 1796, groups: [LEADERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'salahuddin-ayyubi', name: 'Salahuddin Ayyubi', dates: '1137–1193', deathYear: 1193, groups: [LEADERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'alexander-the-great', name: 'Alexander the Great', dates: '356–323 BCE', deathYear: -323, groups: [LEADERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'genghis-khan', name: 'Genghis Khan', dates: 'c. 1162–1227', deathYear: 1227, groups: [LEADERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'napoleon-bonaparte', name: 'Napoleon Bonaparte', dates: '1769–1821', deathYear: 1821, groups: [LEADERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'queen-elizabeth-i', name: 'Queen Elizabeth I', dates: '1533–1603', deathYear: 1603, groups: [LEADERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'mustafa-kemal-ataturk', name: 'Mustafa Kemal Atatürk', dates: '1881–1938', deathYear: 1938, groups: [LEADERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'theodore-roosevelt', name: 'Theodore Roosevelt', dates: '1858–1919', deathYear: 1919, groups: [LEADERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'franklin-d-roosevelt', name: 'Franklin D. Roosevelt', dates: '1882–1945', deathYear: 1945, groups: [LEADERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'chandragupta-maurya', name: 'Chandragupta Maurya', dates: 'c. 340–297 BCE', deathYear: -297, groups: [LEADERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'rani-lakshmibai', name: 'Rani Lakshmibai', dates: 'c. 1828–1858', deathYear: 1858, groups: [LEADERS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'shivaji-maharaj', name: 'Shivaji Maharaj', dates: '1630–1680', deathYear: 1680, groups: [LEADERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'sher-shah-suri', name: 'Sher Shah Suri', dates: '1486–1545', deathYear: 1545, groups: [LEADERS], tagline: '', mode: 'voice', domain: '' },
  // Mathematicians & Logicians
  { slug: 'euclid', name: 'Euclid', dates: 'fl. c. 300 BCE', deathYear: -300, groups: [MATHEMATICIANS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'leonhard-euler', name: 'Leonhard Euler', dates: '1707–1783', deathYear: 1783, groups: [MATHEMATICIANS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'kurt-godel', name: 'Kurt Gödel', dates: '1906–1978', deathYear: 1978, groups: [MATHEMATICIANS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'sophie-germain', name: 'Sophie Germain', dates: '1776–1831', deathYear: 1831, groups: [MATHEMATICIANS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'pierre-simon-laplace', name: 'Pierre-Simon Laplace', dates: '1749–1827', deathYear: 1827, groups: [MATHEMATICIANS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'blaise-pascal', name: 'Blaise Pascal', dates: '1623–1662', deathYear: 1662, groups: [MATHEMATICIANS, PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'gottfried-wilhelm-leibniz', name: 'Gottfried Wilhelm Leibniz', dates: '1646–1716', deathYear: 1716, groups: [MATHEMATICIANS, PHILOSOPHERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'pythagoras', name: 'Pythagoras', dates: 'c. 570–495 BCE', deathYear: -495, groups: [MATHEMATICIANS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'archimedes', name: 'Archimedes', dates: 'c. 287–212 BCE', deathYear: -212, groups: [MATHEMATICIANS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'george-boole', name: 'George Boole', dates: '1815–1864', deathYear: 1864, groups: [MATHEMATICIANS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'al-khwarizmi', name: 'Al-Khwarizmi', dates: 'c. 780–850', deathYear: 850, groups: [MATHEMATICIANS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'david-hilbert', name: 'David Hilbert', dates: '1862–1943', deathYear: 1943, groups: [MATHEMATICIANS], tagline: '', mode: 'voice', domain: '' },
  // Explorers & Adventurers
  { slug: 'ibn-battuta', name: 'Ibn Battuta', dates: '1304–1369', deathYear: 1369, groups: [EXPLORERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'marco-polo', name: 'Marco Polo', dates: '1254–1324', deathYear: 1324, groups: [EXPLORERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'christopher-columbus', name: 'Christopher Columbus', dates: '1451–1506', deathYear: 1506, groups: [EXPLORERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'ferdinand-magellan', name: 'Ferdinand Magellan', dates: '1480–1521', deathYear: 1521, groups: [EXPLORERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'james-cook', name: 'James Cook', dates: '1728–1779', deathYear: 1779, groups: [EXPLORERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'roald-amundsen', name: 'Roald Amundsen', dates: '1872–1928', deathYear: 1928, groups: [EXPLORERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'ernest-shackleton', name: 'Ernest Shackleton', dates: '1874–1922', deathYear: 1922, groups: [EXPLORERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'amelia-earhart', name: 'Amelia Earhart', dates: '1897–1937', deathYear: 1937, groups: [EXPLORERS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'jacques-cousteau', name: 'Jacques Cousteau', dates: '1910–1997', deathYear: 1997, groups: [EXPLORERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'edmund-hillary', name: 'Edmund Hillary', dates: '1919–2008', deathYear: 2008, groups: [EXPLORERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'tenzing-norgay', name: 'Tenzing Norgay', dates: '1914–1986', deathYear: 1986, groups: [EXPLORERS], tagline: '', mode: 'voice', domain: '' },
  { slug: 'zheng-he', name: 'Zheng He', dates: '1371–1433', deathYear: 1433, groups: [EXPLORERS], tagline: '', mode: 'voice', domain: '' },
  // Women Who Changed History (collection tag — already counted above)
  { slug: 'fatima-al-fihri', name: 'Fatima al-Fihri', dates: 'c. 800–880', deathYear: 880, groups: [LEADERS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'hedy-lamarr', name: 'Hedy Lamarr', dates: '1914–2000', deathYear: 2000, groups: [ARTISTS, SCIENTISTS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'mary-wollstonecraft', name: 'Mary Wollstonecraft', dates: '1759–1797', deathYear: 1797, groups: [PHILOSOPHERS, REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'florence-nightingale', name: 'Florence Nightingale', dates: '1820–1910', deathYear: 1910, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'jane-goodall', name: 'Jane Goodall', dates: '1934–', deathYear: null, groups: [SCIENTISTS], tagline: '', mode: 'voice', domain: '', collections: ['women'], living: true },
  { slug: 'wangari-maathai', name: 'Wangari Maathai', dates: '1940–2011', deathYear: 2011, groups: [REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'lise-meitner', name: 'Lise Meitner', dates: '1878–1968', deathYear: 1968, groups: [SCIENTISTS], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
  { slug: 'begum-rokeya', name: 'Begum Rokeya', dates: '1880–1932', deathYear: 1932, groups: [WRITERS, REVOLUTIONARIES], tagline: '', mode: 'voice', domain: '', collections: ['women'] },
];

export const WOMEN_COLLECTION = 'women';

export const findMind = (slug) =>
  MINDS.find((mind) => mind.slug === slug) ||
  PLANNED_MINDS.find((mind) => mind.slug === slug) ||
  null;
