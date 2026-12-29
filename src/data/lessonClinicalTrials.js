export const MEDICINE_CLINICAL_TRIALS = {
  id: 'medicine-clinical-trials',
  title: 'Clinical Trials',
  intro:
    'A clinical trial is a research study that tests whether a medical, surgical, or behavioral intervention works in people. These studies are the primary way that researchers find out if a new treatment, like a new drug or diet or medical device, is safe and effective. People volunteer to take part in clinical trials, and the researchers follow a carefully designed plan, or protocol, to determine whether the intervention being tested is safe and whether it works. The results of these trials help doctors and patients make better decisions about future health care.',
  topics: [
    {
      id: 'clinical-trials',
      title: 'Clinical Trials',
      kicker: 'The science of testing medical interventions in people',
      minutes: 25,
      reviewed: false,
      story:
        'The first [[randomised trial]] was performed in 1948, when the British Medical Research Council tested streptomycin against a [[placebo]] for the treatment of tuberculosis. The trial showed that patients receiving streptomycin were significantly more likely to survive than those receiving only bed rest. This random allocation matters because it spreads the hidden differences, such as age and severity, across the groups so that the treatment effect can be measured without [[bias]]. Patients were assigned by a random process to streptomycin plus bed rest or bed rest alone, and the outcomes were assessed by people who did not know which group a patient was in. [[blinding]] matters because a doctor who expects a drug to work can record a recovery that a neutral observer would not. Both ideas are simple and both took decades to become standard. The proof that an antibiotic works is not a story about a patient who recovered. It is a comparison. Every unnecessary prescription is a selection experiment run at population scale. The double-blind design means neither the participants nor the researchers know who receives the active treatment. The [[endpoint]] chosen for a trial is the outcome it is designed to measure, such as survival or symptom reduction. A trial is only as good as the endpoint it chooses.',
      sections: [
        {
          heading: 'What is a clinical trial?',
          body:
            'A clinical trial is a research study that tests whether a medical, surgical, or behavioral intervention works in people. These studies are the primary way that researchers find out if a new treatment, like a new drug or diet or medical device, is safe and effective. People volunteer to take part in clinical trials, and the researchers follow a carefully designed plan, or protocol, to determine whether the intervention being tested is safe and whether it works. The protocol specifies who may enroll, what treatment is given, how outcomes are measured, and how long the study lasts. A trial is only as good as the endpoint it chooses, and choosing the right endpoint is often the hardest part of designing the study. Trials are expensive and slow, but they remain the only way to know whether an intervention truly helps patients.',
        },
        {
          heading: 'The randomised controlled trial',
          body:
            'The gold standard of clinical research is the randomised controlled trial (RCT). In an RCT, participants are assigned by chance to either the treatment group or the control group. This random allocation matters because it spreads the hidden differences, such as age and severity, across the groups so that the treatment effect can be measured without [[bias]]. Patients were assigned by a random process to streptomycin plus bed rest or bed rest alone, and the outcomes were assessed by people who did not know which group a patient was in. Blinding prevents expectation bias from both sides. Randomisation does not guarantee that the groups are identical, but it makes any differences due to chance rather than selection, and chance differences can be measured with statistics. The [[control group]] captures what would happen without the intervention, which is essential because many conditions improve on their own.',
        },
        {
          heading: 'Phases of clinical trials',
          body:
            'Clinical trials are conducted in phases, each with a different purpose. [[phase]] I trials test a new drug or device in a small group of people for the first time to evaluate its safety and dosage range. Phase II trials expand to a larger group to assess [[efficacy]] and side effects. Phase III trials enroll even larger groups to confirm effectiveness, monitor side effects, and compare the new treatment to existing standard treatments. Phase IV trials, also known as post-marketing surveillance, occur after a treatment has been approved and are designed to gather information about effectiveness in various populations and any long-term side effects. Each phase builds on the last, and a drug that fails at any phase may never reach patients. The progression from small safety studies to large confirmatory trials is what makes the system both slow and trustworthy.',
        },
        {
          heading: 'Placebo and blinding',
          body:
            'A [[placebo]] is a treatment with no active ingredient, given so that its effect can be compared with a real one. People often improve on a placebo, which is why a drug trial needs a comparison group. Blinding means that participants, and sometimes the researchers, do not know who received the active treatment and who received the placebo. This prevents expectations from influencing the results. In a [[double-blind]] study, neither the participants nor the researchers know the group assignment, which further reduces bias. The [[control group]] captures what would happen without the intervention. The double-blind design is the strongest form of blinding because it removes the placebo effect from both the patient and the doctor, and it is the design most trials aim for when it is ethical and practical to use a placebo.',
        },
        {
          heading: 'Interpretation and ethics',
          body:
            'The results of a clinical trial are evaluated statistically to determine whether the observed effect is unlikely to have occurred by chance. An effect that would happen less than 5 percent of the time under the null hypothesis is typically considered statistically significant (p < 0.05). Informed consent ensures that participants understand the risks and benefits before enrolling. Ethical review boards oversee the trial to protect participant welfare. A [[cohort]] is a group of people followed over time in a study. A birth cohort is everyone born in a given period. The [[endpoint]] chosen for a trial is the outcome it is designed to measure, such as survival or symptom reduction. A trial is only as good as the endpoint it chooses. Trials also raise ethical questions about when to stop early, how to share results, and how to protect vulnerable participants. A trial that answers its question clearly should stop, even if the answer is not the one the sponsors hoped for. A trial that is stopped too early, on the other hand, may leave the true effect uncertain. Balancing these two risks is one of the hardest judgments in research ethics, and it is why independent data monitoring committees exist. Stopping early can save lives when the result is clear, but it can also produce unreliable estimates. Sharing results quickly matters because a trial that is never published cannot inform care. Protecting vulnerable participants means ensuring that the burden of research is not carried by those who benefit least from its results.',
        },
        {
          heading: 'Common mistakes and limitations',
          body:
            'One common mistake is to confuse statistical significance with clinical importance. A drug can produce a statistically significant but tiny effect that does not matter to patients. Another mistake is to trust subgroup analyses that were not planned in advance, because searching many subgroups will always find something by chance. Trials also have limitations: they are often too short to detect rare side effects, they may exclude elderly or pregnant participants, and they are frequently funded by the company that makes the drug. These limitations do not make trials useless, but they mean that a single trial is rarely the last word. Replication and long-term follow-up are what turn a promising result into trusted knowledge.',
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
};