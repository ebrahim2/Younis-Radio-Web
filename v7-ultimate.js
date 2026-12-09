// يونس راديو v8.0 — المصحف الشريف الكامل، استوديو الـ 17 ثيم (مصري/عربي/روحاني)، بث الحرمين، العبادة، الرقائق، السنة النبوية، والإحصائيات الحرارية
'use strict';

(function initV7UltimateModule() {
  const V7_KEY = 'younis_v7_state';
  const MUSHAF_CACHE = 'younis-mushaf-v7';
  const HADITH_CACHE = 'younis-hadith-v7';

  // Complete 114 Surahs Metadata: [ayahCount, type('مكية'|'مدنية'), startJuz]
  const SURAH_META = [
    [7,'مكية',1],[286,'مدنية',1],[200,'مدنية',3],[176,'مدنية',4],[120,'مدنية',6],[165,'مكية',7],[206,'مكية',8],[75,'مدنية',9],[129,'مدنية',10],[109,'مكية',11],
    [123,'مكية',11],[111,'مكية',12],[43,'مدنية',13],[52,'مكية',13],[99,'مكية',14],[128,'مكية',14],[111,'مكية',15],[110,'مكية',15],[98,'مكية',16],[135,'مكية',16],
    [112,'مكية',17],[78,'مدنية',17],[118,'مكية',18],[64,'مدنية',18],[77,'مكية',18],[227,'مكية',19],[93,'مكية',19],[88,'مكية',20],[69,'مكية',20],[60,'مكية',21],
    [34,'مكية',21],[30,'مكية',21],[73,'مدنية',21],[54,'مكية',22],[45,'مكية',22],[83,'مكية',22],[182,'مكية',23],[88,'مكية',23],[75,'مكية',23],[85,'مكية',24],
    [54,'مكية',24],[53,'مكية',25],[89,'مكية',25],[59,'مكية',25],[37,'مكية',25],[35,'مكية',26],[38,'مدنية',26],[29,'مدنية',26],[18,'مدنية',26],[45,'مكية',26],
    [60,'مكية',26],[49,'مكية',27],[62,'مكية',27],[55,'مكية',27],[78,'مدنية',27],[96,'مكية',27],[29,'مدنية',27],[22,'مدنية',28],[24,'مدنية',28],[13,'مدنية',28],
    [14,'مدنية',28],[11,'مدنية',28],[11,'مدنية',28],[18,'مدنية',28],[12,'مدنية',28],[12,'مدنية',28],[30,'مكية',29],[52,'مكية',29],[52,'مكية',29],[44,'مكية',29],
    [28,'مكية',29],[28,'مكية',29],[20,'مكية',29],[56,'مكية',29],[40,'مكية',29],[31,'مدنية',29],[50,'مكية',29],[40,'مكية',30],[46,'مكية',30],[42,'مكية',30],
    [29,'مكية',30],[19,'مكية',30],[36,'مكية',30],[25,'مكية',30],[22,'مكية',30],[17,'مكية',30],[19,'مكية',30],[26,'مكية',30],[30,'مكية',30],[20,'مكية',30],
    [15,'مكية',30],[21,'مكية',30],[11,'مكية',30],[8,'مكية',30],[8,'مكية',30],[19,'مكية',30],[5,'مكية',30],[8,'مدنية',30],[8,'مدنية',30],[11,'مكية',30],
    [11,'مكية',30],[8,'مكية',30],[3,'مكية',30],[9,'مكية',30],[5,'مكية',30],[4,'مكية',30],[7,'مكية',30],[3,'مكية',30],[6,'مكية',30],[3,'مدنية',30],
    [5,'مكية',30],[4,'مكية',30],[5,'مكية',30],[6,'مكية',30]
  ];

  // 17 Rich Themes (Spiritual, Egyptian, Arab, Nature & Reading)
  const THEME_CATALOG = [
    { group: '🕌 ثيمات روحانية وزجاجية', items: [
      { id: 'nabawi', name: 'زجاجي نبوي', sub: 'المسجد النبوي', swatch: 'linear-gradient(135deg,#0d9488,#06181a)' },
      { id: 'makkah', name: 'هيبة الحرم', sub: 'كسوة الكعبة وذهب', swatch: 'linear-gradient(135deg,#eab308,#14110b)' },
      { id: 'rawdah', name: 'روضة المدينة', sub: 'زمردي هادئ', swatch: 'linear-gradient(135deg,#10b981,#041a13)' },
      { id: 'ramadan', name: 'ليالي رمضان', sub: 'فانوس دافئ', swatch: 'linear-gradient(135deg,#f59e0b,#1c1208)' }
    ]},
    { group: '🇪🇬 ثيمات مصرية أصيلة', items: [
      { id: 'cairo-gold', name: 'قاهرة المعز', sub: 'ليالي الفاطمية', swatch: 'linear-gradient(135deg,#f59e0b,#172554)' },
      { id: 'azhar-marble', name: 'الجامع الأزهر', sub: 'رخام عاجي وعنّابي', swatch: 'linear-gradient(135deg,#8b2635,#f6f1e8)' },
      { id: 'alex-sea', name: 'نسيم الإسكندرية', sub: 'أزرق المتوسط', swatch: 'linear-gradient(135deg,#0ea5e9,#061b2c)' },
      { id: 'nile-dusk', name: 'أصالة النيل', sub: 'غروب الصعيد', swatch: 'linear-gradient(135deg,#ea580c,#1f120b)' }
    ]},
    { group: '🌍 ثيمات عربية وخليجية وشامية', items: [
      { id: 'asir-mist', name: 'ضباب عسير وأبها', sub: 'جبال خضراء وقطّ', swatch: 'linear-gradient(135deg,#22c55e,#0f291e)' },
      { id: 'diriyah-najd', name: 'تراث الدرعية', sub: 'رمال نجدية وذهب', swatch: 'linear-gradient(135deg,#c88a36,#21180f)' },
      { id: 'andalus-zellige', name: 'زليج الأندلس', sub: 'فسيفساء فاسية', swatch: 'linear-gradient(135deg,#3b82f6,#0a1936)' },
      { id: 'sham-jasmine', name: 'ياسمين الشام', sub: 'ورد دمشقي وأرز', swatch: 'linear-gradient(135deg,#ec4899,#220f1c)' }
    ]},
    { group: '🌐 ثيمات إسلامية عالمية (تراث الأمم)', items: [
      { id: 'ottoman-iznik', name: 'إزنيق العثماني', sub: 'أزرق إزنيق وقرمزي', swatch: 'linear-gradient(135deg,#06b6d4,#881337)' },
      { id: 'samarkand-lapis', name: 'لازورد سمرقند', sub: 'قباب لازوردية وفيروز', swatch: 'linear-gradient(135deg,#2dd4bf,#1e3a8a)' },
      { id: 'mughal-jade', name: 'يشم المغول', sub: 'رخام عاجي ويشم هندي', swatch: 'linear-gradient(135deg,#047857,#f3f7f4)' },
      { id: 'malay-teak', name: 'خشب الملايو', sub: 'خشب دافئ واستوائي', swatch: 'linear-gradient(135deg,#65a30d,#1c1610)' },
      { id: 'shinqit-terra', name: 'طين شنقيط', sub: 'صحراء وتراث أفريقي', swatch: 'linear-gradient(135deg,#d97706,#2b170e)' }
    ]},
    { group: '🎨 الطبيعة والقراءة وتوفير البطارية', items: [
      { id: 'fajr-mist', name: 'نسيم الفجر', sub: 'سماوي فجري', swatch: 'linear-gradient(135deg,#38bdf8,#1e293b)' },
      { id: 'parchment', name: 'ورق المصحف', sub: 'مريح للقراءة', swatch: 'linear-gradient(135deg,#8c5a2b,#f5efe2)' },
      { id: 'oled', name: 'أسود OLED', sub: 'توفير البطارية', swatch: 'linear-gradient(135deg,#10b981,#000000)' },
      { id: 'dark', name: 'داكن كلاسيك', sub: 'أزرق ليلي', swatch: 'linear-gradient(135deg,#10b981,#070d19)' },
      { id: 'light', name: 'ضياء النهار', sub: 'نهاري ناصع', swatch: 'linear-gradient(135deg,#059669,#eef3f9)' }
    ]}
  ];

  // Authentic Raqaiq Quotes from Salaf (Offline Built-in)
  const RAQAIQ_QUOTES = [
    { id: 'rq1', cat: 'الوقت والعمر', author: 'الحسن البصري رحمه الله', text: 'يا ابن آدم، إنما أنت أيام، كلما ذهب يوم ذهب بعضك.', src: 'الزهد لابن المبارك' },
    { id: 'rq2', cat: 'الوقت والعمر', author: 'الحسن البصري رحمه الله', text: 'ابن آدم، أنت تموت وحدك، وتدخل القبر وحدك، وتُبعث وحدك، وتُحاسب وحدك؛ أنت ابن آدم المعنيّ وإياك يُراد.', src: 'حلية الأولياء لأبي نعيم' },
    { id: 'rq3', cat: 'الزهد والرضا', author: 'الحسن البصري رحمه الله', text: 'فضح الموتُ الدنيا فلم يترك فيها لذي لبٍّ فرحاً.', src: 'الزهد لابن أبي الدنيا' },
    { id: 'rq4', cat: 'الزهد والرضا', author: 'الحسن البصري رحمه الله', text: 'إذا رأيت الرجل ينافسك في الدنيا فنافسه في الآخرة.', src: 'حلية الأولياء' },
    { id: 'rq5', cat: 'الإخلاص والنية', author: 'عبد الله بن المبارك رحمه الله', text: 'ربّ عملٍ صغيرٍ تعظّمه النية، وربّ عملٍ كبيرٍ تصغّره النية.', src: 'جامع العلوم والحكم' },
    { id: 'rq6', cat: 'الإخلاص والنية', author: 'سفيان الثوري رحمه الله', text: 'ما عالجتُ شيئاً أشدّ عليَّ من نيتي؛ إنها تتقلّب عليّ.', src: 'تذكرة السامع والمتكلم' },
    { id: 'rq7', cat: 'الإخلاص والنية', author: 'مطرف بن عبد الله رحمه الله', text: 'صلاح القلب بصلاح العمل، وصلاح العمل بصلاح النية.', src: 'حلية الأولياء' },
    { id: 'rq8', cat: 'التوبة والإنابة', author: 'الفضيل بن عياض رحمه الله', text: 'بقدر ما يصغر الذنب عندك يعظم عند الله، وبقدر ما يعظم عندك يصغر عند الله.', src: 'سير أعلام النبلاء' },
    { id: 'rq9', cat: 'التوبة والإنابة', author: 'ابن القيم رحمه الله', text: 'لو نفع العلم بلا عمل لما ذمّ الله أحبار أهل الكتاب، ولو نفع العمل بلا إخلاص لما ذمّ المنافقين.', src: 'الفوائد لابن القيم' },
    { id: 'rq10', cat: 'الزهد والرضا', author: 'أبو حازم سلمة بن دينار رحمه الله', text: 'انظر إلى الذي تحب أن يكون معك في الآخرة فقدّمه اليوم، وانظر إلى الذي تكره أن يكون معك فاتركه اليوم.', src: 'صفة الصفوة' },
    { id: 'rq11', cat: 'الزهد والرضا', author: 'عون بن عبد الله رحمه الله', text: 'الدنيا والآخرة في قلب ابن آدم ككفّتي الميزان؛ ترجح إحداهما بالأخرى.', src: 'حلية الأولياء' },
    { id: 'rq12', cat: 'العلم والعمل', author: 'الحسن البصري رحمه الله', text: 'كان الرجل يطلب العلم فلا يلبث أن يُرى ذلك في تخشّعه وهديه ولسانه وبصره.', src: 'سنن الدارمي' },
    { id: 'rq13', cat: 'الخوف والرجاء', author: 'عمر بن عبد العزيز رحمه الله', text: 'إن الليل والنهار يعملان فيك، فاعمل فيهما.', src: 'سير أعلام النبلاء' },
    { id: 'rq14', cat: 'الخوف والرجاء', author: 'ابن تيمية رحمه الله', text: 'إن في الدنيا جنةً من لم يدخلها لا يدخل جنة الآخرة: وهي معرفة الله ومحبته والأنس بذكره.', src: 'الوابل الصيب' },
    { id: 'rq15', cat: 'الوقت والعمر', author: 'الإمام الشافعي رحمه الله', text: 'الوقت كالسيف فإن لم تقطعه قطعك، ونفسك إن لم تشغلها بالحق شغلتك بالباطل.', src: 'الجواب الكافي' },
    { id: 'rq16', cat: 'الإخلاص والنية', author: 'مالك بن دينار رحمه الله', text: 'خرج أهل الدنيا من الدنيا ولم يذوقوا أطيب ما فيها، قيل: وما أطيب ما فيها؟ قال: معرفة الله تعالى.', src: 'حلية الأولياء' },
    { id: 'rq17', cat: 'التوبة والإنابة', author: 'يحيى بن معاذ رحمه الله', text: 'القلوب كالقدور تغلي بما فيها، وألسنتها مغارفها، فانظر إلى الرجل حين يتكلم فإن لسانه يغترف لك مما في قلبه.', src: 'حلية الأولياء' },
    { id: 'rq18', cat: 'الزهد والرضا', author: 'إبراهيم بن أدهم رحمه الله', text: 'لو علم الملوك وأبناء الملوك ما نحن فيه من النعيم والسرور لجالدونا عليه بالسيوف.', src: 'حلية الأولياء' },
    { id: 'rq19', cat: 'الخوف والرجاء', author: 'ابن القيم رحمه الله', text: 'لا يزال العبد يعاني الطاعة ويألفها ويحبها ويؤثرها حتى يرسل الله سبحانه برحمته عليه الملائكة تؤزه إليها أزّاً.', src: 'الداء والدواء' },
    { id: 'rq20', cat: 'التوبة والإنابة', author: 'وهب بن منبه رحمه الله', text: 'احفظوا عني ثلاثاً: إياكم وهوىً متّبعاً، وقرينَ سوء، وإعجابَ المرء بنفسه.', src: 'سير أعلام النبلاء' }
  ];

  // Built-in Offline Authentic Hadith Collection (الأربعون النووية + الأحاديث القدسية)
  const BUILTIN_HADITHS = [
    { id: 'h-n1', book: 'nawawi', bookAr: 'الأربعون النووية', num: 1, grade: 'متفق عليه', gradeKey: 'muttafaq', narrator: 'عمر بن الخطاب رضي الله عنه', text: 'إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى، فمن كانت هجرته إلى الله ورسوله فهجرته إلى الله ورسوله، ومن كانت هجرته لدنيا يصيبها أو امرأة ينكحها فهجرته إلى ما هاجر إليه.' },
    { id: 'h-n2', book: 'nawawi', bookAr: 'الأربعون النووية', num: 3, grade: 'متفق عليه', gradeKey: 'muttafaq', narrator: 'عبد الله بن عمر رضي الله عنهما', text: 'بني الإسلام على خمس: شهادة أن لا إله إلا الله وأن محمداً رسول الله، وإقام الصلاة، وإيتاء الزكاة، وحج البيت، وصوم رمضان.' },
    { id: 'h-n3', book: 'nawawi', bookAr: 'الأربعون النووية', num: 7, grade: 'صحيح', gradeKey: 'sahih', narrator: 'تميم الداري رضي الله عنه', text: 'الدين النصيحة. قلنا: لمن؟ قال: لله، ولكتابه، ولرسوله، ولأئمة المسلمين وعامتهم.' },
    { id: 'h-n4', book: 'nawawi', bookAr: 'الأربعون النووية', num: 12, grade: 'حسن', gradeKey: 'hasan', narrator: 'أبو هريرة رضي الله عنه', text: 'من حسن إسلام المرء تركه ما لا يعنيه.' },
    { id: 'h-n5', book: 'nawawi', bookAr: 'الأربعون النووية', num: 13, grade: 'متفق عليه', gradeKey: 'muttafaq', narrator: 'أنس بن مالك رضي الله عنه', text: 'لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه.' },
    { id: 'h-n6', book: 'nawawi', bookAr: 'الأربعون النووية', num: 15, grade: 'متفق عليه', gradeKey: 'muttafaq', narrator: 'أبو هريرة رضي الله عنه', text: 'من كان يؤمن بالله واليوم الآخر فليقل خيراً أو ليصمت، ومن كان يؤمن بالله واليوم الآخر فليكرم جاره، ومن كان يؤمن بالله واليوم الآخر فليكرم ضيفه.' },
    { id: 'h-n7', book: 'nawawi', bookAr: 'الأربعون النووية', num: 16, grade: 'صحيح', gradeKey: 'sahih', narrator: 'أبو هريرة رضي الله عنه', text: 'أن رجلاً قال للنبي ﷺ: أوصني. قال: لا تغضب، فردد مراراً، قال: لا تغضب.' },
    { id: 'h-n8', book: 'nawawi', bookAr: 'الأربعون النووية', num: 18, grade: 'حسن', gradeKey: 'hasan', narrator: 'أبو ذر ومعاذ رضي الله عنهما', text: 'اتق الله حيثما كنت، وأتبع السيئة الحسنة تمحها، وخالق الناس بخلق حسن.' },
    { id: 'h-n9', book: 'nawawi', bookAr: 'الأربعون النووية', num: 19, grade: 'حسن', gradeKey: 'hasan', narrator: 'ابن عباس رضي الله عنهما', text: 'احفظ الله يحفظك، احفظ الله تجده تجاهك، إذا سألت فاسأل الله، وإذا استعنت فاستعن بالله.' },
    { id: 'h-n10', book: 'nawawi', bookAr: 'الأربعون النووية', num: 23, grade: 'صحيح', gradeKey: 'sahih', narrator: 'أبو مالك الأشعري رضي الله عنه', text: 'الطهور شطر الإيمان، والحمد لله تملأ الميزان، وسبحان الله والحمد لله تملآن ما بين السماوات والأرض، والصلاة نور، والصدقة برهان، والصبر ضياء.' },
    { id: 'h-n11', book: 'nawawi', bookAr: 'الأربعون النووية', num: 27, grade: 'صحيح', gradeKey: 'sahih', narrator: 'النواس بن سمعان رضي الله عنه', text: 'البر حسن الخلق، والإثم ما حاك في نفسك وكرهت أن يطلع عليه الناس.' },
    { id: 'h-n12', book: 'nawawi', bookAr: 'الأربعون النووية', num: 36, grade: 'صحيح', gradeKey: 'sahih', narrator: 'أبو هريرة رضي الله عنه', text: 'من نفّس عن مؤمن كربة من كرب الدنيا نفّس الله عنه كربة من كرب يوم القيامة، ومن يسّر على معسر يسّر الله عليه في الدنيا والآخرة.' },
    { id: 'h-q1', book: 'qudsi', bookAr: 'الأحاديث القدسية', num: 1, grade: 'متفق عليه', gradeKey: 'muttafaq', narrator: 'أبو هريرة رضي الله عنه', text: 'يقول الله تعالى: أنا عند ظن عبدي بي، وأنا معه إذا ذكرني، فإن ذكرني في نفسه ذكرته في نفسي، وإن ذكرني في ملإ ذكرته في ملإ خير منهم، وإن تقرب إلي شبراً تقربت إليه ذراعاً.' },
    { id: 'h-q2', book: 'qudsi', bookAr: 'الأحاديث القدسية', num: 2, grade: 'صحيح', gradeKey: 'sahih', narrator: 'أبو ذر الغفاري رضي الله عنه', text: 'يا عبادي إني حرمت الظلم على نفسي وجعلته بينكم محرماً فلا تظالموا، يا عبادي كلكم ضال إلا من هديته فاستهدوني أهدكم.' },
    { id: 'h-q3', book: 'qudsi', bookAr: 'الأحاديث القدسية', num: 3, grade: 'متفق عليه', gradeKey: 'muttafaq', narrator: 'أبو هريرة رضي الله عنه', text: 'لما قضى الله الخلق كتب في كتابه فهو عنده فوق العرش: إن رحمتي غلبت غضبي.' },
    { id: 'h-q4', book: 'qudsi', bookAr: 'الأحاديث القدسية', num: 4, grade: 'صحيح', gradeKey: 'sahih', narrator: 'أنس بن مالك رضي الله عنه', text: 'يا ابن آدم إنك ما دعوتني ورجوتني غفرت لك على ما كان فيك ولا أبالي، يا ابن آدم لو بلغت ذنوبك عنان السماء ثم استغفرتني غفرت لك ولا أبالي.' },
    { id: 'h-q5', book: 'qudsi', bookAr: 'الأحاديث القدسية', num: 5, grade: 'صحيح', gradeKey: 'sahih', narrator: 'أبو هريرة رضي الله عنه', text: 'من عادى لي ولياً فقد آذنته بالحرب، وما تقرب إلي عبدي بشيء أحب إلي مما افترضت عليه، وما يزال عبدي يتقرب إلي بالنوافل حتى أحبه.' },
    { id: 'h-q6', book: 'qudsi', bookAr: 'الأحاديث القدسية', num: 6, grade: 'متفق عليه', gradeKey: 'muttafaq', narrator: 'أبو هريرة رضي الله عنه', text: 'كل عمل ابن آدم له إلا الصيام فإنه لي وأنا أجزي به.' }
  ];

  // On-Demand Downloadable Major Hadith Books (Cached Offline in Cache API!)
  const ONLINE_HADITH_BOOKS = [
    { id: 'bukhari', name: 'صحيح البخاري', url: 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-bukhari.min.json', defaultGrade: 'صحيح', gradeKey: 'sahih' },
    { id: 'muslim', name: 'صحيح مسلم', url: 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-muslim.min.json', defaultGrade: 'صحيح', gradeKey: 'sahih' },
    { id: 'abudawud', name: 'سنن أبي داود', url: 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-abudawud.min.json', defaultGrade: 'حسن', gradeKey: 'hasan' },
    { id: 'tirmidhi', name: 'جامع الترمذي', url: 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-tirmidhi.min.json', defaultGrade: 'حسن', gradeKey: 'hasan' },
    { id: 'nasai', name: 'سنن النسائي', url: 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-nasai.min.json', defaultGrade: 'صحيح', gradeKey: 'sahih' },
    { id: 'ibnmajah', name: 'سنن ابن ماجه', url: 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-ibnmajah.min.json', defaultGrade: 'حسن', gradeKey: 'hasan' },
    { id: 'malik', name: 'موطأ مالك', url: 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-malik.min.json', defaultGrade: 'صحيح', gradeKey: 'sahih' }
  ];

  const RAWATIB_LIST = [
    { key: 'fajr_pre', label: 'قبل الفجر (2)', rakah: 2 },
    { key: 'dhuhr_pre', label: 'قبل الظهر (4)', rakah: 4 },
    { key: 'dhuhr_post', label: 'بعد الظهر (2)', rakah: 2 },
    { key: 'maghrib_post', label: 'بعد المغرب (2)', rakah: 2 },
    { key: 'isha_post', label: 'بعد العشاء (2)', rakah: 2 }
  ];

  // Haramain Live Video & Audio Sources (Primary HLS + Official YouTube Live Embed + Audio Fallback)
  const HARAMAIN_CHANNELS = {
    makkah: {
      id: 'makkah',
      cat: 'الحرمين الشريفين',
      name: 'قناة القرآن الكريم',
      sub: 'المسجد الحرام • مكة المكرمة',
      icon: '🕋',
      hls: 'https://win.holol.com/live/quran/playlist.m3u8',
      ytChannelId: 'UCos52azQNBgW63_9uDJoPDA',
      ytEmbed: 'https://www.youtube.com/embed/live_stream?channel=UCos52azQNBgW63_9uDJoPDA&autoplay=1&rel=0',
      ytWatch: 'https://www.youtube.com/channel/UCos52azQNBgW63_9uDJoPDA/live',
      audioUrl: 'https://stream.radiojar.com/0tpy1h0kxtzuv'
    },
    madinah: {
      id: 'madinah',
      cat: 'الحرمين الشريفين',
      name: 'قناة السنة النبوية',
      sub: 'المسجد النبوي • المدينة المنورة',
      icon: '🕌',
      hls: 'https://win.holol.com/live/sunnah/playlist.m3u8',
      ytChannelId: 'UCROKYPep-UuODNwyipe6iiA',
      ytEmbed: 'https://www.youtube.com/embed/live_stream?channel=UCROKYPep-UuODNwyipe6iiA&autoplay=1&rel=0',
      ytWatch: 'https://www.youtube.com/channel/UCROKYPep-UuODNwyipe6iiA/live',
      audioUrl: 'https://backup.qurango.net/radio/salma'
    },
    almajd_quran: {
      id: 'almajd_quran',
      cat: 'قرآن وحديث 24 ساعة',
      name: 'المجد للقرآن الكريم',
      sub: 'تلاوات مرئية مرتبة على مدار الساعة',
      icon: '📖',
      hls: 'https://shls-live-enc.edgenextcdn.net/out/v1/0044b6d8e1f047319b0a1715800e2df3/index.m3u8',
      ytChannelId: 'UCX3F3_r8j5z-0iK4r2S9zVQ',
      ytEmbed: 'https://www.youtube.com/embed/live_stream?channel=UCX3F3_r8j5z-0iK4r2S9zVQ&autoplay=1&rel=0',
      ytWatch: 'https://www.youtube.com/results?search_query=قناة+المجد+للقرآن+الكريم+بث+مباشر',
      audioUrl: 'https://stream.radiojar.com/8s5u5tpdtwzuv'
    },
    almajd_hadith: {
      id: 'almajd_hadith',
      cat: 'قرآن وحديث 24 ساعة',
      name: 'المجد للحديث النبوي',
      sub: 'أحاديث نبوية وشروح موثّقة 24 ساعة',
      icon: '📜',
      hls: '',
      ytChannelId: 'UCf_p8Y0vC3W6qN5uD2hP8nA',
      ytEmbed: 'https://www.youtube.com/embed/live_stream?channel=UCf_p8Y0vC3W6qN5uD2hP8nA&autoplay=1&rel=0',
      ytWatch: 'https://www.youtube.com/results?search_query=قناة+المجد+للحديث+النبوي+بث+مباشر',
      audioUrl: 'https://backup.qurango.net/radio/riyad'
    },
    zad_tv: {
      id: 'zad_tv',
      cat: 'علم شرعي ودروس',
      name: 'قناة زاد العلمية',
      sub: 'دروس علمية منظمة وبرامج شرعية',
      icon: '🎓',
      hls: '',
      ytChannelId: 'UCBoe29aQT-zMECFbO7H7sEg',
      ytEmbed: 'https://www.youtube.com/embed/live_stream?channel=UCBoe29aQT-zMECFbO7H7sEg&autoplay=1&rel=0',
      ytWatch: 'https://www.youtube.com/channel/UCBoe29aQT-zMECFbO7H7sEg/live',
      audioUrl: 'https://backup.qurango.net/radio/fatwa'
    },
    resalah: {
      id: 'resalah',
      cat: 'برامج دعوية وأسرية',
      name: 'قناة الرسالة',
      sub: 'برامج دعوية وفتاوى يومية',
      icon: '✨',
      hls: '',
      ytChannelId: 'UC5x0s4fR7_C3N5nS9F6q5-A',
      ytEmbed: 'https://www.youtube.com/embed/live_stream?channel=UC5x0s4fR7_C3N5nS9F6q5-A&autoplay=1&rel=0',
      ytWatch: 'https://www.youtube.com/results?search_query=قناة+الرسالة+بث+مباشر',
      audioUrl: 'https://backup.qurango.net/radio/tafseer'
    },
    iqraa: {
      id: 'iqraa',
      cat: 'برامج دعوية وأسرية',
      name: 'قناة اقرأ الفضائية',
      sub: 'برامج إسلامية وتلاوات ومنوعات هادفة',
      icon: '🌙',
      hls: '',
      ytChannelId: 'UCiC_h4i87B0w9g_1M2K5e_A',
      ytEmbed: 'https://www.youtube.com/embed/live_stream?channel=UCiC_h4i87B0w9g_1M2K5e_A&autoplay=1&rel=0',
      ytWatch: 'https://www.youtube.com/results?search_query=قناة+اقرأ+بث+مباشر',
      audioUrl: 'https://backup.qurango.net/radio/sakeenah'
    }
  };

  function getResolvedLiveChannel(id) {
    const base = HARAMAIN_CHANNELS[id] || HARAMAIN_CHANNELS.makkah;
    const ov = (window.v8LiveTvOverrides && window.v8LiveTvOverrides[id]) || null;
    return ov ? { ...base, ...ov } : base;
  }

  // Persistent v7 State
  const v7 = loadJSON(V7_KEY, {
    autoTheme: false,
    day: todayKey(),
    lastReadSurah: 1,
    mushafFontSize: 25,
    hifzMode: false,
    warmPaper: true,
    calmReading: false,
    mushafReciterId: 'maher',
    mushafCachedSurahs: [],
    worshipSubTab: 'awrad', // awrad | haramain | fasting | zakat | duas | mosques
    librarySubTab: 'raqaiq', // raqaiq | sunnah | stats
    rawatib: { fajr_pre: false, dhuhr_pre: false, dhuhr_post: false, maghrib_post: false, isha_post: false },
    qadaFastRemaining: 0,
    qadaFastDone: 0,
    voluntaryFastCount: 0,
    qadaPrayersRemaining: 0,
    personalDuas: [
      { id: 'd-def-1', text: 'اللهم بارك لي في أهلي ومالي ووقتي وارزقني الإخلاص في القول والعمل.', cat: 'عام', inIsland: true }
    ],
    fridaySalawat: 0,
    activityLog: {}, // { 'YYYY-MM-DD': score(0..15) }
    downloadedBooks: [] // ['bukhari', ...]
  });

  // Transient UI state
  const ui = {
    mushafOpenSurah: null,
    mushafJuzFilter: 'ALL',
    mushafSearch: '',
    mushafAyahsCache: {},
    mushafTafsirCache: {},
    mushafSelectedAyah: null,
    haramainActive: 'makkah',
    haramainMode: 'hls', // hls | youtube | audio
    haramainHls: null,
    haramainRec: null,
    haramainRecType: 'video',
    haramainRecChunks: [],
    haramainRecBlobUrl: null,
    raqaiqCat: 'الكل',
    raqaiqSearch: '',
    hadithBook: 'ALL',
    hadithGrade: 'ALL',
    hadithSearch: '',
    hadithLoadedBooks: {}, // bookId -> array of parsed hadiths
    hadithDownloading: null,
    mosquesList: null,
    mosquesLoading: false
  };

  function ensureV7Day() {
    const t = todayKey();
    if (v7.day !== t) {
      v7.day = t;
      v7.rawatib = { fajr_pre: false, dhuhr_pre: false, dhuhr_post: false, maghrib_post: false, isha_post: false };
      v7.fridaySalawat = 0;
      saveV7();
    }
  }

  function saveV7() {
    updateTodayHeatmapScore();
    saveJSON(V7_KEY, v7);
  }

  function getRawatibRakahs() {
    ensureV7Day();
    return RAWATIB_LIST.reduce((acc, r) => acc + (v7.rawatib[r.key] ? r.rakah : 0), 0);
  }

  function getAzkarCounts(tabKey) {
    const list = (typeof AZKAR_DATA !== 'undefined' && AZKAR_DATA[tabKey]) ? AZKAR_DATA[tabKey] : [];
    const prog = loadJSON('younis_v4_azkar_prog', { day: todayKey(), remaining: {} });
    const isToday = prog.day === todayKey();
    let done = 0;
    list.forEach(z => {
      const rem = isToday && prog.remaining && prog.remaining[z.id] !== undefined ? prog.remaining[z.id] : z.count;
      if (rem <= 0) done++;
    });
    return { done, total: list.length };
  }

  function getMyDayPrayersDone() {
    const v6d = loadJSON('younis_v6_myday_state', null);
    if (!v6d || v6d.day !== todayKey() || !v6d.prayers) return 0;
    return Object.values(v6d.prayers).filter(Boolean).length;
  }

  function computeTotalPoints() {
    const prayers = getMyDayPrayersDone();
    const rawatib = getRawatibRakahs();
    const azM = getAzkarCounts('morning').done;
    const azE = getAzkarCounts('evening').done;
    const azS = getAzkarCounts('sleep').done;
    const azW = getAzkarCounts('wakeup').done;
    const tasbih = state.tasbih ? (state.tasbih.todayTotal || 0) : 0;
    const khatmah = loadJSON('younis_v4_khatmah', []).length;
    const listenMins = Math.floor((state.stats.totalSec || 0) / 60);
    const histSum = Object.values(v7.activityLog || {}).reduce((a, b) => a + b, 0);
    return (prayers * 10) + (rawatib * 3) + (azM + azE + azS + azW) * 2 + Math.floor(tasbih / 10) + (khatmah * 15) + listenMins + (v7.voluntaryFastCount * 20) + (histSum * 2);
  }

  function updateTodayHeatmapScore() {
    const t = todayKey();
    const prayers = getMyDayPrayersDone();
    const rawatib = getRawatibRakahs() > 0 ? 2 : 0;
    const az = (getAzkarCounts('morning').done > 0 ? 2 : 0) + (getAzkarCounts('evening').done > 0 ? 2 : 0);
    const tasb = (state.tasbih && state.tasbih.todayTotal >= 33) ? 2 : 0;
    const listen = (state.stats && state.stats.todaySec >= 300) ? 2 : 0;
    const score = Math.min(15, prayers + rawatib + az + tasb + listen);
    v7.activityLog = v7.activityLog || {};
    v7.activityLog[t] = Math.max(v7.activityLog[t] || 0, score);
  }

  window.v7GetWorshipBadge = function v7GetWorshipBadge() {
    return `${getMyDayPrayersDone()}/5`;
  };

  window.v7GetIslandPersonalDuas = function v7GetIslandPersonalDuas() {
    return (v7.personalDuas || [])
      .filter(d => d.inIsland && d.text)
      .map(d => ({ type: 'dua', icon: '💌', tag: 'دعائي الخاص', ref: d.cat || 'أدعيتي', text: d.text }));
  };

  // ==================== 1. Theme Studio (17 Themes + Auto Time-of-Day) ====================
  function getThemeMeta(id) {
    for (const grp of THEME_CATALOG) {
      const hit = grp.items.find(x => x.id === id);
      if (hit) return hit;
    }
    return THEME_CATALOG[0].items[0];
  }

  function applyAutoTimeThemeIfEnabled() {
    if (!v7.autoTheme) return;
    const hr = new Date().getHours();
    let chosen = 'nabawi';
    if (hr >= 4 && hr < 8) chosen = 'fajr-mist';
    else if (hr >= 8 && hr < 15) chosen = 'azhar-marble';
    else if (hr >= 15 && hr < 19) chosen = 'nile-dusk';
    else chosen = 'nabawi';
    setTheme(chosen);
  }

  function renderThemeStudioModal() {
    const cur = document.documentElement.getAttribute('data-theme') || 'nabawi';
    const meta = getThemeMeta(cur);
    const lbl = document.getElementById('v7CurrentThemeLabel');
    if (lbl) lbl.textContent = meta.name;
    const autoCb = document.getElementById('v7AutoThemeToggle');
    if (autoCb) autoCb.checked = !!v7.autoTheme;

    const wrap = document.getElementById('themeStudioGridWrap');
    if (!wrap) return;
    wrap.innerHTML = THEME_CATALOG.map(grp => `
      <div class="theme-cat-title">${escapeHtml(grp.group)}</div>
      <div class="theme-swatches-grid">
        ${grp.items.map(it => `
          <button type="button" class="theme-swatch-card ${it.id === cur ? 'active' : ''}" data-theme-pick="${it.id}">
            <span class="theme-swatch-dot" style="background:${it.swatch};"></span>
            <div style="min-width:0;">
              <div class="theme-swatch-name">${escapeHtml(it.name)}</div>
              <div class="theme-swatch-sub">${escapeHtml(it.sub)}</div>
            </div>
          </button>
        `).join('')}
      </div>
    `).join('');

    wrap.querySelectorAll('[data-theme-pick]').forEach(btn => {
      btn.onclick = () => {
        v7.autoTheme = false;
        saveV7();
        setTheme(btn.dataset.themePick);
        renderThemeStudioModal();
        showToast(`🎨 تم تطبيق مظهر "${getThemeMeta(btn.dataset.themePick).name}"`);
      };
    });
  }

  const openThemeBtn = document.getElementById('openThemeStudioBtn');
  if (openThemeBtn) {
    openThemeBtn.onclick = () => {
      renderThemeStudioModal();
      document.getElementById('themeStudioModal').classList.add('open');
    };
  }
  const autoThemeCb = document.getElementById('v7AutoThemeToggle');
  if (autoThemeCb) {
    autoThemeCb.onchange = (e) => {
      v7.autoTheme = e.target.checked;
      saveV7();
      if (v7.autoTheme) {
        applyAutoTimeThemeIfEnabled();
        renderThemeStudioModal();
        showToast('⏰ تم تفعيل التبديل التلقائي للثيم حسب وقت اليوم');
      }
    };
  }

  // ==================== 2. Full Readable Mushaf (المصحف الشريف 114 سورة + التفسير + الحفظ + أوفلاين) ====================
  async function fetchSurahUthmani(surahNum) {
    if (ui.mushafAyahsCache[surahNum]) return ui.mushafAyahsCache[surahNum];
    const apiUrl = `https://api.alquran.cloud/v1/surah/${surahNum}/quran-uthmani`;

    // 1. Check Cache API first (100% Offline!)
    if ('caches' in window) {
      try {
        const cache = await caches.open(MUSHAF_CACHE);
        const match = await cache.match(apiUrl);
        if (match) {
          const json = await match.json();
          ui.mushafAyahsCache[surahNum] = json.data.ayahs || [];
          return ui.mushafAyahsCache[surahNum];
        }
      } catch {}
    }

    // 2. Fetch live & cache for offline reading
    const res = await fetch(apiUrl);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    if ('caches' in window) {
      try {
        const cache = await caches.open(MUSHAF_CACHE);
        await cache.put(apiUrl, res.clone());
      } catch {}
    }
    const json = await res.json();
    ui.mushafAyahsCache[surahNum] = json.data.ayahs || [];
    if (!v7.mushafCachedSurahs.includes(surahNum)) {
      v7.mushafCachedSurahs.push(surahNum);
      saveV7();
    }
    return ui.mushafAyahsCache[surahNum];
  }

  async function downloadFullMushafOffline() {
    if (!('caches' in window)) {
      showToast('المتصفح لا يدعم التخزين بدون إنترنت');
      return;
    }
    showToast('⏳ جاري تنزيل المصحف الشريف كاملاً للقراءة بدون إنترنت...');
    try {
      const res = await fetch('https://api.alquran.cloud/v1/quran/quran-uthmani');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      const surahs = (json.data && json.data.surahs) || [];
      const cache = await caches.open(MUSHAF_CACHE);
      for (const s of surahs) {
        const apiUrl = `https://api.alquran.cloud/v1/surah/${s.number}/quran-uthmani`;
        const payload = JSON.stringify({ data: { number: s.number, ayahs: s.ayahs } });
        await cache.put(apiUrl, new Response(payload, { headers: { 'Content-Type': 'application/json' } }));
        ui.mushafAyahsCache[s.number] = s.ayahs;
      }
      v7.mushafCachedSurahs = Array.from({ length: 114 }, (_, i) => i + 1);
      saveV7();
      window.v7RenderMushafView();
      showToast('✅ تم حفظ المصحف الشريف كاملاً (114 سورة) للقراءة بدون إنترنت 📖');
    } catch {
      showToast('تعذر تنزيل المصحف حالياً، تأكد من الاتصال بالإنترنت');
    }
  }

  function downloadStylizedCardPNG(headerText, bodyText, footerText, filename) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 1080, 1080);
    grad.addColorStop(0, '#05161a');
    grad.addColorStop(0.55, '#0b3b36');
    grad.addColorStop(1, '#071426');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1080);

    ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
    ctx.lineWidth = 4;
    ctx.strokeRect(52, 52, 976, 976);
    ctx.strokeStyle = 'rgba(20, 184, 166, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(72, 72, 936, 936);

    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 34px Cairo, Tahoma, sans-serif';
    ctx.fillText(headerText, 540, 165);

    const fontSize = bodyText.length > 260 ? 34 : (bodyText.length > 140 ? 42 : 50);
    ctx.fillStyle = '#f8fafc';
    ctx.font = `700 ${fontSize}px Amiri, "Traditional Arabic", serif`;
    const words = bodyText.split(' ');
    const lines = [];
    let cur = '';
    for (const w of words) {
      const test = cur ? cur + ' ' + w : w;
      if (ctx.measureText(test).width > 840 && cur) { lines.push(cur); cur = w; }
      else cur = test;
    }
    if (cur) lines.push(cur);

    const lineH = Math.round(fontSize * 1.85);
    let y = Math.max(255, 535 - (lines.length * lineH) / 2 + lineH / 2);
    lines.slice(0, 9).forEach((ln, i) => ctx.fillText(ln, 540, y + i * lineH));

    ctx.fillStyle = '#5eead4';
    ctx.font = 'bold 26px Cairo, Tahoma, sans-serif';
    ctx.fillText(footerText, 540, 960);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = filename;
    a.click();
    showToast('🖼️ تم حفظ البطاقة المصممة للمشاركة');
  }

  async function openMushafSurah(surahNum) {
    ui.mushafOpenSurah = surahNum;
    ui.mushafSelectedAyah = null;
    v7.lastReadSurah = surahNum;
    saveV7();
    window.v7RenderMushafView();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const pageEl = document.getElementById('mushafPageCanvas');
    if (!pageEl) return;
    pageEl.innerHTML = '<div style="text-align:center; padding:32px; font-family:Cairo,sans-serif;">⏳ جاري فتح آيات السورة الكريمة...</div>';

    try {
      const ayahs = await fetchSurahUthmani(surahNum);
      const bismillahPrefix = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ';
      let html = '';
      if (surahNum !== 1 && surahNum !== 9) {
        html += '<div class="quran-bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>';
      }
      html += ayahs.map((a, idx) => {
        let txt = a.text;
        if (idx === 0 && surahNum !== 1 && surahNum !== 9 && txt.startsWith(bismillahPrefix)) {
          txt = txt.slice(bismillahPrefix.length);
        }
        return `<span class="ayah-clickable" data-msurah="${surahNum}" data-mayah="${a.numberInSurah}" data-mtxt="${escapeHtml(txt)}">${escapeHtml(txt)}<span class="ayah-num">${a.numberInSurah}</span></span>`;
      }).join(' ');
      pageEl.innerHTML = html;
    } catch {
      pageEl.innerHTML = '<div style="text-align:center; padding:32px; color:var(--danger); font-family:Cairo,sans-serif;">تعذر تحميل السورة — تأكد من الاتصال بالإنترنت أو حمّل المصحف للاستخدام بدون نت.</div>';
    }
  }

  window.v7RenderMushafView = function v7RenderMushafView() {
    const panel = document.getElementById('mushafPanel');
    if (!panel) return;
    const khatmahSet = new Set(loadJSON('younis_v4_khatmah', []));
    const reciters = getAllLocalStations().filter(s => s.surahs).slice(0, 20);

    // Reading View
    if (ui.mushafOpenSurah) {
      const sNum = ui.mushafOpenSurah;
      const sName = SURAH_NAMES[sNum - 1] || sNum;
      const [ayahCount, sType, sJuz] = SURAH_META[sNum - 1] || [0, 'مكية', 1];
      const isDone = khatmahSet.has(sNum);
      sectionMeta.textContent = `سورة ${sName} • ${ayahCount} آية`;

      panel.innerHTML = `
        <div class="v7-card">
          <div class="mushaf-reader-header">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn-sm" id="mushafBackBtn">→ فهرس السور</button>
              <div>
                <div style="font-size:18px; font-weight:800;">📖 سورة ${escapeHtml(sName)}</div>
                <div style="font-size:12px; color:var(--text-secondary);">${sType} • ${ayahCount} آية • الجزء ${sJuz}</div>
              </div>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
              <select id="mushafReciterSel" style="padding:5px 8px; border-radius:9px; border:1px solid var(--border); background:var(--bg-input); font-size:12px; font-weight:700;">
                ${reciters.map(r => `<option value="${escapeHtml(r.id)}" ${r.id === v7.mushafReciterId ? 'selected' : ''}>🎙️ ${escapeHtml(r.name)}</option>`).join('')}
              </select>
              <button type="button" class="btn btn-sm btn-primary" id="mushafListenBtn">▶ استماع</button>
              <button type="button" class="btn btn-sm ${v7.warmPaper ? 'btn-gold' : ''}" id="mushafPaperBtn" title="ورق المصحف الكريمي المريح للعين">📜 ورق</button>
              <button type="button" class="btn btn-sm ${v7.calmReading ? 'btn-primary' : ''}" id="mushafCalmBtn" title="وضع القراءة الهادئة بملء الشاشة بدون تشتيت">🧘 قراءة هادئة</button>
              <button type="button" class="btn btn-sm ${v7.hifzMode ? 'btn-gold' : ''}" id="mushafHifzBtn" title="إخفاء الآيات وكشفها باللمس لاختبار حفظك">🧠 حفظ</button>
              <button type="button" class="btn btn-sm" id="mushafFontMinus">A−</button>
              <button type="button" class="btn btn-sm" id="mushafFontPlus">A+</button>
              <button type="button" class="btn btn-sm ${isDone ? 'btn-primary' : ''}" id="mushafMarkKhatmahBtn">${isDone ? '✓ في الختمة' : '○ تسجيل في الختمة'}</button>
            </div>
          </div>

          <div style="font-size:12px; color:var(--text-secondary);">
            ${v7.hifzMode
              ? '🧠 وضع اختبار الحفظ مفعّل: اضغط على أي آية مطموسة لكشفها والتأكد من حفظك.'
              : '💡 اضغط على أي آية لعرض <strong>التفسير الميسّر</strong> أو نسخها أو تحميلها كبطاقة مشاركة مصممة.'}
          </div>

          <div class="tafsir-drawer" id="mushafTafsirDrawer">
            <div class="tafsir-head">
              <span class="tafsir-title" id="mushafTafsirTitle">التفسير الميسّر</span>
              <button type="button" class="btn btn-sm" id="mushafCloseTafsirBtn">✕</button>
            </div>
            <div class="tafsir-body" id="mushafTafsirBody"></div>
            <div class="tafsir-actions">
              <button type="button" class="btn btn-sm" id="mushafCopyAyahBtn">📋 نسخ الآية</button>
              <button type="button" class="btn btn-sm btn-primary" id="mushafPngAyahBtn">📤 مشاركة الآية</button>
            </div>
          </div>

          <div class="mushaf-page-canvas ${v7.hifzMode ? 'hifz-mode' : ''} ${v7.warmPaper ? 'warm-paper' : ''}" id="mushafPageCanvas" style="font-size:${v7.mushafFontSize}px;"></div>

          <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; padding-top:8px;">
            <button type="button" class="btn btn-sm" id="mushafPrevSurahBtn" ${sNum <= 1 ? 'disabled' : ''}>⏮ السورة السابقة</button>
            <button type="button" class="btn btn-sm btn-primary" id="mushafNextSurahBtn" ${sNum >= 114 ? 'disabled' : ''}>السورة التالية ⏭</button>
          </div>
        </div>
      `;

      document.body.classList.toggle('mushaf-calm-reading', !!v7.calmReading);
      if (typeof requestWakeLock === 'function') requestWakeLock(true);
      document.getElementById('mushafBackBtn').onclick = () => {
        ui.mushafOpenSurah = null;
        v7.calmReading = false;
        document.body.classList.remove('mushaf-calm-reading');
        if (typeof releaseWakeLockIfAuto === 'function') releaseWakeLockIfAuto();
        window.v7RenderMushafView();
      };
      document.getElementById('mushafPaperBtn').onclick = () => {
        v7.warmPaper = !v7.warmPaper;
        saveV7();
        document.getElementById('mushafPageCanvas').classList.toggle('warm-paper', v7.warmPaper);
        document.getElementById('mushafPaperBtn').classList.toggle('btn-gold', v7.warmPaper);
      };
      document.getElementById('mushafCalmBtn').onclick = () => {
        v7.calmReading = !v7.calmReading;
        saveV7();
        document.body.classList.toggle('mushaf-calm-reading', v7.calmReading);
        document.getElementById('mushafCalmBtn').classList.toggle('btn-primary', v7.calmReading);
        showToast(v7.calmReading ? '🧘 وضع القراءة الهادئة — الشاشة تبقى مضيئة' : 'تم العودة للعرض العادي');
      };
      document.getElementById('mushafReciterSel').onchange = (e) => { v7.mushafReciterId = e.target.value; saveV7(); };
      document.getElementById('mushafListenBtn').onclick = () => {
        const rec = findStationById(v7.mushafReciterId) || reciters[0];
        if (rec) playSurah(rec, sNum);
      };
      document.getElementById('mushafHifzBtn').onclick = () => {
        v7.hifzMode = !v7.hifzMode;
        saveV7();
        document.getElementById('mushafPageCanvas').classList.toggle('hifz-mode', v7.hifzMode);
        document.getElementById('mushafHifzBtn').classList.toggle('btn-gold', v7.hifzMode);
        showToast(v7.hifzMode ? '🧠 تم تفعيل وضع اختبار الحفظ — اضغط على الآية لكشفها' : 'تم العودة لوضع القراءة العادي');
      };
      document.getElementById('mushafFontMinus').onclick = () => {
        v7.mushafFontSize = Math.max(18, v7.mushafFontSize - 2);
        saveV7();
        document.getElementById('mushafPageCanvas').style.fontSize = v7.mushafFontSize + 'px';
      };
      document.getElementById('mushafFontPlus').onclick = () => {
        v7.mushafFontSize = Math.min(42, v7.mushafFontSize + 2);
        saveV7();
        document.getElementById('mushafPageCanvas').style.fontSize = v7.mushafFontSize + 'px';
      };
      document.getElementById('mushafMarkKhatmahBtn').onclick = () => {
        if (window.v4MarkSurahCompleted) window.v4MarkSurahCompleted(sNum, false);
        window.v7RenderMushafView();
      };
      document.getElementById('mushafPrevSurahBtn').onclick = () => { if (sNum > 1) openMushafSurah(sNum - 1); };
      document.getElementById('mushafNextSurahBtn').onclick = () => { if (sNum < 114) openMushafSurah(sNum + 1); };

      // Tap ayah for Hifz reveal OR Tafsir
      const pageCanvas = document.getElementById('mushafPageCanvas');
      pageCanvas.onclick = async (e) => {
        const span = e.target.closest('.ayah-clickable');
        if (!span) return;
        if (v7.hifzMode && !span.classList.contains('revealed')) {
          span.classList.add('revealed');
          return;
        }
        const aNum = Number(span.dataset.mayah);
        const aTxt = span.dataset.mtxt;
        ui.mushafSelectedAyah = { sName, aNum, aTxt };
        const dr = document.getElementById('mushafTafsirDrawer');
        document.getElementById('mushafTafsirTitle').textContent = `📖 التفسير الميسّر — سورة ${sName} (آية ${aNum})`;
        document.getElementById('mushafTafsirBody').textContent = '⏳ جاري تحميل التفسير الميسّر...';
        dr.classList.add('open');
        dr.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        try {
          if (!ui.mushafTafsirCache[sNum]) {
            const res = await fetch(`https://api.alquran.cloud/v1/surah/${sNum}/ar.muyassar`);
            const js = await res.json();
            ui.mushafTafsirCache[sNum] = (js.data.ayahs || []).map(x => x.text);
          }
          document.getElementById('mushafTafsirBody').textContent = ui.mushafTafsirCache[sNum][aNum - 1] || 'غير متوفر حالياً.';
        } catch {
          document.getElementById('mushafTafsirBody').textContent = 'تعذر تحميل التفسير حالياً.';
        }
      };

      document.getElementById('mushafCloseTafsirBtn').onclick = () => document.getElementById('mushafTafsirDrawer').classList.remove('open');
      document.getElementById('mushafCopyAyahBtn').onclick = async () => {
        if (!ui.mushafSelectedAyah) return;
        const { sName: sn, aNum, aTxt } = ui.mushafSelectedAyah;
        try { await navigator.clipboard.writeText(`﴿ ${aTxt} ﴾ [سورة ${sn}: ${aNum}]`); } catch {}
        showToast('تم نسخ الآية الكريمة 📋');
      };
      document.getElementById('mushafPngAyahBtn').onclick = () => {
        if (!ui.mushafSelectedAyah) return;
        const { sName: sn, aNum, aTxt } = ui.mushafSelectedAyah;
        if (window.v8OpenShareSheet) {
          window.v8OpenShareSheet({
            header: `﴿ سورة ${sn} • الآية ${aNum} ﴾`,
            body: aTxt,
            footer: '📖 المصحف الشريف — يونس راديو',
            plainText: `﴿ ${aTxt} ﴾\n[سورة ${sn}: ${aNum}] — يونس راديو`,
            filename: `ayah-${sn}-${aNum}.png`
          });
        } else {
          downloadStylizedCardPNG(`﴿ سورة ${sn} • الآية ${aNum} ﴾`, aTxt, '📖 المصحف الشريف — يونس راديو', `ayah-${sn}-${aNum}.png`);
        }
      };

      // If cached in memory, populate right away
      if (ui.mushafAyahsCache[sNum]) {
        const ayahs = ui.mushafAyahsCache[sNum];
        const bp = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ';
        let html = (sNum !== 1 && sNum !== 9) ? '<div class="quran-bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>' : '';
        html += ayahs.map((a, idx) => {
          let txt = a.text;
          if (idx === 0 && sNum !== 1 && sNum !== 9 && txt.startsWith(bp)) txt = txt.slice(bp.length);
          return `<span class="ayah-clickable" data-msurah="${sNum}" data-mayah="${a.numberInSurah}" data-mtxt="${escapeHtml(txt)}">${escapeHtml(txt)}<span class="ayah-num">${a.numberInSurah}</span></span>`;
        }).join(' ');
        pageCanvas.innerHTML = html;
      }
      return;
    }

    // Index View (All 114 Surahs + Continue Reading + Offline Download)
    const lastNum = v7.lastReadSurah || 1;
    const lastName = SURAH_NAMES[lastNum - 1] || 'الفاتحة';
    const qNorm = normalizeArabic(ui.mushafSearch);
    const filtered = SURAH_NAMES.map((name, idx) => {
      const num = idx + 1;
      const [ayahCount, sType, sJuz] = SURAH_META[idx] || [0, 'مكية', 1];
      return { num, name, ayahCount, sType, sJuz };
    }).filter(s => {
      if (ui.mushafJuzFilter !== 'ALL' && s.sJuz !== Number(ui.mushafJuzFilter)) return false;
      if (qNorm && !normalizeArabic(s.name).includes(qNorm) && !String(s.num).includes(qNorm)) return false;
      return true;
    });

    sectionMeta.textContent = `${khatmahSet.size} / 114 سورة في الختمة`;

    panel.innerHTML = `
      <div class="mushaf-continue-card">
        <div>
          <div style="font-size:12px; color:var(--accent); font-weight:800;">📖 استكمل وردك من المصحف</div>
          <div style="font-size:19px; font-weight:800; margin-top:2px;">سورة ${escapeHtml(lastName)}</div>
          <div style="font-size:12px; color:var(--text-secondary);">محفوظ محلياً بدون نت: ${(v7.mushafCachedSurahs || []).length} / 114 سورة</div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="mushafContinueBtn">📖 متابعة القراءة</button>
          <button type="button" class="btn btn-gold" id="mushafDownloadAllBtn">⬇️ حفظ المصحف بدون نت</button>
        </div>
      </div>

      <div class="v7-card">
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <input type="text" id="mushafIndexSearch" value="${escapeHtml(ui.mushafSearch)}" placeholder="ابحث باسم السورة أو رقمها (الكهف، يس، البقرة)..." style="flex:1; min-width:190px; padding:9px 13px; border-radius:11px; border:1px solid var(--border); background:var(--bg-input); font-size:13.5px; outline:none;" />
          <select id="mushafJuzSelect" style="padding:9px 11px; border-radius:11px; border:1px solid var(--border); background:var(--bg-input); font-size:13px; font-weight:700;">
            <option value="ALL">كل الأجزاء (1–30)</option>
            ${Array.from({ length: 30 }, (_, i) => `<option value="${i + 1}" ${String(ui.mushafJuzFilter) === String(i + 1) ? 'selected' : ''}>الجزء ${i + 1}</option>`).join('')}
          </select>
        </div>

        <div class="mushaf-surah-list">
          ${filtered.map(s => `
            <div class="mushaf-surah-tile ${khatmahSet.has(s.num) ? 'read-done' : ''}" data-open-surah="${s.num}">
              <div style="display:flex; align-items:center; gap:10px; min-width:0;">
                <span class="mushaf-num-badge">${s.num}</span>
                <div style="min-width:0;">
                  <div style="font-weight:800; font-size:14.5px;">سورة ${escapeHtml(s.name)}</div>
                  <div style="font-size:11.5px; color:var(--text-secondary);">${s.sType} • ${s.ayahCount} آية • ج${s.sJuz}</div>
                </div>
              </div>
              <span style="font-size:14px;">${khatmahSet.has(s.num) ? '✅' : ((v7.mushafCachedSurahs || []).includes(s.num) ? '💾' : '📖')}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    document.getElementById('mushafContinueBtn').onclick = () => openMushafSurah(lastNum);
    document.getElementById('mushafDownloadAllBtn').onclick = downloadFullMushafOffline;
    document.getElementById('mushafIndexSearch').oninput = (e) => { ui.mushafSearch = e.target.value; window.v7RenderMushafView(); };
    document.getElementById('mushafJuzSelect').onchange = (e) => { ui.mushafJuzFilter = e.target.value; window.v7RenderMushafView(); };
    panel.querySelectorAll('[data-open-surah]').forEach(el => {
      el.onclick = () => openMushafSurah(Number(el.dataset.openSurah));
    });
  };

  // ==================== 3. Worship Hub («🕌 العبادة» + بث الحرمين + الزكاة + القضاء + أدعيتي + المساجد) ====================
  function stopHaramainVideo() {
    if (ui.haramainHls) {
      try { ui.haramainHls.destroy(); } catch {}
      ui.haramainHls = null;
    }
    const vid = document.getElementById('haramainVideoEl');
    if (vid) { try { vid.pause(); vid.src = ''; } catch {} }
  }

  function syncHaramainModeButtons() {
    document.querySelectorAll('[data-hmode]').forEach(btn => {
      const m = btn.dataset.hmode;
      btn.classList.toggle('btn-primary', m === ui.haramainMode && m !== 'audio');
      btn.classList.toggle('btn-gold', m === ui.haramainMode && m === 'audio');
    });
  }

  function startHaramainPlayer() {
    stopHaramainVideo();
    clearTimeout(ui.haramainFallbackTimer);
    const ch = getResolvedLiveChannel(ui.haramainActive);
    const stage = document.getElementById('haramainVideoStage');
    const stLabel = document.getElementById('haramainStatusTxt');
    const ytExtLink = document.getElementById('haramainOpenYtLink');
    if (ytExtLink && ch.ytWatch) ytExtLink.href = ch.ytWatch;
    if (!stage) return;

    // If HLS is selected but channel has no HLS URL, switch cleanly to YouTube
    if (ui.haramainMode === 'hls' && !ch.hls) {
      ui.haramainMode = 'youtube';
    }
    syncHaramainModeButtons();

    if (ui.haramainMode === 'audio') {
      playStation({ id: 'haram-' + ch.id, name: ch.name + ' (صوت فقط)', url: ch.audioUrl, group: 'إذاعات القرآن الكريم' });
      stage.innerHTML = `<div style="text-align:center; padding:26px; color:#f8fafc;"><div style="font-size:48px;">${ch.icon}</div><div style="font-weight:800; font-size:16px; margin-top:8px;">${escapeHtml(ch.name)}</div><div style="font-size:12.5px; color:#94a3b8; margin-top:4px;">يعمل الآن صوتياً لتوفير الباقة والبطارية 🔊</div></div>`;
      if (stLabel) stLabel.textContent = `🔊 وضع الصوت فقط مفعّل — ${ch.name}`;
      return;
    }

    if (ui.haramainMode === 'youtube') {
      if (state.isPlaying) pauseAudio('توقف تلقائياً لتشغيل البث المرئي', false);
      if (window.v8ShowMiniPlayer) window.v8ShowMiniPlayer(false);
      stage.innerHTML = `<iframe src="${ch.ytEmbed}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
      if (stLabel) stLabel.textContent = `▶️ البث المباشر (YouTube Live) — ${ch.name}`;
      return;
    }

    // Primary HLS Live Video with 4-second automatic fallback!
    if (state.isPlaying) pauseAudio('توقف تلقائياً لتشغيل البث المرئي', false);
    if (window.v8ShowMiniPlayer) window.v8ShowMiniPlayer(false);
    stage.innerHTML = `<video id="haramainVideoEl" controls playsinline autoplay style="width:100%; height:100%;"></video>`;
    const vid = document.getElementById('haramainVideoEl');
    if (stLabel) stLabel.textContent = `⏳ جاري الاتصال بالبث المباشر (${ch.name})...`;

    let started = false;
    const fallbackToYt = () => {
      if (started) return;
      started = true;
      clearTimeout(ui.haramainFallbackTimer);
      ui.haramainMode = 'youtube';
      syncHaramainModeButtons();
      startHaramainPlayer();
    };

    ui.haramainFallbackTimer = setTimeout(() => {
      if (!started) fallbackToYt();
    }, 4500);

    if (window.Hls && Hls.isSupported()) {
      const hls = new Hls({ enableWorker: true });
      ui.haramainHls = hls;
      hls.loadSource(ch.hls);
      hls.attachMedia(vid);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        started = true;
        clearTimeout(ui.haramainFallbackTimer);
        vid.play().catch(() => {});
        if (stLabel) stLabel.textContent = `🟢 بث مباشر شغال (HLS) — ${ch.name}`;
      });
      hls.on(Hls.Events.ERROR, (_, data) => {
        if (data.fatal) fallbackToYt();
      });
    } else if (vid.canPlayType('application/vnd.apple.mpegurl')) {
      vid.src = ch.hls;
      vid.addEventListener('loadedmetadata', () => {
        started = true;
        clearTimeout(ui.haramainFallbackTimer);
        if (stLabel) stLabel.textContent = `🟢 بث مباشر شغال — ${ch.name}`;
      }, { once: true });
      vid.play().catch(fallbackToYt);
    } else {
      fallbackToYt();
    }
  }

  function toggleHaramainRecord() {
    const btn = document.getElementById('haramainRecBtn');
    const vid = document.getElementById('haramainVideoEl');
    if (ui.haramainRec && ui.haramainRec.state !== 'inactive') {
      ui.haramainRec.stop();
      if (btn) btn.textContent = '🔴 ابدأ التسجيل';
      return;
    }
    if (!vid || typeof vid.captureStream !== 'function' || typeof MediaRecorder === 'undefined') {
      showToast('التسجيل المباشر يعمل مع وضع بث HLS على Chrome/Edge (جرّب زر التسجيل الصوتي السريع 🔴)');
      return;
    }
    try {
      const stream = vid.captureStream();
      const tracks = ui.haramainRecType === 'audio' ? stream.getAudioTracks() : stream.getTracks();
      const recStream = new MediaStream(tracks);
      const mime = ui.haramainRecType === 'audio' ? 'audio/webm' : 'video/webm';
      const mr = new MediaRecorder(recStream, { mimeType: MediaRecorder.isTypeSupported(mime) ? mime : '' });
      ui.haramainRec = mr;
      ui.haramainRecChunks = [];
      mr.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) ui.haramainRecChunks.push(ev.data); };
      mr.onstop = () => {
        const blob = new Blob(ui.haramainRecChunks, { type: mime });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `haramain-${ui.haramainActive}-${Date.now()}.webm`;
        a.click();
        showToast('💾 تم حفظ تسجيل بث الحرمين بنجاح');
      };
      mr.start(1000);
      if (btn) btn.textContent = '⏹ إيقاف وحفظ التسجيل';
      showToast('🔴 بدأ تسجيل البث — اضغط مرة أخرى للحفظ');
    } catch {
      showToast('تعذر التقاط البث من هذا الخادم حالياً');
    }
  }

  async function loadNearbyMosques() {
    ui.mosquesLoading = true;
    window.v7RenderWorshipView();
    let lat = 18.2164, lng = 42.5053;
    if (state.prayerCfg.cityVal === 'GPS' && state.prayerCfg.gpsCoords) {
      lat = state.prayerCfg.gpsCoords.lat; lng = state.prayerCfg.gpsCoords.lng;
    } else if (typeof CITY_COORDS !== 'undefined' && CITY_COORDS[state.prayerCfg.cityVal]) {
      lat = CITY_COORDS[state.prayerCfg.cityVal].lat; lng = CITY_COORDS[state.prayerCfg.cityVal].lng;
    }
    try {
      const q = `[out:json][timeout:10];(node["amenity"="place_of_worship"]["religion"="muslim"](around:3500,${lat},${lng});way["amenity"="place_of_worship"]["religion"="muslim"](around:3500,${lat},${lng}););out center 12;`;
      const res = await fetch('https://overpass-api.de/api/interpreter?data=' + encodeURIComponent(q));
      const json = await res.json();
      const R = 6371000;
      const toRad = d => d * Math.PI / 180;
      ui.mosquesList = (json.elements || []).map(el => {
        const elLat = el.lat || (el.center && el.center.lat);
        const elLng = el.lon || (el.center && el.center.lon);
        const name = (el.tags && (el.tags['name:ar'] || el.tags.name)) || 'مسجد قريب';
        const dLat = toRad(elLat - lat), dLon = toRad(elLng - lng);
        const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat)) * Math.cos(toRad(elLat)) * Math.sin(dLon / 2) ** 2;
        const distM = Math.round(2 * R * Math.asin(Math.sqrt(a)));
        return { name, lat: elLat, lng: elLng, distM };
      }).filter(m => m.lat && m.lng).sort((a, b) => a.distM - b.distM).slice(0, 8);
    } catch {
      ui.mosquesList = [];
    } finally {
      ui.mosquesLoading = false;
      window.v7RenderWorshipView();
    }
  }

  window.v7RenderWorshipView = function v7RenderWorshipView() {
    ensureV7Day();
    const panel = document.getElementById('worshipPanel');
    if (!panel) return;
    if (v7.worshipSubTab !== 'haramain') stopHaramainVideo();

    const pills = [
      { id: 'awrad', label: '📋 الأوراد اليومية' },
      { id: 'haramain', label: '📺 بث الحرمين' },
      { id: 'fasting', label: '🌙 الصيام والقضاء' },
      { id: 'zakat', label: '💰 حاسبة الزكاة' },
      { id: 'duas', label: '💌 أدعيتي الخاصة' },
      { id: 'mosques', label: '📍 المساجد القريبة' },
      { id: 'qibla_shortcut', label: '🧭 بوصلة القبلة' }
    ];

    let bodyHtml = '';
    if (v7.worshipSubTab === 'awrad') {
      const prayersDone = getMyDayPrayersDone();
      const rawatibDone = getRawatibRakahs();
      const azM = getAzkarCounts('morning');
      const azE = getAzkarCounts('evening');
      const azS = getAzkarCounts('sleep');
      const azW = getAzkarCounts('wakeup');
      sectionMeta.textContent = `الصلوات ${prayersDone}/5 • الرواتب ${rawatibDone}/12`;

      bodyHtml = `
        <div class="worship-stack">
          <div class="worship-prog-card" id="wCardPrayers">
            <div class="worship-prog-head">
              <div><div style="font-size:15.5px; font-weight:800;">🕌 الصلوات الخمس</div><div style="font-size:12px; color:var(--text-secondary);">المنجز: ${prayersDone} من 5 (اضغط لمتابعتها في يومي)</div></div>
              <span class="worship-ratio-badge">${prayersDone}/5</span>
            </div>
            <div class="audit-progress-bar"><div class="audit-progress-fill" style="width:${Math.round((prayersDone/5)*100)}%;"></div></div>
          </div>

          <div class="worship-prog-card" style="cursor:default;">
            <div class="worship-prog-head">
              <div><div style="font-size:15.5px; font-weight:800;">✨ السنن الرواتب (12 ركعة)</div><div style="font-size:12px; color:var(--text-secondary);">بنى الله له بيتاً في الجنة • المنجز: ${rawatibDone} من 12 ركعة</div></div>
              <span class="worship-ratio-badge">${rawatibDone}/12</span>
            </div>
            <div class="audit-progress-bar"><div class="audit-progress-fill" style="width:${Math.round((rawatibDone/12)*100)}%;"></div></div>
            <div class="prayer-checks-row" id="v7RawatibRow">
              ${RAWATIB_LIST.map(r => `
                <button type="button" class="pcheck-btn ${v7.rawatib[r.key] ? 'checked' : ''}" data-rkey="${r.key}">
                  ${v7.rawatib[r.key] ? '✓ ' : ''}${r.label}
                </button>
              `).join('')}
            </div>
          </div>

          ${[
            { key: 'morning', ico: '🌅', title: 'أذكار الصباح', c: azM },
            { key: 'evening', ico: '🌇', title: 'أذكار المساء', c: azE },
            { key: 'sleep', ico: '🌙', title: 'أذكار النوم', c: azS },
            { key: 'wakeup', ico: '☀️', title: 'أذكار الاستيقاظ', c: azW }
          ].map(z => `
            <div class="worship-prog-card" data-open-azkar="${z.key}">
              <div class="worship-prog-head">
                <div><div style="font-size:15.5px; font-weight:800;">${z.ico} ${z.title}</div><div style="font-size:12px; color:var(--text-secondary);">المكتمل: ${z.c.done} من ${z.c.total}</div></div>
                <span class="worship-ratio-badge">${z.c.done}/${z.c.total}</span>
              </div>
              <div class="audit-progress-bar"><div class="audit-progress-fill" style="width:${z.c.total ? Math.round((z.c.done/z.c.total)*100) : 0}%;"></div></div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (v7.worshipSubTab === 'haramain') {
      const activeCh = getResolvedLiveChannel(ui.haramainActive);
      sectionMeta.textContent = 'الحرمين الشريفين والقنوات الإسلامية المباشرة (7 قنوات)';
      bodyHtml = `
        <div class="v7-card">
          <div class="myday-card-head">
            <div>
              <div class="myday-card-title">📺 البث المباشر — الحرمين والقنوات الإسلامية</div>
              <div style="font-size:12px; color:var(--text-secondary);">تبديل تلقائي ذكي إذا توقف رابط • اضغط على أي قناة للتشغيل الفوري</div>
            </div>
            <div style="display:flex; gap:5px; flex-wrap:wrap;">
              <button type="button" class="btn btn-sm ${ui.haramainMode === 'hls' ? 'btn-primary' : ''}" data-hmode="hls">📺 مباشر</button>
              <button type="button" class="btn btn-sm ${ui.haramainMode === 'youtube' ? 'btn-primary' : ''}" data-hmode="youtube">▶️ يوتيوب</button>
              <button type="button" class="btn btn-sm ${ui.haramainMode === 'audio' ? 'btn-gold' : ''}" data-hmode="audio">🔊 صوت فقط</button>
            </div>
          </div>

          <div class="live-tv-grid">
            ${Object.values(HARAMAIN_CHANNELS).map(ch => `
              <div class="live-tv-card ${ui.haramainActive === ch.id ? 'active' : ''}" data-hch="${ch.id}">
                <div style="min-width:0;">
                  <div class="live-tv-cat-badge">${escapeHtml(ch.cat)}</div>
                  <div style="font-weight:800; font-size:14px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(ch.name)}</div>
                  <div style="font-size:11.5px; color:var(--text-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(ch.sub)}</div>
                </div>
                <span style="font-size:26px; flex-shrink:0;">${ch.icon}</span>
              </div>
            `).join('')}
          </div>

          <div style="font-size:12.5px; font-weight:700; color:var(--accent);" id="haramainStatusTxt">اختر القناة للتشغيل المباشر</div>
          <div class="haramain-video-stage" id="haramainVideoStage"></div>

          <div style="display:flex; gap:7px; flex-wrap:wrap; align-items:center; justify-content:space-between;">
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-primary" id="haramainStartBtn">▶ تشغيل</button>
              <button type="button" class="btn btn-sm btn-danger" id="haramainStopBtn">⏹ إيقاف</button>
              <a class="btn btn-sm btn-blue" id="haramainOpenYtLink" href="${escapeHtml(activeCh.ytWatch || 'https://www.youtube.com')}" target="_blank" rel="noopener" style="text-decoration:none;">↗️ فتح في يوتيوب</a>
            </div>
            <div style="display:flex; gap:5px; flex-wrap:wrap; align-items:center;">
              <button type="button" class="btn btn-sm ${ui.haramainRecType === 'video' ? 'btn-gold' : ''}" id="hRecTypeVid">فيديو</button>
              <button type="button" class="btn btn-sm ${ui.haramainRecType === 'audio' ? 'btn-gold' : ''}" id="hRecTypeAud">صوت</button>
              <button type="button" class="btn btn-sm btn-danger" id="haramainRecBtn">🔴 تسجيل</button>
            </div>
          </div>
        </div>
      `;
    } else if (v7.worshipSubTab === 'fasting') {
      sectionMeta.textContent = 'متابعة الصيام والقضاء';
      bodyHtml = `
        <div class="myday-two-col">
          <div class="v7-card">
            <div class="myday-card-title">🌙 قضاء صيام رمضان</div>
            <div style="font-size:13px; color:var(--text-secondary);">سجّل الأيام المتبقية عليك من رمضان وتابع ما قضيته بهدوء.</div>
            <div style="display:flex; align-items:center; justify-content:space-around; padding:10px 0;">
              <div style="text-align:center;"><div style="font-size:32px; font-weight:800; color:var(--gold);">${v7.qadaFastRemaining}</div><div style="font-size:12px;">متبقي عليك</div></div>
              <div style="text-align:center;"><div style="font-size:32px; font-weight:800; color:var(--accent);">${v7.qadaFastDone}</div><div style="font-size:12px;">تم قضاؤه ✓</div></div>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn-sm" id="qadaFastAddBtn">+ إضافة يوم قضاء</button>
              <button type="button" class="btn btn-sm btn-primary" id="qadaFastDoneBtn">✓ قضيت يوماً اليوم</button>
            </div>
          </div>

          <div class="v7-card">
            <div class="myday-card-title">✨ صيام التطوع وقضاء الصلوات</div>
            <div style="font-size:13px; color:var(--text-secondary);">الإثنين والخميس • الأيام البيض (13، 14، 15) • عرفة وعاشوراء.</div>
            <div style="display:flex; align-items:center; justify-content:space-around; padding:10px 0;">
              <div style="text-align:center;"><div style="font-size:32px; font-weight:800; color:var(--accent);">${v7.voluntaryFastCount}</div><div style="font-size:12px;">أيام التطوع</div></div>
              <div style="text-align:center;"><div style="font-size:32px; font-weight:800; color:var(--blue);">${v7.qadaPrayersRemaining}</div><div style="font-size:12px;">صلوات فائتة</div></div>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-primary" id="volFastPlusBtn">+ صمت تطوعاً</button>
              <button type="button" class="btn btn-sm" id="qadaPrayerPlusBtn">+ صلاة فائتة</button>
              <button type="button" class="btn btn-sm btn-gold" id="qadaPrayerDoneBtn">✓ قضيت صلاة</button>
            </div>
          </div>
        </div>
      `;
    } else if (v7.worshipSubTab === 'zakat') {
      sectionMeta.textContent = 'حاسبة الزكاة الشرعية (2.5%)';
      bodyHtml = `
        <div class="v7-card">
          <div class="myday-card-title">💰 حاسبة الزكاة الميسّرة</div>
          <div style="font-size:12.5px; color:var(--text-secondary);">احسب زكاة المال والذهب (نصاب الذهب = 85 جراماً عيار 24، ونسبة الزكاة 2.5%).</div>
          <div class="myday-two-col">
            <div class="form-group"><label>النقد والمدخرات البنكية</label><input type="number" id="zkCash" min="0" value="0" /></div>
            <div class="form-group"><label>سعر جرام الذهب عيار 24 اليوم (بعملتك)</label><input type="number" id="zkGoldPrice" min="1" value="350" /></div>
            <div class="form-group"><label>ذهب عيار 24 (بالجرام)</label><input type="number" id="zkG24" min="0" value="0" /></div>
            <div class="form-group"><label>ذهب عيار 21 (بالجرام)</label><input type="number" id="zkG21" min="0" value="0" /></div>
          </div>
          <button type="button" class="btn btn-primary" id="zkCalcBtn">🧮 احسب الزكاة المستحقة</button>
          <div id="zkResultBox" class="daily-practice-box" style="display:none; font-size:14px;"></div>
        </div>
      `;
    } else if (v7.worshipSubTab === 'duas') {
      sectionMeta.textContent = `${(v7.personalDuas || []).length} دعاء خاص`;
      bodyHtml = `
        <div class="v7-card">
          <div class="myday-card-title">💌 دفتر أدعيتي الخاصة (مرتبط بالجزيرة العائمة!)</div>
          <div style="font-size:12.5px; color:var(--text-secondary);">اكتب أدعيتك لأهلك وأولادك ورزقك، وفعّل خيار <strong>«🏝️ عرض في الجزيرة»</strong> لتظهر لك بهدوء أثناء عملك.</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <input type="text" id="v7NewDuaInput" placeholder="اكتب دعاءك هنا..." style="flex:1; min-width:200px; padding:9px 12px; border-radius:11px; border:1px solid var(--border); background:var(--bg-input); font-size:13.5px;" />
            <label class="toggle-label"><input type="checkbox" id="v7NewDuaIsland" checked /><span>🏝️ عرض في الجزيرة</span></label>
            <button type="button" class="btn btn-primary" id="v7AddDuaBtn">+ حفظ الدعاء</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:9px;">
            ${(v7.personalDuas || []).map(d => `
              <div class="quote-card">
                <div class="quote-text" style="font-size:18px;">${escapeHtml(d.text)}</div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                  <button type="button" class="btn btn-sm ${d.inIsland ? 'btn-primary' : ''} v7-dua-island" data-did="${escapeHtml(d.id)}">
                    ${d.inIsland ? '🏝️ يظهر في الجزيرة ✓' : '🏝️ تفعيل في الجزيرة'}
                  </button>
                  <button type="button" class="btn btn-sm btn-danger v7-dua-del" data-did="${escapeHtml(d.id)}">🗑️ حذف</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (v7.worshipSubTab === 'mosques') {
      sectionMeta.textContent = 'أقرب المساجد حولك';
      bodyHtml = `
        <div class="v7-card">
          <div class="myday-card-head">
            <div>
              <div class="myday-card-title">📍 المساجد القريبة منك</div>
              <div style="font-size:12.5px; color:var(--text-secondary);">عرض أقرب المساجد حسب موقعك مع فتح الاتجاهات مباشرة على خرائط جوجل.</div>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-primary" id="v7FindMosquesBtn">🔍 بحث حول موقعي</button>
              <a class="btn btn-sm btn-blue" href="https://www.google.com/maps/search/?api=1&query=mosque" target="_blank" rel="noopener" style="text-decoration:none;">🗺️ فتح خرائط جوجل</a>
            </div>
          </div>
          ${ui.mosquesLoading
            ? '<div style="text-align:center; padding:24px;">⏳ جاري البحث عن أقرب المساجد...</div>'
            : (ui.mosquesList && ui.mosquesList.length
                ? ui.mosquesList.map(m => `
                    <div class="audit-item">
                      <div class="audit-item-info">
                        <div class="audit-item-name">🕌 ${escapeHtml(m.name)}</div>
                        <div class="audit-item-meta">يبعد تقريباً ${m.distM >= 1000 ? (m.distM / 1000).toFixed(1) + ' كم' : m.distM + ' متر'}</div>
                      </div>
                      <a class="btn btn-sm btn-primary" href="https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lng}" target="_blank" rel="noopener" style="text-decoration:none;">🧭 اتجاه</a>
                    </div>
                  `).join('')
                : '<div style="text-align:center; padding:18px; color:var(--text-secondary);">اضغط «بحث حول موقعي» لعرض المساجد القريبة (يمكنك أيضاً تفعيل GPS من شريط المواقيت لدقة أعلى).</div>'
              )
          }
        </div>
      `;
    }

    panel.innerHTML = `
      <div class="v7-sub-pills" id="worshipSubPills">
        ${pills.map(p => `<button type="button" class="v7-pill-btn ${v7.worshipSubTab === p.id ? 'active' : ''}" data-wtab="${p.id}">${p.label}</button>`).join('')}
      </div>
      ${bodyHtml}
    `;

    panel.querySelectorAll('#worshipSubPills [data-wtab]').forEach(btn => {
      btn.onclick = () => {
        if (btn.dataset.wtab === 'qibla_shortcut') {
          document.getElementById('openQiblaBtn').click();
          return;
        }
        v7.worshipSubTab = btn.dataset.wtab;
        saveV7();
        window.v7RenderWorshipView();
        if (v7.worshipSubTab === 'haramain') setTimeout(startHaramainPlayer, 120);
        if (v7.worshipSubTab === 'mosques' && ui.mosquesList === null) loadNearbyMosques();
      };
    });

    if (v7.worshipSubTab === 'awrad') {
      document.getElementById('wCardPrayers').onclick = () => switchCategory('MY_DAY');
      panel.querySelectorAll('#v7RawatibRow [data-rkey]').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          v7.rawatib[btn.dataset.rkey] = !v7.rawatib[btn.dataset.rkey];
          saveV7();
          window.v7RenderWorshipView();
        };
      });
      panel.querySelectorAll('[data-open-azkar]').forEach(card => {
        card.onclick = () => {
          document.getElementById('openAzkarBtn').click();
          const chip = document.querySelector(`#azkarTabChips [data-azkar-tab="${card.dataset.openAzkar}"]`);
          if (chip) chip.click();
        };
      });
    } else if (v7.worshipSubTab === 'haramain') {
      panel.querySelectorAll('[data-hch]').forEach(el => {
        el.onclick = () => {
          ui.haramainActive = el.dataset.hch;
          const nextCh = getResolvedLiveChannel(ui.haramainActive);
          if (ui.haramainMode !== 'audio') ui.haramainMode = nextCh.hls ? 'hls' : 'youtube';
          window.v7RenderWorshipView();
          setTimeout(startHaramainPlayer, 80);
        };
      });
      panel.querySelectorAll('[data-hmode]').forEach(el => {
        el.onclick = () => { ui.haramainMode = el.dataset.hmode; window.v7RenderWorshipView(); setTimeout(startHaramainPlayer, 80); };
      });
      document.getElementById('haramainStartBtn').onclick = startHaramainPlayer;
      document.getElementById('haramainStopBtn').onclick = () => { stopHaramainVideo(); showToast('تم إيقاف البث المرئي'); };
      document.getElementById('hRecTypeVid').onclick = () => { ui.haramainRecType = 'video'; window.v7RenderWorshipView(); };
      document.getElementById('hRecTypeAud').onclick = () => { ui.haramainRecType = 'audio'; window.v7RenderWorshipView(); };
      document.getElementById('haramainRecBtn').onclick = toggleHaramainRecord;
    } else if (v7.worshipSubTab === 'fasting') {
      document.getElementById('qadaFastAddBtn').onclick = () => { v7.qadaFastRemaining++; saveV7(); window.v7RenderWorshipView(); };
      document.getElementById('qadaFastDoneBtn').onclick = () => {
        if (v7.qadaFastRemaining > 0) v7.qadaFastRemaining--;
        v7.qadaFastDone++;
        saveV7();
        window.v7RenderWorshipView();
        showToast('تقبّل الله صيامك 🌙');
      };
      document.getElementById('volFastPlusBtn').onclick = () => { v7.voluntaryFastCount++; saveV7(); window.v7RenderWorshipView(); showToast('تقبّل الله صيام التطوع ✨'); };
      document.getElementById('qadaPrayerPlusBtn').onclick = () => { v7.qadaPrayersRemaining++; saveV7(); window.v7RenderWorshipView(); };
      document.getElementById('qadaPrayerDoneBtn').onclick = () => { if (v7.qadaPrayersRemaining > 0) v7.qadaPrayersRemaining--; saveV7(); window.v7RenderWorshipView(); };
    } else if (v7.worshipSubTab === 'zakat') {
      document.getElementById('zkCalcBtn').onclick = () => {
        const cash = Number(document.getElementById('zkCash').value || 0);
        const gp24 = Number(document.getElementById('zkGoldPrice').value || 350);
        const g24 = Number(document.getElementById('zkG24').value || 0);
        const g21 = Number(document.getElementById('zkG21').value || 0);
        const goldVal = (g24 * gp24) + (g21 * gp24 * (21 / 24));
        const total = cash + goldVal;
        const nisab = 85 * gp24;
        const box = document.getElementById('zkResultBox');
        box.style.display = 'block';
        if (total >= nisab) {
          const zakat = (total * 0.025).toFixed(2);
          box.innerHTML = `<strong style="color:var(--accent);">✅ بلغ المال النصاب (${nisab.toLocaleString()})</strong><br/>إجمالي الوعاء الزكوي: <strong>${total.toLocaleString()}</strong><br/>الزكاة الواجبة (2.5%): <strong style="font-size:18px; color:var(--gold);">${Number(zakat).toLocaleString()}</strong>`;
        } else {
          box.innerHTML = `إجمالي المدخرات: <strong>${total.toLocaleString()}</strong> — لم يبلغ النصاب بعد (النصاب الحالي: ${nisab.toLocaleString()}).`;
        }
      };
    } else if (v7.worshipSubTab === 'duas') {
      document.getElementById('v7AddDuaBtn').onclick = () => {
        const inp = document.getElementById('v7NewDuaInput');
        const txt = inp ? inp.value.trim() : '';
        if (!txt) return;
        const inIs = document.getElementById('v7NewDuaIsland').checked;
        v7.personalDuas.unshift({ id: 'd-' + Date.now(), text: txt, cat: 'أدعيتي', inIsland: inIs });
        saveV7();
        window.v7RenderWorshipView();
        showToast(inIs ? 'تم حفظ الدعاء وربطه بالجزيرة العائمة 🏝️' : 'تم حفظ الدعاء في دفترك 💌');
      };
      panel.querySelectorAll('.v7-dua-island').forEach(btn => {
        btn.onclick = () => {
          const t = v7.personalDuas.find(x => x.id === btn.dataset.did);
          if (t) { t.inIsland = !t.inIsland; saveV7(); window.v7RenderWorshipView(); }
        };
      });
      panel.querySelectorAll('.v7-dua-del').forEach(btn => {
        btn.onclick = () => {
          v7.personalDuas = v7.personalDuas.filter(x => x.id !== btn.dataset.did);
          saveV7();
          window.v7RenderWorshipView();
        };
      });
    } else if (v7.worshipSubTab === 'mosques') {
      document.getElementById('v7FindMosquesBtn').onclick = loadNearbyMosques;
    }
  };

  // ==================== 4. Library & Advanced Statistics Hub («📚 المكتبة» — الرقائق + السنة النبوية + الإحصائيات الحرارية) ====================
  async function downloadHadithBook(bookMeta) {
    if (!('caches' in window)) { showToast('المتصفح لا يدعم الحفظ بدون إنترنت'); return; }
    ui.hadithDownloading = bookMeta.id;
    window.v7RenderLibraryView();
    try {
      const cache = await caches.open(HADITH_CACHE);
      let res = await cache.match(bookMeta.url);
      if (!res) {
        res = await fetch(bookMeta.url);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        await cache.put(bookMeta.url, res.clone());
      }
      const json = await res.json();
      const raw = (json.hadiths || []).slice(0, 250);
      ui.hadithLoadedBooks[bookMeta.id] = raw
        .filter(h => h.text && h.text.trim().length > 10)
        .map(h => ({
          id: `${bookMeta.id}-${h.hadithnumber}`,
          book: bookMeta.id,
          bookAr: bookMeta.name,
          num: h.hadithnumber,
          grade: bookMeta.defaultGrade,
          gradeKey: bookMeta.gradeKey,
          narrator: bookMeta.name,
          text: h.text.trim()
        }));
      if (!v7.downloadedBooks.includes(bookMeta.id)) {
        v7.downloadedBooks.push(bookMeta.id);
        saveV7();
      }
      ui.hadithBook = bookMeta.id;
      showToast(`✅ تم حفظ "${bookMeta.name}" للاستخدام بدون إنترنت`);
    } catch {
      showToast(`تعذر تنزيل "${bookMeta.name}" حالياً — تأكد من الاتصال بالإنترنت`);
    } finally {
      ui.hadithDownloading = null;
      window.v7RenderLibraryView();
    }
  }

  async function ensureBookLoadedFromCache(bookId) {
    const meta = ONLINE_HADITH_BOOKS.find(b => b.id === bookId);
    if (!meta || ui.hadithLoadedBooks[bookId]) return;
    if ('caches' in window) {
      const cache = await caches.open(HADITH_CACHE);
      const match = await cache.match(meta.url);
      if (match) {
        const json = await match.json();
        ui.hadithLoadedBooks[bookId] = (json.hadiths || []).slice(0, 250)
          .filter(h => h.text && h.text.trim().length > 10)
          .map(h => ({
            id: `${meta.id}-${h.hadithnumber}`,
            book: meta.id,
            bookAr: meta.name,
            num: h.hadithnumber,
            grade: meta.defaultGrade,
            gradeKey: meta.gradeKey,
            narrator: meta.name,
            text: h.text.trim()
          }));
      }
    }
  }

  function getStageInfo(points) {
    if (points >= 1500) return { name: '🌟 نور الاستقامة', next: 3000, msg: 'ثبات رائع ومبارك — واصل على هذا النور!' };
    if (points >= 600) return { name: '🌳 شجرة الثبات', next: 1500, msg: 'أورادك أصبحت عادة راسخة في يومك.' };
    if (points >= 200) return { name: '🌿 غرس الطاعة', next: 600, msg: 'خطوات جميلة ومستمرة نحو الثبات.' };
    return { name: '🌱 بذرة الخير', next: 200, msg: 'كل خطوة صغيرة اليوم تزرع أثراً كبيراً.' };
  }

  window.v7RenderLibraryView = function v7RenderLibraryView() {
    const panel = document.getElementById('libraryPanel');
    if (!panel) return;

    const subPills = [
      { id: 'raqaiq', label: '💎 مكتبة الرقائق (كلام السلف)' },
      { id: 'sunnah', label: '📜 السنة النبوية (أوفلاين)' },
      { id: 'stats', label: '📊 الإحصائيات وخريطة الالتزام' }
    ];

    let bodyHtml = '';

    if (v7.librarySubTab === 'raqaiq') {
      const cats = ['الكل', 'الوقت والعمر', 'الإخلاص والنية', 'التوبة والإنابة', 'الزهد والرضا', 'الخوف والرجاء', 'العلم والعمل'];
      const qn = normalizeArabic(ui.raqaiqSearch);
      const list = RAQAIQ_QUOTES.filter(r => {
        if (ui.raqaiqCat !== 'الكل' && r.cat !== ui.raqaiqCat) return false;
        if (qn && !normalizeArabic(r.text + ' ' + r.author).includes(qn)) return false;
        return true;
      });
      sectionMeta.textContent = `${list.length} أثر وموعظة`;

      bodyHtml = `
        <div class="v7-card">
          <div class="myday-card-title">💎 مكتبة الرقائق من كلام السلف</div>
          <div style="font-size:12.5px; color:var(--text-secondary);">آثار ومواعظ موثّقة من كلام السلف في الزهد والإخلاص والوقت — مع إمكانية حفظ أي أثر كبطاقة مشاركة مصممة.</div>
          <input type="text" id="v7RaqaiqSearch" value="${escapeHtml(ui.raqaiqSearch)}" placeholder="ابحث بكلمة أو باسم صاحب الأثر (الحسن البصري، ابن القيم...)..." style="padding:9px 13px; border-radius:11px; border:1px solid var(--border); background:var(--bg-input); font-size:13.5px; outline:none;" />
          <div class="chip-row" style="margin-bottom:0;">
            ${cats.map(c => `<button type="button" class="chip ${ui.raqaiqCat === c ? 'active' : ''}" data-rcat="${c}">${c}</button>`).join('')}
          </div>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${list.map(r => `
              <div class="quote-card">
                <div class="quote-author-row">
                  <span class="quote-author">${escapeHtml(r.author)}</span>
                  <span class="pill">${escapeHtml(r.cat)}</span>
                </div>
                <div class="quote-text">«${escapeHtml(r.text)}»</div>
                <div class="quote-source">المصدر: ${escapeHtml(r.src)}</div>
                <div style="display:flex; gap:7px; flex-wrap:wrap;">
                  <button type="button" class="btn btn-sm v7-rq-copy" data-rqid="${r.id}">📋 نسخ</button>
                  <button type="button" class="btn btn-sm btn-primary v7-rq-png" data-rqid="${r.id}">📤 مشاركة</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (v7.librarySubTab === 'sunnah') {
      const allHadiths = [
        ...BUILTIN_HADITHS,
        ...Object.values(ui.hadithLoadedBooks).flat()
      ];
      const qn = normalizeArabic(ui.hadithSearch);
      const filtered = allHadiths.filter(h => {
        if (ui.hadithBook !== 'ALL' && h.book !== ui.hadithBook) return false;
        if (ui.hadithGrade !== 'ALL' && h.gradeKey !== ui.hadithGrade) return false;
        if (qn && !normalizeArabic(h.text + ' ' + h.narrator + ' ' + h.bookAr).includes(qn)) return false;
        return true;
      }).slice(0, 60);

      sectionMeta.textContent = `${filtered.length} حديث • الكتب المحفوظة: ${2 + (v7.downloadedBooks || []).length}`;

      bodyHtml = `
        <div class="v7-card">
          <div class="myday-card-head">
            <div>
              <div class="myday-card-title">📜 مكتبة السنة النبوية</div>
              <div style="font-size:12.5px; color:var(--text-secondary);">الأربعون النووية والقدسية جاهزة بدون نت، ويمكنك تنزيل أي كتاب من الكتب الستة ليُحفظ على جهازك.</div>
            </div>
            <span class="pill">💾 محفوظ: ${2 + (v7.downloadedBooks || []).length} / 9</span>
          </div>

          <input type="text" id="v7HadithSearch" value="${escapeHtml(ui.hadithSearch)}" placeholder="ابحث بنص الحديث أو الراوي..." style="padding:9px 13px; border-radius:11px; border:1px solid var(--border); background:var(--bg-input); font-size:13.5px; outline:none;" />

          <div class="chip-row" style="margin-bottom:0;">
            ${[
              ['ALL', 'كل الدرجات'],
              ['muttafaq', '🟡 متفق عليه'],
              ['sahih', '🟢 صحيح'],
              ['hasan', '🔵 حسن']
            ].map(([k, l]) => `<button type="button" class="chip ${ui.hadithGrade === k ? 'active' : ''}" data-hgrade="${k}">${l}</button>`).join('')}
          </div>

          <div style="font-size:12px; font-weight:800; color:var(--text-secondary);">تصفية أو تنزيل حسب كتاب الحديث:</div>
          <div class="chip-row" style="margin-bottom:0;">
            <button type="button" class="chip ${ui.hadithBook === 'ALL' ? 'active' : ''}" data-hbook="ALL">كل الكتب المحفوظة</button>
            <button type="button" class="chip ${ui.hadithBook === 'nawawi' ? 'active' : ''}" data-hbook="nawawi">✅ الأربعون النووية</button>
            <button type="button" class="chip ${ui.hadithBook === 'qudsi' ? 'active' : ''}" data-hbook="qudsi">✅ الأحاديث القدسية</button>
            ${ONLINE_HADITH_BOOKS.map(b => {
              const saved = (v7.downloadedBooks || []).includes(b.id);
              const loading = ui.hadithDownloading === b.id;
              return `<button type="button" class="chip ${ui.hadithBook === b.id ? 'active' : ''}" data-hbook-dl="${b.id}">
                ${loading ? '⏳ ' : (saved ? '💾 ' : '⬇️ ')}${b.name}
              </button>`;
            }).join('')}
          </div>

          <div style="display:flex; flex-direction:column; gap:10px;">
            ${filtered.map(h => `
              <div class="quote-card">
                <div class="quote-author-row">
                  <span class="quote-author">${escapeHtml(h.bookAr)} • #${h.num}</span>
                  <span class="grade-dot grade-${h.gradeKey}">${escapeHtml(h.grade)}</span>
                </div>
                <div class="quote-text" style="font-size:18.5px;">«${escapeHtml(h.text)}»</div>
                <div class="quote-source">الراوي / المصدر: ${escapeHtml(h.narrator)}</div>
                <div style="display:flex; gap:7px; flex-wrap:wrap;">
                  <button type="button" class="btn btn-sm btn-primary v7-hd-share" data-hdid="${escapeHtml(h.id)}">📤 مشاركة الحديث</button>
                  <button type="button" class="btn btn-sm v7-hd-copy" data-hdtxt="${escapeHtml(h.text + ' — [' + h.bookAr + ']')}">📋 نسخ</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (v7.librarySubTab === 'stats') {
      updateTodayHeatmapScore();
      const pts = computeTotalPoints();
      const stage = getStageInfo(pts);
      const pctStage = Math.min(100, Math.round((pts / stage.next) * 100));
      const todayListen = Math.floor((state.stats.todaySec || 0) / 60);
      const totalListen = Math.floor((state.stats.totalSec || 0) / 60);
      const khatmahDone = loadJSON('younis_v4_khatmah', []).length;

      // Build 90-day heatmap dates
      const cells = [];
      let activeDays30 = 0;
      let activeDays7 = 0;
      for (let i = 89; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const sc = (v7.activityLog && v7.activityLog[k]) || 0;
        if (sc > 0 && i < 30) activeDays30++;
        if (sc > 0 && i < 7) activeDays7++;
        const lv = sc >= 9 ? 'lv3' : (sc >= 4 ? 'lv2' : (sc > 0 ? 'lv1' : ''));
        cells.push(`<span class="hm-cell ${lv}" title="${k}: ${sc} نقاط نشاط"></span>`);
      }

      sectionMeta.textContent = `${stage.name} • ${pts} نقطة`;

      bodyHtml = `
        <div class="v7-card">
          <div class="stage-hero-box">
            <span class="pill" style="color:var(--accent); border-color:var(--border-active);">مرحلتك الحالية</span>
            <div style="font-size:21px; font-weight:800;">${stage.name}</div>
            <div class="stage-points-big">${pts} نقطة</div>
            <div style="font-size:12.5px; color:var(--text-secondary);">${stage.msg}</div>
            <div class="audit-progress-bar" style="max-width:340px; margin-top:4px;"><div class="audit-progress-fill" style="width:${pctStage}%;"></div></div>
          </div>

          <div class="stats-cards" style="grid-template-columns:repeat(auto-fit,minmax(145px,1fr));">
            <div class="stat-card"><div class="stat-val">${activeDays7}/7</div><div class="stat-lbl">أيام الالتزام هذا الأسبوع</div></div>
            <div class="stat-card"><div class="stat-val">${activeDays30}/30</div><div class="stat-lbl">أيام الالتزام هذا الشهر</div></div>
            <div class="stat-card"><div class="stat-val">${khatmahDone}/114</div><div class="stat-lbl">سور الختمة المكتملة</div></div>
            <div class="stat-card"><div class="stat-val">${totalListen} د</div><div class="stat-lbl">إجمالي الاستماع (اليوم ${todayListen} د)</div></div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-top:4px;">
            <strong style="font-size:14.5px;">🟩 خريطة الالتزام الحرارية (آخر 90 يوماً)</strong>
            <span style="font-size:11.5px; color:var(--text-secondary);">كل مربع يمثل يوماً من عبادتك ووردك</span>
          </div>
          <div class="heatmap-grid">${cells.join('')}</div>
        </div>
      `;
    }

    panel.innerHTML = `
      <div class="v7-sub-pills" id="librarySubPills">
        ${subPills.map(p => `<button type="button" class="v7-pill-btn ${v7.librarySubTab === p.id ? 'active' : ''}" data-ltab="${p.id}">${p.label}</button>`).join('')}
      </div>
      ${bodyHtml}
    `;

    panel.querySelectorAll('#librarySubPills [data-ltab]').forEach(btn => {
      btn.onclick = () => { v7.librarySubTab = btn.dataset.ltab; saveV7(); window.v7RenderLibraryView(); };
    });

    if (v7.librarySubTab === 'raqaiq') {
      document.getElementById('v7RaqaiqSearch').oninput = (e) => { ui.raqaiqSearch = e.target.value; window.v7RenderLibraryView(); };
      panel.querySelectorAll('[data-rcat]').forEach(btn => {
        btn.onclick = () => { ui.raqaiqCat = btn.dataset.rcat; window.v7RenderLibraryView(); };
      });
      panel.querySelectorAll('.v7-rq-copy').forEach(btn => {
        btn.onclick = async () => {
          const item = RAQAIQ_QUOTES.find(x => x.id === btn.dataset.rqid);
          if (!item) return;
          try { await navigator.clipboard.writeText(`«${item.text}»\n— ${item.author} (${item.src})`); } catch {}
          showToast('تم نسخ الأثر للمشاركة 📋');
        };
      });
      panel.querySelectorAll('.v7-rq-png').forEach(btn => {
        btn.onclick = () => {
          const item = RAQAIQ_QUOTES.find(x => x.id === btn.dataset.rqid);
          if (!item) return;
          if (window.v8OpenShareSheet) {
            window.v8OpenShareSheet({
              header: `💎 ${item.author}`,
              body: `«${item.text}»`,
              footer: `مكتبة الرقائق (${item.src}) — يونس راديو`,
              plainText: `«${item.text}»\n— ${item.author} (${item.src})\n📻 يونس راديو`,
              filename: `raqaiq-${item.id}.png`
            });
          } else {
            downloadStylizedCardPNG(`💎 ${item.author}`, `«${item.text}»`, `مكتبة الرقائق (${item.src}) — يونس راديو`, `raqaiq-${item.id}.png`);
          }
        };
      });
    } else if (v7.librarySubTab === 'sunnah') {
      document.getElementById('v7HadithSearch').oninput = (e) => { ui.hadithSearch = e.target.value; window.v7RenderLibraryView(); };
      panel.querySelectorAll('[data-hgrade]').forEach(btn => {
        btn.onclick = () => { ui.hadithGrade = btn.dataset.hgrade; window.v7RenderLibraryView(); };
      });
      panel.querySelectorAll('[data-hbook]').forEach(btn => {
        btn.onclick = () => { ui.hadithBook = btn.dataset.hbook; window.v7RenderLibraryView(); };
      });
      panel.querySelectorAll('[data-hbook-dl]').forEach(btn => {
        btn.onclick = async () => {
          const bId = btn.dataset.hbookDl;
          const meta = ONLINE_HADITH_BOOKS.find(x => x.id === bId);
          if (!meta) return;
          if ((v7.downloadedBooks || []).includes(bId)) {
            await ensureBookLoadedFromCache(bId);
            ui.hadithBook = bId;
            window.v7RenderLibraryView();
          } else {
            downloadHadithBook(meta);
          }
        };
      });
      panel.querySelectorAll('.v7-hd-copy').forEach(btn => {
        btn.onclick = async () => {
          try { await navigator.clipboard.writeText(btn.dataset.hdtxt); } catch {}
          showToast('تم نسخ الحديث الشريف 📋');
        };
      });
      panel.querySelectorAll('.v7-hd-share').forEach(btn => {
        btn.onclick = () => {
          const allH = [...BUILTIN_HADITHS, ...Object.values(ui.hadithLoadedBooks).flat()];
          const h = allH.find(x => x.id === btn.dataset.hdid);
          if (!h) return;
          if (window.v8OpenShareSheet) {
            window.v8OpenShareSheet({
              header: `📜 ${h.bookAr} • حديث #${h.num} (${h.grade})`,
              body: `«${h.text}»`,
              footer: `الراوي: ${h.narrator} — يونس راديو`,
              plainText: `«${h.text}»\n— ${h.narrator} [${h.bookAr} • ${h.grade}]\n📻 يونس راديو`,
              filename: `hadith-${h.id}.png`
            });
          }
        };
      });
    }
  };

  // ==================== 5. Smart Friday Card Injection inside "يومي" ====================
  const origV6Render = window.v6RenderMyDayView;
  if (typeof origV6Render === 'function') {
    window.v6RenderMyDayView = function v7EnhancedMyDay() {
      origV6Render();
      const panel = document.getElementById('myDayPanel');
      if (!panel) return;
      const now = new Date();
      const day = now.getDay(); // 4 = Thu, 5 = Fri
      const isFridayWindow = (day === 5) || (day === 4 && now.getHours() >= 17);
      if (!isFridayWindow) return;

      const card = document.createElement('div');
      card.className = 'friday-special-card';
      card.innerHTML = `
        <div class="myday-card-head">
          <div>
            <div class="myday-card-title">🕌 بطاقة يوم الجمعة المبارك</div>
            <div style="font-size:12.5px; color:var(--text-secondary);">سورة الكهف • الإكثار من الصلاة على النبي ﷺ • تحرّي ساعة الاستجابة قبل المغرب</div>
          </div>
          <span class="pill" style="color:var(--gold); border-color:rgba(251,191,36,0.5);">جمعة مباركة ✨</span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <button type="button" class="btn btn-sm btn-primary" id="v7FriReadKahf">📖 قراءة سورة الكهف</button>
          <button type="button" class="btn btn-sm btn-gold" id="v7FriListenKahf">🎧 سماع الكهف</button>
          <button type="button" class="btn btn-sm" id="v7FriSalawatBtn">🤍 صلّيت على النبي ﷺ (${v7.fridaySalawat || 0})</button>
        </div>
      `;
      panel.insertBefore(card, panel.children[1] || null);
      document.getElementById('v7FriReadKahf').onclick = () => {
        switchCategory('MUSHAF');
        openMushafSurah(18);
      };
      document.getElementById('v7FriListenKahf').onclick = () => {
        const rec = findStationById(v7.mushafReciterId) || findStationById('maher') || getAllLocalStations().find(s => s.surahs);
        if (rec) playSurah(rec, 18);
      };
      document.getElementById('v7FriSalawatBtn').onclick = () => {
        v7.fridaySalawat = (v7.fridaySalawat || 0) + 1;
        saveV7();
        document.getElementById('v7FriSalawatBtn').textContent = `🤍 صلّيت على النبي ﷺ (${v7.fridaySalawat})`;
      };
    };
  }

  // Bind Topbar Mushaf Shortcut & Auto-Theme
  const topMushafBtn = document.getElementById('topMushafBtn');
  if (topMushafBtn) topMushafBtn.onclick = () => switchCategory('MUSHAF');

  // Auto-load any previously downloaded hadith books from Cache API silently
  (v7.downloadedBooks || []).forEach(bId => ensureBookLoadedFromCache(bId));
  applyAutoTimeThemeIfEnabled();
  updateTodayHeatmapScore();

  // v8.0 Exports for Calm Home Screen & Navigation
  window.v8GetLastMushafInfo = function v8GetLastMushafInfo() {
    const num = v7.lastReadSurah || 1;
    return { num, name: SURAH_NAMES[num - 1] || 'الفاتحة' };
  };
  window.v8OpenLastMushaf = function v8OpenLastMushaf() {
    switchCategory('MUSHAF');
    openMushafSurah(v7.lastReadSurah || 1);
  };
  window.v8OpenLiveTvHub = function v8OpenLiveTvHub() {
    v7.worshipSubTab = 'haramain';
    saveV7();
    switchCategory('WORSHIP');
    setTimeout(startHaramainPlayer, 140);
  };
  window.v8GetDailyGem = function v8GetDailyGem() {
    const doy = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    const pool = [...BUILTIN_HADITHS.map(h => ({
      tag: `📜 ${h.bookAr} (${h.grade})`,
      text: h.text,
      src: h.narrator,
      header: `📜 ${h.bookAr} • #${h.num}`,
      footer: `الراوي: ${h.narrator} — يونس راديو`
    })), ...RAQAIQ_QUOTES.map(r => ({
      tag: `💎 ${r.cat}`,
      text: r.text,
      src: `${r.author} • ${r.src}`,
      header: `💎 ${r.author}`,
      footer: `${r.src} — يونس راديو`
    }))];
    return pool[doy % pool.length];
  };
  window.v8ExitMushafCalmIfActive = function v8ExitMushafCalmIfActive() {
    if (v7.calmReading) {
      v7.calmReading = false;
      saveV7();
      document.body.classList.remove('mushaf-calm-reading');
      const btn = document.getElementById('mushafCalmBtn');
      if (btn) btn.classList.remove('btn-primary');
      return true;
    }
    return false;
  };
})();
