export const lifestyleStudies = [
  {
    id: 'cycling-immune-aging', section: 'research', category: 'lifestyle', evidence: 'observational', updatedOn: '2026-12-28',
    sourceIds: ['cyclistImmuneStudy', 'steeleImmunity', 'activityStart'],
    researchProtocol: [
      {
        title: {en: 'Long-time cyclists and a general activity target', bg: 'Дългогодишни колоездачи и обща цел за движение'},
        body: {
          en: 'The study observed adults who had cycled regularly for years. It assigned no rides or minimum distance. General adult guidance is at least 150 minutes a week of moderate aerobic activity. That is a population guideline, not an immune-cell threshold.',
          bg: 'Изследването наблюдава възрастни, които карат редовно от години. То не задава брой карания или минимално разстояние. Общите насоки за възрастни са поне 150 минути умерена аеробна активност седмично. Това е обща препоръка за движение, а не праг за промени в имунните клетки.',
        },
        sourceIds: ['cyclistImmuneStudy', 'activityStart'],
      },
    ],
    study: {
      preview: {
        label: {en: 'Immune-cell study in long-time cyclists', bg: 'Изследване на имунните клетки при дългогодишни колоездачи'},
        summary: {
          en: 'Cyclists ages 55–79 had a higher share of newly released T cells than inactive peers.',
          bg: 'Колоездачи на 55–79 години имат по-висок дял току-що освободени T-клетки от неактивни връстници.',
        },
      },
      measures: [
        {
          value: {en: '125 cyclists', bg: '125 колоездачи'},
          label: {en: 'Ages 55–79 and active for much of adult life', bg: 'На 55–79 години, активни през голяма част от живота си'},
        },
        {
          value: {en: 'More new T cells', bg: 'Повече нови T-клетки'},
          label: {en: 'Higher proportion of recently released T cells than in inactive peers', bg: 'По-висок дял наскоро освободени T-клетки спрямо неактивни връстници'},
        },
      ],
      mechanism: [
        {
          title: {en: 'Where new T cells come from', bg: 'Откъде идват новите T-клетки'},
          body: {
            en: 'The thymus is an organ behind the breastbone where T cells mature. It tends to get smaller with age and normally releases fewer new T cells into the blood.',
            bg: 'Тимусът е орган зад гръдната кост, в който узряват T-клетките. Той обикновено намалява с възрастта и освобождава по-малко нови T-клетки в кръвта.',
          },
        },
        {
          title: {en: 'What researchers saw in blood', bg: 'Какво виждат учените в кръвта'},
          body: {
            en: 'Proteins on the surface of some T cells help identify those that recently left the thymus. The higher share in cyclists suggests a difference in immune aging. Some other age-related features of T cells were similar in the older groups.',
            bg: 'Белтъци по повърхността на някои T-клетки помагат да се разпознаят тези, които наскоро са напуснали тимуса. По-високият им дял при колоездачите подсказва разлика в стареенето на имунитета. Някои други възрастови промени в T-клетките са сходни при двете по-възрастни групи.',
          },
        },
      ],
    },
    en: {
      title: 'Older cyclists had more newly released T cells',
      summary: 'Long-time cyclists in their 50s to 70s had a higher share of newly released T cells than inactive people of similar ages. For that measure, the cycling group looked similar to a younger comparison group.',
      findings: 'Researchers compared blood samples from 125 older cyclists, 75 inactive older adults and 55 younger adults. The study compared people’s existing activity habits, so the cyclists could also differ from the other groups in ways unrelated to riding.',
      whyItMatters: 'T cells help you respond to infections you have never encountered. More newly produced T cells in long-time cyclists gives researchers a clue about immune aging. The study could not show that taking up cycling changes your infection risk. Cycling at a manageable pace is one way to build aerobic activity into ordinary errands.',
      action: 'If cycling is safe and comfortable for you, try making one short errand a regular bike trip or add a manageable ride to your week. Start at a pace you can sustain.',
      safety: 'Choose a safe route and wear a helmet. If you have health or mobility concerns about starting exercise, ask a healthcare professional which activities suit you.',
    },
    bg: {
      title: 'По-възрастните колоездачи имат повече новоосвободени T-клетки',
      summary: 'Дългогодишни колоездачи на възраст между 55 и 79 години имат по-висок дял новоосвободени T-клетки от неактивни хора на сходна възраст. По този показател колоездачите са близо до по-младата група за сравнение.',
      findings: 'Учените сравняват кръвни проби от 125 по-възрастни колоездачи, 75 неактивни възрастни и 55 по-млади участници. Те наблюдават съществуващите навици за движение, затова между групите може да има разлики, несвързани с колоезденето.',
      whyItMatters: 'Т-клетките ви помагат да реагирате на инфекции, които организмът ви не е срещал. Повечето нови Т-клетки при дългогодишни колоездачи дават насока за стареенето на имунитета. Проучването не установява дали започването на колоездене променя риска от инфекции. Карането с удобно темпо е начин да включите аеробно движение в ежедневните си задачи.',
      action: 'Ако колоезденето е безопасно и удобно за вас, опитайте редовно да вършите една близка задача с колело или добавете кратък маршрут към седмицата си. Започнете с темпо, което можете да поддържате.',
      safety: 'Изберете безопасен маршрут и носете каска. Ако имате здравословни затруднения или ограничена подвижност, обсъдете с медицински специалист кои дейности са подходящи.',
    },
  },
  {
    id: 'gum-health', section: 'research', category: 'lifestyle', evidence: 'human', updatedOn: '2026-12-28',
    sourceIds: ['gumArteryTrial', 'gumSafety', 'steeleGums'],
    researchProtocol: [
      {
        title: {en: 'Dental treatment and home care', bg: 'Лечение при зъболекар и грижа у дома'},
        body: {
          en: 'The trial compared professional intensive treatment with standard professional cleaning and followed people for two years. Home guidance includes brushing twice daily and cleaning between teeth daily. Persistent bleeding warrants a dental check.',
          bg: 'Изпитването сравнява интензивно професионално лечение със стандартно почистване и проследява участниците две години. Грижата у дома включва миене на зъбите два пъти дневно и ежедневно почистване между тях. При продължаващо кървене потърсете зъболекар.',
        },
        sourceIds: ['gumArteryTrial', 'gumSafety'],
      },
    ],
    study: {
      preview: {
        label: {en: 'Two-year randomized dental trial', bg: 'Двугодишно рандомизирано изпитване на стоматологично лечение'},
        summary: {
          en: 'Intensive gum treatment slowed thickening of a neck artery in adults with gum disease.',
          bg: 'Интензивното лечение на венците забави удебеляването на шийна артерия при възрастни с пародонтит.',
        },
      },
      measures: [
        {
          value: {en: '0.023 mm', bg: '0,023 мм'},
          label: {en: 'Thinner carotid artery wall on average vs standard cleaning after two years', bg: 'Средно по-тънка стена на сънната артерия спрямо стандартно почистване след две години'},
        },
        {
          value: {en: '135 adults', bg: '135 възрастни'},
          label: {en: 'Participants with established gum disease', bg: 'Участници с установен пародонтит'},
        },
      ],
      mechanism: [
        {
          title: {en: 'Why inflamed gums can matter beyond the mouth', bg: 'Защо възпалените венци имат значение извън устата'},
          body: {
            en: 'In periodontitis, plaque and inflammation damage the tissues that hold teeth in place. Inflammatory signals can reach the bloodstream. The trial found lower levels of some inflammatory markers following intensive treatment.',
            bg: 'При пародонтит плаката и възпалението увреждат тъканите, които държат зъбите на място. Сигнали на възпаление могат да достигнат до кръвта. След интензивно лечение изпитването отчита по-ниски стойности на някои показатели за възпаление.',
          },
        },
        {
          title: {en: 'What the artery scan shows', bg: 'Какво показва изследването на артерията'},
          body: {
            en: 'An ultrasound can measure the combined thickness of two inner layers of the carotid artery wall. The study tracked this measurement and how well vessels widened. Whether treatment changes the risk of a heart attack is a separate question.',
            bg: 'Ултразвукът измерва общата дебелина на два вътрешни слоя на стената на сънната артерия. Учените проследяват тази дебелина и способността на съдовете да се разширяват. Въздействието на лечението върху риска от инфаркт е отделен въпрос.',
          },
        },
      ],
    },
    en: {
      title: 'Treating gum disease slowed artery thickening',
      summary: 'Adults with gum disease who received intensive dental treatment had slightly thinner carotid artery walls than adults receiving standard cleaning two years later.',
      findings: 'Researchers assigned 135 adults with periodontitis to intensive treatment or standard care involving routine cleaning and polishing. The team used ultrasound at the start and through two years of follow-up. Vessel function was also better after intensive treatment.',
      whyItMatters: 'Healthy gums help you keep your teeth and eat comfortably as you age. Treating gum disease also changed a measure of artery health over two years. Whether it prevents a heart attack or stroke remains an open question.',
      action: 'Clean between your teeth daily using floss or a correctly sized interdental brush. Book a dental check if your gums regularly bleed when you brush or clean between your teeth.',
      safety: 'A dentist can tell whether bleeding is caused by periodontitis and whether you need professional treatment. Seek prompt dental advice for swollen gums with significant pain or loose teeth.',
    },
    bg: {
      title: 'Лечението на венците забави удебеляването на артерия',
      summary: 'Две години след интензивно стоматологично лечение възрастни с пародонтит имат малко по-тънка стена на сънната артерия от участниците със стандартно почистване на зъбите.',
      findings: 'Учените разпределят на случаен принцип 135 възрастни с пародонтит на интензивно лечение или обичайно почистване и полиране. Измерват артерията с ултразвук в началото и през следващите две години. Функцията на съдовете също е по-добра след интензивното лечение.',
      whyItMatters: 'Здравите венци помагат да запазите зъбите си и да се храните удобно с възрастта. Лечението на заболяване на венците променя и показател за състоянието на артериите за две години. Дали предпазва от инфаркт или инсулт остава открит въпрос.',
      action: 'Почиствайте между зъбите всеки ден с конец или междузъбна четка с подходящ размер. Запишете час при стоматолог, ако венците редовно кървят при миене или почистване между зъбите.',
      safety: 'Стоматолог може да установи дали кървенето се дължи на пародонтит и дали имате нужда от професионално лечение. Потърсете навреме стоматолог при подути венци със силна болка или разклатени зъби.',
    },
  },
  {
    id: 'zoster-vaccine', section: 'research', category: 'lifestyle', evidence: 'natural-experiment', updatedOn: '2026-12-28',
    sourceIds: ['zosterDementiaStudy', 'zosterDementiaReview', 'zosterEma'],
    researchProtocol: [
      {
        title: {en: 'Approved Shingrix schedule in the EU', bg: 'Одобрена схема за Shingrix в ЕС'},
        body: {
          en: 'EMA lists two doses, usually two months apart. When needed, the second may be given within six months. Some people with weakened immunity can use a shorter interval under clinical guidance. This is the schedule for shingles prevention.',
          bg: 'EMA посочва две дози, обикновено през два месеца. При нужда втората може да се постави в рамките на шест месеца. За някои хора с отслабен имунитет лекар може да определи по-кратък интервал. Това е схемата за предпазване от херпес зостер.',
        },
        sourceIds: ['zosterEma'],
      },
    ],
    study: {
      preview: {
        label: {en: 'Natural experiment in Wales', bg: 'Естествен експеримент в Уелс'},
        summary: {
          en: 'A study of an older shingles vaccine estimated fewer new dementia diagnoses over seven years.',
          bg: 'Изследване на по-стара ваксина срещу херпес зостер отчита по-малко нови диагнози деменция за седем години.',
        },
      },
      measures: [
        {
          value: {en: '20% lower', bg: '20% по-нисък'},
          label: {en: 'Estimated relative risk of a new dementia diagnosis', bg: 'Оценен относителен риск от нова диагноза деменция'},
        },
        {
          value: {en: '3.5 points', bg: '3,5 пункта'},
          label: {en: 'Estimated absolute difference in percentage points over seven years', bg: 'Оценена абсолютна разлика в процентни пункта за седем години'},
        },
      ],
      mechanism: [
        {
          title: {en: 'Why shingles can return years later', bg: 'Защо херпес зостер може да се появи години по-късно'},
          body: {
            en: 'After chickenpox, the virus stays dormant in nerves. It can reactivate later as shingles. Vaccination helps the immune system recognize the virus and lowers the risk of shingles and its complications.',
            bg: 'След варицела вирусът остава в неактивно състояние в нервите. По-късно може да се активира като херпес зостер. Ваксинацията помага на имунитета да разпознае вируса и намалява риска от херпес зостер и усложненията му.',
          },
        },
        {
          title: {en: 'The open question about dementia', bg: 'Откритият въпрос за деменцията'},
          body: {
            en: 'One hypothesis is that preventing viral reactivation may matter for brain health. A wider change in the immune response is another possibility. The Welsh study looked at diagnoses and could not distinguish between those explanations.',
            bg: 'Една хипотеза е, че предотвратяването на повторното активиране на вируса може да има значение за мозъка. Друга възможност е по-широка промяна в имунния отговор. Проучването в Уелс разглежда диагнози и не може да разграничи тези обяснения.',
          },
        },
      ],
    },
    en: {
      title: 'A shingles vaccine study found 20% fewer dementia diagnoses',
      summary: 'In Wales, a birth-date cutoff gave researchers a way to estimate what happened after an older shingles vaccine was offered. The study found fewer new dementia diagnoses over seven years.',
      findings: 'People born just before or after an eligibility cutoff had very different chances of receiving the older live vaccine. Researchers used that comparison to estimate a 3.5 percentage-point reduction in new diagnoses. Reviews still consider the evidence for dementia prevention uncertain.',
      whyItMatters: 'Preventing shingles helps avoid a painful illness that can disrupt sleep and daily life, sometimes for months. A Welsh study also raises a question about brain health. It looked at an older live vaccine, and dementia prevention remains unproven for today’s vaccine.',
      action: 'Check shingles vaccination with your GP or pharmacist at your next preventive visit. Ask what is recommended for your age and health history where you live.',
      safety: 'Local eligibility and vaccine choice can vary. A clinician can check suitability if your immune system is weakened or you had a severe reaction to a vaccine.',
    },
    bg: {
      title: 'Изследване на ваксина срещу херпес зостер отчита с 20% по-малко диагнози деменция',
      summary: 'В Уелс допустимостта за по-стара ваксина срещу херпес зостер зависи от рождената дата. Това дава на учените начин да оценят ефекта и те установяват по-малко нови диагнози деменция за седем години.',
      findings: 'Хората, родени малко преди или след определена дата, имат много различна вероятност да получат по-старата жива ваксина. От това сравнение учените оценяват спад от 3,5 процентни пункта при новите диагнози. Според прегледите ползата за предпазване от деменция остава несигурна.',
      whyItMatters: 'Предпазването от херпес зостер намалява риска от болезнено заболяване, което понякога нарушава съня и ежедневието с месеци. Проучването в Уелс поставя и въпрос за здравето на мозъка. То разглежда по-стара жива ваксина, а предпазването от деменция със съвременната ваксина остава недоказано.',
      action: 'При следващия профилактичен преглед попитайте личния си лекар или фармацевт за ваксина срещу херпес зостер. Проверете какво се препоръчва за вашата възраст и здравословно състояние.',
      safety: 'Условията за поставяне и изборът на ваксина зависят от местните препоръки. При отслабен имунитет или предишна тежка реакция към ваксина се посъветвайте с лекар.',
    },
  },
  {
    id: 'saline-nasal-spray', section: 'research', category: 'lifestyle', evidence: 'human', updatedOn: '2026-12-28',
    sourceIds: ['salineSprayTrial', 'flu'],
    researchProtocol: [
      {
        title: {en: 'Saline schedule in the trial', bg: 'Схема за физиологичен разтвор в изпитването'},
        body: {
          en: 'The trial tested two sprays per nostril at the first signs of illness or after possible exposure, up to six times a day. Directions vary by product. The result is about reported sick days in the study group.',
          bg: 'В изпитването използват по две впръсквания във всяка ноздра при първи признаци на заболяване или след възможен контакт, до шест пъти дневно. Указанията се различават според продукта. Резултатът се отнася до съобщените дни на боледуване в изследваната група.',
        },
        sourceIds: ['salineSprayTrial'],
      },
    ],
    study: {
      preview: {
        label: {en: 'UK randomized respiratory illness trial', bg: 'Рандомизирано изпитване за дихателни инфекции във Великобритания'},
        summary: {
          en: 'Over six months, the saline nasal spray group reported 6.4 sick days vs 8.2 with usual care.',
          bg: 'За шест месеца групата със солеви спрей съобщава за 6,4 дни боледуване спрямо 8,2 при обичайни грижи.',
        },
      },
      measures: [
        {
          value: {en: '6.4 vs 8.2', bg: '6,4 спрямо 8,2'},
          label: {en: 'Average sick days reported over six months', bg: 'Среден брой съобщени дни боледуване за шест месеца'},
        },
        {
          value: {en: '13,799 adults', bg: '13 799 възрастни'},
          label: {en: 'Randomized across the four trial groups', bg: 'Разпределени на случаен принцип в четирите групи'},
        },
      ],
      mechanism: [
        {
          title: {en: 'What saline does in the nose', bg: 'Как действа солевият разтвор в носа'},
          body: {
            en: 'A saline mist moistens the nose. It can help loosen and clear mucus, part of the lining’s normal response when the respiratory tract is irritated.',
            bg: 'Солевият спрей овлажнява носа. Той може да помогне за втечняване и отделяне на слузта, която е част от естествения отговор на лигавицата при раздразнение.',
          },
        },
        {
          title: {en: 'How the trial counted sick days', bg: 'Как се броят дните боледуване'},
          body: {
            en: 'Participants reported days with symptoms from respiratory illnesses over six months. Since they knew whether they received a spray, expectations may have affected how they reported symptoms.',
            bg: 'В продължение на шест месеца участниците съобщават за дните със симптоми на дихателни инфекции. Те знаят дали получават спрей, затова очакванията им може да са повлияли на отговорите.',
          },
        },
      ],
    },
    en: {
      title: 'Saline spray users reported nearly two fewer sick days',
      summary: 'In a large UK trial, adults assigned a saline nasal spray reported an average of 6.4 sick days over six months compared with 8.2 in the usual-care group.',
      findings: 'Researchers assigned 13,799 adults with frequent respiratory illness or a risk factor for complications to four groups. One group used a saline spray at the start of symptoms or after possible exposure. The difference is in total sick days during follow-up, averaged across participants.',
      whyItMatters: 'Sick days can interrupt sleep, work and family plans. This trial measured about two fewer reported days with respiratory illness over six months among adults at higher risk. It did not establish stronger immunity or protection from serious flu.',
      action: 'Keep a ready-to-use saline nasal spray from a pharmacy if you want to try it for early cold-like symptoms. Follow the directions for the specific product.',
      safety: 'Seek medical advice promptly if you have flu symptoms and a higher risk of complications. Prescription flu antivirals work best when started early.',
    },
    bg: {
      title: 'Солевият спрей се свърза с близо два дни по-малко боледуване',
      summary: 'В голямо британско изпитване възрастните в групата със солеви спрей за нос съобщават средно за 6,4 дни боледуване за шест месеца спрямо 8,2 дни с обичайни грижи.',
      findings: 'Учените разпределят 13 799 възрастни с чести дихателни инфекции или повишен риск от усложнения в четири групи. Едната използва солеви спрей при първи симптоми или след възможен контакт със заразен човек. Разликата е в общия брой дни със симптоми през периода, усреднен за участниците.',
      whyItMatters: 'Дните на боледуване могат да нарушат съня, работата и семейните планове. В изпитването възрастни с по-висок риск съобщават за около два дни по-малко с дихателно заболяване за шест месеца. Не е установено засилване на имунитета или предпазване от тежък грип.',
      action: 'Ако искате да опитате при първи признаци на настинка, дръжте готов солеви спрей за нос от аптека. Следвайте указанията за конкретния продукт.',
      safety: 'При симптоми на грип и повишен риск от усложнения потърсете навреме медицински специалист. Предписаните противогрипни лекарства действат най-добре, когато приемът започне рано.',
    },
  },
  {
    id: 'post-meal-walk', section: 'research', category: 'lifestyle', evidence: 'human', updatedOn: '2026-12-28',
    sourceIds: ['walkAfterMealsTrial', 'diabetesExercise'],
    researchProtocol: [
      {
        title: {en: 'Ten minutes after meals', bg: 'Десет минути ходене след хранене'},
        body: {
          en: 'Adults with type 2 diabetes tried 10 minutes of walking after each of three main meals versus one 30-minute walk per day. Each schedule lasted two weeks. The biggest glucose difference was after dinner.',
          bg: 'Хора с диабет тип 2 сравняват 10 минути ходене след всяко от трите основни хранения с една 30-минутна разходка на ден. Всеки режим продължава две седмици. Най-голямата разлика в глюкозата е след вечеря.',
        },
        sourceIds: ['walkAfterMealsTrial'],
      },
    ],
    study: {
      preview: {
        label: {en: 'Randomized crossover trial in type 2 diabetes', bg: 'Рандомизирано кръстосано изпитване при диабет тип 2'},
        summary: {
          en: 'Walking after each main meal reduced the glucose rise most after dinner.',
          bg: 'Разходката след всяко основно хранене намалява покачването на кръвната захар най-силно след вечеря.',
        },
      },
      measures: [
        {
          value: {en: '22% smaller', bg: '22% по-малко'},
          label: {en: 'Rise in blood sugar over three hours after dinner, on average', bg: 'Средно покачване на кръвната захар през трите часа след вечеря'},
        },
        {
          value: {en: '10 minutes', bg: '10 минути'},
          label: {en: 'Walking after each main meal in the timed schedule', bg: 'Ходене след всяко основно хранене в режима с разходки след ядене'},
        },
      ],
      mechanism: [
        {
          title: {en: 'Working legs draw fuel from the blood', bg: 'Работещите мускули черпят енергия от кръвта'},
          body: {
            en: 'As you digest a meal, glucose enters the blood. When you walk, muscles take up more glucose to use as fuel, including through signals from the muscle contractions themselves.',
            bg: 'Докато храносмилате, глюкозата навлиза в кръвта. При ходене мускулите поемат повече глюкоза за енергия, включително с помощта на сигнали от самите мускулни съкращения.',
          },
        },
        {
          title: {en: 'The researchers measured the whole rise', bg: 'Учените измерват цялото покачване'},
          body: {
            en: 'A glucose monitor tracked the rise for three hours after meals. The comparison reflects how high blood sugar went and how long it stayed elevated during that period.',
            bg: 'Уред проследява кръвната захар през трите часа след хранене. Сравнението отчита както колко се е повишила, така и колко дълго е останала повишена през този период.',
          },
        },
      ],
    },
    en: {
      title: 'The ten-minute walks that softened the dinner glucose rise',
      summary: 'In adults with type 2 diabetes, walking for ten minutes after each main meal lowered the glucose rise more than one untimed 30-minute walk. The biggest difference came after dinner.',
      findings: 'Forty-one adults tried both walking schedules. The overall rise over the three hours after meals was 12% smaller on the post-meal schedule. After the evening meal, it was 22% smaller than on the single-walk schedule.',
      whyItMatters: 'Managing blood sugar matters for long-term eye, nerve and kidney health in diabetes. The study offers a practical way to place movement when glucose is rising. It measured short-term glucose patterns in people with type 2 diabetes. Long-term outcomes were outside the trial.',
      action: 'Start with an easy ten-minute walk after dinner if this fits your mobility and exercise plan. Indoor walking is an option if weather or traffic makes an outdoor walk difficult.',
      safety: 'Exercise can lower blood sugar. If you take insulin or medicines that can cause low blood sugar, ask your diabetes team how to monitor and plan around activity.',
    },
    bg: {
      title: 'Десетминутните разходки, които смекчиха покачването на захарта след вечеря',
      summary: 'При възрастни с диабет тип 2 десет минути ходене след всяко основно хранене намаляват покачването на кръвната захар повече от една 30-минутна разходка без определен час. Разликата е най-голяма след вечеря.',
      findings: 'Четиридесет и един възрастни изпробват и двата режима. Общото покачване в трите часа след храненията е с 12% по-малко при режима с разходки след хранене. След вечеря то е с 22% по-малко спрямо режима с една разходка.',
      whyItMatters: 'Контролът на кръвната захар е важен за очите, нервите и бъбреците при диабет в дългосрочен план. Проучването предлага практичен начин движението да съвпадне с покачването на глюкозата. Измерена е краткосрочната промяна при хора с диабет тип 2. Дългосрочните резултати не са изследвани.',
      action: 'Ако е подходящо за подвижността и режима ви, опитайте спокойна десетминутна разходка след вечеря. При лошо време или натоварен трафик можете да ходите и на закрито.',
      safety: 'Движението може да понижи кръвната захар. Ако приемате инсулин или лекарства с риск от хипогликемия, обсъдете с лекуващия екип как да следите захарта около физическото натоварване.',
    },
  },
  {
    id: 'daily-sunscreen', section: 'research', category: 'lifestyle', evidence: 'human', updatedOn: '2026-12-28',
    sourceIds: ['sunscreenAgingTrial', 'sunscreenGuidance', 'sunscreenCancerTrial'],
    researchProtocol: [
      {
        title: {en: 'Protection used in the trial and today’s guidance', bg: 'Защита в изпитването и съвременни насоки'},
        body: {
          en: 'The trial used daily broad-spectrum SPF 15+ on exposed areas. The American Academy of Dermatology now advises broad-spectrum, water-resistant SPF 30+ and reapplying about every two hours outdoors, or after swimming or sweating.',
          bg: 'В изпитването ежедневно нанасят широкоспектърен SPF 15+ върху откритите зони. Съвременните насоки на Американската академия по дерматология препоръчват широкоспектърен, водоустойчив SPF 30+ и повторно нанасяне приблизително на всеки два часа навън или след плуване или изпотяване.',
        },
        sourceIds: ['sunscreenAgingTrial', 'sunscreenGuidance'],
      },
      {
        title: {en: 'Skin cancer as an outcome', bg: 'Кожният рак като резултат'},
        body: {
          en: 'The same trial program counted fewer squamous-cell tumors on sunscreen-treated areas. The result was about tumor counts. It did not establish the same benefit against every type of skin cancer.',
          bg: 'В същата изследователска програма има по-малко плоскоклетъчни тумори в зоните, третирани със слънцезащита. Резултатът е за броя на туморите. Проучването не установява същата полза за всеки вид кожен рак.',
        },
        sourceIds: ['sunscreenCancerTrial'],
      },
    ],
    study: {
      preview: {
        label: {en: 'Randomized Australian skin-aging trial', bg: 'Австралийско рандомизирано изпитване за стареенето на кожата'},
        summary: {
          en: 'Over 4½ years, daily sunscreen users had less visible skin aging than people who used it at their discretion.',
          bg: 'За четири години и половина ежедневната слънцезащита забавя видимото стареене на кожата спрямо употреба по преценка.',
        },
      },
      measures: [
        {
          value: {en: '24% lower', bg: '24% по-ниски'},
          label: {en: 'Odds of an increase in visible skin aging with daily use', bg: 'Шансове за засилване на видимото стареене на кожата при ежедневна употреба'},
        },
        {
          value: {en: '4½ years', bg: '4½ години'},
          label: {en: 'Time between skin assessments', bg: 'Период между оценките на кожата'},
        },
      ],
      mechanism: [
        {
          title: {en: 'How sunlight changes skin texture', bg: 'Как слънцето променя структурата на кожата'},
          body: {
            en: 'Ultraviolet light damages skin cells and the collagen that gives skin its structure. Over time, the damage can show up as uneven color, roughness and fine lines.',
            bg: 'Ултравиолетовите лъчи увреждат кожните клетки и колагена, който поддържа структурата на кожата. С течение на времето увреждането може да се прояви като неравномерен тен, загрубяване и фини линии.',
          },
        },
        {
          title: {en: 'What the skin assessment measured', bg: 'Какво измерва оценката на кожата'},
          body: {
            en: 'The trial used impressions of the skin on the back of the hand. Trained assessors graded changes in its fine surface pattern without knowing the participant’s group.',
            bg: 'В изпитването учените вземат отпечатъци от кожата на гърба на ръката. Обучени оценители преценяват промяната във фината повърхностна структура, без да знаят в коя група е участникът.',
          },
        },
      ],
    },
    en: {
      title: 'Daily sunscreen slowed visible skin aging over 4½ years',
      summary: 'In an Australian trial, adults asked to wear sunscreen daily showed less visible skin aging than people who used it when they chose.',
      findings: 'The skin-aging analysis included 903 adults under 55. After 4½ years, the odds of an increase in visible aging were 24% lower in the daily-use group. The result reflects changes in skin texture in the area that was measured.',
      whyItMatters: 'Limiting UV damage helps keep skin healthier as you age. The skin-aging trial measured visible changes. In the same Australian trial program, daily protection also reduced the total number of squamous-cell skin tumors in the areas where sunscreen was applied.',
      action: 'Put a broad-spectrum SPF 30+ sunscreen by the door. Before going outside, apply it to exposed skin, including often-missed spots like the ears and backs of the hands.',
      safety: 'Use shade and covering clothes as well. Reapply sunscreen according to its label, especially after swimming or sweating.',
    },
    bg: {
      title: 'Ежедневната слънцезащита забави видимото стареене на кожата',
      summary: 'В австралийско изпитване възрастните с ежедневна слънцезащита имат по-слабо изразено видимо стареене на кожата от тези, които я използват по преценка.',
      findings: 'Анализът включва 903 възрастни под 55 години. След четири години и половина шансовете за видимо стареене са с 24% по-ниски в групата с ежедневна употреба. Резултатът отразява промени в структурата на кожата в измерената зона.',
      whyItMatters: 'Ограничаването на UV увреждането помага да запазите кожата по-здрава с възрастта. Изпитването за стареене измерва видими промени. В същата австралийска изследователска програма ежедневната защита намалява и общия брой плоскоклетъчни кожни тумори в зоните, където е нанасян кремът.',
      action: 'Дръжте широкоспектърен слънцезащитен продукт със SPF 30 или повече до входната врата. Преди да излезете, нанесете върху откритата кожа, включително ушите и гърба на ръцете, които често се пропускат.',
      safety: 'Използвайте също сянка и дрехи, които покриват кожата. Нанасяйте слънцезащитния продукт повторно според указанията, особено след плуване или изпотяване.',
    },
  },
  {
    id: 'sauna-heart', section: 'research', category: 'lifestyle', evidence: 'observational', updatedOn: '2026-12-28',
    sourceIds: ['saunaFinnishCohort', 'heatTrialReview', 'saunaSafety', 'patrickInterview'],
    researchProtocol: [
      {
        title: {en: 'Frequency observed in Finland', bg: 'Наблюдавана честота във Финландия'},
        body: {
          en: 'Researchers compared men reporting one, two to three, or four to seven sessions a week. Longer sessions also showed an association with lower sudden cardiac death rates. The groups reflect existing habits, so a frequency or duration for longer life remains unknown.',
          bg: 'Изследователите сравняват мъже, които съобщават за една, две до три или четири до седем сесии седмично. При по-дълги сесии също има връзка с по-ниска честота на внезапна сърдечна смърт. Това са наблюдавани навици, затова честота или продължителност за по-дълъг живот не е установена.',
        },
        sourceIds: ['saunaFinnishCohort'],
      },
    ],
    study: {
      preview: {
        label: {en: 'Finnish study spanning about 21 years', bg: 'Финландско проучване с проследяване около 21 години'},
        summary: {
          en: 'Men who used saunas more frequently had a lower rate of cardiovascular death in this cohort.',
          bg: 'В това проучване мъжете, които ползват сауна по-често, имат по-ниска сърдечносъдова смъртност.',
        },
      },
      measures: [
        {
          value: {en: 'About half', bg: 'Около половината'},
          label: {en: 'Estimated rate of cardiovascular death for 4–7 sessions a week vs one', bg: 'От оценената сърдечносъдова смъртност при 4–7 посещения седмично спрямо едно'},
        },
        {
          value: {en: '2,315 men', bg: '2 315 мъже'},
          label: {en: 'Middle-aged participants from eastern Finland', bg: 'Участници на средна възраст от Източна Финландия'},
        },
      ],
      mechanism: [
        {
          title: {en: 'What the body does in the heat', bg: 'Как реагира тялото на топлината'},
          body: {
            en: 'Blood vessels near the skin widen, and the heart beats faster to move heat toward the surface. Sweating helps cool the body. These are measurable short-term responses to the sauna.',
            bg: 'Кръвоносните съдове близо до кожата се разширяват, а сърцето ускорява ритъма, за да пренесе топлината към повърхността. Изпотяването помага на тялото да се охлади. Това са измерими краткотрайни реакции в сауната.',
          },
        },
        {
          title: {en: 'Why long-term benefits are still a question', bg: 'Защо дългосрочната полза остава под въпрос'},
          body: {
            en: 'Sauna habits often go together with other health and social habits. A review of randomized heat studies found mixed results for measurements like blood pressure and blood vessel function.',
            bg: 'Навикът за ползване на сауна често върви заедно с други здравни и социални навици. Преглед на рандомизирани изпитвания с топлинно въздействие намира смесени резултати за показатели като кръвно налягане и функция на съдовете.',
          },
        },
      ],
    },
    en: {
      title: 'Frequent sauna users had fewer fatal heart and vascular events',
      summary: 'In a long Finnish study, men who used a sauna four to seven times a week had about half the estimated rate of cardiovascular death of men who went once a week.',
      findings: 'Researchers followed 2,315 middle-aged men for a median of 20.7 years. They recorded each man’s usual sauna habits and tracked causes of death. The comparison is observational, so differences in other habits may help explain the result.',
      whyItMatters: 'The Finnish study followed deaths over two decades, which makes the heart-health signal worth investigating. Frequent sauna users may also have differed in exercise and other habits. Reviews of shorter randomized studies do not establish that sauna itself extends life.',
      action: 'If you already tolerate saunas comfortably, keep sessions short enough to feel well and drink water afterward. Treat the study’s frequency groups as observations.',
      safety: 'Avoid sauna use with alcohol and leave if you feel dizzy or unwell. If you have low blood pressure or a heart condition, check with your clinician first.',
    },
    bg: {
      title: 'Хората, които ползват сауна по-често, имат по-ниска сърдечносъдова смъртност',
      summary: 'В дълго финландско проучване при мъжете, които ходят на сауна четири до седем пъти седмично, оценената сърдечносъдова смъртност е около половината от тази при ходещите веднъж седмично.',
      findings: 'Учените проследяват 2 315 мъже на средна възраст за период с медиана 20,7 години. Записват обичайните им посещения на сауна и отчитат причините за смърт. Проучването е наблюдателно и разлики в други навици може да обяснят част от резултата.',
      whyItMatters: 'Финландското проучване проследява смъртността две десетилетия, затова връзката със здравето на сърцето заслужава внимание. Хората, които ходят по-често на сауна, може да се различават и по движението и други навици. По-кратките рандомизирани изпитвания не установяват, че самата сауна удължава живота.',
      action: 'Ако вече понасяте сауна добре, правете кратки посещения, при които се чувствате комфортно, и пийте вода след това. Честотата в проучването описва навиците на участниците.',
      safety: 'Избягвайте сауната с алкохол и излезте при замайване или неразположение. При ниско кръвно налягане или сърдечно заболяване се посъветвайте с лекар предварително.',
    },
  },
  {
    id: 'caffeine-and-sleep', section: 'research', category: 'lifestyle', evidence: 'human', updatedOn: '2026-12-28',
    sourceIds: ['caffeineTimingTrial', 'caffeineSafety', 'walkerInterview'],
    researchProtocol: [
      {
        title: {en: 'Caffeine amount and timing', bg: 'Количество и час на прием на кофеин'},
        body: {
          en: 'The trial tested one dose of 100 or 400 mg, taken 4, 8 or 12 hours before bed. The 400 mg dose disturbed aspects of sleep even 12 hours later. In this small trial, a clear effect from 100 mg was not detected.',
          bg: 'В изпитването дават еднократна доза от 100 или 400 мг, приета 4, 8 или 12 часа преди лягане. Дозата от 400 мг нарушава някои показатели на съня дори 12 часа по-късно. При 100 мг малкото изпитване не открива убедителен ефект.',
        },
        sourceIds: ['caffeineTimingTrial'],
      },
    ],
    study: {
      preview: {
        label: {en: 'Randomized caffeine and sleep trial', bg: 'Рандомизирано изпитване на кофеина и съня'},
        summary: {
          en: 'A single 400 mg dose changed aspects of sleep even when taken 12 hours before bed.',
          bg: 'Единична доза от 400 мг променя някои показатели на съня дори при прием 12 часа преди лягане.',
        },
      },
      measures: [
        {
          value: {en: '400 mg', bg: '400 мг'},
          label: {en: 'Single high dose that disrupted aspects of sleep', bg: 'Единична висока доза, която нарушава някои аспекти на съня'},
        },
        {
          value: {en: '12 hours', bg: '12 часа'},
          label: {en: 'Longest tested gap before bed with measurable effects at that dose', bg: 'Най-дълъг изпитан интервал преди лягане с измерим ефект при тази доза'},
        },
      ],
      mechanism: [
        {
          title: {en: 'Caffeine turns down a sleepiness signal', bg: 'Кофеинът отслабва сигнала за сънливост'},
          body: {
            en: 'The longer you’re awake, the more a chemical called adenosine helps build pressure to sleep. Caffeine blocks some of its receptors and makes that pressure feel weaker.',
            bg: 'Колкото по-дълго сте будни, толкова повече веществото аденозин засилва нуждата от сън. Кофеинът блокира част от рецепторите му и прави сигнала за сън по-слаб.',
          },
        },
        {
          title: {en: 'Feeling alert can fade before caffeine clears', bg: 'Ободряването може да отмине, докато кофеинът още действа'},
          body: {
            en: 'The body takes hours to clear caffeine, and the speed varies between people. Sleep recordings can reveal changes in sleep stages even when a person feels that they slept normally.',
            bg: 'На организма му трябват часове, за да изчисти кофеина, а скоростта е различна при различните хора. Измерването на съня може да покаже промени в неговите фази дори когато на човек му се струва, че е спал нормално.',
          },
        },
      ],
    },
    en: {
      title: 'A big caffeine dose changed sleep 12 hours later',
      summary: 'A sleep study in 23 men found that a large single dose of caffeine delayed sleep and changed sleep stages even when taken 12 hours before bedtime.',
      findings: 'The men tried placebo or one dose of 100 or 400 mg of caffeine, taken four, eight or 12 hours before bed on different nights. The differences were clearer after the 400 mg dose. In this small group the researchers did not detect a clear effect from the 100 mg dose.',
      whyItMatters: 'Protecting sleep can help you feel more alert and function better the next day. This study shows why the amount of caffeine can matter as much as the clock. It measured sleep in a small group of men. Your own response can vary.',
      action: 'If you have trouble falling asleep, look at when you usually have your last coffee, tea or energy drink. Try moving it earlier or choosing a smaller or decaffeinated drink and see how you sleep.',
      safety: 'The trial’s high dose was a research condition. Ask a clinician about caffeine limits if you are pregnant, breastfeeding, have a health condition or take medicines that may interact.',
    },
    bg: {
      title: 'Висока доза кофеин промени съня 12 часа по-късно',
      summary: 'В изпитване с 23 мъже висока единична доза кофеин забавя заспиването и променя фазите на съня дори когато е приета 12 часа преди лягане.',
      findings: 'В различни вечери участниците получават плацебо или 100 или 400 мг кофеин четири, осем или 12 часа преди лягане. Разликите са по-ясни при 400 мг. В тази малка група учените не откриват ясен ефект при дозата от 100 мг.',
      whyItMatters: 'Пълноценният сън помага да сте по-бодри и да се справяте по-лесно на следващия ден. Изпитването показва защо количеството кофеин може да е толкова важно, колкото и часът. Измерен е сънят при малка група мъже. Индивидуалната реакция може да е различна.',
      action: 'Ако заспивате трудно, вижте кога обикновено пиете последното си кафе, чай или енергийна напитка. Опитайте да я изпиете по-рано или изберете по-малка порция или безкофеинова напитка и проследете как спите.',
      safety: 'Високата доза е използвана като условие в изпитването. Ако сте бременна, кърмите, имате здравословен проблем или приемате лекарства с възможни взаимодействия, обсъдете подходящия прием на кофеин с лекар.',
    },
  },
  {
    id: 'stair-exercise', section: 'research', category: 'lifestyle', evidence: 'human', updatedOn: '2026-12-29',
    sourceIds: ['stairExerciseTrial', 'exerciseSnackReview', 'activityStart', 'patrickInterview'],
    researchProtocol: [
      {
        title: {en: 'Stair routine in the six-week trial', bg: 'Режим със стълби в шестседмичното изпитване'},
        body: {
          en: 'Inactive young adults climbed three flights vigorously, three separate times on a training day, three days per week. The bouts were separated by one to four hours. The study tested vigorous effort. Choose an everyday pace that suits your balance and fitness.',
          bg: 'Млади хора с ниска активност изкачват енергично три етажа по три отделни пъти в тренировъчен ден, три дни седмично. Между изкачванията има от един до четири часа. Изпитването използва висока интензивност. В ежедневието изберете темпо, съобразено със стабилността и физическата ви форма.',
        },
        sourceIds: ['stairExerciseTrial'],
      },
    ],
    study: {
      preview: {
        label: {en: 'Six-week randomized fitness trial', bg: 'Шестседмично рандомизирано изпитване за физическа форма'},
        summary: {
          en: 'Short bouts of brisk stair climbing modestly improved aerobic fitness in inactive young adults.',
          bg: 'Кратки енергични изкачвания по стълби подобряват умерено аеробната форма при неактивни млади възрастни.',
        },
      },
      measures: [
        {
          value: {en: '3 flights', bg: '3 стълбищни рамена'},
          label: {en: 'In each brisk climbing bout tested', bg: 'При всяко енергично изкачване в изпитването'},
        },
        {
          value: {en: '6 weeks', bg: '6 седмици'},
          label: {en: 'Until the final aerobic fitness test', bg: 'До заключителния тест за аеробна форма'},
        },
      ],
      mechanism: [
        {
          title: {en: 'Stairs engage large muscles quickly', bg: 'Стълбите натоварват големи мускули за кратко време'},
          body: {
            en: 'Climbing repeatedly brings your body upward using large leg muscles. For a short time, they need more oxygen. The heart and lungs work harder to supply it.',
            bg: 'При всяка стъпка нагоре повдигате тялото с големите мускули на краката. За кратко те се нуждаят от повече кислород. Сърцето и белите дробове работят по-усилено, за да го доставят.',
          },
        },
        {
          title: {en: 'What the fitness test measured', bg: 'Какво измерва тестът за физическа форма'},
          body: {
            en: 'Peak oxygen uptake estimates how much oxygen your body can use during a hard effort. The stair group made a modest gain in that measure compared with a group that did not train.',
            bg: 'Върховото потребление на кислород показва колко кислород може да използва тялото при голямо усилие. Групата, която изкачва стълби, подобрява този показател умерено спрямо група без тренировки.',
          },
        },
      ],
    },
    en: {
      title: 'Three flights at a time improved aerobic fitness in six weeks',
      summary: 'In a small trial of inactive young adults, brief, vigorous stair climbs repeated during the day modestly improved peak oxygen uptake.',
      findings: 'Twenty-four adults were randomly assigned to a stair program or a control group. Each training bout was a vigorous climb of three flights. The group did three separate bouts on training days, three days a week, for six weeks.',
      whyItMatters: 'An aerobic reserve makes it easier to take stairs, walk uphill or keep up when you are in a hurry. A later review of 11 randomized trials (414 participants) found that structured bouts of activity lasting up to five minutes improved aerobic fitness in inactive adults. The review found no clear difference in blood pressure, cholesterol or body composition.',
      action: 'Try one convenient flight between meetings or a short brisk loop during a phone call. Use the rail if needed and build up gradually.',
      safety: 'If you are unsteady on stairs, choose a safer activity on level ground. Ask for advice before starting vigorous exercise if you have a heart or lung condition.',
    },
    bg: {
      title: 'Кратки изкачвания подобриха аеробната форма за шест седмици',
      summary: 'В малко изпитване при неактивни млади възрастни кратки енергични изкачвания по стълби, повтаряни през деня, подобряват умерено върховото потребление на кислород.',
      findings: 'Двадесет и четири възрастни са разпределени на случаен принцип в група с изкачвания и контролна група. Всяко усилие включва енергично изкачване на три стълбищни рамена. Участниците правят по три отделни изкачвания на ден, три дни седмично, в продължение на шест седмици.',
      whyItMatters: 'Аеробната издръжливост улеснява изкачването на стълби, ходенето нагоре и бързането. По-късен преглед на 11 рандомизирани изпитвания (414 участници) установява по-добра аеробна форма при неактивни възрастни след кратки упражнения до пет минути. Няма ясна разлика в кръвното налягане, холестерола или телесния състав.',
      action: 'Опитайте да изкачите един етаж между две срещи или да направите кратка бърза разходка по време на телефонен разговор. Ползвайте парапета при нужда и увеличавайте постепенно.',
      safety: 'Ако сте нестабилни по стълби, изберете по-безопасна дейност на равно. При сърдечно или белодробно заболяване потърсете съвет преди енергично натоварване.',
    },
  },
];
