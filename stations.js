// يونس راديو — بيانات القنوات والسور (الإصدار v7.0)
// تم ضغط قوائم السور الكاملة (1-114) لتقليل حجم الملف وتسريع التحميل

const ALL_SURAH_NUMS = Array.from({ length: 114 }, (_, i) => i + 1);

const SURAH_NAMES = ["الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس", "هود", "يوسف", "الرعد", "إبراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه", "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم", "لقمان", "السجدة", "الأحزاب", "سبأ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر", "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق", "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة", "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج", "نوح", "الجن", "المزمل", "المدثر", "القيامة", "الإنسان", "المرسلات", "النبأ", "النازعات", "عبس", "التكوير", "الانفطار", "المطففين", "الانشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد", "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات", "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر", "المسد", "الإخلاص", "الفلق", "الناس"];

const RAW_BUILTIN_STATIONS = [{"id":"cairo","name":"إذاعة القرآن الكريم من القاهرة","url":"https://stream.radiojar.com/8s5u5tpdtwzuv","group":"إذاعات القرآن الكريم","subtag":"بث مباشر 24 ساعة"},{"id":"saudi","name":"إذاعة القرآن الكريم من السعودية","url":"https://stream.radiojar.com/0tpy1h0kxtzuv","group":"إذاعات القرآن الكريم","subtag":"بث مباشر 24 ساعة"},{"id":"nogoum-fm","name":"نجوم إف إم 100.6 (مصر)","url":"https://audio.nrpstream.com/listen/nogoumfm/radio.mp3","group":"أغاني وترفيه","subtag":"مصر • بوب وترفيه","searchHint":"nogoum"},{"id":"nile-fm","name":"نايل إف إم 104.2 (مصر)","url":"https://audio.nrpstream.com/listen/nile_fm/radio.mp3","group":"أغاني وترفيه","subtag":"مصر • أغاني غربي وترفيه","searchHint":"nile fm"},{"id":"radio-9090","name":"الراديو 9090 (مصر)","url":"https://9090streaming.mobtada.com/9090FMEGYPT","group":"أغاني وترفيه","subtag":"مصر • منوعات وأغاني","searchHint":"9090"},{"id":"mega-fm","name":"ميجا إف إم 92.7 (مصر)","url":"https://nebula.shoutca.st/proxy/megafm?mp=/stream","group":"أغاني وترفيه","subtag":"مصر • أغاني وبرامج","searchHint":"mega fm"},{"id":"nagham-fm","name":"نغم إف إم 105.3 (مصر)","url":"https://ahmsamir.radioca.st/stream","group":"أغاني وترفيه","subtag":"مصر • طرب وأغاني","searchHint":"nagham"},{"id":"sha3by-fm","name":"شعبي إف إم 95.0 (مصر)","url":"https://radio95.radioca.st/stream/1/","group":"أغاني وترفيه","subtag":"مصر • أغاني شعبية","searchHint":"sha3by"},{"id":"umm-kulthum","name":"إذاعة أم كلثوم (طرب أصيل)","url":"https://stream.radiojar.com/4wqre23fytzuv","group":"أغاني وترفيه","subtag":"طرب كلاسيكي 24 ساعة","searchHint":"umm kulthum"},{"id":"rotana-fm","name":"روتانا إف إم (السعودية)","url":"https://curiosity.shoutca.st/proxy/rotanafm?mp=/stream","group":"أغاني وترفيه","subtag":"السعودية • أغاني خليجية وعربية","searchHint":"rotana fm"},{"id":"mbc-fm","name":"إم بي سي إف إم (MBC FM)","url":"https://mbcfm-riyadh-prod-dub.shahid.net/out/v1/69c8a03f507d422f99cf5c07291c9e3a/index.m3u8","group":"أغاني وترفيه","subtag":"السعودية • طرب وبرامج","searchHint":"mbc fm"},{"id":"panorama-fm","name":"بانوراما إف إم (Panorama FM)","url":"https://shls-panoramafm-prod-dub.shahid.net/out/v1/66262e420d824475aaae794dc2d69f14/index.m3u8","group":"أغاني وترفيه","subtag":"السعودية • أغاني عربية حديثة","searchHint":"panorama fm"},{"id":"mix-fm-ksa","name":"مكس إف إم السعودية (Mix FM)","url":"https://s2.voscast.com:11377/live.mp3","group":"أغاني وترفيه","subtag":"السعودية • منوعات وموسيقى","searchHint":"mix fm"},{"id":"radio-masr","name":"راديو مصر 88.7","url":"https://live.radiomasr.net/RADIOMASR","group":"أخبار ومنوعات","subtag":"مصر • أخبار وبرامج حوارية","searchHint":"radio masr"},{"id":"bbc-arabic","name":"بي بي سي عربي (BBC Arabic)","url":"https://stream.live.vc.bbcmedia.co.uk/bbc_arabic_radio","group":"أخبار ومنوعات","subtag":"أخبار دولية وتحليلات","searchHint":"bbc arabic"},{"id":"monte-carlo","name":"مونت كارلو الدولية (MCD)","url":"https://montecarlodoualiya128k.ice.infomaniak.ch/mc-doualiya.mp3","group":"أخبار ومنوعات","subtag":"أخبار وثقافة وموسيقى","searchHint":"monte carlo"},{"id":"skynews-arabia","name":"سكاي نيوز عربية","url":"https://radio.skynewsarabia.com/stream/radio/skynewsarabia","group":"أخبار ومنوعات","subtag":"أخبار عاجلة واقتصاد","searchHint":"sky news arabia"},{"id":"aljazeera-audio","name":"الجزيرة — البث الصوتي المباشر","url":"https://live-hls-audio-web-aja.getaj.net/VOICE-AJA/index.m3u8","group":"أخبار ومنوعات","subtag":"أخبار وبرامج مباشرة","searchHint":"aljazeera"},{"id":"al-arabiya-fm","name":"العربية إف إم (Al Arabiya FM)","url":"https://fm.alarabiya.net/fm/alarabiya_fm_128k.mp3","group":"أخبار ومنوعات","subtag":"أخبار وتقارير على مدار الساعة","searchHint":"alarabiya"},{"id":"sawt-el-arab","name":"إذاعة البرنامج العام (مصر)","url":"https://icecast.ertu.org/albarnamig.mp3","group":"أخبار ومنوعات","subtag":"مصر • برامج عامة وثقافة","searchHint":"general program"},{"id":"ibrahim-alakdar","name":"إبراهيم الأخضر","url":"https://backup.qurango.net/radio/ibrahim_alakdar","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ibrahim-aldosari","name":"ابراهيم الدوسري","url":"https://backup.qurango.net/radio/ibrahim_aldosari","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ibrahim-dosari/r2/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"shaik-abu-bakr-al-shatri","name":"شيخ أبو بكر الشاطري","url":"https://backup.qurango.net/radio/shaik_abu_bakr_al_shatri","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abubakr-shatri/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ahmad-alhawashi","name":"أحمد الحواشي","url":"https://backup.qurango.net/radio/ahmad_alhawashi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-hawashi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ahmed-altrabulsi","name":"أحمد الطرابلسي","url":"https://backup.qurango.net/radio/ahmed_altrabulsi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-tarabulsi/r2/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ahmad-alajmy","name":"أحمد العجمي","url":"https://backup.qurango.net/radio/ahmad_alajmy","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ahmad-khader-altarabulsi","name":"أحمد خضر الطرابلسي","url":"https://backup.qurango.net/radio/ahmad_khader_altarabulsi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-tarabulsi/r2/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ahmad-shaheen","name":"أحمد خليل شاهين","url":"https://backup.qurango.net/radio/ahmad_shaheen","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-shaheen/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ahmad-deban","name":"أحمد ديبان","url":"https://backup.qurango.net/radio/ahmad_deban","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-deeban/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ahmad-saber","name":"أحمد صابر","url":"https://backup.qurango.net/radio/ahmad_saber","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-saber/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"a-binhameed","name":"أحمد طالب بن حميد","url":"https://backup.qurango.net/radio/a_binhameed","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-humaid/r1/","rewaya":"حفص عن عاصم - مرتل","list":[1,2,3,4,5,6,7,8,10,11,12,13,15,18,19,20,21,22,25,26,27,28,29,30,31,32,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]}},{"id":"ahmed-amer","name":"أحمد عامر","url":"https://backup.qurango.net/radio/ahmed_amer","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-amer/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ahmad-nauina","name":"أحمد نعينع","url":"https://backup.qurango.net/radio/ahmad_nauina","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-naina/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"idrees-abkr","name":"إدريس أبكر","url":"https://backup.qurango.net/radio/idrees_abkr","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/idrees-abkar/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"sneineh","name":"محمد أبوسنينة","url":"https://backup.qurango.net/radio/sneineh","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-abusnaina/r1/","rewaya":"قالون عن نافع - مرتل","list":"all"}},{"id":"akram-alalaqmi","name":"أكرم العلاقمي","url":"https://backup.qurango.net/radio/akram_alalaqmi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/akram-alaqmi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"addokali-mohammad-alalim","name":"الدوكالي محمد العالم","url":"https://backup.qurango.net/radio/addokali_mohammad_alalim","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/dokali-alim/r1/","rewaya":"قالون عن نافع - مرتل","list":"all"}},{"id":"alzain-mohammad-ahmad","name":"الزين محمد أحمد","url":"https://backup.qurango.net/radio/alzain_mohammad_ahmad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/zain-ahmad/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"aloyoon-alkoshi","name":"العيون الكوشي","url":"https://backup.qurango.net/radio/aloyoon_alkoshi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/laayoun-kouchi/r1/","rewaya":"ورش عن نافع - مرتل","list":"all"}},{"id":"alfateh-alzubair","name":"الفاتح محمد الزبير","url":"https://backup.qurango.net/radio/alfateh_alzubair","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/fateh-zubair/r1/","rewaya":"الدوري عن أبي عمرو - مرتل","list":"all"}},{"id":"alqaria-yassen","name":"القارئ ياسين","url":"https://backup.qurango.net/radio/alqaria_yassen","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/yassen-jazairi/r1/","rewaya":"ورش عن نافع - مرتل","list":"all"}},{"id":"bader","name":"بدر التركي","url":"https://backup.qurango.net/radio/bader","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/badr-turki/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"bandar-balilah","name":"بندر بليلة","url":"https://backup.qurango.net/radio/bandar_balilah","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/bandar-baleela/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"tawfeeq-assayegh","name":"توفيق الصايغ","url":"https://backup.qurango.net/radio/tawfeeq_assayegh","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"jamal-shaker-abdullah","name":"جمال شاكر عبدالله","url":"https://backup.qurango.net/radio/jamal_shaker_abdullah","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/jamal-abdullah/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"jamaan-alosaimi","name":"جمعان العصيمي","url":"https://backup.qurango.net/radio/jamaan_alosaimi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/jamaan-osaimi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"hatem-fareed-alwaer","name":"حاتم فريد الواعر","url":"https://backup.qurango.net/radio/hatem_fareed_alwaer","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/hatem-waer/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"khalid-aljileel","name":"خالد الجليل","url":"https://backup.qurango.net/radio/khalid_aljileel","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/khalid-jalil/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"khaled-alqahtani","name":"خالد القحطاني","url":"https://backup.qurango.net/radio/khaled_alqahtani","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/khalid-qahtani/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"khalid-almohana","name":"خالد المهنا","url":"https://backup.qurango.net/radio/khalid_almohana","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/khalid-mohanna/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"khalid-abdulkafi","name":"خالد عبدالكافي","url":"https://backup.qurango.net/radio/khalid_abdulkafi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/khalid-abdulkafi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"khalifa-altunaiji","name":"خليفة الطنيجي","url":"https://backup.qurango.net/radio/khalifa_altunaiji","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/khalifa-tunaiji/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"zaki-daghistani","name":"زكي داغستاني","url":"https://backup.qurango.net/radio/zaki_daghistani","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/zaki-daghistani/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"saad-alghamdi","name":"سعد الغامدي","url":"https://backup.qurango.net/radio/saad_alghamdi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/saad-ghamdi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"saud-alshuraim","name":"سعود الشريم","url":"https://backup.qurango.net/radio/saud_alshuraim","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/saud-shuraim/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"sahl-yassin","name":"سهل ياسين","url":"https://backup.qurango.net/radio/sahl_yassin","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/sahl-yassin/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"sayeed-ramadan","name":"سيد رمضان","url":"https://backup.qurango.net/radio/sayeed_ramadan","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/sayed-ramadan/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"shirazad-taher","name":"شيرزاد عبدالرحمن طاهر","url":"https://backup.qurango.net/radio/shirazad_taher","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/shirzad-taher/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"saber-abdulhakm","name":"صابر عبدالحكم","url":"https://backup.qurango.net/radio/saber_abdulhakm","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/saber-abdulhakam/r2/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"saleh-alhabdan","name":"صالح الهبدان","url":"https://backup.qurango.net/radio/saleh_alhabdan","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/saleh-habdan/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"salah-albudair","name":"صلاح البدير","url":"https://backup.qurango.net/radio/salah_albudair","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/salah-budair/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"salah-alhashim","name":"صلاح الهاشم","url":"https://backup.qurango.net/radio/salah_alhashim","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/salah-hashim/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"slaah-bukhatir","name":"صلاح بو خاطر","url":"https://backup.qurango.net/radio/slaah_bukhatir","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/salah-bukhatir/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"tareq-abdulgani-daawob","name":"طارق عبدالغني دعوب","url":"https://backup.qurango.net/radio/tareq_abdulgani_daawob","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/tareq-daawob/r1/","rewaya":"قالون عن نافع - مرتل","list":"all"}},{"id":"adel-alkhalbany","name":"عادل الكلباني","url":"https://backup.qurango.net/radio/adel_alkhalbany","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/adel-kalbani/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"adel-ryyan","name":"عادل ريان","url":"https://backup.qurango.net/radio/adel_ryyan","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/adel-rayyan/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdelbari-altoubayti","name":"عبدالبارئ الثبيتي","url":"https://backup.qurango.net/radio/abdelbari_altoubayti","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulbari-thubaiti/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulbari-mohammad","name":"عبدالبارئ محمد","url":"https://backup.qurango.net/radio/abdulbari_mohammad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulbari-muhammad/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulbasit-abdulsamad-mojawwad","name":"عبدالباسط عبدالصمد (مجود)","url":"https://backup.qurango.net/radio/abdulbasit_abdulsamad_mojawwad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • المصحف المجود"},{"id":"abdulbasit-abdulsamad-warsh","name":"عبدالباسط عبدالصمد (ورش عن نافع)","url":"https://backup.qurango.net/radio/abdulbasit_abdulsamad_warsh","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • رواية ورش عن نافع"},{"id":"abdulbasit-abdulsamad","name":"عبدالباسط عبدالصمد (مرتل)","url":"https://backup.qurango.net/radio/abdulbasit_abdulsamad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulrahman-alsudaes","name":"عبدالرحمن السديس","url":"https://backup.qurango.net/radio/abdulrahman_alsudaes","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"a-alshahhat","name":"عبدالرحمن الشحات","url":"https://backup.qurango.net/radio/a_alshahhat","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulrahman-shahat/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulrahman-almajed","name":"عبدالرحمن الماجد","url":"https://backup.qurango.net/radio/abdulrahman_almajed","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulrahman-majed/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulrasheed-soufi-khalaf","name":"عبدالرشيد صوفي (خلف عن حمزة)","url":"https://backup.qurango.net/radio/abdulrasheed_soufi_khalaf","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulrasheed-sufi/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • رواية خلف عن حمزة"},{"id":"abdulrasheed-soufi-assosi","name":"عبدالرشيد صوفي (السوسي عن أبي عمرو)","url":"https://backup.qurango.net/radio/abdulrasheed_soufi_assosi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulrasheed-sufi/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • رواية السوسي"},{"id":"abdul-aziz-alahmad","name":"عبدالعزيز الأحمد","url":"https://backup.qurango.net/radio/abdul_aziz_alahmad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulaziz-ahmad/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"a-sheim","name":"عبدالعزيز سحيم","url":"https://backup.qurango.net/radio/a_sheim","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdelaziz-sheim/r1/","rewaya":"ورش عن نافع - مرتل","list":[1,18,19,31,49,50,51,55,56,66,67,72,75,87,89,112]}},{"id":"buajan","name":"عبدالله البعيجان","url":"https://backup.qurango.net/radio/buajan","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdullah-buaijan/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdullah-alkhalaf","name":"عبدالله الخلف","url":"https://backup.qurango.net/radio/abdullah_alkhalaf","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdullah-khalaf/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdullah-alkandari","name":"عبدالله الكندري","url":"https://backup.qurango.net/radio/abdullah_alkandari","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdullah-kandari/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdullah-almattrod","name":"عبدالله المطرود","url":"https://backup.qurango.net/radio/abdullah_almattrod","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdullah-matrood/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdullah-almousa","name":"عبدالله الموسى","url":"https://backup.qurango.net/radio/abdullah_almousa","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdullah-mousa/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdullah-basfer","name":"عبدالله بصفر","url":"https://backup.qurango.net/radio/abdullah_basfer","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdullah-basfar/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdullah-khayyat","name":"عبدالله خياط","url":"https://backup.qurango.net/radio/abdullah_khayyat","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdullah-khayyat/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdullah-aljohany","name":"عبدالله عواد الجهني","url":"https://backup.qurango.net/radio/abdullah_aljohany","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdullah-juhani/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulmohsin-alharthy","name":"عبدالمحسن الحارثي","url":"https://backup.qurango.net/radio/abdulmohsin_alharthy","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulmohsen-harthi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulmohsin-alobaikan","name":"عبدالمحسن العبيكان","url":"https://backup.qurango.net/radio/abdulmohsin_alobaikan","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulmohsen-obaikan/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulmohsen-alqasim","name":"عبدالمحسن القاسم","url":"https://backup.qurango.net/radio/abdulmohsen_alqasim","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulmohsen-qasim/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulhadi-kanakeri","name":"عبدالهادي أحمد كناكري","url":"https://backup.qurango.net/radio/abdulhadi_kanakeri","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulhadi-kanakeri/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulwadood-haneef","name":"عبدالودود حنيف","url":"https://backup.qurango.net/radio/abdulwadood_haneef","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulwadood-haneef/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ali-alhuthaifi-qalon","name":"علي الحذيفي (قالون عن نافع)","url":"https://backup.qurango.net/radio/ali_alhuthaifi_qalon","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • رواية قالون عن نافع"},{"id":"ali-alhuthaifi","name":"علي بن عبدالرحمن الحذيفي","url":"https://backup.qurango.net/radio/ali_alhuthaifi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ali-jaber","name":"علي جابر","url":"https://backup.qurango.net/radio/ali_jaber","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ali-jaber/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ali-hajjaj-alsouasi","name":"علي حجاج السويسي","url":"https://backup.qurango.net/radio/ali_hajjaj_alsouasi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ali-souissi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"emad-hafez","name":"عماد زهير حافظ","url":"https://backup.qurango.net/radio/emad_hafez","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/imad-hafez/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"omar-alqazabri","name":"عمر القزابري","url":"https://backup.qurango.net/radio/omar_alqazabri","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/omar-kazabri/r1/","rewaya":"ورش عن نافع - مرتل","list":"all"}},{"id":"fares-abbad","name":"فارس عباد","url":"https://backup.qurango.net/radio/fares_abbad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/fares-abbad/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"majed-alzamel","name":"ماجد الزامل","url":"https://backup.qurango.net/radio/majed_alzamel","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/majed-zamil/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"maher","name":"ماهر المعيقلي","url":"https://backup.qurango.net/radio/maher","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/maher-muaiqly/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"maher-shakhashero","name":"ماهر شخاشيرو","url":"https://backup.qurango.net/radio/maher_shakhashero","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/maher-shakhashiro/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"qeniwa","name":"محمد الأمين قنيوة","url":"https://backup.qurango.net/radio/qeniwa","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-qeniwa/r1/","rewaya":"قالون عن نافع - مرتل","list":"all"}},{"id":"mohammad-altablaway","name":"محمد الطبلاوي","url":"https://backup.qurango.net/radio/mohammad_altablaway","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-tablawi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammed-allohaidan","name":"محمد اللحيدان","url":"https://backup.qurango.net/radio/mohammed_allohaidan","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammed-ayyub","name":"محمد أيوب","url":"https://backup.qurango.net/radio/mohammed_ayyub","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ayyoub2","name":"محمد أيوب - قراءة مميزة","url":"https://backup.qurango.net/radio/ayyoub2","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammed-jibreel","name":"محمد جبريل","url":"https://backup.qurango.net/radio/mohammed_jibreel","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammad-rashad-alshareef","name":"محمد رشاد الشريف","url":"https://backup.qurango.net/radio/mohammad_rashad_alshareef","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-shareef/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammad-saleh-alim-shah","name":"محمد صالح عالم شاه","url":"https://backup.qurango.net/radio/mohammad_saleh_alim_shah","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-shah/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammed-siddiq-alminshawi","name":"محمد صديق المنشاوي (مرتل)","url":"https://backup.qurango.net/radio/mohammed_siddiq_alminshawi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammed-siddiq-alminshawi-mojawwad","name":"محمد صديق المنشاوي (مجود)","url":"https://backup.qurango.net/radio/mohammed_siddiq_alminshawi_mojawwad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • المصحف المجود"},{"id":"mohammad-alabdullah-albizi","name":"محمد عبدالحكيم سعيد العبدالله (البزي)","url":"https://backup.qurango.net/radio/mohammad_alabdullah_albizi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-abdullah/r2/","rewaya":"الدوري عن الكسائي - مرتل","list":"all"}},{"id":"mohammad-alabdullah-aldorai","name":"محمد عبدالحكيم سعيد العبدالله (الدوري)","url":"https://backup.qurango.net/radio/mohammad_alabdullah_aldorai","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-abdullah/r2/","rewaya":"الدوري عن الكسائي - مرتل","list":"all"}},{"id":"mohammad-abdullkarem","name":"محمد عبدالكريم (حفص)","url":"https://backup.qurango.net/radio/mohammad_abdullkarem","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-abdulkareem/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammad-abdullkarem-alasbahani","name":"محمد عبدالكريم (الأصبهاني)","url":"https://backup.qurango.net/radio/mohammad_abdullkarem_alasbahani","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-abdulkareem/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammed-osman-khan","name":"محمد عثمان خان","url":"https://backup.qurango.net/radio/mohammed_osman_khan","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-khan/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mahmood-al-rifai","name":"محمود الرفاعي","url":"https://backup.qurango.net/radio/mahmood_al_rifai","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mahmoud-rifai/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mahmood-alsheimy","name":"محمود الشيمي","url":"https://backup.qurango.net/radio/mahmood_alsheimy","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mahmoud-sheimy/r1/","rewaya":"الدوري عن الكسائي - مرتل","list":"all"}},{"id":"mahmoud-khalil-alhussary","name":"محمود خليل الحصري (مرتل)","url":"https://backup.qurango.net/radio/mahmoud_khalil_alhussary","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mahmoud-husary/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mahmoud-khalil-alhussary-mojawwad","name":"محمود خليل الحصري (مجود)","url":"https://backup.qurango.net/radio/mahmoud_khalil_alhussary_mojawwad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mahmoud-husary/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • المصحف المجود"},{"id":"mahmoud-khalil-alhussary-warsh","name":"محمود خليل الحصري (ورش عن نافع)","url":"https://backup.qurango.net/radio/mahmoud_khalil_alhussary_warsh","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mahmoud-husary/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • رواية ورش عن نافع"},{"id":"mahmoud-ali--albanna","name":"محمود علي البنا (مرتل)","url":"https://backup.qurango.net/radio/mahmoud_ali__albanna","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mahmoud-banna/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mahmoud-ali--albanna-mojawwad","name":"محمود علي البنا (مجود)","url":"https://backup.qurango.net/radio/mahmoud_ali__albanna_mojawwad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mahmoud-banna/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • المصحف المجود"},{"id":"mishary-alafasi","name":"مشاري العفاسي","url":"https://backup.qurango.net/radio/mishary_alafasi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mishary-alafasy/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mustafa-ismail","name":"مصطفى إسماعيل","url":"https://backup.qurango.net/radio/mustafa_ismail","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mustafa-ismail/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mustafa-allahoni","name":"مصطفى اللاهوني","url":"https://backup.qurango.net/radio/mustafa_allahoni","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mustafa-lahouni/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mustafa-raad-alazawy","name":"مصطفى رعد العزاوي","url":"https://backup.qurango.net/radio/mustafa_raad_alazawy","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mustafa-azzawi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"moeedh-alharthi","name":"معيض الحارثي","url":"https://backup.qurango.net/radio/moeedh_alharthi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/moeedh-harthi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"muftah-alsaltany-aldori-an-abi-amr","name":"مفتاح السلطني (الدوري عن أبي عمرو)","url":"https://backup.qurango.net/radio/muftah_alsaltany_aldori_an_abi_amr","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muftah-saltani/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"muftah-alsaltany-aldorai","name":"مفتاح السلطني (الدوري عن الكسائي)","url":"https://backup.qurango.net/radio/muftah_alsaltany_aldorai","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muftah-saltani/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"muftah-alsaltany","name":"مفتاح السلطني (حفص)","url":"https://backup.qurango.net/radio/muftah_alsaltany","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muftah-saltani/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"muftah-alsaltany-ibn-thakwan-an-ibn-","name":"مفتاح السلطني (ابن ذكوان)","url":"https://backup.qurango.net/radio/muftah_alsaltany_ibn_thakwan_an_ibn_amr","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muftah-saltani/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mousa-bilal","name":"موسى بلال","url":"https://backup.qurango.net/radio/mousa_bilal","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/musa-bilal/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"nasser-alosfor","name":"ناصر العصفور","url":"https://backup.qurango.net/radio/nasser_alosfor","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/nasser-asfour/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"nasser-alqatami","name":"ناصر القطامي","url":"https://backup.qurango.net/radio/nasser_alqatami","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/nasser-qatami/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"nasser-almajed","name":"ناصر الماجد","url":"https://backup.qurango.net/radio/nasser_almajed","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/nasser-majed/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"nabil-al-rifay","name":"نبيل الرفاعي","url":"https://backup.qurango.net/radio/nabil_al_rifay","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/nabil-rifai/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"neamah-alhassan","name":"نعمة الحسان","url":"https://backup.qurango.net/radio/neamah_alhassan","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/neama-hassan/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"nourin-siddig","name":"نورين محمد صديق","url":"https://backup.qurango.net/radio/nourin_siddig","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/noreen-siddiq/r1/","rewaya":"الدوري عن أبي عمرو - مرتل","list":"all"}},{"id":"hani-arrifai","name":"هاني الرفاعي","url":"https://backup.qurango.net/radio/hani_arrifai","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/hani-rifai/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"hazza","name":"هزاع البلوشي","url":"https://backup.qurango.net/radio/hazza","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/hazza-balushi/r1/","rewaya":"حفص عن عاصم - مرتل","list":[1,6,8,12,13,14,15,17,18,19,20,21,22,25,29,30,31,32,34,35,36,37,38,39,40,41,42,43,44,45,46,47,49,50,51,52,53,54,55,56,57,61,63,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]}},{"id":"hitham-aljadani","name":"هيثم الجدعاني","url":"https://backup.qurango.net/radio/hitham_aljadani","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/haitham-jadani/r1/","rewaya":"حفص عن عاصم - مرتل","list":[1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,19,20,21,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,61,62,63,64,67,68,69,70,72,75,76,77,78,79,80,81,82,83,84,85,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]}},{"id":"waleed-alnaehi","name":"وليد النائحي","url":"https://backup.qurango.net/radio/waleed_alnaehi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/waleed-naehi/r1/","rewaya":"قالون عن نافع من طريق أبي نشيط - مرتل","list":"all"}},{"id":"yasser-aldosari","name":"ياسر الدوسري","url":"https://backup.qurango.net/radio/yasser_aldosari","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/yasser-dosari/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"yasser-alqurashi","name":"ياسر القرشي","url":"https://backup.qurango.net/radio/yasser_alqurashi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/yasser-qurashi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"yasser-almazroyee","name":"ياسر المزروعي","url":"https://backup.qurango.net/radio/yasser_almazroyee","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/yasser-mazrouei/r1/","rewaya":"قراءة يعقوب الحضرمي بروايتي رويس وروح - مرتل","list":"all"}},{"id":"yahya-hawwa","name":"يحيى حوا","url":"https://backup.qurango.net/radio/yahya_hawwa","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/yahya-hawwa/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"yousef-alshoaey","name":"يوسف الشويعي","url":"https://backup.qurango.net/radio/yousef_alshoaey","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/yousef-shoaey/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"yousef-bin-noah-ahmad","name":"يوسف بن نوح أحمد","url":"https://backup.qurango.net/radio/yousef_bin_noah_ahmad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/yousef-ahmad/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"athkar-sabah","name":"أذكار الصباح","url":"https://backup.qurango.net/radio/athkar_sabah","group":"الأذكار والرقية"},{"id":"athkar-masa","name":"أذكار المساء","url":"https://backup.qurango.net/radio/athkar_masa","group":"الأذكار والرقية"},{"id":"roqiah","name":"الرقية الشرعية","url":"https://backup.qurango.net/radio/roqiah","group":"الأذكار والرقية"},{"id":"sakeenah","name":"آيات السكينة","url":"https://backup.qurango.net/radio/sakeenah","group":"الأذكار والرقية"},{"id":"eid","name":"تكبيرات العيد","url":"https://backup.qurango.net/radio/eid","group":"الأذكار والرقية"},{"id":"fatwa","name":"الفتاوى العامة","url":"https://backup.qurango.net/radio/fatwa","group":"التفسير والسيرة والحديث"},{"id":"almukhtasar-fi-alsiyra","name":"المختصر في السيرة النبوية","url":"https://backup.qurango.net/radio/almukhtasar_fi_alsiyra","group":"التفسير والسيرة والحديث"},{"id":"mukhtasartafsir","name":"المختصر في تفسير القرآن الكريم","url":"https://backup.qurango.net/radio/mukhtasartafsir","group":"التفسير والسيرة والحديث"},{"id":"tafseer","name":"تفسير القران الكريم","url":"https://backup.qurango.net/radio/tafseer","group":"التفسير والسيرة والحديث"},{"id":"tabri","name":"تفسير القران الكريم-الخلاصة من تفسير الطبري","url":"https://backup.qurango.net/radio/tabri","group":"التفسير والسيرة والحديث"},{"id":"gareeb-quran","name":"تفسير غريب القرآن","url":"https://backup.qurango.net/radio/gareeb-quran","group":"التفسير والسيرة والحديث"},{"id":"fi-zilal-alsiyra","name":"في ظلال السيرة النبوية - 400 حلقة عن سيرة نبينا محمد صلى الله عليه وسلم","url":"https://backup.qurango.net/radio/fi_zilal_alsiyra","group":"التفسير والسيرة والحديث"},{"id":"alanbiya","name":"قصص الأنبياء","url":"https://backup.qurango.net/radio/alanbiya","group":"التفسير والسيرة والحديث"},{"id":"shmaeel","name":"الشمائل المحمدية","url":"https://backup.qurango.net/radio/shmaeel","group":"التفسير والسيرة والحديث"},{"id":"riyad","name":"رياض الصالحين","url":"https://backup.qurango.net/radio/riyad","group":"التفسير والسيرة والحديث"},{"id":"saheh-bokharee","name":"صحيح البخاري","url":"https://backup.qurango.net/radio/saheh-bokharee","group":"التفسير والسيرة والحديث"},{"id":"saheh-muslim","name":"صحيح مسلم","url":"https://backup.qurango.net/radio/saheh-muslim","group":"التفسير والسيرة والحديث"},{"id":"sahabah","name":"صور من حياة الصحابة والتابعين رضوان الله عليهم","url":"https://backup.qurango.net/radio/sahabah","group":"التفسير والسيرة والحديث"},{"id":"ramadan","name":"فضل شهر رمضان","url":"https://backup.qurango.net/radio/ramadan","group":"التفسير والسيرة والحديث"},{"id":"alaikhtiarat-alfiqhayh-bin-baz","name":"كتاب الاختيارات الفقهية في مسائل العبادات والمعاملات","url":"https://backup.qurango.net/radio/alaikhtiarat_alfiqhayh_bin_baz","group":"التفسير والسيرة والحديث"},{"id":"mix","name":"العامة - متنوعة لمختلف القراء","url":"https://backup.qurango.net/radio/mix","group":"تلاوات متنوعة"},{"id":"salma","name":"تلاوات خاشعة","url":"https://backup.qurango.net/radio/salma","group":"تلاوات متنوعة"},{"id":"tarateel","name":"تراتيل قصيرة متميزة","url":"https://backup.qurango.net/radio/tarateel","group":"تلاوات متنوعة"},{"id":"albaqarah","name":"سورة البقرة - لعدد من القراء","url":"https://backup.qurango.net/radio/albaqarah","group":"تلاوات متنوعة"},{"id":"surah-al-mulk","name":"سورة الملك","url":"https://backup.qurango.net/radio/Surah_Al-Mulk","group":"تلاوات متنوعة"},{"id":"translation-quran-spanish-afs","name":"ترجمة معاني القرآن باللغة الأسبانية","url":"https://backup.qurango.net/radio/translation_quran_spanish_afs","group":"ترجمات المعاني"},{"id":"translation-quran-albanian","name":"ترجمة معاني القرآن باللغة الألبانية","url":"https://backup.qurango.net/radio/translation_quran_albanian","group":"ترجمات المعاني"},{"id":"translation-quran-german","name":"ترجمة معاني القرآن باللغة الألمانية","url":"https://backup.qurango.net/radio/translation_quran_german","group":"ترجمات المعاني"},{"id":"translation-quran-tamazight","name":"ترجمة معاني القرآن باللغة الأمازيغية","url":"https://backup.qurango.net/radio/translation_quran_tamazight","group":"ترجمات المعاني"},{"id":"translation-quran-english-basit","name":"ترجمة معاني القرآن بالإنجليزية (عبدالباسط)","url":"https://backup.qurango.net/radio/translation_quran_english_basit","group":"ترجمات المعاني"},{"id":"translation-quran-english-bsfr","name":"ترجمة معاني القرآن بالإنجليزية (بصفر)","url":"https://backup.qurango.net/radio/translation_quran_english_bsfr","group":"ترجمات المعاني"},{"id":"translation-quran-english-walk-basit","name":"ترجمة معاني القرآن باللغة الإنجليزية -ترجمة والك","url":"https://backup.qurango.net/radio/translation_quran_english_walk_basit","group":"ترجمات المعاني"},{"id":"translation-quran-urdu-sds-shur","name":"ترجمة معاني القرآن بالأوردية (السديس والشريم)","url":"https://backup.qurango.net/radio/translation_quran_urdu_sds_shur","group":"ترجمات المعاني"},{"id":"translation-quran-urdu-minsh","name":"ترجمة معاني القرآن بالأوردية (المنشاوي)","url":"https://backup.qurango.net/radio/translation_quran_urdu_minsh","group":"ترجمات المعاني"},{"id":"translation-quran-urdu-basit","name":"ترجمة معاني القرآن باللغة الأوردية - عبدالباسط عبدالصمد","url":"https://backup.qurango.net/radio/translation_quran_urdu_basit","group":"ترجمات المعاني"},{"id":"translation-quran-portuguese","name":"ترجمة معاني القرآن باللغة البرتغالية","url":"https://backup.qurango.net/radio/translation_quran_portuguese","group":"ترجمات المعاني"},{"id":"translation-quran-bosnia","name":"ترجمة معاني القرآن باللغة البوسنية","url":"https://backup.qurango.net/radio/translation_quran_bosnia","group":"ترجمات المعاني"},{"id":"translation-quran-turkish","name":"ترجمة معاني القرآن باللغة التركية","url":"https://backup.qurango.net/radio/translation_quran_turkish","group":"ترجمات المعاني"},{"id":"translation-quran-russia","name":"ترجمة معاني القرآن باللغة الروسية","url":"https://backup.qurango.net/radio/translation_quran_Russia","group":"ترجمات المعاني"},{"id":"translation-quran-chinese","name":"ترجمة معاني القرآن باللغة الصينية","url":"https://backup.qurango.net/radio/translation_quran_chinese","group":"ترجمات المعاني"},{"id":"translation-quran-farsi","name":"ترجمة معاني القرآن باللغة الفارسية","url":"https://backup.qurango.net/radio/translation_quran_farsi","group":"ترجمات المعاني"},{"id":"translation-quran-french","name":"ترجمة معاني القرآن باللغة الفرنسية","url":"https://backup.qurango.net/radio/translation_quran_french","group":"ترجمات المعاني"},{"id":"translation-quran-kurdish","name":"ترجمة معاني القرآن باللغة الكردية","url":"https://backup.qurango.net/radio/translation_quran_kurdish","group":"ترجمات المعاني"},{"id":"translation-quran-korean","name":"ترجمة معاني القرآن باللغة الكورية","url":"https://backup.qurango.net/radio/translation_quran_Korean","group":"ترجمات المعاني"},{"id":"translation-quran-hungarian","name":"ترجمة معاني القرآن باللغة المجرية","url":"https://backup.qurango.net/radio/translation_quran_hungarian","group":"ترجمات المعاني"},{"id":"translation-quran-hausa","name":"ترجمة معاني القرآن باللغة الهوسا","url":"https://backup.qurango.net/radio/Translation_Quran_Hausa","group":"ترجمات المعاني"},{"id":"translation-quran-greek","name":"ترجمة معاني القرآن باللغة اليونانية","url":"https://backup.qurango.net/radio/translation_quran_greek","group":"ترجمات المعاني"}];

const BUILTIN_STATIONS = RAW_BUILTIN_STATIONS.map(st => {
  if (st.surahs && st.surahs.list === 'all') {
    return { ...st, surahs: { ...st.surahs, list: ALL_SURAH_NUMS } };
  }
  return st;
});


// إحداثيات المدن لحساب اتجاه القبلة بدقة حتى بدون GPS
const CITY_COORDS = {
  'Abha|Saudi Arabia|4': { lat: 18.2164, lng: 42.5053, label: 'أبها' },
  'Khamis Mushait|Saudi Arabia|4': { lat: 18.3067, lng: 42.7294, label: 'خميس مشيط' },
  'Riyadh|Saudi Arabia|4': { lat: 24.7136, lng: 46.6753, label: 'الرياض' },
  'Jeddah|Saudi Arabia|4': { lat: 21.4858, lng: 39.1925, label: 'جدة' },
  'Makkah|Saudi Arabia|4': { lat: 21.3891, lng: 39.8579, label: 'مكة المكرمة' },
  'Madinah|Saudi Arabia|4': { lat: 24.5247, lng: 39.5692, label: 'المدينة المنورة' },
  'Dammam|Saudi Arabia|4': { lat: 26.4207, lng: 50.0888, label: 'الدمام' },
  'Cairo|Egypt|5': { lat: 30.0444, lng: 31.2357, label: 'القاهرة' },
  'Alexandria|Egypt|5': { lat: 31.2001, lng: 29.9187, label: 'الإسكندرية' },
  'Mansoura|Egypt|5': { lat: 31.0409, lng: 31.3785, label: 'المنصورة' },
  'Tanta|Egypt|5': { lat: 30.7865, lng: 31.0004, label: 'طنطا' },
  'Asyut|Egypt|5': { lat: 27.1783, lng: 31.1859, label: 'أسيوط' }
};

// أذكار الصباح والمساء والنوم المقروءة (تفاعلية بعدّاد)
const AZKAR_DATA = {
  morning: [
    { id: 'm1', title: 'آية الكرسي', text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ', count: 1, note: 'من قالها حين يصبح أجير من الجن حتى يمسي' },
    { id: 'm2', title: 'المعوذات (الإخلاص والفلق والناس)', text: 'قُلْ هُوَ اللَّهُ أَحَدٌ... • قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ... • قُلْ أَعُوذُ بِرَبِّ النَّاسِ...', count: 3, note: 'تكفيك من كل شيء (ثلاث مرات)' },
    { id: 'm3', title: 'أصبحنا وأصبح الملك لله', text: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ.', count: 1, note: 'رواه مسلم' },
    { id: 'm4', title: 'سيد الاستغفار', text: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.', count: 1, note: 'من قالها موقناً بها فمات من يومه دخل الجنة' },
    { id: 'm5', title: 'بسم الله الذي لا يضر', text: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.', count: 3, note: 'لم يضره شيء (ثلاث مرات)' },
    { id: 'm6', title: 'رضيت بالله رباً', text: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.', count: 3, note: 'حق على الله أن يرضيه يوم القيامة' },
    { id: 'm7', title: 'يا حي يا قيوم', text: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.', count: 1, note: 'حديث حسن' },
    { id: 'm8', title: 'سبحان الله وبحمده', text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.', count: 3, note: 'رواه مسلم' },
    { id: 'm9', title: 'الصلاة على النبي ﷺ', text: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.', count: 10, note: 'أدركته شفاعتي يوم القيامة' }
  ],
  evening: [
    { id: 'e1', title: 'آية الكرسي', text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ...', count: 1, note: 'من قالها حين يمسي أجير من الجن حتى يصبح' },
    { id: 'e2', title: 'المعوذات (الإخلاص والفلق والناس)', text: 'قُلْ هُوَ اللَّهُ أَحَدٌ... • قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ... • قُلْ أَعُوذُ بِرَبِّ النَّاسِ...', count: 3, note: 'تكفيك من كل شيء (ثلاث مرات)' },
    { id: 'e3', title: 'أمسينا وأمسى الملك لله', text: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا.', count: 1, note: 'رواه مسلم' },
    { id: 'e4', title: 'سيد الاستغفار', text: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.', count: 1, note: 'من قالها موقناً بها فمات من ليلته دخل الجنة' },
    { id: 'e5', title: 'أعوذ بكلمات الله التامات', text: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.', count: 3, note: 'تحفظ من كل شر ولدغة (ثلاث مرات)' },
    { id: 'e6', title: 'بسم الله الذي لا يضر', text: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.', count: 3, note: 'لم يضره شيء حتى يصبح' },
    { id: 'e7', title: 'اللهم إني أسألك العفو والعافية', text: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي.', count: 1, note: 'رواه أبو داود وابن ماجه' },
    { id: 'e8', title: 'سبحان الله وبحمده', text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.', count: 33, note: 'غُفرت خطاياه وإن كانت مثل زبد البحر' }
  ],
  sleep: [
    { id: 's1', title: 'باسمك اللهم أموت وأحيا', text: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.', count: 1, note: 'رواه البخاري' },
    { id: 's2', title: 'خواتيم سورة البقرة', text: 'آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ...', count: 1, note: 'من قرأهما في ليلة كفتاه' },
    { id: 's3', title: 'التسبيح قبل النوم', text: 'سُبْحَانَ اللَّهِ (33) • الْحَمْدُ لِلَّهِ (33) • اللَّهُ أَكْبَرُ (34).', count: 33, note: 'خير من خادم (وصية النبي ﷺ لفاطمة)' },
    { id: 's4', title: 'اللهم قني عذابك', text: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.', count: 3, note: 'يُقال ثلاث مرات عند النوم' },
    { id: 's5', title: 'الحمد لله الذي أطعمنا وسقانا', text: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا وَآوَانَا، فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ.', count: 1, note: 'رواه مسلم' }
  ],
  wakeup: [
    { id: 'w1', title: 'الحمد لله الذي أحيانا', text: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.', count: 1, note: 'رواه البخاري' },
    { id: 'w2', title: 'الحمد لله الذي عافاني في جسدي', text: 'الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ.', count: 1, note: 'رواه الترمذي' },
    { id: 'w3', title: 'ذكر الاستيقاظ ليلاً (مُستجاب الدعاء)', text: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، اللَّهُمَّ اغْفِرْ لِي.', count: 1, note: 'من قالها ثم دعا استُجيب له — رواه البخاري' },
    { id: 'w4', title: 'أواخر سورة آل عمران', text: 'إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ...', count: 1, note: 'كان النبي ﷺ يقرؤها عند استيقاظه من الليل' }
  ]
};

// باقة بودكاست عربية منتقاة (RSS + بحث iTunes المباشر + حلقات سيرة وتلاوات جاهزة)
const CURATED_PODCASTS = [
  { id: 'pod-fnjan', name: 'بودكاست فنجان (ثمانية)', category: 'ثقافة وحوار', rss: 'https://feeds.transistor.fm/fnjan', itunesQuery: 'فنجان ثمانية', desc: 'حوارات معمّقة حول الثقافة والأعمال والمجتمع' },
  { id: 'pod-socrates', name: 'بودكاست سقراط (ثمانية)', category: 'اقتصاد وإدارة', rss: 'https://feeds.transistor.fm/socrates', itunesQuery: 'سقراط ثمانية', desc: 'لقاءات مع قادة التحول وصنّاع القرار' },
  { id: 'pod-waai', name: 'بودكاست وعي', category: 'ديني وتربوي', rss: 'https://anchor.fm/s/132c96c0/podcast/rss', itunesQuery: 'بودكاست وعي', desc: 'تزكية النفس والوعي الإسلامي المعاصر' },
  { id: 'pod-bdoon', name: 'بودكاست بدون ورق', category: 'حوارات ومعرفة', rss: 'https://anchor.fm/s/405875f8/podcast/rss', itunesQuery: 'بدون ورق', desc: 'حوارات فكرية وعلمية وتاريخية طويلة' },
  { id: 'pod-fajr', name: 'بودكاست الفجر (ثمانية)', category: 'أخبار يومية', rss: 'https://feeds.transistor.fm/alfajr', itunesQuery: 'الفجر ثمانية', desc: 'ملخص أخبار اليوم في دقائق كل صباح' },
  { id: 'pod-ehki', name: 'بودكاست أسمار / تاريخ', category: 'تاريخ ومعرفة', rss: 'https://feeds.transistor.fm/asmar', itunesQuery: 'بودكاست تاريخ عربي', desc: 'قصص تاريخية وثقافية عربية شيّقة' },
  { id: 'pod-seerah-direct', name: 'سلسلة سور وتلاوات مختارة (تشغيل فوري)', category: 'تشغيل فوري بدون بروكسي', isDirectCatalog: true, desc: 'حلقات وسور كاملة تعمل مباشرة من الخادم السريع دون الحاجة لأي وسيط RSS', episodes: [
    { id: 'dir-ep-1', title: 'سورة الكهف كاملة — ماهر المعيقلي', audioUrl: 'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/018.mp3', pubDate: 'تشغيل مباشر', podcastName: 'تلاوات مختارة' },
    { id: 'dir-ep-2', title: 'سورة البقرة كاملة — مشاري العفاسي', audioUrl: 'https://cdn.mp3quran.net/audio/mishary-alafasy/r1/002.mp3', pubDate: 'تشغيل مباشر', podcastName: 'تلاوات مختارة' },
    { id: 'dir-ep-3', title: 'سورة يس كاملة — ياسر الدوسري', audioUrl: 'https://cdn.mp3quran.net/audio/yasser-dosari/r1/036.mp3', pubDate: 'تشغيل مباشر', podcastName: 'تلاوات مختارة' },
    { id: 'dir-ep-4', title: 'سورة الرحمن — محمد صديق المنشاوي', audioUrl: 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/055.mp3', pubDate: 'تشغيل مباشر', podcastName: 'تلاوات مختارة' },
    { id: 'dir-ep-5', title: 'سورة الملك — سعد الغامدي', audioUrl: 'https://cdn.mp3quran.net/audio/saad-ghamdi/r1/067.mp3', pubDate: 'تشغيل مباشر', podcastName: 'تلاوات مختارة' },
    { id: 'dir-ep-6', title: 'سورة يوسف — خالد الجليل', audioUrl: 'https://cdn.mp3quran.net/audio/khalid-jalil/r1/012.mp3', pubDate: 'تشغيل مباشر', podcastName: 'تلاوات مختارة' },
    { id: 'dir-ep-7', title: 'سورة مريم — إدريس أبكر', audioUrl: 'https://cdn.mp3quran.net/audio/idrees-abkar/r1/019.mp3', pubDate: 'تشغيل مباشر', podcastName: 'تلاوات مختارة' },
    { id: 'dir-ep-8', title: 'سورة الواقعة — محمود خليل الحصري', audioUrl: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r1/056.mp3', pubDate: 'تشغيل مباشر', podcastName: 'تلاوات مختارة' }
  ] }
];

// باقة الأذكار والأدعية والآيات القرآنية الدورية (105 آية ودعاء وذِكر — v7.0)
const SPIRITUAL_REMINDERS = [
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الرعد • 28",
    "text": "﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الشرح • 5-6",
    "text": "﴿ فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الطلاق • 2-3",
    "text": "﴿ وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ۝ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الزمر • 53",
    "text": "﴿ قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة البقرة • 152",
    "text": "﴿ فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة البقرة • 201",
    "text": "﴿ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة آل عمران • 173",
    "text": "﴿ حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة البقرة • 286",
    "text": "﴿ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الضحى • 5",
    "text": "﴿ وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة غافر • 60",
    "text": "﴿ وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة طه • 25-26",
    "text": "﴿ رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الأحزاب • 56",
    "text": "﴿ إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الحديد • 4",
    "text": "﴿ وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ ۚ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة طه • 114",
    "text": "﴿ وَقُل رَّبِّ زِدْنِي عِلْمًا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة يس • 82",
    "text": "﴿ إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة البقرة • 186",
    "text": "﴿ وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة إبراهيم • 7",
    "text": "﴿ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الطلاق • 3",
    "text": "﴿ وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة يوسف • 86",
    "text": "﴿ إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة غافر • 44",
    "text": "﴿ وَأُفَوِّضُ أَمْرِي إِلَى اللَّهِ ۚ إِنَّ اللَّهَ بَصِيرٌ بِالْعِبَادِ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة التوبة • 40",
    "text": "﴿ لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الشعراء • 80",
    "text": "﴿ وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة آل عمران • 8",
    "text": "﴿ رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الفرقان • 74",
    "text": "﴿ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة القصص • 24",
    "text": "﴿ رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة إبراهيم • 40",
    "text": "﴿ رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة هود • 88",
    "text": "﴿ وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ ۚ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الأنبياء • 87",
    "text": "﴿ لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الكهف • 10",
    "text": "﴿ رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة المؤمنون • 118",
    "text": "﴿ وَقُل رَّبِّ اغْفِرْ وَارْحَمْ وَأَنتَ خَيْرُ الرَّاحِمِينَ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة نوح • 10-11",
    "text": "﴿ فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا ۝ يُرْسِلِ السَّمَاءَ عَلَيْكُم مِّدْرَارًا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة النجم • 39",
    "text": "﴿ وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ ۝ وَأَنَّ سَعْيَهُ سَوْفَ يُرَىٰ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة البقرة • 216",
    "text": "﴿ وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ ۗ وَاللَّهُ يَعْلَمُ وَأَنتُمْ لَا تَعْلَمُونَ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة العنكبوت • 69",
    "text": "﴿ وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الزلزلة • 7",
    "text": "﴿ فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ ﴾"
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء نبوي",
    "ref": "رواه مسلم",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء نبوي",
    "ref": "رواه الترمذي",
    "text": "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء نبوي",
    "ref": "رواه أبو داود",
    "text": "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء نبوي",
    "ref": "رواه الترمذي",
    "text": "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الرزق",
    "ref": "رواه الترمذي",
    "text": "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء تفريج الهم",
    "ref": "رواه البخاري",
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء للوالدين",
    "ref": "سورة الإسراء • 24",
    "text": "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا — اللَّهُمَّ اغْفِرْ لِوَالِدَيَّ وَبَارِكْ فِي أَعْمَارِهِمْ وَارْحَمْ مَوْتَانَا."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الصباح",
    "ref": "رواه ابن ماجه",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء جامع",
    "ref": "رواه مسلم",
    "text": "اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء التيسير",
    "ref": "صحيح ابن حبان",
    "text": "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الاستغاثة",
    "ref": "حديث حسن",
    "text": "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء العافية",
    "ref": "رواه أبو داود",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء حفظ النعمة",
    "ref": "رواه مسلم",
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الخير كله",
    "ref": "رواه ابن ماجه",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنَ الْخَيْرِ كُلِّهِ عَاجِلِهِ وَآجِلِهِ، مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الجنة",
    "ref": "رواه أبو داود",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَمَا قَرَّبَ إِلَيْهَا مِنْ قَوْلٍ أَوْ عَمَلٍ، وَأَعُوذُ بِكَ مِنَ النَّارِ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء القلب",
    "ref": "رواه مسلم",
    "text": "اللَّهُمَّ مُصَرِّفَ الْقُلُوبِ صَرِّفْ قُلُوبَنَا عَلَى طَاعَتِكَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الشفاء",
    "ref": "رواه البخاري",
    "text": "اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الكرب",
    "ref": "رواه أبو داود",
    "text": "اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ لَا إِلَهَ إِلَّا أَنْتَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء المغفرة",
    "ref": "متفق عليه",
    "text": "اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء النور",
    "ref": "رواه مسلم",
    "text": "اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي بَصَرِي نُورًا، وَفِي سَمْعِي نُورًا، وَاجْعَلْ لِي نُورًا."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء التقوى",
    "ref": "رواه مسلم",
    "text": "اللَّهُمَّ آتِ نَفْسِي تَقْوَاهَا، وَزَكِّهَا أَنْتَ خَيْرُ مَنْ زَكَّاهَا، أَنْتَ وَلِيُّهَا وَمَوْلَاهَا."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الرضا",
    "ref": "رواه النسائي",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الرِّضَا بَعْدَ الْقَضَاءِ، وَبَرْدَ الْعَيْشِ بَعْدَ الْمَوْتِ، وَلَذَّةَ النَّظَرِ إِلَى وَجْهِكَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء حسن الخاتمة",
    "ref": "دعاء مأثور",
    "text": "اللَّهُمَّ اجْعَلْ خَيْرَ عُمُرِي آخِرَهُ، وَخَيْرَ عَمَلِي خَوَاتِمَهُ، وَخَيْرَ أَيَّامِي يَوْمَ أَلْقَاكَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء البركة",
    "ref": "دعاء مأثور",
    "text": "اللَّهُمَّ بَارِكْ لَنَا فِي أَوْقَاتِنَا وَأَعْمَارِنَا وَأَرْزَاقِنَا وَأَهْلِينَا وَأَوْلَادِنَا."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الحفظ",
    "ref": "رواه أبو داود",
    "text": "اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء القناعة",
    "ref": "دعاء مأثور",
    "text": "اللَّهُمَّ قَنِّعْنِي بِمَا رَزَقْتَنِي، وَبَارِكْ لِي فِيهِ، وَاخْلُفْ عَلَيَّ كُلَّ غَائِبَةٍ لِي بِخَيْرٍ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء التوفيق",
    "ref": "دعاء مأثور",
    "text": "اللَّهُمَّ اخْتَرْ لِي وَلَا تُخَيِّرْنِي، فَإِنَّ الْخِيَرَةَ فِيمَا اخْتَرْتَهُ لِي، وَارْضِنِي بِهِ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الصبر",
    "ref": "سورة الأعراف • 126",
    "text": "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَتَوَفَّنَا مُسْلِمِينَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الأهل",
    "ref": "دعاء مأثور",
    "text": "اللَّهُمَّ أَلِّفْ بَيْنَ قُلُوبِنَا، وَأَصْلِحْ ذَاتَ بَيْنِنَا، وَاهْدِنَا سُبُلَ السَّلَامِ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء للعمل",
    "ref": "دعاء مأثور",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ التَّوْفِيقَ وَالسَّدَادَ وَالْإِخْلَاصَ فِي الْقَوْلِ وَالْعَمَلِ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء السكينة",
    "ref": "دعاء مأثور",
    "text": "اللَّهُمَّ أَنْزِلِ السَّكِينَةَ وَالطُّمَأْنِينَةَ عَلَى قُلُوبِنَا، وَاشْرَحْ صُدُورَنَا بِذِكْرِكَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الفرج",
    "ref": "دعاء مأثور",
    "text": "يَا فَارِجَ الْهَمِّ وَيَا كَاشِفَ الْغَمِّ، فَرِّجْ هَمِّي وَيَسِّرْ أَمْرِي وَارْحَمْ ضَعْفِي وَقِلَّةَ حِيلَتِي."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء للمسلمين",
    "ref": "دعاء مأثور",
    "text": "اللَّهُمَّ اغْفِرْ لِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ وَالْمُسْلِمِينَ وَالْمُسْلِمَاتِ، الْأَحْيَاءِ مِنْهُمْ وَالْأَمْوَاتِ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء البدن",
    "ref": "رواه أبو داود",
    "text": "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الثبات",
    "ref": "رواه النسائي",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الثَّبَاتَ فِي الْأَمْرِ، وَالْعَزِيمَةَ عَلَى الرُّشْدِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "ذِكرٌ وثواب",
    "ref": "كلمتان حبيبتان إلى الرحمن",
    "text": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "كنز الجنة",
    "ref": "كنز من كنوز الجنة",
    "text": "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الصلاة على النبي ﷺ",
    "ref": "صلى الله عليه بها عشراً",
    "text": "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الاستغفار",
    "ref": "غُفر له وإن فرّ من الزحف",
    "text": "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "دعاء ذي النون",
    "ref": "ما دعا بها مسلم إلا استجيب له",
    "text": "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الباقيات الصالحات",
    "ref": "أحب الكلام إلى الله",
    "text": "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "التوحيد",
    "ref": "أفضل ما قلت أنا والنبيون",
    "text": "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الحمد والشكر",
    "ref": "تملأ الميزان",
    "text": "الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "التوكل",
    "ref": "كفاه الله ما أهمه",
    "text": "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "غرس الجنة",
    "ref": "غُرست له نخلة في الجنة",
    "text": "سُبْحَانَ اللَّهِ الْعَظِيمِ وَبِحَمْدِهِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "سيد الاستغفار",
    "ref": "من قالها موقناً دخل الجنة",
    "text": "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "ذِكرٌ مضاعف",
    "ref": "رواه مسلم",
    "text": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الحفظ من الشر",
    "ref": "لم يضره شيء (3 مرات)",
    "text": "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الرضا",
    "ref": "حق على الله أن يرضيه",
    "text": "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الاستعاذة",
    "ref": "تحفظ من كل شر",
    "text": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "كفارة المجلس",
    "ref": "رواه الترمذي",
    "text": "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "تكبير وتعظيم",
    "ref": "رواه مسلم",
    "text": "اللَّهُ أَكْبَرُ كَبِيرًا، وَالْحَمْدُ لِلَّهِ كَثِيرًا، وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "صلاة إبراهيمية",
    "ref": "أكمل صيغ الصلاة على النبي ﷺ",
    "text": "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "حطّ الخطايا",
    "ref": "تُغفر وإن كانت مثل زبد البحر",
    "text": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ (مائة مرة في اليوم)."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "ألف حسنة",
    "ref": "يُكتب له ألف حسنة",
    "text": "سُبْحَانَ اللَّهِ، سُبْحَانَ اللَّهِ، سُبْحَانَ اللَّهِ — ردّدها بقلبك الآن."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "استغفار سريع",
    "ref": "النبي ﷺ كان يستغفر أكثر من 70 مرة",
    "text": "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ • أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "شكر النعمة",
    "ref": "من قالها أدّى شكر يومه",
    "text": "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "ذكر عند الكرب",
    "ref": "رواه البخاري",
    "text": "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "التسبيح الكامل",
    "ref": "خير مما طلعت عليه الشمس",
    "text": "سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "يا ذا الجلال",
    "ref": "ألِظّوا بها",
    "text": "يَا ذَا الْجَلَالِ وَالْإِكْرَامِ، يَا حَيُّ يَا قَيُّومُ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الاستعانة",
    "ref": "ذكر خفيف وعظيم",
    "text": "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "حمد دائم",
    "ref": "على كل حال",
    "text": "الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ، وَنَعُوذُ بِاللَّهِ مِنْ حَالِ أَهْلِ النَّارِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الثناء على الله",
    "ref": "أحب الذكر",
    "text": "لَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، لَا إِلَهَ إِلَّا اللَّهُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "تسبيح الملائكة",
    "ref": "رواه مسلم",
    "text": "سُبُّوحٌ قُدُّوسٌ رَبُّ الْمَلَائِكَةِ وَالرُّوحِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "دعاء الاستفتاح",
    "ref": "تسبيح عظيم",
    "text": "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "استغفار للوالدين",
    "ref": "برّ دائم",
    "text": "رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَنْ دَخَلَ بَيْتِيَ مُؤْمِنًا وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "ذكر الميزان",
    "ref": "ثقيلة في الميزان",
    "text": "الْحَمْدُ لِلَّهِ تَمْلَأُ الْمِيزَانَ، وَسُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ تَمْلَآنِ مَا بَيْنَ السَّمَاوَاتِ وَالْأَرْضِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الصلاة على النبي ﷺ",
    "ref": "كفاية الهم ومغفرة الذنب",
    "text": "اللَّهُمَّ صَلِّ عَلَى نَبِيِّنَا مُحَمَّدٍ عَدَدَ مَا ذَكَرَهُ الذَّاكِرُونَ وَغَفَلَ عَنْ ذِكْرِهِ الْغَافِلُونَ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "تذكير بالقرآن",
    "ref": "بكل حرف عشر حسنات",
    "text": "اقرأ الآن سورة الإخلاص (قُلْ هُوَ اللَّهُ أَحَدٌ...) ثلاث مرات فإنها تعدل ثلث القرآن."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "تذكير بالذكر",
    "ref": "لا يزال لسانك رطباً بذكر الله",
    "text": "توقّف 5 ثوانٍ الآن وقل من قلبك: سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ."
  }
];
