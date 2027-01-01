export const REPLACES = 'medicine/epidemiology';

export const GLOSSARY = [
  {
    term: 'epidemiology',
    definition:
      'The study of how health conditions are distributed in populations, what causes or prevents them, and how to control them.',
  },
  {
    term: 'distribution',
    definition:
      'The pattern of a health condition by person, place and time: who is affected, where, and when.',
  },
  {
    term: 'determinant',
    definition:
      'Anything that changes the likelihood of a health outcome. It can raise or lower risk.',
  },
  {
    term: 'incidence',
    definition:
      'The number of new cases of a condition in a population over a defined period.',
  },
  {
    term: 'prevalence',
    definition:
      'The total number of existing cases of a condition in a population at a given time or period.',
  },
  {
    term: 'incidence proportion',
    definition:
      'The number of new cases during a period divided by the number of people at risk at the start. It estimates risk.',
  },
  {
    term: 'incidence rate',
    definition:
      'The number of new cases divided by the total time at risk, often measured in person-years.',
  },
  {
    term: 'person-time',
    definition:
      'The combined time that people in a study are observed and at risk. One person followed for five years contributes five person-years.',
  },
  {
    term: 'attack rate',
    definition:
      'The share of a group that becomes ill during a limited outbreak, usually calculated as cases divided by the group at risk.',
  },
  {
    term: 'relative risk',
    definition:
      'The risk of illness in one group divided by the risk in another. A value above one means higher risk in the first group.',
  },
  {
    term: 'descriptive epidemiology',
    definition:
      'The first step of an investigation: describing who is sick, where and when, without yet testing a cause.',
  },
  {
    term: 'controlled trial',
    definition:
      'A study that compares a treatment with a comparison group, ideally chosen so the groups differ only in the treatment.',
  },
  {
    term: 'ecological fallacy',
    definition:
      'An error in reasoning that treats a pattern found in a group as if it must apply to each individual in that group.',
  },
];

const lesson = {
  id: 'epidemiology',
  title: 'Epidemiology',
  kicker: 'The detective work of groups, not patients',
  minutes: 18,
  replaces: 'medicine/epidemiology',
  story:
    'John Snow’s famous pump handle is a lesson in how not to tell a scientific story. In 1854, London was in the middle of another cholera epidemic, and Snow mapped deaths near a public water pump on Broad Street in Soho. He told local authorities that contaminated water was likely to blame. The next day the pump handle was removed. New cases fell, but Snow could not prove the pump handle had ended the outbreak because deaths were already declining. His stronger evidence came from another comparison. Two private water companies served London households. One drew water from sewage-polluted inlets of the River Thames; the other drew from a cleaner stretch upstream. Snow documented cholera deaths among the customers of both companies and found far higher mortality where the polluted water was sold. That comparison turned a hunch into something closer to a test.\n\nThis is [[epidemiology]] in action. It does not start with one patient in a clinic. It starts with a pattern in a population: Who is dying? Where do they live? What do they have in common? What do the people who stay well have in common? The field is sometimes called the basic science of public health, and its central tool is comparison.',
  sections: [
    {
      heading: 'What the word actually covers',
      body:
        'The Open Oregon State textbook defines epidemiology as the study of the [[distribution]] and [[determinants|determinant]] of disease or other health outcomes in human populations, and the application of that study to controlling health problems. Each part of that sentence matters. [[descriptive epidemiology|Descriptive epidemiology]] describes the pattern by person, place and time. Analytic epidemiology tests hypotheses about why the pattern exists. The final step is not optional in practice: knowledge is supposed to help prevent disease or improve health.\n\nEpidemiologists study more than infections. They study cancer, injuries, heart disease, birth outcomes, smoking, nutrition and even death itself. The word "disease" in the field often means any health outcome that can be counted. A population is any group with a common characteristic: residents of a city, workers in a factory, passengers on a cruise ship or people with a particular condition. The group is the unit of analysis, even though each case is a real person.',
    },
    {
      heading: 'Counting new cases and existing cases',
      body:
        'Two measures do much of the basic work, and confusing them creates bad arguments. [[Incidence]] counts new cases over a period. [[Prevalence]] counts all existing cases at a point or period. A person newly diagnosed with diabetes is an incident case. A person who has lived with diabetes for ten years is a prevalent case. For a chronic disease a person can be an incident case only once, while for a short illness such as a cold a person can become an incident case many times.\n\nIncidence can be written as a proportion or a rate. An [[incidence proportion]] divides new cases by the population at risk at the start. Britannica gives the example of a seven-day cruise on which 84 of 2,318 passengers report gastrointestinal illness. That is 84 divided by 2,318, or about 4 percent over the seven days. An [[incidence rate]] divides new cases by [[person-time]], the total time that people are observed and at risk. Britannica’s example is 32 women with breast cancer divided by 3,896 person-years of follow-up, which equals about 821 cases per 100,000 people per year.\n\nPrevalence is useful for measuring the burden of long-lasting conditions. In a stable situation, prevalence is roughly related to incidence multiplied by average duration. That relationship explains a common puzzle. A treatment can make a disease less common to catch while leaving prevalence high because patients live longer with it. Screening that finds cases earlier can raise measured prevalence without changing how often the disease truly starts.',
    },
    {
      heading: 'An outbreak on a dinner table',
      body:
        'Suppose 100 people attend a dinner. Forty eat a potato salad, and 24 of them become ill within two days. Sixty do not eat the salad, and 6 of them become ill. The [[attack rate]] among people who ate the salad is 24 divided by 40, or 60 percent. Among people who did not eat it, the attack rate is 6 divided by 60, or 10 percent. The [[relative risk]] is 60 percent divided by 10 percent, which equals 6. People who ate the salad were about six times as likely to become ill as people who did not.\n\nThis kind of table is a small engine of field investigation. If the salad were the only cause, every case would come from it and nobody else would be ill. Real outbreaks are rarely that clean. Some people who ate the salad stayed well because they did not get a contaminated portion, had immunity or were exposed to a different pathogen. Some people who did not eat it became ill from another source. Investigators therefore look for several lines of evidence, not just one ratio. They also check whether the association makes biological sense and whether it appears in other groups.',
    },
    {
      heading: 'From association to cause is hard work',
      body:
        'A statistical association is not automatically a cause. Two things can move together because one causes the other, because both have a common cause, or by chance. Epidemiologists reduce the chance explanation with careful study design and statistical analysis, and they test alternative explanations before accepting a causal claim.\n\nJohn Snow’s water-company comparison is famous because the two groups lived in the same city at the same time, which made other differences less likely to explain the whole gap. James Lind’s eighteenth-century trial on scurvy is another landmark. Britannica describes it as the first modern [[trial|controlled trial]]: Lind compared treatments among sailors and found that citrus prevented scurvy, which eventually changed naval diets. Later, Edward Jenner’s work on smallpox vaccination and William Farr’s classification of causes of death helped build modern public health surveillance.\n\nNot every question can be tested with a randomized experiment. It would be unethical to assign people to smoke or to drink polluted water. In those cases, epidemiologists compare groups that already differ, adjust for known confounders and look at the timing of exposure and disease. The strength of the conclusion depends on how well those alternatives were ruled out.',
    },
    {
      heading: 'Groups are not individuals',
      body:
        'A population statistic can be true and still be misused. The Oregon State textbook gives a striking example from the opioid crisis: West Virginia had about 43.4 opioid-related deaths per 100,000 people in one year, while Nebraska had about 2.4. That does not mean any random person in West Virginia is at higher risk than any random person in Nebraska. A person in Nebraska who is addicted to painkillers may face a much higher risk than a person in West Virginia who has never taken strong pain medicine. The state numbers describe averages, not personal destinies.\n\nThis error is sometimes called an [[ecological fallacy]]: treating a group-level pattern as if it described every individual. Group data are not useless. They are essential for planning clinics, vaccines, water systems and public health campaigns. They just cannot answer every question about one person. Clinicians treat individuals; epidemiologists study populations, and the two kinds of reasoning need each other.',
    },
    {
      heading: 'Why it matters beyond outbreaks',
      body:
        'Epidemiology shaped some of the largest gains in modern health. Britannica links vaccination studies with the eradication of smallpox by 1980 and with the sharp drop in polio after vaccines arrived in the 1950s. It links screening research with newborn screening and early treatment for sickle cell disease. Those successes came from counting cases, following groups over time and comparing what happened with and without an intervention.\n\nThe field is also central to modern policy. During an outbreak, investigators ask who is ill, where the exposure happened and how the disease travels. Between outbreaks, they track chronic disease, estimate the burden on health services and evaluate whether a programme is working. That work is often unglamorous: checking case definitions, cleaning data and following people for years. It is also the difference between guessing and knowing.',
    },
    {
      heading: 'Causal puzzles that data cannot settle',
      body:
        'Epidemiology rarely delivers absolute certainty. Case definitions change as tests improve, and people with mild or no symptoms may never be counted. Surveillance systems differ between countries, so comparisons can reflect reporting as much as disease. Long-term studies lose people to follow-up, and those who remain may differ from those who leave. A single study can be biased by chance, confounding or the way participants were chosen.\n\nThe biggest open questions are rarely about the basic arithmetic. They are about causes of chronic disease, the long-term effects of new treatments, how to communicate risk honestly and how to act when the evidence is strong but incomplete. John Snow could not prove that removing a pump handle ended an outbreak. He could show that the water supply was tied to death in a way that demanded action. Modern epidemiology lives with the same tension, only with better data and more complicated politics.',
    },
  ],
  connections: [
    'Public health: epidemiology gives health agencies the counts they need to plan and evaluate services.',
    'Statistics: incidence, prevalence and relative risk are basic tools for judging evidence.',
    'History: John Snow, James Lind and William Farr show how careful counting changed medicine.',
    'Policy: the same data can support a useful intervention or a misleading claim if the group is confused with the individual.',
  ],
  uncertainty:
    'The core measures and study designs are well established. Many causal questions remain unresolved, especially for chronic diseases and long-term exposures, because experiments are impossible or unethical and observational data can be biased.',
  career:
    'Epidemiologists work in public health agencies, hospitals, universities and international organisations. They design studies, investigate outbreaks, analyse surveillance data and turn findings into advice that people can act on.',
  sources: [
    {
      label: 'Encyclopaedia Britannica, "Epidemiology"',
      url: 'https://www.britannica.com/science/epidemiology',
    },
    {
      label: 'Encyclopaedia Britannica, "Incidence"',
      url: 'https://www.britannica.com/science/incidence-epidemiology',
    },
    {
      label: 'Open Oregon State, Foundations of Epidemiology, "What is Epidemiology?"',
      url: 'https://open.oregonstate.education/epidemiology/chapter/what-is-epidemiology/',
    },
  ],
};

export default lesson;
