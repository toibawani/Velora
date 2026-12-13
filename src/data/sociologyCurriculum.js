import { SOCIOLOGY_SURVEILLANCE } from './lessonSurveillance';
import { SOCIOLOGY_CASTE } from './lessonCaste';
import { SOCIOLOGY_MORAL_PANIC } from './lessonMoralPanic';
import { SOCIOLOGY_CITIES } from './lessonCities';
import { SOCIOLOGY_GOSSIP } from './lessonGossip';
import { SOCIOLOGY_MONEY } from './lessonMoney';
import { SOCIOLOGY_TRUST } from './lessonTrust';
import { SOCIOLOGY_STIGMA } from './lessonStigma';
import { SOCIOLOGY_BUREAUCRACY } from './lessonBureaucracy';

export const SOCIOLOGY_CURRICULUM = {
  title: 'Sociology',
  modules: [
    {
      id: 'foundations',
      title: 'Foundations of Sociology',
      intro: 'What society is, how it shapes individuals, and how it changes.',
      topics: [
        {
          id: 'what-is-sociology',
          title: 'What Sociology Is',
          kicker: 'From Durkheim to intersectionality: how society shapes us',
          minutes: 24,
          reviewed: false,
          story:
            'You are not just an individual. You are a product of your society. Your language, your values, your opportunities and your beliefs are shaped by the social world you were born into. Sociology is the study of that world. It asks how society works, why it changes, and how it affects the people in it. The field was founded in the nineteenth century by thinkers like Marx, Durkheim and Weber, who tried to understand the dramatic changes of industrialisation and modernisation. Today, sociology covers everything from family and education to crime and inequality. It is essential for understanding not just society but yourself, because you cannot understand who you are without understanding where you come from.',
          sections: [
            {
              heading: 'What sociology studies',
              body:
                '[[Sociology]] is the study of society, social institutions and social relationships. It examines how individuals interact and how societies change. The field has several levels of analysis. Micro-sociology studies face-to-face interactions and everyday life. Macro-sociology studies large-scale structures like class, gender and nation. Both are necessary. You cannot understand society without understanding individuals, and you cannot understand individuals without understanding society. The founding insight of sociology is that society is more than the sum of its parts. It has its own properties and dynamics that cannot be reduced to individual psychology.',
            },
            {
              heading: 'Social structure and agency',
              body:
                '[[Social structure]] is the organised pattern of social relationships and institutions that shape society. It includes class, family, education and religion. [[Social determinism]] is the view that individual behaviour is shaped by these social forces. But individuals are not just puppets. They have [[reflexivity]]: the ability to reflect on and change their social circumstances. The tension between structure and agency is one of the oldest debates in sociology. Structure constrains action, but action also reproduces and changes structure. The challenge is to understand how both work together.',
            },
            {
              heading: 'Socialisation',
              body:
                '[[Socialisation]] is the process by which individuals learn the norms, values and behaviours of their society. It begins in childhood, through family and school, and continues throughout life. Socialisation is how society reproduces itself: each generation learns the rules of the game. But socialisation is not just passive. Individuals can resist, reinterpret and transform the norms they learn. The study of socialisation shows that human nature is not fixed. It is shaped by experience. This has profound implications for how we think about education, parenting and social change.',
            },
            {
              heading: 'Social stratification and class',
              body:
                '[[Social stratification]] is the hierarchical arrangement of individuals based on wealth, power and status. It is a universal feature of complex societies. [[Social mobility]] is the movement between social positions. It can be upward or downward. [[Class]] is a group with similar economic and social status. Marx defined class by relationship to the means of production: capitalists own them, workers do not. Weber added status and party as dimensions of stratification. The debate about class is ongoing. Some argue that class is declining in importance. Others argue that it is as important as ever, just in new forms.',
            },
            {
              heading: 'Social capital and community',
              body:
                '[[Social capital]] is the networks, norms and trust that facilitate cooperation. It is essential for social cohesion. Societies with high social capital have lower crime, better health and more effective government. But social capital can also be exclusive: networks that help insiders can exclude outsiders. The decline of social capital in modern societies, documented by Robert Putnam, is one of the most important trends in contemporary sociology. It is linked to the rise of individualism, the decline of community institutions, and the fragmentation of social life.',
            },
            {
              heading: 'Anomie and alienation',
              body:
                '[[Anomie]] is a state of normlessness or social instability. Durkheim used it to explain suicide: when social norms break down, individuals feel lost and may take their own lives. [[Alienation]] is Marx\'s term for the estrangement of workers from their labour, products and fellow humans under capitalism. Both concepts describe the dark side of modernity: the loss of meaning, connection and purpose. They remain relevant today, as societies grapple with inequality, isolation and the breakdown of traditional communities. The study of anomie and alienation shows that social problems are not just individual problems. They are structural.',
            },
            {
              heading: 'Bureaucracy and rationalisation',
              body:
                '[[Bureaucracy]] is a formal organisation with hierarchical authority, rules and procedures. Weber analysed it as the dominant form of modern organisation. [[Rationalisation]] is the process by which traditional thinking is replaced by reason and calculation. Weber saw it as the defining feature of modernity. [[Disenchantment]] is his term for the loss of meaning and mystery in the modern world. Bureaucracy is efficient but can be dehumanising. It treats people as cases, not as individuals. The tension between efficiency and humanity is one of the central problems of modern society.',
            },
            {
              heading: 'Deviance and stigma',
              body:
                '[[Deviance]] is behaviour that violates social norms. It is defined by society, not by the act itself. The same act can be deviant in one society and normal in another. [[Stigma]] is a mark of disgrace associated with a particular circumstance or person. Erving Goffman studied how stigma affects identity. Deviance and stigma are not just about crime. They include mental illness, disability, sexuality and many other categories. The study of deviance shows that social control is not just about laws. It is about norms, labels and the power to define what is normal.',
            },
            {
              heading: 'Social movements and change',
              body:
                'A [[social movement]] is a collective effort to promote or resist social change. It involves organised action outside formal institutions. Social movements have driven major changes, from civil rights to women\'s suffrage to environmentalism. They arise when people feel that the system is unjust and that collective action can change it. The study of social movements examines how they form, how they mobilise resources, and how they succeed or fail. Social movements show that society is not fixed. It can be changed by collective action.',
            },
            {
              heading: 'Intersectionality',
              body:
                '[[Intersectionality]] is the idea that social categories like race, gender and class overlap and create unique experiences of oppression or privilege. A black woman faces different challenges than a white woman or a black man. The concept was developed by Kimberle Crenshaw and has become central to contemporary sociology. It challenges single-axis analysis that treats categories in isolation. Intersectionality shows that social inequality is complex and multidimensional. Understanding it is essential for understanding modern society and for designing effective policies.',
            },
            {
              heading: 'Worked example: the gender pay gap',
              body:
                'The gender pay gap is the difference in average earnings between men and women. It is about 15 percent in most developed countries. The gap reflects multiple factors: discrimination, occupational segregation, differences in hours worked, and the cost of childcare. Sociology helps us understand how these factors interact. Women are more likely to work part-time because of childcare responsibilities. Part-time work pays less per hour. Women are also more likely to be in lower-paid occupations. Discrimination plays a role but is hard to measure. The example shows that social problems have multiple causes and that solutions require addressing all of them.',
            },
            {
              heading: 'Insight: the sociological imagination',
              body:
                'The insight of sociology is what C. Wright Mills called the sociological imagination: the ability to see the connection between personal troubles and public issues. Unemployment is not just a personal failure. It is a structural problem. Divorce is not just a private matter. It reflects changing social norms. The sociological imagination transforms how you see the world. It shows that your life is shaped by forces larger than yourself. This is not determinism. It is understanding. And understanding is the first step to change.',
            },
            {
              heading: 'The mistake: sociology is just common sense',
              body:
                'The common mistake is to think that sociology is just common sense. It is not. Common sense is often wrong. Sociology provides systematic, evidence-based understanding of social phenomena. A second mistake is to confuse sociology with psychology. Psychology studies individuals. Sociology studies groups and societies. A third mistake is to assume that sociology is political. It can be, but the discipline itself is a science. Its findings can be used by any political position. The value of sociology is not in its politics but in its ability to reveal how society works.',
            },
            {
              heading: 'What is still argued',
              body:
                'The deepest dispute is about structure versus agency. Do social structures determine individual behaviour, or do individuals have free will? The debate is not settled. A second dispute is about the role of sociology in society. Should sociologists be neutral observers, or should they be advocates for social change? The debate divides the discipline. A third dispute is about the future of sociology. Is it a science or an interpretive discipline? The answer affects how sociologists conduct research and how their findings are used.',
        },
      ],
          connections: [
            'Economics explains how markets and incentives shape social outcomes.',
            'Psychology explains individual behaviour that sociology aggregates.',
            'Political science explains how power and institutions shape society.',
            'History explains how societies change over time.',
          ],
          uncertainty:
            'How to balance structure and agency, how to measure social capital, and how to address inequality are all open questions.',
          career:
            'Social work, policy, research, HR, community development and journalism all depend on this material.',
          sources: [
            {
              label: 'Wikipedia, Sociology',
              url: 'https://en.wikipedia.org/wiki/Sociology',
            },
            {
              label: 'Wikipedia, Social structure',
              url: 'https://en.wikipedia.org/wiki/Social_structure',
            },
            {
              label: 'Wikipedia, Social stratification',
              url: 'https://en.wikipedia.org/wiki/Social_stratification',
            },
            {
              label: 'Wikipedia, Intersectionality',
              url: 'https://en.wikipedia.org/wiki/Intersectionality',
            },
          ],
        },
      ],
    },
  ],
};

SOCIOLOGY_CURRICULUM.modules.push(SOCIOLOGY_SURVEILLANCE);
SOCIOLOGY_CURRICULUM.modules.push(SOCIOLOGY_CASTE);
SOCIOLOGY_CURRICULUM.modules.push(SOCIOLOGY_MORAL_PANIC);
SOCIOLOGY_CURRICULUM.modules.push(SOCIOLOGY_CITIES);
SOCIOLOGY_CURRICULUM.modules.push(SOCIOLOGY_GOSSIP);
SOCIOLOGY_CURRICULUM.modules.push(SOCIOLOGY_MONEY);
SOCIOLOGY_CURRICULUM.modules.push(SOCIOLOGY_TRUST);
SOCIOLOGY_CURRICULUM.modules.push(SOCIOLOGY_STIGMA);
SOCIOLOGY_CURRICULUM.modules.push(SOCIOLOGY_BUREAUCRACY);