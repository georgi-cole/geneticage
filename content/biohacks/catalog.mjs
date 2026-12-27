import {references} from '../../public/evidence.mjs';
import {foodStudies} from './food-studies.mjs';
import {lifestyleStudies} from './lifestyle-studies.mjs';
import {supplementStudies} from './supplement-studies.mjs';
import {newStudies, newSources} from './new-studies.mjs';

export const freeBiohacks = new Set([
  'vitamin-c', 'nad-precursors', 'green-tea',
  'fermented-foods', 'earlier-dinner', 'potassium-salt',
  'balance-training', 'cycling-immune-aging', 'gum-health',
]);

const existingUrl = id => references.find(reference => reference.id === id).url;
const source = (url, en, bg) => ({url, label: {en, bg}});

export const sources = {
  ...newSources,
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
  vitaminAAirways: source('https://pubmed.ncbi.nlm.nih.gov/9870916/', 'Koo and colleagues · Mucus production in human airway cells, 1999', 'Koo и съавтори · Образуване на слуз в човешки клетки от дихателните пътища, 1999 г.'),
  vitaminAViralSignal: source('https://doi.org/10.1371/journal.pone.0022323', 'Soye and colleagues · Retinoic acid and the RIG-I virus sensor, 2011', 'Soye и съавтори · Ретиноева киселина и сензорът за вируси RIG-I, 2011 г.'),
  vitaminAImmune: source('https://ods.od.nih.gov/factsheets/ImmuneFunction-HealthProfessional/', 'NIH · Vitamin A and immune function', 'NIH · Витамин A и имунната функция'),
  vitaminA: source('https://ods.od.nih.gov/factsheets/VitaminA-HealthProfessional/', 'NIH · Vitamin A and supplement safety', 'NIH · Витамин A и безопасност на добавките'),
  flu: source('https://www.cdc.gov/flu/treatment/antiviral-drugs.html', 'CDC · Flu antiviral treatment and timing', 'CDC · Антивирусно лечение на грипа и кога да започне'),
  fermentedTrial: source('https://doi.org/10.1016/j.cell.2021.06.019', 'Wastyk and colleagues · Fermented-food trial, 2021', 'Wastyk и съавтори · Изпитване с ферментирали храни, 2021 г.'),
  dairySafety: source('https://www.cdc.gov/food-safety/foods/weakened-immune-systems.html', 'CDC · Safer food choices for people with weakened immune systems', 'CDC · По-безопасен избор на храни при отслабен имунитет'),
  spectorInterview: source('https://stevenbartlett.com/doac/episodes/tim-spector-gut-brain/', 'Tim Spector · The Diary Of A CEO, fermented foods at 48:07', 'Tim Spector · The Diary Of A CEO, ферментирали храни от 48:07'),
  fallReview: source('https://pubmed.ncbi.nlm.nih.gov/31792067/', 'Sherrington and colleagues · Cochrane review of fall prevention', 'Sherrington и съавтори · Преглед на Cochrane за предотвратяване на падания'),
  balanceExercises: source('https://www.nhs.uk/live-well/exercise/balance-exercises/', 'NHS · Balance exercises at home', 'NHS · Упражнения за баланс у дома'),
  attiaInterview: source('https://stevenbartlett.com/doac/episodes/peter-attia-longevity/', 'Peter Attia · The Diary Of A CEO, falls after 65 at 42:34', 'Peter Attia · The Diary Of A CEO, падания след 65 г. от 42:34'),
  creatineStrengthReview: source('https://pubmed.ncbi.nlm.nih.gov/29138605/', 'Chilibeck and colleagues · Creatine with resistance training', 'Chilibeck и съавтори · Креатин при силови тренировки'),
  creatineSafety: source('https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-HealthProfessional/', 'NIH · Creatine and exercise supplements', 'NIH · Креатин и добавки за физическо натоварване'),
  patrickInterview: source('https://stevenbartlett.com/doac/episodes/rhonda-patrick-longevity/', 'Rhonda Patrick · The Diary Of A CEO, creatine, exercise and sauna', 'Rhonda Patrick · The Diary Of A CEO, креатин, упражнения и сауна'),
  mealTimingReview: source('https://pubmed.ncbi.nlm.nih.gov/41586347/', 'BMJ Medicine · Review of meal timing and metabolic outcomes', 'BMJ Medicine · Преглед на часовете за хранене и метаболитните показатели'),
  mealTimingSafety: source('https://www.niddk.nih.gov/health-information/professionals/diabetes-discoveries-practice/patients-intermittent-fasting', 'NIDDK · Eating windows and type 2 diabetes', 'NIDDK · Периоди за хранене и диабет тип 2'),
  sinclairMeals: source('https://www.lifespanpodcast.com/what-to-eat-when-to-eat-for-longevity/', 'David Sinclair · Lifespan, food and meal timing', 'David Sinclair · Lifespan, избор на храна и часове за хранене'),
  saltStrokeTrial: source('https://pubmed.ncbi.nlm.nih.gov/34459569/', 'Neal and colleagues · Salt Substitute and Stroke Study', 'Neal и съавтори · Изпитване на заместител на солта и риска от инсулт'),
  whoSalt: source('https://www.ncbi.nlm.nih.gov/books/NBK612027/', 'WHO · Lower-sodium salt substitutes and suitability', 'СЗО · Заместители на солта с по-малко натрий и за кого са подходящи'),
  plantDiversityStudy: source('https://doi.org/10.1128/mSystems.00031-18', 'McDonald and colleagues · American Gut microbiome study', 'McDonald и съавтори · Изследване на микробиома American Gut'),
  spectorPlantInterview: source('https://stevenbartlett.com/doac/episodes/tim-spector-gut-brain/', 'Tim Spector · The Diary Of A CEO, plant variety at 30:34', 'Tim Spector · The Diary Of A CEO, разнообразие на растителните храни от 30:34'),
  hallProcessingTrial: source('https://pubmed.ncbi.nlm.nih.gov/31105044/', 'Hall and colleagues · NIH ultra-processed food trial', 'Hall и съавтори · Изпитване на NIH с ултрапреработени храни'),
  processingFollowup: source('https://pubmed.ncbi.nlm.nih.gov/40760353/', 'Dicken and colleagues · Eight-week study of food processing', 'Dicken и съавтори · Осемседмично изпитване за степента на преработка на храната'),
  vanTullekenInterview: source('https://www.youtube.com/watch?v=dzUDhstqXbg', 'Chris van Tulleken · The Diary Of A CEO, ultra-processed food', 'Chris van Tulleken · The Diary Of A CEO, ултрапреработени храни'),
  cyclistImmuneStudy: source('https://pubmed.ncbi.nlm.nih.gov/29517845/', 'Duggal and colleagues · Immune aging in long-time cyclists', 'Duggal и съавтори · Стареене на имунитета при дългогодишни колоездачи'),
  steeleImmunity: source('https://www.sciencefocus.com/the-human-body/immune-system-slow-ageing-process-2', 'Andrew Steele · Exercise and immune aging', 'Andrew Steele · Движение и стареене на имунитета'),
  gumArteryTrial: source('https://doi.org/10.1093/eurheartj/ehaf555', 'European Heart Journal · Gum treatment and carotid artery thickness', 'European Heart Journal · Лечение на венците и дебелина на стената на сънната артерия'),
  gumSafety: source('https://www.nhs.uk/conditions/gum-disease/', 'NHS · Signs of gum disease and dental care', 'NHS · Признаци на заболяване на венците и стоматологични грижи'),
  steeleGums: source('https://geneticsunzipped.com/transcripts/2021/1/28/if-i-could-turn-back-time-andrew-steele', 'Andrew Steele · Genetics Unzipped, dental health and aging', 'Andrew Steele · Genetics Unzipped, здраве на зъбите и стареене'),
  zosterDementiaStudy: source('https://pubmed.ncbi.nlm.nih.gov/40175543/', 'Eyting and colleagues · Welsh shingles vaccine study', 'Eyting и съавтори · Проучване на ваксина срещу херпес зостер в Уелс'),
  zosterDementiaReview: source('https://pubmed.ncbi.nlm.nih.gov/43083809/', 'Systematic review · Shingles vaccination and dementia risk', 'Систематичен преглед · Ваксина срещу херпес зостер и риск от деменция'),
  zosterEma: source('https://www.ema.europa.eu/en/medicines/human/EPAR/shingrix', 'EMA · Shingles vaccination and approved use', 'EMA · Ваксинация срещу херпес зостер и одобрена употреба'),
  salineSprayTrial: source('https://pubmed.ncbi.nlm.nih.gov/39004091/', 'Little and colleagues · Respiratory illness and nasal sprays', 'Little и съавтори · Дихателни инфекции и спрейове за нос'),
  walkAfterMealsTrial: source('https://pubmed.ncbi.nlm.nih.gov/27747394/', 'Reynolds and colleagues · Walking after meals in type 2 diabetes', 'Reynolds и съавтори · Ходене след хранене при диабет тип 2'),
  diabetesExercise: source('https://www.ncbi.nlm.nih.gov/books/NBK279012/', 'Endotext · Physical activity and blood sugar in diabetes', 'Endotext · Физическа активност и кръвна захар при диабет'),
  sunscreenAgingTrial: source('https://pubmed.ncbi.nlm.nih.gov/23732711/', 'Hughes and colleagues · Sunscreen and visible skin aging', 'Hughes и съавтори · Слънцезащита и видимо стареене на кожата'),
  sunscreenGuidance: source('https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/choosing-right-sunscreen', 'American Academy of Dermatology · Choosing sunscreen', 'Американска академия по дерматология · Избор на слънцезащитен продукт'),
  saunaFinnishCohort: source('https://pubmed.ncbi.nlm.nih.gov/25705824/', 'Laukkanen and colleagues · Sauna and cardiovascular mortality', 'Laukkanen и съавтори · Сауна и сърдечносъдова смъртност'),
  heatTrialReview: source('https://pubmed.ncbi.nlm.nih.gov/41049507/', 'Systematic review · Passive heating and cardiometabolic outcomes', 'Систематичен преглед · Пасивно загряване и кардиометаболитни показатели'),
  saunaSafety: source('https://www.harvardhealth.org/heart-health/can-regular-sauna-sessions-support-a-healthy-heart', 'Harvard Health · Sauna and heart safety', 'Harvard Health · Сауна и безопасност за сърцето'),
  caffeineTimingTrial: source('https://pubmed.ncbi.nlm.nih.gov/39377163/', 'Gardiner and colleagues · Caffeine dose, timing and sleep', 'Gardiner и съавтори · Доза и час на прием на кофеин и сън'),
  caffeineSafety: source('https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much', 'FDA · Caffeine intake and safety', 'FDA · Прием на кофеин и безопасност'),
  walkerInterview: source('https://stevenbartlett.com/doac/episodes/matthew-walker-sleep/', 'Matthew Walker · The Diary Of A CEO, sleep and stimulant timing', 'Matthew Walker · The Diary Of A CEO, сън и време на прием на стимуланти'),
  stairExerciseTrial: source('https://pubmed.ncbi.nlm.nih.gov/30649897/', 'Jenkins and colleagues · Stair climbing as short exercise bouts', 'Jenkins и съавтори · Кратки натоварвания с изкачване на стълби'),
};

export const longevityCategories = {
  supplements: {label: 'What you take', icon: 'biohacks'},
  food: {label: 'What you eat', icon: 'leaf'},
  lifestyle: {label: 'What you do', icon: 'pulse'},
};
export const defaultLongevityCategory = 'supplements';
export const featuredGuideId = 'movement';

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
    id: 'vitamin-c', section: 'research', category: 'supplements', evidence: 'primate', updatedOn: '2026-12-27',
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
    id: 'nad-precursors', section: 'research', category: 'supplements', evidence: 'human', updatedOn: '2026-12-27',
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
    id: 'green-tea', section: 'research', category: 'supplements', evidence: 'human', updatedOn: '2026-12-27',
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
    id: 'resveratrol', section: 'research', category: 'supplements', evidence: 'human', updatedOn: '2026-12-27',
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
    id: 'vitamin-a-flu', section: 'research', category: 'supplements', evidence: 'lab', updatedOn: '2026-12-27',
    sourceIds: ['vitaminAAirways', 'vitaminAViralSignal', 'vitaminAImmune', 'vitaminA', 'flu'],
    study: {
      preview: {
        label: {en: 'Lab study of human airway cells', bg: 'Лабораторно изследване на човешки клетки от дихателните пътища'},
        summary: {
          en: 'A form of vitamin A restored mucus production in human airway cells grown in the lab.',
          bg: 'Форма на витамин A възстановява образуването на слуз в човешки дихателни клетки в лаборатория.',
        },
      },
      measures: [
        {
          value: {en: '24 hours', bg: '24 часа'},
          label: {en: 'Until mucus-making cells reappeared in the lab', bg: 'До повторната поява на клетки, които образуват слуз в лабораторията'},
        },
        {
          value: {en: '72 hours', bg: '72 часа'},
          label: {en: 'Until the cells released measurable amounts of mucin', bg: 'До отделянето на измеримо количество муцин'},
        },
      ],
      mechanism: [
        {
          title: {en: 'How the airway lining gets its instructions', bg: 'Как лигавицата получава сигнал да образува слуз'},
          body: {
            en: 'Your body can turn vitamin A into retinoic acid. That molecule helps switch on genes that tell cells how to develop and what to make. In the airway study, those instructions brought back mucins, the proteins that give mucus its sticky, gel-like texture.',
            bg: 'Организмът може да превърне витамин A в ретиноева киселина. Тя помага да се активират гени, които определят как се развиват клетките и какво произвеждат. В изследването това възстановява образуването на муцини, белтъците, които придават на слузта лепкава, гелообразна структура.',
          },
        },
        {
          title: {en: 'The early alarm inside a cell', bg: 'Ранният сигнал за тревога в клетката'},
          body: {
            en: 'RIG-I is a sensor that helps cells detect genetic material from viruses. In a separate measles lab study, cells exposed to retinoic acid made more of this sensor as part of their early antiviral response. That gives vitamin A researchers a second lead beyond the airway lining.',
            bg: 'RIG-I е сензор, който помага на клетките да разпознават генетичен материал от вируси. В отделно лабораторно изследване с вируса на морбили клетките, изложени на ретиноева киселина, произвеждат повече от този сензор като част от ранния си антивирусен отговор. Това насочва учените към още една възможна роля на витамин A освен поддържането на лигавицата.',
          },
        },
      ],
    },
    en: {
      title: 'Vitamin A and your airways’ first line of defense',
      summary: 'One of the first things an inhaled virus meets is a layer of mucus. In a study of human airway cells grown in the lab, a form of vitamin A restored the cells’ ability to make it.',
      findings: 'Researchers grew human airway cells without vitamin A–related compounds. The cells lost their mucus-making features. After researchers added retinoic acid, a form your body can make from vitamin A, mucus-making cells reappeared within 24 hours. By 72 hours the cells were releasing measurable amounts of mucin, a main ingredient in mucus.',
      whyItMatters: 'Mucus catches particles and microbes. Tiny hairs called cilia sweep it out of the airways. This is part of innate immunity, the defense your body has ready before it meets a virus. The study shows why getting enough vitamin A matters for that barrier. The timing measured here comes from cells in a lab.',
      safety: 'Too much preformed vitamin A, such as retinol, can be harmful, especially during pregnancy. If you have flu symptoms and a higher risk of complications, contact a healthcare professional promptly about treatment.',
    },
    bg: {
      title: 'Витамин A и първата линия на защита на дихателните пътища',
      summary: 'Слоят слуз е сред първите прегради, които вдишаният вирус среща. В лабораторно изследване форма на витамин A възстановява способността на човешки клетки от дихателните пътища да образуват слуз.',
      findings: 'Учените отглеждат човешки клетки от дихателните пътища без съединения, сродни на витамин A. Клетките губят способността да образуват слуз. След добавяне на ретиноева киселина, която организмът може да образува от витамин A, клетки, произвеждащи слуз, се появяват отново до 24 часа. До 72 часа те отделят измеримо количество муцин, една от основните съставки на слузта.',
      whyItMatters: 'Слузта улавя частици и микроорганизми. Малки реснички я придвижват навън от дихателните пътища. Това е част от вродения имунитет, защитата, която е в готовност още преди срещата с вирус. Изследването показва защо достатъчното количество витамин A е важно за тази бариера. Посочените срокове са измерени при клетки в лаборатория.',
      safety: 'Прекомерният прием на форми на витамин A като ретинол може да е вреден, особено при бременност. При симптоми на грип и повишен риск от усложнения потърсете навреме медицински специалист, за да обсъдите лечението.',
    },
  },
  {
    id: 'fermented-foods', section: 'research', category: 'food', evidence: 'human', updatedOn: '2026-12-27',
    sourceIds: ['fermentedTrial', 'dairySafety', 'spectorInterview'],
    study: {
      preview: {
        label: {en: 'Stanford randomized diet trial', bg: 'Рандомизирано изпитване на хранителни режими в Станфорд'},
        summary: {
          en: 'In a small trial, gut microbes became more diverse and 19 inflammatory proteins fell.',
          bg: 'В малко изпитване чревните микроби стават по-разнообразни, а нивата на 19 белтъка, свързани с възпаление, спадат.',
        },
      },
      measures: [
        {
          value: {en: '19 proteins', bg: '19 белтъка'},
          label: {en: 'Inflammatory signals that fell in the fermented-food group', bg: 'Показатели за възпаление, които спадат в групата с ферментирали храни'},
        },
        {
          value: {en: '36 adults', bg: '36 възрастни'},
          label: {en: 'Across both diets in the analysis', bg: 'Включени в анализа на двата хранителни режима'},
        },
      ],
      mechanism: [
        {
          title: {en: 'What changes in the gut', bg: 'Какво се променя в червата'},
          body: {
            en: 'During fermentation, microbes transform parts of the food and leave behind compounds that can affect the gut environment. Some of the extra microbes seen in the trial did not appear in the foods the participants ate. That suggests the change involved microbes already living in the gut.',
            bg: 'При ферментацията микробите преработват части от храната и оставят съединения, които могат да повлияят на средата в червата. Част от микробите, появили се в изпитването, не са открити в храните на участниците. Това подсказва, че в промяната участват и микроби, които вече живеят в червата.',
          },
        },
        {
          title: {en: 'What a blood test can tell us', bg: 'Какво показва кръвното изследване'},
          body: {
            en: 'Some of the proteins that fell, including IL-6, help immune cells send inflammatory signals. Measuring those proteins gives researchers a way to see how diet may affect immune activity. The trial leaves open whether the changes help people get sick less often.',
            bg: 'Някои от белтъците, чиито нива спадат, включително IL-6, помагат на имунните клетки да изпращат сигнали при възпаление. Чрез измерването им учените проверяват как храненето може да влияе на имунната активност. Остава открит въпросът дали тези промени водят до по-рядко боледуване.',
          },
        },
      ],
    },
    en: {
      title: '19 inflammation markers fell on a fermented-food diet',
      summary: 'After a diet rich in fermented foods, people in a small Stanford trial had a wider variety of gut microbes and lower levels of several proteins linked to inflammation.',
      findings: 'Researchers assigned generally healthy adults to a diet high in fermented foods or one high in fiber. After ten weeks of dietary changes, 19 inflammatory proteins were lower in the fermented-food group. The study’s main immune score showed no clear change in either group.',
      whyItMatters: 'The gut is a place where food, microbes and immune cells interact daily. The study detected a shift in that relationship through stool and blood tests. Whether the change affects the number of infections or long-term health remains open.',
      action: 'If you like and tolerate dairy, try plain live-culture yogurt or kefir with a meal. The trial studied a mix of fermented foods consumed regularly at higher intakes.',
      safety: 'Choose products made from pasteurized milk. If your immune system is severely weakened, ask your care team which fermented foods are appropriate for you.',
    },
    bg: {
      title: '19 показателя за възпаление спаднаха при хранене с повече ферментирали храни',
      summary: 'След хранене с повече ферментирали храни участниците в малко изпитване на Станфорд имат по-разнообразни чревни микроби и по-ниски нива на няколко белтъка, свързани с възпаление.',
      findings: 'Учените разпределят възрастни в добро общо здраве в две групи. Едната приема повече ферментирали храни, а другата повече фибри. След десет седмици нивата на 19 белтъка, свързани с възпаление, са по-ниски в групата с ферментирали храни. Основният имунен показател не се променя убедително в нито една от групите.',
      whyItMatters: 'В червата храната, микробите и имунните клетки взаимодействат всеки ден. Чрез изследване на кръв и изпражнения учените установяват промяна в това взаимодействие. Остава открит въпросът дали тя влияе на честотата на инфекциите или на здравето в дългосрочен план.',
      action: 'Ако харесвате и понасяте млечни продукти, опитайте кисело мляко с живи култури или кефир към едно хранене. В изпитването участниците редовно приемат по-големи количества от различни ферментирали храни.',
      safety: 'Избирайте продукти от пастьоризирано мляко. Ако имунната ви система е силно отслабена, обсъдете с лекуващия екип кои ферментирали храни са подходящи за вас.',
    },
  },
  {
    id: 'balance-training', section: 'research', category: 'lifestyle', evidence: 'human', updatedOn: '2026-12-27',
    sourceIds: ['fallReview', 'balanceExercises', 'attiaInterview'],
    study: {
      preview: {
        label: {en: 'Cochrane review of fall prevention', bg: 'Преглед на Cochrane за предотвратяване на падания'},
        summary: {
          en: 'Older adults who trained balance and everyday movements fell 24% less often across 39 trials.',
          bg: 'В 39 изпитвания хората в напреднала възраст, които тренират баланс и ежедневни движения, падат с 24% по-рядко.',
        },
      },
      measures: [
        {
          value: {en: '24% fewer', bg: '24% по-малко'},
          label: {en: 'Falls per person over the same amount of time, on average', bg: 'Падания средно на човек за същия период'},
        },
        {
          value: {en: '39 trials', bg: '39 изпитвания'},
          label: {en: 'Contributed to the balance and movement result', bg: 'Включени в анализа на упражненията за баланс и движение'},
        },
      ],
      mechanism: [
        {
          title: {en: 'Balance is a practiced skill', bg: 'Балансът е умение, което се тренира'},
          body: {
            en: 'Your eyes, inner ear and muscles all help you sense how your weight is shifting. Controlled stepping and shifting exercises give you practice making small corrections, like the quick step you need when a foot catches a rug.',
            bg: 'Очите, вътрешното ухо и мускулите ви помагат да усещате как се измества тежестта на тялото. Упражненията с контролирани стъпки и пренасяне на тежестта ви учат да правите малки корекции, например да пристъпите бързо, ако се спънете в килим.',
          },
        },
        {
          title: {en: 'Practice the movements you want to keep', bg: 'Упражнявайте движенията, които искате да запазите'},
          body: {
            en: 'Stepping around an obstacle and getting up from a chair ask different things of your body. Programs in the review trained balance alongside functional movements. They give a better basis for a fall-prevention plan than a single exercise done occasionally.',
            bg: 'Заобикалянето на препятствие и ставането от стол поставят различни задачи пред тялото. Програмите в прегледа съчетават тренировка за баланс с движения от ежедневието. Такова съчетание дава по-добра основа за предотвратяване на падания от едно упражнение, правено от време на време.',
          },
        },
      ],
    },
    en: {
      title: 'Balance training cut falls by nearly a quarter',
      summary: 'Across 39 trials, older adults who practiced balance and everyday movements fell 24% less often than the comparison groups. Researchers counted actual falls.',
      findings: 'The Cochrane review combined randomized trials of older adults living in the community. The 24% estimate came from programs focused on balance and movements such as stepping or transferring weight. The routines varied across trials and generally involved regular practice.',
      whyItMatters: 'A fall can interrupt daily life and make people less confident about walking or going out. Practicing movements that keep you steady gives you something concrete to work on before those tasks become harder.',
      action: 'Start beside a fixed kitchen counter. With your hand on it, try placing one heel just ahead of the other foot’s toes, then switch sides. Build from there with a regular balance and strength program that fits your ability.',
      safety: 'Keep a secure support within reach. If you have fallen recently, feel dizzy, or are unsteady on your feet, ask a physiotherapist or clinician for a tailored plan.',
    },
    bg: {
      title: 'Тренировките за баланс намалиха паданията с близо една четвърт',
      summary: 'В 39 изпитвания хората в напреднала възраст, които тренират баланс и ежедневни движения, падат с 24% по-рядко от участниците в контролните групи. Учените броят действителни падания.',
      findings: 'Прегледът на Cochrane обединява рандомизирани изпитвания с възрастни хора, които живеят в обичайната си среда. Оценката от 24% идва от програми за баланс и движения като пристъпване и пренасяне на тежестта. Програмите се различават, но обикновено изискват редовни упражнения.',
      whyItMatters: 'Едно падане може да наруши ежедневието и да разклати увереността при ходене или излизане навън. Упражненията за стабилност дават възможност да тренирате конкретни движения, преди те да станат по-трудни.',
      action: 'Застанете до стабилен кухненски плот и се подпрете с ръка. Поставете петата на единия крак пред пръстите на другия, после сменете страните. Продължете с редовна програма за сила и баланс, съобразена с възможностите ви.',
      safety: 'Дръжте се за сигурна опора. Ако скоро сте падали, имате замайване или се чувствате нестабилно, потърсете индивидуални насоки от физиотерапевт или медицински специалист.',
    },
  },
  ...supplementStudies,
  ...foodStudies,
  ...lifestyleStudies,
  ...newStudies,
];
