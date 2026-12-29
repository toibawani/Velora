export const MEDICINE_EPIDEMIOLOGY = {
  id: 'medicine-epidemiology',
  title: 'Epidemiology',
  intro:
    'Epidemiology is the study of how diseases spread and can be controlled in populations. and can be controlled in populations. Epidemiology tracks disease patterns, identifies risk factors, and evaluates interventions to improve public health.',
  topics: [
    {
      id: 'epidemiology',
      title: 'Epidemiology',
      kicker: 'The science of disease in populations',
      minutes: 20,
      reviewed: false,
      story:
        'Epidemiology studies how diseases affect populations. [[epidemiology]] is essential for public health. rather than individuals. It asks questions like: how many people are sick, where are they, what caused the illness, and what can be done to prevent it. The field grew from tracking outbreaks of infectious disease, but now covers chronic diseases, injuries, and health behaviours. John Snow mapped cholera cases in London in 1854 and found the source was a water pump. That single study founded modern epidemiology. Today, epidemiologists use large datasets and statistical methods to find patterns that save lives.',
      sections: [
        {
          heading: 'Descriptive epidemiology',
          body:
            'Descriptive epidemiology answers who, what, where, and when. It counts cases, maps locations, and tracks trends over time. The basic measures are incidence (new cases per unit time) and prevalence (total cases at a point in time). A line list records each case with details like age, sex, and location. Descriptive studies generate hypotheses but cannot test them. They are the first step in any outbreak investigation.',
        },
        {
          heading: 'Analytic epidemiology',
          body:
            'Analytic epidemiology tests hypotheses about causes. It compares groups to find risk factors and protective factors. Cohort studies follow people over time to see who gets sick. Case-control studies compare sick people to healthy people to find exposures that differ. Randomised controlled trials are the gold standard but are not always possible. Each design has strengths and weaknesses. The choice depends on the question, the disease, and the resources available.',
        },
        {
          heading: 'Measures of association',
          body:
            'Epidemiologists use relative risk and odds ratios to measure how strongly an exposure relates to disease. A relative risk of 2 means the exposed group has twice the risk. An odds ratio approximates relative risk when disease is rare. Confidence intervals show the range of plausible values. A confidence interval that includes 1 means the association may not be real. These measures help distinguish true risk factors from chance findings.',
        },
        {
          heading: 'Outbreak investigation',
          body:
            'An outbreak investigation has clear steps. First, verify the diagnosis and confirm an outbreak exists. Then define a case and count cases. Next, describe the outbreak by person, place, and time. Then form hypotheses about the source. Test hypotheses with analytic studies. Finally, implement control measures and communicate findings. Each step builds on the last. Speed matters because outbreaks grow exponentially. The investigation must balance thoroughness with urgency.',
        },
        {
          heading: 'Epidemiology in practice',
          body:
            'Modern epidemiology uses big data, genomics, and advanced statistics. Surveillance systems track diseases in real time. Genomic epidemiology traces pathogen evolution and spread. Pharmacoepidemiology studies drug safety and effectiveness in populations. Social epidemiology examines how income, education, and environment affect health. The field continues to evolve as new diseases emerge and new data sources become available.',
        },
      ],
      connections: [
        'Epidemiology is the foundation of public health.',
        'It provides the evidence for health policy decisions.',
      ],
      uncertainty:
        'Observational studies can show association but not causation. Confounding variables may explain apparent links.',
      career:
        'Epidemiologists, public health officers, and health researchers.',
      sources: [
        { label: 'Wikipedia, "Epidemiology"', url: 'https://en.wikipedia.org/wiki/Epidemiology' },
        { label: 'CDC, "Principles of Epidemiology"', url: 'https://www.cdc.gov/csels/dsepd/ss1978/lesson1/section1.html' },
      ],
    },
  ],
};