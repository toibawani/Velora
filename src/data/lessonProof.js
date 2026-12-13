export const LAW_PROOF = {
  id: 'proof-and-evidence',
  title: 'Proof & Evidence',
  intro: 'How a court decides what happened, and why it sometimes decides wrongly.',
  topics: [
    {
      id: 'proof-and-evidence',
      title: 'Proof and evidence',
      kicker: 'Confessions, lineups, hair analysis and the arithmetic of a wrong conviction',
      minutes: 26,
      reviewed: false,
      story:
        'On the night of 19 April 1989 a woman was beaten and raped in Central Park, New York. Five teenagers were arrested. Four of them confessed on tape, and all five were convicted. There was no biological evidence that tied any of them to the scene. Thirteen years later, a man already serving a sentence for murder, Matias Reyes, admitted the attack, and his DNA matched samples from the victim. The convictions were vacated in 2002. The men had spent between six and thirteen years in prison for a crime they had not committed. The usual lesson drawn from the case is that the police were corrupt. That is too easy and it misses the interesting part. Each step that produced the wrong verdict was, in isolation, a normal step in a normal legal system: an interrogation that lasted many hours, a lineup where the witness was not told that the real attacker might not be present, a jury that trusted a confession and distrusted a defendant, and a court that had no rule to weigh the two against each other. Proof in law is not a search for certainty. It is a decision rule that has to produce an answer even when the evidence is thin, and every decision rule has a failure rate. Understanding the failure rate, and where it comes from, is the whole subject.',
      sections: [
        {
          heading: 'A court does not ask what happened',
          body:
            'A trial is not an inquiry into the past. It is a procedure for deciding whether a claim has been proved to a required standard, using evidence that the rules allow. Two things are fixed before any witness speaks. The first is the [[burden of proof]]: which side must persuade the court. In a criminal trial the prosecution carries it, which is the practical content of the [[presumption of innocence]]. The second is the standard: how persuaded the court must be. In criminal cases the standard is [[beyond reasonable doubt]]. In civil cases it is the balance of probabilities, meaning more likely than not. The gap between those two standards is enormous, and it is not a technicality. The same set of facts can produce a criminal acquittal and a civil judgment against the same person, because a claim that fails at 90 percent confidence can succeed at 51 percent. The state takes liberty, so it must clear a higher bar than a private party taking money. The design choice is deliberate, and it has a cost that is usually left out of the description: a very high standard does not eliminate error, it redistributes it. Raise the bar and you free more guilty people. Lower it and you convict more innocent ones. There is no setting at which both numbers are zero, and the argument about where to set it is a moral argument, not a statistical one.',
        },
        {
          heading: 'Admissibility is a gate, not a truth test',
          body:
            'Not all true things are allowed into a courtroom. Judges apply rules of [[admissible evidence]], and those rules throw out material for reasons that have nothing to do with whether it is true. [[Hearsay]], an out of court statement offered to prove its content, is the classic example. It is excluded because the person who said it cannot be cross examined, and cross examination is the only reliable test the system has for a story told by a stranger. The exclusionary rule goes further. Evidence found in an illegal search may be kept out even when it proves guilt, on the theory that police will not break the rules if breaking them destroys the case. The rules exist because a trial is not trying to maximise the amount of information it receives. It is trying to maximise the quality of the information, and information from a witness nobody can question, or from a search nobody authorised, is treated as low quality regardless of whether it happens to be accurate. This is the deepest difference between legal proof and scientific proof. Science wants every data point that can be trusted. Law wants every data point that can be tested in public, by the other side, under oath, and it will discard a true fact that fails that test.',
        },
        {
          heading: 'The eyewitness, who is usually honest and often wrong',
          body:
            'The single most persuasive item of evidence in a courtroom is a witness who points at the defendant and says that is the person. It is also one of the least reliable. Studies of [[DNA exonerations|exoneration]] in the United States find that mistaken identification by an eyewitness contributed to roughly two thirds of the wrongful convictions later overturned, which makes it the leading factor, ahead of false confessions and faulty forensic work. The reason is not dishonesty. It is that [[eyewitness misidentification]] comes from a memory that has been asked to do something memory was never built to do. A witness sees a face for a few seconds under stress, encodes the gist rather than the detail, and then is asked weeks later to pick that face out of a set. The [[cross-race effect]] makes this worse: people are measurably better at recognising faces of their own racial group, and the effect is strongest for people with little contact with other groups. Stress narrows attention to a weapon or a threat, a phenomenon called weapon focus, and the face becomes a blur next to a knife. None of this is a moral failing of the witness. It is how attention and memory work, and a legal system that treats a confident identification as near proof is betting against a well documented regularity.',
        },
        {
          heading: 'The lineup, and what changed',
          body:
            'The good news is that identification procedures can be redesigned, and the redesigns work. The old method showed six people at once, sometimes with the suspect standing out because the fillers looked nothing like him, and the officer running the lineup often knew who the suspect was. A witness who is unsure will still tend to pick someone from a simultaneous array, because the format implies that the culprit is present. The 1999 guide from the US National Institute of Justice recommended two changes. The first is sequential presentation, one person at a time, so that the witness compares each face with memory rather than with the other faces in the room. The second is the double blind procedure, in which the officer running the lineup does not know who the suspect is, so no accidental hint can pass. Field studies in several American cities found that these changes reduced mistaken identifications without reducing correct ones. The lesson generalises: a procedure can be biased by its design, and a procedural fix can be as powerful as a new piece of science. This is a rare case in criminal justice where a cheap administrative change produced a measurable improvement, and it came from psychology, not law.',
        },
        {
          heading: 'Memory is rebuilt each time it is used',
          body:
            'The reason a lineup is so consequential is that a witness who picks the wrong person does not simply leave with a wrong answer. The act of choosing changes the memory. Elizabeth Loftus showed in the 1970s that the wording of a question alters what a witness later reports: ask how fast the cars were going when they smashed into each other and people estimate a higher speed, and later say they saw broken glass that was never there. This is the [[misinformation effect]]. Later work showed that a confident witness can be produced from an unconfident one by a single confirming comment from an investigator. The practical consequence is that every contact between the police and the witness is part of the evidence, and the record of that contact matters as much as the witness report. It is why good practice now requires that an identification be recorded, that the witness give a confidence statement at the moment of the choice, and that nobody confirm the answer afterwards. The legal system had to learn to treat memory as a trace that can be overwritten, rather than as a recording that can be replayed.',
        },
        {
          heading: 'Why an innocent person confesses',
          body:
            'If eyewitness error is the leading cause of wrongful conviction, the most puzzling is the [[false confession]]. In roughly a quarter of DNA exoneration cases, the defendant had confessed. Some confess to end a long interrogation, believing that the truth will come out later and that a confession will let them go home. Some come to believe, after hours of accusation and the offer of a way out, that they may have done it and cannot remember. Some are simply vulnerable: juveniles, people with intellectual disabilities, people withdrawing from drugs. The interrogation method used across much of the United States was built for a world where confessions were assumed to be true. The Reid technique, developed in the middle of the twentieth century, trains investigators to confront, to refuse denials, to present a choice between two bad outcomes, and to suggest that a confession will lead to leniency. It is effective at producing statements. It was never validated for the question that matters, which is whether the statements are accurate. Recording interrogations in full, and teaching investigators to ask open questions and to test the suspect account against facts only the culprit would know, are the reforms that follow. Those reforms are cheap and they are resisted, which tells you that the resistance is about something other than cost.',
        },
        {
          heading: 'Forensic science on trial',
          body:
            'Television made forensic evidence look like a camera pointed at the past. The reality is uneven, and the unevenness runs along a specific line. Nuclear DNA analysis, done properly, has an error rate low enough to be stated, and it can link a sample to a person with a number. Many other techniques, including microscopic hair comparison, bite mark analysis and comparative bullet lead analysis, were admitted for decades without anyone measuring how often they get the answer right. In 2009 the US National Research Council published a report that said, in careful language, that apart from nuclear DNA there was no forensic method with a demonstrated ability to consistently and accurately connect evidence to a specific individual. In 2015 an investigation of FBI hair comparison testimony found that examiners had overstated the meaning of their matches in 257 of 268 cases reviewed, a rate above 95 percent, and that 32 defendants in those cases had received a death sentence. The [[forensic science]] failure is not only a failure of scientists. It is a failure of courts, which for a century admitted testimony about unique matching without asking the one question a court is supposed to ask: how often is this wrong?',
        },
        {
          heading: 'Worked example: a DNA match and a trawl',
          body:
            'Suppose a crime scene yields DNA, and the sample is compared with a suspect identified by other means. The random match probability is one in a million, meaning that a randomly chosen unrelated person would match by chance once in a million times. Before the test, the police think there is a one in ten thousand chance that this particular suspect is the source, based on a partial description. In odds form the prior is 1 to 9,999. The likelihood ratio of the evidence is the chance of a match if the suspect is the source, close to 1, divided by the chance of a match if he is not, one in a million. So the ratio is a million. Multiply: the posterior odds become about 100 to 1, and the probability that he is the source rises from 0.01 percent to about 99 percent. That is a strong case, and the arithmetic is exactly what the court should hear. Now change one fact. Suppose instead the police search a database of one million profiles and get one hit, with no prior suspicion attached to anyone. The same match probability now tells a different story, because with a million comparisons you expect about one false match by chance alone. The single hit is close to meaningless without corroboration. The same number, in the same case, has two different meanings depending on how the suspect was found, and the [[base rate fallacy]] is the name for the error of ignoring that difference.',
        },
        {
          heading: 'The distribution of error',
          body:
            'Every trial is a test with two possible mistakes. A [[type i error]] convicts an innocent person. A type ii error frees a guilty one. The standard of proof is a dial that trades one for the other, and the criminal standard is set far towards avoiding the first. Blackstone put the ratio at ten to one in the eighteenth century, and the number has been repeated ever since without much evidence that it is the right one. Two things complicate the trade. The first is that the errors are not symmetric in cost: a wrongful conviction destroys a life and leaves the real offender free, which is a second harm. The second is that the dial only works if the evidence is informative. If a court admits testimony with a 50 percent error rate and treats it as near proof, the standard of proof becomes decorative. The assumption that a high bar protects the innocent depends on the quality of what passes through the gate, and the gate is guarded by judges applying rules about relevance and reliability, not by scientists applying rules about measurement.',
        },
        {
          heading: 'The jury, and the instruction nobody understands',
          body:
            'Most common law systems hand the final decision to a group of ordinary people who are told to apply the law and to agree. Research on jury comprehension is uncomfortable. Jurors often misstate the standard of proof when asked to explain it, and directions on points of law are frequently misunderstood in ways that the judges who write them do not anticipate. Deliberation helps with some tasks and hurts with others: groups are better at remembering evidence and worse at resisting a confident early majority. The hung jury, which produces no verdict at all, is the system admitting that the vote failed, and in some jurisdictions it is retired in a retrial, which means the defendant pays for the failure twice. None of this argues for replacing juries with experts. It argues that a decision procedure is a piece of engineering, and that it should be tested like one. Almost nothing in the ordinary conduct of a trial has been tested that way. The rules of evidence grew out of centuries of argument by lawyers about fairness, not out of measurement of accuracy, and the two methods of design do not always agree.',
        },
        {
          heading: 'Insight: proof is a threshold, not a truth',
          body:
            'The insight that reorganises the subject is this. A verdict is not a claim that something happened. It is a claim that the evidence passed a threshold that the community agreed on in advance. Once you see that, several puzzles dissolve. Why can two trials reach opposite results on the same facts? Because the standards differ. Why is a confession that is later shown to be false still admissible? Because the rules govern how evidence was obtained, not whether it is true. Why does an exoneration not automatically punish the people who got it wrong? Because the system never promised accuracy, only procedure. The uncomfortable part is that procedure is all we have. There is no independent access to the past, and the only instruments are witnesses with rewritable memories, experts with unmeasured error rates, and judges with rules built for a different century. The honest description of a trial is a machine for producing defensible decisions under uncertainty, and the honest question about any such machine is its failure rate. Very few legal systems measure theirs.',
        },
        {
          heading: 'The mistake: a confident witness is a reliable one',
          body:
            'The most damaging misconception in the courtroom is that confidence tracks accuracy. It does not, or at least not well enough to carry the weight it carries. A witness who is certain after a suggestive procedure can be less accurate than a hesitant one who was never prompted. Jurors cannot see the difference, because both look the same in the box. A second misconception is that science in a courtroom is science. An expert witness is paid by one side, chosen by one side, and asked questions written by one side, and the adversarial structure is designed to produce two confident contrary opinions rather than one careful estimate. A third is that a high standard of proof makes wrongful convictions rare. It makes them rarer than they would otherwise be. Studies that estimate the rate in the United States put it at somewhere between one and five percent of convictions, which on the scale of a large prison population is tens of thousands of people. That is not a scandal of bad actors. It is the observable failure rate of a machine nobody has calibrated.',
        },
        {
          heading: 'What is still argued',
          body:
            'The open question is not whether the system makes mistakes. It is what to do about a rate that nobody measures. Should courts be required to state the error rate of every technique they admit, which would put a number on the record and force laboratories to generate it? Should identification evidence require corroboration, as some jurisdictions now do? Should juries be told about the research on cross-race identification, or would that invite jurors to discount honest witnesses on the basis of race? And underneath all of it sits the question that the Central Park case raises and cannot answer: when a wrongful conviction is discovered, what does the state owe the person who lost thirteen years, and does that debt include an inquiry into how the mistake was made, or only a payment? Every jurisdiction answers differently. New York paid a settlement. Some states have conviction review units that look for patterns. Most do neither. The argument is unsettled because it is really an argument about what a trial is for, and that question has never had one answer.',
        },
      ],
      connections: [
        'Due process is the procedure that this lesson measures; the rules of evidence are its content.',
        'The presumption of innocence sets the burden, and the standard of proof sets the height.',
        'Punishment begins where proof ends: the sentence depends on a verdict that may be wrong.',
        'Psychology supplies the findings on memory and interrogation that law has been slow to absorb.',
      ],
      uncertainty:
        'The rate of wrongful conviction is estimated, not measured, because no jurisdiction audits verdicts. How much error a society should tolerate, and who should pay for it, are open.',
      career:
        'Criminal defence, prosecution, forensic science, judicial administration, innocence work and evidence law all rest on this material.',
      sources: [
        {
          label: 'Innocence Project, Eyewitness Misidentification',
          url: 'https://innocenceproject.org/eyewitness-misidentification/',
        },
        {
          label: 'National Research Council, Strengthening Forensic Science in the United States (2009)',
          url: 'https://nap.nationalacademies.org/catalog/12589/strengthening-forensic-science-in-the-united-states-a-path-forward',
        },
        {
          label: 'Wikipedia, Central Park jogger case',
          url: 'https://en.wikipedia.org/wiki/Central_Park_jogger_case',
        },
        {
          label: 'Wikipedia, False confession',
          url: 'https://en.wikipedia.org/wiki/False_confession',
        },
        {
          label: 'National Institute of Justice, Eyewitness Evidence: A Guide for Law Enforcement',
          url: 'https://www.ojp.gov/pdffiles1/nij/178240.pdf',
        },
      ],
    },
  ],
};
