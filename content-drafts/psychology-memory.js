export const REPLACES = 'psychology/memory';

export const GLOSSARY = [
  {
    term: 'memory',
    definition:
      'The set of processes used to encode, store and retrieve information over time.',
  },
  {
    term: 'encoding',
    definition:
      'The process of taking information from the environment and putting it into the memory system.',
  },
  {
    term: 'storage',
    definition:
      'The creation and keeping of a record of information in memory.',
  },
  {
    term: 'retrieval',
    definition:
      'The act of getting information out of memory storage and back into conscious awareness.',
  },
  {
    term: 'sensory memory',
    definition:
      'Very brief storage of sights, sounds, tastes and other sensory events, lasting up to a couple of seconds.',
  },
  {
    term: 'short-term memory',
    definition:
      'A temporary storage system that holds information for about 15 to 30 seconds unless it is rehearsed or moved into long-term memory.',
  },
  {
    term: 'working memory',
    definition:
      'The system that holds information while attention is focused on it and manipulates that information for a short time.',
  },
  {
    term: 'long-term memory',
    definition:
      'The relatively continuous store of information that can last for days, years or a lifetime.',
  },
  {
    term: 'explicit memory',
    definition:
      'Memories that a person can consciously recall and put into words, such as facts and personal events.',
  },
  {
    term: 'implicit memory',
    definition:
      'Memories that affect behaviour without conscious recall, such as skills, priming and conditioned emotional responses.',
  },
  {
    term: 'episodic memory',
    definition:
      'Memory for personally experienced events, including what happened, where and when.',
  },
  {
    term: 'semantic memory',
    definition:
      'Memory for facts, words, concepts and language-based knowledge.',
  },
  {
    term: 'procedural memory',
    definition:
      'Memory for how to do things, such as riding a bicycle or tying a shoe.',
  },
  {
    term: 'consolidation',
    definition:
      'The process by which a newly formed memory becomes stable over time, first at synapses and then over weeks or longer.',
  },
  {
    term: 'blocking',
    definition:
      'A retrieval failure in which stored information cannot be reached for the moment, as in the tip-of-the-tongue feeling.',
  },
  {
    term: 'misinformation effect',
    definition:
      'The way information encountered after an event can change a person’s memory of that event.',
  },
  {
    term: 'proactive interference',
    definition:
      'When old information makes it harder to learn or recall new information.',
  },
  {
    term: 'retroactive interference',
    definition:
      'When newly learned information makes it harder to recall older information.',
  },
  {
    term: 'amnesia',
    definition:
      'Loss of long-term memory caused by disease, physical trauma or psychological trauma.',
  },
];

const lesson = {
  id: 'memory',
  title: 'Memory',
  kicker: 'A recording that is rebuilt every time you play it',
  minutes: 20,
  replaces: 'psychology/memory',
  story:
    'You have seen a United States penny thousands of times. Close your eyes and try to picture exactly which way the profile faces, where the date sits and what the words along the edge say. Most people cannot do it. When psychologists Raymond Nickerson and Marilyn Adams asked Americans to choose the correct drawing of a penny in 1979, most could not identify the correct one. The failure is not a sign that memory is broken. It is a sign of how memory works. Most of us never encoded those details, because the only thing we needed was enough information to tell a penny from other coins. Memory is not a video camera storing everything. It is a set of active processes that select, encode, store and reconstruct information. Those processes are impressive in daily life and surprisingly easy to bend.',
  sections: [
    {
      heading: 'Three jobs: encode, store, retrieve',
      body:
        'Psychologists describe [[memory]] as the processes used to [[encode|encoding]], store and [[retrieve|retrieval]] information over different periods of time. Encoding is the input: the brain labels and organises sensory information, often linking new information to what is already known. [[Storage]] is the keeping of that record. Retrieval is getting it back into awareness when needed.\n\nThe Atkinson-Shiffrin model, proposed in 1968, describes three stages: [[sensory memory]], [[short-term memory]] and [[long-term memory]]. Sensory memory holds brief sensory events for up to a couple of seconds. Short-term memory processes incoming sensory information and lasts about 15 to 30 seconds. Long-term memory is the continuous store of information held for longer periods; its capacity is believed to be essentially unlimited. Information that is not transferred is lost. Rehearsal, the act of repeating or working with information, helps move it from short-term to long-term storage. Once information reaches long-term memory it still needs [[consolidated|consolidation]]: synaptic changes take a few hours, and stabilising the memory across the wider system can take weeks or longer.',
    },
    {
      heading: 'Short-term storage is not just a smaller box',
      body:
        'The Atkinson-Shiffrin model is not the only model. Baddeley and Hitch proposed a [[working memory]] model in 1974 in which short-term memory has several parts. A visuospatial sketchpad handles visual and spatial information, a phonological loop handles spoken and written material, and, in a later version of the model, an episodic buffer links information across sources. A central executive supervises the flow and helps move information toward long-term memory.\n\nThe capacity of short-term storage is small. George Miller’s 1956 review reported that people can retain about 5 to 9 items, the famous "magic number" of 7 plus or minus 2. Later research by Nelson Cowan has put working memory capacity closer to 4 plus or minus 1. Either way, the system is built for a handful of items, not a warehouse. A new phone number can therefore vanish between hearing it and finding a pen. The trick is not to force more items in, but to give the items meaning or connect them to existing knowledge.',
    },
    {
      heading: 'More than one kind of long-term memory',
      body:
        '[[Long-term memory]] splits into [[explicit|explicit memory]] and [[implicit memory]]. Explicit memory is what we consciously try to remember and report, such as a chemistry fact or the name of a restaurant. It divides again into [[episodic memory]], which holds events we personally experienced, and [[semantic memory]], which holds facts and concepts. Your memory of your last birthday is episodic. Your knowledge of what a capital city is belongs to semantic memory.\n\nImplicit memory includes [[procedural memory]], priming and emotional conditioning. Procedural memory is how to do things: riding a bicycle, tying a shoelace, typing. Priming is the way earlier exposure to a stimulus changes a later response. Emotional conditioning is a learned emotional reaction to a stimulus. The distinction matters because different kinds of brain damage affect them differently. OpenStax notes that many people with anterograde amnesia cannot form new episodic or semantic memories but can still form new procedural memories. The [[amnesic|amnesia]] patient K. C., studied by Endel Tulving and colleagues, had severe episodic amnesia covering his whole life, with the only exception being experiences from the last minute or two. Memory is not one filing cabinet.',
    },
    {
      heading: 'How deeply you process changes what stays',
      body:
        'Encoding can be automatic or effortful. You remember what you ate for lunch without trying, because time, place and meaning are encoded automatically. Important material usually needs attention and effort. OpenStax describes three types of encoding: semantic, visual and acoustic. Semantic encoding is based on meaning. Acoustic encoding is based on sound, as when a song helps you remember words. Visual encoding is based on images.\n\nIn experiments by Craik and Tulving, words encoded semantically were remembered better than words encoded visually or acoustically. Meaningful processing is deeper, and deep processing creates more connections to existing knowledge. The self-reference effect makes this stronger: information linked to yourself is especially memorable. You are more likely to remember a fact if you can connect it to something you already know. The same list of words can be forgotten in minutes, while a song from a decade ago survives with every word intact. Acoustic encoding helped the song; meaning and self-reference help a lesson.',
    },
    {
      heading: 'Why we forget',
      body:
        'Forgetting is not one thing. Sometimes the information was never encoded: the penny problem is an encoding failure. Sometimes the trace weakens over time, called storage decay. OpenStax cites Ebbinghaus’s classic curve: an average person loses about 50 percent of newly memorized information after 20 minutes and 70 percent after 24 hours. The curve drops steeply at first and then flattens.\n\nMemory can also fail at retrieval. [[Blocking]] is the tip-of-the-tongue feeling: the information is stored, but you cannot reach it. [[Proactive interference]] happens when old information gets in the way of new information, such as calling a new phone number by your old one. [[Retroactive interference]] happens when new learning pushes old material aside, such as studying a new theory and then struggling to remember the earlier one. Daniel Schacter described seven "sins" of memory: transience, absentmindedness and blocking among forgetting errors; misattribution, suggestibility and bias among distortions; and persistence, the unwanted return of a memory, among intrusions.',
    },
    {
      heading: 'Memory is rebuilt, not replayed',
      body:
        'Bringing up an old memory is not like opening a saved file unchanged. OpenStax calls the making of new memories construction and the bringing up of old memories reconstruction. When a memory is pulled back into awareness, it is flexible. New information can be added, and details can change without the person intending to lie.\n\nElizabeth Loftus developed the [[misinformation effect]] to describe how information received after an event can alter memory of the event. In a 1974 study with John Palmer, 45 college students watched a car crash and were asked questions using different words. Participants who were asked how fast the cars were going when they "smashed" into each other remembered the cars as faster than participants asked with a milder verb, and they were more than twice as likely to say they had seen broken glass that was not there. Eyewitness identification is fragile for exactly this reason. Police and courts have historically relied on it even though faulty identification can lead to wrongful convictions. OpenStax cites the case of Donald Thomson, an eyewitness expert who was himself identified in a police lineup by a victim while he had been on live television at the time of the crime.',
    },
    {
      heading: 'Remembering a new phone number',
      body:
        'Suppose you meet someone at a party and want to remember a phone number that begins with the area code 203. Repeating the digits over and over keeps them in short-term memory for a few seconds, which is active rehearsal. It may not survive the walk home. Now link the number to something you already know: your uncle lives in Connecticut, and his number also starts with 203. That is elaborative rehearsal, connecting new information to existing knowledge. The area code becomes meaningful, and the memory has more retrieval cues.\n\nThis example also shows why forgetting can happen in different places. Perhaps you never listened closely enough in the first place (encoding failure). Perhaps the old area code kept interfering (proactive interference). Perhaps you learned another number that afternoon (retrieval competition). Or perhaps you never wrote it down and the trace faded. Each diagnosis suggests a different fix: attention, meaningful connections, reducing interference, or a reliable external cue.',
    },
    {
      heading: 'The boundaries of memory science',
      body:
        'The general architecture of memory is supported by many experiments and by studies of brain injury, but several large questions remain. How exactly are memories stored across neurons and networks? Why do some memories persist for decades while others vanish? How reliable is a confident memory, and how can investigators tell a true memory from a false one?\n\nThe OpenStax chapter also flags a serious controversy over repressed and recovered memories, especially in cases of childhood trauma. Research suggests that having no memory of childhood sexual abuse is common among adults who experienced it, and some clinicians argue that memories can be recovered. Others, following Loftus, warn that suggestion during questioning can create false memories. The dispute is not about whether abuse happens. It is about how memory works when the only evidence is a person’s recollection, and how to interview people without shaping what they remember. That question has real consequences for therapy, policing and justice.',
    },
  ],
  connections: [
    'Neuroscience: the hippocampus and other brain regions are involved in forming and retrieving memories.',
    'Education: meaningful encoding and retrieval practice are more effective than passive repetition.',
    'Law: eyewitness testimony depends on memory processes that are reconstructive and suggestible.',
    'Technology: external memory such as notes and phones changes what we need to hold internally.',
  ],
  uncertainty:
    'The main stages and types of memory are well documented, but the physical storage of memories, the reliability of recovered memories and the boundary between true and false recollection remain active scientific and legal disputes.',
  career:
    'Psychologists, neuroscientists, teachers, therapists and forensic interviewers use these findings. Memory research also informs interface design, legal procedure and treatments for memory disorders.',
  sources: [
    {
      label: 'Encyclopaedia Britannica, "Memory"',
      url: 'https://www.britannica.com/science/memory-psychology',
    },
    {
      label: 'OpenStax, Psychology 2e, "8.1 How Memory Functions"',
      url: 'https://openstax.org/books/psychology-2e/pages/8-1-how-memory-functions',
    },
    {
      label: 'OpenStax, Psychology 2e, "8.3 Problems with Memory"',
      url: 'https://openstax.org/books/psychology-2e/pages/8-3-problems-with-memory',
    },
  ],
};

export default lesson;
