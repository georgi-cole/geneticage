import {references} from '../evidence.mjs';

const existingUrl = id => references.find(reference => reference.id === id).url;
const source = (url, en, bg) => ({url, label: {en, bg}});

export const sources = {
  activity: source(existingUrl('activity'), 'WHO · Physical activity recommendations', 'СЗО · Препоръки за физическа активност'),
  activityStart: source('https://www.cdc.gov/physical-activity-basics/guidelines/adults.html', 'CDC · Physical activity for adults', 'CDC · Физическа активност при възрастни'),
  diet: source(existingUrl('diet'), 'WHO · Healthy diet', 'СЗО · Здравословно хранене'),
  sleep: source(existingUrl('sleep'), 'CDC · Sleep duration and quality', 'CDC · Продължителност и качество на съня'),
  quitting: source('https://www.cdc.gov/tobacco/campaign/tips/quit-smoking/index.html', 'CDC · How to quit smoking', 'CDC · Как да откажете цигарите'),
  quitBenefits: source('https://www.cdc.gov/tobacco/about/benefits-of-quitting.html', 'CDC · Health benefits of quitting smoking', 'CDC · Ползи за здравето от отказването на цигарите'),
  vitaminCPrimate: source('https://doi.org/10.1016/j.stem.2026.06.006', 'Ye and colleagues · Cell Stem Cell, 2026', 'Ye и съавтори · Cell Stem Cell, 2026 г.'),
  vitaminCAgeEstimates: source('https://english.cas.ac.cn/newsroom/research-news/202607/t20260721_1178724.shtml', 'Chinese Academy of Sciences · The two marrow age estimates', 'Китайска академия на науките · Двете оценки за възрастта на костния мозък'),
  vitaminC: source('https://ods.od.nih.gov/factsheets/VitaminC-HealthProfessional/', 'NIH · Vitamin C and food sources', 'NIH · Витамин C и хранителни източници'),
  nr: source('https://doi.org/10.1038/s41467-018-03421-7', 'Martens and colleagues · Randomized NR trial, 2018', 'Martens и съавтори · Рандомизирано изпитване с NR, 2018 г.'),
  nrWalking: source('https://doi.org/10.1038/s41467-024-49092-5', 'McDermott and colleagues · NICE walking trial, 2024', 'McDermott и съавтори · Изпитване NICE за способността за ходене, 2024 г.'),
  nadFunction: source('https://doi.org/10.1002/jcsm.13799', 'Prokopidis and colleagues · NR and NMN systematic review, 2025', 'Prokopidis и съавтори · Систематичен преглед на NR и NMN, 2025 г.'),
  teaCohort: source('https://pubmed.ncbi.nlm.nih.gov/16968850/', 'Kuriyama and colleagues · Ohsaki cohort, 2006', 'Kuriyama и съавтори · Кохортно проучване Ohsaki, 2006 г.'),
  teaLDL: source('https://pubmed.ncbi.nlm.nih.gov/27806972/', 'Samavat and colleagues · Minnesota Green Tea Trial, cholesterol results', 'Samavat и съавтори · Изпитване в Минесота, резултати за холестерола'),
  teaLiver: source('https://pubmed.ncbi.nlm.nih.gov/26051348/', 'Dostal and colleagues · Minnesota Green Tea Trial, safety results', 'Dostal и съавтори · Изпитване в Минесота, резултати за безопасността'),
  teaMechanism: source('https://doi.org/10.1093/bbb/zbag167', 'Bioscience, Biotechnology, and Biochemistry · How plant compounds affect cholesterol', 'Bioscience, Biotechnology, and Biochemistry · Как растителните съединения влияят на холестерола'),
  teaSafety: source('https://www.nccih.nih.gov/health/green-tea', 'NCCIH · Green tea and extract safety', 'NCCIH · Безопасност на зеления чай и екстрактите'),
  resveratrolTrial: source('https://pubmed.ncbi.nlm.nih.gov/32900519/', 'Thaung Zaw and colleagues · Two-year resveratrol trial, 2021', 'Thaung Zaw и съавтори · Двугодишно изпитване с ресвератрол, 2021 г.'),
  resveratrolReview: source('https://pubmed.ncbi.nlm.nih.gov/40771919/', 'Systematic review · Resveratrol after menopause, 2025', 'Систематичен преглед · Ресвератрол след менопаузата, 2025 г.'),
  resveratrolSafety: source('https://medlineplus.gov/druginfo/natural/307.html', 'MedlinePlus · Resveratrol and medicine interactions', 'MedlinePlus · Взаимодействия на ресвератрола с лекарства'),
  vitaminARespiratory: source('https://www.cochrane.org/evidence/CD015306_oral-vitamin-supplements-prevent-acute-upper-respiratory-tract-infections-children-seven-years-age', 'Cochrane · Vitamin A and upper airway infections in children, 2024', 'Cochrane · Витамин A и инфекции на горните дихателни пътища при деца, 2024 г.'),
  vitaminA: source('https://ods.od.nih.gov/factsheets/VitaminA-HealthProfessional/', 'NIH · Vitamin A and supplement safety', 'NIH · Витамин A и безопасност на добавките'),
  flu: source('https://www.cdc.gov/flu/treatment/antiviral-drugs.html', 'CDC · Flu antiviral treatment and timing', 'CDC · Антивирусно лечение на грипа и кога да започне'),
};

export const featuredArticleIds = {research: 'vitamin-c', guides: 'movement'};

// Keep each language together so an editor can review a complete article.
export const articles = [
  {
    id: 'movement', section: 'guides', evidence: 'guideline', updatedOn: '2026-12-27',
    sourceIds: ['activity', 'activityStart'],
    en: {
      title: 'Build movement and strength',
      summary: 'Start with an activity you can repeat and make room for strength as well as aerobic movement.',
      findings: 'Regular physical activity supports heart health and helps preserve the strength needed for everyday tasks. For most adults, public health guidance recommends at least 150 minutes of moderate activity a week and muscle-strengthening activity on at least two days. Smaller amounts still offer benefits.',
      action: 'Pick something you can fit into your week, such as a short walk after lunch or movement you can do seated. Start with a manageable amount and build up gradually.',
      safety: 'If pain, a long-term condition or recovery is limiting movement, ask a healthcare professional which activities and intensity suit you.',
    },
    bg: {
      title: 'Движение и упражнения за сила',
      summary: 'Започнете с движение, което можете да повтаряте редовно, и постепенно включете упражнения за сила.',
      findings: 'Редовното движение подпомага здравето на сърцето и помага да запазите силата, необходима за ежедневните дейности. За повечето възрастни общите препоръки са поне 150 минути умерено натоварване седмично и упражнения за сила поне два дни. Дори по-малко движение има полза.',
      action: 'Изберете нещо, за което имате време през седмицата, например кратка разходка след обяд или упражнения в седнало положение. Започнете с поносима за вас активност и увеличавайте натоварването постепенно.',
      safety: 'Ако болка, хронично заболяване или възстановяване ограничават движението ви, обсъдете с медицински специалист подходящите упражнения и натоварване.',
    },
  },
  {
    id: 'food', section: 'guides', evidence: 'guideline', updatedOn: '2026-12-27',
    sourceIds: ['diet'],
    en: {
      title: 'Make one lasting food change',
      summary: 'Build meals around a variety of vegetables, fruit, legumes and whole grains.',
      findings: 'WHO guidance emphasizes dietary variety and foods that supply fibre, including beans, lentils, fruit, vegetables and whole grains. The overall eating pattern matters for health.',
      action: 'Choose a meal you eat often. Add beans or lentils to a soup, add a vegetable side, or try whole-grain bread in a sandwich. Pick a change that works with your budget and tastes.',
      safety: 'If you follow a medically prescribed diet or have a food allergy, use changes that fit that guidance.',
    },
    bg: {
      title: 'Една трайна промяна в храненето',
      summary: 'Включвайте разнообразни зеленчуци, плодове, бобови и пълнозърнести храни.',
      findings: 'СЗО препоръчва разнообразно хранене и храни, богати на фибри, като боб, леща, плодове, зеленчуци и пълнозърнести продукти. За здравето е важно как се храните като цяло.',
      action: 'Изберете ястие, което често приготвяте. Добавете боб или леща към супата, поднесете зеленчукова гарнитура или опитайте сандвич с пълнозърнест хляб. Изберете промяна според вкуса и бюджета си.',
      safety: 'Ако имате хранителна алергия или спазвате режим по лекарско предписание, съобразете промяната с тези ограничения.',
    },
  },
  {
    id: 'sleep', section: 'guides', evidence: 'guideline', updatedOn: '2026-12-27',
    sourceIds: ['sleep'],
    en: {
      title: 'Protect time for sleep',
      summary: 'Pay attention to how long you sleep, how well you sleep and how you feel the next day.',
      findings: 'Sleep guidance for adults varies with age. For adults aged 18–60, the CDC recommends at least seven hours. Repeated waking or regularly feeling sleepy despite enough time in bed can be a sign of poor sleep quality.',
      action: 'Try getting up around the same time most days for a week. Keep a brief note of when you slept and how rested you felt in the morning.',
      safety: 'Discuss persistent sleep problems, daytime sleepiness or pauses in breathing during sleep with a healthcare professional.',
    },
    bg: {
      title: 'Осигурете си време за сън',
      summary: 'Обърнете внимание колко дълго спите, как спите и как се чувствате на следващия ден.',
      findings: 'Препоръките за сън при възрастни зависят от възрастта. CDC препоръчва поне седем часа за хора между 18 и 60 години. Честото събуждане или редовната сънливост въпреки достатъчното време в леглото може да е признак за лошо качество на съня.',
      action: 'За една седмица опитайте да ставате приблизително по едно и също време през повечето дни. Записвайте накратко кога сте спали и доколко отпочинали се чувствате сутрин.',
      safety: 'Обсъдете с медицински специалист трайни проблеми със съня, сънливост през деня или паузи в дишането по време на сън.',
    },
  },
  {
    id: 'quit-smoking', section: 'guides', evidence: 'guideline', updatedOn: '2026-12-27',
    sourceIds: ['quitting', 'quitBenefits'],
    en: {
      title: 'Get support to quit smoking',
      summary: 'Quitting reduces the risk of heart disease, cancer and lung disease, including for people who have smoked for years.',
      findings: 'Health benefits begin after quitting and grow over time. Counseling and approved quit-smoking medicines can help. Using both gives many adults who smoke the best chance of quitting.',
      action: 'If you smoke and want to quit, choose one person or service to contact this week. Ask your GP or pharmacist about local quit support and which options fit your situation.',
      safety: 'Discuss medicines with a healthcare professional, especially if you are pregnant, breastfeeding or taking other medicines.',
    },
    bg: {
      title: 'Потърсете подкрепа за отказване от цигарите',
      summary: 'Отказването намалява риска от сърдечни и белодробни заболявания и рак, включително при хора, които пушат от години.',
      findings: 'Ползите започват след отказването и нарастват с времето. Консултациите и одобрените лекарства за отказване от тютюнопушене могат да помогнат. Комбинацията от тях дава най-добър шанс за отказване на много възрастни пушачи.',
      action: 'Ако пушите и искате да спрете, изберете към кого да се обърнете тази седмица. Попитайте личния си лекар или фармацевт каква подкрепа е достъпна и кои възможности са подходящи за вас.',
      safety: 'Обсъдете лекарствата с медицински специалист, особено ако сте бременна, кърмите или приемате други лекарства.',
    },
  },
  {
    id: 'vitamin-c', section: 'research', evidence: 'primate', updatedOn: '2026-12-27',
    sourceIds: ['vitaminCPrimate', 'vitaminCAgeEstimates', 'vitaminC'],
    study: {
      findingsTitle: {en: 'How much younger did the marrow look?', bg: 'Колко по-млад изглежда костният мозък?'},
      preview: {
        label: {en: '40-month primate study', bg: '40-месечно проучване при примати'},
        summary: {
          en: 'Two lab tests estimated the marrow was about 3½ to 4 years younger.',
          bg: 'Според два лабораторни теста костният мозък изглежда с около 3,5 до 4 години по-млад.',
        },
      },
      measures: [
        {
          value: {en: '≈4 years', bg: '≈4 години'},
          label: {en: 'Younger based on gene activity', bg: 'По-млад според активността на гените'},
        },
        {
          value: {en: '≈3½ years', bg: '≈3,5 години'},
          label: {en: 'Younger based on chemical marks on DNA', bg: 'По-млад според химичните белези по ДНК'},
        },
      ],
      mechanism: [
        {
          title: {en: 'How aging shifts the balance', bg: 'Как възрастта променя баланса'},
          body: {
            en: 'Young bone marrow has a larger pool of starter cells for B and T cells. As the marrow ages, fewer cells take that path and more develop into myeloid cells, which include some of the first responders to an infection. In monkeys given vitamin C, that balance shifted partway back toward the younger pattern.',
            bg: 'В по-младия костен мозък има повече клетки, от които се развиват B- и T-клетки. С възрастта по-малко клетки следват този път, а повече се развиват в миелоидни клетки. Сред тях са едни от първите клетки, които реагират при инфекция. При маймуните с прием на витамин C балансът частично се доближава до този при по-младите животни.',
          },
        },
        {
          title: {en: 'The clue they tested in human cells', bg: 'Какво провериха в човешки клетки'},
          body: {
            en: 'The researchers picked up a change in a protein called progranulin, which helps cells send signals. They added the protein to human blood-forming cells and T cells in the lab. Some of the same changes appeared, including less damage from cell stress. That makes progranulin a lead for understanding how vitamin C affected the marrow.',
            bg: 'Учените забелязват промяна в програнулина, белтък, който помага на клетките да обменят сигнали. Те добавят белтъка към човешки кръвотворни клетки и T-клетки в лаборатория. Наблюдават някои сходни промени, включително по-малко увреждания от клетъчен стрес. Това дава насока как витамин C може да е повлиял на костния мозък.',
          },
        },
      ],
    },
    en: {
      title: 'Vitamin C made older monkeys’ bone marrow look younger',
      summary: 'The monkeys that got vitamin C had a larger share of the starter cells that can grow into B cells and T cells. Those help the body learn to recognize infections and respond to vaccines.',
      findings: 'Researchers assigned older female monkeys to daily vitamin C or water for 40 months. They took samples from the bone marrow, where new blood cells begin. One lab test estimated cell age from which genes were switched on. The other estimated age from chemical marks on the cells’ DNA.',
      whyItMatters: 'People often respond less strongly to vaccines as they get older. This study gives researchers a specific change to look for in people. A human trial could track those same starter cells and test whether a shift in the marrow leads to better vaccine responses or fewer infections.',
      safety: 'High doses can upset your stomach. Check with a healthcare professional before taking a supplement if you have an iron-overload condition such as haemochromatosis.',
    },
    bg: {
      title: 'След прием на витамин C костният мозък на маймуните изглежда по-млад',
      summary: 'При маймуните, получавали витамин C, по-голям дял от клетките в костния мозък могат да се развият в B- и T-клетки. Те помагат на организма да се научи да разпознава инфекции и да реагира на ваксини.',
      findings: 'Учените разделят по-възрастни женски маймуни на две групи. В продължение на 40 месеца едната група получава витамин C всеки ден, а другата получава вода. Учените вземат проби от костния мозък, където се образуват кръвните клетки. Единият тест оценява възрастта на клетките според това кои гени са активни. Другият използва химичните белези по ДНК.',
      whyItMatters: 'С възрастта хората често реагират по-слабо на ваксини. Проучването посочва конкретна промяна, която учените могат да потърсят при хората. Изпитване може да проследи същите начални клетки и да провери дали промяната в костния мозък води до по-добър отговор на ваксини или до по-малко инфекции.',
      safety: 'Високите дози могат да причинят стомашен дискомфорт. Ако имате заболяване с натрупване на желязо, например хемохроматоза, обсъдете евентуалния прием на добавка с медицински специалист.',
    },
  },
  {
    id: 'nad-precursors', section: 'research', evidence: 'human', updatedOn: '2026-12-27',
    sourceIds: ['nrWalking', 'nr', 'nadFunction'],
    study: {
      preview: {
        label: {en: 'Six-month randomized trial', bg: 'Шестмесечно рандомизирано изпитване'},
        summary: {
          en: 'NR had a 17.6-meter edge in people with narrowed leg arteries.',
          bg: 'При хора със стеснени артерии на краката NR има преднина от 17,6 метра.',
        },
      },
      measures: [
        {
          value: {en: '+17.6 m', bg: '+17,6 м'},
          label: {en: 'Difference in walking distance vs placebo after six months', bg: 'Разлика в изминатото разстояние спрямо плацебо след шест месеца'},
        },
        {
          value: {en: '90 adults', bg: '90 възрастни'},
          label: {en: 'Enrolled with narrowed arteries in their legs', bg: 'Участници със стеснени артерии на краката'},
        },
      ],
      mechanism: [
        {
          title: {en: 'What NR supplies', bg: 'Какво прави NR'},
          body: {
            en: 'Cells turn NR into NAD⁺, a molecule they use to get energy from food. In a separate six-week trial, older and middle-aged adults had more NAD⁺ inside blood cells after taking NR.',
            bg: 'Клетките превръщат NR в NAD⁺, молекула, която им помага да извличат енергия от храната. В отделно шестседмично изпитване при хора на средна и напреднала възраст приемът на NR повишава NAD⁺ в кръвните клетки.',
          },
        },
        {
          title: {en: 'Why the trial focused on the legs', bg: 'Защо учените изследват краката'},
          body: {
            en: 'Narrowed arteries limit how much oxygen reaches the leg muscles during a walk. Researchers wanted to see if supporting how those muscles use energy could help people walk farther. The trial left open whether the walking change came from higher NAD⁺ in the muscles.',
            bg: 'Стеснените артерии ограничават притока на кислород към мускулите на краката при ходене. Учените проверяват дали подпомагането на енергийния обмен в мускулите позволява на хората да изминат по-голямо разстояние. Остава открит въпросът дали промяната се дължи на повече NAD⁺ в мускулите.',
          },
        },
      ],
    },
    en: {
      title: 'An NAD⁺ booster put to the six-minute walk test',
      summary: 'How much farther can you walk in six minutes? In a small trial of people with poor blood flow in the legs, those who took nicotinamide riboside (NR) gained about 7 meters on the test. The placebo group lost about 11.',
      findings: 'Researchers assigned 90 adults with narrowed leg arteries to NR, NR plus resveratrol, or a placebo. After six months, the change in walking distance favored NR alone by 17.6 meters over placebo. The small trial leaves room for a wide range of possible benefits.',
      whyItMatters: 'Poor circulation in the legs can make everyday walks difficult. This trial measured something people can feel in daily life. A larger trial can test whether that lead holds up. A review of NR and NMN trials found no reliable improvement in muscle strength or physical function across older adults overall.',
      safety: 'Short trials provide limited information about long-term safety. Discuss the exact product with a clinician or pharmacist if you are considering it.',
    },
    bg: {
      title: 'Прекурсор на NAD⁺ в шестминутен тест за ходене',
      summary: 'Колко по-далеч можете да стигнете за шест минути? В малко изпитване при хора с нарушено кръвообращение в краката приемалите никотинамид рибозид (NR) изминават около 7 метра повече на теста. Групата с плацебо изминава около 11 метра по-малко.',
      findings: 'Учените разпределят на случаен принцип 90 възрастни със стеснени артерии на краката. Те получават NR, NR с ресвератрол или плацебо. След шест месеца разликата в промяната на разстоянието е 17,6 метра в полза на групата само с NR спрямо плацебо. Малкият брой участници ограничава точността на тази оценка.',
      whyItMatters: 'Нарушеното кръвообращение в краката може да затрудни дори обикновена разходка. Затова учените измерват нещо, което хората могат да усетят в ежедневието си. По-голямо изпитване може да потвърди резултата. Преглед на изпитвания с NR и NMN не установява убедително подобрение в мускулната сила или физическите способности при хората в напреднала възраст като цяло.',
      safety: 'Кратките изпитвания дават ограничена информация за безопасността при продължителен прием. Ако обмисляте добавка, обсъдете конкретния продукт с лекар или фармацевт.',
    },
  },
  {
    id: 'green-tea', section: 'research', evidence: 'human', updatedOn: '2026-12-27',
    sourceIds: ['teaLDL', 'teaLiver', 'teaCohort', 'teaMechanism', 'teaSafety'],
    study: {
      preview: {
        label: {en: 'One-year randomized trial', bg: 'Едногодишно рандомизирано изпитване'},
        summary: {
          en: 'LDL fell by 4.1%. Elevated liver enzymes were also more common.',
          bg: 'LDL спада с 4,1%. Повишените чернодробни ензими също са по-чести.',
        },
      },
      measures: [
        {
          value: {en: '−4.1% LDL', bg: '−4,1% LDL'},
          label: {en: 'Change with green tea extract vs +0.9% with placebo', bg: 'Промяна с екстракта спрямо +0,9% с плацебо'},
        },
        {
          value: {en: '6.7% vs 0.7%', bg: '6,7% срещу 0,7%'},
          label: {en: 'Participants with elevated ALT, a liver enzyme', bg: 'Участнички с повишен ALT, чернодробен ензим'},
        },
      ],
      mechanism: [
        {
          title: {en: 'What’s in the capsule', bg: 'Какво има в капсулата'},
          body: {
            en: 'The extract was rich in catechins, compounds found in tea leaves. Lab studies suggest that catechins such as EGCG can reduce how much cholesterol the gut absorbs. The trial measured blood cholesterol, so it leaves the exact mechanism open.',
            bg: 'Екстрактът е богат на катехини, съединения от чаените листа. Лабораторни изследвания показват, че катехини като EGCG могат да намалят усвояването на холестерол в червата. Изпитването измерва холестерола в кръвта и не установява точния механизъм.',
          },
        },
        {
          title: {en: 'What researchers saw in tea drinkers', bg: 'Какво показват данните за хората, които пият чай'},
          body: {
            en: 'The Ohsaki study tracked more than 40,000 adults in Japan. People who reported drinking more green tea were less likely to die from cardiovascular disease during follow-up. The researchers observed people’s habits, so the role of tea is hard to separate from other differences between the groups.',
            bg: 'Проучването Ohsaki проследява над 40 000 възрастни в Япония. Хората, които съобщават, че пият повече зелен чай, по-рядко умират от сърдечносъдови заболявания през периода на проследяване. Учените наблюдават навиците на участниците и е трудно да отделят ролята на чая от другите разлики между групите.',
          },
        },
      ],
    },
    en: {
      title: 'Green tea extract lowered LDL. What happened to the liver?',
      summary: 'In a year-long trial of women after menopause, LDL cholesterol fell by 4.1% with concentrated green tea extract. The same trial tracked a liver enzyme that rose above normal more often in the extract group.',
      findings: 'The Minnesota trial assigned women to concentrated green tea extract or a placebo. LDL rose by 0.9% in the placebo group. Elevated ALT, one of the enzymes doctors check for liver injury, occurred in 6.7% of the extract group and 0.7% of the placebo group.',
      whyItMatters: 'High LDL can contribute to plaque buildup in arteries. The trial found a modest drop in LDL and had no way to tell whether the capsules prevented heart attacks or strokes. The liver results matter when weighing that small change, especially because the trial used a concentrated extract.',
      safety: 'Liver injury has been reported, mostly with extracts in tablets or capsules. Green tea products can also interact with some medicines. Ask a pharmacist about the specific product and your medication list.',
    },
    bg: {
      title: 'Екстрактът от зелен чай понижава LDL. А какво става с черния дроб?',
      summary: 'В едногодишно изпитване при жени след менопаузата LDL холестеролът спада с 4,1% при прием на концентриран екстракт от зелен чай. В същата група по-често се отчита повишение на един чернодробен ензим над нормата.',
      findings: 'В изпитването в Минесота жените получават на случаен принцип концентриран екстракт от зелен чай или плацебо. При плацебо LDL се повишава с 0,9%. Повишен ALT, един от ензимите, които лекарите следят при съмнение за чернодробно увреждане, се отчита при 6,7% с екстракта и 0,7% с плацебо.',
      whyItMatters: 'Високият LDL може да допринесе за натрупване на плаки в артериите. В изпитването LDL спада умерено, а дали капсулите предпазват от инфаркт или инсулт остава неизвестно. Промяната в чернодробния показател е важна, когато преценяваме този малък спад, особено при концентриран екстракт.',
      safety: 'Има редки съобщения за увреждане на черния дроб, предимно при екстракти в таблетки или капсули. Продукти със зелен чай могат да взаимодействат и с някои лекарства. Обсъдете конкретния продукт и лекарствата си с фармацевт.',
    },
  },
  {
    id: 'resveratrol', section: 'research', evidence: 'human', updatedOn: '2026-12-27',
    sourceIds: ['resveratrolTrial', 'resveratrolReview', 'resveratrolSafety'],
    study: {
      preview: {
        label: {en: 'Two-year randomized trial', bg: 'Двугодишно рандомизирано изпитване'},
        summary: {
          en: 'Blood moved about 8% faster in one brain artery in a trial after menopause.',
          bg: 'При жени след менопаузата кръвта в една мозъчна артерия се движи с около 8% по-бързо.',
        },
      },
      measures: [
        {
          value: {en: '≈8% faster', bg: '≈8% по-бързо'},
          label: {en: 'Speed of blood in the artery at rest vs placebo', bg: 'Скорост на кръвта в артерията в покой спрямо плацебо'},
        },
        {
          value: {en: '125 women', bg: '125 жени'},
          label: {en: 'Took part after menopause', bg: 'Участнички след менопаузата'},
        },
      ],
      mechanism: [
        {
          title: {en: 'How working brain cells get more blood', bg: 'Как активните мозъчни клетки получават повече кръв'},
          body: {
            en: 'When an area of the brain works harder, nearby blood vessels normally widen to deliver more oxygen. In the trial, an ultrasound test picked up a stronger blood-flow response during thinking tasks in the resveratrol period.',
            bg: 'Когато дадена област на мозъка работи по-усилено, близките кръвоносни съдове обикновено се разширяват, за да доставят повече кислород. Ултразвуковото изследване отчита по-силна реакция на кръвотока при мисловни задачи през периода с ресвератрол.',
          },
        },
        {
          title: {en: 'What the ultrasound measured', bg: 'Какво измерва ултразвукът'},
          body: {
            en: 'The ultrasound tracks how fast blood moves through a major artery in the brain. That gives researchers a window into how the vessels react. The speed reading alone leaves open how much blood reached individual regions of the brain.',
            bg: 'Ултразвукът проследява колко бързо се движи кръвта през една от основните мозъчни артерии. Това помага на учените да видят как реагират кръвоносните съдове. Само по скоростта не може да се определи колко кръв достига до отделните части на мозъка.',
          },
        },
      ],
    },
    en: {
      title: 'Resveratrol sped up blood flow in a key brain artery',
      summary: 'In a trial of women after menopause, blood moved about 8% faster through a major brain artery at rest while they took resveratrol. Their combined score on thinking tests also rose slightly.',
      findings: 'The trial enrolled 125 women after menopause. Each was assigned to a year of resveratrol and a year of placebo in random order. Researchers compared the women’s ultrasound readings and performance on thinking tests across the two periods.',
      whyItMatters: 'Brain cells rely on blood vessels to deliver extra oxygen when they work harder. The results give researchers a reason to test whether that response helps preserve everyday thinking skills. A later review of trials after menopause found no clear benefit on memory or thinking tests overall. Whether resveratrol reduces dementia risk remains unknown.',
      safety: 'Resveratrol may increase bleeding risk when taken with medicines that slow clotting, such as warfarin. Ask a pharmacist or clinician to check for interactions before taking it.',
    },
    bg: {
      title: 'Ресвератролът ускори кръвотока в ключова мозъчна артерия',
      summary: 'В изпитване при жени след менопаузата кръвта преминава с около 8% по-бързо през една от основните мозъчни артерии в покой през периода с ресвератрол. Общият резултат на тестовете за мисловни способности също леко се повишава.',
      findings: 'Изпитването включва 125 жени след менопаузата. За всяка участничка се определя на случаен принцип в кой ред да премине през една година с ресвератрол и една година с плацебо. Учените сравняват ултразвуковите измервания и резултатите от мисловните тестове през двата периода.',
      whyItMatters: 'Когато мозъчните клетки работят по-усилено, те разчитат на кръвоносните съдове да им доставят повече кислород. Резултатът дава основание да се провери дали тази реакция помага да запазим мисловните си способности в ежедневието. По-късен преглед на изпитвания при жени след менопаузата не намира убедителна обща полза за паметта или мисловните способности. Остава неизвестно дали ресвератролът намалява риска от деменция.',
      safety: 'Ресвератролът може да увеличи риска от кървене при прием с лекарства, които забавят съсирването, като варфарин. Лекар или фармацевт може да провери за взаимодействия преди прием.',
    },
  },
  {
    id: 'vitamin-a-flu', section: 'research', evidence: 'safety', updatedOn: '2026-12-27',
    sourceIds: ['vitaminARespiratory', 'flu', 'vitaminA'],
    study: {
      preview: {
        label: {en: 'Cochrane review and flu guidance', bg: 'Преглед на Cochrane и насоки за грип'},
        summary: {
          en: 'Trials in children found no clear drop in upper airway infections.',
          bg: 'Изпитвания при деца не откриват ясен спад на инфекциите на горните дихателни пътища.',
        },
      },
      measures: [
        {
          value: {en: '22,668', bg: '22 668'},
          label: {en: 'Children in three pooled prevention trials', bg: 'Деца в три изпитвания за профилактика'},
        },
        {
          value: {en: 'No clear drop', bg: 'Без ясен спад'},
          label: {en: 'In upper airway infections over two weeks', bg: 'На инфекциите на горните дихателни пътища за две седмици'},
        },
      ],
      mechanism: [
        {
          title: {en: 'Why the idea sounds plausible', bg: 'Откъде идва идеята'},
          body: {
            en: 'Your body turns vitamin A into retinoic acid. It helps maintain the protective lining in the airways and helps immune cells develop. Correcting a deficiency can matter because those defenses depend on having enough vitamin A.',
            bg: 'Организмът превръща витамин A в ретиноева киселина. Тя помага да се поддържа защитната лигавица на дихателните пътища и участва в развитието на имунните клетки. Коригирането на недостиг е важно, защото за тези защитни функции е нужно достатъчно количество витамин A.',
          },
        },
        {
          title: {en: 'What an early flu treatment does', bg: 'Как действа ранното лечение на грип'},
          body: {
            en: 'Flu antivirals interfere with how the virus multiplies or spreads. Starting early gives the medicine more opportunity to work. A trial of early vitamin A use would need to show shorter illness or fewer complications in people with flu.',
            bg: 'Антивирусните лекарства срещу грип пречат на вируса да се размножава или разпространява. Започнати рано, те имат по-голям шанс да подействат. Изпитване на ранен прием на витамин A би трябвало да покаже по-кратко боледуване или по-малко усложнения при хора с грип.',
          },
        },
      ],
    },
    en: {
      title: 'Vitamin A and the first 48 hours of flu',
      summary: 'Trials in children found no clear drop in upper airway infections with vitamin A. Starting vitamin A at the first signs of flu has no established benefit.',
      findings: 'A Cochrane review pooled three trials with 22,668 children and found similar numbers of upper airway infections over two weeks with and without vitamin A. The evidence was uncertain. These were prevention studies in children, so whether vitamin A speeds recovery from confirmed flu in adults remains unanswered.',
      whyItMatters: 'The first 48 hours matter because prescription flu antivirals work best when started early. If you develop flu symptoms and are at higher risk of complications, contact a healthcare professional promptly. Treatment can still help some people after that window.',
      safety: 'Too much preformed vitamin A, such as retinol, can be harmful and carries particular risks during pregnancy. Avoid self-treating flu with high-dose vitamin A.',
    },
    bg: {
      title: 'Витамин A и първите 48 часа при грип',
      summary: 'Изпитвания при деца не откриват ясен спад на инфекциите на горните дихателни пътища при прием на витамин A. Няма установена полза от започване на приема при първи признаци на грип.',
      findings: 'Преглед на Cochrane обединява три изпитвания с 22 668 деца. За две седмици броят на инфекциите на горните дихателни пътища е сходен при прием на витамин A и при контролите. Сигурността на тези данни е ниска. Изпитванията са за профилактика при деца, затова остава открит въпросът дали витамин A ускорява възстановяването при възрастни с потвърден грип.',
      whyItMatters: 'Първите 48 часа са важни, защото антивирусните лекарства срещу грип действат най-добре, когато приемът започне рано. При симптоми на грип и повишен риск от усложнения потърсете медицински специалист възможно най-скоро. При някои хора лечението може да помогне и след този срок.',
      safety: 'Прекомерният прием на предварително формиран витамин A (например ретинол) може да е вреден и крие особени рискове при бременност. Избягвайте самолечение на грип с високи дози витамин A.',
    },
  },
];
