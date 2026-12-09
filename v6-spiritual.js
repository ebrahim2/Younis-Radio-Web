// يونس راديو v6.0 — وحدة "يومي الإيماني" (خطة اليوم المرنة، رسالة اليوم، أسماء الله الحسنى 99، تحديات الاستمرارية، المناسبات الإسلامية)
'use strict';

(function initV6SpiritualModule() {
  const V6_KEY = 'younis_v6_myday_state';

  const ASMA_ALLAH_99 = [
    ["الله", "الاسم الأعظم الجامع لمعاني الألوهية والكمال."],
    ["الرحمن", "ذو الرحمة الواسعة التي شملت جميع الخلائق."],
    ["الرحيم", "المُنعِم على المؤمنين برحمةٍ خاصةٍ في الدنيا والآخرة."],
    ["الملك", "المالك المطلق للكون المتصرف فيه بما يشاء."],
    ["القدوس", "المنزّه عن كل نقصٍ وعيب، الموصوف بكل كمال."],
    ["السلام", "السالم من كل نقص، وواهب الأمان والطمأنينة."],
    ["المؤمن", "المصدّق لرسله، ومؤمّن عباده من الخوف."],
    ["المهيمن", "الرقيب الحافظ الشاهد على كل شيء."],
    ["العزيز", "القوي الغالب الذي لا يُقهَر ولا يُغالَب."],
    ["الجبار", "جابر قلوب المنكسرين، والعالي القاهر فوق خلقه."],
    ["المتكبر", "المتعالي عن صفات الخلق والنقائص."],
    ["الخالق", "المُبدِع للكون من العدم على غير مثالٍ سابق."],
    ["البارئ", "الموجد للخلائق المميّز بعضها عن بعض بقدرته."],
    ["المصور", "الذي أعطى كل مخلوقٍ صورته وهيئته بحكمة."],
    ["الغفار", "كثير المغفرة والستر لذنوب عباده التائبين."],
    ["القهار", "الذي خضعت لعظمته وجبروته جميع الكائنات."],
    ["الوهاب", "كثير العطاء والهبات بغير عوضٍ ولا منّة."],
    ["الرزاق", "المتكفّل بأرزاق الخلائق جميعاً بلا انقطاع."],
    ["الفتاح", "الذي يفتح أبواب الرزق والرحمة والفرج لعباده."],
    ["العليم", "المحيط علمُه بكل ظاهرٍ وخفيّ وما كان وما سيكون."],
    ["القابض", "الذي يقبض الأرزاق والأرواح بحكمته وعدله."],
    ["الباسط", "الذي يوسّع الرزق والرحمة ويشرح الصدور."],
    ["الخافض", "الذي يخفض الظالمين والمتكبرين بعدله."],
    ["الرافع", "الذي يرفع قدر أوليائه وأهل الطاعة والعلم."],
    ["المعز", "الذي يهب العزة والرفعة لمن يشاء بطاعته."],
    ["المذل", "الذي يذل من طغى وتجبّر وعصى أمره."],
    ["السميع", "الذي يسمع كل صوتٍ وهمسٍ ونجوى في الكون."],
    ["البصير", "الذي يبصر كل شيءٍ مهما دقّ وخفي."],
    ["الحكم", "الحاكم العدل الذي لا رادّ لقضائه."],
    ["العدل", "المنزّه عن الظلم، الواضع لكل شيءٍ في موضعه."],
    ["اللطيف", "البرّ بعباده الذي يوصل إليهم الخير من حيث لا يحتسبون."],
    ["الخبير", "العالم ببواطن الأمور وخفايا النفوس."],
    ["الحليم", "الذي لا يعاجل عباده بالعقوبة ويمنحهم فرصة التوبة."],
    ["العظيم", "ذو العظمة والجلال في ذاته وصفاته وأفعاله."],
    ["الغفور", "الذي يمحو الذنوب ويستر العيوب برحمته."],
    ["الشكور", "الذي يضاعف الأجر على القليل من العمل الصالح."],
    ["العلي", "ذو العلو المطلق فوق عرشه وبقدره وقهره."],
    ["الكبير", "الأكبر من كل شيءٍ في عظمته وكبريائه."],
    ["الحفيظ", "الحافظ للكون ولعباده وأعمالهم من الضياع."],
    ["المقيت", "المتكفّل بأقوات الخلائق والمقتدر على كل شيء."],
    ["الحسيب", "الكافي لعباده، والمحاسب لهم على أعمالهم."],
    ["الجليل", "المتصف بصفات الجلال والكمال والعظمة."],
    ["الكريم", "كثير الخير والجود الذي يعطي قبل السؤال وبعده."],
    ["الرقيب", "المطّلع على الخواطر والأعمال الذي لا يغفل طرفة عين."],
    ["المجيب", "الذي يجيب دعوة الداعي إذا دعاه ويفرّج كربه."],
    ["الواسع", "الذي وسعت رحمته وعلمه وغناه كل شيء."],
    ["الحكيم", "الذي يُحكِم كل أمرٍ ويضعه في موضعه الأتمّ."],
    ["الودود", "المحبّ لعباده الصالحين، المحبوب في قلوبهم."],
    ["المجيد", "ذو المجد والشرف والكرم الواسع."],
    ["الباعث", "الذي يبعث الخلق للحساب ويحيي القلوب بالإيمان."],
    ["الشهيد", "الحاضر المطّلع الذي لا يغيب عنه شيء."],
    ["الحق", "الثابت وجوده، وقوله ووعده ولقاؤه حق."],
    ["الوكيل", "الكفيل بأمور المتوكلين عليه والمدبّر لشؤونهم."],
    ["القوي", "ذو القوة التامة التي لا يعتريها ضعف."],
    ["المتين", "الشديد القوة الذي لا يلحقه تعبٌ ولا مشقة."],
    ["الولي", "الناصر والمحبّ والمتولي لأمور عباده المؤمنين."],
    ["الحميد", "المستحقّ للحمد والثناء في السراء والضراء."],
    ["المحصي", "الذي أحصى كل شيءٍ عدداً بعلمه الشامل."],
    ["المبدئ", "الذي بدأ خلق الأشياء من غير أصلٍ سابق."],
    ["المعيد", "الذي يعيد الخلق بعد الموت للحساب والجزاء."],
    ["المحيي", "واهب الحياة للأجساد والأرض والقلوب."],
    ["المميت", "الذي يقدّر الموت على الأحياء بحكمته."],
    ["الحي", "ذو الحياة الدائمة الأبدية التي لا تزول."],
    ["القيوم", "القائم بنفسه والمقيم لكل ما في السماوات والأرض."],
    ["الواجد", "الغني الذي لا يفتقر إلى شيء ولا يعوزه شيء."],
    ["الماجد", "ذو الشرف التام والعطاء الجزيل."],
    ["الواحد", "المنفرد بالوحدانية في ذاته وصفاته وأفعاله."],
    ["الصمد", "السيد المقصود في جميع الحوائج، الغني عن كل أحد."],
    ["القادر", "الذي لا يعجزه شيء في الأرض ولا في السماء."],
    ["المقتدر", "تامّ القدرة النافذ أمرُه في كل مخلوق."],
    ["المقدم", "الذي يقدّم ما يشاء من الأمور والأشخاص بحكمته."],
    ["المؤخر", "الذي يؤخّر ما يشاء لحكمةٍ بالغةٍ يعلمها."],
    ["الأول", "الذي ليس قبله شيء."],
    ["الآخر", "الباقي الذي ليس بعده شيء."],
    ["الظاهر", "العالي فوق كل شيء، الظاهر بآياته ودلائل قدرته."],
    ["الباطن", "القريب العالم بالخفايا الذي لا تدركه الأبصار."],
    ["الوالي", "المالك المدبّر لجميع شؤون الكون."],
    ["المتعالي", "المنزّه بعلوّه عن كل ما لا يليق بجلاله."],
    ["البر", "العطوف المحسن الذي يعمّ برّه وإحسانه عباده."],
    ["التواب", "الذي يوفّق عباده للتوبة ويقبلها منهم مهما عظمت ذنوبهم."],
    ["المنتقم", "الذي يأخذ بحق المظلومين من الطغاة والظالمين."],
    ["العفو", "الذي يمحو السيئات ويتجاوز عن الزلات."],
    ["الرؤوف", "شديد الرحمة والشفقة واللطف بعباده."],
    ["مالك الملك", "صاحب الملك التام يؤتي الملك من يشاء."],
    ["ذو الجلال والإكرام", "المستحق للتعظيم والإجلال، والمكرم لأوليائه."],
    ["المقسط", "العادل في حكمه والمنصف للمظلومين."],
    ["الجامع", "الذي يجمع الناس ليومٍ لا ريب فيه ويجمع القلوب."],
    ["الغني", "المستغني بذاته عن جميع خلقه وكلهم فقراء إليه."],
    ["المغني", "الذي يُغني من يشاء من عباده بفضله وكرمه."],
    ["المانع", "الذي يمنع الأذى والضرر عمن يشاء، ويعطي ويمنع بحكمة."],
    ["الضار", "الذي لا يصيب العبد ضرٌّ إلا بإذنه وتقديره وحكمته."],
    ["النافع", "الذي بيده وحده النفع والخير والبركة."],
    ["النور", "نور السماوات والأرض، الهادي لقلوب عباده."],
    ["الهادي", "الذي يرشد عباده إلى الصراط المستقيم."],
    ["البديع", "المبدع للكون بأجمل صورة من غير مثالٍ سابق."],
    ["الباقي", "الدائم الوجود الذي لا يفنى ولا يتغير."],
    ["الوارث", "الباقي بعد فناء الخلق، وإليه يرجع كل شيء."],
    ["الرشيد", "المرشد للحق، الحكيم في كل أفعاله وتدبيره."],
    ["الصبور", "الذي لا يعاجل العصاة بالعقوبة ويحلم على عباده."]
  ];

  const DAILY_MESSAGES = [
    { verse: "فَاذْكُرُونِي أَذْكُرْكُمْ", ref: "سورة البقرة • الآية 152", practice: "خصّص 3 دقائق الآن للذكر بقلب حاضر، ولو بين أعمالك اليومية." },
    { verse: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", ref: "سورة الرعد • الآية 28", practice: "عند أول شعور بالتوتر اليوم، توقف وقل: لا حول ولا قوة إلا بالله 10 مرات." },
    { verse: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", ref: "سورة الشرح • الآية 5", practice: "تذكّر فرجاً سابقاً رزقك الله به، واحمده عليه بلسانك وقلبك." },
    { verse: "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ", ref: "سورة الطلاق • الآية 3", practice: "فوّض أمراً يقلقك اليوم إلى الله، وخذ بالأسباب بهدوء دون قلق." },
    { verse: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ", ref: "سورة إبراهيم • الآية 7", practice: "عدّد 3 نعم في حياتك اليوم واشكر الله عليها بصوت مسموع." },
    { verse: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ", ref: "سورة الضحى • الآية 5", practice: "ادعُ الله اليوم بحاجةٍ في قلبك وأنت موقن بالإجابة والرضا." },
    { verse: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ", ref: "سورة البقرة • الآية 186", practice: "ارفع يديك بين الأذان والإقامة اليوم وناجِ ربك بدعوة صادقة." },
    { verse: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي", ref: "سورة طه • الآية 25-26", practice: "ابدأ أهم مهمة في يومك بهذا الدعاء وبسملةٍ هادئة." },
    { verse: "وَقُولُوا لِلنَّاسِ حُسْنًا", ref: "سورة البقرة • الآية 83", practice: "أدخل السرور اليوم بكلمة طيبة على شخصٍ في بيتك أو عملك." },
    { verse: "فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ", ref: "سورة الزلزلة • الآية 7", practice: "لا تستصغر خيراً اليوم؛ ابتسامة، أو صدقة بسيطة، أو إماطة أذى." },
    { verse: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا", ref: "سورة البقرة • الآية 286", practice: "ارفق بنفسك اليوم ولا تلمها فوق طاقتها؛ خطوة صغيرة مستمرة تكفي." },
    { verse: "وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ", ref: "سورة الحديد • الآية 4", practice: "استشعر معية الله لك في خلواتك وجلواتك وراقب قلبك اليوم." },
    { verse: "اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا", ref: "سورة نوح • الآية 10", practice: "اجعل الاستغفار رفيقك أثناء المشي أو القيادة اليوم ولو 50 مرة." },
    { verse: "وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ", ref: "سورة هود • الآية 88", practice: "انسب كل نجاح أو إنجاز اليوم إلى توفيق الله وفضله." },
    { verse: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", ref: "سورة البقرة • الآية 153", practice: "اكظم غيظك في موقفٍ واحد على الأقل اليوم ابتغاء مرضاة الله." },
    { verse: "وَقُل رَّبِّ زِدْنِي عِلْمًا", ref: "سورة طه • الآية 114", practice: "اقرأ تفسير آية واحدة اليوم داخل يونس راديو وتأمل معناها." },
    { verse: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", ref: "سورة آل عمران • الآية 173", practice: "ردّدها عند سماع أي خبرٍ يقلقك واستبدل القلق بالسكينة." },
    { verse: "وَاصْبِرْ لِحُكْمِ رَبِّكَ فَإِنَّكَ بِأَعْيُنِنَا", ref: "سورة الطور • الآية 48", practice: "أنت في رعاية الله دائماً؛ صلِّ ركعتين خفيفتين شكرًا واطمئناناً." },
    { verse: "إِنَّ الْحَسَنَاتِ يُذْهِبْنَ السَّيِّئَاتِ", ref: "سورة هود • الآية 114", practice: "أتبِع أي تقصير اليوم بعملٍ صالح فوري (تسبيح أو صدقة أو برّ)." },
    { verse: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً", ref: "سورة البقرة • الآية 201", practice: "احفظ هذا الدعاء الجامع وكرره في سجودك اليوم." },
    { verse: "وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ", ref: "سورة آل عمران • الآية 134", practice: "سامح اليوم شخصاً في قلبك قبل أن تنام ليرتاح صدرك." },
    { verse: "إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ", ref: "سورة الأحزاب • الآية 56", practice: "صلِّ على النبي ﷺ الآن 10 مرات بنية تفريج الهم ومغفرة الذنب." },
    { verse: "وَأُفَوِّضُ أَمْرِي إِلَى اللَّهِ", ref: "سورة غافر • الآية 44", practice: "قلها بصدق عند بداية يومك واترك التدبير لمدبّر الأكوان." },
    { verse: "وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ", ref: "سورة البقرة • الآية 216", practice: "ارضَ عمّا تأخّر من أمانيك؛ فلعل في التأخير لطفاً خفياً." },
    { verse: "وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا", ref: "سورة العنكبوت • الآية 69", practice: "ابدأ اليوم تحدياً بسيطاً لمدة 7 أيام في عبادة تحبها." },
    { verse: "رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ", ref: "سورة نوح • الآية 28", practice: "تواصل مع والديك اليوم أو ادعُ لهما بالرحمة والمغفرة." },
    { verse: "وَأَقِمِ الصَّلَاةَ لِذِكْرِي", ref: "سورة طه • الآية 14", practice: "أدِّ الصلاة القادمة في أول وقتها بطمأنينة وخشوع." },
    { verse: "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا", ref: "سورة الطلاق • الآية 2", practice: "تحرَّ الصدق والإخلاص في عملك اليوم؛ فالتقوى مفتاح كل مخرج." },
    { verse: "لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا", ref: "سورة التوبة • الآية 40", practice: "ابعث رسالة تشجيع أو طمأنة لصديقٍ أو قريب يحتاجها اليوم." },
    { verse: "إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ", ref: "سورة يس • الآية 82", practice: "لا تستبعد أمنية على الله؛ ادعُ بما تظنه صعباً فإنه على الله يسير." },
    { verse: "وَبَشِّرِ الصَّابِرِينَ", ref: "سورة البقرة • الآية 155", practice: "اقرأ اليوم صفحتين من القرآن أو استمع لسورة كاملة بتدبّر." }
  ];

  // Verified Umm al-Qura Islamic Occasions (2026-2028)
  const ISLAMIC_OCCASIONS = [
    { id: 'isra-1448', name: 'الإسراء والمعراج', icon: '🕌', date: '2027-01-05', hijri: '1448 هـ', arDate: '5 يناير 2027' },
    { id: 'shaban-1448', name: 'ليلة النصف من شعبان', icon: '📅', date: '2027-01-23', hijri: '1448 هـ', arDate: '23 يناير 2027' },
    { id: 'ramadan-1448', name: 'بداية شهر رمضان', icon: '🏮', date: '2027-02-08', hijri: '1448 هـ', arDate: '8 فبراير 2027', isRamadan: true },
    { id: 'qadr-1448', name: 'ليلة القدر (تحرّي ليلة 27)', icon: '✨', date: '2027-03-06', hijri: '1448 هـ', arDate: '6 مارس 2027' },
    { id: 'fitr-1448', name: 'عيد الفطر المبارك', icon: '🌙', date: '2027-03-09', hijri: '1448 هـ', arDate: '9 مارس 2027' },
    { id: 'arafah-1448', name: 'يوم عرفة', icon: '⛰️', date: '2027-05-15', hijri: '1448 هـ', arDate: '15 مايو 2027' },
    { id: 'adha-1448', name: 'عيد الأضحى المبارك', icon: '🐑', date: '2027-05-16', hijri: '1448 هـ', arDate: '16 مايو 2027' },
    { id: 'newyear-1449', name: 'رأس السنة الهجرية', icon: '🌟', date: '2027-06-06', hijri: '1449 هـ', arDate: '6 يونيو 2027' },
    { id: 'ashura-1449', name: 'يوم عاشوراء', icon: '🤲', date: '2027-06-15', hijri: '1449 هـ', arDate: '15 يونيو 2027' },
    { id: 'isra-1449', name: 'الإسراء والمعراج', icon: '🕌', date: '2027-12-26', hijri: '1449 هـ', arDate: '26 ديسمبر 2027' },
    { id: 'ramadan-1449', name: 'بداية شهر رمضان', icon: '🏮', date: '2028-01-28', hijri: '1449 هـ', arDate: '28 يناير 2028', isRamadan: true },
    { id: 'fitr-1449', name: 'عيد الفطر المبارك', icon: '🌙', date: '2028-02-27', hijri: '1449 هـ', arDate: '27 فبراير 2028' }
  ];

  const PLAN_PRESETS = {
    15: { label: 'خطة 15 دقيقة', quranPages: 1, tasbihGoal: 50, azkarGoal: 10 },
    30: { label: 'خطة 30 دقيقة', quranPages: 2, tasbihGoal: 100, azkarGoal: 20 },
    60: { label: 'خطة ساعة', quranPages: 4, tasbihGoal: 200, azkarGoal: 30 }
  };

  const PRAYER_KEYS = [
    { key: 'fajr', label: 'الفجر' },
    { key: 'dhuhr', label: 'الظهر' },
    { key: 'asr', label: 'العصر' },
    { key: 'maghrib', label: 'المغرب' },
    { key: 'isha', label: 'العشاء' }
  ];

  const v6 = loadJSON(V6_KEY, {
    userName: '',
    planMin: 30,
    day: todayKey(),
    prayers: { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false },
    quranDoneToday: 0,
    azkarDoneToday: false,
    reflectedToday: false,
    tasks: [],
    challenges: [] // { id, habit, totalDays, doneDays: ['YYYY-MM-DD', ...] }
  });

  function ensureToday() {
    const t = todayKey();
    if (v6.day !== t) {
      v6.day = t;
      v6.prayers = { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false };
      v6.quranDoneToday = 0;
      v6.azkarDoneToday = false;
      v6.reflectedToday = false;
      v6.tasks = (v6.tasks || []).filter(tk => !tk.done);
      saveV6();
    }
  }

  function saveV6() {
    saveJSON(V6_KEY, v6);
  }

  function getDayOfYear() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now - start) / 86400000);
  }

  function daysUntil(isoDate) {
    const now = new Date();
    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const [y, m, d] = isoDate.split('-').map(Number);
    const target = new Date(y, m - 1, d);
    return Math.round((target - todayMid) / 86400000);
  }

  function getUpcomingOccasions() {
    return ISLAMIC_OCCASIONS
      .map(o => ({ ...o, daysLeft: daysUntil(o.date) }))
      .filter(o => o.daysLeft >= 0)
      .sort((a, b) => a.daysLeft - b.daysLeft);
  }

  function getRamadanDaysLeft() {
    const upcoming = getUpcomingOccasions().find(o => o.isRamadan);
    return upcoming ? upcoming.daysLeft : null;
  }

  function formatDatesHeader() {
    const now = new Date();
    let greg = '';
    let hijri = '';
    try {
      greg = new Intl.DateTimeFormat('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(now);
    } catch {
      greg = now.toLocaleDateString('ar');
    }
    const apiHijri = document.getElementById('prayerDateText')?.textContent?.trim();
    if (apiHijri) {
      hijri = apiHijri;
    } else {
      try {
        hijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(now);
      } catch {
        hijri = 'التقويم الهجري';
      }
    }
    return { greg, hijri };
  }

  function computePlanMetrics() {
    ensureToday();
    const preset = PLAN_PRESETS[v6.planMin] || PLAN_PRESETS[30];
    const prayersDone = Object.values(v6.prayers || {}).filter(Boolean).length;
    const tasbihDone = state.tasbih ? (state.tasbih.todayTotal || 0) : 0;
    const tasksTotal = (v6.tasks || []).length;
    const tasksDone = (v6.tasks || []).filter(t => t.done).length;

    const checks = [
      prayersDone >= 5,
      !!v6.azkarDoneToday,
      (v6.quranDoneToday || 0) >= preset.quranPages,
      tasbihDone >= preset.tasbihGoal,
      tasksTotal > 0 ? tasksDone === tasksTotal : false
    ];
    const completedSteps = checks.filter(Boolean).length;
    const planPct = Math.round((completedSteps / 5) * 100);
    const taskPct = tasksTotal > 0 ? Math.round((tasksDone / tasksTotal) * 100) : 0;
    const goodSeeds = prayersDone + (v6.azkarDoneToday ? 1 : 0) + (v6.quranDoneToday > 0 ? 1 : 0) + (v6.reflectedToday ? 1 : 0) + (tasbihDone >= 33 ? 1 : 0) + tasksDone;

    return { preset, prayersDone, tasbihDone, tasksTotal, tasksDone, completedSteps, planPct, taskPct, goodSeeds };
  }

  window.v6GetMyDayBadge = function v6GetMyDayBadge() {
    const m = computePlanMetrics();
    return `${m.planPct}%`;
  };

  function getGreetingByHour() {
    const hr = new Date().getHours();
    if (hr >= 5 && hr < 12) return { icon: '🌅', text: 'صباحك نور وبركة' };
    if (hr >= 12 && hr < 17) return { icon: '☀️', text: 'نهارك سعيد ومبارك' };
    if (hr >= 17 && hr < 21) return { icon: '🌇', text: 'مساؤك سكينة وطمأنينة' };
    return { icon: '🌙', text: 'ليلتك هادئة ومباركة' };
  }

  // Render 99 Names Modal
  function renderAsmaModalGrid(query = '') {
    const grid = document.getElementById('asmaGrid');
    if (!grid) return;
    const q = normalizeArabic(query);
    grid.innerHTML = '';
    ASMA_ALLAH_99.forEach(([name, desc], idx) => {
      if (q && !normalizeArabic(name).includes(q) && !normalizeArabic(desc).includes(q)) return;
      const cell = document.createElement('div');
      cell.className = 'asma-cell';
      cell.innerHTML = `
        <div class="asma-cell-top">
          <span class="asma-cell-name">${escapeHtml(name)}</span>
          <span class="asma-cell-idx">#${idx + 1}</span>
        </div>
        <div class="asma-cell-desc">${escapeHtml(desc)}</div>
      `;
      cell.onclick = async () => {
        const txt = `✨ من أسماء الله الحسنى: (${name}) — ${desc}`;
        try { await navigator.clipboard.writeText(txt); } catch {}
        showToast(`تم نسخ "${name}" 📋`, { icon: '✨', tag: 'أسماء الله الحسنى' });
      };
      grid.appendChild(cell);
    });
  }

  const asmaSearchEl = document.getElementById('asmaSearchInput');
  if (asmaSearchEl) {
    asmaSearchEl.oninput = (e) => renderAsmaModalGrid(e.target.value);
  }

  function openAsmaModal() {
    if (asmaSearchEl) asmaSearchEl.value = '';
    renderAsmaModalGrid('');
    document.getElementById('asmaModal').classList.add('open');
  }

  // Main Renderer for "يومي الإيماني"
  window.v6RenderMyDayView = function v6RenderMyDayView() {
    ensureToday();
    const panel = document.getElementById('myDayPanel');
    if (!panel) return;

    const m = computePlanMetrics();
    const greet = getGreetingByHour();
    const dates = formatDatesHeader();
    const ramadanDays = getRamadanDaysLeft();
    const doy = getDayOfYear();
    const todayMsg = DAILY_MESSAGES[doy % DAILY_MESSAGES.length];
    const asmaIdx = doy % ASMA_ALLAH_99.length;
    const [asmaName, asmaDesc] = ASMA_ALLAH_99[asmaIdx];
    const upcoming = getUpcomingOccasions();
    const featuredOcc = upcoming[0] || null;
    const otherOccs = upcoming.slice(1, 7);
    const todayListenMins = Math.floor((state.stats.todaySec || 0) / 60);
    const tKey = todayKey();
    const displayName = v6.userName ? `أهلاً بيك يا ${escapeHtml(v6.userName)}` : 'أهلاً بيك في يومك الإيماني';

    sectionMeta.textContent = `إنجاز اليوم: ${m.planPct}%`;

    panel.innerHTML = `
      <!-- 1. Welcome & Ramadan Countdown Card -->
      <div class="myday-card myday-hero">
        <div class="myday-hero-top">
          <div>
            <div class="myday-greeting-sub">${greet.icon} ${greet.text}</div>
            <div class="myday-greeting-name">
              <span>${displayName}</span>
              <button type="button" class="myday-edit-name-btn" id="v6EditNameBtn" title="تخصيص اسمك">✏️ اسمي</button>
            </div>
          </div>
          <div class="myday-hero-pills">
            <span class="myday-glass-pill">🌱 بذرة الخير <strong>+${m.goodSeeds}</strong></span>
            ${ramadanDays !== null ? `<span class="myday-glass-pill">🌙 باقي على رمضان <strong>${ramadanDays} يوماً</strong></span>` : ''}
          </div>
        </div>
        <div class="myday-hero-dates">
          <span>📅 ${escapeHtml(dates.greg)}</span>
          <span>🕌 ${escapeHtml(dates.hijri)}</span>
        </div>
      </div>

      <!-- 2. Today's Flexible Worship & Tasks Plan -->
      <div class="myday-card">
        <div class="myday-card-head">
          <div>
            <div class="myday-card-title">🧭 خطة اليوم</div>
            <div style="font-size:12.5px; color:var(--text-secondary); margin-top:2px;">خطة مرنة تجمع أهم ما يهمك اليوم، ويمكنك تعديل وقتها أو تجاوز أي خطوة.</div>
          </div>
          <span class="myday-pct-badge">${m.planPct}%</span>
        </div>

        <div class="plan-dur-seg" id="v6PlanDurSeg">
          <button type="button" class="plan-dur-btn ${v6.planMin === 15 ? 'active' : ''}" data-dur="15">15 دقيقة</button>
          <button type="button" class="plan-dur-btn ${v6.planMin === 30 ? 'active' : ''}" data-dur="30">30 دقيقة</button>
          <button type="button" class="plan-dur-btn ${v6.planMin === 60 ? 'active' : ''}" data-dur="60">ساعة</button>
        </div>

        <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--text-secondary); font-weight:700;">
          <span>${m.preset.label} • تقدير مرن للوقت</span>
          <span>${m.completedSteps} من 5</span>
        </div>
        <div class="audit-progress-bar">
          <div class="audit-progress-fill" style="width:${m.planPct}%;"></div>
        </div>

        <div class="plan-rows">
          <!-- Row 1: Five Daily Prayers -->
          <div class="plan-row ${m.prayersDone >= 5 ? 'done' : ''}">
            <div class="plan-row-top">
              <div class="plan-row-info">
                <div class="plan-row-ico">🕌</div>
                <div>
                  <div class="plan-row-title">متابعة الصلوات الخمس</div>
                  <div class="plan-row-sub">سجّلت ${m.prayersDone} من 5 صلوات اليوم</div>
                </div>
              </div>
            </div>
            <div class="prayer-checks-row" id="v6PrayersRow">
              ${PRAYER_KEYS.map(p => `
                <button type="button" class="pcheck-btn ${v6.prayers[p.key] ? 'checked' : ''}" data-pkey="${p.key}">
                  ${v6.prayers[p.key] ? '✓ ' : ''}${p.label}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Row 2: Azkar -->
          <div class="plan-row ${v6.azkarDoneToday ? 'done' : ''}">
            <div class="plan-row-top">
              <div class="plan-row-info">
                <div class="plan-row-ico">🌅</div>
                <div>
                  <div class="plan-row-title">أذكار الصباح والمساء</div>
                  <div class="plan-row-sub">${v6.azkarDoneToday ? 'أتممت ورد الأذكار اليوم — تقبّل الله ✓' : 'اقرأ أو استمع لأذكارك اليومية'}</div>
                </div>
              </div>
              <div class="plan-row-actions">
                <button type="button" class="btn btn-sm" id="v6OpenAzkarBtn">ابدأ</button>
                <button type="button" class="btn btn-sm ${v6.azkarDoneToday ? 'btn-primary' : ''}" id="v6ToggleAzkarDoneBtn">${v6.azkarDoneToday ? '✓ تم' : 'تحديد كمكتمل'}</button>
              </div>
            </div>
          </div>

          <!-- Row 3: Daily Quran Wird -->
          <div class="plan-row ${v6.quranDoneToday >= m.preset.quranPages ? 'done' : ''}">
            <div class="plan-row-top">
              <div class="plan-row-info">
                <div class="plan-row-ico">📖</div>
                <div>
                  <div class="plan-row-title">ورد القرآن اليومي</div>
                  <div class="plan-row-sub">هدفك اليومي: ${m.preset.quranPages} صفحات • سجّلت ${v6.quranDoneToday} من ${m.preset.quranPages}</div>
                </div>
              </div>
              <div class="plan-row-actions">
                <button type="button" class="btn btn-sm btn-gold" id="v6OpenQuranWirdBtn">افتح المصحف</button>
                <button type="button" class="btn btn-sm btn-primary" id="v6AddQuranPageBtn">+1 صفحة</button>
              </div>
            </div>
          </div>

          <!-- Row 4: Daily Tasbih Goal -->
          <div class="plan-row ${m.tasbihDone >= m.preset.tasbihGoal ? 'done' : ''}">
            <div class="plan-row-top">
              <div class="plan-row-info">
                <div class="plan-row-ico">📿</div>
                <div>
                  <div class="plan-row-title">هدف الذكر اليومي</div>
                  <div class="plan-row-sub">${m.tasbihDone} من ${m.preset.tasbihGoal} تسبيحة (متزامن مع المسبحة)</div>
                </div>
              </div>
              <div class="plan-row-actions">
                <button type="button" class="btn btn-sm btn-primary" id="v6QuickTasbihPlusBtn">+10</button>
                <button type="button" class="btn btn-sm" id="v6OpenTasbihFromPlanBtn">المسبحة</button>
              </div>
            </div>
          </div>

          <!-- Row 5: Today's Personal Tasks -->
          <div class="plan-row ${m.tasksTotal > 0 && m.tasksDone === m.tasksTotal ? 'done' : ''}">
            <div class="plan-row-top">
              <div class="plan-row-info">
                <div class="plan-row-ico">✅</div>
                <div>
                  <div class="plan-row-title">أهم مهام اليوم</div>
                  <div class="plan-row-sub">${m.tasksTotal ? `أنجزت ${m.tasksDone} من ${m.tasksTotal} مهام` : 'لا توجد مهام مسجلة لليوم؛ أضف ما يناسبك'}</div>
                </div>
              </div>
            </div>
            <div class="tasks-mini-list" id="v6TasksList">
              ${(v6.tasks || []).map(tk => `
                <div class="task-mini-item ${tk.done ? 'done' : ''}">
                  <label style="display:flex; align-items:center; gap:8px; cursor:pointer; flex:1;">
                    <input type="checkbox" class="v6-task-cb" data-tid="${escapeHtml(tk.id)}" ${tk.done ? 'checked' : ''} style="accent-color:var(--accent); width:16px; height:16px;" />
                    <span>${escapeHtml(tk.text)}</span>
                  </label>
                  <button type="button" class="btn btn-sm btn-danger v6-task-del" data-tid="${escapeHtml(tk.id)}" style="padding:2px 7px;">✕</button>
                </div>
              `).join('')}
            </div>
            <div class="task-add-row">
              <input type="text" id="v6NewTaskInput" placeholder="أضف مهمة ليومك (مثلاً: إنهاء مراجعة ملف...)" />
              <button type="button" class="btn btn-sm btn-primary" id="v6AddTaskBtn">+ إضافة</button>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. Message of the Day & Name of Allah (2-Column Grid) -->
      <div class="myday-two-col">
        <!-- Message of the Day -->
        <div class="myday-card">
          <div class="myday-card-head">
            <span class="myday-card-title">✨ رسالة اليوم</span>
            <span class="pill">آية قرآنية</span>
          </div>
          <div class="daily-verse-txt">﴿ ${escapeHtml(todayMsg.verse)} ﴾</div>
          <div class="daily-verse-ref">${escapeHtml(todayMsg.ref)}</div>
          <div class="daily-practice-box">
            <strong style="color:var(--accent);">تطبيق عملي مقترح:</strong> ${escapeHtml(todayMsg.practice)}
          </div>
          <div class="myday-btn-pair">
            <button type="button" class="btn ${v6.reflectedToday ? 'btn-gold' : 'btn-primary'}" id="v6ReflectBtn">
              ${v6.reflectedToday ? '✓ تأملت فيها اليوم' : '💚 تأملت فيها اليوم'}
            </button>
            <button type="button" class="btn" id="v6CopyMsgBtn">📋 نسخ الرسالة</button>
          </div>
        </div>

        <!-- Daily Name of Allah -->
        <div class="myday-card">
          <div class="myday-card-head">
            <span class="myday-card-title">🌙 من أسماء الله الحسنى</span>
            <span class="pill">الاسم ${asmaIdx + 1} من 99</span>
          </div>
          <div class="asma-big-name">${escapeHtml(asmaName)}</div>
          <div class="asma-meaning">${escapeHtml(asmaDesc)}</div>
          <div style="font-size:11.5px; color:var(--text-muted); text-align:center;">يتجدد الاسم كل يوم بالترتيب لتأمل معانيه في حياتك.</div>
          <div class="myday-btn-pair">
            <button type="button" class="btn btn-primary" id="v6OpenAllAsmaBtn">✨ كل الأسماء الحسنى</button>
            <button type="button" class="btn" id="v6CopyAsmaBtn">📋 نسخ</button>
          </div>
        </div>
      </div>

      <!-- 4. Consistency Challenges (Gentle, No Guilt) -->
      <div class="myday-card">
        <div class="myday-card-head">
          <div>
            <div class="myday-card-title">🔥 تحديات الاستمرارية</div>
            <div style="font-size:12.5px; color:var(--text-secondary); margin-top:2px;">اختر عبادة تحب المواظبة عليها، وسجّل إنجازك اليومي دون ضغط أو لوم عند الانقطاع.</div>
          </div>
          <span class="pill">خطوة صغيرة كل يوم</span>
        </div>

        <div class="challenge-builder">
          <select id="v6ChallengeHabitSel">
            <option value="ورد القرآن اليومي">📖 ورد القرآن اليومي</option>
            <option value="أذكار الصباح والمساء">🌅 أذكار الصباح والمساء</option>
            <option value="التسبيح 100 مرة يومياً">📿 التسبيح 100 مرة يومياً</option>
            <option value="صلاة الضحى">☀️ صلاة الضحى</option>
            <option value="قيام الليل بركعتين">🌙 قيام الليل بركعتين</option>
            <option value="الاستماع للقرآن 15 دقيقة">📻 الاستماع للقرآن 15 دقيقة</option>
          </select>
          <select id="v6ChallengeDaysSel">
            <option value="7">7 أيام</option>
            <option value="14">14 يوماً</option>
            <option value="30">30 يوماً</option>
          </select>
          <button type="button" class="btn btn-primary" id="v6StartChallengeBtn">ابدأ التحدي</button>
        </div>

        <div id="v6ChallengesList" style="display:flex; flex-direction:column; gap:10px;">
          ${!(v6.challenges && v6.challenges.length)
            ? '<div style="text-align:center; padding:12px; font-size:13px; color:var(--text-secondary);">لم تبدأ أي تحدٍّ بعد. اختر عبادة وابدأ بخطوة بسيطة.</div>'
            : v6.challenges.map(ch => {
                const doneToday = (ch.doneDays || []).includes(tKey);
                const count = (ch.doneDays || []).length;
                const doneAll = count >= ch.totalDays;
                const dots = Array.from({ length: Math.min(ch.totalDays, 30) }, (_, i) =>
                  `<span class="ch-dot ${i < count ? 'done' : ''}">${i < count ? '✓' : i + 1}</span>`
                ).join('');
                return `
                  <div class="challenge-item">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                      <div>
                        <strong>${escapeHtml(ch.habit)}</strong>
                        <span style="font-size:12px; color:var(--text-secondary); margin-right:6px;">(${count} / ${ch.totalDays} أيام)</span>
                      </div>
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="btn btn-sm ${doneToday || doneAll ? 'btn-gold' : 'btn-primary'} v6-ch-log" data-cid="${escapeHtml(ch.id)}">
                          ${doneAll ? '🎉 اكتمل!' : (doneToday ? '✓ أُنجز اليوم' : '✓ سجّل اليوم')}
                        </button>
                        <button type="button" class="btn btn-sm btn-danger v6-ch-del" data-cid="${escapeHtml(ch.id)}">✕</button>
                      </div>
                    </div>
                    <div class="challenge-dots">${dots}</div>
                  </div>
                `;
              }).join('')
          }
        </div>
      </div>

      <!-- 5. Upcoming Islamic Occasions -->
      <div class="myday-card">
        <div class="myday-card-head">
          <div>
            <div class="myday-card-title">🌙 المناسبات الإسلامية القادمة</div>
            <div style="font-size:12.5px; color:var(--text-secondary); margin-top:2px;">لحظات إيمانية نستعد لها معاً</div>
          </div>
          <span class="pill">1448–1449 هـ</span>
        </div>

        ${featuredOcc ? `
          <div class="occasion-featured">
            <div style="display:flex; flex-direction:column; gap:5px;">
              <span class="pill" style="width:fit-content; color:var(--accent); border-color:var(--border-active);">✦ المناسبة القادمة</span>
              <div style="font-size:21px; font-weight:800;">${featuredOcc.icon} ${escapeHtml(featuredOcc.name)}</div>
              <div style="font-size:13px; color:var(--text-secondary);">${escapeHtml(featuredOcc.arDate)} • ${escapeHtml(featuredOcc.hijri)}</div>
            </div>
            <div class="occasion-days-box">
              <div class="occasion-days-num">${featuredOcc.daysLeft}</div>
              <div class="occasion-days-lbl">${featuredOcc.daysLeft === 0 ? 'اليوم!' : 'يوماً متبقياً'}</div>
            </div>
          </div>
        ` : ''}

        <div class="occasions-grid">
          ${otherOccs.map(o => `
            <div class="occasion-tile">
              <div class="occasion-tile-top">
                <span class="occasion-tile-name">${escapeHtml(o.name)}</span>
                <span class="occasion-tile-ico">${o.icon}</span>
              </div>
              <div class="occasion-tile-foot">
                <span class="occasion-tile-rem">باقي ${o.daysLeft} يوماً</span>
                <span class="occasion-tile-date">${escapeHtml(o.arDate)}</span>
              </div>
            </div>
          `).join('')}
        </div>
        <div style="font-size:11.5px; color:var(--text-muted);">ملاحظة: المواعيد تقديرية وفق تقويم أم القرى، وقد تختلف يوماً بحسب رؤية الهلال والإعلان الرسمي في بلدك.</div>
      </div>

      <!-- 6. Daily Achievement Summary -->
      <div class="myday-card">
        <div class="myday-card-head">
          <span class="myday-card-title">📊 مؤشر الإنجاز اليومي</span>
          <span class="pill">🎧 استماع اليوم: ${todayListenMins} د</span>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          <div>
            <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700; margin-bottom:5px;">
              <span>العبادات وخطة اليوم</span>
              <span style="color:var(--accent);">${m.planPct}%</span>
            </div>
            <div class="audit-progress-bar"><div class="audit-progress-fill" style="width:${m.planPct}%;"></div></div>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700; margin-bottom:5px;">
              <span>المهام اليومية</span>
              <span style="color:var(--gold);">${m.taskPct}%</span>
            </div>
            <div class="audit-progress-bar"><div class="audit-progress-fill" style="width:${m.taskPct}%; background:linear-gradient(90deg, var(--gold), var(--accent));"></div></div>
          </div>
        </div>
      </div>
    `;

    // Bind interactive events inside My Day Panel
    const editNameBtn = document.getElementById('v6EditNameBtn');
    if (editNameBtn) {
      editNameBtn.onclick = () => {
        const res = prompt('اكتب اسمك ليظهر في الترحيب اليومي:', v6.userName || '');
        if (res !== null) {
          v6.userName = res.trim().slice(0, 30);
          saveV6();
          window.v6RenderMyDayView();
        }
      };
    }

    document.querySelectorAll('#v6PlanDurSeg [data-dur]').forEach(btn => {
      btn.onclick = () => {
        v6.planMin = Number(btn.dataset.dur);
        saveV6();
        window.v6RenderMyDayView();
      };
    });

    document.querySelectorAll('#v6PrayersRow [data-pkey]').forEach(btn => {
      btn.onclick = () => {
        const k = btn.dataset.pkey;
        v6.prayers[k] = !v6.prayers[k];
        saveV6();
        renderNavAndTabs();
        window.v6RenderMyDayView();
      };
    });

    document.getElementById('v6OpenAzkarBtn').onclick = () => document.getElementById('openAzkarBtn').click();
    document.getElementById('v6ToggleAzkarDoneBtn').onclick = () => {
      v6.azkarDoneToday = !v6.azkarDoneToday;
      saveV6();
      renderNavAndTabs();
      window.v6RenderMyDayView();
    };

    document.getElementById('v6OpenQuranWirdBtn').onclick = () => {
      const reciter = (state.currentStation && state.currentStation.surahs)
        ? state.currentStation
        : (findStationById('maher') || getAllLocalStations().find(s => s.surahs));
      if (reciter) openSurahModal(reciter);
    };
    document.getElementById('v6AddQuranPageBtn').onclick = () => {
      v6.quranDoneToday = (v6.quranDoneToday || 0) + 1;
      saveV6();
      renderNavAndTabs();
      window.v6RenderMyDayView();
      showToast('تقبّل الله وردك القرآني 📖✨');
    };

    document.getElementById('v6QuickTasbihPlusBtn').onclick = () => {
      state.tasbih.todayTotal = (state.tasbih.todayTotal || 0) + 10;
      saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
      renderTasbihUI();
      renderNavAndTabs();
      window.v6RenderMyDayView();
      showToast('تم إضافة +10 تسبيحات 📿');
    };
    document.getElementById('v6OpenTasbihFromPlanBtn').onclick = () => document.getElementById('openTasbihBtn').click();

    const addTaskFn = () => {
      const inp = document.getElementById('v6NewTaskInput');
      const txt = inp ? inp.value.trim() : '';
      if (!txt) return;
      v6.tasks = v6.tasks || [];
      v6.tasks.push({ id: 'tk-' + Date.now(), text: txt, done: false });
      saveV6();
      renderNavAndTabs();
      window.v6RenderMyDayView();
    };
    document.getElementById('v6AddTaskBtn').onclick = addTaskFn;
    document.getElementById('v6NewTaskInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') addTaskFn(); });

    document.querySelectorAll('.v6-task-cb').forEach(cb => {
      cb.onchange = () => {
        const target = (v6.tasks || []).find(t => t.id === cb.dataset.tid);
        if (target) {
          target.done = cb.checked;
          saveV6();
          renderNavAndTabs();
          window.v6RenderMyDayView();
        }
      };
    });
    document.querySelectorAll('.v6-task-del').forEach(btn => {
      btn.onclick = () => {
        v6.tasks = (v6.tasks || []).filter(t => t.id !== btn.dataset.tid);
        saveV6();
        renderNavAndTabs();
        window.v6RenderMyDayView();
      };
    });

    document.getElementById('v6ReflectBtn').onclick = () => {
      v6.reflectedToday = !v6.reflectedToday;
      saveV6();
      window.v6RenderMyDayView();
      if (v6.reflectedToday) showToast('بارك الله في تدبّرك اليوم ✨');
    };
    document.getElementById('v6CopyMsgBtn').onclick = async () => {
      const txt = `﴿ ${todayMsg.verse} ﴾ [${todayMsg.ref}]\n💡 تطبيق عملي: ${todayMsg.practice}\n— يونس راديو`;
      try { await navigator.clipboard.writeText(txt); } catch {}
      showToast('تم نسخ رسالة اليوم 📋');
    };

    document.getElementById('v6OpenAllAsmaBtn').onclick = openAsmaModal;
    document.getElementById('v6CopyAsmaBtn').onclick = async () => {
      const txt = `✨ من أسماء الله الحسنى: (${asmaName}) — ${asmaDesc}`;
      try { await navigator.clipboard.writeText(txt); } catch {}
      showToast(`تم نسخ "${asmaName}" 📋`);
    };

    document.getElementById('v6StartChallengeBtn').onclick = () => {
      const habit = document.getElementById('v6ChallengeHabitSel').value;
      const totalDays = Number(document.getElementById('v6ChallengeDaysSel').value || 7);
      v6.challenges = v6.challenges || [];
      v6.challenges.unshift({ id: 'ch-' + Date.now(), habit, totalDays, doneDays: [] });
      saveV6();
      window.v6RenderMyDayView();
      showToast(`تم بدء تحدي "${habit}" لمدة ${totalDays} أيام — بالتوفيق 🔥`);
    };

    document.querySelectorAll('.v6-ch-log').forEach(btn => {
      btn.onclick = () => {
        const ch = (v6.challenges || []).find(c => c.id === btn.dataset.cid);
        if (!ch) return;
        ch.doneDays = ch.doneDays || [];
        if (ch.doneDays.includes(tKey)) {
          ch.doneDays = ch.doneDays.filter(d => d !== tKey);
        } else if (ch.doneDays.length < ch.totalDays) {
          ch.doneDays.push(tKey);
          showToast(`أحسنت! تم تسجيل إنجاز اليوم في "${ch.habit}" 🌟`);
        }
        saveV6();
        window.v6RenderMyDayView();
      };
    });

    document.querySelectorAll('.v6-ch-del').forEach(btn => {
      btn.onclick = () => {
        v6.challenges = (v6.challenges || []).filter(c => c.id !== btn.dataset.cid);
        saveV6();
        window.v6RenderMyDayView();
      };
    });
  };

  const topMyDayBtn = document.getElementById('topMyDayBtn');
  if (topMyDayBtn) {
    topMyDayBtn.onclick = () => switchCategory('MY_DAY');
  }
})();
