const pair = ([en, bg]) => ({en, bg});
const source = (url, en, bg) => ({url, label: {en, bg}});

export const newSources = {
  psylliumTrial: source('https://pubmed.ncbi.nlm.nih.gov/30239559/', 'Jovanovski and colleagues · Psyllium trial review', 'Jovanovski и съавтори · Преглед на изпитванията с псилиум'),
  psylliumSafety: source('https://medlineplus.gov/druginfo/meds/a601104.html', 'MedlinePlus · Psyllium', 'MedlinePlus · Псилиум'),
  zincColdReview: source('https://www.cochrane.org/evidence/CD014914_zinc-prevention-and-treatment-common-cold', 'Cochrane · Zinc for the common cold', 'Cochrane · Цинк при настинка'),
  zincSafety: source('https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/', 'NIH · Zinc and medication interactions', 'NIH · Цинк и лекарствени взаимодействия'),
  vitalAutoimmune: source('https://doi.org/10.1136/bmj-2021-066452', 'VITAL trial · Vitamin D and autoimmune diagnoses', 'Изпитване VITAL · Витамин D и автоимунни диагнози'),
  vitalFractures: source('https://doi.org/10.1056/NEJMoa2202106', 'VITAL trial · Vitamin D3 and fractures', 'Изпитване VITAL · Витамин D3 и фрактури'),
  vitalFollowUp: source('https://pubmed.ncbi.nlm.nih.gov/38272846/', 'VITAL · Two years of follow-up after the trial', 'VITAL · Две години проследяване след изпитването'),
  vitaminDSafety: source('https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/', 'NIH · Vitamin D', 'NIH · Витамин D'),
  proteinTraining: source('https://pubmed.ncbi.nlm.nih.gov/28698222/', 'Morton and colleagues · Protein during resistance training', 'Morton и съавтори · Протеин при силови тренировки'),
  pulseReview: source('https://pubmed.ncbi.nlm.nih.gov/24710915/', 'Ha and colleagues · Legumes and LDL cholesterol', 'Ha и съавтори · Бобови храни и LDL холестерол'),
  predimed: source('https://doi.org/10.1056/NEJMoa1800389', 'PREDIMED · Corrected Mediterranean diet trial report', 'PREDIMED · Коригиран доклад за средиземноморското хранене'),
  beetrootTrial: source('https://pubmed.ncbi.nlm.nih.gov/25421976/', 'Kapil and colleagues · Beetroot juice and blood pressure', 'Kapil и съавтори · Сок от цвекло и кръвно налягане'),
  blueberryTrial: source('https://pubmed.ncbi.nlm.nih.gov/31136659/', 'Curtis and colleagues · Blueberries and blood vessel function', 'Curtis и съавтори · Боровинки и функция на кръвоносните съдове'),
  broccoliTrial: source('https://pubmed.ncbi.nlm.nih.gov/24913818/', 'Egner and colleagues · Broccoli sprout beverage trial', 'Egner и съавтори · Изпитване с напитка от кълнове на броколи'),
  airSafety: source('https://www.airnow.gov/aqi/aqi-basics/', 'AirNow · Using the Air Quality Index', 'AirNow · Как да използваме индекса за качество на въздуха'),
  sproutSafety: source('https://www.foodsafety.gov/people-at-risk', 'FoodSafety.gov · Food safety for people at higher risk', 'FoodSafety.gov · Безопасност на храните при повишен риск'),
};

const study = ({id, category, sourceIds, researchProtocol, label, lead, measure, mechanism, en, bg, updatedOn = '2026-12-28'}) => ({
  id, category, sourceIds, researchProtocol, en, bg,
  section: 'research', evidence: 'human', updatedOn,
  study: {
    preview: {label: pair(label), summary: pair(lead)},
    measures: measure.map(([value, name]) => ({value: pair(value), label: pair(name)})),
    mechanism: mechanism.map(([title, body]) => ({title: pair(title), body: pair(body)})),
  },
});

export const newStudies = [
  study({
    id: 'psyllium-ldl', category: 'supplements', sourceIds: ['psylliumTrial', 'psylliumSafety'],
    researchProtocol: [
      {
        title: {en: 'Typical trial amount', bg: 'Типично количество в изпитванията'},
        body: {
          en: 'The median tested amount was about 10.2 g of psyllium daily. Across trials lasting at least three weeks, LDL was about 0.33 mmol/L lower. Ask a pharmacist about water and spacing from medicines before using a product.',
          bg: 'Типичното количество (медианата) е около 10,2 г псилиум дневно. В изпитвания с продължителност поне три седмици LDL е с около 0,33 mmol/L по-нисък. Преди прием попитайте фармацевт за количеството вода и интервала спрямо лекарствата си.',
        },
        sourceIds: ['psylliumTrial'],
      },
    ],
    label: ['Review of 28 trials', 'Преглед на 28 изпитвания'],
    lead: ['A fiber supplement lowered LDL cholesterol by 0.33 mmol/L on average.', 'Добавка с фибри понижи LDL холестерола средно с 0,33 mmol/L.'],
    measure: [[['−0.33 mmol/L', '−0,33 mmol/L'], ['Average LDL difference', 'Средна разлика в LDL']], [['1,924', '1 924'], ['Participants', 'Участници']]],
    mechanism: [[['A gel that changes what gets recycled', 'Гел, който променя какво се усвоява повторно'], ['Psyllium absorbs water and forms a gel in the gut. The gel can reduce how much bile acid is recycled. The liver then uses cholesterol to make more.', 'Псилиумът поема вода и образува гел в червата. Гелът може да намали повторното усвояване на жлъчни киселини. Черният дроб използва холестерол, за да произведе нови.']]],
    en: {title: 'Psyllium brought LDL down across 28 trials', summary: 'A review of randomized trials found that people who took psyllium ended up with lower LDL cholesterol than those in the comparison groups.', findings: 'The trials lasted at least three weeks and included people with and without high cholesterol. The review also found lower non-HDL cholesterol and apolipoprotein B.', whyItMatters: 'LDL contributes to plaque in arteries over time. A modest drop can be meaningful when you are working on your overall heart risk. These trials measured blood lipids. They did not track whether psyllium prevented heart attacks or strokes.', action: 'If you are working on your LDL, ask a pharmacist whether psyllium fits your medication schedule. Use the water and mixing directions on the product.', safety: 'Avoid swallowing dry psyllium or using it if you have trouble swallowing. Ask about spacing it from medicines. Continue prescribed cholesterol treatment unless your clinician advises a change.'},
    bg: {title: 'Псилиумът понижи LDL холестерола в преглед на 28 изпитвания', summary: 'Преглед на рандомизирани изпитвания установи по-нисък LDL холестерол при хората, приемали псилиум, спрямо групите за сравнение.', findings: 'Изпитванията продължават поне три седмици и включват хора със и без висок холестерол. Спад има и при не-HDL холестерола и аполипопротеин B.', whyItMatters: 'С времето LDL допринася за натрупването на плаки в артериите. Умерен спад може да има значение като част от грижата за сърдечносъдовия риск. Изпитванията измерват мазнините в кръвта. Те не проследяват дали псилиумът предпазва от инфаркт или инсулт.', action: 'Ако се опитвате да понижите LDL, попитайте фармацевт дали псилиумът е съвместим с графика за прием на лекарствата ви. Спазвайте указанията за смесване с вода.', safety: 'Не приемайте псилиум сух или при затруднено преглъщане. Проверете какъв интервал е нужен спрямо лекарствата. Продължете предписаното лечение, освен ако лекарят ви не го промени.'},
  }),
  study({
    id: 'zinc-cold', category: 'supplements', sourceIds: ['zincColdReview', 'zincSafety'],
    researchProtocol: [
      {
        title: {en: 'Oral lozenges in trials', bg: 'Таблетки за смучене в изпитванията'},
        body: {
          en: 'Zinc gluconate lozenge trials used 45–276 mg of elemental zinc per day for short periods. These trial amounts exceed the usual adult upper limit in the NIH reference. The review did not identify a standard effective dose. Discuss formulation and safe duration with a pharmacist.',
          bg: 'В изпитванията с таблетки за смучене с цинков глюконат използват 45–276 мг елементарен цинк дневно за кратки периоди. Тези количества надвишават обичайната горна граница за възрастни според NIH. Прегледът не установява стандартна ефективна доза. Обсъдете формата и безопасната продължителност с фармацевт.',
        },
        sourceIds: ['zincColdReview', 'zincSafety'],
      },
    ],
    label: ['Cochrane review', 'Преглед на Cochrane'],
    lead: ['Colds ended about two days earlier in the pooled results. The estimate is uncertain.', 'В общия анализ настинките отшумяват около два дни по-рано. Оценката е несигурна.'],
    measure: [[['−2.37 days', '−2,37 дни'], ['Average estimate', 'Средна оценка']], [['8 trials', '8 изпитвания'], ['Studies behind the estimate', 'Изпитвания зад оценката']]],
    mechanism: [[['Zinc and the first immune response', 'Цинкът и първият имунен отговор'], ['Immune cells use zinc to send signals. A lozenge also exposes the tissues of the mouth and throat directly to zinc. The trials could not pin the result on a particular mechanism or formulation.', 'Имунните клетки използват цинк при предаване на сигнали. Таблетките за смучене доставят цинк директно до устата и гърлото. Изпитванията не установяват конкретен механизъм или най-подходяща форма.']]],
    en: {title: 'Could zinc take two days off a cold?', summary: 'A Cochrane review found that a cold may end sooner when people take zinc after symptoms begin. Results varied widely across trials and side effects were more common.', findings: 'The estimate came from eight treatment studies with 972 participants. The review did not find a clear prevention benefit or establish a preferred product.', whyItMatters: 'A shorter cold could mean getting back to work, sleep or caring for family sooner. That is a quality-of-life result. The studies varied widely and the evidence is uncertain. They did not show a clear benefit from taking zinc routinely to prevent colds.', action: 'If you want to try an oral zinc lozenge when a cold starts, ask a pharmacist to check the formulation, directions and interactions before use.', safety: 'Avoid zinc sprays and gels for the nose because they can damage the sense of smell. Oral zinc can cause nausea or a bad taste, interact with some antibiotics and lower copper levels with prolonged high intake.'},
    bg: {title: 'Може ли цинкът да съкрати настинката с два дни?', summary: 'Преглед на Cochrane установи, че настинката може да отшуми по-рано, ако цинкът се приема след първите симптоми. Резултатите се различават значително, а нежеланите реакции са по-чести.', findings: 'Оценката идва от осем изпитвания за лечение с общо 972 участници. Прегледът не установява ясен ефект при профилактика или най-подходящ продукт.', whyItMatters: 'По-кратка настинка може да означава по-бързо връщане на работа, по-спокоен сън или възможност отново да се грижите за близките си. Това е полза за качеството на живот. Резултатите се различават силно и остават несигурни. Не се вижда убедителна полза от редовен прием за предпазване от настинки.', action: 'Ако обмисляте цинкова таблетка за смучене при първи признаци на настинка, попитайте фармацевт за формата, указанията и взаимодействията.', safety: 'Избягвайте спрейове и гелове с цинк за нос, тъй като могат да увредят обонянието. Цинкът през устата може да причини гадене или неприятен вкус, да взаимодейства с антибиотици и при продължителен висок прием да понижи медта.'},
  }),
  study({
    id: 'vitamin-d-autoimmunity', category: 'supplements', updatedOn: '2026-12-29',
    sourceIds: ['vitalAutoimmune', 'vitalFollowUp', 'vitalFractures', 'vitaminDSafety', 'vitaminDEfsa'],
    researchProtocol: [
      {
        title: {en: 'Vitamin D₃ in VITAL', bg: 'Витамин D₃ във VITAL'},
        body: {
          en: 'Participants received 2,000 IU (50 µg) daily for a median of 5.3 years. This was the amount studied for autoimmune diagnoses in older adults. A clinician can assess the total vitamin D from your products and what fits your bone health or deficiency risk.',
          bg: 'Участниците приемат 2000 IU (50 мкг) дневно за типичен период от 5,3 години. Това е изследваното количество за автоимунни диагнози при по-възрастни хора. Лекар може да оцени общия прием от продуктите ви и какво е подходящо за костите и риска от дефицит.',
        },
        sourceIds: ['vitalAutoimmune'],
      },
      {
        title: {en: 'Adult dietary reference', bg: 'Референтен хранителен прием за възрастни'},
        body: {
          en: 'EFSA’s adequate intake is 600 IU (15 µg) daily for adults, assuming minimal vitamin D production from sun exposure. This is a population nutrition reference.',
          bg: 'EFSA определя адекватен прием от 600 IU (15 мкг) дневно за възрастни при минимално образуване на витамин D от слънцето. Това е обща референтна стойност за хранителния прием.',
        },
        sourceIds: ['vitaminDEfsa'],
      },
    ],
    label: ['VITAL randomized trial', 'Рандомизирано изпитване VITAL'],
    lead: ['Five years of follow-up revealed a signal for fewer new autoimmune diagnoses.', 'При петгодишно проследяване се появи сигнал за по-малко нови автоимунни диагнози.'],
    measure: [[['123 vs 155', '123 срещу 155'], ['Confirmed diagnoses with vitamin D vs placebo', 'Потвърдени диагнози с витамин D спрямо плацебо']], [['5.3 years', '5,3 години'], ['Median follow-up', 'Медиана на проследяването']]],
    mechanism: [[['Immune cells can respond to vitamin D', 'Имунните клетки могат да реагират на витамин D'], ['Some immune cells have vitamin D receptors. These receptors can influence signals involved in inflammation and in how the immune system tolerates the body’s own tissues.', 'Някои имунни клетки имат рецептори за витамин D. Те могат да влияят на сигналите за възпаление и на начина, по който имунната система понася собствените тъкани.']]],
    en: {title: 'Vitamin D3 showed an autoimmune prevention signal in VITAL', summary: 'The group assigned vitamin D had fewer confirmed autoimmune diagnoses over roughly five years. The confidence interval was close to no difference.', findings: 'VITAL randomized 25,871 older U.S. adults and used medical records to check reported diagnoses. The result combines several different illnesses. The trial could not establish a clear benefit for any one of them. Two years after the trial ended, the groups had similar overall rates.', whyItMatters: 'Autoimmune conditions can affect joints, energy and daily function for years. VITAL counted confirmed diagnoses and found a lower combined rate during the trial, but the difference was no longer clear two years later. A separate VITAL analysis found no clear reduction in fractures in adults who were enrolled without being selected for vitamin D deficiency or low bone density.', action: 'Review how much vitamin D you already take across all your products. Ask a clinician whether your intake, bone health or risk of deficiency warrants a change.', safety: 'Avoid adding high-dose vitamin D to an existing supplement without medical advice. Excess can raise calcium and harm the kidneys. Follow specialist advice if you have a calcium or kidney disorder.'},
    bg: {title: 'VITAL откри сигнал за по-малко автоимунни диагнози с витамин D3', summary: 'В групата с витамин D има по-малко потвърдени автоимунни диагнози за около пет години. Статистическата оценка е близо до границата, при която няма разлика.', findings: 'В изпитването VITAL 25 871 по-възрастни американци са разпределени на случаен принцип. Диагнозите са проверени по медицински документи. Анализът обединява няколко заболявания и не установява ясен ефект за някое поотделно. Две години след края на изпитването общата честота е сходна в двете групи.', whyItMatters: 'Автоимунните заболявания могат с години да засягат ставите, енергията и ежедневните дейности. VITAL отчита потвърдени диагнози и установява по-ниска обща честота в хода на изпитването. Две години по-късно разликата вече не е убедителна. Отделен анализ на VITAL не установява ясно намаление на фрактурите при възрастни, които не са подбирани по дефицит на витамин D или ниска костна плътност.', action: 'Проверете общото количество витамин D във всички добавки, които приемате. Обсъдете с лекар дали храненето, състоянието на костите или рискът от недостиг налагат промяна.', safety: 'Не добавяйте високи дози без медицинска консултация. Излишъкът може да повиши калция и да увреди бъбреците. Спазвайте препоръките на специалист, ако имате проблем с калция или бъбречно заболяване.'},
  }),
  study({
    id: 'protein-strength', category: 'supplements', sourceIds: ['proteinTraining', 'creatineSafety', 'proteinEfsa'],
    researchProtocol: [
      {
        title: {en: 'Total protein with exercise', bg: 'Общ прием на протеин при упражнения'},
        body: {
          en: 'In the training review, the average extra lean-mass benefit leveled off around 1.6 g/kg/day of total protein from food and supplements. This is a training estimate, with uncertainty around the exact cutoff.',
          bg: 'В прегледа на тренировъчните изпитвания допълнителната полза за чистата маса се изравнява около общ прием от 1,6 г/кг дневно от храна и добавки. Това е приблизителна стойност при тренировки, а точната граница е несигурна.',
        },
        sourceIds: ['proteinTraining'],
      },
      {
        title: {en: 'Adult dietary reference', bg: 'Референтен хранителен прием за възрастни'},
        body: {
          en: 'EFSA’s general adult reference is 0.83 g/kg/day of total protein, or about 58 g/day for a 70 kg adult. A clinician or dietitian can help interpret needs that differ from this reference.',
          bg: 'Общата референтна стойност на EFSA е 0,83 г/кг протеин дневно, или около 58 г за възрастен с тегло 70 кг. Лекар или диетолог може да прецени индивидуалните нужди.',
        },
        sourceIds: ['proteinEfsa'],
      },
    ],
    label: ['Review of 49 trials', 'Преглед на 49 изпитвания'],
    lead: ['Protein added a small lean-mass gain when people trained with resistance.', 'Допълнителният протеин даде малко предимство за чистата маса при силови тренировки.'],
    measure: [[['+0.30 kg', '+0,30 кг'], ['Average additional fat-free mass', 'Средна допълнителна чиста маса']], [['49 trials', '49 изпитвания'], ['Studies in the review', 'Изпитвания в прегледа']]],
    mechanism: [[['Training gives the signal, protein supplies the building blocks', 'Тренировката дава сигнал, протеинът осигурява градивни елементи'], ['Resistance exercise stimulates muscle repair and growth. Dietary protein supplies amino acids for that process. The amount already in the diet affects how much extra protein can contribute.', 'Силовите упражнения стимулират възстановяването и растежа на мускулите. Протеинът доставя аминокиселини за този процес. Ползата от допълнителен прием зависи от храненето досега.']]],
    en: {title: 'Protein and the muscle you need as you age', summary: 'In a review of 49 trials, people who added protein during a strength program gained about 0.30 kg more fat-free mass on average.', findings: 'The review combined 1,863 healthy adults. The extra gain was small and varied. Fat-free mass includes muscle, water and other tissues.', whyItMatters: 'Muscle helps you carry a bag, get up from a low seat and stay active after illness. The extra lean mass in these trials was small and came alongside regular strength exercise. How much protein you already get from meals affects how much extra may help.', action: 'Look at what you get from an ordinary day of meals, such as yogurt, eggs, beans or fish. If you are considering a powder, ask a clinician or dietitian how much protein you need in total and whether a supplement would help you reach it.', safety: 'If you have kidney disease, a food allergy or a prescribed protein target, confirm what fits with your clinician or dietitian.'},
    bg: {title: 'Протеин за мускулите, на които разчитате с възрастта', summary: 'В преглед на 49 изпитвания хората, които добавят протеин към силовата си програма, качват средно с около 0,30 кг повече чиста маса.', findings: 'Прегледът обединява 1 863 здрави възрастни. Допълнителната промяна е малка и варира. Чистата маса включва мускулите, водата и други тъкани.', whyItMatters: 'Мускулите ви помагат да носите покупки, да ставате от нисък стол и да се върнете към движение след боледуване. В изпитванията допълнителното покачване на чистата маса е малко и се наблюдава при редовни силови упражнения. Ползата от допълнителен протеин зависи от това колко вече получавате с храната.', action: 'Вижте колко белтъчини получавате в обичаен ден от храни като кисело мляко, яйца, боб или риба. Ако обмисляте протеин на прах, попитайте лекар или диетолог какъв общ прием ви е нужен и дали добавката ще ви помогне да го достигнете.', safety: 'Ако имате бъбречно заболяване, хранителна алергия или предписан прием на белтъчини, обсъдете подходящия вариант с лекар или диетолог.'},
  }),
  study({
    id: 'beans-ldl', category: 'food', sourceIds: ['pulseReview', 'pulseUpdate'],
    researchProtocol: [
      {
        title: {en: 'Typical portion across 38 trials', bg: 'Типична порция в 38 изпитвания'},
        body: {
          en: 'The median was 130 g of whole pulses daily, about half to two-thirds of a cup, for a median of six weeks. LDL was 0.14 mmol/L lower on average. Beans, chickpeas, peas and lentils all featured in the evidence.',
          bg: 'Типичната порция (медианата) е 130 г цели бобови дневно, приблизително половин до две трети чаша, за типичен период от шест седмици. LDL е средно с 0,14 mmol/L по-нисък. Данните включват фасул, нахут, грах и леща.',
        },
        sourceIds: ['pulseUpdate'],
      },
    ],
    label: ['Review of 38 trials', 'Преглед на 38 изпитвания'],
    lead: ['Beans, lentils and chickpeas lowered LDL a little when they were eaten regularly.', 'Редовната консумация на боб, леща и нахут доведе до малък спад в LDL.'],
    measure: [[['−0.14 mmol/L', '−0,14 mmol/L'], ['Average LDL difference', 'Средна разлика в LDL']], [['38 trials', '38 изпитвания'], ['Studies in the review', 'Изпитвания в прегледа']]],
    mechanism: [[['Fiber and what goes on the rest of the plate', 'Фибрите и останалата част от чинията'], ['Soluble fiber from legumes can change how the gut reabsorbs bile acids. Legumes also change the balance of a meal when they replace other foods.', 'Разтворимите фибри в бобовите храни могат да променят повторното усвояване на жлъчни киселини. Бобовите храни променят и състава на храненето, когато заменят други продукти.']]],
    en: {title: 'A serving of beans put a dent in LDL cholesterol', summary: 'An updated review of 38 trials found slightly lower LDL when people ate beans, lentils, peas or chickpeas regularly. The typical amount tested was about half to two-thirds of a cup daily.', findings: 'The updated review included 2,095 people and pooled diets tested for at least three weeks. It also found reductions in two other markers of particles that can contribute to plaque, non-HDL cholesterol and apolipoprotein B.', whyItMatters: 'An everyday lunch or dinner can make a small difference to LDL, a driver of plaque buildup in arteries. The updated trial review points to a useful change in a blood marker. Whether this amount of beans alone prevents strokes or heart attacks was outside these trials.', action: 'Try lentils instead of some of the meat in a stew or add rinsed canned chickpeas to a salad you already make.', safety: 'Add beans gradually if they make you uncomfortable. Keep prescribed dietary limits in mind.'},
    bg: {title: 'Порция бобови храни помогна за по-нисък LDL холестерол', summary: 'Обновен преглед на 38 изпитвания открива малко по-нисък LDL при редовна консумация на фасул, леща, грах или нахут. Типичното изследвано количество е около половин до две трети чаша дневно.', findings: 'Обновеният преглед включва 2095 души и обединява режими, изпитани поне три седмици. Отчетен е спад и в два други показателя за частици, които могат да допринесат за плаки, не-HDL холестерол и аполипопротеин B.', whyItMatters: 'Един обичаен обяд или вечеря може леко да понижи LDL, който участва в натрупването на плаки в артериите. Обновеният преглед отчита промяна в кръвен показател. Дали само това количество бобови предпазва от инсулт или инфаркт не е проверено в тези изпитвания.', action: 'Заменете част от месото в яхния с леща или добавете изплакнат консервиран нахут към позната салата.', safety: 'Добавяйте постепенно, ако бобовите храни ви дразнят. Съобразете се с предписаните ограничения в храненето.'},
  }),
  study({
    id: 'olive-oil-heart', category: 'food', sourceIds: ['predimed'],
    researchProtocol: [
      {
        title: {en: 'Olive oil in PREDIMED', bg: 'Зехтин в PREDIMED'},
        body: {
          en: 'Four tablespoons of extra-virgin olive oil per day was the trial’s target within a Mediterranean pattern rich in plant foods and including fish. The full pattern was tested. The study cannot isolate the effect of this amount of oil on its own.',
          bg: 'Целта в изпитването е четири супени лъжици зехтин екстра върджин дневно в рамките на средиземноморско хранене, богато на растителни храни и включващо риба. Изпитан е целият модел. Отделният ефект на това количество зехтин не може да се определи от проучването.',
        },
        sourceIds: ['predimed'],
      },
    ],
    label: ['PREDIMED trial', 'Изпитване PREDIMED'],
    lead: ['High-risk adults assigned a Mediterranean diet with olive oil had fewer major cardiovascular events.', 'При хора с висок риск средиземноморският режим със зехтин се свързва с по-малко сериозни сърдечносъдови събития.'],
    measure: [[['0.69', '0,69'], ['Relative event rate in the adjusted analysis', 'Относителна честота в коригирания анализ']], [['4.8 years', '4,8 години'], ['Median follow-up', 'Медиана на проследяването']]],
    mechanism: [[['Why the whole plate matters', 'Защо е важна цялата чиния'], ['Olive oil contains mainly unsaturated fats. The study also encouraged vegetables, legumes, fish and other Mediterranean foods. Different parts of that pattern can affect cholesterol and blood pressure.', 'Зехтинът съдържа главно ненаситени мазнини. В изпитването се насърчава и консумацията на зеленчуци, бобови храни и риба. Различни части на режима могат да влияят на холестерола и кръвното налягане.']]],
    en: {title: 'Fewer heart attacks, strokes and cardiovascular deaths on a Mediterranean menu', summary: 'In a Spanish study of adults at high cardiovascular risk, the Mediterranean diet group supplied with extra-virgin olive oil had fewer major events than the group advised to reduce fat.', findings: 'The corrected analysis accounted for problems in how some participants were assigned. The main result combined heart attack, stroke and death from cardiovascular causes. The olive oil was part of a complete eating pattern.', whyItMatters: 'Fewer heart attacks and strokes can mean more years of independent life. PREDIMED counted those events in people with a high cardiovascular risk. The benefits were seen with a Mediterranean eating pattern that used olive oil as one part of the diet.', action: 'Try replacing butter with extra-virgin olive oil in a meal that also has vegetables and beans or fish.', safety: 'Continue prescribed cardiovascular treatment. If you have been told to follow a special diet, tailor substitutions with your care team.'},
    bg: {title: 'По-малко инфаркти, инсулти и сърдечносъдови смъртни случаи при средиземноморски режим', summary: 'В испанско проучване при възрастни с висок сърдечносъдов риск групата на средиземноморски режим с екстра върджин зехтин има по-малко сериозни събития от групата със съвет за намаляване на мазнините.', findings: 'Коригираният анализ отчита проблеми в разпределянето на част от участниците. Основният резултат обединява инфаркт, инсулт и смърт от сърдечносъдова причина. Зехтинът е част от цялостен режим.', whyItMatters: 'По-малко инфаркти и инсулти могат да означават повече години самостоятелен живот. PREDIMED проследява тези събития при хора с висок сърдечносъдов риск. Ползата се наблюдава при средиземноморски начин на хранене, в който зехтинът е една от съставките.', action: 'Опитайте да замените масло с екстра върджин зехтин в ястие със зеленчуци и бобови храни или риба.', safety: 'Продължете предписаното сърдечносъдово лечение. Ако имате специален хранителен режим, съгласувайте промените с лекуващия екип.'},
  }),
  study({
    id: 'beetroot-pressure', category: 'food', sourceIds: ['beetrootTrial', 'beetrootReview'],
    researchProtocol: [
      {
        title: {en: 'Nitrate-rich juice used in the trial', bg: 'Богат на нитрати сок в изпитването'},
        body: {
          en: 'The trial used 250 mL daily for four weeks in adults with hypertension, compared with nitrate-depleted juice. Nitrate content varies by product and preparation. An ordinary serving of beetroot has not been shown to reproduce this effect.',
          bg: 'Възрастни с хипертония приемат по 250 мл дневно за четири седмици. Сравнението е със сок с отстранени нитрати. Съдържанието на нитрати зависи от продукта и приготвянето. Не е установено дали обичайна порция цвекло дава същия ефект.',
        },
        sourceIds: ['beetrootTrial', 'beetrootReview'],
      },
    ],
    label: ['Four-week randomized trial', 'Четириседмично рандомизирано изпитване'],
    lead: ['Participants with hypertension had lower day-and-night readings after nitrate-rich beetroot juice.', 'При участници с хипертония стойностите през деня и нощта спаднаха след сок от цвекло, богат на нитрати.'],
    measure: [[['−7.7 mmHg', '−7,7 mmHg'], ['24-hour systolic blood pressure', '24-часово систолно кръвно налягане']], [['68 adults', '68 възрастни'], ['Assigned to juice or placebo', 'Разпределени на сок или плацебо']]],
    mechanism: [[['From beetroot to a vessel signal', 'От цвеклото до сигнал за съдовете'], ['Bacteria in the mouth convert some dietary nitrate to nitrite. The body can convert that to nitric oxide, which helps blood vessels relax.', 'Бактериите в устата превръщат част от нитратите в нитрити. Организмът може да ги превърне в азотен оксид, който помага на кръвоносните съдове да се отпускат.']]],
    en: {title: 'Beetroot juice lowered 24-hour blood pressure in a small trial', summary: 'Adults with hypertension who drank nitrate-rich beetroot juice for four weeks had lower 24-hour blood pressure than at the start. Readings in the placebo group did not show a clear change.', findings: 'The study assigned 68 people to regular beetroot juice or a nitrate-depleted version. It measured blood pressure in the clinic, at home and with a wearable monitor. Longer-term clinical outcomes were outside the study.', whyItMatters: 'Keeping blood pressure in a healthy range protects the heart, kidneys and brain over the years. Nitrate-rich beetroot juice moved blood pressure in a small trial of people with hypertension. The size of the effect varies across studies, and long-term outcomes are uncertain.', action: 'Try grated or roasted beetroot as part of a meal. If you want to try concentrated juice for blood pressure, discuss it with your clinician and keep monitoring your readings.', safety: 'Keep taking prescribed medication. Ask before using concentrated beetroot if you have low blood pressure, take blood pressure medicines or follow a restricted diet.'},
    bg: {title: 'Сокът от цвекло понижи 24-часовото кръвно в малко изпитване', summary: 'При възрастни с хипертония 24-часовото кръвно налягане е по-ниско след четири седмици прием на сок от цвекло, богат на нитрати. В групата с плацебо няма ясна промяна.', findings: '68 души са разпределени на обичаен сок или сок с отстранени нитрати. Кръвното е измервано в кабинет, у дома и с преносим апарат. Проучването не проследява дългосрочни здравни събития.', whyItMatters: 'Поддържането на кръвното налягане в здравословни граници пази сърцето, бъбреците и мозъка с годините. Сокът от цвекло, богат на нитрати, повлиява налягането в малко изпитване при хора с хипертония. Ефектът се различава между проучванията, а дългосрочните резултати остават несигурни.', action: 'Опитайте настъргано или печено цвекло с храната. Ако обмисляте концентриран сок за кръвното, обсъдете го с лекар и продължете измерванията.', safety: 'Продължете предписаните лекарства. Попитайте лекар предварително за концентриран сок, ако имате ниско кръвно, приемате лекарства за кръвно или спазвате ограничителен режим.'},
  }),
  study({
    id: 'blueberries-arteries', category: 'food', sourceIds: ['blueberryTrial'],
    researchProtocol: [
      {
        title: {en: 'Portions in the six-month trial', bg: 'Порции в шестмесечното изпитване'},
        body: {
          en: 'Freeze-dried powder equivalent to 150 g of blueberries daily improved how much an artery widened. No clear benefit was seen at the equivalent of 75 g/day in the same trial.',
          bg: 'Прах от лиофилизирани боровинки, равностоен на 150 г боровинки дневно, подобрява разширяването на артерията. В същото изпитване няма убедителен ефект при количество, равностойно на 75 г дневно.',
        },
        sourceIds: ['blueberryTrial'],
      },
    ],
    label: ['Six-month randomized trial', 'Шестмесечно рандомизирано изпитване'],
    lead: ['An amount equal to one cup a day improved how well an arm artery widened in a trial.', 'Количество, равно на чаша дневно, подобри разширяването на артерия в ръката при изпитване.'],
    measure: [[['+1.45 points', '+1,45 пункта'], ['Change in artery widening on the higher intake', 'Промяна в разширяването на артерията при по-висок прием']], [['6 months', '6 месеца'], ['Trial duration', 'Продължителност на изпитването']]],
    mechanism: [[['What berry pigments might be doing', 'Какво може да правят пигментите в боровинките'], ['Blueberries contain anthocyanins, the pigments that make them blue. After digestion, compounds derived from these pigments may affect signals that help blood vessels dilate.', 'Боровинките съдържат антоцианини, които им придават син цвят. Получените при храносмилане вещества може да повлияят сигналите за разширяване на кръвоносните съдове.']]],
    en: {title: 'A daily cup of blueberries helped an artery open wider', summary: 'Over six months, the equivalent of one cup of blueberries a day improved a blood vessel function test in adults with metabolic syndrome.', findings: 'The 115 participants received one of two amounts of blueberry powder or a comparison powder. The higher amount improved dilation. Insulin resistance did not clearly change.', whyItMatters: 'Blood vessels need to widen when more blood is needed. A daily portion of blueberries improved a lab measure of that response in adults with metabolic syndrome. The trial did not measure heart attacks, strokes or energy levels.', action: 'Keep plain frozen blueberries ready to add to yogurt or oats. Fit the portion into meals you already eat.', safety: 'Use plain berries if you want to avoid extra sugar. Follow instructions from your care team if you have a prescribed diet.'},
    bg: {title: 'Чаша боровинки дневно помогна на артерията да се разширява повече', summary: 'За шест месеца количество, равно на чаша боровинки дневно, подобрява показател за функцията на съдовете при възрастни с метаболитен синдром.', findings: '115 участници получават две различни количества боровинки на прах или прах за сравнение. По-високото количество подобрява разширяването на артерията. Няма ясна промяна в инсулиновата резистентност.', whyItMatters: 'Кръвоносните съдове трябва да се разширяват, когато е нужен по-голям приток на кръв. Ежедневна порция боровинки подобрява лабораторен показател за тази реакция при хора с метаболитен синдром. Изпитването не измерва инфаркти, инсулти или усещане за енергия.', action: 'Дръжте неподсладени замразени боровинки за добавяне към кисело мляко или овес. Съобразете порцията с обичайното си хранене.', safety: 'Изберете плод без добавена захар, ако искате да я избегнете. Ако спазвате предписан режим, следвайте указанията на лекуващия екип.'},
  }),
  study({
    id: 'broccoli-air-pollution', category: 'food', sourceIds: ['broccoliTrial', 'airSafety', 'sproutSafety', 'mustardBroccoliTrial', 'patrickMustard', 'sulforaphaneAbsorption'],
    researchProtocol: [
      {
        title: {en: 'Broccoli sprout drink in the trial', bg: 'Напитка от кълнове на броколи в изпитването'},
        body: {
          en: 'The standardized drink supplied 600 µmol of glucoraphanin and 40 µmol of sulforaphane daily for 12 weeks. A serving of regular broccoli cannot be reliably matched to those amounts, and a protective food dose for pollution has not been established.',
          bg: 'Стандартизираната напитка осигурява 600 мкмол глюкорафанин и 40 мкмол сулфорафан дневно за 12 седмици. Порция обикновени броколи не може надеждно да се приравни към тези количества. Няма установена хранителна доза за защита от замърсяване.',
        },
        sourceIds: ['broccoliTrial'],
      },
    ],
    label: ['12-week randomized trial', '12-седмично рандомизирано изпитване'],
    lead: ['After a broccoli sprout drink, people excreted more of a breakdown product of benzene.', 'След напитка от кълнове на броколи участниците отделят повече от продукт на разграждане на бензена.'],
    measure: [[['+61%', '+61%'], ['Urinary marker of benzene processing', 'Показател в урината за преработване на бензен']], [['12 weeks', '12 седмици'], ['Trial duration', 'Продължителност на изпитването']]],
    mechanism: [[['How the body makes some pollutants easier to remove', 'Как организмът улеснява изхвърлянето на някои замърсители'], ['Broccoli sprouts supply compounds that can produce sulforaphane. It can activate enzymes that attach water-friendly molecules to certain chemicals so they are easier to excrete.', 'Кълновете на броколите доставят вещества, от които може да се образува сулфорафан. Той може да активира ензими, които свързват някои химикали с водоразтворими молекули и улесняват отделянето им.']]],
    en: {title: 'Broccoli sprouts changed how the body processed an air pollutant', summary: 'In a trial in China, people receiving a standardized broccoli sprout drink excreted 61% more of a benzene breakdown product in urine than the comparison group.', findings: 'The study measured chemical markers over 12 weeks. It did not establish that people had fewer symptoms or less disease, and typical portions of broccoli were outside the trial.', whyItMatters: 'Reducing pollution exposure helps protect the lungs and heart over time. The study gives a clue about how some foods may change the way the body handles certain pollutants. It measured substances in urine. Whether the drink reduces illness from pollution remains unknown.', action: 'For cooked broccoli, sprinkle a little ground mustard seed over it after cooking. Mustard supplies myrosinase, the enzyme that helps turn broccoli compounds into sulforaphane and can be inactivated by heat. In a small crossover trial, people who ate cooked broccoli with mustard had more of a sulforaphane breakdown product in their urine. When pollution is high, check local air quality and adjust the timing or location of outdoor exercise.', safety: 'Reducing exposure is the priority during pollution episodes. Raw sprouts can carry bacteria. Choose cooked sprouts if you are pregnant, older or immunocompromised. Skip mustard if you are allergic to it.'},
    bg: {title: 'Кълнове на броколи промениха как организмът обработва замърсител от въздуха', summary: 'В изпитване в Китай хората, които получават стандартизирана напитка от кълнове на броколи, отделят с 61% повече от продукт на разграждане на бензена в урината спрямо групата за сравнение.', findings: 'Измерват се химични показатели в продължение на 12 седмици. Проучването не установява по-малко симптоми или заболявания и не изследва обичайни порции броколи.', whyItMatters: 'Ограничаването на замърсяването, на което сме изложени, помага да пазим белите дробове и сърцето с годините. Изследването дава насока как някои храни могат да променят обработката на определени замърсители от организма. Измерени са вещества в урината. Остава неизвестно дали напитката намалява заболяванията от замърсяване.', action: 'Поръсете сготвените броколи с малко смлени синапени семена. Синапът осигурява мирозиназа, ензим, който помага за образуването на сулфорафан от вещества в броколите и може да се инактивира при нагряване. В малко кръстосано изпитване след консумация на сготвени броколи със синап участниците отделят повече от продукт на обмяната на сулфорафана в урината. При замърсяване проверете местния индекс за качество на въздуха и променете часа или мястото на движение навън.', safety: 'Ограничаването на излагането е приоритет при замърсен въздух. Суровите кълнове може да пренасят бактерии. Изберете сготвени кълнове, ако сте бременна, в напреднала възраст или с отслабен имунитет. При алергия към синап го пропуснете.'},
  }),
];
