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
  nadFunction: source('https://doi.org/10.1002/jcsm.13799', 'Prokopidis and colleagues · NR and NMN systematic review, 2025', 'Prokopidis и съавтори · Систематичен преглед на NR и NMN, 2025 г.'),
  teaCohort: source('https://pubmed.ncbi.nlm.nih.gov/16968850/', 'Kuriyama and colleagues · Ohsaki cohort, 2006', 'Kuriyama и съавтори · Кохортно проучване Ohsaki, 2006 г.'),
  teaSafety: source('https://www.nccih.nih.gov/health/green-tea', 'NCCIH · Green tea and extract safety', 'NCCIH · Безопасност на зеления чай и екстрактите'),
  resveratrol: source('https://pubmed.ncbi.nlm.nih.gov/38433010/', 'Systematic review · Resveratrol trials in older adults, 2024', 'Систематичен преглед · Изпитвания с ресвератрол при хора в напреднала възраст, 2024 г.'),
  vitaminA: source('https://ods.od.nih.gov/factsheets/VitaminA-HealthProfessional/', 'NIH · Vitamin A and supplement safety', 'NIH · Витамин A и безопасност на добавките'),
  flu: source('https://www.cdc.gov/flu/treatment/', 'CDC · Flu treatment and when to seek care', 'CDC · Лечение на грипа и кога да потърсите лекар'),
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
    sourceIds: ['nr', 'nadFunction'],
    en: {
      title: 'Can NAD⁺ precursors help you stay strong?',
      summary: 'Raising a molecule measured in blood and improving physical function are different outcomes.',
      findings: 'NAD⁺ helps cells convert nutrients into energy. A short randomized trial of nicotinamide riboside (NR) in middle-aged and older adults found an increase in blood NAD⁺. A systematic review covering trials of NR and nicotinamide mononucleotide (NMN) found no consistent improvement in muscle strength or physical function. A benefit for human lifespan remains unestablished.',
      action: 'When reading a product claim, check which precursor was tested and whether the study measured the outcome you care about, such as walking ability or strength.',
      safety: 'Short trials provide limited information about long-term safety. Discuss the exact product with a clinician or pharmacist if you are considering it.',
    },
    bg: {
      title: 'Помагат ли прекурсорите на NAD⁺ за запазване на силата?',
      summary: 'Повишаването на нивото на дадена молекула в кръвта и подобряването на физическите способности са различни резултати.',
      findings: 'NAD⁺ участва в процесите, чрез които клетките получават енергия от хранителните вещества. Кратко рандомизирано изпитване с никотинамид рибозид (NR) при хора на средна и напреднала възраст установява повишение на NAD⁺ в кръвта. Систематичен преглед на изпитвания с NR и никотинамид мононуклеотид (NMN) не намира последователно подобрение на мускулната сила или физическите способности. Полза за продължителността на живота при хората остава недоказана.',
      action: 'Когато четете твърдение за продукт, вижте кой прекурсор е изследван и дали учените са измерили резултата, който ви интересува, например способност за ходене или сила.',
      safety: 'Кратките изпитвания дават ограничена информация за безопасността при продължителен прием. Ако обмисляте добавка, обсъдете конкретния продукт с лекар или фармацевт.',
    },
  },
  {
    id: 'green-tea', section: 'research', evidence: 'observational', updatedOn: '2026-12-27',
    sourceIds: ['teaCohort', 'teaSafety'],
    en: {
      title: 'What can green tea tell us about heart health?',
      summary: 'Brewed tea and concentrated extracts have different evidence and safety considerations.',
      findings: 'In the Ohsaki study, adults in Japan who reported drinking more green tea had lower overall and cardiovascular mortality during follow-up. This was an observational study of tea as a drink. Differences in habits or health could partly explain the association. It does not show that extract capsules prolong life.',
      action: 'If you enjoy green tea, consider it an ordinary beverage. Check whether a headline is about brewed tea, an enriched drink or a concentrated extract before applying it to a product.',
      safety: 'Uncommon cases of liver injury have been reported, mostly with extracts in tablets or capsules. Green tea products can also interact with some medicines. Ask a pharmacist about the specific product and your medication list.',
    },
    bg: {
      title: 'Какво показват данните за зеления чай и здравето на сърцето?',
      summary: 'За чая като напитка и концентрираните екстракти има различни данни за ефектите и безопасността.',
      findings: 'В проучването Ohsaki при възрастни в Япония хората, които съобщават, че пият повече зелен чай, имат по-ниска обща и сърдечносъдова смъртност през периода на проследяване. Проучването е наблюдателно и разглежда чая като напитка. Разлики в навиците или здравето могат отчасти да обяснят връзката. Проучването не показва, че капсулите с екстракт удължават живота.',
      action: 'Ако обичате зелен чай, приемайте го като обикновена напитка. Когато четете за даден ефект, проверете дали изследването е за запарен чай, обогатена напитка или концентриран екстракт.',
      safety: 'Има редки съобщения за увреждане на черния дроб, предимно при екстракти в таблетки или капсули. Продукти със зелен чай могат да взаимодействат и с някои лекарства. Обсъдете конкретния продукт и лекарствата си с фармацевт.',
    },
  },
  {
    id: 'resveratrol', section: 'research', evidence: 'human', updatedOn: '2026-12-27',
    sourceIds: ['resveratrol'],
    en: {
      title: 'Could resveratrol support thinking skills as we age?',
      summary: 'Human studies report mixed results for specific health measures. A lifespan benefit has yet to be demonstrated.',
      findings: 'A review of randomized trials in older adults found some promising signals on cognitive measures in specific groups. In the reviewed trials among older adults with diabetes or peripheral artery disease, resveratrol was no more effective than placebo. The trials studied those health measures and conditions, rather than how long people lived.',
      action: 'Ask which outcome a claim refers to and whether the study included people like you. A short-term change on a test is a starting point for research.',
      safety: 'The available studies provide limited guidance about long-term use. If you are considering a supplement, show the product and your medication list to a clinician or pharmacist.',
    },
    bg: {
      title: 'Може ли ресвератролът да подпомогне мисловните способности с възрастта?',
      summary: 'Изследванията при хора дават смесени резултати за конкретни здравни показатели. Полза за продължителността на живота все още не е доказана.',
      findings: 'Преглед на рандомизирани изпитвания при хора в напреднала възраст отчита някои обещаващи резултати за познавателните способности в отделни групи. В разгледаните изпитвания при възрастни хора с диабет или периферна артериална болест ресвератролът не показва предимство пред плацебо. Изпитванията проследяват тези състояния и здравни показатели, а не продължителността на живота.',
      action: 'Проверете за какъв резултат се отнася твърдението и дали участниците имат сходни характеристики с вашите. Краткосрочна промяна в резултат от тест е отправна точка за допълнителни изследвания.',
      safety: 'Наличните изследвания дават ограничена информация за продължителна употреба. Ако обмисляте добавка, покажете конкретния продукт и списъка с лекарствата си на лекар или фармацевт.',
    },
  },
  {
    id: 'vitamin-a-flu', section: 'research', evidence: 'safety', updatedOn: '2026-12-27',
    sourceIds: ['vitaminA', 'flu'],
    en: {
      title: 'Does vitamin A help when the flu starts?',
      summary: 'Vitamin A supports normal immunity. Taking extra vitamin A when flu symptoms begin has no established benefit.',
      findings: 'Adequate vitamin A intake supports normal immune function. This does not establish that starting a supplement speeds recovery from influenza. For people at higher risk of flu complications, clinical guidance recommends prompt assessment and early antiviral treatment when indicated.',
      action: 'If you develop flu symptoms and are at higher risk of complications, contact a healthcare professional promptly about treatment options.',
      safety: 'Too much preformed vitamin A can be harmful and carries particular risks during pregnancy. Avoid self-treating flu with high-dose vitamin A.',
    },
    bg: {
      title: 'Помага ли витамин A при първи признаци на грип?',
      summary: 'Витамин A подпомага нормалната функция на имунната система. Допълнителният прием при първи симптоми на грип няма установена полза.',
      findings: 'Достатъчният прием на витамин A е важен за нормалната имунна функция. От това не следва, че започването на добавка ускорява възстановяването от грип. При хора с по-висок риск от усложнения клиничните насоки препоръчват бърза консултация и ранно антивирусно лечение, когато е показано.',
      action: 'Ако имате симптоми на грип и сте с повишен риск от усложнения, потърсете навреме медицински специалист, за да обсъдите възможностите за лечение.',
      safety: 'Прекомерният прием на предварително формиран витамин A (например ретинол) може да е вреден и крие особени рискове при бременност. Избягвайте самолечение на грип с високи дози витамин A.',
    },
  },
];
