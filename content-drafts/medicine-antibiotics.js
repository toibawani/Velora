export const REPLACES = 'medicine/antibiotics';

export const GLOSSARY = [
  {
    term: 'antibiotic',
    definition:
      'A chemical substance, usually made by a microorganism, that harms other microorganisms. It is used to treat bacterial infections.',
  },
  {
    term: 'bacteria',
    definition:
      'Single-celled microorganisms. Some are useful, and some cause disease. Antibiotics target them but not viruses.',
  },
  {
    term: 'virus',
    definition:
      'A tiny infectious agent that can reproduce only inside living cells. Antibiotics do not work against viruses.',
  },
  {
    term: 'penicillin',
    definition:
      'The first widely used antibiotic, noticed by Alexander Fleming in 1928 and introduced for medical use in 1941.',
  },
  {
    term: 'beta-lactam',
    definition:
      'A class of antibiotics that stops bacteria from building their cell walls, causing the cells to weaken or burst.',
  },
  {
    term: 'ribosome',
    definition:
      'The cell structure that builds proteins. Some antibiotics block bacterial ribosomes.',
  },
  {
    term: 'cell wall',
    definition:
      'A rigid outer layer around a bacterial cell. Many antibiotics interfere with its construction.',
  },
  {
    term: 'sulfonamide',
    definition:
      'A class of antibiotics that blocks the production of folic acid, which bacteria need to make nucleic acids.',
  },
  {
    term: 'quinolone',
    definition:
      'A class of antibiotics that interrupts bacterial DNA replication.',
  },
  {
    term: 'broad-spectrum antibiotic',
    definition:
      'An antibiotic that acts against many different kinds of bacteria, such as tetracyclines.',
  },
  {
    term: 'antibiotic resistance',
    definition:
      'The ability of bacteria to survive and grow in the presence of an antibiotic that would normally kill them or stop their growth.',
  },
  {
    term: 'antimicrobial resistance',
    definition:
      'The broader problem of bacteria, viruses, fungi and parasites no longer responding to the medicines used against them.',
  },
  {
    term: 'mutation',
    definition:
      'A change in genetic material. Random mutations can sometimes give bacteria a survival advantage against a drug.',
  },
  {
    term: 'gene exchange',
    definition:
      'The transfer of genetic material between organisms. Bacteria can pass resistance genes to one another.',
  },
  {
    term: 'one health',
    definition:
      'An approach that recognises the links between human health, animal health and the environment in controlling disease and resistance.',
  },
];

const lesson = {
  id: 'antibiotics',
  title: 'Antibiotics',
  kicker: 'A natural weapon that bacteria are learning to defeat',
  minutes: 20,
  replaces: 'medicine/antibiotics',
  story:
    'A contaminated culture plate in 1928 began the antibiotic era. Alexander Fleming noticed that bacteria growing on it were being killed by a mould. The mould was Penicillium notatum. About ten years passed before Ernst Chain, Howard Florey and others isolated the active ingredient and showed that it cured severe bacterial infections. Penicillin entered medical use in 1941 and changed medicine. It also revealed a problem that has been growing ever since. Antibiotics are not magic. They are chemicals, many of them made by soil microorganisms to fight rival microbes. When bacteria are exposed to them, the bacteria that happen to survive can reproduce, and some can pass resistance genes to others. The World Health Organization estimates that bacterial antimicrobial resistance was associated with more than 4.7 million deaths in 2021. In 2023, about one in six laboratory-confirmed bacterial infections worldwide was resistant to antibiotics.',
  sections: [
    {
      heading: 'What an antibiotic is, and what it is not',
      body:
        'An [[antibiotic]] is a chemical substance made by a living organism, usually a microorganism, that harms other microorganisms. Many antibiotics come from soil microbes, which may use them to limit competitors fighting for the same resources. [[Bacteria]] and fungi can produce them, and medicine has learned to use some of these substances to treat disease.\n\nThe first great example was [[penicillin]]. Britannica records that Fleming noticed the effect in 1928, and that Chain, Florey and others isolated the active ingredient about ten years later. Penicillin was in medical use by 1941. Other early antibiotics included streptomycin, which was dramatically effective against tuberculosis, and gramicidin and tyrocidin, made by Bacillus bacteria. The key limit is simple: antibiotics do not work against [[viruses|virus]]. A cold, flu or most sore throats caused by viruses cannot be cured by an antibiotic, because viruses are not bacteria and do not use the same cellular machinery.',
    },
    {
      heading: 'How antibiotics hit bacteria',
      body:
        'Antibiotics work through several distinct mechanisms. Britannica groups them by what they attack. [[Beta-lactam|Beta-lactam]] antibiotics, including penicillins and cephalosporins, inhibit bacterial [[cell wall]] synthesis. The wall weakens, the cell may leak, and the bacterium can burst. Other antibiotics, such as aminoglycosides, chloramphenicol, erythromycin and clindamycin, bind to bacterial [[ribosomes|ribosome]] and block protein synthesis. Some, like polymyxins, bind to phospholipids in the bacterial cell membrane and disrupt it, letting essential molecules leak out. [[Sulfonamides|sulfonamide]] block the production of folic acid, which bacteria need as a step toward nucleic acids. Rifampin interferes with bacterial RNA production. [[Quinolones|quinolone]] interrupt DNA replication.\n\nThe reason these drugs can harm bacteria while leaving human cells mostly unharmed is selectivity. Bacteria have cell walls and ribosomes that differ in important ways from human cells. The difference is not absolute. Polymyxins bind to phospholipids that human cells also have in similar form, so they can be more toxic. And broad-spectrum antibiotics can wipe out helpful bacteria as well as harmful ones.',
    },
    {
      heading: 'Using them well is part of the science',
      body:
        'Not every antibiotic is the same. Some are narrow in range and target specific bacterial groups; others are [[broad-spectrum|broad-spectrum antibiotic]], such as tetracyclines and chloramphenicol, and affect many kinds of bacteria, including some gram-negative ones. Extended-spectrum antibiotics have been chemically modified to cover more types. Some can be taken by mouth, while others must be injected.\n\nBroad-spectrum drugs are useful when a patient is seriously ill and there is no time to wait for laboratory sensitivity tests, or when an infection is caused by several kinds of bacteria at once. But using a broad drug when a narrow one would work creates unnecessary collateral damage. It kills susceptible bacteria and leaves resistant ones with less competition. The WHO therefore says misuse and overuse of antibiotics — taking them when not needed, or taking the wrong type — remain major drivers of resistance.',
    },
    {
      heading: 'How resistance spreads',
      body:
        '[[Antibiotic resistance]] develops when bacteria acquire genetic changes and survive exposure to a drug that should have killed them or stopped their growth. Britannica explains that surviving cells can reproduce and transfer resistance to other bacteria through [[gene exchange]]. Random [[mutations|mutation]] can give some bacteria an advantage; once the vulnerable competitors are reduced, resistant strains multiply. Indiscriminate or inexact use of antibiotics encourages this spread, sometimes leaving an infection untreatable by one or several common drugs.\n\nThe WHO describes a broader problem called [[antimicrobial resistance]], or AMR, which includes resistance in bacteria, fungi, viruses and parasites. The drivers are not only doctors prescribing too many antibiotics. They include poor access to clean water, sanitation and hygiene; weak infection prevention in hospitals and farms; limited access to vaccines, diagnostics and medicines; and lack of awareness or enforcement of laws. Lack of access is part of the crisis too: people who need effective antibiotics may not be able to get them, while others use them unnecessarily.',
    },
    {
      heading: 'The size of the problem',
      body:
        'WHO’s 2026 fact sheet gives several hard numbers. Bacterial AMR was associated with more than 4.7 million deaths globally in 2021. About one in six laboratory-confirmed bacterial infections worldwide was resistant to antibiotics in 2023. Between 2018 and 2023, resistance rose in more than 40 percent of the pathogen-antibiotic combinations monitored, with an average annual increase of 5 to 15 percent. Resistance is highest in the WHO South-East Asia and Eastern Mediterranean regions, where about one in three reported infections was resistant.\n\nSome specific threats stand out. Drug-resistant Gram-negative bacteria, especially E. coli and K. pneumoniae in bloodstream infections, are becoming more dangerous. In gonorrhoea, ciprofloxacin resistance is very high at 75 percent, and ceftriaxone resistance, though still low globally, is rising in some regions. Multidrug-resistant tuberculosis is caused by bacteria that do not respond to the two most effective first-line drugs, isoniazid and rifampicin; it can be treated with other drugs, but they are more expensive and toxic. WHO estimates that the proportion of people with a first episode of TB who had drug-resistant TB was 3.2 percent in 2024, while among people previously treated for TB it was much higher, at 16 percent. Fungal resistance, HIV drug resistance and partial artemisinin resistance in malaria are also major concerns.\n\nThe economic burden is large. WHO cites a prediction that, with current levels of action, the total cost to treat resistant bacterial infections alone could reach 412 billion US dollars annually up to 2035, with additional productivity losses of 443 billion US dollars per year.',
    },
    {
      heading: 'What “one in six” means',
      body:
        'Suppose a hospital laboratory confirms 600 bacterial infections in a year. If the global estimate of one in six resistant infections applied exactly to that hospital, about 100 of those infections would involve bacteria resistant to at least one antibiotic treatment. That does not mean 100 patients die. Resistance raises the risk of severe illness, complications and death, and it may force doctors to use second-line drugs that are more expensive, more toxic or harder to obtain. But the arithmetic shows why even a moderate-sounding fraction matters at scale: one sixth of a large number is still a large number.\n\nNow compare WHO’s figures on antibiotic use. In 2022, access antibiotics — the first-choice treatments for most common infections — made up only about 53 percent of global human antibiotic use. Watch antibiotics, which carry a higher risk of resistance, made up about 45 percent and exceeded 70 percent of use in nearly one-third of countries. The global target is at least 70 percent access antibiotics by 2030. The gap between 53 and 70 is not just a technical statistic. It describes how often health systems reach for the drugs that create more resistance pressure.',
    },
    {
      heading: 'Resistance, access and the next drug',
      body:
        'The biggest uncertainty is the pipeline for new treatments. WHO says the world faces an antimicrobial research and development crisis, with few new medicines in the pipeline. There are also open questions about how fast resistance will spread in different regions, how much resistance comes from agricultural antibiotic use compared with human medicine, and how to improve diagnostics so doctors can prescribe the right drug quickly instead of guessing.\n\nThe policy debate is equally hard. Access and excess pull in opposite directions. If antibiotics are too tightly controlled, people with treatable infections may die for lack of them. If they are too freely available, resistance accelerates. WHO’s Global Action Plan on Antimicrobial Resistance for 2026–2036 aims to expand equitable access and appropriate use at the same time, using a [[One Health]] approach across human health, animal health and the environment. In 2024, the UN General Assembly set a target of a 10 percent reduction in bacterial AMR-associated deaths in humans by 2030. Whether that target is met depends on surveillance, infection control, vaccination, clean water and new drugs — not on any single measure.',
    },
  ],
  connections: [
    'Evolution: antibiotic resistance is natural selection happening in real time inside a patient or a farm.',
    'Cell biology: antibiotics exploit differences between bacterial and human cells, such as cell walls and ribosomes.',
    'Public health: clean water, vaccination and infection control reduce the need for antibiotics in the first place.',
    'Agriculture: antibiotic use in animals and crops contributes to resistance across the human–animal–environment boundary.',
  ],
  uncertainty:
    'The mechanisms of antibiotic action and the fact that resistance evolves are well established. How quickly resistance will grow, how many deaths it will cause and how to balance access against overuse remain uncertain and fiercely debated.',
  career:
    'Microbiologists, pharmacists, doctors, epidemiologists and veterinarians work on this problem. It combines laboratory science, clinical practice, data surveillance and public policy.',
  sources: [
    {
      label: 'Encyclopaedia Britannica, "Antibiotic"',
      url: 'https://www.britannica.com/science/antibiotic',
    },
    {
      label: 'World Health Organization, "Antimicrobial resistance" fact sheet',
      url: 'https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance',
    },
    {
      label: "Centers for Disease Control and Prevention: About Antimicrobial Resistance",
      url: "https://www.cdc.gov/antimicrobial-resistance/about/index.html",
    },
  ],
};

export default lesson;
