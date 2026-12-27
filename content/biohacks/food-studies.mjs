export const foodStudies = [
  {
    id: 'earlier-dinner', section: 'research', category: 'food', evidence: 'human', updatedOn: '2026-12-28',
    sourceIds: ['mealTimingReview', 'mealTimingSafety', 'sinclairMeals'],
    researchProtocol: [
      {
        title: {en: 'How the review compared meal times', bg: 'Как прегледът сравнява часовете за хранене'},
        body: {
          en: 'Researchers grouped early schedules by a last meal before 17:00 and late schedules by a last meal after 19:00. They compared windows shorter than, equal to or longer than eight hours. These were study categories, and the ideal window length remains uncertain.',
          bg: 'Изследователите групират като ранни режимите с последно хранене преди 17:00 ч., а като късни тези след 19:00 ч. Те сравняват периоди за хранене под, равни на и над осем часа. Това са групи за сравнение, а най-подходящата продължителност остава несигурна.',
        },
        sourceIds: ['mealTimingReview'],
      },
    ],
    study: {
      preview: {
        label: {en: 'Review of 41 randomized trials', bg: 'Преглед на 41 рандомизирани изпитвания'},
        summary: {
          en: 'Earlier eating windows were linked to lower fasting insulin in randomized trials.',
          bg: 'В рандомизирани изпитвания по-ранните часове за хранене водят до по-нисък инсулин на гладно.',
        },
      },
      measures: [
        {
          value: {en: '−3.32 µIU/mL', bg: '−3,32 µIU/mL'},
          label: {en: 'Average difference in fasting insulin for earlier vs later eating windows', bg: 'Средна разлика в инсулина на гладно при по-ранен спрямо по-късен режим'},
        },
        {
          value: {en: '41 trials', bg: '41 изпитвания'},
          label: {en: 'Compared meal timing or the length of the eating window', bg: 'За часовете за хранене или продължителността на периода за хранене'},
        },
      ],
      mechanism: [
        {
          title: {en: 'Food is a time signal', bg: 'Храната е сигнал за часа'},
          body: {
            en: 'Organs such as the liver follow daily rhythms, and the time you eat helps set those rhythms. On average, the body handles the same meal differently earlier in the day than late at night.',
            bg: 'Органи като черния дроб следват дневни ритми. Часът на хранене помага да се настроят тези ритми. Средно организмът реагира различно на едно и също хранене по-рано през деня и късно вечер.',
          },
        },
        {
          title: {en: 'What fasting insulin measures', bg: 'Какво измерва инсулинът на гладно'},
          body: {
            en: 'Insulin helps move sugar out of the blood. A lower fasting level can be a clue about how the body manages glucose. Researchers still need long-term data to learn how much meal timing changes disease risk.',
            bg: 'Инсулинът помага захарта да премине от кръвта към клетките. По-ниското ниво на гладно може да даде насока как организмът регулира глюкозата. Трябват още дългосрочни данни, за да се разбере как часовете за хранене влияят на риска от заболявания.',
          },
        },
      ],
    },
    en: {
      title: 'The earlier dinner window that lowered fasting insulin',
      summary: 'A review of 41 trials found that people who confined meals to earlier hours had lower fasting insulin than those who followed later schedules.',
      findings: 'The researchers compared trials of different meal schedules and window lengths. They grouped windows by the time of the last meal. Compared with late windows, early windows lowered fasting insulin by an estimated 3.32 µIU/mL on average.',
      whyItMatters: 'Blood sugar control tends to get harder as people age. Lower fasting insulin is one sign that the body may need less insulin to manage glucose. The trials compared full eating schedules. Whether shifting just your usual dinner changes diabetes risk remains open.',
      action: 'If dinner often falls close to bedtime, move it earlier on a few days when that fits. Keep meals adequate and choose a schedule you can comfortably repeat.',
      safety: 'If you take insulin or other medicines that can cause low blood sugar, discuss meal timing with your diabetes team before changing your schedule.',
    },
    bg: {
      title: 'По-ранното хранене понижи инсулина на гладно',
      summary: 'Преглед на 41 изпитвания установява, че участниците, които се хранят в по-ранните часове, имат по-нисък инсулин на гладно от тези с по-късен режим.',
      findings: 'Учените сравняват различни часове и периоди за хранене. Разделят режимите според часа на последното хранене. При по-ранен режим инсулинът на гладно е средно с 3,32 µIU/mL по-нисък спрямо по-късния.',
      whyItMatters: 'С годините контролът на кръвната захар често става по-труден. По-ниският инсулин на гладно е един знак, че организмът може да се справя с глюкозата с по-малко инсулин. Изпитванията сравняват цели режими на хранене. Остава открито дали преместването само на вечерята влияе на риска от диабет.',
      action: 'Ако често вечеряте непосредствено преди лягане, опитайте да вечеряте по-рано в дни, в които това ви е удобно. Хранете се достатъчно и изберете режим, който можете да спазвате без затруднение.',
      safety: 'Ако приемате инсулин или други лекарства, които могат да понижат прекомерно кръвната захар, обсъдете промяната в часовете за хранене с лекаря, който проследява диабета ви.',
    },
  },
  {
    id: 'potassium-salt', section: 'research', category: 'food', evidence: 'human', updatedOn: '2026-12-28',
    sourceIds: ['saltStrokeTrial', 'whoSalt'],
    researchProtocol: [
      {
        title: {en: 'Salt blend in the stroke trial', bg: 'Състав на солта в изпитването за инсулт'},
        body: {
          en: 'Households used a blend of 75% sodium chloride and 25% potassium chloride in place of regular household salt for an average of 4.7 years. The change was a substitution. Check whether potassium salt is suitable for everyone sharing the meals.',
          bg: 'Домакинствата заменят обикновената сол със смес от 75% натриев хлорид и 25% калиев хлорид средно за 4,7 години. Сместа заема мястото на обичайната сол. Проверете дали калиевата сол е подходяща за всички, които ядат от храната.',
        },
        sourceIds: ['saltStrokeTrial', 'whoSalt'],
      },
    ],
    study: {
      preview: {
        label: {en: 'Randomized study in 600 villages', bg: 'Рандомизирано изпитване в 600 села'},
        summary: {
          en: 'A lower-sodium salt with added potassium cut the stroke rate by 14% in people at high risk.',
          bg: 'Сол с по-малко натрий и добавен калий намали честотата на инсултите с 14% при хора с висок риск.',
        },
      },
      measures: [
        {
          value: {en: '14% lower', bg: '14% по-ниска'},
          label: {en: 'Stroke rate with the substitute', bg: 'Честота на инсултите при прием на заместителя'},
        },
        {
          value: {en: '20,995 people', bg: '20 995 души'},
          label: {en: 'Enrolled in rural China', bg: 'Участници от селски райони на Китай'},
        },
      ],
      mechanism: [
        {
          title: {en: 'Why sodium matters for pressure', bg: 'Защо натрият влияе на кръвното налягане'},
          body: {
            en: 'A high sodium intake can make the body hold on to fluid, which can raise blood pressure. Replacing some of the sodium in cooking salt changes how much you get each day.',
            bg: 'Високият прием на натрий може да доведе до задържане на течности и повишаване на кръвното налягане. Замяната на част от натрия в солта за готвене променя дневния му прием.',
          },
        },
        {
          title: {en: 'Why potassium needs a safety check', bg: 'Кога трябва да внимаваме с калия'},
          body: {
            en: 'Potassium can help lower blood pressure when the body can clear the extra amount. Kidney disease and some medicines can make that harder, allowing potassium to build up in the blood.',
            bg: 'Калият може да помогне за понижаване на кръвното налягане, когато организмът може да отдели излишъка. Бъбречно заболяване и някои лекарства могат да затруднят отделянето и калият да се натрупа в кръвта.',
          },
        },
      ],
    },
    en: {
      title: 'A salt swap cut stroke rates by 14% in a high-risk group',
      summary: 'People in rural China who switched to a potassium-enriched, lower-sodium salt had fewer strokes over nearly five years than those who kept using regular salt.',
      findings: 'Researchers assigned 600 villages to regular salt or a substitute made with 25% potassium chloride. Participants had previously had a stroke or were at least 60 with high blood pressure. The stroke rate was 29.14 vs 33.65 per 1,000 person-years.',
      whyItMatters: 'Preventing a stroke can protect speech, movement and the ability to live independently. This is one of the studies in the library that counted strokes and deaths over years. The size of the benefit applies to the older, higher-risk adults studied.',
      action: 'If you use table salt, check the label for a lower-sodium blend that contains potassium. Before switching, check whether it is suitable for everyone who shares the food.',
      safety: 'Ask a clinician or pharmacist before using a potassium salt substitute if you have kidney disease, take potassium or medicines that raise it, or if you are pregnant. WHO’s recommendation also excludes children.',
    },
    bg: {
      title: 'Смяна на солта намали честотата на инсултите с 14% при висок риск',
      summary: 'В селски райони на Китай хората, които преминават към сол с по-малко натрий и повече калий, получават по-малко инсулти за близо пет години от тези, които продължават да използват обикновена сол.',
      findings: 'Учените разпределят на случаен принцип 600 села да използват обикновена сол или заместител с 25% калиев хлорид. Участниците са преживели инсулт или са на поне 60 години с високо кръвно налягане. Честотата е 29,14 спрямо 33,65 инсулта на 1000 човеко-години.',
      whyItMatters: 'Предпазването от инсулт може да съхрани говора, движението и възможността за самостоятелен живот. Това проучване проследява инсулти и смъртни случаи в продължение на години. Размерът на ползата се отнася до изследваните по-възрастни хора с повишен риск.',
      action: 'Ако използвате готварска сол, потърсете на етикета смес с по-малко натрий, която съдържа калий. Преди да я използвате, проверете дали е подходяща за всички, които ще ядат от храната.',
      safety: 'Посъветвайте се с лекар или фармацевт, преди да използвате заместител на солта с калий, ако имате бъбречно заболяване, приемате калий или лекарства, които го повишават, или сте бременна. Препоръката на СЗО не обхваща и деца.',
    },
  },
  {
    id: 'plant-variety', section: 'research', category: 'food', evidence: 'observational', updatedOn: '2026-12-28',
    sourceIds: ['plantDiversityStudy', 'healthyAgingDiet', 'spectorPlantInterview'],
    researchProtocol: [
      {
        title: {en: 'Plant counts in the study', bg: 'Брой растителни храни в проучването'},
        body: {
          en: 'Participants reported eating more than 30 or fewer than 10 kinds of plants per week in the comparison. The study assigned no target, and a minimum effective count is unknown.',
          bg: 'В сравняваните групи участниците съобщават за над 30 или под 10 вида растителни храни седмично. Изследването не задава цел, а минимален брой за полза не е установен.',
        },
        sourceIds: ['plantDiversityStudy'],
      },
    ],
    study: {
      preview: {
        label: {en: 'American Gut microbiome study', bg: 'Изследване на микробиома American Gut'},
        summary: {
          en: 'People who reported eating more than 30 kinds of plants a week had a more varied gut microbiome.',
          bg: 'Хората, които съобщават за над 30 вида растителни храни седмично, имат по-разнообразен чревен микробиом.',
        },
      },
      measures: [
        {
          value: {en: 'Over 30', bg: 'Над 30'},
          label: {en: 'Plant types per week in the higher-variety group', bg: 'Вида растителни храни седмично в групата с по-голямо разнообразие'},
        },
        {
          value: {en: 'Fewer than 10', bg: 'Под 10'},
          label: {en: 'Plant types per week in the lower-variety group', bg: 'Вида растителни храни седмично в групата с по-малко разнообразие'},
        },
      ],
      mechanism: [
        {
          title: {en: 'Different microbes eat different fibers', bg: 'Различните микроби разграждат различни фибри'},
          body: {
            en: 'Beans, whole grains, vegetables and seeds contain a range of fibers and other carbohydrates. Microbes differ in what they can break down. A wider range of foods offers them more types of fuel.',
            bg: 'Бобовите, пълнозърнестите храни, зеленчуците и семената съдържат разнообразни фибри и други въглехидрати. Микробите се различават по това какво могат да разграждат. Разнообразното хранене им осигурява различни източници на енергия.',
          },
        },
        {
          title: {en: 'What diversity means here', bg: 'Какво означава разнообразие тук'},
          body: {
            en: 'Researchers used stool samples to compare the kinds of microbes people carried. They found differences across the groups. The study could not say how much of the difference came from plant variety itself or whether one target works for everyone.',
            bg: 'Учените сравняват видовете микроби в проби от изпражнения и намират разлики между групите. Изследването не показва каква част от разликата се дължи на самото разнообразие на храната и дали един и същ брой е подходящ за всички.',
          },
        },
      ],
    },
    en: {
      title: 'More plants on the plate, more variety in the gut',
      summary: 'In the American Gut study, people who reported eating the widest variety of plants had more diverse gut microbes than people who ate fewer kinds.',
      findings: 'Researchers compared stool samples and self-reported diets. People who ate more than 30 kinds of plants a week differed from those who ate fewer than 10. These were observed habits, and the study used those numbers to compare groups.',
      whyItMatters: 'Beans, whole grains, vegetables, nuts and seeds feed different gut microbes. A separate 30-year study linked diets rich in plant foods to a greater chance of staying physically and mentally well without major chronic disease. That was a finding about the overall diet. The health effect of hitting a specific weekly plant count remains unknown.',
      action: 'Add one plant food you rarely eat to your next shopping list. Try lentils, a new vegetable, oats or a different seed, then keep the choices you enjoy.',
      safety: 'Add fiber-rich foods gradually if they cause bloating. Keep any food allergy or medically prescribed diet in mind when trying new foods.',
    },
    bg: {
      title: 'Повече растителни храни, по-разнообразни чревни микроби',
      summary: 'В проучването American Gut хората, които съобщават за най-разнообразно растително хранене, имат по-разнообразни чревни микроби от тези, които ядат по-малко видове растителни храни.',
      findings: 'Учените сравняват проби от изпражнения и данни за храненето, съобщени от участниците. Има разлики между хората, които ядат над 30 вида растителни храни седмично, и тези, които ядат под 10. Числата служат за сравнение на наблюдаваните навици.',
      whyItMatters: 'Бобовите и пълнозърнестите храни, зеленчуците, ядките и семената подхранват различни чревни микроорганизми. Отделно 30-годишно проучване свързва храненето с повече растителни храни с по-голяма вероятност да запазим физическото и психичното си здраве без сериозно хронично заболяване. Резултатът е за цялостното хранене. Ефектът от достигането на конкретен брой растителни храни остава неизвестен.',
      action: 'Добавете към списъка си за пазаруване една растителна храна, която рядко ядете. Опитайте леща, нов зеленчук, овес или различни семена и запазете изборите, които ви харесват.',
      safety: 'Ако богатите на фибри храни ви подуват, добавяйте ги постепенно. Съобразете новите храни с алергиите си и с всеки режим, предписан по медицински причини.',
    },
  },
  {
    id: 'ultra-processed-foods', section: 'research', category: 'food', evidence: 'human', updatedOn: '2026-12-28',
    sourceIds: ['hallProcessingTrial', 'processingFollowup', 'vanTullekenInterview'],
    researchProtocol: [
      {
        title: {en: 'Menus compared', bg: 'Сравнявани менюта'},
        body: {
          en: 'Adults ate freely from each of two provided menus for 14 days. The study compared the whole menus. It did not set a maximum number of packaged foods or a calorie goal.',
          bg: 'Възрастните могат да ядат според апетита си от всяко от двете предоставени менюта за по 14 дни. Сравняват се цели менюта. Изследването не поставя нито лимит за пакетирани храни, нито цел за калории.',
        },
        sourceIds: ['hallProcessingTrial'],
      },
    ],
    study: {
      preview: {
        label: {en: 'NIH controlled feeding trial', bg: 'Контролирано изпитване на храненето на NIH'},
        summary: {
          en: 'Adults ate about 500 extra calories a day on the ultra-processed menu when allowed to eat freely.',
          bg: 'При свободен прием възрастните изяждат около 500 калории повече на ден с менюто от ултрапреработени храни.',
        },
      },
      measures: [
        {
          value: {en: '+508 kcal/day', bg: '+508 ккал на ден'},
          label: {en: 'Average extra energy eaten with the ultra-processed menu', bg: 'Средно повече енергия, приета с менюто от ултрапреработени храни'},
        },
        {
          value: {en: '20 adults', bg: '20 възрастни'},
          label: {en: 'Each tried both menus at the NIH Clinical Center', bg: 'Всеки опитва и двете менюта в клиничния център на NIH'},
        },
      ],
      mechanism: [
        {
          title: {en: 'Speed can change when a meal feels filling', bg: 'Темпото на хранене може да промени усещането за ситост'},
          body: {
            en: 'The participants ate faster on the ultra-processed menu. Meals that are easy to eat quickly can let more calories go down before you feel full. Eating speed was one plausible explanation in this study.',
            bg: 'Участниците се хранят по-бързо с ултрапреработеното меню. Когато една храна се изяжда лесно и бързо, може да приемете повече калории, преди да усетите ситост. Скоростта на хранене е едно от възможните обяснения в това изпитване.',
          },
        },
        {
          title: {en: 'The study tested complete menus', bg: 'Изпитването сравнява цели менюта'},
          body: {
            en: 'Taste, texture and the foods on the plate all changed together. A later eight-week trial found more weight loss with a minimally processed menu even when both menus followed the same healthy-eating guidelines.',
            bg: 'Вкусът, текстурата и храните в чинията се променят заедно. По-късно осемседмично изпитване отчита по-голям спад на теглото при хранене с минимално преработени продукти, въпреки че и двете менюта следват едни и същи насоки за здравословно хранене.',
          },
        },
      ],
    },
    en: {
      title: 'People ate 508 extra calories a day on the ultra-processed menu',
      summary: 'In a controlled NIH trial, the same people ate about 500 calories more each day on an ultra-processed menu when they were free to stop whenever they felt full.',
      findings: 'Twenty adults spent two weeks on each of two menus in randomized order. The meals were matched on several offered nutrients, including sugar, sodium and fiber. Participants ate more and gained weight on the ultra-processed menu during that short stay.',
      whyItMatters: 'Repeated changes in how much you eat can affect weight and metabolic health over time. In the tightly controlled trial, people ate more when offered the ultra-processed menu. That gives a reason to try swapping a recurring meal and see which option is satisfying and easy to repeat.',
      action: 'Choose one packaged meal you eat often and test a version made with familiar ingredients. For example, try oats, plain yogurt and fruit for a breakfast you can prepare ahead.',
      safety: 'Keep meals adequate for your needs. If you have an eating disorder or follow a prescribed nutrition plan, discuss changes with your care team.',
    },
    bg: {
      title: 'Участниците изяждат 508 калории повече на ден с ултрапреработено меню',
      summary: 'В контролирано изпитване на NIH едни и същи хора приемат около 500 калории повече на ден с ултрапреработено меню, когато могат да спрат да ядат, щом се заситят.',
      findings: 'Двадесет възрастни прекарват по две седмици на всяко от двете менюта, в случаен ред. Предложените менюта са съпоставени по няколко показателя, включително захар, натрий и фибри. През краткия престой участниците ядат повече и качват тегло с ултрапреработеното меню.',
      whyItMatters: 'Трайна промяна в количеството храна може с времето да се отрази на теглото и обмяната на веществата. В контролираното изпитване участниците ядат повече, когато им се предлага меню с ултрапреработени храни. Това дава повод да смените едно често повтарящо се ястие и да видите кой вариант ви засища и е удобен.',
      action: 'Изберете едно готово ястие, което ядете често, и опитайте вариант с познати продукти. Например овес, обикновено кисело мляко и плод са закуска, която можете да приготвите предварително.',
      safety: 'Хранете се достатъчно според нуждите си. Ако имате хранително разстройство или спазвате предписан хранителен режим, обсъдете промените с лекуващия екип.',
    },
  },
];
