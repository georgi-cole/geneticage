const pair = ([en, bg]) => ({en, bg});
const source = (url, en, bg) => ({url, label: {en, bg}});
const sections = entries => entries.map(([title, body]) => ({title: pair(title), body: pair(body)}));

export const healthBasicsSources = {
  basicsDiet: source('https://www.who.int/news-room/fact-sheets/detail/healthy-diet', 'WHO · Healthy diet, 2026', 'СЗО · Здравословно хранене, 2026 г.'),
  basicsFibre: source('https://doi.org/10.1038/s41579-024-01108-z', 'Nature Reviews Microbiology · Fibre and the microbiome, 2025', 'Nature Reviews Microbiology · Фибри и микробиом, 2025 г.'),
  basicsWater: source('https://pubmed.ncbi.nlm.nih.gov/39585691/', 'JAMA Network Open · Water intake trial review, 2024', 'JAMA Network Open · Преглед на изпитвания за прием на вода, 2024 г.'),
  basicsHydration: source('https://www.cntw.nhs.uk/resources/first-drink-information-leaflet', 'NHS Trust · Hydration reference for adults, 2026', 'NHS Trust · Ориентир за прием на течности при възрастни, 2026 г.'),
  basicsSpector: source('https://stevenbartlett.com/doac/episodes/tim-spector-gut-brain/', 'Interview · Tim Spector on the microbiome', 'Интервю · Тим Спектър за микробиома'),
  basicsSmokingYears: source('https://doi.org/10.1056/EVIDoa2300272', 'NEJM Evidence · Smoking, quitting and survival, 2024', 'NEJM Evidence · Пушене, отказване и преживяемост, 2024 г.'),
  basicsMethylation: source('https://doi.org/10.1038/s41467-025-58357-6', 'Nature Communications · Smoking and DNA methylation, 2025', 'Nature Communications · Пушене и метилиране на ДНК, 2025 г.'),
  basicsTobaccoMutations: source('https://doi.org/10.1038/s41586-025-09219-0', 'Nature · Lung cancer and the signatures of DNA damage, 2025', 'Nature · Рак на белия дроб и следи от увреждане на ДНК, 2025 г.'),
  basicsTobaccoTreatment: source('https://www.who.int/publications/i/item/9789240096431', 'WHO · Tobacco cessation guideline, 2024', 'СЗО · Насоки за отказване от тютюнопушене, 2024 г.'),
  basicsQuitTimeline: source('https://www.cdc.gov/tobacco/about/benefits-of-quitting.html', 'CDC · Recovery after quitting smoking', 'CDC · Възстановяване след отказване от пушене'),
  basicsSteele: source('https://geneticsunzipped.com/transcripts/2021/1/28/if-i-could-turn-back-time-andrew-steele', 'Interview · Andrew Steele on everyday longevity', 'Интервю · Андрю Стийл за дълголетието в ежедневието'),
  basicsAlcoholCancer: source('https://www.who.int/europe/news-room/fact-sheets/item/alcohol-and-cancer', 'WHO Europe · Alcohol and cancer', 'СЗО Европа · Алкохол и рак'),
  basicsWithdrawal: source('https://www.nhs.uk/conditions/alcohol-use-disorder/', 'NHS · Alcohol dependence and withdrawal', 'NHS · Зависимост от алкохола и абстиненция'),
  basicsSleep: source('https://www.cdc.gov/sleep/about/', 'CDC · Recommended sleep by age, 2024', 'CDC · Препоръчителен сън според възрастта, 2024 г.'),
  basicsInsomnia: source('https://www.healthquality.va.gov/guidelines/CD/insomnia/', 'VA/DoD · Insomnia and sleep apnoea guideline, 2025', 'VA/DoD · Насоки за безсъние и сънна апнея, 2025 г.'),
  basicsWalker: source('https://stevenbartlett.com/doac/episodes/matthew-walker-sleep/', 'Interview · Matthew Walker on sleep', 'Интервю · Матю Уокър за съня'),
  basicsSleepRegularity: source('https://pubmed.ncbi.nlm.nih.gov/37738616/', 'Sleep · Sleep regularity and mortality, 2024 issue', 'Sleep · Редовност на съня и смъртност, брой от 2024 г.'),
  basicsRecovery: source('https://pmc.ncbi.nlm.nih.gov/articles/PMC12305623/', 'International consensus · Stretching and recovery, 2025', 'Международен консенсус · Разтягане и възстановяване, 2025 г.'),
  basicsMuscleWarning: source('https://www.cdc.gov/niosh/rhabdo/signs-symptoms/index.html', 'CDC · When severe muscle symptoms need urgent care, 2024', 'CDC · Кога тежките мускулни симптоми изискват спешна помощ, 2024 г.'),
  basicsStrength: source('https://acsm.org/resistance-training-guidelines-update-2026/', 'ACSM · Resistance training position stand, 2026', 'ACSM · Препоръки за силови тренировки, 2026 г.'),
  basicsActivity: source('https://doi.org/10.1161/CIR.0000000000001498', 'AHA/ACC · Cardiovascular prevention guideline, 2026', 'AHA/ACC · Насоки за сърдечносъдова профилактика, 2026 г.'),
  basicsAttia: source('https://stevenbartlett.com/doac/episodes/peter-attia-longevity/', 'Interview · Peter Attia on movement and longevity', 'Интервю · Питър Атия за движението и дълголетието'),
  basicsSinclair: source('https://www.lifespanpodcast.com/exercise-heat-cold-and-other-stressors-for-longevity/', 'Interview · David Sinclair on exercise', 'Интервю · Дейвид Синклер за упражненията'),
  basicsADA: source('https://pubmed.ncbi.nlm.nih.gov/41358893/', 'ADA · Diabetes diagnosis and classification, 2026', 'ADA · Диагностика и класификация на диабета, 2026 г.'),
  basicsRadon: source('https://cancer-code-europe.iarc.who.int/wp-content/uploads/2026/03/10-european-code-against-cancer-radon-exposure-factsheet.pdf', 'IARC · European Code Against Cancer, radon', 'IARC · Европейски кодекс за борба с рака, радон'),
  basicsImaging: source('https://www-ns.iaea.org/tech-areas/communication-networks/orpnet/documents/3.2.BSS-justification-WEB.pdf', 'IAEA · When medical radiation is justified', 'МААЕ · Кога медицинското облъчване е оправдано'),
  basicsAir: source('https://www.epa.gov/wildfire-smoke-course/strategies-reduce-exposure-indoors', 'EPA · Lowering indoor smoke exposure, 2026', 'EPA · Намаляване на дима в помещенията, 2026 г.'),
  basicsAQI: source('https://airindex.eea.europa.eu/AQI/', 'European Environment Agency · Air Quality Index', 'Европейска агенция по околна среда · Индекс за качество на въздуха'),
  basicsPlasticsStudy: source('https://doi.org/10.1056/NEJMoa2309822', 'NEJM · Microplastics in artery plaque, 2024', 'NEJM · Микропластмаси в артериални плаки, 2024 г.'),
  basicsPlasticsFDA: source('https://www.fda.gov/food/environmental-contaminants-food/microplastics-and-nanoplastics-foods', 'FDA · Microplastics in food and evidence gaps', 'FDA · Микропластмаси в храните и ограничения на данните'),
};

function guide({id, group, sourceIds, copy, steps, science, updatedOn = '2026-12-27'}) {
  return {
    id, section: 'guides', evidence: 'guideline', updatedOn, sourceIds,
    en: Object.fromEntries(Object.entries(copy).map(([field, [en]]) => [field, en])),
    bg: Object.fromEntries(Object.entries(copy).map(([field, [, bg]]) => [field, bg])),
    guide: {group, steps: sections(steps), mechanism: sections(science)},
  };
}

export const healthBasics = [
  guide({
    id: 'food', group: 'daily', sourceIds: ['basicsDiet','basicsFibre','basicsWater','basicsHydration','basicsSpector'],
    copy: {
      title: ['Food basics','Основи на храненето'],
      summary: ['What to put on your plate, how much water to drink and what feeds your gut microbes.', 'Какво да сложите в чинията, колко вода да пиете и с какво се хранят чревните микроби.'],
      findings: ['WHO gives broad ranges for adults. Its reference figures are about 45–75% of energy from mostly unrefined carbohydrates and 10–15% from protein for many adults. For most adults, limiting total fat to about 30% of energy or less can help prevent unhealthy weight gain. These are population reference points. Needs change with activity, age, pregnancy and health.', 'СЗО дава широки ориентири за възрастни. Около 45–75% от енергията може да идва предимно от нерафинирани въглехидрати, а за много възрастни 10–15% от белтъчини са достатъчни. За повечето възрастни ограничаването на общите мазнини до около 30% от енергията или по-малко може да помогне срещу нездравословно качване на тегло. Това са ориентири за населението. Нуждите се менят според движението, възрастта, бременността и здравето.'],
      action: ['Build one meal you can repeat around a source of protein, a fibre-rich carbohydrate and vegetables. Add a little unsaturated fat if it suits the meal.', 'Изберете едно ястие, което лесно повтаряте, с източник на белтъчини, богати на фибри въглехидрати и зеленчуци. Добавете малко ненаситени мазнини, ако подхождат.'],
      safety: ['Individual targets may differ for athletes, older adults, pregnancy and people with kidney disease, diabetes or a prescribed diet or fluid limit.', 'Индивидуалните цели може да са различни при спортисти, възрастни хора, бременност, бъбречно заболяване, диабет или предписан режим или ограничение на течностите.'],
    },
    steps: [
      [['Protein and fats','Белтъчини и мазнини'], ['Rotate fish, beans, eggs, yogurt or other proteins you enjoy. Use plant oils, nuts and seeds in place of some butter or other saturated fats.', 'Редувайте риба, бобови храни, яйца, кисело мляко или други предпочитани източници на белтъчини. Заменете част от маслото и другите наситени мазнини с растителни масла, ядки или семена.']],
      [['Carbs and fibre','Въглехидрати и фибри'], ['Choose whole grains, legumes and fruit often. WHO recommends at least 25 g of naturally occurring fibre daily for adults. Increase it gradually.', 'Избирайте често пълнозърнести храни, бобови и плодове. СЗО препоръчва на възрастните поне 25 г естествени фибри дневно. Увеличавайте ги постепенно.']],
      [['Water and other fluids','Вода и други течности'], ['About 6–8 cups of non-alcoholic drinks a day (roughly 1.5–2 L) is a practical starting point used in current UK guidance. Food also supplies water. Drink regularly, adjust for heat and exercise, and follow any fluid limit you have been prescribed.', 'Около 6–8 чаши безалкохолни напитки дневно (приблизително 1,5–2 л) са практичен ориентир в актуални британски насоки. Храната също доставя вода. Пийте редовно, съобразявайте количеството с горещината и движението и спазвайте предписаните ограничения на течностите.']],
    ],
    science: [[['How fibre feeds gut microbes','Как фибрите хранят чревните микроби'], ['Some fibre reaches the large intestine, where microbes turn parts of it into short-chain fatty acids. These molecules help fuel cells in the colon and can influence immune and metabolic signals. Responses differ by the food and the person.', 'Част от фибрите достига дебелото черво, където микробите превръщат част от тях в късоверижни мастни киселини. Те подхранват клетките на дебелото черво и могат да влияят на имунните и метаболитните сигнали. Отговорът зависи от храната и човека.']]],
  }),
  guide({
    id: 'quit-smoking', group: 'substances', sourceIds: ['basicsSmokingYears','basicsMethylation','basicsTobaccoMutations','basicsTobaccoTreatment','basicsQuitTimeline','basicsSteele'],
    copy: {
      title: ['Smoking and the years you can gain back','Пушенето и годините, които можете да си върнете'],
      summary: ['How smoke changes cells, how much survival differs and when recovery begins.', 'Как димът променя клетките, как влияе на дълголетието и кога започва възстановяването.'],
      findings: ['A 2024 analysis of 1.48 million adults across four countries estimated that current smokers lived about 12–13 fewer years between ages 40 and 79 than people who never smoked. Benefits were apparent within three years after quitting and increased with time. These are group estimates. Your recovery depends on your exposure and health.', 'Анализ от 2024 г. на 1,48 млн. възрастни от четири държави оценява, че в периода от 40 до 79 г. пушачите живеят с около 12–13 години по-малко от хората, които никога не са пушили. Ползите се виждат до три години след отказването и нарастват с времето. Това са групови оценки. Възстановяването зависи от излагането и здравето ви.'],
      action: ['Pick a quit date and contact your GP, pharmacist or an established quit service. Pair behavioural support with an approved medicine if it is suitable for you.', 'Изберете дата за отказване и се обърнете към личен лекар, фармацевт или специализирана служба. Съчетавайте подкрепа за промяна на навиците с одобрено лекарство, ако е подходящо.'],
      safety: ['A clinician or pharmacist can help choose nicotine replacement or another approved treatment based on local availability and your health, especially during pregnancy or if you take other medicines.', 'Лекар или фармацевт може да ви помогне да изберете никотин-заместваща терапия или друго одобрено лечение според наличността и здравето ви, особено при бременност или прием на други лекарства.'],
    },
    steps: [
      [['First days to months','Първи дни и месеци'], ['Carbon monoxide in the blood falls within days. Over the next year, coughing and shortness of breath often decrease.', 'Въглеродният оксид в кръвта намалява за дни. През следващата година кашлицата и задухът често отслабват.']],
      [['One to two years','Една до две години'], ['The risk of a heart attack drops sharply. Lung cancer risk falls more slowly over the following years.', 'Рискът от инфаркт спада рязко. Рискът от рак на белия дроб намалява по-бавно през следващите години.']],
      [['Plan for cravings','План при силно желание за цигара'], ['Note when you usually smoke and choose an alternative for one trigger. Tell someone who can check in. Restart your plan after a lapse.', 'Запишете кога обикновено пушите и изберете заместител за една такава ситуация. Кажете на близък, който може да ви подкрепи. След подхлъзване се върнете към плана.']],
    ],
    science: [
      [['DNA damage and mutations','Увреждане на ДНК и мутации'], ['Some chemicals in smoke bind to DNA. When damage escapes repair, copying DNA can leave a permanent change. Over time, some changes help cells grow unchecked.', 'Някои химикали от дима се свързват с ДНК. Ако увреждането не се поправи, при копиране на ДНК може да остане трайна промяна. С времето част от тези промени могат да подпомогнат неконтролирания растеж на клетки.']],
      [['Epigenetic marks','Епигенетични белези'], ['Smoking is also associated with differences in DNA methylation, chemical marks that help regulate how cells use their genes. These marks differ from changes in the DNA sequence. Some move toward typical levels after quitting, while others can persist.', 'Пушенето е свързано и с разлики в метилирането на ДНК. Това са химични белези, които помагат да се регулира как клетките използват гените си. Те се различават от промени в последователността на ДНК. След отказването някои се доближават до обичайните нива, а други могат да се задържат.']],
    ],
  }),
  guide({
    id: 'alcohol', group: 'substances', sourceIds: ['basicsAlcoholCancer','basicsWithdrawal'],
    copy: {
      title: ['Alcohol and long-term health','Алкохолът и здравето в дългосрочен план'],
      summary: ['Why cancer risk rises with alcohol and how to reduce intake safely.', 'Защо алкохолът повишава риска от рак и как да намалите приема безопасно.'],
      findings: ['WHO Europe identifies alcohol as a cause of at least seven types of cancer, including breast, bowel and liver cancer. Cancer risk can rise even at low intake and generally increases with more alcohol. Beer, wine and spirits all contain ethanol.', 'СЗО Европа определя алкохола като причина за поне седем вида рак, включително на гърдата, дебелото черво и черния дроб. Рискът може да нарасне и при нисък прием и обикновено се увеличава с количеството. Бирата, виното и спиртните напитки съдържат етанол.'],
      action: ['If you drink and want to cut back, start by tracking the actual size and strength of your drinks for a week.', 'Ако пиете и искате да намалите, започнете с едноседмичен запис на действителното количество и алкохолния градус.'],
      safety: ['If you get shakes, sweating or anxiety when a drink wears off, seek medical help before stopping suddenly. Severe withdrawal can be dangerous.', 'Ако при отшумяване на ефекта получите треперене, изпотяване или тревожност, потърсете медицинска помощ преди внезапно спиране. Тежката абстиненция може да е опасна.'],
    },
    steps: [
      [['Change one routine','Променете един навик'], ['Replace one routine drink with an alcohol-free option or choose an alcohol-free evening if you can do so without withdrawal.', 'Заменете една обичайна напитка с безалкохолна или изберете вечер без алкохол, ако нямате риск от абстиненция.']],
      [['Check the serving size','Проверете размера на порцията'], ['Read the volume and ABV on the label. A large pour and a small pour of the same drink contain different amounts of alcohol.', 'Проверете обема и алкохолния градус на етикета. Голямата и малката порция от една и съща напитка съдържат различно количество алкохол.']],
    ],
    science: [[['Why alcohol can damage DNA','Защо алкохолът може да увреди ДНК'], ['The body breaks ethanol down into acetaldehyde, which can damage DNA and disrupt repair. Alcohol also changes hormone levels, including oestrogen, and can injure liver tissue.', 'Организмът разгражда етанола до ацеталдехид, който може да увреди ДНК и да затрудни поправянето ѝ. Алкохолът променя и нивата на хормони като естрогена и може да увреди чернодробната тъкан.']]],
  }),
  guide({
    id: 'sleep', group: 'daily', sourceIds: ['basicsSleep','basicsInsomnia','basicsSleepRegularity','basicsWalker'],
    copy: {
      title: ['Sleep that actually restores you','Сън, който наистина възстановява'],
      summary: ['How to protect enough sleep and spot problems a tracker can miss.', 'Как да си осигурите достатъчно сън и да разпознаете проблеми, които тракерът може да пропусне.'],
      findings: ['CDC recommends at least seven hours for most adults aged 18–60. A large wrist-sensor study also linked more regular sleep timing with lower mortality. The association cannot tell us how much changing sleep timing alone would alter risk.', 'CDC препоръчва поне седем часа за повечето възрастни между 18 и 60 г. Голямо проучване със сензори на китката свързва по-редовния сън с по-ниска смъртност. То не показва с колко рискът би се променил само от промяна на часовете за сън.'],
      action: ['Keep your wake-up time within a window you can maintain and leave enough time to sleep before it. Note when you woke, whether you felt restored and when you were sleepy.', 'Ставайте в приблизително един и същ час, който можете да спазвате, и си оставяйте достатъчно време за сън. Записвайте кога сте се събудили, доколко сте отпочинали и кога ви се е доспивало.'],
      safety: ['See a clinician for persistent insomnia, loud snoring with pauses in breathing, or daytime sleepiness despite enough time in bed. Avoid driving if you are struggling to stay awake.', 'Обърнете се към лекар при трайно безсъние, силно хъркане с паузи в дишането или дневна сънливост въпреки достатъчно сън. Не шофирайте, ако ви е трудно да останете будни.'],
    },
    steps: [
      [['Make mornings consistent','Поддържайте постоянен сутрешен режим'], ['Get daylight after waking when practical. Keep the last part of the evening dimmer and give yourself time to wind down.', 'Излагайте се на дневна светлина след събуждане, когато е възможно. Намалете осветлението в края на вечерта и си дайте време да се отпуснете.']],
      [['Use the right treatment','Потърсете подходящото лечение'], ['For persistent insomnia ask about cognitive behavioural therapy for insomnia. It addresses patterns that keep insomnia going.', 'При трайно безсъние попитайте за когнитивно-поведенческа терапия за безсъние. Тя работи с навиците и реакциите, които поддържат проблема.']],
    ],
    science: [[['The body clock and sleep pressure','Биологичният часовник и нуждата от сън'], ['Light helps set the daily rhythm. Separately, pressure to sleep builds while you are awake. Enough time asleep and stable timing support both systems.', 'Светлината помага за настройването на дневния ритъм. Отделно нуждата от сън нараства през времето, в което сте будни. Достатъчният сън и редовният режим подкрепят и двете системи.']]],
  }),
  guide({
    id: 'recovery', group: 'daily', sourceIds: ['basicsStrength','basicsRecovery','basicsMuscleWarning'],
    copy: {
      title: ['Recover between workouts','Възстановяване между тренировки'],
      summary: ['How to space hard sessions and tell ordinary soreness from a problem.', 'Как да разпределяте тежките тренировки и да различавате мускулната треска от проблем.'],
      findings: ['The 2026 ACSM review found that training to the point where you cannot complete another repetition is generally unnecessary for the average healthy adult. A 2025 consensus found limited support for stretching as a way to restore strength or reduce soreness after a session.', 'Прегледът на ACSM от 2026 г. установява, че за повечето здрави възрастни няма нужда да тренират до невъзможност за още едно повторение. Експертен консенсус от 2025 г. открива ограничена подкрепа за разтягането като начин да възстановите силата или да намалите мускулната треска.'],
      action: ['Start by spacing hard sessions for the same muscles. If your next warm-up feels unusually weak or sore, reduce the load or do something easier.', 'Започнете, като оставяте време между тежките тренировки за едни и същи мускули. Ако при следващото загряване усещате необичайна слабост или болка, намалете натоварването или изберете по-лека дейност.'],
      safety: ['Stop and have severe pain, marked swelling or weakness that is getting worse assessed. Seek urgent care for dark urine after strenuous exercise, especially with severe muscle pain or weakness.', 'Спрете и потърсете преглед при силна болка, значителен оток или нарастваща слабост. Потърсете спешна помощ при тъмна урина след тежко натоварване, особено със силна мускулна болка или слабост.'],
    },
    steps: [
      [['Track function','Следете как се движите'], ['Notice whether you can walk, lift and move with your usual control. Mild soreness on its own does not reliably tell you how effective a session was.', 'Следете дали ходите, вдигате и се движите с обичайния контрол. Леката мускулна треска сама по себе си не показва колко ефективна е била тренировката.']],
      [['Build up one change at a time','Увеличавайте по един показател'], ['Increase weight, number of sets or session frequency gradually. Slip an easier session between harder ones if that helps you stay consistent.', 'Увеличавайте тежестта, броя серии или честотата постепенно. Ако ви помага да поддържате ритъм, сложете лека тренировка между по-тежките.']],
    ],
    science: [[['What recovery is for','За какво служи възстановяването'], ['An unfamiliar load can temporarily reduce strength and make muscles tender. Muscle and connective tissue adapt to repeated loads over time. That is why a tolerable routine matters more than chasing soreness.', 'Необичайното натоварване може временно да намали силата и да причини болезненост. Мускулите и съединителната тъкан постепенно се приспособяват към повтарящо се натоварване. Затова поносимият режим е по-важен от търсенето на мускулна треска.']]],
  }),
  guide({
    id: 'glucose', group: 'daily', sourceIds: ['basicsADA'],
    copy: {
      title: ['Blood sugar and insulin, explained','Кръвна захар и инсулин на разбираем език'],
      summary: ['What fasting glucose and HbA1c measure and when it makes sense to get tested.', 'Какво измерват глюкозата на гладно и HbA1c и кога има смисъл да се изследвате.'],
      findings: ['The 2026 ADA standards use lab fasting glucose, HbA1c or a glucose tolerance test to identify prediabetes and diabetes. In nonpregnant adults the ADA prediabetes ranges include fasting glucose 5.6–6.9 mmol/L (100–125 mg/dL) or HbA1c 5.7–6.4%. Local screening criteria can differ. A single high result usually needs confirmation.', 'Насоките на ADA за 2026 г. използват лабораторна глюкоза на гладно, HbA1c или орален глюкозотолерантен тест за установяване на предиабет и диабет. При небременни възрастни ADA определя като диапазони за предиабет глюкоза на гладно 5,6–6,9 mmol/L (100–125 mg/dL) или HbA1c 5,7–6,4%. Местните критерии може да се различават. Една висока стойност обикновено изисква потвърждение.'],
      action: ['Ask at a routine check-up which screening test makes sense for you, especially if you have a family history of diabetes or a history of gestational diabetes.', 'На профилактичен преглед попитайте кой тест е подходящ за вас, особено ако имате близки с диабет или сте имали гестационен диабет.'],
      safety: ['Pregnancy uses separate criteria. Anaemia and some blood conditions can affect HbA1c. Ask a clinician promptly about persistent thirst, frequent urination or unexplained weight loss.', 'При бременност се използват отделни критерии. Анемията и някои кръвни заболявания могат да повлияят HbA1c. Потърсете лекар навреме при продължителна жажда, често уриниране или необяснима загуба на тегло.'],
    },
    steps: [
      [['Understand the timescales','Разграничете периодите'], ['Fasting glucose is a reading after at least eight hours without calories. HbA1c reflects average exposure to glucose over roughly the past two to three months.', 'Глюкозата на гладно се измерва след поне осем часа без калории. HbA1c отразява средното излагане на глюкоза приблизително през последните два до три месеца.']],
      [['Put a reading in context','Поставете стойността в контекст'], ['Bring the report with its units and the date of the test. The ADA finds insufficient evidence to use a continuous glucose monitor to diagnose diabetes or prediabetes.', 'Носете резултата с мерната единица и датата. Според ADA няма достатъчно данни за използване на сензор за непрекъснато измерване за диагностика на диабет или предиабет.']],
    ],
    science: [[['What insulin does','Какво прави инсулинът'], ['Insulin signals muscles and other tissues to take up and use glucose and tells the liver to release less of it. With insulin resistance, tissues respond less strongly and the pancreas may compensate by producing more insulin.', 'Инсулинът дава сигнал на мускулите и други тъкани да поемат и използват глюкоза, а на черния дроб да отделя по-малко. При инсулинова резистентност тъканите реагират по-слабо и панкреасът може да компенсира, като произвежда повече инсулин.']]],
  }),
  guide({
    id: 'movement', group: 'daily', updatedOn: '2026-12-29',
    sourceIds: ['basicsStrength','basicsActivity','basicsAttia','basicsSinclair','exerciseStartCohort','olderActivityBalance'],
    copy: {
      title: ['Build strength you can use','Изградете сила за ежедневието'],
      summary: ['Build a repeatable routine with aerobic activity and simple strength work.', 'Създайте устойчив режим с аеробна активност и лесни силови упражнения.'],
      findings: ['Recent cardiovascular guidance recommends about 150 minutes of moderate activity or 75 minutes of vigorous activity per week for adults. The 2026 ACSM position stand emphasizes regularly training the major muscle groups at least twice weekly for healthy adults.', 'Новите сърдечносъдови насоки препоръчват на възрастните около 150 минути умерена или 75 минути интензивна активност седмично. Позицията на ACSM от 2026 г. подчертава редовното трениране на основните мускулни групи поне два пъти седмично при здрави възрастни.'],
      action: ['If you are starting from little activity, try 10–15 minutes of easy walking after lunch or on your way home. Start with a shorter walk if that feels more manageable. Pick a time you can repeat.', 'Ако досега сте се движили малко, опитайте 10–15 минути спокойно ходене след обяд или на път за вкъщи. Започнете с по-кратка разходка, ако ви е по-удобно. Изберете час, който можете да повтаряте.'],
      safety: ['Adapt the pace and exercises to your abilities. Discuss new chest discomfort, fainting or unusual breathlessness during activity with a healthcare professional.', 'Съобразете темпото и упражненията с възможностите си. Обсъдете с медицински специалист нов дискомфорт в гърдите, припадък или необичаен задух при движение.'],
    },
    steps: [
      [['Aerobic work','Аеробно натоварване'], ['Start with short blocks you can repeat. At moderate effort, you can usually still talk in sentences.', 'Започнете с кратки периоди, които можете да повтаряте. При умерено усилие обикновено все още можете да говорите с цели изречения.']],
      [['Strength work','Силови упражнения'], ['Try a push, a pull and a supported lower-body exercise that suit you. Household objects, bands and body weight can all provide resistance.', 'Опитайте подходящи упражнения за избутване, придърпване и за краката с опора. Можете да използвате предмети от дома, ластици или собственото си тегло.']],
      [['Balance practice','Упражнения за баланс'], ['If you are older or feel less steady, try a supported heel-to-toe stance beside a fixed counter. Keep a hand on the counter and ask for help adapting the exercise if you are unsteady.', 'Ако сте по-възрастни или се чувствате по-несигурни на краката си, опитайте да поставите единия крак пред другия до стабилен плот. Дръжте се за плота и потърсете помощ за адаптиране на упражнението, ако губите равновесие.']],
    ],
    science: [[['Two different adaptations','Две различни приспособявания'], ['Regular aerobic effort helps the body deliver and use oxygen. Resistance exercise trains muscles and the nerves that activate them to produce more force. Both help preserve daily function as you age.', 'Редовното аеробно усилие помага на организма да доставя и използва кислород. Силовите упражнения тренират мускулите и нервите, които ги активират, да развиват повече сила. И двете подпомагат ежедневната самостоятелност с възрастта.']]],
  }),
  guide({
    id: 'radiation', group: 'exposures', sourceIds: ['basicsRadon','basicsImaging'],
    copy: {
      title: ['Radiation you can do something about','Радиация, при която можете да намалите риска'],
      summary: ['Start with radon at home and understand the trade-off in medical imaging.', 'Започнете с радона у дома и разберете как се преценява ползата от медицинското образно изследване.'],
      findings: ['The latest European Code Against Cancer recommends checking radon levels at home and acting when they are high. Radon is a naturally occurring radioactive gas that enters some buildings from the ground. Long-term exposure raises the risk of lung cancer. The risk is higher if you also smoke.', 'Най-новият Европейски кодекс за борба с рака препоръчва измерване на радона у дома и мерки при високи нива. Радонът е естествен радиоактивен газ, който прониква от почвата в някои сгради. Продължителното излагане повишава риска от рак на белия дроб. Рискът е по-голям при пушене.'],
      action: ['Check your national radon programme or local health authority for how to test your home. Use a test that measures a representative period and follow the local guidance for interpreting and reducing high readings.', 'Проверете в националната програма за радон или местната здравна служба как да изследвате дома си. Използвайте измерване за представителен период и следвайте местните насоки за тълкуване и намаляване на високи стойности.'],
      safety: ['When X-ray or CT imaging is recommended, discuss the expected benefit and any suitable alternative with the care team. Avoid postponing a necessary scan on your own.', 'Когато ви препоръчат рентгенография или компютърна томография, обсъдете очакваната полза и подходящите алтернативи с медицинския екип. Не отлагайте самостоятелно необходимо изследване.'],
    },
    steps: [
      [['Test the air you actually breathe','Измерете въздуха, който дишате'], ['Use the detector in a room you often occupy, following its placement and timing instructions. Maps estimate area risk. A measurement tells you about your building.', 'Поставете детектора в стая, която използвате често, според указанията. Картите оценяват риска за района. Измерването показва стойностите във вашата сграда.']],
      [['Ask what a scan will change','Попитайте какво ще промени изследването'], ['If a scan is planned, tell the team about relevant previous imaging and possible pregnancy. Ask how the result will guide care.', 'Ако предстои изследване, кажете на екипа за предишни свързани снимки и евентуална бременност. Попитайте как резултатът ще насочи лечението.']],
    ],
    science: [[['How radon reaches lung cells','Как радонът засяга белодробните клетки'], ['Radon decays into radioactive particles. Inhaled particles can deposit in the airways and release energy that damages nearby cells. Home radon testing measures an ongoing exposure.', 'Радонът се разпада до радиоактивни частици. При вдишване те могат да се задържат в дихателните пътища и да отделят енергия, която уврежда близките клетки. Измерването у дома оценява продължаващо излагане.']]],
  }),
  guide({
    id: 'pollution', group: 'exposures', sourceIds: ['basicsAir','basicsAQI'],
    copy: {
      title: ['Breathe less particle pollution','Вдишвайте по-малко фини прахови частици'],
      summary: ['Use local air readings and prepare one cleaner room for smoky days.', 'Следете местните измервания и подгответе една стая с по-чист въздух за дните с дим.'],
      findings: ['Fine particles known as PM2.5 are small enough to reach deep into the lungs. Public-health guidance links exposure to harm to the heart and lungs. On wildfire smoke days, an appropriately sized portable particle filter can lower indoor particle levels.', 'Фините прахови частици PM2,5 са достатъчно малки, за да достигнат дълбоко в белите дробове. Здравните насоки свързват излагането с увреждане на сърцето и белите дробове. В дни с дим от пожари преносим филтър за частици, подходящ за размера на стаята, може да намали нивата в помещението.'],
      action: ['Check your local air-quality index before long outdoor activity. When particle pollution is high, move strenuous exercise to a cleaner indoor setting or a cleaner time of day.', 'Проверявайте местния индекс за качество на въздуха преди продължителна активност навън. При високо замърсяване преместете интензивното натоварване в по-чисто помещение или в час с по-чист въздух.'],
      safety: ['Avoid creating dangerously hot indoor conditions by keeping windows closed. Follow local smoke and heat alerts. People with heart or lung disease may need advice tailored to their condition.', 'Не допускайте опасно прегряване в помещенията при затворени прозорци. Следете местните предупреждения за дим и горещини. При сърдечно или белодробно заболяване може да са нужни индивидуални насоки.'],
    },
    steps: [
      [['Make one room cleaner','Осигурете по-чист въздух в една стая'], ['Choose the room where you spend the most time. On smoky days, use a particle filter sized for it and avoid burning candles or other indoor sources of smoke.', 'Изберете стаята, в която прекарвате най-много време. В дни с дим ползвайте филтър за частици с подходящ капацитет и избягвайте свещи или други източници на дим вътре.']],
      [['Adjust the route','Променете маршрута'], ['If practical, walk or ride on a quieter street away from heavy traffic. Keep active when and where air quality is better.', 'Когато е възможно, ходете или карайте колело по по-тиха улица далеч от натоварения трафик. Останете активни там и тогава, когато въздухът е по-чист.']],
    ],
    science: [[['Why particle size matters','Защо размерът на частиците има значение'], ['Small airborne particles can travel past the upper airways. Exposure can trigger inflammation in the lungs and alter signals that affect the heart and blood vessels.', 'Малките частици във въздуха могат да преминат отвъд горните дихателни пътища. Излагането може да предизвика възпаление в белите дробове и да промени сигнали, които влияят на сърцето и кръвоносните съдове.']]],
  }),
  guide({
    id: 'microplastics', group: 'exposures', sourceIds: ['basicsPlasticsStudy','basicsPlasticsFDA'],
    copy: {
      title: ['Microplastics and what we know so far','Микропластмасите и какво знаем досега'],
      summary: ['What researchers found in artery plaque and what remains uncertain about everyday exposure.', 'Какво откриха учените в артериалните плаки и какво остава несигурно за ежедневното излагане.'],
      findings: ['In a 2024 study of patients having artery surgery, people with plastic particles detected in their plaque had more heart attacks, strokes or deaths during follow-up. The comparison was observational and limited to a high-risk group. FDA finds insufficient evidence to determine a human health risk at the levels detected in food.', 'В проучване от 2024 г. на пациенти при артериална операция хората с пластмасови частици в плаките имат повече инфаркти, инсулти или смъртни случаи при проследяването. Сравнението е наблюдателно и включва група с висок риск. Според FDA данните са недостатъчни за преценка на здравния риск при количествата, установени в храната.'],
      action: ['Use containers according to their food and heating instructions. If you prefer, reheat food in microwave-safe glass or ceramic. Consider this a practical material choice, with a health benefit that has yet to be established.', 'Ползвайте съдовете според указанията им за контакт с храни и загряване. По желание претопляйте в подходящо за микровълнова стъкло или керамика. Това е практичен избор на материал, за който здравната полза все още не е установена.'],
      safety: ['Prioritize a safe drinking-water supply and routine food safety. If you are considering a commercial test, ask what clinical decision its result could support.', 'Дайте предимство на безопасната питейна вода и обичайната хигиена на храните. Ако обмисляте платен тест, попитайте за какво медицинско решение може да послужи резултатът.'],
    },
    steps: [
      [['Choose for the intended use','Избирайте съд според употребата'], ['Keep a reusable container suitable for the food, temperature and cleaning method you use. Replace badly damaged food containers when practical.', 'Ползвайте съд за многократна употреба, подходящ за съответната храна, температура и начин на измиване. По възможност заменете силно повредените съдове.']],
      [['Read claims carefully','Преценявайте твърденията внимателно'], ['A study counting particles in food or tissue measures exposure. It takes different studies to show that lowering exposure improves health.', 'Проучване, което брои частици в храна или тъкани, измерва излагането. Нужни са други проучвания, за да се покаже, че намаляването му подобрява здравето.']],
    ],
    science: [[['Why detection is difficult','Защо измерването е трудно'], ['Particles vary by size, shape and material. Some are too small for common measurement methods, and contamination during collection can complicate results. This makes reliable comparisons difficult.', 'Частиците се различават по размер, форма и материал. Някои са твърде малки за обичайните методи, а замърсяване при вземане на пробата може да затрудни анализа. Това усложнява надеждните сравнения.']]],
  }),
];
