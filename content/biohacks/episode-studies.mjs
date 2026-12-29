const pair = (en, bg) => ({en, bg});
const source = (url, en, bg) => ({url, label: pair(en, bg)});

export const episodeSources = {
  mealOrderTrial: source("https://doi.org/10.1136/bmjdrc-2017-000440", "Shukla et al. · Meal order crossover trial", "Shukla и съавтори · Кръстосано изпитване за реда на хранене"),
  mealOrderReview: source("https://doi.org/10.1136/bmjdrc-2021-002534", "Systematic review · Meal order and HbA1c", "Систематичен преглед · Ред на хранене и HbA1c"),
  combinedTrainingTrial: source("https://doi.org/10.1056/NEJMoa1616338", "Villareal et al. · Aerobic and resistance exercise trial", "Villareal и съавтори · Изпитване на аеробни и силови упражнения"),
  achieveHearing: source("https://pubmed.ncbi.nlm.nih.gov/37478886/", "ACHIEVE · Hearing care and cognition trial", "ACHIEVE · Изпитване на грижата за слуха и познавателните способности"),
  sleepExtensionTrial: source("https://pubmed.ncbi.nlm.nih.gov/35129580/", "Tasali et al. · Sleep extension trial", "Tasali и съавтори · Изпитване на удължаването на съня"),
  sleepTrackingValidation: source("https://doi.org/10.3390/s22166317", "Validation study · Wearables and laboratory sleep measures", "Проучване · Носими устройства и лабораторно измерване на съня"),
  nmnCardiometabolic: source("https://pubmed.ncbi.nlm.nih.gov/42514320/", "Yang et al. · Review of 15 NMN trials", "Yang и съавтори · Преглед на 15 изпитвания с NMN"),
  nmnEuAuthorisation: source("https://eur-lex.europa.eu/eli/reg_impl/2026/2732/oj/eng", "European Union · β-NMN novel food authorisation", "Европейски съюз · Разрешение за β-NMN като нова храна"),
  omega3Vital: source("https://doi.org/10.1056/NEJMoa1811403", "VITAL · Marine omega-3 and cardiovascular events", "VITAL · Морски омега-3 и сърдечносъдови събития"),
  omega3Safety: source("https://ods.od.nih.gov/factsheets/Omega3FattyAcids-HealthProfessional/", "NIH · Omega-3 foods, supplements and safety", "NIH · Омега-3 в храната, добавките и безопасност"),
  glycineSleepTrial: source("https://doi.org/10.1111/j.1479-8425.2007.00262.x", "Yamadera et al. · Glycine and measured sleep", "Yamadera и съавтори · Глицин и измерване на съня"),
  glycineEvidenceReview: source("https://pmc.ncbi.nlm.nih.gov/articles/PMC10828290/", "Systematic review · Glycine in adults", "Систематичен преглед · Глицин при възрастни"),
  magnesiumSleepTrial: source("https://doi.org/10.2147/NSS.S524348", "Randomized trial · Magnesium bisglycinate and sleep", "Рандомизирано изпитване · Магнезиев бисглицинат и сън"),
  magnesiumSafety: source("https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/", "NIH · Magnesium, kidney function and interactions", "NIH · Магнезий, бъбречна функция и взаимодействия"),
  nitricOxideIngredients: source("https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-HealthProfessional/", "NIH · Nitrate, arginine and citrulline evidence", "NIH · Данни за нитрати, аргинин и цитрулин"),
  hearingUrgency: source("https://www.nidcd.nih.gov/health/sudden-deafness", "NIDCD · Sudden hearing loss", "NIDCD · Внезапна загуба на слуха"),
  exerciseStartCohort: source("https://doi.org/10.1016/S0140-6736(11)60749-6", "Wen et al. · Low weekly activity and mortality", "Wen и съавтори · Малко движение и смъртност"),
  exerciseSnackReview: source("https://doi.org/10.1136/bjsports-2025-110027", "Rodríguez et al. · Review of 11 exercise-snack trials", "Rodríguez и съавтори · Преглед на 11 изпитвания с кратки упражнения"),
  weekendActivityCohort: source("https://doi.org/10.1016/j.mayocp.2024.10.022", "Mayo Clinic Proceedings · Weekly exercise patterns and mortality", "Mayo Clinic Proceedings · Седмично разпределение на движението и смъртност"),
  lateExerciseSleep: source("https://doi.org/10.1038/s41467-025-58271-x", "Leota et al. · Evening exercise strain and sleep", "Leota и съавтори · Натоварване вечер и сън"),
  eveningExerciseReview: source("https://pubmed.ncbi.nlm.nih.gov/34416428/", "Frimpong et al. · Evening high-intensity exercise and sleep", "Frimpong и съавтори · Интензивни вечерни тренировки и сън"),
  fedExerciseReview: source("https://pubmed.ncbi.nlm.nih.gov/29315892/", "Aird et al. · Fed and fasted exercise performance", "Aird и съавтори · Тренировка след хранене и на гладно"),
  trainingProteinTiming: source("https://doi.org/10.1186/1550-2783-10-53", "Schoenfeld et al. · Review of protein timing and training outcomes", "Schoenfeld и съавтори · Преглед на приема на белтъчини около тренировка"),
  olderActivityBalance: source("https://www.cdc.gov/physical-activity-basics/guidelines/older-adults.html", "CDC · Balance, aerobic activity and strength for older adults", "CDC · Баланс, аеробна активност и сила при по-възрастни хора"),
};

// The interviews supplied the topics. The references support each result.
export const episodeStudies = [
  {
    id: "vegetables-protein-first",
    category: "food",
    artwork: "food",
    sourceIds: ["mealOrderTrial", "mealOrderReview"],
    researchProtocol: [{
      title: pair("Three orders, one meal", "Три подредби, едно и също хранене"),
      body: pair("On separate visits, adults ate the same meal in three orders and had blood glucose measured for three hours. In the carbohydrate-last condition, they started with chicken and vegetables and ate bread and drank orange juice after a 10-minute break.", "При отделни посещения възрастните изяждат една и съща храна в три различни последователности, а глюкозата им се измерва в продължение на три часа. Във варианта с въглехидратите накрая започват с пилешко и зеленчуци, а след 10-минутна пауза приемат хляба и портокаловия сок."),
      sourceIds: ["mealOrderTrial"],
    }],
    study: {
      preview: {
        label: pair("Randomized crossover trial", "Рандомизирано кръстосано изпитване"),
        summary: pair("The same meal raised glucose less when the bread and juice came last.", "Същото хранене повиши глюкозата по-малко, когато хлябът и сокът бяха последни."),
      },
      measures: [
        {value: pair("75.0 → 34.7 mg/dL", "75,0 → 34,7 mg/dL"), label: pair("Average peak rise, carbs first vs last", "Средно пиково покачване, въглехидрати първи или последни")},
        {value: pair("16 adults", "16 възрастни"), label: pair("Type 2 diabetes treated with metformin", "Диабет тип 2, лекуван с метформин")},
      ],
      mechanism: [{
        title: pair("Why order might matter", "Защо редът може да има значение"),
        body: pair("Fiber, protein and fat can influence how quickly a meal leaves the stomach and how soon glucose reaches the bloodstream. The study measured the combined meal response.", "Фибрите, белтъчините и мазнините могат да повлияят колко бързо храната напуска стомаха и кога глюкозата достига кръвта. Проучването измерва общия отговор към храненето."),
      }],
    },
    en: {
      title: "What if you ate the starch last?",
      summary: "A lab trial rearranged the same plate and measured the glucose peak after it.",
      findings: "The average glucose rise peaked at 75.0 mg/dL with carbohydrates first, 58.2 mg/dL when the meal was eaten together and 34.7 mg/dL with carbohydrates last. The numbers describe the rise above baseline in a small type 2 diabetes trial.",
      whyItMatters: "A smaller post-meal spike is a measurable short-term change. Across longer studies, the difference in HbA1c, which reflects glucose over several months, remained uncertain.",
      action: "At a meal you already planned, try a few bites of vegetables and the protein first, then eat the rice, potatoes or bread. Keep the same portions.",
      safety: "Follow your usual treatment plan. Ask your diabetes care team before changing meal timing if you use mealtime insulin.",
    },
    bg: {
      title: "Какво става, ако оставите нишестената храна за накрая?",
      summary: "В лабораторно изпитване променят реда на една и съща храна и измерват пика на глюкозата.",
      findings: "Средното пиково покачване на глюкозата е 75,0 mg/dL при въглехидрати в началото, 58,2 mg/dL при смесено хранене и 34,7 mg/dL при въглехидрати накрая. Стойностите са покачване над изходното ниво в малко изпитване при диабет тип 2.",
      whyItMatters: "По-малкият пик след хранене е измерима краткосрочна промяна. В по-дългите проучвания разликата в HbA1c, показател за глюкозата през няколко месеца, остава несигурна.",
      action: "На вече планирано хранене започнете с няколко хапки зеленчуци и белтъчната храна, после минете към ориза, картофите или хляба. Запазете същите порции.",
      safety: "Следвайте обичайния си план за лечение. Ако използвате инсулин по време на хранене, обсъдете промени в реда на приема с екипа, който следи диабета ви.",
    },
  },
  {
    id: "combined-aerobic-strength",
    category: "lifestyle",
    artwork: "movement",
    sourceIds: ["combinedTrainingTrial", "activityStart"],
    researchProtocol: [{
      title: pair("How the trial combined training", "Как са комбинирани тренировките"),
      body: pair("160 adults aged 65 or older with obesity were randomized. The exercise groups took part in a weight-management program and trained three days a week. Combined sessions were longer than single-mode sessions.", "160 души на 65 и повече години със затлъстяване са разпределени на случаен принцип. Трениращите групи участват в програма за контрол на теглото и тренират три дни седмично. Комбинираните сесии са по-дълги от сесиите само с един вид упражнения."),
      sourceIds: ["combinedTrainingTrial"],
    }],
    study: {
      preview: {
        label: pair("Six-month randomized trial", "Шестмесечно рандомизирано изпитване"),
        summary: pair("Older adults in a weight-loss trial improved physical function most with aerobic and strength training together.", "В проучване за отслабване възрастните подобряват най-много физическата си функция с аеробни и силови упражнения заедно."),
      },
      measures: [
        {value: pair("+21%", "+21%"), label: pair("Physical performance score with both", "Физическа функция при комбинирани упражнения")},
        {value: pair("+14%", "+14%"), label: pair("With either type alone", "Само с единия вид упражнения")},
      ],
      mechanism: [{
        title: pair("What the two types train", "Какво развиват двата вида тренировки"),
        body: pair("Aerobic work trains the ability to sustain effort. Resistance work trains muscles to produce force. Both abilities matter for tasks such as walking uphill or carrying groceries.", "Аеробните упражнения развиват способността да поддържате усилие, а силовите развиват мускулната сила. И двете помагат при ходене нагоре по наклон или носене на покупки."),
      }],
    },
    en: {
      title: "A stronger fitness plan pairs cardio with strength",
      summary: "A six-month trial compared the two types of exercise separately and together in adults aged 65 and older with obesity.",
      findings: "Physical performance scores improved by 21% in the combined group and 14% in each single-exercise group. These are changes from baseline in a test of daily movements. All three groups also took part in a weight-management program.",
      whyItMatters: "Physical function helps people stay mobile and independent. This trial measured functional performance for six months in a specific group. Its results cannot predict gains for an individual.",
      action: "Look at a typical week. If it already includes brisk walking or cycling, work toward two manageable full-body strength sessions. If you already lift, make room for an activity that raises your breathing rate.",
      safety: "Start at a manageable level and build gradually. Ask a clinician or physiotherapist to help adapt exercises if pain, balance problems or a health condition limits you.",
    },
    bg: {
      title: "За по-добра физическа форма комбинирайте кардио и сила",
      summary: "Шестмесечно изпитване сравнява двата вида упражнения поотделно и заедно при хора със затлъстяване на 65 и повече години.",
      findings: "Оценката за физическа функция се подобрява с 21% в комбинираната група и с 14% във всяка от групите с един вид упражнения. Това са промени спрямо началото в тест за ежедневни движения. И трите групи участват и в програма за контрол на теглото.",
      whyItMatters: "Физическата функция помага на хората да запазят подвижността и самостоятелността си. Изпитването измерва резултатите в конкретна група за шест месеца. То не предсказва ползата за отделния човек.",
      action: "Погледнете обичайната си седмица. Ако вече ходите бързо или карате колело, постепенно включете две силови тренировки за цялото тяло според възможностите си. Ако вече тренирате с тежести, добавете активност, която ускорява дишането.",
      safety: "Започнете според възможностите си и увеличавайте натоварването постепенно. При болка, проблеми с равновесието или заболяване потърсете помощ от лекар или физиотерапевт за адаптиране на упражненията.",
    },
  },
  {
    id: "hearing-in-noise",
    category: "lifestyle",
    sourceIds: ["achieveHearing", "hearingUrgency"],
    researchProtocol: [{
      title: pair("Fitting, counseling and follow-up", "Настройване, консултиране и проследяване"),
      body: pair("Adults with untreated hearing loss received hearing aids and audiology counseling or general healthy-aging education. Cognitive change was assessed over three years.", "Възрастни с нелекувана загуба на слуха получават слухови апарати и консултации или общо обучение за здравословно стареене. Познавателните промени се проследяват три години."),
      sourceIds: ["achieveHearing"],
    }],
    study: {
      preview: {
        label: pair("Three-year randomized trial", "Тригодишно рандомизирано изпитване"),
        summary: pair("In ACHIEVE, cognitive results were similar overall. A higher-risk group showed a signal worth following.", "В ACHIEVE общите резултати за познавателните способности са сходни. В група с по-висок риск има сигнал за проследяване."),
      },
      measures: [
        {value: pair("977 adults", "977 възрастни"), label: pair("Participants aged 70–84", "Участници на 70–84 г.")},
        {value: pair("238 adults", "238 възрастни"), label: pair("Prespecified higher-risk group", "Предварително определена група с по-висок риск")},
      ],
      mechanism: [{
        title: pair("Why background noise is revealing", "Защо фоновият шум е показателен"),
        body: pair("Following a voice against other sounds takes listening effort. Missed words at a dinner or meeting can be a useful reason to describe the problem during a hearing assessment.", "Разбирането на глас на фона на други звуци изисква усилие. Пропуснатите думи по време на вечеря или среща са полезен пример, който да дадете при проверка на слуха."),
      }],
    },
    en: {
      title: "Do conversations get harder in noisy rooms?",
      summary: "A missed sentence at dinner is a useful clue to bring to a hearing assessment.",
      findings: "ACHIEVE found no clear difference in cognitive decline overall. An analysis planned in advance found about 48% slower decline on the cognitive score in a group with greater baseline risk. The overall trial result leaves the benefit for most participants uncertain.",
      whyItMatters: "Hearing makes it easier to follow conversations and stay involved in social activities. ACHIEVE measured cognition. It did not establish that fitting an individual with a hearing aid prevents dementia.",
      action: "Notice whether you regularly ask people to repeat themselves at dinner or in meetings. If it keeps happening, discuss a hearing assessment and tell the clinician that background noise is the problem.",
      safety: "Sudden hearing loss needs urgent medical assessment. Recurring trouble hearing in noise is worth discussing with a hearing professional.",
    },
    bg: {
      title: "По-трудно ли следите разговори в шумни помещения?",
      summary: "Пропуснато изречение на вечеря е полезна подробност при проверка на слуха.",
      findings: "ACHIEVE не установява ясна разлика в познавателния спад за цялото изпитване. Предварително планиран анализ отчита с около 48% по-бавен спад на познавателния показател в група с по-висок изходен риск. Ползата за повечето участници остава несигурна.",
      whyItMatters: "Добрият слух улеснява разговорите и участието в общи занимания. ACHIEVE измерва познавателните способности. От него не може да се заключи, че слухов апарат предотвратява деменцията при отделния човек.",
      action: "Обърнете внимание дали често молите хората да повторят на вечеря или среща. Ако това се повтаря, обсъдете проверка на слуха и кажете на специалиста, че проблемът е фоновият шум.",
      safety: "При внезапна загуба на слуха потърсете спешна медицинска оценка. Повтарящите се затруднения в шум е добре да обсъдите със специалист по слуха.",
    },
  },
  {
    id: "actual-sleep-duration",
    category: "lifestyle",
    artwork: "sleep",
    sourceIds: ["sleepExtensionTrial", "sleepTrackingValidation", "sleep"],
    researchProtocol: [{
      title: pair("A longer sleep window at home", "По-дълго време за сън у дома"),
      body: pair("The trial enrolled 80 adults aged 21–40 with overweight who usually slept under 6½ hours. It tested individual sleep counseling over two weeks. Researchers used wrist actigraphy to estimate sleep duration.", "Участват 80 възрастни на 21–40 години с наднормено тегло, които обичайно спят под 6½ часа. Проучването тества индивидуални консултации за съня за две седмици. Изследователите използват актиграфия на китката, за да оценят продължителността на съня."),
      sourceIds: ["sleepExtensionTrial"],
    }],
    study: {
      preview: {
        label: pair("Two-week randomized trial", "Двуседмично рандомизирано изпитване"),
        summary: pair("Adults who usually slept under 6½ hours added about 1.2 hours of measured sleep per night after counseling.", "Възрастни, които обичайно спят под 6½ часа, добавят средно около 1,2 часа измерен сън на нощ след консултация."),
      },
      measures: [
        {value: pair("+1.2 h/night", "+1,2 ч на нощ"), label: pair("Average sleep difference vs control", "Средна разлика в съня спрямо контролната група")},
        {value: pair("−270 kcal/day", "−270 kcal дневно"), label: pair("Average energy intake difference vs control", "Средна разлика в енергийния прием спрямо контролната група")},
      ],
      mechanism: [{
        title: pair("Time in bed and time asleep", "Време в леглото и време в сън"),
        body: pair("Time spent trying to fall asleep or awake during the night adds to time in bed. A watch estimates sleep from signals such as movement and is less reliable for identifying individual sleep stages.", "Времето за заспиване и будуването през нощта са част от времето в леглото. Часовникът оценява съня по сигнали като движение и е по-несигурен при определяне на отделните фази."),
      }],
    },
    en: {
      title: "How much of your time in bed is actually sleep?",
      summary: "A study of habitual short sleepers measured time asleep and tested what happens when people get more of it.",
      findings: "Compared with controls, the counseling group slept about 1.2 hours more per night and consumed about 270 fewer calories per day during the two-week intervention. The lasting effect on weight or cardiometabolic health remains unknown.",
      whyItMatters: "The size of the difference helps illustrate what can change for habitual short sleepers. The study measured short-term energy intake. It did not establish that extending sleep slows aging.",
      action: "For a week, look at your usual sleep duration alongside your bedtime and wake time. If you use a wearable, look at the weekly trend. If your schedule regularly cuts sleep short, try protecting a slightly longer sleep window.",
      safety: "Discuss persistent daytime sleepiness, loud snoring or repeated awakenings with a clinician. Trackers cannot diagnose a sleep disorder.",
    },
    bg: {
      title: "Колко от времето в леглото всъщност спите?",
      summary: "Проучване при хора с обичайно кратък сън измерва времето в сън и проверява какво се случва, когато спят повече.",
      findings: "Спрямо контролната група консултираните спят около 1,2 часа повече на нощ и приемат около 270 калории по-малко дневно през двете седмици. Трайният ефект върху теглото или кардиометаболитното здраве остава неизвестен.",
      whyItMatters: "Размерът на разликата показва какво може да се промени при хора с обичайно кратък сън. Проучването измерва краткосрочния енергиен прием. Ефект върху скоростта на стареене не е установен.",
      action: "За една седмица проследете продължителността на съня и часовете на лягане и ставане. Ако използвате часовник, гледайте тенденцията за цялата седмица. Ако графикът редовно скъсява съня ви, опитайте да си осигурите малко повече време за сън.",
      safety: "Обсъдете с лекар постоянна сънливост през деня, силно хъркане или чести събуждания. Часовниците не могат да диагностицират нарушение на съня.",
    },
  },
  {
    id: "nmn-aging-evidence",
    category: "supplements",
    artwork: "nad-precursors",
    sourceIds: ["nmnCardiometabolic", "nmnEuAuthorisation"],
    researchProtocol: [{
      title: pair("Oral NMN in adult trials", "Перорален NMN в изпитвания при възрастни"),
      body: pair("The reviewed studies used several oral amounts and schedules, mostly over short periods. The review did not establish an effective dose for healthy aging or for managing blood pressure or LDL.", "Разгледаните проучвания използват различни количества и схеми, предимно за кратки периоди. Прегледът не установява ефективна доза за здравословно стареене, кръвно налягане или LDL."),
      sourceIds: ["nmnCardiometabolic"],
    }],
    study: {
      preview: {
        label: pair("Review of 15 randomized trials", "Преглед на 15 рандомизирани изпитвания"),
        summary: pair("NMN is involved in NAD⁺ metabolism. Human trials have yet to show a reliable, broad heart or metabolic benefit.", "NMN участва в обмяната на NAD⁺. Изпитванията при хора все още не показват убедителна обща полза за сърцето или метаболизма."),
      },
      measures: [
        {value: pair("15 trials", "15 изпитвания"), label: pair("Randomized studies in the review", "Рандомизирани проучвания в прегледа")},
        {value: pair("Uncertain", "Несигурен"), label: pair("Clinical benefit for healthy aging", "Клиничен ефект за здравословно стареене")},
      ],
      mechanism: [{
        title: pair("What a higher NAD⁺ level can tell you", "Какво означава по-високо ниво на NAD⁺"),
        body: pair("Cells use NMN to make NAD⁺, which helps drive metabolic reactions. A change in that pathway is a biomarker result. Whether it improves daily function, prevents disease or extends life is a further question.", "Клетките използват NMN, за да образуват NAD⁺, който участва в метаболитни реакции. Промяна в този процес е резултат за биомаркер. Дали това подобрява ежедневната функция, предотвратява болести или удължава живота, остава отделен въпрос."),
      }],
    },
    en: {
      title: "NMN has human trials. What do they actually show?",
      summary: "A review pooled human studies of oral NMN and found limited evidence for broad cardiometabolic benefits.",
      findings: "The review found that any favorable metabolic signals were selective and uncertain. The episode’s testosterone story came from one host’s own experience. It does not show that NMN reliably raises testosterone.",
      whyItMatters: "A change in a lab result can justify another study. Current trials do not establish that NMN extends healthspan or lifespan or reduces heart events.",
      safety: "Long-term safety remains uncertain. In the EU, the authorisation for a specified β-NMN ingredient takes effect on 4 January 2027, subject to the regulation’s conditions. The authorisation concerns food marketing. Ask a clinician or pharmacist before considering use.",
    },
    bg: {
      title: "NMN е изследван при хора. Какво показват изпитванията?",
      summary: "Преглед обединява изпитвания на перорален NMN при хора и намира ограничени данни за обща кардиометаболитна полза.",
      findings: "Прегледът отчита отделни и несигурни метаболитни резултати. Историята за тестостерона в епизода е личен опит на единия водещ. Тя не доказва, че NMN надеждно повишава тестостерона.",
      whyItMatters: "Промяна в лабораторен показател може да даде основание за следващо проучване. Засега изпитванията не установяват, че NMN удължава живота или годините в добро здраве, или че намалява сърдечните събития.",
      safety: "Дългосрочната безопасност остава несигурна. Разрешението в ЕС за конкретна съставка β-NMN влиза в сила на 4 януари 2027 г. при условията на регламента. То се отнася до пускането на пазара като храна. Консултирайте се с лекар или фармацевт, ако обмисляте прием.",
    },
  },
  {
    id: "omega-3-vital",
    category: "supplements",
    artwork: "vitamin-d-autoimmunity",
    sourceIds: ["omega3Vital", "omega3Safety"],
    researchProtocol: [{
      title: pair("The VITAL fish-oil capsule", "Капсулата с рибено масло във VITAL"),
      body: pair("Participants took 1 g of fish oil daily or a placebo. The capsule contained 460 mg EPA and 380 mg DHA. The study involved U.S. adults without prior cardiovascular disease or cancer.", "Участниците приемат дневно 1 г рибено масло или плацебо. Капсулата съдържа 460 мг EPA и 380 мг DHA. Проучването включва възрастни в САЩ без предишно сърдечносъдово заболяване или рак."),
      sourceIds: ["omega3Vital"],
    }],
    study: {
      preview: {
        label: pair("VITAL randomized trial", "Рандомизирано изпитване VITAL"),
        summary: pair("In 25,871 adults, fish-oil capsules did not clearly reduce the main combined cardiovascular outcome.", "При 25 871 възрастни капсулите с рибено масло не намаляват убедително основния комбиниран сърдечносъдов показател."),
      },
      measures: [
        {value: pair("386 vs 419", "386 срещу 419"), label: pair("Major events, omega-3 vs placebo", "Големи сърдечносъдови събития, омега-3 срещу плацебо")},
        {value: pair("5.3 years", "5,3 години"), label: pair("Median follow-up", "Медиана на проследяването")},
      ],
      mechanism: [{
        title: pair("Check which omega-3 is on the label", "Проверете кой вид омега-3 е на етикета"),
        body: pair("EPA and DHA are long-chain omega-3 fats. The front of a bottle may list the total fish oil weight. The ingredient panel gives the amounts of EPA and DHA that make the capsule easier to compare with a study.", "EPA и DHA са дълговерижни омега-3 мастни киселини. Отпред на опаковката може да пише общото тегло на рибеното масло. Количествата EPA и DHA в състава позволяват сравнение с конкретно проучване."),
      }],
    },
    en: {
      title: "Do everyday fish-oil capsules prevent heart events?",
      summary: "VITAL tested a common type of marine omega-3 supplement in adults without prior cardiovascular disease.",
      findings: "The combined endpoint of heart attack, stroke or cardiovascular death had a hazard ratio of 0.92, with a 95% confidence interval of 0.80 to 1.06. The study could not establish a clear difference in its primary outcome.",
      whyItMatters: "This trial counted actual health events over years. Its result leaves the benefit of routine capsules for primary prevention uncertain and does not address effects of eating fish.",
      action: "If you already take a product, review the EPA and DHA amounts and the reason you take it with a healthcare professional.",
      safety: "Check with a pharmacist if you take anticoagulants or plan to use high amounts. Some high-dose trials found a small increase in atrial fibrillation among people with cardiovascular disease or high cardiovascular risk.",
    },
    bg: {
      title: "Предотвратяват ли капсулите с рибено масло сърдечни събития?",
      summary: "VITAL изследва разпространен вид добавка с морски омега-3 при възрастни без предишно сърдечносъдово заболяване.",
      findings: "Коефициентът на риск за инфаркт, инсулт или сърдечносъдова смърт е 0,92 при 95% доверителен интервал от 0,80 до 1,06. Изпитването не установява ясна разлика в основния си показател.",
      whyItMatters: "Изпитването проследява реални здравни събития в продължение на години. Ползата от рутинния прием на капсули за първична профилактика остава несигурна. Консумацията на риба е отделен въпрос.",
      action: "Ако вече приемате добавка, обсъдете количествата EPA и DHA и причината за приема със здравен специалист.",
      safety: "Консултирайте се с фармацевт, ако приемате антикоагуланти или обмисляте високи количества. В някои изпитвания с високи дози има леко повишение на предсърдното мъждене при хора със сърдечносъдово заболяване или висок риск.",
    },
  },
  {
    id: "glycine-sleep",
    category: "supplements",
    artwork: "protein-strength",
    sourceIds: ["glycineSleepTrial", "glycineEvidenceReview"],
    researchProtocol: [{
      title: pair("The lab sleep experiment", "Лабораторният експеримент за съня"),
      body: pair("Volunteers with unsatisfactory sleep took 3 g of glycine before bedtime in the controlled study. A sleep laboratory measured sleep onset and stages. The experiment was short and provides no long-term regimen.", "В контролирано проучване доброволци с незадоволителен сън приемат 3 г глицин преди лягане. Лабораторията измерва началото и фазите на съня. Експериментът е кратък и не установява дългосрочна схема."),
      sourceIds: ["glycineSleepTrial"],
    }],
    study: {
      preview: {
        label: pair("Small controlled sleep study", "Малко контролирано проучване на съня"),
        summary: pair("People with poor sleep fell asleep sooner in a small lab study. The long-term evidence is limited.", "В малко лабораторно проучване хора с незадоволителен сън заспиват по-бързо. Дългосрочните данни са ограничени."),
      },
      measures: [
        {value: pair("3 g", "3 г"), label: pair("Glycine before bed in the trial", "Глицин преди лягане в проучването")},
        {value: pair("Sleep onset", "Заспиване"), label: pair("The timing measured in the lab", "Моментът, измерен в лабораторията")},
      ],
      mechanism: [{
        title: pair("Earlier sleep and sleep stages", "По-бързо заспиване и фази на съня"),
        body: pair("The recorded time to fall asleep was shorter. The overall pattern of sleep stages did not clearly change in the study.", "Измереното време за заспиване е по-кратко. Общото разпределение на фазите на съня не се променя убедително в проучването."),
      }],
    },
    en: {
      title: "Glycine and sleep. A small lab signal worth putting in context",
      summary: "A small experiment used lab equipment to see whether glycine before bed changed when people fell asleep.",
      findings: "Participants reported better sleep quality and the lab recorded faster sleep onset. A broader systematic review found the sleep studies were small and at risk of bias.",
      whyItMatters: "Getting to sleep faster could matter to an individual. Current studies leave long-term sleep quality, daily function and healthy-aging effects uncertain.",
      safety: "Discuss persistent sleep problems and any supplement you are considering with a clinician or pharmacist, especially if you take other products for sleep.",
    },
    bg: {
      title: "Глицин и сън. Какво означава сигналът от малко изпитване",
      summary: "В малък експеримент с лабораторни измервания изследователите проверяват дали глицинът преди лягане променя времето за заспиване.",
      findings: "Участниците съобщават за по-добро качество на съня, а в лабораторията е измерено по-бързо заспиване. По-широк систематичен преглед установява, че проучванията за съня са малки и с риск от систематични грешки.",
      whyItMatters: "По-бързото заспиване може да е важно за отделния човек. Наличните проучвания оставят неясни трайния ефект върху съня, ежедневната функция и здравословното стареене.",
      safety: "Обсъдете трайните проблеми със съня и добавките, които обмисляте, с лекар или фармацевт, особено ако вече приемате други продукти за сън.",
    },
  },
  {
    id: "magnesium-glycinate-sleep",
    category: "supplements",
    artwork: "vitamin-d-autoimmunity",
    sourceIds: ["magnesiumSleepTrial", "magnesiumSafety"],
    researchProtocol: [{
      title: pair("Elemental magnesium in the trial", "Елементарен магнезий в изпитването"),
      body: pair("Adults aged 18–65 with self-reported poor sleep received 250 mg of elemental magnesium daily as magnesium bisglycinate or placebo for four weeks. This was the amount tested.", "Възрастни на 18–65 години с оплаквания от съня приемат 250 мг елементарен магнезий дневно под формата на магнезиев бисглицинат или плацебо за четири седмици. Това е изпитваното количество."),
      sourceIds: ["magnesiumSleepTrial"],
    }],
    study: {
      preview: {
        label: pair("Four-week randomized trial", "Четириседмично рандомизирано изпитване"),
        summary: pair("Sleep-symptom scores improved modestly with magnesium bisglycinate in one short trial.", "В едно кратко изпитване оценката на симптомите на безсъние се подобрява умерено при прием на магнезиев бисглицинат."),
      },
      measures: [
        {value: pair("−3.9 vs −2.3", "−3,9 срещу −2,3"), label: pair("Score change, supplement vs placebo", "Промяна в оценката, добавка срещу плацебо")},
        {value: pair("155 adults", "155 възрастни"), label: pair("Participants reporting poor sleep", "Участници с оплаквания от съня")},
      ],
      mechanism: [{
        title: pair("How the study measured sleep", "Как е измерен сънят в проучването"),
        body: pair("The Insomnia Severity Index asks about sleep symptoms and their effect on daily life. The researchers did not use this score to measure deep sleep or sleep duration.", "Индексът за тежест на безсънието отчита симптомите и влиянието им върху ежедневието. Той не измерва фазата на дълбок сън или продължителността на съня."),
      }],
    },
    en: {
      title: "How much did magnesium glycinate change sleep symptoms?",
      summary: "A short trial compared magnesium bisglycinate with placebo in adults who described their sleep as poor.",
      findings: "On the 28-point Insomnia Severity Index, the average score fell by 3.9 points with magnesium and 2.3 with placebo over four weeks. The extra average improvement was about 1.6 points.",
      whyItMatters: "Sleep symptoms matter for day-to-day function. The average difference was small, and a questionnaire cannot show whether participants spent more time asleep.",
      action: "If you already use magnesium, check the label for elemental magnesium per serving and review the total from all your products with a pharmacist.",
      safety: "Kidneys clear excess magnesium. If you have reduced kidney function, ask your clinician before taking a supplement. Magnesium can also interfere with the absorption of some antibiotics and bone medicines.",
    },
    bg: {
      title: "С колко промени симптомите на безсъние магнезиевият глицинат?",
      summary: "Кратко изпитване сравнява магнезиев бисглицинат и плацебо при възрастни, които определят съня си като лош.",
      findings: "По 28-точковия индекс за тежест на безсънието средната оценка спада с 3,9 точки при магнезий и с 2,3 при плацебо за четири седмици. Допълнителното средно подобрение е около 1,6 точки.",
      whyItMatters: "Оплакванията от съня влияят на ежедневието. Средната разлика е малка, а въпросникът не показва дали участниците са спали по-дълго.",
      action: "Ако вече приемате магнезий, проверете елементарния магнезий в една порция на етикета и обсъдете общото количество от всички продукти с фармацевт.",
      safety: "Бъбреците извеждат излишния магнезий. При намалена бъбречна функция попитайте лекар преди прием на добавка. Магнезият може да повлияе и усвояването на някои антибиотици и лекарства за костите.",
    },
  },
  {
    id: "nitric-oxide-products",
    category: "supplements",
    artwork: "beetroot-pressure",
    sourceIds: ["beetrootReview", "nitricOxideIngredients"],
    researchProtocol: [{
      title: pair("Nitrate measured in beetroot juice", "Измерено количество нитрати в сок от цвекло"),
      body: pair("The review pooled 11 trials in people with hypertension. The juices provided roughly 200–800 mg of nitrate a day across studies. This range describes the research on juice and cannot be carried across to other products.", "Прегледът обединява 11 изпитвания при хора с хипертония. В различните проучвания сокът осигурява приблизително 200–800 мг нитрати дневно. Диапазонът описва изследванията със сок и не може да се пренася към други продукти."),
      sourceIds: ["beetrootReview"],
    }],
    study: {
      preview: {
        label: pair("Review of 11 beetroot juice trials", "Преглед на 11 изпитвания със сок от цвекло"),
        summary: pair("Nitrate-rich beetroot juice lowered clinic systolic pressure in a review. Different products make different claims.", "В преглед сокът от цвекло, богат на нитрати, понижава систолното налягане в кабинета. Различните продукти обещават различни ефекти."),
      },
      measures: [
        {value: pair("−5.31 mmHg", "−5,31 mmHg"), label: pair("Average clinic systolic difference", "Средна разлика в систолното налягане в кабинет")},
        {value: pair("349 adults", "349 възрастни"), label: pair("Participants with high blood pressure", "Участници с високо кръвно налягане")},
      ],
      mechanism: [{
        title: pair("Nitrate, arginine and citrulline", "Нитрати, аргинин и цитрулин"),
        body: pair("The body can make nitric oxide through more than one pathway. Dietary nitrate from beetroot enters the nitrate–nitrite pathway. Arginine and citrulline work through a different route, so the results depend on the tested ingredient and outcome.", "Организмът може да образува азотен оксид по повече от един път. Нитратите от цвеклото участват в пътя нитрат–нитрит. Аргининът и цитрулинът действат по друг път, затова ефектът зависи от съставката и измервания резултат."),
      }],
    },
    en: {
      title: "What is in a “nitric oxide” product?",
      summary: "Beetroot nitrate, arginine and citrulline are sold under the same label. The evidence depends on what researchers tested.",
      findings: "In adults with high blood pressure, beetroot juice lowered clinic systolic pressure by an average of 5.31 mmHg compared with controls. The review found no clear difference in 24-hour readings. Certainty was low.",
      whyItMatters: "Blood pressure is relevant to long-term heart health. These studies measured pressure. They do not establish fewer heart events or an equivalent effect for arginine, citrulline or mixed products.",
      action: "If you are comparing products, look for the specific ingredient and the measured amount per serving. Bring the label to a pharmacist if you are considering using it.",
      safety: "Ask a clinician or pharmacist before using a concentrate if you take blood-pressure medicine or often have low blood pressure. Continue prescribed treatment as directed.",
    },
    bg: {
      title: "Какво съдържат продуктите за „азотен оксид“?",
      summary: "Нитратите от цвекло, аргининът и цитрулинът се рекламират с един и същ етикет. Данните зависят от изпитаната съставка.",
      findings: "При възрастни с високо кръвно налягане сокът от цвекло понижава систолното налягане в кабинета средно с 5,31 mmHg спрямо контролите. При 24-часовите измервания няма ясна разлика. Сигурността на доказателствата е ниска.",
      whyItMatters: "Кръвното налягане е важно за дългосрочното здраве на сърцето. Тези проучвания измерват налягане. Те не установяват по-малко сърдечни събития или същия ефект за аргинин, цитрулин или смеси.",
      action: "Ако сравнявате продукти, потърсете точната съставка и количеството в една порция. Покажете етикета на фармацевт, ако обмисляте прием.",
      safety: "Попитайте лекар или фармацевт преди употреба на концентрат, ако приемате лекарства за кръвно налягане или често имате ниско кръвно. Продължете предписаното лечение според указанията.",
    },
  },
  {
    id: "weekend-workouts",
    category: "lifestyle",
    artwork: "cycling-immune-aging",
    sourceIds: ["weekendActivityCohort", "activityStart"],
    researchProtocol: [{
      title: pair("How the study defined the two schedules", "Как са определени двата режима в проучването"),
      body: pair("Both active groups accumulated at least 150 weekly minutes of moderate to vigorous activity. The concentrated group did at least half its active minutes in one or two days. The median follow-up was about eight years.", "И двете активни групи събират поне 150 минути седмично умерена или интензивна активност. Едната група натрупва поне половината от минутите за един или два дни. Медианата на проследяване е около осем години."),
      sourceIds: ["weekendActivityCohort"],
    }],
    study: {
      preview: {
        label: pair("Wearable study of 95,468 adults", "Проучване с носими устройства при 95 468 възрастни"),
        summary: pair("In one cohort, people who fit most of their exercise into one or two days had a lower death rate than people below the activity target.", "В едно проучване хората, които събират повечето си движение в един или два дни, имат по-нисък риск от смърт от хората под целта за активност."),
      },
      measures: [
        {value: pair("0.72", "0,72"), label: pair("Adjusted mortality hazard ratio, concentrated activity", "Коригирано отношение на риска от смърт, активност в 1–2 дни")},
        {value: pair("0.74", "0,74"), label: pair("With more evenly spread activity", "При по-равномерно разпределена активност")},
      ],
      mechanism: [{
        title: pair("What the schedule comparison measures", "Какво измерва сравнението на режимите"),
        body: pair("The device measured movement in daily life. Researchers grouped people by their usual pattern and followed mortality. They did not randomly assign people to train on certain days.", "Устройството измерва движението в ежедневието. Изследователите групират участниците според режима им и проследяват смъртността. Участниците не са разпределени на случаен принцип да тренират в определени дни."),
      }],
    },
    en: {
      title: "Only have the weekend to work out?",
      summary: "A wearable study compared people who did most of their weekly activity in one or two days with people who spread it out.",
      findings: "Compared with adults below the study’s 150-minute target, the adjusted mortality hazard was 28% lower with concentrated activity and 26% lower with activity spread out. The estimates overlap. The study could not determine how changing an individual’s schedule would affect their health.",
      whyItMatters: "A schedule that fits your life may make the habit easier to keep. This study measured mortality and leaves injury risk, recovery and differences in fitness gains between schedules uncertain.",
      action: "If Saturday and Sunday are your free days, use them as a starting point. Build up gradually and fit in a short weekday walk or ride when you can.",
      safety: "Start with a level of effort you can manage. If you have been inactive, build up over several weeks before taking on a long or hard session.",
    },
    bg: {
      title: "Имате време за тренировка само през уикенда?",
      summary: "Проучване с носими устройства сравнява хора, които събират повечето си движение в един или два дни, с хора, които го разпределят през седмицата.",
      findings: "Спрямо възрастните под целта от 150 минути седмично коригираният риск от смърт е с 28% по-нисък при концентрирана активност и с 26% по-нисък при разпределена активност. Интервалите на оценките се припокриват. Проучването не определя как промяната в графика би повлияла здравето на отделния човек.",
      whyItMatters: "График, който се вписва в живота ви, може да улесни поддържането на навика. Проучването проследява смъртността и оставя неясни риска от травми, възстановяването и разликите във физическата форма между режимите.",
      action: "Ако събота и неделя са свободните ви дни, започнете с тях. Увеличавайте постепенно и добавяйте кратко ходене или каране на колело през седмицата, когато можете.",
      safety: "Започнете с усилие според възможностите си. Ако досега сте били неактивни, увеличавайте натоварването за няколко седмици, преди да опитате дълга или интензивна тренировка.",
    },
  },
  {
    id: "late-workout-sleep",
    category: "lifestyle",
    artwork: "sleep",
    sourceIds: ["lateExerciseSleep", "eveningExerciseReview"],
    researchProtocol: [{
      title: pair("Timing and exercise strain", "Час на тренировка и натоварване"),
      body: pair("Wearables estimated sleep and classified workout strain from duration and heart-rate data. The 36-minute comparison used workouts ending two hours before each participant’s usual sleep onset, with maximal and light strain compared at that time.", "Устройствата оценяват съня и разделят тренировките по натоварване според продължителността и пулса. Сравнението от 36 минути е между максимално и леко натоварване, приключили два часа преди обичайното заспиване на участника."),
      sourceIds: ["lateExerciseSleep"],
    }],
    study: {
      preview: {
        label: pair("Wearable study of 4.1 million nights", "Проучване с носими устройства за 4,1 млн. нощи"),
        summary: pair("Two hours before usual sleep onset, maximal effort was linked to falling asleep about 36 minutes later than after light exercise.", "Два часа преди обичайното заспиване максималното натоварване е свързано с около 36 минути по-късно заспиване спрямо лекото движение."),
      },
      measures: [
        {value: pair("36 min", "36 мин"), label: pair("Later sleep onset with maximal vs light effort", "По-късно заспиване след максимално спрямо леко натоварване")},
        {value: pair("14,689", "14 689"), label: pair("Physically active wearable users", "Физически активни хора с носими устройства")},
      ],
      mechanism: [{
        title: pair("What the watch measured", "Какво измерва часовникът"),
        body: pair("Hard sessions can leave some people feeling alert. Wearables estimate when sleep starts. This study links strain with estimated sleep onset and does not show that the workout caused the delay.", "След интензивна тренировка някои хора остават по-бодри. Носимите устройства оценяват кога започва сънят. Проучването свързва натоварването с оцененото време на заспиване, без да установява причината за забавянето."),
      }],
    },
    en: {
      title: "Does a hard late workout push your sleep back?",
      summary: "A study of wearable data found that the hardest sessions near habitual sleep time went with later sleep onset.",
      findings: "The clearest contrasts were between heavier and lighter exercise close to usual sleep onset. A separate review of experiments found that hard sessions ending two to four hours before bed generally had little effect on most sleep measures in healthy good sleepers. The wearable cohort was observational, and two authors were affiliated with the device maker.",
      whyItMatters: "A workout time that lets you stay active and get enough sleep is useful for everyday recovery. The group average does not set a bedtime rule for an individual.",
      action: "If late hard sessions regularly keep you alert, move the hardest part earlier or try a lighter workout in that slot. For a week, compare when you fall asleep on similar days and keep other factors such as caffeine as steady as possible.",
      safety: "Base changes on how you sleep over several nights. If poor sleep or daytime sleepiness persists, discuss it with a healthcare professional.",
    },
    bg: {
      title: "Отлага ли заспиването интензивната късна тренировка?",
      summary: "Данни от носими устройства свързват най-интензивните тренировки близо до обичайното време за сън с по-късно заспиване.",
      findings: "Най-ясни са разликите между по-тежко и по-леко натоварване близо до обичайното заспиване. Отделен преглед на експерименти установява, че интензивни тренировки, приключили два до четири часа преди лягане, обикновено имат малък ефект върху повечето показатели на съня при здрави хора с добър сън. Проучването с носими устройства е наблюдателно, а двама автори са свързани с производителя.",
      whyItMatters: "Час за тренировка, който ви позволява да се движите и да спите достатъчно, помага за ежедневното възстановяване. Средната стойност за групата не определя час за тренировка за отделния човек.",
      action: "Ако късните интензивни тренировки редовно ви държат будни, преместете най-трудната част по-рано или опитайте по-лека тренировка в този час. За една седмица сравнявайте кога заспивате в сходни дни и запазете други фактори, като кофеина, възможно най-постоянни.",
      safety: "Ориентирайте се по съня си в няколко последователни нощи. Ако лошият сън или дневната сънливост продължават, обсъдете ги със здравен специалист.",
    },
  },
  {
    id: "meals-around-training",
    category: "food",
    artwork: "food",
    sourceIds: ["fedExerciseReview", "trainingProteinTiming"],
    researchProtocol: [{
      title: pair("Eating and fasting in the exercise studies", "Хранене и гладуване в проучванията"),
      body: pair("The review compared exercise after eating with exercise in a fasted state. The studies used varied meals, schedules and exercise tests, and did not establish one best pre-workout meal or interval.", "Прегледът сравнява тренировки след хранене с тренировки на гладно. Проучванията използват различни храни, часове и тестове и не установяват едно най-добро хранене или интервал преди тренировка."),
      sourceIds: ["fedExerciseReview"],
    }],
    study: {
      preview: {
        label: pair("Review of fed and fasted exercise", "Преглед на тренировки след хранене и на гладно"),
        summary: pair("Eating before exercise improved longer aerobic efforts on average. Shorter efforts showed no clear advantage.", "Храненето преди тренировка подобрява средно представянето при по-дълги аеробни усилия. При кратки усилия няма ясна полза."),
      },
      measures: [
        {value: pair("46 studies", "46 проучвания"), label: pair("In the fed versus fasted exercise review", "В прегледа на тренировки след хранене и на гладно")},
        {value: pair("Longer efforts", "По-дълги усилия"), label: pair("Where performance improved after eating", "При тях представянето се подобрява след хранене")},
      ],
      mechanism: [{
        title: pair("Longer sessions and fuel", "Гориво за по-дълги тренировки"),
        body: pair("Fuel availability can matter more when aerobic effort goes on for longer. Performance in an exercise test is distinct from health outcomes over months or years.", "Наличието на гориво може да има по-голямо значение, когато аеробното усилие е продължително. Представянето в тест за натоварване е различно от здравните резултати през следващите месеци или години."),
      }],
    },
    en: {
      title: "When might eating before a workout help?",
      summary: "A review found a performance advantage from eating before longer aerobic sessions. The best time for your next meal can still depend on your routine.",
      findings: "Eating before exercise helped prolonged aerobic performance in the pooled studies. Shorter aerobic efforts did not show a clear improvement. A separate review of strength training found that total protein intake explained much of the apparent muscle-growth advantage attributed to immediate post-workout protein.",
      whyItMatters: "Feeling better during a workout can make it easier to keep up your routine. These studies measured performance and muscle adaptation. They did not establish that training at a particular meal time extends life.",
      action: "If a longer session consistently feels worse on an empty stomach, try scheduling it after a meal you tolerate. After a strength workout, fit your next ordinary meal into your routine.",
      safety: "If you take medicines that can lower blood sugar or follow a medical nutrition plan, ask your care team how to fit meals and exercise around it.",
    },
    bg: {
      title: "Кога храненето преди тренировка може да помогне?",
      summary: "Преглед открива по-добро представяне след хранене преди по-дълги аеробни тренировки. Часът за следващото хранене зависи и от ежедневието ви.",
      findings: "Храненето преди тренировка помага при продължително аеробно усилие в обобщените проучвания. При по-кратки усилия няма ясно подобрение. Отделен преглед на силови тренировки показва, че общият прием на белтъчини обяснява голяма част от привидната полза за мускулния растеж, отдавана на приема веднага след тренировка.",
      whyItMatters: "По-доброто усещане по време на тренировка може да улесни поддържането на навика. Проучванията измерват представянето и мускулната адаптация. Не установяват, че тренировката в определен час спрямо храненето удължава живота.",
      action: "Ако по-дълга тренировка редовно ви се отразява по-зле на гладно, опитайте да я планирате след хранене, което понасяте добре. След силова тренировка вместете следващото обичайно хранене в графика си.",
      safety: "Ако приемате лекарства, които могат да понижат кръвната захар, или спазвате лечебен хранителен режим, обсъдете с медицинския си екип как да съчетаете храненията и тренировките.",
    },
  },
].map(article => ({
  ...article,
  section: 'research',
  evidence: 'human',
  updatedOn: '2026-12-29',
}));
