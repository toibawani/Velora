/**
 * Medicine lessons.
 *
 * The first one is antibiotics: a discovery that changed the length of a human
 * life and a resistance problem that is now the price of using it.
 */
import { MEDICINE_EPIDEMIOLOGY } from './lessonEpidemiology';
import { MEDICINE_CLINICAL_TRIALS } from './lessonClinicalTrials';
import { MEDICINE_SCREENING } from './lessonScreening';
import { MEDICINE_GENUINE } from './lessonMedicineGenuine';

export const MEDICINE_CURRICULUM = {
  title: 'Medicine',
  modules: [
    {
      id: 'infectious-disease',
      title: 'Infectious Disease',
      intro: 'The organisms that make us ill, and the drugs that fight them.',
      topics: [
        {
          id: 'antibiotics',
          title: 'Antibiotics',
          kicker: 'The drug that made infection boring, and the bill that comes with it',
          minutes: 15,
          reviewed: false,
          story:
            'In September 1928 Alexander Fleming came back from holiday to a messy laboratory in London. A dish of staphylococcus bacteria had been contaminated by a mould, and around the mould the bacteria had died. Fleming noticed, which is the part that is usually left out of the story. Many bacteriologists would have thrown the dish away. He grew the mould, found that the substance it produced killed several kinds of bacteria without killing white blood cells, and published in 1929. Then nothing much happened for a decade. Penicillin was unstable, hard to purify and difficult to make in quantity. It took a second team, Howard Florey and Ernst Chain in Oxford, and then American factories at war, to turn a curious observation into a drug that saved soldiers\' lives. The discovery was an accident. The medicine was engineering.',
          sections: [
            {
              heading: 'What makes a good antibiotic',
              body:
                'An [[antibiotic]] has to do something a human cell does not do. Bacteria are cells too, with walls, ribosomes and enzymes, so a drug that attacks a bacterial process must avoid the human version of the same process. Penicillin does this neatly: it blocks the [[enzyme]] that builds the bacterial cell wall, and human cells have no wall. That is why the drug can be given at doses that kill bacteria without killing the patient. Different classes use different targets. Tetracyclines block the bacterial ribosome, which is enough like the human one to cause side effects but different enough to work. Fluoroquinolones attack an enzyme that untangles bacterial DNA. The narrowness of the target is the whole trick, and it is also the weakness: a bacterium that changes the target can stop the drug working.',
            },
            {
              heading: 'The first cure, and how little was known',
              body:
                'The first patient treated with penicillin, in 1941, was a policeman named Albert Alexander with a severe infection from a scratch. The drug worked. The supply ran out before the course was finished, and the infection returned and killed him. That detail still teaches the central rule of antibiotic treatment: the course has to last long enough to clear the population. The early production problem was solved by growing the mould in deep tanks and by finding a higher-yielding strain, work that involved a mouldy cantaloupe from a market in Peoria, Illinois. By 1944 there was enough for the Allied armies. In his 1945 Nobel lecture Fleming gave a warning that reads now like a prophecy: the careless use of penicillin would select for resistant bacteria, and the drug could be lost.',
            },
            {
              heading: 'How resistance actually works',
              body:
                '[[resistance]] is not a choice a bacterium makes. It is a trait that exists in a population and becomes common because the drug removes the competition. Four mechanisms do most of the work. An enzyme can destroy the drug, which is what beta-lactamase does to penicillin. A pump can expel the drug before it reaches its target. The target itself can change shape so the drug no longer binds. And a bacterium can acquire a whole gene from another bacterium, sometimes across species, through a process called horizontal gene transfer. That last route is why resistance can spread faster than ordinary inheritance. A resistant strain does not need to be a descendant of the resistant one; it can borrow the gene. Every unnecessary prescription is a selection experiment run at population scale.',
            },
            {
              heading: 'The trial that taught medicine how to decide',
              body:
                'The proof that an antibiotic works is not a story about a patient who recovered. It is a comparison. The 1948 streptomycin trial for tuberculosis, run by the British Medical Research Council, is often described as the first randomised controlled trial in medicine. The label is a convention rather than a fact: earlier trials used random allocation, and the streptomycin study is remembered because it was large, blinded in its assessment and reported clearly. It set the pattern rather than inventing it. Patients were assigned by a random process to streptomycin plus bed rest or bed rest alone, and the outcomes were assessed by people who did not know which group a patient was in. Random assignment matters because it spreads the hidden differences, such as age and severity, across the groups. Blinding matters because a doctor who expects a drug to work can record a recovery that a neutral observer would not. Both ideas are simple and both took decades to become standard. The [[placebo]] group is part of the same logic: without it, the natural course of an illness and the effect of hope get counted as a drug effect.',
            },
            {
              heading: 'Worked example: why the full course exists',
              body:
                'Imagine a colony of a million bacteria, and a drug that kills 99.9 percent of them. A billion become a million, which sounds decisive: 999,000 die and 1,000 survive. Now suppose that one of those survivors had a mutation giving partial resistance. With no drug left, that one divides, and its descendants inherit the advantage. The failed treatment did not create the mutation, but it chose the winner. Repeat the incomplete course and the resistant fraction rises each time. That is why a course is designed to keep the drug above a concentration that stops growth for long enough to kill the slow dividers as well, and why stopping early because you feel better is a bad idea with a clear mechanism. It is also why the correct length is not always known: for some infections shorter courses now test as well as longer ones, and the "always finish the bottle" rule is being examined rather than simply repeated.',
            },
            {
              heading: 'The mistake in both directions',
              body:
                'One mistake is to think antibiotics work on everything. They do not touch viruses, which have no cell wall and no bacterial ribosome, so a cold or influenza gets no benefit and the bacteria in the body get a selection pressure for nothing. The other mistake is to think that because resistance is real, antibiotics should be avoided. A bacterial pneumonia untreated can kill a healthy adult in days. The correct position is neither enthusiasm nor refusal but specificity: the right drug, at the right dose, for the right duration, for a confirmed or strongly suspected bacterial infection. That requires a diagnosis, and diagnosis is often the bottleneck. A doctor who prescribes for a virus to end a consultation is making a rational choice inside a system that gives them ten minutes, which is a design problem rather than a personal failing.',
            },
            {
              heading: 'The arithmetic of a post-antibiotic world',
              body:
                'The World Health Organization and the UK review chaired by Jim O\'Neill estimated that drug-resistant infections could cause 10 million deaths a year by 2050 if resistance keeps rising. That figure is a projection with wide error bars, not a count, and it is widely quoted because a number with a date is easier to act on than a trend. What is measured is the trend. Resistance to first-line drugs for common infections is rising in most countries, and some infections that were easily treated are now treated with drugs that are more toxic or more expensive. New antibiotic classes are rare because the economics are bad: a new antibiotic must be used as little as possible to preserve it, which is the opposite of what a normal drug company wants. That mismatch between public need and private incentive is the part of this subject that is economics, not biology.',
            },
            {
              heading: 'What is still unknown',
              body:
                'Three questions stay open. How to pay for new antibiotics without tying a company\'s revenue to the volume it sells is an unsolved policy problem, with subscription models being tried. How long a course should be for many common infections is being revised by trials, and the old certainties are weaker than they were taught. And the ecology of resistance in the environment, in farm animals and in wastewater, is measured unevenly, so the relative contribution of each route is uncertain. The drug is one of the great successes of the twentieth century. The bill for it is still arriving, and nobody has agreed how to split it.',
            },
          ],
          connections: [
            'The biology lesson on gene expression explains how a bacterium turns the resistance gene into a working enzyme.',
            'Evolution by natural selection is the mechanism here, applied to a hospital ward instead of a finch.',
            'Economics is the reason a new antibiotic is hard to fund: the drug has to be kept unused to stay useful.',
          ],
          uncertainty:
            'The 10 million deaths a year projection for 2050 is a model, not a measurement. Optimal course lengths for many infections are under revision, and the relative importance of resistance in hospitals, farms and the environment is uncertain.',
          career:
            'Clinical medicine, pharmacy, microbiology, public health and drug policy all meet at this problem, and so does anyone who decides whether to finish a prescription.',
          sources: [
            {
              label: 'Wikipedia, Alexander Fleming (the 1928 observation and the 1945 warning)',
              url: 'https://en.wikipedia.org/wiki/Alexander_Fleming',
            },
            {
              label: 'Wikipedia, Antimicrobial resistance (mechanisms and the O\'Neill estimate)',
              url: 'https://en.wikipedia.org/wiki/Antimicrobial_resistance',
            },
            {
              label: 'Wikipedia, Streptomycin (the 1948 Medical Research Council trial)',
              url: 'https://en.wikipedia.org/wiki/Streptomycin',
            },
          ],
        },
      ],
    },
    {
      id: 'public-health',
      title: 'Public Health',
      intro: 'Health at the scale of a population.',
      topics: [
        MEDICINE_EPIDEMIOLOGY.topics[0],
        MEDICINE_CLINICAL_TRIALS.topics[0],
        MEDICINE_SCREENING.topics[0],
      ]
    },
    {
      id: 'core-topics',
      title: 'Core Topics',
      intro: 'Vaccines, pandemics, immunity, cancer and the heart.',
      topics: MEDICINE_GENUINE.topics,
    },
  ],
};
