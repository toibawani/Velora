export const DEEP_COGNITIVE_P = {
  id: 'extra-cognitive-science-p',
  title: 'Cognitive Science: State-Dependent Memory',
  intro:
    'Information learned in one state can be easier to recall in the same state. The body, the mood and the setting all act as cues for memory.',
  topics: [
    {
      id: 'state-dependent-memory',
      title: 'State-Dependent Memory',
      kicker: 'Cognitive Science',
      minutes: 20,
      reviewed: false,
      story:
        'A person hides a key while calm and later cannot find it while stressed. Another learns a list after a coffee and does better on the test after another coffee. These are examples of [[state-dependent memory]], the finding that recall is better when the state at test matches the state at learning. The state can be a mood, a drug effect, a level of arousal or a physical setting. The idea is old, but it was sharpened by the principle of [[encoding specificity]]: a memory is tied to the cues present when it was formed. Matching those cues at [[retrieval]] gives the memory a better chance to return.',
      sections: [
        {
          heading: 'The basic finding',
          body:
            'In a typical study, participants learn a list of words in one state and are tested in another. The states might be calm and stressed, or a drug and a placebo. Recall is often better when the learning and test states match. The effect is not always large, and it depends on the material and the task. Free recall, where the person must produce items without cues, tends to show the effect more clearly than [[recognition]], where the items are shown and the person says yes or no. The reason is that recognition provides its own cues, so the match between states matters less. The effect is strongest when the cues at test are weak.',
        },
        {
          heading: 'Encoding specificity',
          body:
            'The principle of [[encoding specificity]] was set out by Endel Tulving and Donald Thomson in 1973. It says that what is stored is not just the item but the item together with the context in which it was learned. A cue helps recall when it matches that stored context. In one classic demonstration, people learned words in pairs, such as a target word paired with a weak cue. Later they were given either the same cue or a stronger cue. The same cue often worked better, even when the stronger cue seemed more obvious. The result shows that memory is cue-dependent. The cue that was present at [[encoding]] has a special link to the memory.',
        },
        {
          heading: 'Context and mood',
          body:
            'Two related effects are often grouped with state dependence. [[Context-dependent memory]] is the finding that recall is better in the same physical place. In a well-known study by Godden and Baddeley in 1975, divers learned a list on land or underwater and were tested on land or underwater. Recall was best when the learning and test places matched. [[Mood-congruent memory]] is the tendency to recall information that matches the current mood. A person in a low mood tends to recall more negative events. The three effects share a logic: the state at test acts as a cue, and a match gives the memory an advantage. The size of each effect varies with the task.',
        },
        {
          heading: 'Worked example: matching cues',
          body:
            'Suppose a student learns 40 words in a quiet room and is tested in a noisy hall. If the quiet room gives a context match worth 10 extra words, the student might recall 25 words in the quiet room and 15 in the hall. If the student instead studies in the hall, the match is restored and recall might rise to 24. The numbers are illustrative, but the logic is the one used in studies: compare same-context and different-context conditions. A second example uses mood. If a person learns 30 positive and 30 negative words while sad, they may later recall more negative words while sad. The mood at test acts as a filter, and the filter is strongest when the mood matches the learning state.',
        },
        {
          heading: 'What is happening in the brain',
          body:
            'The [[hippocampus]] is central to [[episodic memory]], and it is sensitive to context. Cells in the hippocampus respond to places and to the situation in which an event occurs. These context signals can be stored with the event and used later as cues. The brain also links memory to internal states through the amygdala and other systems that respond to emotion and arousal. The picture is not a simple switch. Many cues compete, and the brain weighs them. A change in setting may matter more for some memories than for others. The effect is best understood as a shift in the balance of cues, not as a separate memory store for each state.',
        },
        {
          heading: 'Practical uses and limits',
          body:
            'The findings have practical advice for study and for therapy. Varying the study setting can make recall more flexible, while matching the test setting can help in the short term. For people with memory problems, a familiar room and a routine can act as helpful cues. In therapy, a memory formed in a strong emotional state may be easier to reach when the person is calm and has safe cues. The effect also has limits. State matching does not create memory, and it cannot make up for poor encoding. It is one factor among many, alongside [[interference]], attention and sleep. The effect is real, but it is modest, and it is easy to overstate.',
        },
        {
          heading: 'Why it matters',
          body:
            'State-dependent memory shows that remembering is not a simple playback. It is a reconstruction guided by cues. The same information can be easy or hard to reach depending on the match between the present and the past. This helps explain why a song can bring back a place, and why a change of room can make a thought vanish. It also warns against overconfidence in a single test. A person who fails to recall something in one setting may recall it in another. The next time a memory returns when you sit in the same chair or hear the same sound, you are seeing the cue do its work.',
        },
        {
          heading: 'Worked example: the coffee study',
          body:
            'Suppose 40 participants learn a list of words after drinking coffee, and 40 learn the same list without coffee. Half of each group is tested after coffee and half without. The design has four cells, each with 20 people. If the matching cells recall 18 words on average and the mismatching cells recall 14, the match is worth 4 words. The result would support [[state-dependent memory]]. The design also shows why the effect can be missed. If the study only compared coffee and no coffee at test, the two groups would be mixed and the difference could cancel out. The match matters, not the state itself. This is the same logic used in [[context-dependent memory]] studies, where the setting is switched between learning and test.',
        },
        {
          heading: 'Cues in the clinic and the classroom',
          body:
            'The findings have careful uses. A student can vary the place of study so that recall does not depend on one room. A person with memory difficulties can keep a routine and a familiar setting to support [[retrieval]]. A therapist can use a calm and safe setting to help a person reach a difficult memory. The key is to use cues on purpose rather than to rely on a single state. The effect also warns against drawing strong conclusions from one test. A person who cannot recall a fact in a clinic may recall it at home. The [[encoding specificity]] principle says the cue must fit the memory. Good questions and familiar cues are often more useful than a change of mood.',
        },
      ],
      connections: [
        'Encoding specificity: a memory is tied to the cues present when it was formed.',
        'Context-dependent memory: the physical setting acts as a cue for recall.',
        'Mood-congruent memory: the current mood biases which memories come to mind.',
      ],
      uncertainty:
        'Effect sizes vary with task and material, and the boundary between state, context and mood effects is not always clear.',
      career:
        'Memory researchers, clinical psychologists, educators and forensic interviewers.',
      sources: [
        { label: 'Tulving and Thomson, Encoding specificity and retrieval processes in episodic memory (1973)', url: 'https://doi.org/10.1037/h0020071' },
        { label: 'Godden and Baddeley, Context-dependent memory in two natural environments (1975)', url: 'https://doi.org/10.1111/j.2044-8295.1975.tb01468.x' },
        { label: 'Wikipedia, "State-dependent memory"', url: 'https://en.wikipedia.org/wiki/State-dependent_memory' },
      ],
    },
  ],
};
