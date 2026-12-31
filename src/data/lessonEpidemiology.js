export const MEDICINE_EPIDEMIOLOGY = {
  id: 'medicine-epidemiology',
  title: 'Epidemiology',
  intro:
    'Epidemiology is the study of how diseases spread and can be controlled in populations. It asks who gets sick, why, and what can be done about it.',
  topics: [
    {
      id: 'epidemiology',
      title: 'Epidemiology',
      kicker: 'The science of disease in populations',
      minutes: 20,
      reviewed: false,
      story:
        'In the summer of 1854, London was in the middle of its third cholera outbreak in a decade. A physician named John Snow did not accept the prevailing theory that cholera was carried by bad air. He mapped every death he could find, dot by dot, on a street plan of Soho, and the dots clustered around a single public water pump on Broad Street. When the pump handle was removed — though some historians doubt whether that alone stopped the outbreak — the deaths fell. Snow had just demonstrated that a disease could be traced to a specific source in the environment, and in doing so he founded modern [[epidemiology]]: the science of finding patterns in disease that no individual doctor could see.',
      sections: [
        {
          heading: 'What epidemiology actually studies',
          body:
            'Medicine treats patients one at a time. Epidemiology studies the population those patients come from. It asks different questions: not "why is this person sick" but "why are these people sick and those people not?" The field covers infectious diseases, chronic conditions like heart disease and cancer, injuries, mental health, and the social conditions that shape all of them. Its methods — counting cases, comparing groups, testing interventions — are designed for a world where you cannot run controlled experiments on entire cities. When COVID-19 arrived in 2020, epidemiologists were the ones tracking case counts, modelling spread, and evaluating whether masks and lockdowns worked, often in real time and under public scrutiny.',
        },
        {
          heading: 'The two basic numbers',
          body:
            'Every epidemiological study starts with two counts. Incidence is the number of new cases per unit time — how fast the disease is appearing. Prevalence is the total number of cases at a point in time — how much of the disease is already there. A disease can have high incidence and low prevalence if people recover quickly, like the common cold. It can have low incidence and high prevalence if it is chronic and rarely fatal, like diabetes. Confusing the two leads to real errors: during an outbreak, prevalence lags behind incidence, so a falling case count can mean either that the epidemic is ending or that testing has collapsed.',
        },
        {
          heading: 'From description to cause',
          body:
            'The first step in any investigation is descriptive: who is getting sick (age, sex, occupation), where (mapping cases), and when (an epidemic curve). These patterns generate hypotheses — a cluster among meatpackers suggests a workplace exposure, a spike after a festival suggests food or water. Analytic epidemiology then tests those hypotheses by comparing groups. Cohort studies follow people forward in time to see who develops the disease; case-control studies start with sick people and look back at what they were exposed to. The gold standard is the randomised controlled trial, where participants are randomly assigned to treatment or control, because randomisation balances out confounders — the hidden variables that make exposed and unexposed groups different in ways unrelated to the exposure.',
        },
        {
          heading: 'Association is not causation',
          body:
            'Epidemiology rarely proves cause directly; it builds a case for it. In 1965 Sir Richard Doll and Austin Bradford Hill published the first study linking smoking to lung cancer, and Hill followed it with criteria for judging causation: strength of association, consistency across studies, temporality (the cause must precede the effect), dose-response relationship, and biological plausibility. These are guidelines, not laws — no single criterion is decisive. The classic cautionary tale is the association between coffee and heart disease reported in the 1970s, which dissolved when researchers realised coffee drinkers were also more likely to smoke. Confounding — a third variable driving both exposure and outcome — is the permanent enemy of observational epidemiology.',
        },
        {
          heading: 'The outbreak investigation',
          body:
            'When a cluster of illness appears, epidemiologists follow a roughly standard sequence. First, verify that the cases are real and that the number is unusual for the place and season. Then define a case precisely — what symptoms, what tests, what time window — and count every case that fits. Describe the outbreak by person, place, and time to find the pattern. Form hypotheses about the source, then test them: compare sick people to healthy ones for exposures like food, water, travel, or contacts. Finally, implement control measures — recalling contaminated food, closing a water source, isolating cases — and communicate findings so the public and other agencies can act. Speed matters because most infectious diseases grow exponentially: a delay of a few days can mean the difference between dozens of cases and thousands.',
        },
        {
          heading: 'The modern toolkit',
          body:
            'Contemporary epidemiology runs on data and computation that Snow could not have imagined. Surveillance systems track reportable diseases in real time. Genomic epidemiology sequences the genomes of pathogens to trace transmission chains — during COVID-19, sequencing showed how variants like Delta and Omicron moved through populations and which mutations mattered. Big data from electronic health records lets researchers study millions of patients rather than hundreds. But the field still rests on the same logic Snow used: careful counting, honest comparison, and the humility to say "we do not know yet" when the evidence is thin.',
        },
      ],
      connections: [
        'Epidemiology is the foundation of public health.',
        'It provides the evidence for health policy decisions.',
        'The same methods — counting, comparing, testing hypotheses — underlie all population science.',
      ],
      uncertainty:
        'Observational studies can show association but not causation. Confounding variables may explain apparent links. Even randomised trials have limits: they are expensive, can be unethical for harmful exposures, and may not generalise to real-world populations.',
      career:
        'Epidemiologists, public health officers, and health researchers.',
      sources: [
        { label: 'John Snow, "On the Mode of Communication of Cholera" (1855)', url: 'https://en.wikipedia.org/wiki/On_the_Mode_of_Communication_of_Cholera' },
        { label: 'CDC, "Principles of Epidemiology"', url: 'https://www.cdc.gov/csels/dsepd/ss1978/lesson1/section1.html' },
        { label: 'Wikipedia, "Epidemiology"', url: 'https://en.wikipedia.org/wiki/Epidemiology' },
        { label: 'Wikipedia, "Bradford Hill criteria"', url: 'https://en.wikipedia.org/wiki/Bradford_Hill_criteria' },
      ],
    },
  ],
};
