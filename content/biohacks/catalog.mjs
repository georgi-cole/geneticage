import {references} from '../../public/evidence.mjs';
import {foodStudies} from './food-studies.mjs';
import {lifestyleStudies} from './lifestyle-studies.mjs';
import {supplementStudies} from './supplement-studies.mjs';
import {healthBasics, healthBasicsSources} from './health-basics.mjs';
import {newStudies, newSources} from './new-studies.mjs';
import {episodeStudies, episodeSources} from './episode-studies.mjs';
import {patrickStudies, patrickSources} from './patrick-studies.mjs';

export const freeBiohacks = new Set([
  'vitamin-c', 'nad-precursors', 'creatine-strength',
  'fermented-foods', 'earlier-dinner', 'potassium-salt',
  'balance-training', 'cycling-immune-aging', 'gum-health',
]);

const existingUrl = id => references.find(reference => reference.id === id).url;
const source = (url, en, bg) => ({url, label: {en, bg}});

export const sources = {
  ...healthBasicsSources,
  vitaminCEfsa: source('https://doi.org/10.2903/j.efsa.2013.3418', 'EFSA · Dietary reference values for vitamin C', 'EFSA · Референтен прием на витамин C'),
  vitaminAEfsa: source('https://www.efsa.europa.eu/en/press/news/150305', 'EFSA · Adult dietary reference intakes for vitamin A', 'EFSA · Референтен прием на витамин A при възрастни'),
  teaEuLimit: source('https://eur-lex.europa.eu/eli/reg/2022/2340/oj', 'European Union · EGCG limits for green tea extract', 'Европейски съюз · Ограничения за EGCG в екстракта от зелен чай'),
  creatineCognitionTrial: source('https://pubmed.ncbi.nlm.nih.gov/37968687/', 'Sandkühler and colleagues · Creatine and cognitive performance', 'Sandkühler и съавтори · Креатин и мисловни способности'),
  creatineFiveGramTrial: source('https://pubmed.ncbi.nlm.nih.gov/23053133/', 'Randomized trial · Creatine and everyday movements in older women', 'Рандомизирано изпитване · Креатин и ежедневни движения при по-възрастни жени'),
  creatineCognitionReview: source('https://pubmed.ncbi.nlm.nih.gov/39070254/', 'Xu and colleagues · Creatine and cognition review', 'Xu и съавтори · Преглед за креатина и мисловните способности'),
  creatineEfsa: source('https://doi.org/10.2903/j.efsa.2024.9100', 'EFSA · Assessment of the creatine cognition claim', 'EFSA · Оценка на данните за креатина и мисловните способности'),
  creatineSleepTrial: source('https://pubmed.ncbi.nlm.nih.gov/42075005/', 'Gordji-Nejad and colleagues · Creatine during sleep deprivation', 'Gordji-Nejad и съавтори · Креатин при недоспиване'),
  proteinEfsa: source('https://www.efsa.europa.eu/en/press/news/120209', 'EFSA · Population reference intake for protein', 'EFSA · Референтен прием на протеин'),
  pulseUpdate: source('https://doi.org/10.1161/JAHA.125.046659', 'Journal of the American Heart Association · 2026 review of 38 pulse trials', 'Journal of the American Heart Association · Преглед от 2026 г. на 38 изпитвания с бобови храни'),
  fallsGuideline: source('https://doi.org/10.1093/ageing/afac205', 'World guidelines · Falls prevention for older adults', 'Световни насоки · Предотвратяване на падания при възрастни хора'),
  sunscreenCancerTrial: source('https://pubmed.ncbi.nlm.nih.gov/10475183/', 'Green and colleagues · Daily sunscreen and skin cancer', 'Green и съавтори · Ежедневна слънцезащита и рак на кожата'),
  beetrootReview: source('https://pubmed.ncbi.nlm.nih.gov/39069465/', '2024 review · Beetroot juice and hypertension', 'Преглед от 2024 г. · Сок от цвекло и хипертония'),
  vitaminDEfsa: source('https://doi.org/10.2903/j.efsa.2016.4547', 'EFSA · Dietary reference values for vitamin D', 'EFSA · Референтен прием на витамин D'),
  creatineStrengthUpdate: source('https://pubmed.ncbi.nlm.nih.gov/42712402/', '2026 systematic review · Creatine with resistance training in older adults', 'Систематичен преглед от 2026 г. · Креатин при силови тренировки в по-напреднала възраст'),
  ...newSources,
  ...episodeSources,
  ...patrickSources,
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
  healthyAgingDiet: source('https://doi.org/10.1038/s41591-025-03570-5', 'Nature Medicine · Food patterns and healthy aging over 30 years', 'Nature Medicine · Начини на хранене и здравословно стареене за 30 години'),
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

// Keep each language together so an editor can review a complete article.
export const articles = [
  ...healthBasics,
  {
    id: 'vitamin-c', section: 'research', category: 'supplements', evidence: 'primate', updatedOn: '2026-12-28',
    sourceIds: ['vitaminCPrimate', 'vitaminCAgeEstimates', 'vitaminC', 'vitaminCEfsa'],
    researchProtocol: [
      {
        title: {en: 'Primate study', bg: 'Проучване при примати'},
        body: {
          en: 'Older macaques received 30 mg/kg of vitamin C daily for 40 months. A human dose for this immune-aging effect has yet to be established.',
          bg: 'По-възрастни макаци получават 30 мг/кг витамин C дневно в продължение на 40 месеца. Дозата за подобен ефект върху стареенето на имунитета при хора остава неизвестна.',
        },
        sourceIds: ['vitaminCPrimate'],
      },
      {
        title: {en: 'Adult dietary reference', bg: 'Референтен хранителен прием за възрастни'},
        body: {
          en: 'EFSA’s daily reference intakes from all sources are 95 mg for women and 110 mg for men. Peppers, kiwis and citrus are everyday sources.',
          bg: 'Референтните стойности на EFSA за дневен прием от всички източници са 95 мг за жените и 110 мг за мъжете. Чушки, киви и цитруси са достъпни източници.',
        },
        sourceIds: ['vitaminCEfsa'],
      },
    ],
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
      whyItMatters: 'Your bone marrow supplies the cells that help you respond to vaccines and infections. The primate study found a change in those cells and in lab estimates of marrow age. The next question is whether that translates into better vaccine responses or fewer infections in people.',
      safety: 'High doses can upset your stomach. Check with a healthcare professional before taking a supplement if you have an iron-overload condition such as haemochromatosis.',
    },
    bg: {
      title: 'След прием на витамин C костният мозък на маймуните изглежда по-млад',
      summary: 'При маймуните, получавали витамин C, по-голям дял от клетките в костния мозък могат да се развият в B- и T-клетки. Те помагат на организма да се научи да разпознава инфекции и да реагира на ваксини.',
      findings: 'Учените разделят по-възрастни женски маймуни на две групи. В продължение на 40 месеца едната група получава витамин C всеки ден, а другата получава вода. Учените вземат проби от костния мозък, където се образуват кръвните клетки. Единият тест оценява възрастта на клетките според това кои гени са активни. Другият използва химичните белези по ДНК.',
      whyItMatters: 'Костният мозък произвежда клетките, които ви помагат да реагирате на ваксини и инфекции. Проучването при примати установява промяна в тези клетки и в лабораторните оценки на възрастта на костния мозък. Следващият въпрос е дали това води до по-добър отговор на ваксини или по-малко инфекции при хората.',
      safety: 'Високите дози могат да причинят стомашен дискомфорт. Ако имате заболяване с натрупване на желязо, например хемохроматоза, обсъдете евентуалния прием на добавка с медицински специалист.',
    },
  },
  {
    id: 'nad-precursors', section: 'research', category: 'supplements', evidence: 'human', updatedOn: '2026-12-28',
    sourceIds: ['nrWalking', 'nr', 'nadFunction'],
    researchProtocol: [
      {
        title: {en: 'NR in the walking trial', bg: 'NR в изпитването за ходене'},
        body: {
          en: 'Adults with peripheral artery disease took 1,000 mg of nicotinamide riboside (NR) daily for six months. The evidence does not establish a dose for energy or longevity in healthy adults, and NMN is a different compound.',
          bg: 'Хора с периферна артериална болест приемат 1000 мг никотинамид рибозид (NR) дневно за шест месеца. Липсва установена доза за повече енергия или дълголетие при здрави възрастни, а NMN е различно съединение.',
        },
        sourceIds: ['nrWalking'],
      },
    ],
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
      whyItMatters: 'Walking to the shops or keeping up on a family outing is a real measure of independence. The extra distance was seen in people with poor leg circulation. A review of NR and NMN trials found no reliable improvement in physical function across older adults overall.',
      safety: 'Short trials provide limited information about long-term safety. Discuss the exact product with a clinician or pharmacist if you are considering it.',
    },
    bg: {
      title: 'Прекурсор на NAD⁺ в шестминутен тест за ходене',
      summary: 'Колко по-далеч можете да стигнете за шест минути? В малко изпитване при хора с нарушено кръвообращение в краката приемалите никотинамид рибозид (NR) изминават около 7 метра повече на теста. Групата с плацебо изминава около 11 метра по-малко.',
      findings: 'Учените разпределят на случаен принцип 90 възрастни със стеснени артерии на краката. Те получават NR, NR с ресвератрол или плацебо. След шест месеца разликата в промяната на разстоянието е 17,6 метра в полза на групата само с NR спрямо плацебо. Малкият брой участници ограничава точността на тази оценка.',
      whyItMatters: 'Да стигнете пеша до магазина или да вървите в крак със семейството си е част от самостоятелността. По-дългото разстояние е отчетено при хора с нарушено кръвообращение в краката. Преглед на изпитвания с NR и NMN не намира убедително подобрение във физическите способности при хората в напреднала възраст като цяло.',
      safety: 'Кратките изпитвания дават ограничена информация за безопасността при продължителен прием. Ако обмисляте добавка, обсъдете конкретния продукт с лекар или фармацевт.',
    },
  },
  ...supplementStudies,
  {
    id: 'green-tea', section: 'research', category: 'supplements', evidence: 'human', updatedOn: '2026-12-28',
    sourceIds: ['teaLDL', 'teaLiver', 'teaCohort', 'teaMechanism', 'teaSafety', 'teaEuLimit'],
    researchProtocol: [
      {
        title: {en: 'Concentrated extract in the trial', bg: 'Концентриран екстракт в изпитването'},
        body: {
          en: 'The capsules provided 843 mg of EGCG daily for one year. That amount exceeds the EU limit for a daily portion of green tea extract. A safe, effective dose for healthy aging has not been established. Brewed tea is a different exposure.',
          bg: 'Капсулите осигуряват 843 мг EGCG дневно за една година. Това количество надхвърля ограничението на ЕС за дневна порция екстракт от зелен чай. Безопасна и ефективна доза за здравословно стареене не е установена. Запареният чай е различен по състав и концентрация.',
        },
        sourceIds: ['teaLDL', 'teaEuLimit'],
      },
    ],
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
      whyItMatters: 'Lower LDL can mean less pressure on your arteries over the years. In this trial the change was modest, and more people taking the extract showed a liver injury marker. Heart attack and stroke outcomes remain unproven for these capsules.',
      safety: 'Liver injury has been reported, mostly with extracts in tablets or capsules. Green tea products can also interact with some medicines. Ask a pharmacist about the specific product and your medication list.',
    },
    bg: {
      title: 'Екстрактът от зелен чай понижава LDL. А какво става с черния дроб?',
      summary: 'В едногодишно изпитване при жени след менопаузата LDL холестеролът спада с 4,1% при прием на концентриран екстракт от зелен чай. В същата група по-често се отчита повишение на един чернодробен ензим над нормата.',
      findings: 'В изпитването в Минесота жените получават на случаен принцип концентриран екстракт от зелен чай или плацебо. При плацебо LDL се повишава с 0,9%. Повишен ALT, един от ензимите, които лекарите следят при съмнение за чернодробно увреждане, се отчита при 6,7% с екстракта и 0,7% с плацебо.',
      whyItMatters: 'По-ниският LDL може да намали риска за артериите с годините. В това изпитване спадът е умерен, а при повече хора, приемали екстракта, се повишава показател за чернодробно увреждане. Ползата на капсулите срещу инфаркт или инсулт остава недоказана.',
      safety: 'Има редки съобщения за увреждане на черния дроб, предимно при екстракти в таблетки или капсули. Продукти със зелен чай могат да взаимодействат и с някои лекарства. Обсъдете конкретния продукт и лекарствата си с фармацевт.',
    },
  },
  {
    id: 'resveratrol', section: 'research', category: 'supplements', evidence: 'human', updatedOn: '2026-12-28',
    sourceIds: ['resveratrolTrial', 'resveratrolReview', 'resveratrolSafety'],
    researchProtocol: [
      {
        title: {en: 'Trans-resveratrol in RESHAW', bg: 'Транс-ресвератрол в RESHAW'},
        body: {
          en: 'The study tested 75 mg twice a day, or 150 mg daily, for one year per treatment period in women after menopause. A dose for preserving cognition in the general population has not been established.',
          bg: 'При жени след менопаузата изпитването използва 75 мг два пъти дневно, общо 150 мг на ден, по една година за всеки период на прием. Доза за запазване на мисловните способности при хората като цяло не е установена.',
        },
        sourceIds: ['resveratrolTrial'],
      },
    ],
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
      whyItMatters: 'Healthy blood vessels help the brain meet its energy needs when you read, plan or learn. The trial found a difference in blood-flow measurements after menopause. A later review found no clear overall memory or thinking benefit, and dementia prevention remains unproven.',
      safety: 'Resveratrol may increase bleeding risk when taken with medicines that slow clotting, such as warfarin. Ask a pharmacist or clinician to check for interactions before taking it.',
    },
    bg: {
      title: 'Ресвератролът ускори кръвотока в ключова мозъчна артерия',
      summary: 'В изпитване при жени след менопаузата кръвта преминава с около 8% по-бързо през една от основните мозъчни артерии в покой през периода с ресвератрол. Общият резултат на тестовете за мисловни способности също леко се повишава.',
      findings: 'Изпитването включва 125 жени след менопаузата. За всяка участничка се определя на случаен принцип в кой ред да премине през една година с ресвератрол и една година с плацебо. Учените сравняват ултразвуковите измервания и резултатите от мисловните тестове през двата периода.',
      whyItMatters: 'Здравите кръвоносни съдове помагат на мозъка да получава нужната енергия, когато четете, планирате или учите. Изпитването установява промяна в показателите за кръвоток след менопаузата. По-късен преглед не открива убедителна обща полза за паметта или мисленето. Предпазване от деменция остава недоказано.',
      safety: 'Ресвератролът може да увеличи риска от кървене при прием с лекарства, които забавят съсирването, като варфарин. Лекар или фармацевт може да провери за взаимодействия преди прием.',
    },
  },
  {
    id: 'vitamin-a-flu', section: 'research', category: 'supplements', evidence: 'lab', updatedOn: '2026-12-28',
    sourceIds: ['vitaminAAirways', 'vitaminAViralSignal', 'vitaminAImmune', 'vitaminA', 'flu', 'vitaminAEfsa'],
    researchProtocol: [
      {
        title: {en: 'Adult dietary reference', bg: 'Референтен хранителен прием за възрастни'},
        body: {
          en: 'EFSA lists 650 µg retinol equivalents per day for women and 750 µg for men from all sources. These values cover normal nutrition. No clinical vitamin A dose is established for treating flu at symptom onset.',
          bg: 'EFSA посочва дневен прием от всички източници от 650 мкг ретинолови еквиваленти за жените и 750 мкг за мъжете. Тези стойности са за нормално хранене. Няма установена клинична доза витамин A за лечение на грип при първите симптоми.',
        },
        sourceIds: ['vitaminAEfsa'],
      },
    ],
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
      whyItMatters: 'The mucus and tiny hairs in your airways work together to clear particles and microbes. Adequate vitamin A helps maintain that first layer of defense. The speed seen in this experiment came from airway cells grown in a lab. A flu benefit from starting supplements at the first symptoms has yet to be shown.',
      safety: 'Too much preformed vitamin A, such as retinol, can be harmful, especially during pregnancy. If you have flu symptoms and a higher risk of complications, contact a healthcare professional promptly about treatment.',
    },
    bg: {
      title: 'Витамин A и първата линия на защита на дихателните пътища',
      summary: 'Слоят слуз е сред първите прегради, които вдишаният вирус среща. В лабораторно изследване форма на витамин A възстановява способността на човешки клетки от дихателните пътища да образуват слуз.',
      findings: 'Учените отглеждат човешки клетки от дихателните пътища без съединения, сродни на витамин A. Клетките губят способността да образуват слуз. След добавяне на ретиноева киселина, която организмът може да образува от витамин A, клетки, произвеждащи слуз, се появяват отново до 24 часа. До 72 часа те отделят измеримо количество муцин, една от основните съставки на слузта.',
      whyItMatters: 'Слузта и малките реснички в дихателните пътища заедно отстраняват частици и микроорганизми. Достатъчният прием на витамин A подпомага тази първа линия на защита. Бързата реакция в експеримента е наблюдавана при клетки в лаборатория. Полза при грип от прием на добавка при първите симптоми още не е доказана.',
      safety: 'Прекомерният прием на форми на витамин A като ретинол може да е вреден, особено при бременност. При симптоми на грип и повишен риск от усложнения потърсете навреме медицински специалист, за да обсъдите лечението.',
    },
  },
  {
    id: 'fermented-foods', section: 'research', category: 'food', evidence: 'human', updatedOn: '2026-12-28',
    sourceIds: ['fermentedTrial', 'dairySafety', 'spectorInterview'],
    researchProtocol: [
      {
        title: {en: 'Fermented foods in the Stanford trial', bg: 'Ферментирали храни в изпитването на Станфорд'},
        body: {
          en: 'The 10-week trial built toward six servings a day from a mix of foods such as live-culture yogurt, kefir and fermented vegetables. A single serving is easier to fit into meals, but its effect on the same markers was not measured.',
          bg: 'В 10-седмичното изпитване участниците постепенно достигат цел от шест порции дневно от различни храни, например кисело мляко с живи култури, кефир и ферментирали зеленчуци. Една порция се вписва по-лесно в менюто, но ефектът ѝ върху същите показатели не е измерен.',
        },
        sourceIds: ['fermentedTrial'],
      },
    ],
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
      whyItMatters: 'Changing what you eat can change the signals your gut sends to your immune system. This trial found lower levels of several inflammatory proteins and a wider mix of gut microbes. Whether that translates into fewer infections or better long-term health is still open.',
      action: 'If you like and tolerate dairy, try plain live-culture yogurt or kefir with a meal. The trial studied a mix of fermented foods consumed regularly at higher intakes.',
      safety: 'Choose products made from pasteurized milk. If your immune system is severely weakened, ask your care team which fermented foods are appropriate for you.',
    },
    bg: {
      title: '19 показателя за възпаление спаднаха при хранене с повече ферментирали храни',
      summary: 'След хранене с повече ферментирали храни участниците в малко изпитване на Станфорд имат по-разнообразни чревни микроби и по-ниски нива на няколко белтъка, свързани с възпаление.',
      findings: 'Учените разпределят възрастни в добро общо здраве в две групи. Едната приема повече ферментирали храни, а другата повече фибри. След десет седмици нивата на 19 белтъка, свързани с възпаление, са по-ниски в групата с ферментирали храни. Основният имунен показател не се променя убедително в нито една от групите.',
      whyItMatters: 'Промяната в храненето може да промени сигналите от червата към имунната система. В изпитването спадат няколко възпалителни белтъка, а чревните микроорганизми стават по-разнообразни. Остава открит въпросът дали това означава по-малко инфекции или по-добро здраве в дългосрочен план.',
      action: 'Ако харесвате и понасяте млечни продукти, опитайте кисело мляко с живи култури или кефир към едно хранене. В изпитването участниците редовно приемат по-големи количества от различни ферментирали храни.',
      safety: 'Избирайте продукти от пастьоризирано мляко. Ако имунната ви система е силно отслабена, обсъдете с лекуващия екип кои ферментирали храни са подходящи за вас.',
    },
  },
  {
    id: 'balance-training', section: 'research', category: 'lifestyle', evidence: 'human', updatedOn: '2026-12-28',
    sourceIds: ['fallReview', 'balanceExercises', 'attiaInterview', 'fallsGuideline'],
    researchProtocol: [
      {
        title: {en: 'Fall-prevention program', bg: 'Програма за предотвратяване на падания'},
        body: {
          en: 'International guidance for older adults recommends balance and functional exercises at least three times a week for at least 12 weeks, tailored to ability and made gradually more challenging. Continued practice helps maintain the effect.',
          bg: 'Международните насоки за хора в напреднала възраст препоръчват упражнения за баланс и ежедневни движения поне три пъти седмично в продължение на поне 12 седмици. Натоварването се съобразява с възможностите и постепенно се увеличава. Продължаването на упражненията помага да се запази ефектът.',
        },
        sourceIds: ['fallsGuideline'],
      },
    ],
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
      whyItMatters: 'Fewer falls can mean fewer injuries and more confidence walking, shopping or getting out on your own. The trials counted actual falls. Programs that train both balance and everyday movement help protect independence as you age.',
      action: 'Start beside a fixed kitchen counter. With your hand on it, try placing one heel just ahead of the other foot’s toes, then switch sides. Build from there with a regular balance and strength program that fits your ability.',
      safety: 'Keep a secure support within reach. If you have fallen recently, feel dizzy, or are unsteady on your feet, ask a physiotherapist or clinician for a tailored plan.',
    },
    bg: {
      title: 'Тренировките за баланс намалиха паданията с близо една четвърт',
      summary: 'В 39 изпитвания хората в напреднала възраст, които тренират баланс и ежедневни движения, падат с 24% по-рядко от участниците в контролните групи. Учените броят действителни падания.',
      findings: 'Прегледът на Cochrane обединява рандомизирани изпитвания с възрастни хора, които живеят в обичайната си среда. Оценката от 24% идва от програми за баланс и движения като пристъпване и пренасяне на тежестта. Програмите се различават, но обикновено изискват редовни упражнения.',
      whyItMatters: 'По-малко падания могат да означават по-малко травми и повече увереност при ходене, пазаруване или самостоятелно излизане. Изпитванията броят действителни падания. Програмите за баланс и ежедневни движения помагат да запазите самостоятелността си с възрастта.',
      action: 'Застанете до стабилен кухненски плот и се подпрете с ръка. Поставете петата на единия крак пред пръстите на другия, после сменете страните. Продължете с редовна програма за сила и баланс, съобразена с възможностите ви.',
      safety: 'Дръжте се за сигурна опора. Ако скоро сте падали, имате замайване или се чувствате нестабилно, потърсете индивидуални насоки от физиотерапевт или медицински специалист.',
    },
  },
  ...foodStudies,
  ...lifestyleStudies,
  ...newStudies,
  ...episodeStudies,
  ...patrickStudies,
];
