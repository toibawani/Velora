// Human-written history curriculum for VELORA.
/**
 * History curriculum for VELORA.
 */
export const HISTORY_CURRICULUM = {
  name: 'History',
  description: 'People, trade, mistakes, and ideas that did not arrive in a neat line.',
  modules: [
    { id: 'ancient', title: 'Ancient Civilizations', intro: 'Cities are technologies for remembering, organising, and trading.', topics: [
      { id: 'ancient-civilizations', title: 'Egypt, Rome, Greece, and China', kicker: 'Four experiments in living together', minutes: 16,
        story: 'A river, a city-state, a republic, and a long imperial continuity did not produce one model of civilisation. They produced different answers to a shared question: how can people coordinate beyond a household?',
        sections: [
          { heading: 'Egypt and the Nile', body: 'The Nile flood made a predictable calendar urgent. Egyptian scribes recorded grain, taxes, and labour, while monumental building made royal power visible. The pyramids are famous, but the deeper achievement was an information system that helped a kingdom survive.' },
          { heading: 'Greece, Rome, and limits', body: 'Greek thinkers argued about justice and the good life. Athens built a direct democracy, though it excluded most of its population. Rome moved through republic, conflict, and empire. Roman law outlived the system that created it: institutions can have afterlives.' },
          { heading: 'China’s continuity', body: 'Chinese states developed writing, bureaucracy, legal codes, and philosophical traditions across changing dynasties. Continuity did not mean no change; later rulers inherited, debated, and rebuilt earlier ideas.' },
          { heading: 'The connections', body: 'Trade routes moved silk, metals, paper, crops, and stories. Ideas rarely travelled alone. Technology changes what people can build; a trade route changes who meets whom.' },
          { heading: 'The one idea', body: 'Civilisations are coordination technologies: writing, law, trade and shared stories let strangers cooperate beyond a household.' },
          { heading: 'Worked example', body: 'Rome fell in the West in 476 CE, but Roman law, language and roads shaped Europe for another thousand years. The institution outlived the state that created it, which is why a modern contract in Paris still uses concepts a Roman jurist would recognise.' },
          { heading: 'Common mistake', body: 'People rank civilisations on a ladder from primitive to advanced. That misses the point: each solved a specific coordination problem with the tools available, and each left problems unsolved.' },
          { heading: 'Remember it', body: 'Four experiments, one shared question. Three checks: (1) What did Egyptian scribes actually record, and why did it matter more than the pyramids? (2) Why did Roman law outlive Rome? (3) Explain to a friend why calling a period "ancient" can hide more than it reveals.' }
        ], connections: ['Writing supports administration and memory.', 'Trade routes connect states.', 'Political forms are experiments, not final answers.'], uncertainty: '“Ancient world” can flatten very different places and people into one story. Labels are tools, not the whole reality.', career: 'Archaeology, museum work, history teaching, architecture, and international relations begin with context.',
        sources: [
          { label: 'Fordham University, Internet Ancient History Sourcebook', url: 'https://sourcebooks.fordham.edu/ancient/asbook.asp' },
          { label: 'Wikipedia, "Herodotus" (the Histories, written around 430 BCE)', url: 'https://en.wikipedia.org/wiki/Herodotus' },
          { label: 'Perseus Digital Library, Tufts University (Greek and Latin texts in translation)', url: 'https://www.perseus.tufts.edu/hopper/' }
        ]
      }
    ] },
    { id: 'medieval-renaissance', title: 'Medieval worlds and the Renaissance', intro: 'The middle ages were not a blank pause between ancient people and inventive modern people.', topics: [
      { id: 'medieval-era', title: 'The Medieval Era', kicker: 'Why “dark ages” is the wrong door', minutes: 14,
        story: 'Call someone living in 1200 “primitive” and you miss the schools, courts, monasteries, trade cities, technologies, and arguments that filled their lives. In 1200 a student in Bologna, a merchant in Venice and a monk in Canterbury were all reading the same newly translated Aristotle, while a farmer in England paid tax in labour and a woman in Paris sold bread on a bridge.',
        sections: [
          { heading: 'Feudalism and stability', body: 'Land, obligation, and local protection mattered because travel and central administration were limited. Feudal arrangements were neither purely generous nor oppressive: they made sense where travel and central administration were limited, and they left peasants vulnerable to whoever held the local sword.' },
          { heading: 'Church and learning', body: 'Church institutions offered literacy, charity, calendars, and shared stories. They also challenged rulers and sometimes defended privilege. “Spiritual and political” is more accurate than “purely good” or “purely evil.”' },
          { heading: 'Innovation and trade', body: 'Heavy ploughs, mills, trade routes, guilds, universities, and new farming changed communities. The question "why did it end?" is too simple: plague, politics, printing, commerce and new ideas accumulated until older arrangements became harder to maintain, and no single cause did it.' },
          { heading: 'The one idea', body: 'The medieval world was not a pause between ancient and modern; it was a thousand years of connected, complicated, changing societies.' },
          { heading: 'Worked example', body: 'In 1215 King John signed Magna Carta under pressure from his barons. It was a feudal document about feudal grievances, but its language about lawful judgement was reused centuries later to limit kings, and it is still cited in courts today.' },
          { heading: 'Common mistake', body: 'People call the period the Dark Ages. That erases the universities, the cathedrals, the trade networks and the translations from Arabic and Greek that fed the Renaissance.' },
          { heading: 'Remember it', body: 'The medieval world was connected, complicated and changing. Three checks: (1) Why is "dark ages" the wrong door? (2) What did the Church actually do, good and bad? (3) Explain to a friend why one narrative cannot carry a thousand years.' }
        ], connections: ['Churches supported scholarly continuity.', 'Trade connected regions.', 'Printing increased circulation.'], uncertainty: 'The middle ages span a thousand years and many societies, from Iceland to Ethiopia to China, and one narrative cannot carry all that variation.', career: 'Medieval history informs architecture, law, linguistics, economics, and institutions.',
        sources: [
          { label: 'Fordham University, Internet Medieval Sourcebook', url: 'https://sourcebooks.fordham.edu/sbook.asp' },
          { label: 'Wikipedia, "Middle Ages"', url: 'https://en.wikipedia.org/wiki/Middle_Ages' }
        ]
      },
      { id: 'renaissance', title: 'The Renaissance', kicker: 'Ancient learning, new questions', minutes: 15,
        story: 'The Renaissance was not a clean “rebirth” after centuries of nobody thinking. Writers, artists, and scientists recovered old texts while changing the questions they asked.',
        sections: [
          { heading: 'Rebirth of what?', body: 'Italian cities had wealth, trade, classical ruins, and libraries. Humanists read Greek and Roman works, but they were not simply copying antiquity: they used old language to explore art, civic life, nature and experience, which is a different activity from worship.' },
          { heading: 'Art and science together', body: 'Leonardo’s notebooks move between anatomy, mechanics, water, and painting. Observation, craft, mathematics and imagination reinforced one another, which is why a painter could also be an anatomist and an engineer.' },
          { heading: 'Why Italy first?', body: 'Geography mattered: ports, trade routes, merchants, and city-states gave patrons and practitioners room to exchange work. Other parts of Europe had Renaissance movements on different timelines, and calling only Italy the Renaissance erases them.' },
          { heading: 'The bridge to now', body: 'Machiavelli wrote about power without pretending rulers were generous. Scientific work questioned inherited authority. The bridge to today is a habit of asking how things work, who benefits, and which assumptions deserve a fresh test.' },
          { heading: 'The one idea', body: 'The Renaissance was not a rebirth after centuries of nobody thinking; it was old texts read with new questions, in cities rich enough to afford the asking.' },
          { heading: 'Worked example', body: 'Machiavelli wrote The Prince in 1513 and described power without pretending rulers were generous. He was not inventing cynicism; he was refusing to dress politics in moral language that did not match how it worked.' },
          { heading: 'Common mistake', body: 'People think the Renaissance erased the middle ages. It did not: it built on monasteries, universities and translations that medieval scholars had preserved and made.' },
          { heading: 'Remember it', body: 'Old texts, new questions, rich cities. Three checks: (1) Why did the Renaissance start in Italy? (2) What did Leonardo’s notebooks actually show? (3) Explain to a friend why calling a period a rebirth can erase people.' }
        ], connections: ['Humanism influenced art and politics.', 'Observation connects to early modern science.', 'Printing spread new questions.'], uncertainty: 'Calling a period a rebirth can erase people and knowledge that do not fit the label.', career: 'Art history, design, linguistics, science communication, and institutions draw on this history.',
        sources: [
          { label: 'Niccolo Machiavelli, The Prince (1532), Project Gutenberg translation', url: 'https://www.gutenberg.org/ebooks/1232' },
          { label: 'Stanford Encyclopedia of Philosophy, "Niccolo Machiavelli"', url: 'https://plato.stanford.edu/entries/machiavelli/' },
          { label: 'Wikipedia, "Renaissance"', url: 'https://en.wikipedia.org/wiki/Renaissance' }
        ]
      }
    ] },
    { id: 'modern', title: 'The Modern Era', intro: 'Industry, empire, technology, and people renegotiating power.', topics: [
      { id: 'industrial-revolution', title: 'Industrial Revolution', kicker: 'Efficiency with a human cost', minutes: 14,
        story: 'Steam power made factories productive and cities crowded. The same transformation changed work, the cost of goods, and who bore risk.',
        sections: [
          { heading: 'Why it began', body: 'Coal, steam engines, improved textiles, capital, and markets reinforced one another. No single machine did it: the Newcomen engine of 1712 pumped water out of coal mines, which let miners dig deeper, which produced more coal, which fed more engines.' },
          { heading: 'Jobs and conditions', body: 'Industrialisation created wealth and work that had not existed at that scale. It also produced dangerous factories, child labour, polluted cities, and harsh inequality. Progress and harm can be true in the same period, and the same factory that made cloth cheap also made a twelve-year-old\'s hands bleed.' },
          { heading: 'Capitalism and environment', body: 'Markets and private investment shaped the era, while slavery, empire, and colonial extraction supplied resources and markets. Fossil fuel use created environmental costs that remain today.' },
          { heading: 'The one idea', body: 'Steam power made factories productive and cities crowded, and the same transformation changed work, the cost of goods and who bore the risk.' },
          { heading: 'Worked example', body: 'A steam engine in 1712 pumped water out of a coal mine so miners could dig deeper, which produced more coal, which fed more engines. The loop is the revolution: each improvement made the next one cheaper.' },
          { heading: 'Common mistake', body: 'People think the Industrial Revolution was a single invention. It was not: it was coal, steam, textiles, capital and markets reinforcing one another over a century, with the costs falling on workers and colonies.' },
          { heading: 'Remember it', body: 'Efficiency with a human cost. Three checks: (1) Why did the Newcomen engine matter more than a spinning machine? (2) Who bore the cost of cheap cloth? (3) Explain to a friend why calling it one revolution is wrong.' }
        ], connections: ['Energy systems shape economies.', 'Technology changes labour.', 'Extraction connects regions through unequal power.'], uncertainty: 'Industrialisation unfolded differently across regions and social groups, and calling it one revolution flattens a century of uneven change.', career: 'Economic history, labour studies, environmental science, engineering ethics, and public policy study these connections.',
        sources: [
          { label: 'Wikipedia, "Industrial Revolution"', url: 'https://en.wikipedia.org/wiki/Industrial_Revolution' },
          { label: 'Fordham University, Internet Modern History Sourcebook (primary documents from the period)', url: 'https://sourcebooks.fordham.edu/mod/modsbook.asp' }
        ]
      },
      { id: 'modern-era', title: 'Modern Era', kicker: 'The story is still being written', minutes: 15,
        story: 'Wars, independence movements, electricity, computing and the internet changed ordinary life, while questions about power returned in new forms: who controls the network, who owns the data, who decides the border.',
        sections: [
          { heading: 'World wars', body: 'The world wars were shaped by nationalism, imperial rivalry, industrial capacity, and political decisions. Consequences included redrawn borders, new international institutions, and civilian suffering that changed political memory.' },
          { heading: 'Decolonization', body: 'Colonial rule shaped economies, languages, borders, and identities. Independence movements were led by organisers, soldiers, students, workers, women, and communities. Independence won the flag and the seat at the United Nations, but the borders, currencies and debts were mostly drawn by the departing power.' },
          { heading: 'Technology and globalization', body: 'Electricity, computing and the internet made communication and commerce faster, and the same networks that spread medicine and knowledge also spread dependency and pressure on cultures and ecosystems.' },
          { heading: 'The one idea', body: 'The modern era is still being written: wars, independence and technology changed ordinary life, while questions about power returned in new forms.' },
          { heading: 'Worked example', body: 'The United Nations was founded in 1945 with 51 members and now has 193. It was built to prevent another world war, and it has not prevented all of them, but it has given small states a voice they did not have before.' },
          { heading: 'Common mistake', body: 'People think decolonisation ended in the 1960s. It did not: the borders, currencies and debts were mostly drawn by the departing power, and the process is still unfinished.' },
          { heading: 'Remember it', body: 'Power returns in new forms. Three checks: (1) What shaped the two world wars? (2) Why is decolonisation unfinished? (3) Explain to a friend why the recent past is harder to write than the distant past.' }
        ], connections: ['War redraws political maps.', 'Technology changes the scale of connection.', 'Globalisation joins economies and ecosystems.'], uncertainty: 'The recent past is contested because records are uneven, consequences continue today, and the people who lived it are still arguing about what happened.',career: 'Policy, journalism, software, international relations, climate work, and education read change without flattening it.',
        sources: [
          { label: 'United Nations, History of the United Nations', url: 'https://www.un.org/en/about-us/history-of-the-un' },
          { label: 'United Nations, Decolonization', url: 'https://www.un.org/en/global-issues/decolonization' }
        ]
    }
    ] }
  ]
};
