export const MEDICINE_SCREENING = {
  id: 'medicine-screening',
  title: 'Screening',
  intro:
    'Screening is the systematic application of a test to identify people at risk of a disease, before symptoms appear. It can save lives, but it can also harm people who are healthy. The difference between a useful screening programme and a harmful one is not the test alone. It is the balance of benefits and harms, and the numbers that decide it.',
  topics: [
    {
      id: 'screening',
      title: 'Screening',
      kicker: 'Testing the healthy to catch disease early',
      minutes: 20,
      reviewed: false,
      story:
        'Screening tests a healthy population for a condition before symptoms appear. The aim is to find disease early, when treatment works better. But every test makes mistakes, and in a healthy population even a small error rate produces large numbers of false positives. The balance between benefit and harm depends on the disease, the test, and the population. Screening is not diagnosis; it is a sieve, and a sieve has holes in both directions. The key is to understand the numbers well enough to know when the sieve helps more than it harms.',
      sections: [
        {
          heading: 'What is screening?',
          body:
            'Screening is the systematic application of a test to identify people at risk of a disease, before symptoms appear. It can save lives, but it can also harm people who are healthy. The difference between a useful screening programme and a harmful one is not the test alone. It is the balance of benefits and harms, and the numbers that decide it. Screening programmes are offered to people who feel well, which means that any harm caused by the test or by follow-up falls on healthy individuals. That is why the bar for a screening test is higher than the bar for a diagnostic test: the people being tested did not ask to be tested, and they may not benefit at all. A screening programme is only justified when the disease is serious, when an effective treatment exists, when the test is accurate enough, and when the whole pathway from test to treatment is in place. Without a clear pathway, a positive test leads to anxiety and cost but no benefit. The pathway must include not only diagnosis and treatment, but also the counselling and follow-up that help people cope with the result, whether it is good or bad.',
        },
        {
          heading: 'Sensitivity and specificity',
          body:
            '[[sensitivity]] is the probability that a test is positive when the disease is present. A highly sensitive test rarely misses true cases. [[specificity]] is the probability that a test is negative when the disease is absent. High specificity means few false alarms. A test rarely has both at once, and improving one often reduces the other. These two numbers describe the test itself, not the population it is used in, which is why they are not enough on their own. A test with 99 percent sensitivity and 99 percent specificity sounds excellent, but in a population where the disease is rare, most of the positive results will still be false positives. The numbers that matter to a patient are the positive and negative predictive values, which depend on prevalence as well as on sensitivity and specificity.',
        },
        {
          heading: 'False positives and false negatives',
          body:
            'A [[false positive]] is a test result that says disease is present when it is not. False positives cause anxiety and unnecessary follow-up procedures. A [[false negative]] is a test result that says disease is absent when it is present. False negatives delay diagnosis and treatment. In a healthy population, even a specific test produces many false positives, because the disease is rare. The harm of a false positive is not just the worry; it is the cascade of further tests, biopsies, and treatments that follow. The harm of a false negative is that a treatable disease is missed and progresses. Neither harm is trivial, and a screening programme must be designed to minimise the one that matters most for that disease.',
        },
        {
          heading: 'Prevalence and incidence',
          body:
            '[[prevalence]] is the proportion of a population that has a condition at a given time. It shapes how many false positives a screening test produces. [[incidence]] is the rate at which new cases of a condition appear in a population over time. Incidence matters more than prevalence for screening decisions, because screening aims to catch new disease. A disease with low prevalence but high incidence may justify screening, because each round catches new cases. A disease with high prevalence but low incidence may not, because most of the cases are already known. Understanding prevalence and incidence is what allows a planner to predict how many people will be tested, how many will be referred, and how many will be treated.',
        },
        {
          heading: 'Lead time and overdiagnosis',
          body:
            '[[lead time]] is the interval between detecting a disease by screening and when it would have been diagnosed from symptoms. Lead time can make survival look longer without saving lives. [[overdiagnosis]] is diagnosing a condition that would never have caused symptoms or death in the person\u2019s lifetime. It is a real harm of screening, and it is hard to measure. Lead-time bias is the reason that survival statistics after screening often look impressive even when the screening does nothing: the patient lives longer with the diagnosis, but dies at the same time. Overdiagnosis is the reason that screening can increase the number of cases of a disease without reducing deaths from it. Both problems mean that the only reliable measure of a screening programme is a randomised trial that compares screened and unscreened populations.',
        },
        {
          heading: 'Evaluating a screening programme',
          body:
            'A screening programme should be evaluated by its effect on mortality and quality of life, not by the number of cases found. Finding more cases is not a benefit if the cases would never have mattered. The UK National Screening Committee uses a set of criteria to decide whether to recommend a programme, including the severity of the condition, the accuracy of the test, the acceptability of the test, and the effectiveness of treatment. Programmes are reviewed regularly, and some have been stopped when the evidence changed. Breast cancer screening, cervical cancer screening, and bowel cancer screening have all been evaluated and adjusted over time. The history of screening is a history of programmes that looked good on paper and turned out to be less beneficial than hoped, which is why humility and evidence are the two most important ingredients. The lesson applies beyond cancer: screening for heart disease, diabetes, and dementia has all been tried with mixed results. Each time, the pattern is the same. Early enthusiasm, based on plausible reasoning and observational data, gives way to careful trials that show smaller benefits and larger harms than expected. The programmes that survive are the ones that were tested honestly and adjusted as the evidence accumulated. Screening is one of the most powerful tools in medicine, and one of the most dangerous when it is used without evidence. When a screening programme has been shown to do more harm than good, it is cancelled, but that does not happen as often as it should. Some programmes linger for decades despite clear evidence of no net benefit, because stopping them requires political will and public pressure. The UK National Breast Screening Programme has been reviewed repeatedly since the 1980s, each time with smaller estimated benefits. Bowel cancer screening has also been found to reduce mortality by a smaller margin than was originally claimed. These reversals are painful but necessary: they show that evidence matters more than hope.',
        },
      ],
      connections: [
        'Epidemiology is the foundation of public health and provides the evidence for screening programmes.',
        'Clinical trials establish whether early treatment found by screening actually saves lives.',
        'The arithmetic of false positives explains why screening healthy people is harder than it looks.',
      ],
      uncertainty:
        'Whether a screening programme does more good than harm is measured by randomised trials, and some programmes have been found to offer little net benefit. Overdiagnosis is hard to quantify and is still debated for several cancers.',
      career:
        'Public health, epidemiology, primary care, and health policy all meet in the design and evaluation of screening programmes.',
      sources: [
        {
          label: 'Wikipedia, Screening (medicine)',
          url: 'https://en.wikipedia.org/wiki/Screening_(medicine)',
        },
        {
          label: 'Wikipedia, Sensitivity and specificity',
          url: 'https://en.wikipedia.org/wiki/Sensitivity_and_specificity',
        },
      ],
    },
  ],
};