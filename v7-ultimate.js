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

  const RAQAIQ_QUOTES = window.V9_RAQAIQ_QUOTES || [];
  const BUILTIN_HADITHS = window.V9_BUILTIN_HADITHS || [];
  const ONLINE_HADITH_BOOKS = window.V9_ONLINE_HADITH_BOOKS || [];

  const RAWATIB_LIST = [
    { key: 'fajr_pre', label: 'قبل الفجر (2)', rakah: 2 },
    { key: 'dhuhr_pre', label: 'قبل الظهر (4)', rakah: 4 },
    { key: 'dhuhr_post', label: 'بعد الظهر (2)', rakah: 2 },
    { key: 'maghrib_post', label: 'بعد المغرب (2)', rakah: 2 },
    { key: 'isha_post', label: 'بعد العشاء (2)', rakah: 2 }
  ];

  // Haramain & Islamic Live TV Channels (v9.1 Hardened HLS + Verified Mobile YouTube + User-Editable URLs)
  const HARAMAIN_CHANNELS = {
    makkah: {
      id: 'makkah',
      cat: 'الحرمين الشريفين',
      name: 'قناة القرآن الكريم',
      sub: 'المسجد الحرام • مكة المكرمة',
      icon: '🕋',
      hls: 'https://win.holol.com/live/quran/playlist.m3u8',
      ytChannelId: 'UCos52azQNBgW63_9uDJoPDA',
      ytEmbed: 'https://www.youtube.com/embed/live_stream?channel=UCos52azQNBgW63_9uDJoPDA&playsinline=1&rel=0&modestbranding=1',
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
      ytEmbed: 'https://www.youtube.com/embed/live_stream?channel=UCROKYPep-UuODNwyipe6iiA&playsinline=1&rel=0&modestbranding=1',
      ytWatch: 'https://www.youtube.com/channel/UCROKYPep-UuODNwyipe6iiA/live',
      audioUrl: 'https://backup.qurango.net/radio/salma'
    },
    zad_tv: {
      id: 'zad_tv',
      cat: 'علم شرعي ودروس',
      name: 'قناة زاد العلمية',
      sub: 'دروس علمية منظمة وبرامج شرعية',
      icon: '🎓',
      hls: '',
      ytChannelId: 'UCBoe29aQT-zMECFbO7H7sEg',
      ytEmbed: 'https://www.youtube.com/embed/live_stream?channel=UCBoe29aQT-zMECFbO7H7sEg&playsinline=1&rel=0&modestbranding=1',
      ytWatch: 'https://www.youtube.com/channel/UCBoe29aQT-zMECFbO7H7sEg/live',
      audioUrl: 'https://backup.qurango.net/radio/fatwa'
    },
    almajd_quran: {
      id: 'almajd_quran',
      cat: 'قرآن وحديث 24 ساعة',
      name: 'المجد للقرآن الكريم',
      sub: 'بث صوتي مستقر + قابل لإضافة رابط فيديو',
      icon: '📖',
      hls: '',
      ytChannelId: '',
      ytEmbed: '',
      ytWatch: 'https://www.youtube.com/results?search_query=قناة+المجد+للقرآن+الكريم+بث+مباشر',
      audioUrl: 'https://stream.radiojar.com/8s5u5tpdtwzuv'
    },
    almajd_hadith: {
      id: 'almajd_hadith',
      cat: 'قرآن وحديث 24 ساعة',
      name: 'المجد للحديث النبوي',
      sub: 'بث صوتي مستقر + قابل لإضافة رابط فيديو',
      icon: '📜',
      hls: '',
      ytChannelId: '',
      ytEmbed: '',
      ytWatch: 'https://www.youtube.com/results?search_query=قناة+المجد+للحديث+النبوي+بث+مباشر',
      audioUrl: 'https://backup.qurango.net/radio/riyad'
    },
    resalah: {
      id: 'resalah',
      cat: 'برامج دعوية وأسرية',
      name: 'قناة الرسالة',
      sub: 'بث صوتي مستقر + قابل لإضافة رابط فيديو',
      icon: '✨',
      hls: '',
      ytChannelId: '',
      ytEmbed: '',
      ytWatch: 'https://www.youtube.com/results?search_query=قناة+الرسالة+بث+مباشر',
      audioUrl: 'https://backup.qurango.net/radio/tafseer'
    },
    iqraa: {
      id: 'iqraa',
      cat: 'برامج دعوية وأسرية',
      name: 'قناة اقرأ الفضائية',
      sub: 'بث صوتي مستقر + قابل لإضافة رابط فيديو',
      icon: '🌙',
      hls: '',
      ytChannelId: '',
      ytEmbed: '',
      ytWatch: 'https://www.youtube.com/results?search_query=قناة+اقرأ+بث+مباشر',
      audioUrl: 'https://backup.qurango.net/radio/sakeenah'
    }
  };

  function buildYoutubeEmbedFromInput(raw) {
    const s = (raw || '').trim();
    if (!s) return '';
    if (s.includes('/embed/')) return s;
    const vidMatch = s.match(/(?:v=|youtu\.be\/|\/live\/)([a-zA-Z0-9_-]{11})/);
    if (vidMatch) return `https://www.youtube.com/embed/${vidMatch[1]}?playsinline=1&rel=0&modestbranding=1`;
    const chMatch = s.match(/(UC[a-zA-Z0-9_-]{20,})/);
    if (chMatch) return `https://www.youtube.com/embed/live_stream?channel=${chMatch[1]}&playsinline=1&rel=0&modestbranding=1`;
    return s;
  }

  function getResolvedLiveChannel(id) {
    const base = HARAMAIN_CHANNELS[id] || HARAMAIN_CHANNELS.makkah;
    const cloudOv = (window.v8LiveTvOverrides && window.v8LiveTvOverrides[id]) || {};
    const localMap = loadJSON('younis_v91_livetv_custom', {});
    const localOv = localMap[id] || {};
    const merged = { ...base, ...cloudOv, ...localOv };
    if (merged.ytEmbed && !merged.ytEmbed.includes('/embed/')) {
      merged.ytEmbed = buildYoutubeEmbedFromInput(merged.ytEmbed);
    }
    return merged;
  }

  // Persistent v7 State (v9.0 604-Page Mushaf & Comprehensive Library)
  const v7 = loadJSON(V7_KEY, {
    autoTheme: false,
    day: todayKey(),
    lastReadSurah: 1,
    lastReadPage: 1,
    mushafViewMode: 'pages',
    mushafFontSize: 25,
    hifzMode: false,
    warmPaper: true,
    calmReading: false,
    mushafReciterId: 'maher',
    mushafCachedSurahs: [],
    mushafOfflineFull: false,
    worshipSubTab: 'awrad',
    librarySubTab: 'raqaiq',
    savedLibraryIds: [],
    rawatib: { fajr_pre: false, dhuhr_pre: false, dhuhr_post: false, maghrib_post: false, isha_post: false },
    qadaFastRemaining: 0,
    qadaFastDone: 0,
    voluntaryFastCount: 0,
    qadaPrayersRemaining: 0,
    personalDuas: [
      { id: 'd-def-1', text: 'اللهم بارك لي في أهلي ومالي ووقتي وارزقني الإخلاص في القول والعمل.', cat: 'عام', inIsland: true }
    ],
    fridaySalawat: 0,
    activityLog: {},
    downloadedBooks: []
  });
  v7.hifzMode = false; // Always open Mushaf in pure Reading Mode
  if (!v7.lastReadPage || v7.lastReadPage < 1 || v7.lastReadPage > 604) v7.lastReadPage = 1;
  if (!v7.mushafViewMode) v7.mushafViewMode = 'pages';
  if (!Array.isArray(v7.savedLibraryIds)) v7.savedLibraryIds = [];
  if (!v7.mushafBgTheme) v7.mushafBgTheme = v7.warmPaper ? 'cream' : 'night';
  if (!v7.mushafBrightness) v7.mushafBrightness = 100;

  // Transient UI state
  const ui = {
    mushafOpenSurah: null,
    mushafCurrentPage: v7.lastReadPage || 1,
    mushafToolsOpen: false,
    mushafJuzFilter: 'ALL',
    mushafSearch: '',
    mushafVerseHits: null,
    mushafVerseSearching: false,
    mushafAyahsCache: {},
    mushafPagesCache: {},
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
    const now = new Date();
    const curMin = now.getHours() * 60 + now.getMinutes();
    const toMin = (hhmm) => {
      if (!hhmm || !hhmm.includes(':')) return null;
      const [h, m] = hhmm.split(':').map(Number);
      return h * 60 + m;
    };
    const pt = (typeof state !== 'undefined' && state.prayerTimings) ? state.prayerTimings : null;
    const fajrM = pt ? toMin(pt.Fajr) : 300;
    const asrM = pt ? toMin(pt.Asr) : 930;
    const maghribM = pt ? toMin(pt.Maghrib) : 1095;

    let chosen = 'nabawi';
    if (curMin >= fajrM && curMin < fajrM + 150) chosen = 'fajr-mist';
    else if (curMin >= fajrM + 150 && curMin < asrM) chosen = 'azhar-marble';
    else if (curMin >= asrM && curMin < maghribM) chosen = 'nile-dusk';
    else chosen = 'nabawi';
    setTheme(chosen);
  }
  window.v9ApplyAutoPrayerTheme = applyAutoTimeThemeIfEnabled;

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

  // ==================== 2. Full 604-Page Madinah Mushaf + Surah Index + Verse Search (v9.0) ====================
  const SURAH_START_PAGES = [
    1,2,50,77,106,128,151,177,187,208,221,235,249,255,262,267,282,293,305,312,
    322,332,342,350,359,367,377,385,396,404,411,415,418,428,434,440,446,453,458,467,
    477,483,489,496,499,502,507,511,515,518,520,523,526,528,531,534,537,542,545,549,
    551,553,554,556,558,560,562,564,566,568,570,572,574,575,577,578,580,582,583,585,
    586,587,587,589,590,591,591,592,593,594,595,595,596,596,597,597,598,598,599,599,
    600,600,601,601,601,602,602,602,603,603,603,604,604,604
  ];

  async function fetchMushafPage(pageNum) {
    const p = Math.max(1, Math.min(604, Number(pageNum) || 1));
    if (ui.mushafPagesCache[p]) return ui.mushafPagesCache[p];
    const apiUrl = `https://api.alquran.cloud/v1/page/${p}/quran-uthmani`;

    if ('caches' in window) {
      try {
        const cache = await caches.open(MUSHAF_CACHE);
        const match = await cache.match(apiUrl);
        if (match) {
          const json = await match.json();
          ui.mushafPagesCache[p] = json.data.ayahs || [];
          return ui.mushafPagesCache[p];
        }
      } catch {}
    }

    const res = await fetch(apiUrl);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    if ('caches' in window) {
      try {
        const cache = await caches.open(MUSHAF_CACHE);
        await cache.put(apiUrl, res.clone());
      } catch {}
    }
    const json = await res.json();
    ui.mushafPagesCache[p] = json.data.ayahs || [];
    return ui.mushafPagesCache[p];
  }

  async function downloadFullMushafOffline() {
    if (!('caches' in window)) {
      showToast('المتصفح لا يدعم التخزين بدون إنترنت');
      return;
    }
    showToast('⏳ جاري حفظ المصحف الشريف كاملاً (604 صفحة) بدون نت...');
    try {
      const res = await fetch('https://api.alquran.cloud/v1/quran/quran-uthmani');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      const surahs = (json.data && json.data.surahs) || [];
      const cache = await caches.open(MUSHAF_CACHE);
      const pagesMap = {};

      for (const s of surahs) {
        const apiUrl = `https://api.alquran.cloud/v1/surah/${s.number}/quran-uthmani`;
        const payload = JSON.stringify({ data: { number: s.number, ayahs: s.ayahs } });
        await cache.put(apiUrl, new Response(payload, { headers: { 'Content-Type': 'application/json' } }));
        ui.mushafAyahsCache[s.number] = s.ayahs;

        (s.ayahs || []).forEach(a => {
          const pg = a.page || 1;
          if (!pagesMap[pg]) pagesMap[pg] = [];
          pagesMap[pg].push({ ...a, surah: { number: s.number, name: s.name } });
        });
      }

      for (let pg = 1; pg <= 604; pg++) {
        const pgAyahs = pagesMap[pg] || [];
        ui.mushafPagesCache[pg] = pgAyahs;
        const pgUrl = `https://api.alquran.cloud/v1/page/${pg}/quran-uthmani`;
        const pgPayload = JSON.stringify({ data: { number: pg, ayahs: pgAyahs } });
        await cache.put(pgUrl, new Response(pgPayload, { headers: { 'Content-Type': 'application/json' } }));
      }

      v7.mushafCachedSurahs = Array.from({ length: 114 }, (_, i) => i + 1);
      v7.mushafOfflineFull = true;
      saveV7();
      window.v7RenderMushafView();
      showToast('✅ تم حفظ المصحف الشريف كاملاً (604 صفحة و114 سورة) بدون نت 📖');
    } catch {
      showToast('تعذر تنزيل المصحف حالياً، تأكد من الاتصال بالإنترنت');
    }
  }

  function renderMushafAyahsHtml(ayahs) {
    const bismillahPrefix = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ';
    let html = '';
    ayahs.forEach((a) => {
      const sNum = (a.surah && a.surah.number) || ui.mushafOpenSurah || 1;
      const sName = SURAH_NAMES[sNum - 1] || '';
      const aNum = a.numberInSurah;
      let txt = a.text || '';

      if (aNum === 1) {
        html += `<div class="mushaf-surah-ornament">سُورَةُ ${escapeHtml(sName)}</div>`;
        if (sNum !== 1 && sNum !== 9) {
          html += '<div class="quran-bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>';
          if (txt.startsWith(bismillahPrefix)) txt = txt.slice(bismillahPrefix.length);
        }
      }
      html += `<span class="ayah-clickable" data-msurah="${sNum}" data-msname="${escapeHtml(sName)}" data-mayah="${aNum}" data-mtxt="${escapeHtml(txt)}">${escapeHtml(txt)}<span class="ayah-num">${aNum}</span></span> `;
    });
    return html;
  }

  async function openMushafPage(pageNum) {
    const p = Math.max(1, Math.min(604, Number(pageNum) || 1));
    v7.mushafViewMode = 'pages';
    v7.hifzMode = false;
    ui.mushafCurrentPage = p;
    ui.mushafSelectedAyah = null;
    v7.lastReadPage = p;
    saveV7();
    window.v7RenderMushafView();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const pageEl = document.getElementById('mushafPageCanvas');
    if (!pageEl) return;
    pageEl.innerHTML = '<div style="text-align:center; padding:34px; font-family:Cairo,sans-serif;">⏳ جاري فتح صفحة المصحف...</div>';

    try {
      const ayahs = await fetchMushafPage(p);
      const first = ayahs[0];
      if (first && first.surah && first.surah.number) {
        v7.lastReadSurah = first.surah.number;
        saveV7();
        const sName = SURAH_NAMES[first.surah.number - 1] || '';
        const metaStrip = document.getElementById('mushafPageMetaStrip');
        if (metaStrip) metaStrip.innerHTML = `<span>📖 سورة ${escapeHtml(sName)}</span><span>الجزء ${first.juz || 1} • صفحة ${p} / 604</span>`;
      }
      pageEl.innerHTML = renderMushafAyahsHtml(ayahs) + `<div class="mushaf-page-footer-num">— صفحة ${p} من 604 —</div>`;
    } catch {
      pageEl.innerHTML = '<div style="text-align:center; padding:32px; color:var(--danger); font-family:Cairo,sans-serif;">تعذر تحميل الصفحة — تأكد من الاتصال بالإنترنت أو حمّل المصحف للاستخدام بدون نت.</div>';
    }
  }

  function openMushafSurah(surahNum) {
    const startPg = SURAH_START_PAGES[(surahNum || 1) - 1] || 1;
    v7.lastReadSurah = surahNum;
    saveV7();
    openMushafPage(startPg);
  }

  async function searchQuranVerses(query) {
    const q = (query || '').trim();
    if (q.length < 2) {
      ui.mushafVerseHits = null;
      window.v7RenderMushafView();
      return;
    }
    ui.mushafVerseSearching = true;
    window.v7RenderMushafView();
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(q)}/all/quran-simple-clean`);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      const matches = (json.data && json.data.matches) || [];
      ui.mushafVerseHits = matches.slice(0, 30).map(m => ({
        surahNum: m.surah.number,
        surahName: SURAH_NAMES[m.surah.number - 1] || m.surah.name,
        ayahNum: m.numberInSurah,
        text: m.text,
        page: SURAH_START_PAGES[m.surah.number - 1] || 1
      }));
    } catch {
      ui.mushafVerseHits = [];
    } finally {
      ui.mushafVerseSearching = false;
      window.v7RenderMushafView();
    }
  }

  window.v7RenderMushafView = function v7RenderMushafView() {
    const panel = document.getElementById('mushafPanel');
    if (!panel) return;
    const khatmahSet = new Set(loadJSON('younis_v4_khatmah', []));
    const reciters = getAllLocalStations().filter(s => s.surahs).slice(0, 25);

    if (v7.mushafViewMode === 'pages') {
      const p = ui.mushafCurrentPage || v7.lastReadPage || 1;
      const curSurahNum = v7.lastReadSurah || 1;
      const curSurahName = SURAH_NAMES[curSurahNum - 1] || 'الفاتحة';
      const isRainOn = (typeof ambientEngine !== 'undefined' && ambientEngine.mode === 'rain');
      const pctMushaf = Math.max(1, Math.min(100, Math.round((p / 604) * 100)));
      const bgCls = `mushaf-bg-${v7.mushafBgTheme || 'cream'}`;
      const brightVal = Math.max(60, Math.min(100, Number(v7.mushafBrightness || 100)));
      sectionMeta.textContent = `صفحة ${p} من 604`;

      panel.innerHTML = `
        <div class="v7-card" style="padding:14px 16px; gap:10px;">
          <div class="mushaf-top-progress" title="تقدّم القراءة في المصحف (${pctMushaf}%)">
            <div class="mushaf-top-progress-fill" style="width:${pctMushaf}%;"></div>
          </div>

          <div class="mushaf-compact-bar">
            <div style="display:flex; align-items:center; gap:7px;">
              <button type="button" class="btn btn-sm" id="mushafToIndexBtn">📑 الفهرس</button>
              <span style="font-size:14px; font-weight:800;">📖 سورة ${escapeHtml(curSurahName)}</span>
            </div>
            <div style="display:flex; align-items:center; gap:6px;">
              <button type="button" class="btn btn-sm btn-primary" id="mushafListenBtn">▶ استماع</button>
              <button type="button" class="btn btn-sm ${ui.mushafFullscreen ? 'btn-primary' : ''}" id="mushafFullScreenBtn" title="وضع ملء الشاشة للتركيز الكامل">⛶ ملء الشاشة</button>
              <button type="button" class="btn btn-sm ${ui.mushafToolsOpen ? 'btn-gold' : ''}" id="mushafToggleToolsBtn">⚙️</button>
            </div>
          </div>

          <div class="mushaf-tools-drawer ${ui.mushafToolsOpen ? 'open' : ''}" id="mushafToolsDrawer">
            <div style="display:flex; gap:7px; flex-wrap:wrap; align-items:center;">
              <select id="mushafReciterSel" style="flex:1; min-width:150px; padding:6px 9px; border-radius:9px; border:1px solid var(--border); background:var(--bg-card); font-size:12.5px; font-weight:700;">
                ${reciters.map(r => `<option value="${escapeHtml(r.id)}" ${r.id === v7.mushafReciterId ? 'selected' : ''}>🎙️ ${escapeHtml(r.name)}</option>`).join('')}
              </select>
              <div style="display:flex; align-items:center; gap:5px;">
                <span style="font-size:12px; font-weight:700;">صفحة:</span>
                <input type="number" id="mushafJumpPageInp" min="1" max="604" value="${p}" style="width:72px; padding:5px 8px; border-radius:9px; border:1px solid var(--border); background:var(--bg-card); font-size:13px; text-align:center;" />
                <button type="button" class="btn btn-sm btn-primary" id="mushafJumpPageBtn">انتقال</button>
              </div>
            </div>

            <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
              <button type="button" class="btn btn-sm ${v7.mushafBgTheme === 'cream' ? 'btn-gold' : ''}" data-mbg="cream">📜 كريمي دافئ</button>
              <button type="button" class="btn btn-sm ${v7.mushafBgTheme === 'night' ? 'btn-primary' : ''}" data-mbg="night">🌙 ليلي مريح</button>
              <button type="button" class="btn btn-sm ${v7.mushafBgTheme === 'white' ? 'btn-blue' : ''}" data-mbg="white">⬜ أبيض صافي</button>
              <button type="button" class="btn btn-sm" id="mushafFontMinus">A−</button>
              <button type="button" class="btn btn-sm" id="mushafFontPlus">A+</button>
            </div>

            <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
              <button type="button" class="btn btn-sm ${ui.mushafAutoScrollId ? 'btn-primary' : ''}" id="mushafAutoScrollBtn">⏬ تمرير تلقائي</button>
              <button type="button" class="btn btn-sm ${isRainOn ? 'btn-blue' : ''}" id="mushafRainBtn">🌧️ مطر</button>
              <button type="button" class="btn btn-sm ${v7.hifzMode ? 'btn-gold' : ''}" id="mushafHifzBtn">🧠 اختبار حفظ</button>
              <button type="button" class="btn btn-sm btn-gold" id="mushafBookmarkPageBtn">🔖 حفظ الفاصل</button>
            </div>

            <div style="display:flex; align-items:center; gap:8px; font-size:12px; color:var(--text-secondary);">
              <span>🔆 سطوع القراءة:</span>
              <input type="range" id="mushafBrightSlider" min="60" max="100" value="${brightVal}" style="flex:1; accent-color:var(--accent);" />
              <span id="mushafBrightPct">${brightVal}%</span>
            </div>
            <div style="font-size:11.5px; color:var(--text-muted);">💡 اسحب أو المس يسار/يمين الصفحة للتقليب • اضغط مطوّلاً على أي آية للتفسير الميسّر</div>
          </div>

          <div class="mushaf-page-meta-strip" id="mushafPageMetaStrip">
            <span>📖 سورة ${escapeHtml(curSurahName)}</span>
            <span>صفحة ${p} / 604 (${pctMushaf}%)</span>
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

          <div class="mushaf-page-canvas ${bgCls} ${v7.hifzMode ? 'hifz-mode' : ''}" id="mushafPageCanvas" style="font-size:${v7.mushafFontSize}px; filter:brightness(${brightVal}%);"></div>

          <div class="mushaf-page-nav-bar" style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:4px;">
            <button type="button" class="btn btn-sm" id="mushafPrevPageBtn" ${p <= 1 ? 'disabled' : ''}>⏮ السابقة</button>
            <span style="font-size:11.5px; color:var(--text-muted); font-weight:700;">المس الأطراف أو اسحب للتقليب • ص ${p}/604</span>
            <button type="button" class="btn btn-sm btn-primary" id="mushafNextPageBtn" ${p >= 604 ? 'disabled' : ''}>التالية ⏭</button>
          </div>
        </div>
      `;

      document.body.classList.toggle('mushaf-true-fullscreen', !!ui.mushafFullscreen);
      if (!ui.mushafFullscreen) document.body.classList.remove('mushaf-fs-hud-hidden');
      if (typeof requestWakeLock === 'function') requestWakeLock(true);

      const stopMushafAutoScroll = () => {
        if (ui.mushafAutoScrollId) {
          clearInterval(ui.mushafAutoScrollId);
          ui.mushafAutoScrollId = null;
        }
      };

      const setMushafFullscreen = (on) => {
        ui.mushafFullscreen = !!on;
        document.body.classList.toggle('mushaf-true-fullscreen', ui.mushafFullscreen);
        document.body.classList.toggle('mushaf-fs-hud-hidden', ui.mushafFullscreen);
        if (ui.mushafFullscreen) {
          if (document.documentElement.requestFullscreen) {
            try { document.documentElement.requestFullscreen().catch(() => {}); } catch {}
          }
          showToast('⛶ وضع ملء الشاشة — المس منتصف الصفحة لإظهار الأدوات، أو الأطراف للتقليب');
        } else {
          if (document.fullscreenElement && document.exitFullscreen) {
            try { document.exitFullscreen().catch(() => {}); } catch {}
          }
        }
      };
      window.v92ExitMushafFullscreenIfActive = () => {
        if (ui.mushafFullscreen) {
          stopMushafAutoScroll();
          setMushafFullscreen(false);
          return true;
        }
        return false;
      };

      const fsExitFab = document.getElementById('mushafFsExitFab');
      if (fsExitFab) fsExitFab.onclick = () => { stopMushafAutoScroll(); setMushafFullscreen(false); };

      document.getElementById('mushafFullScreenBtn').onclick = () => setMushafFullscreen(!ui.mushafFullscreen);
      document.getElementById('mushafToIndexBtn').onclick = () => {
        stopMushafAutoScroll();
        setMushafFullscreen(false);
        v7.mushafViewMode = 'index';
        v7.hifzMode = false;
        saveV7();
        window.v7RenderMushafView();
      };
      document.getElementById('mushafToggleToolsBtn').onclick = () => {
        ui.mushafToolsOpen = !ui.mushafToolsOpen;
        document.getElementById('mushafToolsDrawer').classList.toggle('open', ui.mushafToolsOpen);
        document.getElementById('mushafToggleToolsBtn').classList.toggle('btn-gold', ui.mushafToolsOpen);
      };
      document.getElementById('mushafReciterSel').onchange = (e) => { v7.mushafReciterId = e.target.value; saveV7(); };
      document.getElementById('mushafListenBtn').onclick = () => {
        const rec = findStationById(v7.mushafReciterId) || reciters[0];
        if (rec) playSurah(rec, v7.lastReadSurah || 1);
      };
      document.getElementById('mushafJumpPageBtn').onclick = () => {
        openMushafPage(Number(document.getElementById('mushafJumpPageInp').value || 1));
      };

      panel.querySelectorAll('[data-mbg]').forEach(btn => {
        btn.onclick = () => {
          v7.mushafBgTheme = btn.dataset.mbg;
          v7.warmPaper = (v7.mushafBgTheme === 'cream');
          saveV7();
          const cv = document.getElementById('mushafPageCanvas');
          cv.classList.remove('mushaf-bg-cream', 'mushaf-bg-night', 'mushaf-bg-white');
          cv.classList.add('mushaf-bg-' + v7.mushafBgTheme);
          panel.querySelectorAll('[data-mbg]').forEach(b => b.classList.remove('btn-gold', 'btn-primary', 'btn-blue'));
          btn.classList.add(v7.mushafBgTheme === 'cream' ? 'btn-gold' : (v7.mushafBgTheme === 'night' ? 'btn-primary' : 'btn-blue'));
        };
      });

      const brSlider = document.getElementById('mushafBrightSlider');
      if (brSlider) {
        brSlider.oninput = (e) => {
          v7.mushafBrightness = Number(e.target.value);
          saveV7();
          document.getElementById('mushafPageCanvas').style.filter = `brightness(${v7.mushafBrightness}%)`;
          document.getElementById('mushafBrightPct').textContent = v7.mushafBrightness + '%';
        };
      }

      document.getElementById('mushafAutoScrollBtn').onclick = () => {
        if (ui.mushafAutoScrollId) {
          stopMushafAutoScroll();
          document.getElementById('mushafAutoScrollBtn').classList.remove('btn-primary');
          showToast('تم إيقاف التمرير التلقائي');
        } else {
          ui.mushafAutoScrollId = setInterval(() => {
            window.scrollBy({ top: 1, behavior: 'auto' });
          }, 45);
          document.getElementById('mushafAutoScrollBtn').classList.add('btn-primary');
          showToast('⏬ تم تشغيل التمرير البطيء للقراءة المريحة');
        }
      };

      document.getElementById('mushafRainBtn').onclick = () => {
        if (typeof startAmbientSound !== 'function' || typeof ambientEngine === 'undefined') return;
        const next = ambientEngine.mode === 'rain' ? 'off' : 'rain';
        startAmbientSound(next);
        document.getElementById('mushafRainBtn').classList.toggle('btn-blue', next === 'rain');
        showToast(next === 'rain' ? '🌧️ تم تشغيل صوت المطر الهادئ للقراءة' : 'تم إيقاف صوت الخلفية');
      };
      document.getElementById('mushafHifzBtn').onclick = () => {
        v7.hifzMode = !v7.hifzMode;
        document.getElementById('mushafPageCanvas').classList.toggle('hifz-mode', v7.hifzMode);
        document.getElementById('mushafHifzBtn').classList.toggle('btn-gold', v7.hifzMode);
        showToast(v7.hifzMode ? '🧠 وضع اختبار الحفظ: اضغط على أي آية لكشفها' : 'تم العودة لوضع القراءة الصافية');
      };
      document.getElementById('mushafBookmarkPageBtn').onclick = () => {
        v7.lastReadPage = p;
        saveV7();
        showToast(`🔖 تم حفظ فاصل المصحف عند صفحة ${p}`);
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

      const flipToPage = (targetPg, dir) => {
        stopMushafAutoScroll();
        ui.mushafFlipDir = dir;
        openMushafPage(targetPg);
      };
      document.getElementById('mushafPrevPageBtn').onclick = () => { if (p > 1) flipToPage(p - 1, 'prev'); };
      document.getElementById('mushafNextPageBtn').onclick = () => { if (p < 604) flipToPage(p + 1, 'next'); };

      const openAyahTafsir = async (span) => {
        const sNum = Number(span.dataset.msurah);
        const sName = span.dataset.msname || SURAH_NAMES[sNum - 1] || '';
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

      const pageCanvas = document.getElementById('mushafPageCanvas');
      if (ui.mushafFlipDir) {
        pageCanvas.classList.add(ui.mushafFlipDir === 'next' ? 'flip-next' : 'flip-prev');
        ui.mushafFlipDir = null;
      }

      let sx = 0, sy = 0, longPressTimer = null, didLongPress = false, didSwipe = false;
      pageCanvas.addEventListener('pointerdown', (e) => {
        sx = e.clientX;
        sy = e.clientY;
        didLongPress = false;
        didSwipe = false;
        const span = e.target.closest('.ayah-clickable');
        if (span) {
          longPressTimer = setTimeout(() => {
            didLongPress = true;
            openAyahTafsir(span);
          }, 520);
        }
      });
      pageCanvas.addEventListener('pointermove', (e) => {
        if (Math.hypot(e.clientX - sx, e.clientY - sy) > 14) {
          clearTimeout(longPressTimer);
        }
      });
      pageCanvas.addEventListener('pointerup', (e) => {
        clearTimeout(longPressTimer);
        if (!sx) return;
        const dx = e.clientX - sx;
        const dy = e.clientY - sy;
        sx = 0; sy = 0;
        if (didLongPress) return;

        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          didSwipe = true;
          if (dx > 0 && p < 604) flipToPage(p + 1, 'next');
          else if (dx < 0 && p > 1) flipToPage(p - 1, 'prev');
        }
      });
      pageCanvas.addEventListener('pointercancel', () => clearTimeout(longPressTimer));

      pageCanvas.onclick = (e) => {
        if (didLongPress || didSwipe) { didLongPress = false; didSwipe = false; return; }
        const span = e.target.closest('.ayah-clickable');
        if (v7.hifzMode && span && !span.classList.contains('revealed')) {
          span.classList.add('revealed');
          return;
        }
        const rect = pageCanvas.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / Math.max(1, rect.width);
        if (relX < 0.26) {
          if (p < 604) flipToPage(p + 1, 'next');
        } else if (relX > 0.74) {
          if (p > 1) flipToPage(p - 1, 'prev');
        } else if (ui.mushafFullscreen) {
          document.body.classList.toggle('mushaf-fs-hud-hidden');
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
        }
      };

      if (ui.mushafPagesCache[p]) {
        const ayahs = ui.mushafPagesCache[p];
        const first = ayahs[0];
        if (first && first.surah && first.surah.number) {
          const sName = SURAH_NAMES[first.surah.number - 1] || '';
          const metaStrip = document.getElementById('mushafPageMetaStrip');
          if (metaStrip) metaStrip.innerHTML = `<span>📖 سورة ${escapeHtml(sName)}</span><span>الجزء ${first.juz || 1} • صفحة ${p} / 604</span>`;
        }
        pageCanvas.innerHTML = renderMushafAyahsHtml(ayahs) + `<div class="mushaf-page-footer-num">— صفحة ${p} من 604 —</div>`;
      } else {
        openMushafPage(p);
      }
      return;
    }

    const lastPg = v7.lastReadPage || 1;
    const lastNum = v7.lastReadSurah || 1;
    const lastName = SURAH_NAMES[lastNum - 1] || 'الفاتحة';
    const qNorm = normalizeArabic(ui.mushafSearch);
    const filtered = SURAH_NAMES.map((name, idx) => {
      const num = idx + 1;
      const [ayahCount, sType, sJuz] = SURAH_META[idx] || [0, 'مكية', 1];
      const startPg = SURAH_START_PAGES[idx] || 1;
      return { num, name, ayahCount, sType, sJuz, startPg };
    }).filter(s => {
      if (ui.mushafJuzFilter !== 'ALL' && s.sJuz !== Number(ui.mushafJuzFilter)) return false;
      if (qNorm && !normalizeArabic(s.name).includes(qNorm) && !String(s.num).includes(qNorm)) return false;
      return true;
    });

    sectionMeta.textContent = `${khatmahSet.size} / 114 سورة • صفحة ${lastPg}/604`;

    panel.innerHTML = `
      <div class="mushaf-continue-card">
        <div>
          <div style="font-size:12px; color:var(--accent); font-weight:800;">🔖 فاصل المصحف التلقائي</div>
          <div style="font-size:18px; font-weight:800; margin-top:2px;">صفحة ${lastPg} • سورة ${escapeHtml(lastName)}</div>
          <div style="font-size:12px; color:var(--text-secondary);">${v7.mushafOfflineFull ? '✅ المصحف كامل (604 صفحة) محفوظ بدون نت' : 'يمكنك تنزيل المصحف كاملاً للقراءة بدون نت'}</div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="mushafContinueBtn">📖 متابعة القراءة (ص ${lastPg})</button>
          <button type="button" class="btn btn-gold" id="mushafDownloadAllBtn">⬇️ حفظ المصحف بدون نت</button>
        </div>
      </div>

      <div class="v7-card">
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <input type="text" id="mushafIndexSearch" value="${escapeHtml(ui.mushafSearch)}" placeholder="ابحث باسم السورة، رقم الصفحة (1-604)، أو بكلمة من آية..." style="flex:1; min-width:190px; padding:9px 13px; border-radius:11px; border:1px solid var(--border); background:var(--bg-input); font-size:13.5px; outline:none;" />
          <button type="button" class="btn btn-sm btn-blue" id="mushafSearchVerseBtn">🔍 بحث في الآيات</button>
          <select id="mushafJuzSelect" style="padding:9px 11px; border-radius:11px; border:1px solid var(--border); background:var(--bg-input); font-size:13px; font-weight:700;">
            <option value="ALL">كل الأجزاء (1–30)</option>
            ${Array.from({ length: 30 }, (_, i) => `<option value="${i + 1}" ${String(ui.mushafJuzFilter) === String(i + 1) ? 'selected' : ''}>الجزء ${i + 1}</option>`).join('')}
          </select>
        </div>

        ${ui.mushafVerseSearching ? '<div style="text-align:center; padding:14px;">⏳ جاري البحث في آيات القرآن الكريم...</div>' : ''}
        ${Array.isArray(ui.mushafVerseHits) ? `
          <div style="display:flex; flex-direction:column; gap:8px; padding:8px; border-radius:14px; background:var(--bg-input); border:1px solid var(--border-active);">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:13px; color:var(--accent);">نتائج البحث في الآيات (${ui.mushafVerseHits.length}):</strong>
              <button type="button" class="btn btn-sm" id="mushafClearHitsBtn">✕</button>
            </div>
            ${ui.mushafVerseHits.length === 0
              ? '<div style="font-size:12.5px; color:var(--text-secondary);">لم يتم العثور على آيات مطابقة.</div>'
              : ui.mushafVerseHits.map(h => `
                  <div class="audit-item" style="cursor:pointer;" data-jump-pg="${h.page}" data-jump-surah="${h.surahNum}">
                    <div class="audit-item-info">
                      <div class="audit-item-name" style="font-family:Amiri,serif; font-size:17px; white-space:normal;">﴿ ${escapeHtml(h.text)} ﴾</div>
                      <div class="audit-item-meta">سورة ${escapeHtml(h.surahName)} • آية ${h.ayahNum} • صفحة ${h.page}</div>
                    </div>
                    <span class="btn btn-sm btn-primary">فتح ◀</span>
                  </div>
                `).join('')
            }
          </div>
        ` : ''}

        <div class="mushaf-surah-list">
          ${filtered.map(s => `
            <div class="mushaf-surah-tile ${khatmahSet.has(s.num) ? 'read-done' : ''}" data-open-surah="${s.num}">
              <div style="display:flex; align-items:center; gap:10px; min-width:0;">
                <span class="mushaf-num-badge">${s.num}</span>
                <div style="min-width:0;">
                  <div style="font-weight:800; font-size:14.5px;">سورة ${escapeHtml(s.name)}</div>
                  <div style="font-size:11.5px; color:var(--text-secondary);">${s.sType} • ${s.ayahCount} آية • ص ${s.startPg}</div>
                </div>
              </div>
              <span style="font-size:13px; font-weight:800; color:var(--accent);">${khatmahSet.has(s.num) ? '✅' : 'ص ' + s.startPg}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    document.getElementById('mushafContinueBtn').onclick = () => openMushafPage(lastPg);
    document.getElementById('mushafDownloadAllBtn').onclick = downloadFullMushafOffline;
    document.getElementById('mushafIndexSearch').oninput = (e) => {
      ui.mushafSearch = e.target.value;
      window.v7RenderMushafView();
    };
    document.getElementById('mushafIndexSearch').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const numVal = Number(ui.mushafSearch.trim());
        if (numVal >= 1 && numVal <= 604) openMushafPage(numVal);
        else searchQuranVerses(ui.mushafSearch);
      }
    });
    document.getElementById('mushafSearchVerseBtn').onclick = () => searchQuranVerses(ui.mushafSearch);
    const clrHits = document.getElementById('mushafClearHitsBtn');
    if (clrHits) clrHits.onclick = () => { ui.mushafVerseHits = null; window.v7RenderMushafView(); };
    panel.querySelectorAll('[data-jump-pg]').forEach(el => {
      el.onclick = () => {
        v7.lastReadSurah = Number(el.dataset.jumpSurah) || 1;
        openMushafPage(Number(el.dataset.jumpPg) || 1);
      };
    });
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

    // Pick best available mode cleanly (never show a broken black iframe!)
    if (ui.haramainMode === 'hls' && !ch.hls) {
      ui.haramainMode = ch.ytEmbed ? 'youtube' : 'audio';
    } else if (ui.haramainMode === 'youtube' && !ch.ytEmbed) {
      ui.haramainMode = ch.hls ? 'hls' : 'audio';
    }
    syncHaramainModeButtons();

    if (ui.haramainMode === 'audio') {
      playStation({ id: 'haram-' + ch.id, name: ch.name + ' (صوت مباشر)', url: ch.audioUrl, group: 'إذاعات القرآن الكريم' });
      stage.innerHTML = `<div style="text-align:center; padding:24px; color:var(--text-primary);"><div style="font-size:44px;">${ch.icon}</div><div style="font-weight:800; font-size:16px; margin-top:8px;">${escapeHtml(ch.name)}</div><div style="font-size:12.5px; color:var(--text-secondary); margin-top:5px;">يعمل الآن بث صوتي مستقر بدون تقطيع 🔊<br/>يمكنك إضافة رابط فيديو HLS أو يوتيوب من زر «⚙️ تعديل الرابط» بالأسفل</div></div>`;
      if (stLabel) stLabel.textContent = `🔊 بث صوتي مستقر — ${ch.name}`;
      return;
    }

    if (ui.haramainMode === 'youtube') {
      if (state.isPlaying) pauseAudio('توقف تلقائياً لتشغيل البث المرئي', false);
      if (window.v8ShowMiniPlayer) window.v8ShowMiniPlayer(false);
      stage.innerHTML = `<iframe src="${ch.ytEmbed}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen playsinline referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
      if (stLabel) stLabel.textContent = `▶️ يوتيوب مباشر — ${ch.name} (اضغط ▶ داخل الفيديو إذا لم يبدأ تلقائياً)`;
      return;
    }

    // Hardened HLS Live Video with 30s buffer, auto-recovery & 12s mobile patience
    if (state.isPlaying) pauseAudio('توقف تلقائياً لتشغيل البث المرئي', false);
    if (window.v8ShowMiniPlayer) window.v8ShowMiniPlayer(false);
    stage.innerHTML = `<video id="haramainVideoEl" controls playsinline autoplay style="width:100%; height:100%;"></video>`;
    const vid = document.getElementById('haramainVideoEl');
    if (stLabel) stLabel.textContent = `⏳ جاري الاتصال بالبث المباشر (${ch.name})...`;

    let started = false;
    const fallbackSmart = () => {
      if (started) return;
      started = true;
      clearTimeout(ui.haramainFallbackTimer);
      ui.haramainMode = ch.ytEmbed ? 'youtube' : 'audio';
      syncHaramainModeButtons();
      startHaramainPlayer();
    };

    ui.haramainFallbackTimer = setTimeout(() => {
      if (!started) fallbackSmart();
    }, 12000);

    if (window.Hls && Hls.isSupported() && window.v91CreateHls) {
      ui.haramainHls = window.v91CreateHls(
        vid,
        ch.hls,
        () => {
          started = true;
          clearTimeout(ui.haramainFallbackTimer);
          vid.play().catch(() => {});
          if (stLabel) stLabel.textContent = `🟢 بث مباشر شغال ومستقر (HLS) — ${ch.name}`;
        },
        () => fallbackSmart()
      );
    } else if (vid.canPlayType('application/vnd.apple.mpegurl')) {
      vid.src = ch.hls;
      vid.addEventListener('loadedmetadata', () => {
        started = true;
        clearTimeout(ui.haramainFallbackTimer);
        if (stLabel) stLabel.textContent = `🟢 بث مباشر شغال — ${ch.name}`;
      }, { once: true });
      vid.play().catch(fallbackSmart);
    } else {
      fallbackSmart();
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

  async function loadNearbyMosques(radiusM = 2500, forceRefresh = false) {
    let lat = 18.2164, lng = 42.5053;
    if (state.prayerCfg.cityVal === 'GPS' && state.prayerCfg.gpsCoords) {
      lat = state.prayerCfg.gpsCoords.lat; lng = state.prayerCfg.gpsCoords.lng;
    } else if (typeof CITY_COORDS !== 'undefined' && CITY_COORDS[state.prayerCfg.cityVal]) {
      lat = CITY_COORDS[state.prayerCfg.cityVal].lat; lng = CITY_COORDS[state.prayerCfg.cityVal].lng;
    }

    const cacheKey = `younis_mosques_v92_${lat.toFixed(2)}_${lng.toFixed(2)}_${radiusM}`;
    if (!forceRefresh) {
      const cached = loadJSON(cacheKey, null);
      if (cached && cached.list && cached.list.length && (Date.now() - cached.ts) < 14 * 86400000) {
        ui.mosquesList = cached.list;
        ui.mosquesRadius = radiusM;
        ui.mosquesFromCache = true;
        ui.mosquesLoading = false;
        window.v7RenderWorshipView();
        return;
      }
    }

    ui.mosquesLoading = true;
    ui.mosquesFromCache = false;
    ui.mosquesRadius = radiusM;
    window.v7RenderWorshipView();

    const q = `[out:json][timeout:6];nwr["amenity"="place_of_worship"]["religion"="muslim"](around:${radiusM},${lat},${lng});out center 18;`;
    const mirrors = [
      'https://overpass.kumi.systems/api/interpreter?data=' + encodeURIComponent(q),
      'https://overpass-api.de/api/interpreter?data=' + encodeURIComponent(q),
      'https://lz4.overpass-api.de/api/interpreter?data=' + encodeURIComponent(q)
    ];

    const fetchWithTimeout = (url) => new Promise((resolve, reject) => {
      const ctrl = new AbortController();
      const tid = setTimeout(() => { ctrl.abort(); reject(new Error('timeout')); }, 6500);
      fetch(url, { signal: ctrl.signal })
        .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(json => { clearTimeout(tid); resolve(json); })
        .catch(err => { clearTimeout(tid); reject(err); });
    });

    try {
      const json = await Promise.any(mirrors.map(fetchWithTimeout));
      const R = 6371000;
      const toRad = d => d * Math.PI / 180;
      const list = (json.elements || []).map(el => {
        const elLat = el.lat || (el.center && el.center.lat);
        const elLng = el.lon || (el.center && el.center.lon);
        const name = (el.tags && (el.tags['name:ar'] || el.tags.name)) || 'مسجد قريب';
        const dLat = toRad(elLat - lat), dLon = toRad(elLng - lng);
        const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat)) * Math.cos(toRad(elLat)) * Math.sin(dLon / 2) ** 2;
        const distM = Math.round(2 * R * Math.asin(Math.sqrt(a)));
        return { name, lat: elLat, lng: elLng, distM };
      }).filter(m => m.lat && m.lng).sort((a, b) => a.distM - b.distM).slice(0, 12);

      ui.mosquesList = list;
      if (list.length) saveJSON(cacheKey, { ts: Date.now(), list });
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
      { id: 'awrad', label: '📋 الأوراد' },
      { id: 'haramain', label: '📺 البث المباشر' },
      { id: 'fasting', label: '🌙 الصيام' },
      { id: 'zakat', label: '💰 الزكاة' },
      { id: 'duas', label: '💌 أدعيتي' },
      { id: 'mosques', label: '📍 المساجد' },
      { id: 'qibla_shortcut', label: '🧭 القبلة' }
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
              <button type="button" class="btn btn-sm btn-primary" id="haramainStartBtn">🔄 تشغيل / إعادة اتصال</button>
              <button type="button" class="btn btn-sm btn-danger" id="haramainStopBtn">⏹ إيقاف</button>
              <button type="button" class="btn btn-sm" id="haramainEditUrlBtn">⚙️ تعديل الرابط</button>
              <a class="btn btn-sm btn-blue" id="haramainOpenYtLink" href="${escapeHtml(activeCh.ytWatch || 'https://www.youtube.com')}" target="_blank" rel="noopener" style="text-decoration:none;">↗️ يوتيوب</a>
            </div>
            <div style="display:flex; gap:5px; flex-wrap:wrap; align-items:center;">
              <button type="button" class="btn btn-sm ${ui.haramainRecType === 'video' ? 'btn-gold' : ''}" id="hRecTypeVid">فيديو</button>
              <button type="button" class="btn btn-sm ${ui.haramainRecType === 'audio' ? 'btn-gold' : ''}" id="hRecTypeAud">صوت</button>
              <button type="button" class="btn btn-sm btn-danger" id="haramainRecBtn">🔴 تسجيل</button>
            </div>
          </div>

          <div class="livetv-editor-box" id="haramainUrlEditorBox">
            <strong style="font-size:13px; color:var(--accent);">⚙️ تعديل روابط بث قناة: ${escapeHtml(activeCh.name)}</strong>
            <input type="url" id="haramainCustomHlsInp" dir="ltr" value="${escapeHtml(activeCh.hls || '')}" placeholder="رابط بث مباشر HLS (.m3u8)..." style="padding:8px 10px; border-radius:9px; border:1px solid var(--border); background:var(--bg-card); font-size:12.5px;" />
            <input type="text" id="haramainCustomYtInp" dir="ltr" value="${escapeHtml(activeCh.ytEmbed || activeCh.ytChannelId || '')}" placeholder="رابط بث يوتيوب مباشر أو معرّف القناة (UC...)..." style="padding:8px 10px; border-radius:9px; border:1px solid var(--border); background:var(--bg-card); font-size:12.5px;" />
            <div style="display:flex; gap:7px; justify-content:flex-end;">
              <button type="button" class="btn btn-sm btn-danger" id="haramainResetUrlBtn">↺ افتراضي</button>
              <button type="button" class="btn btn-sm btn-primary" id="haramainSaveUrlBtn">💾 حفظ وتشغيل</button>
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
              <a class="btn btn-sm btn-primary" href="https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B3%D8%AC%D8%AF" target="_blank" rel="noopener" style="text-decoration:none;">🗺️ خرائط جوجل فوراً</a>
              <button type="button" class="btn btn-sm btn-blue" id="v7FindMosquesBtn">⚡ بحث سريع (2.5 كم)</button>
              <button type="button" class="btn btn-sm" id="v7FindMosquesWideBtn">🔭 توسيع (5 كم)</button>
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

    if (window.v91CenterActiveTab) window.v91CenterActiveTab('worshipSubPills');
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
      const editBtn = document.getElementById('haramainEditUrlBtn');
      const editBox = document.getElementById('haramainUrlEditorBox');
      if (editBtn && editBox) editBtn.onclick = () => editBox.classList.toggle('open');
      const saveUrlBtn = document.getElementById('haramainSaveUrlBtn');
      if (saveUrlBtn) {
        saveUrlBtn.onclick = () => {
          const hlsVal = (document.getElementById('haramainCustomHlsInp').value || '').trim();
          const ytRaw = (document.getElementById('haramainCustomYtInp').value || '').trim();
          const map = loadJSON('younis_v91_livetv_custom', {});
          map[ui.haramainActive] = { hls: hlsVal, ytEmbed: buildYoutubeEmbedFromInput(ytRaw) };
          saveJSON('younis_v91_livetv_custom', map);
          if (hlsVal) ui.haramainMode = 'hls';
          else if (ytRaw) ui.haramainMode = 'youtube';
          showToast('✅ تم حفظ رابط البث المخصص للقناة');
          window.v7RenderWorshipView();
          setTimeout(startHaramainPlayer, 100);
        };
      }
      const resetUrlBtn = document.getElementById('haramainResetUrlBtn');
      if (resetUrlBtn) {
        resetUrlBtn.onclick = () => {
          const map = loadJSON('younis_v91_livetv_custom', {});
          delete map[ui.haramainActive];
          saveJSON('younis_v91_livetv_custom', map);
          showToast('↺ تمت استعادة الرابط الافتراضي');
          window.v7RenderWorshipView();
          setTimeout(startHaramainPlayer, 100);
        };
      }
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
      document.getElementById('v7FindMosquesBtn').onclick = () => loadNearbyMosques(2500, true);
      const wideBtn = document.getElementById('v7FindMosquesWideBtn');
      if (wideBtn) wideBtn.onclick = () => loadNearbyMosques(5000, true);
    }
  };

  // ==================== 4. Comprehensive Islamic Library & Salaf Encyclopedia (v9.0) ====================
  ui.raqaiqLimit = 25;
  ui.hadithLimit = 25;

  function toggleLibraryFavorite(itemId) {
    v7.savedLibraryIds = v7.savedLibraryIds || [];
    const idx = v7.savedLibraryIds.indexOf(itemId);
    if (idx >= 0) {
      v7.savedLibraryIds.splice(idx, 1);
      showToast('تمت الإزالة من فوائدي المحفوظة');
    } else {
      v7.savedLibraryIds.unshift(itemId);
      showToast('⭐ تم الحفظ في فوائدي المحفوظة');
    }
    saveV7();
    window.v7RenderLibraryView();
  }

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
      const raw = json.hadiths || [];
      ui.hadithLoadedBooks[bookMeta.id] = raw
        .filter(h => h.text && h.text.trim().length > 8)
        .map(h => ({
          id: `${bookMeta.id}-${h.hadithnumber}`,
          book: bookMeta.id,
          bookAr: bookMeta.name.replace(' (كاملاً)', ''),
          num: h.hadithnumber,
          grade: bookMeta.defaultGrade,
          gradeKey: bookMeta.gradeKey,
          narrator: bookMeta.name.replace(' (كاملاً)', ''),
          text: h.text.trim()
        }));
      if (!v7.downloadedBooks.includes(bookMeta.id)) {
        v7.downloadedBooks.push(bookMeta.id);
        saveV7();
      }
      ui.hadithBook = bookMeta.id;
      ui.hadithLimit = 25;
      showToast(`✅ تم حفظ "${bookMeta.name}" (${ui.hadithLoadedBooks[bookMeta.id].length} حديث) بدون إنترنت`);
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
        ui.hadithLoadedBooks[bookId] = (json.hadiths || [])
          .filter(h => h.text && h.text.trim().length > 8)
          .map(h => ({
            id: `${meta.id}-${h.hadithnumber}`,
            book: meta.id,
            bookAr: meta.name.replace(' (كاملاً)', ''),
            num: h.hadithnumber,
            grade: meta.defaultGrade,
            gradeKey: meta.gradeKey,
            narrator: meta.name.replace(' (كاملاً)', ''),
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
    const savedSet = new Set(v7.savedLibraryIds || []);

    const subPills = [
      { id: 'raqaiq', label: `💎 كلام السلف (${RAQAIQ_QUOTES.length})` },
      { id: 'sunnah', label: '📜 السنة والمتون' },
      { id: 'saved', label: `⭐ فوائدي (${savedSet.size})` },
      { id: 'stats', label: '📊 الإحصائيات' }
    ];

    let bodyHtml = '';

    if (v7.librarySubTab === 'raqaiq') {
      const cats = [
        'الكل', 'الوقت والعمر', 'الإخلاص والنية', 'التوبة والإنابة', 'الزهد والرضا',
        'الخوف والرجاء', 'العلم والعمل', 'القرآن وتدبّره', 'الصبر والابتلاء',
        'برّ الوالدين وحسن الخلق', 'قيام الليل والمناجاة'
      ];
      const qn = normalizeArabic(ui.raqaiqSearch);
      const list = RAQAIQ_QUOTES.filter(r => {
        if (ui.raqaiqCat !== 'الكل' && r.cat !== ui.raqaiqCat) return false;
        if (qn && !normalizeArabic(r.text + ' ' + r.author + ' ' + r.src).includes(qn)) return false;
        return true;
      });
      const shown = list.slice(0, ui.raqaiqLimit || 25);
      sectionMeta.textContent = `${list.length} أثر وموعظة`;

      bodyHtml = `
        <div class="v7-card">
          <div class="myday-card-head">
            <div>
              <div class="myday-card-title">💎 موسوعة الرقائق من كلام السلف (${RAQAIQ_QUOTES.length} أثراً)</div>
              <div style="font-size:12.5px; color:var(--text-secondary);">آثار ومواعظ موثّقة من كلام الصحابة والتابعين والأئمة — مع الحفظ والمشاركة المباشرة.</div>
            </div>
            <button type="button" class="btn btn-sm btn-gold" id="v9RandomSalafBtn">🎲 أثر عشوائي</button>
          </div>

          <input type="text" id="v7RaqaiqSearch" value="${escapeHtml(ui.raqaiqSearch)}" placeholder="ابحث بكلمة أو باسم الإمام (عمر، الحسن البصري، ابن القيم، الشافعي...)..." style="padding:9px 13px; border-radius:11px; border:1px solid var(--border); background:var(--bg-input); font-size:13.5px; outline:none;" />

          <div class="chip-row" style="margin-bottom:0;">
            ${cats.map(c => `<button type="button" class="chip ${ui.raqaiqCat === c ? 'active' : ''}" data-rcat="${c}">${c}</button>`).join('')}
          </div>

          <div style="display:flex; flex-direction:column; gap:10px;">
            ${shown.map(r => {
              const isSaved = savedSet.has(r.id);
              return `
                <div class="quote-card">
                  <div class="quote-author-row">
                    <span class="quote-author">${escapeHtml(r.author)}</span>
                    <div style="display:flex; align-items:center; gap:6px;">
                      <span class="pill">${escapeHtml(r.cat)}</span>
                      <button type="button" class="btn btn-sm v9-lib-fav" data-favid="${r.id}" title="حفظ في فوائدي">${isSaved ? '⭐' : '☆'}</button>
                    </div>
                  </div>
                  <div class="quote-text">«${escapeHtml(r.text)}»</div>
                  <div class="quote-source">المصدر: ${escapeHtml(r.src)}</div>
                  <div style="display:flex; gap:7px; flex-wrap:wrap;">
                    <button type="button" class="btn btn-sm v7-rq-copy" data-rqid="${r.id}">📋 نسخ</button>
                    <button type="button" class="btn btn-sm btn-primary v7-rq-png" data-rqid="${r.id}">📤 مشاركة</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          ${shown.length < list.length ? `
            <button type="button" class="btn btn-primary" id="v9LoadMoreRaqaiqBtn">عرض المزيد (${shown.length} من ${list.length}) ⌄</button>
          ` : ''}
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
      });
      const shown = filtered.slice(0, ui.hadithLimit || 25);

      sectionMeta.textContent = `${filtered.length} مادة • الكتب المحفوظة: ${4 + (v7.downloadedBooks || []).length}`;

      bodyHtml = `
        <div class="v7-card">
          <div class="myday-card-head">
            <div>
              <div class="myday-card-title">📜 المكتبة الإسلامية الشاملة والسنة النبوية</div>
              <div style="font-size:12.5px; color:var(--text-secondary);">الأربعون النووية كاملة (42)، القدسية، مختارات رياض الصالحين، والمتون جاهزة بدون نت — ويمكنك تنزيل الكتب التسعة كاملة.</div>
            </div>
            <span class="pill">💾 محفوظ: ${4 + (v7.downloadedBooks || []).length} / 12</span>
          </div>

          <input type="text" id="v7HadithSearch" value="${escapeHtml(ui.hadithSearch)}" placeholder="ابحث بنص الحديث أو الراوي أو اسم الكتاب..." style="padding:9px 13px; border-radius:11px; border:1px solid var(--border); background:var(--bg-input); font-size:13.5px; outline:none;" />

          <div class="chip-row" style="margin-bottom:0;">
            ${[
              ['ALL', 'كل الدرجات'],
              ['muttafaq', '🟡 متفق عليه'],
              ['sahih', '🟢 صحيح'],
              ['hasan', '🔵 حسن']
            ].map(([k, l]) => `<button type="button" class="chip ${ui.hadithGrade === k ? 'active' : ''}" data-hgrade="${k}">${l}</button>`).join('')}
          </div>

          <div style="font-size:12px; font-weight:800; color:var(--text-secondary);">اختر الكتاب أو حمّله بالكامل للاستخدام بدون نت:</div>
          <div class="chip-row" style="margin-bottom:0;">
            <button type="button" class="chip ${ui.hadithBook === 'ALL' ? 'active' : ''}" data-hbook="ALL">كل الكتب المحفوظة (${allHadiths.length})</button>
            <button type="button" class="chip ${ui.hadithBook === 'nawawi' ? 'active' : ''}" data-hbook="nawawi">✅ الأربعون النووية (42)</button>
            <button type="button" class="chip ${ui.hadithBook === 'qudsi' ? 'active' : ''}" data-hbook="qudsi">✅ الأحاديث القدسية</button>
            <button type="button" class="chip ${ui.hadithBook === 'riyad_offline' ? 'active' : ''}" data-hbook="riyad_offline">✅ مختارات رياض الصالحين</button>
            <button type="button" class="chip ${ui.hadithBook === 'mutun' ? 'active' : ''}" data-hbook="mutun">✅ متون ورسائل نافعة</button>
            ${ONLINE_HADITH_BOOKS.map(b => {
              const saved = (v7.downloadedBooks || []).includes(b.id);
              const loading = ui.hadithDownloading === b.id;
              return `<button type="button" class="chip ${ui.hadithBook === b.id ? 'active' : ''}" data-hbook-dl="${b.id}">
                ${loading ? '⏳ ' : (saved ? '💾 ' : '⬇️ ')}${b.name}
              </button>`;
            }).join('')}
          </div>

          <div style="display:flex; flex-direction:column; gap:10px;">
            ${shown.map(h => {
              const isSaved = savedSet.has(h.id);
              return `
                <div class="quote-card">
                  <div class="quote-author-row">
                    <span class="quote-author">${escapeHtml(h.bookAr)} • #${h.num}</span>
                    <div style="display:flex; align-items:center; gap:6px;">
                      <span class="grade-dot grade-${h.gradeKey}">${escapeHtml(h.grade)}</span>
                      <button type="button" class="btn btn-sm v9-lib-fav" data-favid="${h.id}" title="حفظ في فوائدي">${isSaved ? '⭐' : '☆'}</button>
                    </div>
                  </div>
                  <div class="quote-text" style="font-size:18.5px;">«${escapeHtml(h.text)}»</div>
                  <div class="quote-source">الراوي / المصدر: ${escapeHtml(h.narrator)}</div>
                  <div style="display:flex; gap:7px; flex-wrap:wrap;">
                    <button type="button" class="btn btn-sm btn-primary v7-hd-share" data-hdid="${escapeHtml(h.id)}">📤 مشاركة</button>
                    <button type="button" class="btn btn-sm v7-hd-copy" data-hdtxt="${escapeHtml(h.text + ' — [' + h.bookAr + ']')}">📋 نسخ</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          ${shown.length < filtered.length ? `
            <button type="button" class="btn btn-primary" id="v9LoadMoreHadithBtn">عرض المزيد (${shown.length} من ${filtered.length}) ⌄</button>
          ` : ''}
        </div>
      `;
    } else if (v7.librarySubTab === 'saved') {
      const allHadiths = [...BUILTIN_HADITHS, ...Object.values(ui.hadithLoadedBooks).flat()];
      const savedItems = [];
      (v7.savedLibraryIds || []).forEach(id => {
        const rq = RAQAIQ_QUOTES.find(x => x.id === id);
        if (rq) {
          savedItems.push({ id: rq.id, title: rq.author, badge: rq.cat, text: rq.text, sub: rq.src });
          return;
        }
        const hd = allHadiths.find(x => x.id === id);
        if (hd) {
          savedItems.push({ id: hd.id, title: `${hd.bookAr} • #${hd.num}`, badge: hd.grade, text: hd.text, sub: hd.narrator });
        }
      });
      sectionMeta.textContent = `${savedItems.length} فائدة محفوظة`;

      bodyHtml = `
        <div class="v7-card">
          <div class="myday-card-title">⭐ فوائدي المحفوظة</div>
          <div style="font-size:12.5px; color:var(--text-secondary);">كل ما أعجبك من الأحاديث النبوية وكلام السلف في مكان واحد للرجوع إليه أو مشاركته.</div>
          ${savedItems.length === 0
            ? '<div class="empty-state" style="padding:24px;">لم تحفظ أي حديث أو أثر بعد — اضغط على علامة النجمة ☆ بجانب أي بطاقة لحفظها هنا.</div>'
            : `<div style="display:flex; flex-direction:column; gap:10px;">
                ${savedItems.map(it => `
                  <div class="quote-card">
                    <div class="quote-author-row">
                      <span class="quote-author">${escapeHtml(it.title)}</span>
                      <div style="display:flex; align-items:center; gap:6px;">
                        <span class="pill">${escapeHtml(it.badge)}</span>
                        <button type="button" class="btn btn-sm btn-danger v9-lib-fav" data-favid="${it.id}" title="إزالة">✕</button>
                      </div>
                    </div>
                    <div class="quote-text" style="font-size:18.5px;">«${escapeHtml(it.text)}»</div>
                    <div class="quote-source">${escapeHtml(it.sub)}</div>
                    <div style="display:flex; gap:7px;">
                      <button type="button" class="btn btn-sm v7-hd-copy" data-hdtxt="${escapeHtml('«' + it.text + '» — ' + it.title)}">📋 نسخ</button>
                      <button type="button" class="btn btn-sm btn-primary v9-saved-share" data-sid="${it.id}">📤 مشاركة</button>
                    </div>
                  </div>
                `).join('')}
              </div>`
          }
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

    if (window.v91CenterActiveTab) window.v91CenterActiveTab('librarySubPills');
    panel.querySelectorAll('#librarySubPills [data-ltab]').forEach(btn => {
      btn.onclick = () => { v7.librarySubTab = btn.dataset.ltab; saveV7(); window.v7RenderLibraryView(); };
    });
    panel.querySelectorAll('.v9-lib-fav').forEach(btn => {
      btn.onclick = () => toggleLibraryFavorite(btn.dataset.favid);
    });

    if (v7.librarySubTab === 'raqaiq') {
      document.getElementById('v7RaqaiqSearch').oninput = (e) => { ui.raqaiqSearch = e.target.value; ui.raqaiqLimit = 25; window.v7RenderLibraryView(); };
      const rndBtn = document.getElementById('v9RandomSalafBtn');
      if (rndBtn) {
        rndBtn.onclick = () => {
          const item = RAQAIQ_QUOTES[Math.floor(Math.random() * RAQAIQ_QUOTES.length)];
          if (item && window.v8OpenShareSheet) {
            window.v8OpenShareSheet({
              header: `💎 ${item.author}`,
              body: `«${item.text}»`,
              footer: `موسوعة الرقائق (${item.src}) — يونس راديو`,
              plainText: `«${item.text}»\n— ${item.author} (${item.src})\n📻 يونس راديو`,
              filename: `raqaiq-${item.id}.png`
            });
          }
        };
      }
      const moreRq = document.getElementById('v9LoadMoreRaqaiqBtn');
      if (moreRq) moreRq.onclick = () => { ui.raqaiqLimit = (ui.raqaiqLimit || 25) + 25; window.v7RenderLibraryView(); };

      panel.querySelectorAll('[data-rcat]').forEach(btn => {
        btn.onclick = () => { ui.raqaiqCat = btn.dataset.rcat; ui.raqaiqLimit = 25; window.v7RenderLibraryView(); };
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
          if (item && window.v8OpenShareSheet) {
            window.v8OpenShareSheet({
              header: `💎 ${item.author}`,
              body: `«${item.text}»`,
              footer: `موسوعة الرقائق (${item.src}) — يونس راديو`,
              plainText: `«${item.text}»\n— ${item.author} (${item.src})\n📻 يونس راديو`,
              filename: `raqaiq-${item.id}.png`
            });
          }
        };
      });
    } else if (v7.librarySubTab === 'sunnah') {
      document.getElementById('v7HadithSearch').oninput = (e) => { ui.hadithSearch = e.target.value; ui.hadithLimit = 25; window.v7RenderLibraryView(); };
      const moreHd = document.getElementById('v9LoadMoreHadithBtn');
      if (moreHd) moreHd.onclick = () => { ui.hadithLimit = (ui.hadithLimit || 25) + 25; window.v7RenderLibraryView(); };

      panel.querySelectorAll('[data-hgrade]').forEach(btn => {
        btn.onclick = () => { ui.hadithGrade = btn.dataset.hgrade; ui.hadithLimit = 25; window.v7RenderLibraryView(); };
      });
      panel.querySelectorAll('[data-hbook]').forEach(btn => {
        btn.onclick = () => { ui.hadithBook = btn.dataset.hbook; ui.hadithLimit = 25; window.v7RenderLibraryView(); };
      });
      panel.querySelectorAll('[data-hbook-dl]').forEach(btn => {
        btn.onclick = async () => {
          const bId = btn.dataset.hbookDl;
          const meta = ONLINE_HADITH_BOOKS.find(x => x.id === bId);
          if (!meta) return;
          if ((v7.downloadedBooks || []).includes(bId)) {
            await ensureBookLoadedFromCache(bId);
            ui.hadithBook = bId;
            ui.hadithLimit = 25;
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
          if (h && window.v8OpenShareSheet) {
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
    } else if (v7.librarySubTab === 'saved') {
      panel.querySelectorAll('.v7-hd-copy').forEach(btn => {
        btn.onclick = async () => {
          try { await navigator.clipboard.writeText(btn.dataset.hdtxt); } catch {}
          showToast('تم النسخ 📋');
        };
      });
      panel.querySelectorAll('.v9-saved-share').forEach(btn => {
        btn.onclick = () => {
          const id = btn.dataset.sid;
          const rq = RAQAIQ_QUOTES.find(x => x.id === id);
          if (rq && window.v8OpenShareSheet) {
            window.v8OpenShareSheet({
              header: `💎 ${rq.author}`,
              body: `«${rq.text}»`,
              footer: `${rq.src} — يونس راديو`,
              plainText: `«${rq.text}»\n— ${rq.author} (${rq.src})\n📻 يونس راديو`,
              filename: `saved-${rq.id}.png`
            });
            return;
          }
          const allH = [...BUILTIN_HADITHS, ...Object.values(ui.hadithLoadedBooks).flat()];
          const h = allH.find(x => x.id === id);
          if (h && window.v8OpenShareSheet) {
            window.v8OpenShareSheet({
              header: `📜 ${h.bookAr} • #${h.num}`,
              body: `«${h.text}»`,
              footer: `${h.narrator} — يونس راديو`,
              plainText: `«${h.text}»\n— ${h.narrator} [${h.bookAr}]\n📻 يونس راديو`,
              filename: `saved-${h.id}.png`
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

  // v9.0 Exports for Calm Home Screen & Navigation (604-Page Mushaf Bookmark)
  window.v8GetLastMushafInfo = function v8GetLastMushafInfo() {
    const num = v7.lastReadSurah || 1;
    const page = v7.lastReadPage || 1;
    return { num, page, name: SURAH_NAMES[num - 1] || 'الفاتحة' };
  };
  window.v8OpenLastMushaf = function v8OpenLastMushaf() {
    v7.mushafViewMode = 'pages';
    v7.hifzMode = false;
    switchCategory('MUSHAF');
    openMushafPage(v7.lastReadPage || 1);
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
