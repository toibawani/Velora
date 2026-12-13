import { RELIGION_APOCALYPSE } from './lessonApocalypse';
import { RELIGION_PILGRIMAGE } from './lessonPilgrimage';
import { RELIGION_NRM } from './lessonCults';
import { RELIGION_DEATH } from './lessonDeath';
import { RELIGION_POSSESSION } from './lessonPossession';
import { RELIGION_SCIENCE } from './lessonScience';
import { RELIGION_SACRIFICE } from './lessonSacrifice';
import { RELIGION_SILENCE } from './lessonSilence';
import { RELIGION_LAW } from './lessonReligiousLaw';

export const RELIGION_CURRICULUM = {
  title: 'Religion',
  modules: [
    {
      id: 'foundations',
      title: 'Foundations of Religion',
      intro: 'What religion is, why it exists, and how it shapes societies.',
      topics: [
        {
          id: 'what-is-religion',
          title: 'What Religion Is',
          kicker: 'From Durkheim to the neuroscience of belief: understanding the sacred',
          minutes: 24,
          reviewed: false,
          story:
            'Religion is one of the oldest and most powerful forces in human history. Every known society has had some form of religion. Today, about 84 percent of the world\'s population identifies with a religious group. Religion shapes politics, culture, law, art and identity. It inspires charity and violence, comfort and conflict. The study of religion is not theology. It does not ask whether God exists. It asks why religion exists, what it does for individuals and societies, and how it changes over time. The answers involve psychology, sociology, history and neuroscience. Understanding religion is essential for understanding the world, whether you are a believer or not.',
          sections: [
            {
              heading: 'Defining religion',
              body:
                'Defining [[religion]] is harder than it seems. The word comes from the Latin "religio," which meant obligation or bond. Early definitions focused on belief in God. But Buddhism has no God, and Confucianism has no theology. Modern definitions focus on function rather than content. Emile Durkheim defined religion as a unified system of beliefs and practices relative to sacred things. The key word is [[sacred]]: that which is set apart as holy or divine. The [[profane]] is the ordinary, everyday world. Religion, on this view, is the system that separates the sacred from the profane and creates a community of believers. This definition is broad enough to include Buddhism and narrow enough to exclude nationalism, though the boundary is debated.',
            },
            {
              heading: 'Theories of religion',
              body:
                'There are several major theories. The intellectualist theory says religion explains the world: it answers questions about origins, death and suffering. The sociological theory, associated with Durkheim, says religion creates social cohesion: it binds people together through shared beliefs and rituals. The psychological theory, associated with Freud, says religion is a projection of human desires and fears: God is a father figure. The evolutionary theory says religion enhanced survival by promoting cooperation and group identity. None of these theories is complete. Religion does all of these things and more. The debate is about which function is primary and whether religion is an adaptation or a by-product of other cognitive abilities.',
            },
            {
              heading: 'Monotheism, polytheism and beyond',
              body:
                '[[Monotheism]] is the belief in one God. It is the basis of Judaism, Christianity and Islam, which together account for more than half the world\'s religious population. [[Polytheism]] is the belief in multiple gods. It was the dominant form of religion in the ancient world, including in Greece, Rome and Egypt. [[Pantheism]] is the belief that God is identical with the universe. It is associated with Spinoza and some forms of Hinduism. There are also non-theistic religions, like Buddhism, which do not posit a creator God. The diversity of religious forms is vast, and the categories are not always clean. Hinduism, for example, can be seen as both polytheistic and monotheistic, depending on the tradition.',
            },
            {
              heading: 'Scripture and revelation',
              body:
                '[[Scripture]] is sacred text that is authoritative for a religious community. Examples include the Bible, the Quran and the Vedas. [[Revelation]] is the communication of divine truth to humans. It is the basis of prophetic religions like Judaism, Christianity and Islam. The status of scripture varies. In some traditions, it is the literal word of God. In others, it is a human record of divine encounter. The interpretation of scripture is one of the most contested issues in religion. [[Fundamentalism]] seeks a literal interpretation. Liberal traditions read scripture in its historical context. The debate about how to read sacred texts shapes religious and political conflicts today.',
            },
            {
              heading: 'Ritual and myth',
              body:
                '[[Ritual]] is a formalised, repeated practice with symbolic meaning. Rituals are central to religious life: prayer, sacrifice, pilgrimage, communion. They do not just express belief. They create it. Performing a ritual can change how you feel and what you believe. [[Myth]] is a sacred story that conveys religious truth. Myths are not falsehoods. They are narratives that express meaning about the world, human nature and the divine. The myth of the Garden of Eden is not a historical account but a story about human freedom, disobedience and consequence. Myths and rituals work together: myth provides the meaning, ritual enacts it.',
            },
            {
              heading: 'Salvation and the afterlife',
              body:
                '[[Salvation]] is deliverance from sin, suffering or death. It is the central goal of many religions. In Christianity, salvation comes through faith in Christ and the grace of God. In Islam, it comes through submission to God and good deeds. In Buddhism, the goal is [[nirvana]], liberation from suffering and the cycle of rebirth. In Hinduism, it is moksha, release from the cycle of karma and rebirth. The concept of an afterlife is common but not universal. Some religions focus on this life. The promise of salvation or liberation addresses the fundamental human fear of death and the desire for meaning. It is one of the most powerful functions of religion.',
            },
            {
              heading: 'Religion and society',
              body:
                'Religion is not just personal. It shapes societies. Max Weber argued that the Protestant ethic contributed to the rise of capitalism. Emile Durkheim argued that religion creates social solidarity. Karl Marx argued that religion is the opium of the people, a consolation for suffering that prevents revolution. All three were partly right. Religion can promote social cohesion or division, justice or oppression. [[Secularisation]] is the process by which religion loses its influence over society. It has happened in much of Europe but not in the United States or the Muslim world. The global trend is debated: some argue that religion is declining, others that it is transforming. What is clear is that religion remains a major force in global politics.',
            },
            {
              heading: 'Charisma and routinisation',
              body:
                'Max Weber identified [[charisma]] as a key to religious leadership. A charismatic leader has extraordinary personal magnetism that inspires devotion. Jesus, Muhammad and the Buddha were charismatic founders. But charisma does not last. After the founder dies, the movement must institutionalise. Weber called this [[routinisation]]: the process by which a charismatic movement becomes an institution. The result is a church or a sect, with rules, hierarchy and tradition. This process is inevitable and often leads to tension between the original spirit and the institutional structure. It explains why religions change over time and why new charismatic movements periodically arise.',
            },
            {
              heading: 'Religious pluralism and conflict',
              body:
                '[[Religious pluralism]] is the view that multiple religions are valid paths to truth. It is opposed to exclusivism, which claims only one religion is true. Pluralism is common in Hinduism and Buddhism but less so in Christianity and Islam. [[Proselytism]] is the active attempt to convert others. It is a feature of some religions and a source of conflict. [[Fundamentalism]] seeks to return to the original, literal interpretation of sacred texts. It is found in many religions and is often a response to modernity and secularisation. The relationship between religion and violence is complex. Religion can justify violence, but so can ideology and nationalism. The question is whether religion is a cause of conflict or a tool used by other forces.',
            },
            {
              heading: 'Worked example: the Protestant Reformation',
              body:
                'In 1517, Martin Luther nailed his 95 theses to a church door in Wittenberg. He challenged the Catholic Church\'s sale of indulgences and its authority. The result was the Protestant Reformation, which split Western Christianity. The Reformation was not just a theological dispute. It was a political and social revolution. It led to wars, the rise of nation-states, and the modern concept of religious freedom. The example shows how a religious movement can reshape the world. It also shows the process of routinisation: Luther\'s charismatic movement became the Lutheran Church, with its own institutions and traditions. The Reformation is a case study in how religion changes and how religious change drives political change.',
            },
            {
              heading: 'Insight: religion is not just belief',
              body:
                'The insight of the study of religion is that religion is not just belief. It is a total way of life. It shapes how people eat, dress, marry, die and organise their communities. It provides meaning, identity and belonging. It is not just a set of propositions about the world but a system of practices, relationships and institutions. Understanding religion requires more than theology. It requires sociology, psychology, history and anthropology. The academic study of religion is not about proving or disproving religious claims. It is about understanding what religion does and why it matters. This is essential for anyone who wants to understand human societies.',
            },
            {
              heading: 'The mistake: religion is irrational',
              body:
                'The common mistake is to treat religion as irrational or primitive. Religion is not irrational. It is a rational response to the human condition: the awareness of death, the need for meaning, the desire for community. Religious beliefs are coherent systems that make sense within their own framework. A second mistake is to assume that secularisation means the end of religion. It does not. Religion is transforming, not disappearing. A third mistake is to treat all religions as the same. They are not. The differences between religions matter, and understanding them is essential for dialogue and coexistence.',
            },
            {
              heading: 'What is still argued',
              body:
                'The deepest dispute is about whether religion is a force for good or evil. Some argue that religion promotes compassion, charity and community. Others argue that it promotes division, intolerance and violence. The evidence supports both views. A second dispute is about secularism. Some argue that religion should be entirely private. Others argue that religion has a legitimate role in public life. The debate is not settled and varies by country. A third dispute is about the future of religion. Will it decline as societies modernise, or will it adapt and persist? The evidence is mixed, and the question is one of the most important in the study of religion.',
        },
      ],
          connections: [
            'Sovereignty explains why states claim the right to govern religion.',
            'Human rights connect to religious freedom and the protection of minorities.',
            'Philosophy connects to the debate about God, morality and meaning.',
            'Politics connects to the role of religion in public life.',
          ],
          uncertainty:
            'Whether secularisation is global, how religion and politics interact, and what the future of religion is are all open questions.',
          career:
            'Religious studies, theology, diplomacy, journalism and international relations all depend on this material.',
          sources: [
            {
              label: 'Wikipedia, Religion',
              url: 'https://en.wikipedia.org/wiki/Religion',
            },
            {
              label: 'Wikipedia, Sociology of religion',
              url: 'https://en.wikipedia.org/wiki/Sociology_of_religion',
            },
            {
              label: 'Wikipedia, Secularization',
              url: 'https://en.wikipedia.org/wiki/Secularization',
            },
            {
              label: 'Wikipedia, Charisma',
              url: 'https://en.wikipedia.org/wiki/Charisma',
            },
          ],
        },
      ],
    },
  ],
};

RELIGION_CURRICULUM.modules.push(RELIGION_APOCALYPSE);
RELIGION_CURRICULUM.modules.push(RELIGION_PILGRIMAGE);
RELIGION_CURRICULUM.modules.push(RELIGION_NRM);
RELIGION_CURRICULUM.modules.push(RELIGION_DEATH);
RELIGION_CURRICULUM.modules.push(RELIGION_POSSESSION);
RELIGION_CURRICULUM.modules.push(RELIGION_SCIENCE);
RELIGION_CURRICULUM.modules.push(RELIGION_SACRIFICE);
RELIGION_CURRICULUM.modules.push(RELIGION_SILENCE);
RELIGION_CURRICULUM.modules.push(RELIGION_LAW);