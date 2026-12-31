export const CLINICAL_TRIALS_REWRITE = {
  id: "clinical-trials",
  title: "Clinical Trials",
  kicker: "How a treatment is tested so that hope does not do the counting",
  minutes: 15,
  reviewed: true,
  story: "The first [[randomised trial]] that is widely cited as a model was run in 1948 by the British Medical Research Council. It tested streptomycin against tuberculosis, then a leading cause of death, and it compared the drug with bed rest alone. Patients were allocated to the two groups using sealed envelopes opened in sequence, and the assessment of X-rays was done without the assessor knowing which group the patient was in. The results showed a clear benefit for streptomycin, and the design became a template. The point was not merely to give the drug to some patients and not others. Doctors already did that when they had to. The point was to remove the doctor's judgement, the patient's hope and the researcher's enthusiasm from the comparison. A clinical trial is a carefully built answer to a simple question: how do you find out whether a treatment works, rather than whether it seems to work?",
  sections: [
    {
      heading: "The problem with before and after",
      body: "The simplest way to test a treatment is to give it to patients and see whether they improve. This tells you almost nothing, because many conditions improve on their own. Back pain, colds, many rashes and episodes of depression often improve regardless of what is done. Patients who seek a new treatment may also be more motivated or have a different severity of illness from those who do not. A doctor who believes in a treatment may notice improvements and overlook failures, a tendency called observer [[bias]]. And patients who expect to get better may genuinely feel better, which is the [[placebo effect]]. The controlled trial addresses all of these by comparing the new treatment with something else, at the same time, in similar people. The comparison group is the [[control group]]. It might receive the standard treatment, if one exists, or a [[placebo]], or no intervention, depending on what is ethical. Without a control group a trial cannot separate the effect of the treatment from the effect of time, attention and expectation.",
      heading2: null
    },
    {
      heading: "Why randomisation matters",
      body: "Choosing who gets which treatment by chance is the feature that makes a [[randomised trial]] trustworthy. In a fair randomisation each participant has a known chance of being assigned to either group, decided after they have joined and before anyone knows their future outcomes. This matters because even careful matching cannot balance all the hidden differences between people: genes, habits, severity of disease, other conditions, what they eat, where they live. Randomisation spreads those differences evenly between groups in expectation. A common mistake is to allocate by alternate patients or by day of the week. Such schemes can be predicted by the person enrolling patients, who may then steer sicker or healthier patients into one group. Modern trials use computer-generated sequences, often stratified by important factors such as age or site, and conceal the allocation until the moment of entry. A trial that is labelled randomized but does not conceal the sequence can still be badly biased. The 1948 streptomycin trial used sealed envelopes and an independent assessor, and both features matter as much as the word randomized.",
      heading2: null
    },
    {
      heading: "Blinding: keeping expectations out",
      body: "[[Blinding]] means hiding from one or more people which treatment a participant received. In an open trial everyone knows, which is reasonable for surgery or exercise programmes where hiding is impossible, but it leaves room for expectations to shape how outcomes are judged. Single blinding usually means the participant does not know; this reduces reporting bias for symptoms such as pain or nausea. [[Double-blind]] usually means neither participant nor outcome assessor knows; this protects the assessment of outcomes such as X-ray readings or symptom scores. The [[placebo]] control is designed to match the real treatment in appearance, taste and timing, so that the two groups differ only in the active ingredient. It is a mistake to think placebos are only about being polite to patients. A placebo response is a real change in symptoms produced by expectation, conditioning and the ritual of care, and it varies between conditions. For some outcomes, particularly subjective ones, the placebo effect is large enough that an unblinded trial will exaggerate the benefit of a new drug.",
      heading2: null
    },
    {
      heading: "Worked example: reading a trial result",
      body: "Suppose a trial of 400 people with a condition finds that 60 of 200 in the new drug group and 80 of 200 in the control group reach the primary [[endpoint]] within six months. The event rate fell from 40 percent to 30 percent. The absolute risk reduction is 10 percentage points, which means one fewer event for every ten people treated if the estimate is exact. The relative risk reduction is 25 percent, which sounds larger, and both numbers are honest as long as the absolute one is reported too. A confidence interval around the difference tells you how much chance could have moved the result: if it runs from 1 percent to 19 percent, the trial is compatible with a small benefit and a large one. [[Statistics]] can never prove a hypothesis; it tells you which findings are unlikely to be explained by chance alone. A [[hypothesis]] stated in advance, called the primary endpoint, guards against finding patterns in the data after the trial ends. When a trial reports many outcomes and highlights the most striking one, the apparent significance can be an accident of multiple testing. Readers should look for a registered protocol, a clearly stated primary endpoint, the pre-specified analysis and the full results.",
      heading2: null
    },
    {
      heading: "Phases and how treatments reach patients",
      body: "A new medicine is typically tested in a sequence called [[phase]] I to IV. Phase I asks whether a drug is safe in a small number of healthy volunteers or patients, and studies how it is absorbed and cleared. Phase II looks for signs of [[efficacy]] and further safety in a larger group, often with a control group. Phase III is the large randomised comparison that usually forms the basis of approval, and it may involve thousands of participants across many hospitals. Phase IV continues after approval, looking for rarer side effects and effects in groups that were not well represented earlier. Other trials test surgery, devices, psychological therapies, screening programmes and ways of organising care. A [[cohort]] study follows groups without assigning a treatment and is useful for questions where randomisation is unethical or impossible, such as the health effects of long-term smoking, but it cannot establish causation as strongly as a randomised trial. All research on people requires [[informed consent]] and independent ethical review. [[Ethics]] committees check that potential harms are minimised and that participants understand what they are agreeing to, including their right to withdraw.",
      heading2: null
    },
    {
      heading: "Where trials go wrong",
      body: "Even well-designed trials can mislead. Publication bias means positive studies are more likely to be published than negative ones, which distorts what clinicians see. Outcome switching means changing the main outcome after seeing the data, a practice that can turn an unsuccessful trial into a success. Poor generalisability is common: participants are often younger, healthier and more likely to be white than the people who will receive the treatment. Funders and investigators may have conflicts of interest. Independent replication is slower than the public expects, and some influential findings have failed to hold up. The response has been practical: trial registration before enrolment begins, reporting standards such as CONSORT, open access to protocols and data, and requirements to report all outcomes. [[Bias]] is not a moral failing unique to bad scientists. It is a normal feature of human judgement that a trial design must block. When you read that a treatment works, ask the basic questions: compared with what, in whom, how many people, for how long, and were the people measuring the outcome kept in the dark?",
      heading2: null
    },
    {
      heading: "Misunderstandings",
      body: "The first misunderstanding is that a placebo group gets no care. In a serious illness the control group usually receives the best available treatment, and a placebo is used only when withholding existing treatment is ethical. The second is that a statistically significant result must matter to patients. A tiny improvement can reach statistical significance in a very large trial while being too small to notice. The third is that randomisation makes groups identical in every way. It makes them comparable on average over repeated randomisations, not identical. The fourth is that a trial proves a cause. It provides strong evidence of a causal effect under specified conditions, and its strength depends on design, size, outcome and consistency, not on the label alone. The fifth is that tens of thousands of people are always enough. Precision comes from the number of relevant events, not only the number of participants, which is why trials in rare diseases need different designs and careful interpretation.",
      heading2: null
    },
    {
      heading: "Check yourself",
      body: "Three checks. One: why is randomisation necessary? Because it distributes unknown differences between the groups fairly, and concealment prevents the person enrolling from steering patients into a chosen group. Two: what does double-blind mean? Neither the participants nor the people assessing outcomes know who received which treatment. Three: in the worked example, what is the absolute risk reduction? Moving from 40 percent to 30 percent is a 10 percentage point reduction, while the relative reduction is 25 percent. If one of these answers is uncertain, go back to the relevant section and write the definition in your own words. Then take a news report of a drug trial and look for the control group, the number of people, the main outcome and whether the report gives absolute risk. That exercise teaches more than memorising the vocabulary of study design.",
      heading2: null
    },
    {
      heading: "Where to go next",
      body: "Move from this lesson to [[placebo effect]] and [[double-blind]] for the logic of comparison, then read [[statistics]] to understand confidence intervals and the difference between significant and important. The [[bias]] lesson explains common distortions in research, and [[hypothesis]] covers how scientific claims are formulated and revised. If your interest is public health, read about screening and about how evidence changes clinical guidelines. The sources below give the historical case and the ethical standard for research on human beings, and the CONSORT guidance is the practical checklist that modern trial reports are expected to follow. Whenever you meet a claim about a treatment, ask what trial stands behind it, what the control group received and what the absolute benefit was. That habit is the main protection a reader has."
    }
  ],
  connections: [
    "Randomisation and blinding reduce bias in tests of a treatment.",
    "A trial compares an effect against a control, and the primary endpoint must be stated in advance.",
    "Statistical significance and clinical importance are different claims."
  ],
  uncertainty: "Publication bias and outcome switching remain problems in the published literature. How well trial results generalise to under-represented groups is often unclear.",
  career: "Clinicians, epidemiologists, statisticians, pharmacists, nurses, auditors and medical writers all work with clinical trials.",
  sources: [
    { label: "Wikipedia, Randomized controlled trial (design and history)", url: "https://en.wikipedia.org/wiki/Randomized_controlled_trial" },
    { label: "Wikipedia, Streptomycin (the 1948 Medical Research Council trial)", url: "https://en.wikipedia.org/wiki/Streptomycin" },
    { label: "Wikipedia, Antimicrobial resistance (mechanisms and the O'Neill estimate)", url: "https://en.wikipedia.org/wiki/Antimicrobial_resistance" },
    { label: "Wikipedia, Alexander Fleming (the 1928 observation and the 1945 warning)", url: "https://en.wikipedia.org/wiki/Alexander_Fleming" }
  ]
};
