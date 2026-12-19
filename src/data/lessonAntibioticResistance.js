export const DEEP_BIOLOGY_Y = {
  id: 'extra-weird-biology-y',
  title: 'Weird Biology: The Evolution of Antibiotic Resistance',
  intro:
    'Antibiotics kill bacteria, but bacteria evolve fast. Resistance genes move between species, spread in hospitals and farms, and survive because the drug itself selects for them.',
  topics: [
    {
      id: 'the-evolution-of-antibiotic-resistance',
      title: 'The Evolution of Antibiotic Resistance',
      kicker: 'Weird Biology',
      minutes: 24,
      reviewed: false,
      story:
        'In 1928, Alexander Fleming saw that a mould had stopped bacteria growing on a plate in his London laboratory. More than ten years passed before Howard Florey, Ernst Chain and their team at Oxford turned penicillin into a medicine, and the first patient was treated in 1941. Penicillin is a [[beta-lactam]], one of the most powerful families of [[antibiotics|antibiotic]] ever found. Yet the victory was short. Chain and Abraham had already found an enzyme in E. coli that destroyed penicillin in 1940, before the drug was widely used. Resistant strains of Staphylococcus aureus appeared in hospitals soon after. The story shows the central fact of this lesson: every antibiotic is a [[selective pressure]], and bacteria have spent billions of years learning how to survive such pressure. [[Resistance]] is not a sign that the drugs failed. It is evolution working as expected, in a place where the stakes are very high.',
      sections: [
        {
          heading: 'A drug that bacteria already knew',
          body:
            'Most antibiotics in clinical use are natural products, or close relatives of them. Penicillin comes from a fungus, streptomycin from a soil bacterium, and many others from moulds and bacteria that live in soil. In those crowded places, microbes compete for food and space, and chemical weapons are part of the struggle. Davies and Davies pointed out in their 2010 review that resistance is ancient. Genes that break down or pump out antibiotics have been found in bacteria from permafrost, in isolated caves and in samples tens of thousands of years old. Those bacteria never met a hospital or a factory farm.\\n\\nThis history matters for how we think about the problem. Resistance did not appear because bacteria invented something new in the twentieth century. The genes were already there, in soil and water, ready to move. What changed was the scale. Humans produced antibiotics in huge amounts, used them in medicine and agriculture, and created a world in which bacteria that carried resistance genes had a strong advantage. The question is not whether resistance can evolve. It can, and it has, many times. The question is how fast it spreads and what we can do to slow it.',
        },
        {
          heading: 'Four ways to survive a drug',
          body:
            'Bacteria resist antibiotics in four broad ways. First, they can destroy the drug. A [[beta-lactamase]] enzyme breaks the beta-lactam ring, so the antibiotic can no longer bind its target. Penicillinases and cephalosporinases are common, and some enzymes now break carbapenems and other drugs kept as a last line. Second, they can change the target. A small change in a [[ribosome]] or in a cell-wall enzyme can stop the drug binding while still letting the cell do its work. Third, they can reduce uptake, so less drug enters the cell. Fourth, they can pump the drug out. An [[efflux pump]] in the membrane uses energy to push antibiotic molecules out of the cell, and some pumps handle several classes of drug at once.\\n\\nBlair and colleagues reviewed these mechanisms in 2015 and noted that they often combine. A strain may make a beta-lactamase, carry a target change and express an efflux pump, giving it a higher [[minimum inhibitory concentration]] against several drugs. Resistance is also not always a single gene. Changes in the cell envelope, in regulatory genes or in metabolic pathways can shift the balance in small steps. Some strains are tolerant rather than resistant: they survive a drug without growing, then resume growth when the drug is gone. Tolerance can make treatment fail even when the laboratory test says the drug should work.',
        },
        {
          heading: 'Genes that travel',
          body:
            'Bacteria do not only pass genes to their offspring. They can pass them sideways. A [[plasmid]] is a small circle of DNA that copies itself and can carry resistance genes. Two cells can join and transfer a copy through [[conjugation]], a process that needs a contact bridge between the cells. Many plasmids carry several resistance genes, so a single transfer can give a bacterium resistance to several drug classes at once. Plasmids can also jump between species, which is why resistance found in a harmless gut bacterium can appear later in a pathogen.\\n\\nA [[transposon]] is a piece of DNA that can move within a genome or between plasmids. Transposons and integrons, which collect and arrange gene cassettes, help resistance genes assemble into bundles. This is why resistance often arrives as a package rather than one gene at a time. The [[horizontal gene transfer]] lesson describes the same process in a wider setting. In a hospital, a resistant strain can spread from patient to patient, while the genes that made it resistant can also spread from strain to strain. Both routes matter, and good surveillance has to track both.',
        },
        {
          heading: 'Selection in the clinic',
          body:
            'Whenever an antibiotic is present, it kills susceptible cells and leaves resistant ones. This is [[selective pressure]] in its simplest form. The effect depends on concentration. At a high enough dose, even a partly resistant strain may be controlled. At a low dose, though, the drug may kill only the most sensitive cells and leave a partly resistant population to grow. That is why dosing and duration matter, and why sub-therapeutic use is a problem. The same logic applies in farming, where antibiotics have been used for growth promotion and disease prevention in crowded animals. Levy and Marshall described the spread of resistant bacteria from animals, food and the environment to people in 2004.\\n\\nHospitals are a perfect setting for selection. Vulnerable patients, invasive tubes and catheters, and frequent use of broad-spectrum drugs create many places where bacteria meet antibiotics. [[MRSA]], methicillin-resistant Staphylococcus aureus, became a common hospital problem in the second half of the twentieth century. Other pathogens, including vancomycin-resistant enterococci, multi-drug resistant tuberculosis and resistant Enterobacteriaceae, followed a similar pattern. Laxminarayan and colleagues argued in 2013 that resistance is a global problem that needs coordinated action, not only better drugs. Murray and colleagues estimated in 2022 that bacterial resistance was directly responsible for about 1.27 million deaths in 2019 and associated with several million more. The figures are estimates, but the direction is clear.',
        },
        {
          heading: 'Worked example: reading a minimum inhibitory concentration',
          body:
            'A laboratory tests an antibiotic against a bacterial isolate by making a series of twofold dilutions: 64, 32, 16, 8, 4, 2, 1 and 0.5 milligrams per litre. Each well gets the same number of bacteria, and the plate is incubated overnight. Suppose bacterial growth is visible in wells up to 4 milligrams per litre and clear from 8 milligrams per litre upward. The [[minimum inhibitory concentration]], or MIC, is 8 milligrams per litre. It is the lowest concentration that visibly stops growth.\\n\\nNow compare that with the level the drug reaches in the patient. If a standard dose gives 16 milligrams per litre at the site of infection, the peak is two times the MIC. That may be enough, but the drug level falls between doses. If it drops to 4 milligrams per litre, it is below the MIC, and partly resistant cells can start to grow again. If a second isolate from the same patient has an MIC of 32 milligrams per litre, the standard dose will not reach it. The number in the report is not just a label. It is a comparison between the drug, the bug and the dose. Clinicians use this comparison to choose a drug and to set the dose.',
        },
        {
          heading: 'Worked example: the cost of resistance',
          body:
            'Resistance often comes with a [[fitness cost]]. A cell that makes a beta-lactamase or runs an efflux pump uses energy and resources that could go into growth. Suppose a resistant strain divides every 33 minutes, while its susceptible relative divides every 30 minutes. Start with 50 percent of each in a drug-free medium, and let the culture grow for 10 hours. Ten hours is 600 minutes. The susceptible strain divides 600 divided by 30, which is 20 times, so its numbers rise from 1 to 2 raised to the power 20, about 1,048,576. The resistant strain divides 600 divided by 33, which is 18.18 times, so its numbers rise to 2 raised to the power 18.18, about 296,900.\\n\\nThe resistant share falls from 50 percent to about 22 percent, and the ratio of susceptible to resistant cells reaches about 3.5 to 1. In the absence of drug, selection works against resistance. This is why resistance sometimes declines when an antibiotic is withdrawn. But the decline is often slow, and it can be stopped by other forces. A transposon or plasmid may carry several resistance genes, so keeping one helps keep them all. A bacterium may also acquire a second mutation that reduces the cost. And in a hospital, where antibiotics are always nearby, the resistant cell faces the drug again before it can be outgrown. The cost is a tendency, not a guarantee.',
        },
        {
          heading: 'Why resistance does not go away',
          body:
            'Resistance persists for several reasons. First, the drug may still be in the environment. Antibiotics and their residues enter rivers and soil through waste water and agriculture. Even low concentrations can select for resistant strains over time. Second, resistance genes are linked on plasmids with other genes, including resistance to metals and disinfectants. Cleaning with a biocide may co-select for antibiotic resistance, because the same efflux pump or gene bundle handles both. Third, some resistance mutations have little or no cost in the lab, and some have a cost only in one environment. A strain that grows slightly slower in a rich broth may do just as well in the gut or on a catheter.\\n\\nFourth, the human side matters. People who carry resistant bacteria can pass them on after treatment ends. A patient may leave hospital with a resistant strain in the gut and share it with family members. Travel links hospitals across countries. In 2010, the New Delhi metallo-beta-lactamase, a carbapenemase, was reported in India and soon found in many countries. The pattern repeats: a new enzyme appears, spreads on mobile DNA, and turns up wherever patients and plasmids meet. Resistance is therefore both an evolutionary problem and a problem of infection control, prescribing, sanitation and global trade.',
        },
        {
          heading: 'What can be done',
          body:
            'The first response is to use antibiotics more carefully. Stewardship programmes help doctors choose the right drug, at the right dose, for the right length of time, and avoid treating viral infections where antibiotics do nothing. Rapid diagnostic tests can shorten the wait before the right drug is chosen. Better infection control in hospitals stops resistant strains from moving between patients. Cleaning hands, isolating carriers and reducing unnecessary catheter use are simple measures with strong evidence behind them. Limiting routine antibiotic use in healthy farm animals reduces selection pressure at a large scale.\\n\\nThe second response is to keep the drug pipeline alive. New antibiotics are hard to discover and expensive to develop, and a drug that is held back to preserve its value earns little money. Several schemes try to pay companies for access rather than volume. Combination therapy uses two drugs at once, so that a bacterium needs two unlikely changes to survive. Beta-lactamase inhibitors are given with beta-lactams to block the enzyme. [[Bacteriophages|bacteriophage]] that kill specific bacteria are an old idea with new attention, but they are not yet a standard replacement. Vaccines that prevent infection reduce the number of cases that need treatment. None of these tools works alone. They work as a package, and the package has to be used in every country where resistance can emerge.',
        },
        {
          heading: 'Open questions',
          body:
            'Researchers still want to predict how resistance will evolve. Which mutations are likely to appear in a given drug and bug, and which will spread? Can we design drugs that make resistance costly or unlikely? Why do some plasmids stay in a population for years while others vanish? Better models and genomic surveillance are starting to answer these questions, but prediction remains hard.\\n\\nThere is also a practical question of incentives. Who pays for a new antibiotic that doctors are told to keep in reserve? How can low-income countries get reliable diagnostics and clean water, which matter as much as the newest drug? And how should we weigh the use of antibiotics in farming against food security? These are not only scientific questions. They involve money, policy and global fairness. The biology is clear enough: resistance follows from variation, selection and spread. What we do with that knowledge is a choice, made in clinics, farms, labs and parliaments, every day.',
        },
      ],
      connections: [
        'Horizontal Gene Transfer: resistance genes travel on plasmids and transposons, often across species.',
        'The Immune Systems of Insects: insects also use inducible defences against bacteria, with similar selection pressures.',
        'Bacterial Quorum Sensing: some resistance and virulence traits turn on together at high cell density.',
      ],
      uncertainty:
        'How to predict resistance before it spreads, how large the health burden is in every country, and how to pay for new drugs while limiting their use are still open questions.',
      career: 'Clinical microbiologists, epidemiologists, pharmacologists, infectious disease doctors and public health policy researchers.',
      sources: [
        {
          label: 'Davies and Davies, Origins and Evolution of Antibiotic Resistance (2010)',
          url: 'https://doi.org/10.1128/MMBR.00016-10',
        },
        {
          label: 'Blair et al., Molecular mechanisms of antibiotic resistance (2015)',
          url: 'https://doi.org/10.1038/nrmicro3380',
        },
        {
          label: 'Levy and Marshall, Antibacterial resistance worldwide: causes, challenges and responses (2004)',
          url: 'https://doi.org/10.1038/nm1145',
        },
        {
          label: 'Laxminarayan et al., Antibiotic resistance: the need for global solutions (2013)',
          url: 'https://doi.org/10.1016/S1473-3099(13)70318-9',
        },
        {
          label: 'Murray et al., Global burden of bacterial antimicrobial resistance in 2019 (2022)',
          url: 'https://doi.org/10.1016/S0140-6736(21)02724-0',
        },
      ],
    },
  ],
};
