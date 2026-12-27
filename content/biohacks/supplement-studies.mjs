export const supplementStudies = [
  {
    id: 'creatine-strength', section: 'research', category: 'supplements', evidence: 'human', updatedOn: '2026-12-28',
    sourceIds: ['creatineStrengthReview', 'creatineStrengthUpdate', 'creatineFiveGramTrial', 'creatineSafety', 'patrickInterview', 'creatineCognitionTrial', 'creatineCognitionReview', 'creatineEfsa', 'creatineSleepTrial'],
    researchProtocol: [
      {
        title: {en: 'Strength and lean mass', bg: 'Сила и чиста телесна маса'},
        body: {
          en: 'A common maintenance amount in exercise studies is 3–5 g/day of creatine monohydrate. In a small 12-week trial, older women who took 5 g/day and did strength exercise three days a week gained more strength and lean mass than those who exercised with placebo.',
          bg: 'В изпитвания с упражнения често се използва поддържащо количество от 3–5 г креатин монохидрат дневно. В малко 12-седмично изпитване по-възрастни жени приемат по 5 г дневно и правят силови упражнения три дни седмично. Силата и чистата им телесна маса се увеличават повече, отколкото при упражнения с плацебо.',
        },
        sourceIds: ['creatineFiveGramTrial', 'creatineSafety'],
      },
      {
        title: {en: 'Memory and everyday thinking', bg: 'Памет и мислене в ежедневието'},
        body: {
          en: 'A trial in 123 adults tested 5 g/day for six weeks and found at most a small, uncertain effect. A pooled review suggests a possible memory benefit. EFSA found the evidence insufficient to establish a general cognition benefit.',
          bg: 'Изпитване при 123 възрастни използва 5 г дневно за шест седмици и намира най-много малък, несигурен ефект. Обединен преглед подсказва възможна полза за паметта. Според EFSA данните са недостатъчни за установяване на обща полза за мисловните способности.',
        },
        sourceIds: ['creatineCognitionTrial', 'creatineCognitionReview', 'creatineEfsa'],
      },
      {
        title: {en: 'Thinking after a night without sleep', bg: 'Мислене след нощ без сън'},
        body: {
          en: 'In a lab study, 29 adults took one 0.2 g/kg dose during a 21-hour period awake. Compared with placebo, performance dropped less on some reasoning and attention tasks. This large, one-off amount was tested under supervision. Effects on normal sleep and recovery remain unknown.',
          bg: 'В лабораторно изпитване 29 възрастни получават еднократна доза от 0,2 г/кг в рамките на 21 часа будуване. В сравнение с плацебо представянето им спада по-малко при някои задачи за логика и внимание. Голямата еднократна доза е изпитана под наблюдение. Ефектът върху нормалния сън и възстановяването остава неизвестен.',
        },
        sourceIds: ['creatineSleepTrial'],
      },
    ],
    study: {
      preview: {
        label: {en: 'Human studies · strength and thinking', bg: 'Изпитвания при хора · сила и мислене'},
        summary: {
          en: 'Trials found a strength benefit with exercise. Lab studies found early signs for thinking after sleep loss.',
          bg: 'Изпитванията показват полза за силата при упражнения и ранни данни за мисленето след недоспиване.',
        },
      },
      measures: [
        {
          value: {en: '+1.37 kg', bg: '+1,37 кг'},
          label: {en: 'Average extra lean mass with creatine and training vs training with placebo', bg: 'Средно повече чиста маса при тренировки с креатин спрямо тренировки с плацебо'},
        },
        {
          value: {en: '721 adults', bg: '721 възрастни'},
          label: {en: 'Across 22 strength-training trials', bg: 'В 22 изпитвания със силови тренировки'},
        },
      ],
      mechanism: [
        {
          title: {en: 'How muscle and brain cells recharge', bg: 'Как мускулите и мозъкът възстановяват енергията си'},
          body: {
            en: 'Muscle and brain cells store some creatine as phosphocreatine. It helps replenish ATP, the fuel cells use when they work. This helps explain why researchers study both repeated muscle effort and thinking when the brain is under strain from sleep loss.',
            bg: 'Мускулните и мозъчните клетки съхраняват част от креатина като фосфокреатин. Той помага за възстановяването на АТФ, горивото, което клетките използват при работа. Затова учените изследват креатина и при повтарящо се мускулно усилие, и при мисловни задачи, когато мозъкът е натоварен от недоспиване.',
          },
        },
        {
          title: {en: 'How to read lean mass', bg: 'Какво означава чиста маса'},
          body: {
            en: 'Lean mass includes body water. Creatine can increase water held in muscle, so some of the weight change can come from water. The review also found greater strength gains on chest and leg presses.',
            bg: 'Чистата телесна маса включва и вода. Креатинът може да увеличи водата в мускулите, така че част от промяната в теглото може да се дължи на това. Прегледът установява и по-голямо повишение на силата при упражнения за гърди и крака.',
          },
        },
      ],
    },
    en: {
      title: 'Creatine for everyday strength. What about the brain?',
      summary: 'Older adults who took creatine alongside strength exercise gained more strength and lean mass in a review of 22 trials. Smaller studies also suggest it may help with some thinking tasks after a night without sleep.',
      findings: 'Strength exercise in the 22 trials generally took place two or three times a week. A separate 2026 review still found a small strength benefit, while the results for muscle mass and physical function were uncertain. Studies of thinking tested very different doses and circumstances, from normal daily use to a single dose during sleep loss.',
      whyItMatters: 'Leg strength helps you stand up from a low seat, carry shopping and stay independent as you age. Creatine may add a small strength benefit to regular resistance exercise. The brain research is earlier. Possible reductions in performance loss after a missed night of sleep are different from feeling more alert every day or sleeping better.',
      action: 'If you are curious about creatine, tell your healthcare provider which outcome matters to you and bring the product label and your medication list. Ask whether creatine monohydrate fits your health history and whether you need to change how you interpret kidney blood tests.',
      safety: 'Creatine can increase water weight and cause stomach discomfort. Check first with a healthcare professional if you have kidney disease. Tell them about creatine before a kidney blood test. The sleep-loss studies used large single doses under supervision.',
    },
    bg: {
      title: 'Креатин за сила в ежедневието. А за мозъка?',
      summary: 'Преглед на 22 изпитвания показва повече сила и чиста телесна маса при по-възрастни хора, които съчетават креатин със силови упражнения. По-малки проучвания подсказват възможна полза за някои мисловни задачи след безсънна нощ.',
      findings: 'Силовите упражнения в 22-те изпитвания обикновено са два или три пъти седмично. Отделен преглед от 2026 г. отчита малка полза за силата, но резултатите за мускулната маса и физическите способности са несигурни. Изпитванията за мислене използват много различни дози и условия, от всекидневен прием до еднократна доза при недоспиване.',
      whyItMatters: 'Силата на краката ви помага да станете от нисък стол, да носите покупки и да запазите самостоятелността си с възрастта. Креатинът може да добави малка полза за силата към редовните упражнения със съпротивление. Данните за мозъка са по-ранни. По-доброто справяне с някои задачи след безсънна нощ не показва, че ще сте по-бодри всеки ден или ще спите по-добре.',
      action: 'Ако обмисляте креатин, кажете на медицинския си специалист какъв резултат ви интересува и покажете етикета на продукта и списъка с лекарствата си. Попитайте дали креатин монохидрат е подходящ за вас и дали приемът може да повлияе на тълкуването на бъбречните изследвания.',
      safety: 'Креатинът може да увеличи теглото чрез задържане на вода и да причини стомашен дискомфорт. При бъбречно заболяване първо се консултирайте с медицински специалист. Кажете за приема преди кръвни изследвания за бъбречна функция. При изпитванията с недоспиване използват големи еднократни дози под наблюдение.',
    },
  },
];
