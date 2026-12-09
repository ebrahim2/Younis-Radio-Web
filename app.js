// يونس راديو — المنطق البرمجي الرئيسي (الإصدار v8.0 — Fixed Podcasts + Embedded Logo + 105 Azkar)
'use strict';

const APP_VERSION = 'v9.2';

const STORAGE_KEYS = {
  FAVS: 'arab_radio_favs_v2',
  CUSTOM: 'arab_radio_custom_v2',
  VOL: 'arab_radio_vol_v2',
  THEME: 'arab_radio_theme_v2',
  PRAYER_CFG: 'arab_radio_prayer_v2',
  RECENT: 'younis_radio_recent_v2',
  LAST_PLAYED: 'younis_radio_last_v2',
  SURAH_POS: 'younis_radio_surah_pos_v2',
  STATS: 'younis_radio_stats_v2',
  TASBIH: 'younis_radio_tasbih_v2',
  QURAN_FONT: 'younis_radio_qfont_v2',
  HIDDEN_IDS: 'younis_radio_hidden_v21',
  URL_OVERRIDES: 'younis_radio_overrides_v21'
};

const RADIO_API_MIRRORS = [
  'https://de1.api.radio-browser.info',
  'https://at1.api.radio-browser.info',
  'https://fi1.api.radio-browser.info'
];

const MUEZZIN_OPTIONS = {
  makkah: { label: '🕋 أذان الحرم المكي', urls: ['https://cdn.aladhan.com/audio/adhans/a1.mp3', 'https://www.islamcan.com/audio/adhan/azan1.mp3'] },
  madinah: { label: '🕌 أذان المسجد النبوي', urls: ['https://cdn.aladhan.com/audio/adhans/a2.mp3', 'https://www.islamcan.com/audio/adhan/azan2.mp3'] },
  aqsa: { label: '🇵🇸 أذان المسجد الأقصى', urls: ['https://cdn.aladhan.com/audio/adhans/a3.mp3', 'https://www.islamcan.com/audio/adhan/azan3.mp3'] },
  refaat: { label: '🎙️ أذان الشيخ محمد رفعت', urls: ['https://www.islamcan.com/audio/adhan/azan12.mp3', 'https://cdn.aladhan.com/audio/adhans/a1.mp3'] },
  chime: { label: '🔔 نغمة تنبيه هادئة فقط', urls: [] }
};
const ADHAN_AUDIO_URLS = MUEZZIN_OPTIONS.makkah.urls;

const CATEGORY_META = [
  { id: 'HOME', label: 'الرئيسية', short: 'الرئيسية', icon: '🏠', styleClass: '' },
  { id: 'ALL', label: 'الراديو والبث المباشر', short: 'الراديو', icon: '📻', styleClass: '' },
  { id: 'MUSHAF', label: 'المصحف الشريف', short: 'المصحف', icon: '📖', styleClass: 'cat-quran' },
  { id: 'MY_DAY', label: 'يومي الإيماني', short: 'يومي', icon: '🌙', styleClass: 'cat-azkar' },
  { id: 'WORSHIP', label: 'العبادة والبث المباشر', short: 'العبادة', icon: '🕌', styleClass: 'cat-quran' },
  { id: 'LIBRARY', label: 'المكتبة والإحصائيات', short: 'المكتبة', icon: '📚', styleClass: 'cat-azkar' },
  { id: 'FAVS', label: 'المفضلة', short: 'المفضلة', icon: '⭐', styleClass: '' },
  { id: 'PLAYLISTS', label: 'قوائمي المخصصة', short: 'قوائمي', icon: '📂', styleClass: '' },
  { id: 'PODCASTS', label: 'البودكاست العربي', short: 'بودكاست', icon: '🎧', styleClass: 'cat-music' },
  { id: 'RECENT', label: 'الأخيرة', short: 'الأخيرة', icon: '🕒', styleClass: '' },
  { id: 'أغاني وترفيه', label: 'أغاني وترفيه', short: 'أغاني وترفيه', icon: '🎵', styleClass: 'cat-music' },
  { id: 'أخبار ومنوعات', label: 'أخبار ومنوعات', short: 'أخبار ومنوعات', icon: '📰', styleClass: 'cat-news' },
  { id: 'إذاعات القرآن الكريم', label: 'إذاعات القرآن الكريم', short: 'إذاعات القرآن', icon: '🕌', styleClass: 'cat-quran' },
  { id: 'القرّاء', label: 'قرّاء القرآن الكريم', short: 'القرّاء', icon: '🎙️', styleClass: 'cat-quran' },
  { id: 'الأذكار والرقية', label: 'الأذكار والرقية', short: 'الأذكار والرقية', icon: '📿', styleClass: 'cat-azkar' },
  { id: 'التفسير والسيرة والحديث', label: 'التفسير والسيرة والحديث', short: 'تفسير وسيرة', icon: '📖', styleClass: 'cat-azkar' },
  { id: 'تلاوات متنوعة', label: 'تلاوات متنوعة', short: 'تلاوات متنوعة', icon: '✨', styleClass: 'cat-quran' },
  { id: 'ترجمات المعاني', label: 'ترجمات المعاني', short: 'ترجمات', icon: '🌍', styleClass: 'cat-quran' },
  { id: 'CUSTOM', label: 'محطاتي المضافة', short: 'محطاتي', icon: '📌', styleClass: '' },
  { id: 'DIRECTORY', label: 'دليل المحطات المباشر', short: 'الدليل المباشر', icon: '🌐', styleClass: '' }
];

const GROUP_ORDER_IN_ALL = [
  'إذاعات القرآن الكريم',
  'أغاني وترفيه',
  'أخبار ومنوعات',
  'محطاتي المضافة',
  'الأذكار والرقية',
  'تلاوات متنوعة',
  'التفسير والسيرة والحديث',
  'القرّاء',
  'ترجمات المعاني'
];

const PRAYER_AR = {
  Fajr: 'الفجر',
  Dhuhr: 'الظهر',
  Asr: 'العصر',
  Maghrib: 'المغرب',
  Isha: 'العشاء'
};

const SPEED_OPTIONS = [1, 1.25, 1.5, 0.75];

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Smart Arabic text normalization for accurate search without hamza/tashkeel friction
function normalizeArabic(str) {
  if (!str) return '';
  return String(str)
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatTimeMMSS(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const state = {
  activeCategory: 'HOME',
  searchQuery: '',
  favorites: loadJSON(STORAGE_KEYS.FAVS, ['cairo', 'saudi', 'nogoum-fm', 'radio-9090', 'radio-masr']),
  customStations: loadJSON(STORAGE_KEYS.CUSTOM, []),
  recentIds: loadJSON(STORAGE_KEYS.RECENT, []),
  surahPositions: loadJSON(STORAGE_KEYS.SURAH_POS, {}),
  stats: loadJSON(STORAGE_KEYS.STATS, { day: todayKey(), todaySec: 0, totalSec: 0, plays: {} }),
  tasbih: loadJSON(STORAGE_KEYS.TASBIH, { phrase: 'سبحان الله', target: 33, count: 0, day: todayKey(), todayTotal: 0 }),
  quranFontSize: loadJSON(STORAGE_KEYS.QURAN_FONT, 24),
  directoryStations: [],
  directoryLoading: false,
  healthStatus: {},
  healthChecking: false,
  currentStation: null,
  currentSurah: null,
  activeQueue: [],
  isPlaying: false,
  hls: null,
  reconnectAttempts: 0,
  reconnectTimerId: null,
  targetVolume: loadJSON(STORAGE_KEYS.VOL, 80) / 100,
  fadeAnimId: null,
  speedIdx: 0,
  sleepTimerId: null,
  sleepEndTime: null,
  activeSurahModalStation: null,
  quranTextCache: {},
  fallbackAttemptedFor: null,
  prayerCfg: loadJSON(STORAGE_KEYS.PRAYER_CFG, {
    cityVal: 'Abha|Saudi Arabia|4',
    gpsCoords: null,
    pauseAtPrayer: true,
    playAdhanAudio: false,
    preReminderMin: 5,
    resumeAfterMin: 'after_adhan',
    barVisible: true
  }),
  userPausedManually: false,
  pausedForPrayer: false,
  prayerTimings: null,
  lastRenderedNextPrayerKey: null,
  lastTriggeredPrayerKey: null,
  lastPreReminderKey: null,
  prayerResumeTimerId: null,
  deferredInstallPrompt: null,
  smartBannerAction: null,
  hiddenIds: loadJSON(STORAGE_KEYS.HIDDEN_IDS, []),
  urlOverrides: loadJSON(STORAGE_KEYS.URL_OVERRIDES, {}),
  auditRunning: false,
  auditAbort: false,
  auditItems: [],
  packItems: [],
  packSelectedIds: new Set(),
  activePackCode: 'EG'
};

// DOM References
const audio = document.getElementById('audioPlayer');
const adhanAudio = document.getElementById('adhanAudio');
const navList = document.getElementById('navList');
const quickTabs = document.getElementById('quickTabs');
const stationsContainer = document.getElementById('stationsContainer');
const searchInput = document.getElementById('searchInput');
const searchClearBtn = document.getElementById('searchClearBtn');
const sectionTitle = document.getElementById('sectionTitle');
const sectionMeta = document.getElementById('sectionMeta');
const healthCheckBtn = document.getElementById('healthCheckBtn');
const directoryPanel = document.getElementById('directoryPanel');
const playerName = document.getElementById('playerName');
const playerStatus = document.getElementById('playerStatus');
const statusDot = document.getElementById('statusDot');
const channelIndexBadge = document.getElementById('channelIndexBadge');
const playPauseBtn = document.getElementById('playPauseBtn');
const volumeSlider = document.getElementById('volumeSlider');
const volPct = document.getElementById('volPct');
const muteBtn = document.getElementById('muteBtn');
const findAltBtn = document.getElementById('findAltBtn');
const sleepTimerSelect = document.getElementById('sleepTimerSelect');
const timerBadge = document.getElementById('timerBadge');
const surahProgressStrip = document.getElementById('surahProgressStrip');
const surahSeekSlider = document.getElementById('surahSeekSlider');
const surahCurrentTimeEl = document.getElementById('surahCurrentTime');
const surahDurationEl = document.getElementById('surahDuration');
const speedToggleBtn = document.getElementById('speedToggleBtn');

function showToast(msg, meta = null) {
  if (window.v41IslandNotify && window.v41IslandNotify(msg, meta)) {
    return;
  }
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3200);
}

function getAllLocalStations() {
  const hiddenSet = new Set(state.hiddenIds);
  const combined = [...state.customStations, ...BUILTIN_STATIONS];
  return combined
    .filter(s => !hiddenSet.has(s.id))
    .map(s => state.urlOverrides[s.id] ? { ...s, url: state.urlOverrides[s.id] } : s);
}

function findStationById(id) {
  return getAllLocalStations().find(s => s.id === id) || state.directoryStations.find(s => s.id === id) || null;
}

const THEME_META_COLORS = {
  nabawi: '#0f766e',
  makkah: '#c89b3c',
  rawdah: '#047857',
  ramadan: '#f59e0b',
  'cairo-gold': '#d97706',
  'azhar-marble': '#8b2635',
  'alex-sea': '#0284c7',
  'nile-dusk': '#b45309',
  'asir-mist': '#15803d',
  'diriyah-najd': '#a16207',
  'andalus-zellige': '#1d4ed8',
  'sham-jasmine': '#be185d',
  'ottoman-iznik': '#0e7490',
  'samarkand-lapis': '#1e40af',
  'mughal-jade': '#047857',
  'malay-teak': '#92400e',
  'shinqit-terra': '#b45309',
  'fajr-mist': '#38bdf8',
  parchment: '#8c5a2b',
  oled: '#000000',
  dark: '#10b981',
  light: '#059669'
};

function setTheme(theme) {
  const valid = THEME_META_COLORS[theme] ? theme : 'dark';
  document.documentElement.setAttribute('data-theme', valid);
  saveJSON(STORAGE_KEYS.THEME, valid);
  const sel = document.getElementById('themeSelect');
  if (sel) sel.value = valid;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', THEME_META_COLORS[valid]);
}

// Smooth Volume Fade Helper
function fadeAudioTo(targetVol, durationMs = 700, onDone = null) {
  cancelAnimationFrame(state.fadeAnimId);
  if (audio.muted) {
    if (onDone) onDone();
    return;
  }
  const startVol = audio.volume;
  const startTime = performance.now();
  const step = (now) => {
    const progress = Math.min(1, (now - startTime) / durationMs);
    audio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * progress));
    if (progress < 1) {
      state.fadeAnimId = requestAnimationFrame(step);
    } else if (onDone) {
      onDone();
    }
  };
  state.fadeAnimId = requestAnimationFrame(step);
}

function applyVolume(val, announce = false) {
  cancelAnimationFrame(state.fadeAnimId);
  const clamped = Math.max(0, Math.min(100, Math.round(val)));
  volumeSlider.value = clamped;
  state.targetVolume = clamped / 100;
  audio.volume = state.targetVolume;
  audio.muted = clamped === 0;
  volPct.textContent = clamped + '%';
  muteBtn.textContent = clamped === 0 ? '🔇' : (clamped < 45 ? '🔉' : '🔊');
  saveJSON(STORAGE_KEYS.VOL, clamped);
  if (announce) showToast(`مستوى الصوت: ${clamped}%`);
}

// Navigation & Category Switching
function switchCategory(catId) {
  state.activeCategory = catId;
  setMenuOpen(false);
  renderNavAndTabs();
  syncBottomNavActive(catId);
  if (catId === 'DIRECTORY' && state.directoryStations.length === 0) {
    fetchDirectory('country', 'EG');
  } else {
    renderStations();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderNavAndTabs() {
  const all = getAllLocalStations();
  navList.innerHTML = '';
  quickTabs.innerHTML = '';

  CATEGORY_META.forEach(cat => {
    let count = '';
    if (cat.id === 'HOME') count = '✨';
    else if (cat.id === 'ALL') count = all.length;
    else if (cat.id === 'MUSHAF') count = '114';
    else if (cat.id === 'MY_DAY') count = (window.v6GetMyDayBadge ? window.v6GetMyDayBadge() : '✨');
    else if (cat.id === 'WORSHIP') count = (window.v7GetWorshipBadge ? window.v7GetWorshipBadge() : '🕌');
    else if (cat.id === 'LIBRARY') count = 'جديد';
    else if (cat.id === 'FAVS') count = state.favorites.length;
    else if (cat.id === 'RECENT') count = state.recentIds.length;
    else if (cat.id === 'CUSTOM') count = state.customStations.length;
    else if (cat.id === 'PLAYLISTS') count = (window.v4GetPlaylistsCount ? window.v4GetPlaylistsCount() : 4);
    else if (cat.id === 'PODCASTS') count = 'RSS';
    else if (cat.id === 'DIRECTORY') count = 'مباشر';
    else count = all.filter(s => s.group === cat.id).length;

    const btn = document.createElement('button');
    btn.className = 'nav-item' + (state.activeCategory === cat.id ? ' active' : '');
    btn.innerHTML = `
      <span class="nav-label"><span>${cat.icon}</span><span>${cat.label}</span></span>
      <span class="nav-badge">${count}</span>
    `;
    btn.onclick = () => switchCategory(cat.id);
    navList.appendChild(btn);

    if (!['HOME', 'MUSHAF', 'MY_DAY', 'WORSHIP', 'LIBRARY'].includes(cat.id)) {
      const qbtn = document.createElement('button');
      qbtn.className = 'qtab' + (state.activeCategory === cat.id ? ' active' : '');
      qbtn.innerHTML = `<span>${cat.icon}</span><span>${cat.short}</span>`;
      qbtn.onclick = () => switchCategory(cat.id);
      quickTabs.appendChild(qbtn);
    }
  });
  if (window.v91CenterActiveTab) window.v91CenterActiveTab(quickTabs);
}

function getFilteredStations() {
  const qNorm = normalizeArabic(state.searchQuery);

  if (state.activeCategory === 'DIRECTORY') {
    if (!qNorm) return state.directoryStations;
    return state.directoryStations.filter(s =>
      normalizeArabic(s.name).includes(qNorm) || normalizeArabic(s.tags || '').includes(qNorm)
    );
  }

  let list = [];
  if (state.activeCategory === 'PLAYLISTS') {
    list = window.v4GetActivePlaylistStations ? window.v4GetActivePlaylistStations() : [];
  } else if (state.activeCategory === 'FAVS') {
    // Preserve user's custom favorite order!
    const allMap = new Map(getAllLocalStations().map(s => [s.id, s]));
    list = state.favorites.map(id => allMap.get(id)).filter(Boolean);
  } else if (state.activeCategory === 'RECENT') {
    const allMap = new Map(getAllLocalStations().map(s => [s.id, s]));
    list = state.recentIds.map(id => allMap.get(id)).filter(Boolean);
  } else if (state.activeCategory === 'CUSTOM') {
    list = [...state.customStations];
  } else if (state.activeCategory === 'ALL') {
    list = getAllLocalStations();
  } else {
    list = getAllLocalStations().filter(s => s.group === state.activeCategory);
  }

  if (qNorm) {
    list = list.filter(s =>
      normalizeArabic(s.name).includes(qNorm) ||
      normalizeArabic(s.group || '').includes(qNorm) ||
      normalizeArabic(s.subtag || '').includes(qNorm)
    );
  }
  return list;
}

function createStationCard(station, queueRef, idxInList = -1, totalInList = 0) {
  const isCurrent = state.currentStation && state.currentStation.id === station.id && !state.currentSurah;
  const isFav = state.favorites.includes(station.id);
  const isCustom = !!station.isCustom;
  const isDir = !!station.isDirectory;
  const isFavView = state.activeCategory === 'FAVS' && !state.searchQuery.trim();
  const health = state.healthStatus[station.id];

  const card = document.createElement('div');
  card.className = 'station-card' + (isCurrent && state.isPlaying ? ' playing' : '');
  card.dataset.stationId = station.id;

  const eqHtml = (isCurrent && state.isPlaying)
    ? '<span class="eq"><span></span><span></span><span></span></span>'
    : '▶';

  const metaExtra = isDir
    ? `${station.country || ''} ${station.bitrate ? '• ' + station.bitrate + ' kbps' : ''}`
    : (station.subtag || (station.surahs ? station.surahs.rewaya : station.group));

  let healthHtml = '';
  if (health === 'ok') healthHtml = '<span class="health-badge ok">✅ شغال</span>';
  else if (health === 'fail') healthHtml = '<span class="health-badge fail">❌ متوقف</span>';
  else if (health === 'checking') healthHtml = '<span class="health-badge checking">⏳ جاري الفحص</span>';

  const avatarMeta = getStationVisualMeta(station);
  card.innerHTML = `
    <div class="card-top">
      <div class="card-title-group">
        <div class="station-avatar ${avatarMeta.cls}" aria-hidden="true">${avatarMeta.svg}</div>
        <div style="min-width:0; flex:1;">
          <div class="station-title">${escapeHtml(station.name)}</div>
          <div class="station-group-tag">
            <span>${escapeHtml(metaExtra || '')}</span>
            ${station.codec ? `<span class="pill">${escapeHtml(station.codec)}</span>` : ''}
            ${healthHtml}
          </div>
        </div>
      </div>
      <div class="card-top-right">
        ${!isDir ? `<button class="fav-btn ${isFav ? 'is-fav' : ''}" title="إضافة/إزالة من المفضلة">${isFav ? '★' : '☆'}</button>` : ''}
      </div>
    </div>
    <div class="card-actions">
      <button class="btn btn-sm ${isCurrent && state.isPlaying ? 'btn-primary' : ''} btn-play-main">
        ${eqHtml} <span>${isCurrent && state.isPlaying ? 'قيد التشغيل' : 'تشغيل'}</span>
      </button>
      ${station.surahs ? `<button class="btn btn-sm btn-gold btn-surahs">📖 السور</button>` : ''}
      ${isDir ? `<button class="btn btn-sm btn-gold btn-save-dir">+ حفظ</button>` : ''}
      ${!isDir ? `<button class="btn btn-sm btn-icon btn-pl-st" title="إضافة إلى قائمة تشغيل">📂</button>` : ''}
      ${!isDir ? `<button class="btn btn-sm btn-icon btn-share-st" title="نسخ رابط مباشر للقناة">🔗</button>` : ''}
      ${isFavView && idxInList > 0 ? `<button class="btn btn-sm btn-icon btn-move-up" title="تقديم للأعلى">▲</button>` : ''}
      ${isFavView && idxInList >= 0 && idxInList < totalInList - 1 ? `<button class="btn btn-sm btn-icon btn-move-down" title="تأخير للأسفل">▼</button>` : ''}
      ${isCustom ? `<button class="btn btn-sm btn-icon btn-edit-custom" title="تعديل القناة">✏️</button>` : ''}
      ${isCustom ? `<button class="btn btn-sm btn-danger btn-icon btn-del-custom" title="حذف القناة">🗑️</button>` : ''}
    </div>
  `;

  card.querySelector('.btn-play-main').onclick = () => {
    const activeNow = state.currentStation && state.currentStation.id === station.id && !state.currentSurah;
    if (activeNow && state.isPlaying) {
      pauseAudio();
    } else {
      state.activeQueue = queueRef;
      playStation(station);
    }
  };

  const favBtn = card.querySelector('.fav-btn');
  if (favBtn) favBtn.onclick = () => toggleFavorite(station.id);

  const surahBtn = card.querySelector('.btn-surahs');
  if (surahBtn) surahBtn.onclick = () => openSurahModal(station);

  const saveDirBtn = card.querySelector('.btn-save-dir');
  if (saveDirBtn) saveDirBtn.onclick = () => saveDirectoryStation(station);

  const plBtn = card.querySelector('.btn-pl-st');
  if (plBtn) plBtn.onclick = () => { if (window.v4OpenPlaylistPicker) window.v4OpenPlaylistPicker(station); };

  const shareBtn = card.querySelector('.btn-share-st');
  if (shareBtn) shareBtn.onclick = () => shareStationLink(station);

  const upBtn = card.querySelector('.btn-move-up');
  if (upBtn) upBtn.onclick = () => moveFavorite(station.id, -1);

  const downBtn = card.querySelector('.btn-move-down');
  if (downBtn) downBtn.onclick = () => moveFavorite(station.id, 1);

  const editBtn = card.querySelector('.btn-edit-custom');
  if (editBtn) editBtn.onclick = () => openEditStationModal(station);

  const delBtn = card.querySelector('.btn-del-custom');
  if (delBtn) delBtn.onclick = () => deleteCustomStation(station.id);

  return card;
}

// Fast DOM-friendly update for playing state without full grid rebuild
function syncPlayingCardUI() {
  const activeId = (state.currentStation && !state.currentSurah && state.isPlaying)
    ? state.currentStation.id
    : null;

  document.querySelectorAll('.station-card').forEach(card => {
    const isNowPlaying = card.dataset.stationId === activeId;
    const wasPlaying = card.classList.contains('playing');
    if (isNowPlaying === wasPlaying) return;

    card.classList.toggle('playing', isNowPlaying);
    const btn = card.querySelector('.btn-play-main');
    if (btn) {
      btn.classList.toggle('btn-primary', isNowPlaying);
      btn.innerHTML = isNowPlaying
        ? '<span class="eq"><span></span><span></span><span></span></span> <span>قيد التشغيل</span>'
        : '▶ <span>تشغيل</span>';
    }
  });

  syncOverlayUI();
}

function renderStations() {
  const catInfo = CATEGORY_META.find(c => c.id === state.activeCategory) || CATEGORY_META[0];
  sectionTitle.textContent = `${catInfo.icon} ${catInfo.label}`;
  directoryPanel.style.display = state.activeCategory === 'DIRECTORY' ? 'block' : 'none';
  const plPanel = document.getElementById('playlistsPanel');
  const podPanel = document.getElementById('podcastsPanel');
  const homePanel = document.getElementById('homePanel');
  const myDayPanel = document.getElementById('myDayPanel');
  const mushafPanel = document.getElementById('mushafPanel');
  const worshipPanel = document.getElementById('worshipPanel');
  const libraryPanel = document.getElementById('libraryPanel');
  const isCustomHub = ['HOME', 'MY_DAY', 'MUSHAF', 'WORSHIP', 'LIBRARY'].includes(state.activeCategory);
  const isRadioView = !isCustomHub;

  if (homePanel) homePanel.classList.toggle('visible', state.activeCategory === 'HOME');
  if (plPanel) plPanel.classList.toggle('visible', state.activeCategory === 'PLAYLISTS');
  if (podPanel) podPanel.classList.toggle('visible', state.activeCategory === 'PODCASTS');
  if (myDayPanel) myDayPanel.classList.toggle('visible', state.activeCategory === 'MY_DAY');
  if (mushafPanel) mushafPanel.classList.toggle('visible', state.activeCategory === 'MUSHAF');
  if (worshipPanel) worshipPanel.classList.toggle('visible', state.activeCategory === 'WORSHIP');
  if (libraryPanel) libraryPanel.classList.toggle('visible', state.activeCategory === 'LIBRARY');

  stationsContainer.style.display = isCustomHub ? 'none' : '';
  const sdBar = document.getElementById('speedDialBar');
  if (sdBar && isCustomHub) sdBar.style.display = 'none';
  if (quickTabs) quickTabs.style.display = isRadioView ? 'flex' : 'none';
  const secHead = document.querySelector('.section-header');
  if (secHead) secHead.style.display = state.activeCategory === 'HOME' ? 'none' : 'flex';
  const pBar = document.getElementById('prayerBar');
  if (pBar) {
    if (state.activeCategory === 'HOME') {
      pBar.style.display = 'none';
    } else {
      pBar.style.display = state.prayerCfg.barVisible === false ? 'none' : 'flex';
    }
  }
  const sBanner = document.getElementById('smartBanner');
  if (sBanner && state.activeCategory === 'HOME') sBanner.style.display = 'none';

  if (isCustomHub) {
    healthCheckBtn.style.display = 'none';
    if (state.activeCategory === 'HOME' && window.v8RenderHomeView) window.v8RenderHomeView();
    if (state.activeCategory === 'MY_DAY' && window.v6RenderMyDayView) window.v6RenderMyDayView();
    if (state.activeCategory === 'MUSHAF' && window.v7RenderMushafView) window.v7RenderMushafView();
    if (state.activeCategory === 'WORSHIP' && window.v7RenderWorshipView) window.v7RenderWorshipView();
    if (state.activeCategory === 'LIBRARY' && window.v7RenderLibraryView) window.v7RenderLibraryView();
    return;
  }
  if (window.v4RenderSpeedDial) window.v4RenderSpeedDial();
  if (state.activeCategory === 'PLAYLISTS' && window.v4RenderPlaylistsBar) window.v4RenderPlaylistsBar();
  if (state.activeCategory === 'PODCASTS') {
    if (window.v4RenderPodcastsView) window.v4RenderPodcastsView();
    return;
  }
  healthCheckBtn.style.display =
    (state.activeCategory === 'FAVS' || state.activeCategory === 'CUSTOM' || state.activeCategory === 'أغاني وترفيه' || state.activeCategory === 'أخبار ومنوعات')
      ? 'inline-flex' : 'none';

  if (state.activeCategory === 'DIRECTORY' && state.directoryLoading) {
    sectionMeta.textContent = 'جاري جلب الإذاعات الشغالة...';
    stationsContainer.innerHTML = `<div class="stations-grid">${Array.from({length: 8}, () => '<div class="skeleton-card"></div>').join('')}</div>`;
    return;
  }

  const list = getFilteredStations();
  sectionMeta.textContent = `${list.length} قناة`;

  if (list.length === 0) {
    const emptyMsg = state.activeCategory === 'RECENT'
      ? 'لم تستمع لأي قناة بعد — ستظهر آخر القنوات التي تشغلها هنا تلقائياً.'
      : 'لا توجد قنوات مطابقة حالياً.';
    stationsContainer.innerHTML = `<div class="empty-state">${emptyMsg}</div>`;
    return;
  }

  stationsContainer.innerHTML = '';

  if (state.activeCategory === 'ALL' && !state.searchQuery.trim()) {
    const groupedMap = new Map();
    GROUP_ORDER_IN_ALL.forEach(g => groupedMap.set(g, []));
    list.forEach(st => {
      const g = st.group || 'محطاتي المضافة';
      if (!groupedMap.has(g)) groupedMap.set(g, []);
      groupedMap.get(g).push(st);
    });

    const frag = document.createDocumentFragment();
    groupedMap.forEach((groupStations, groupName) => {
      if (!groupStations.length) return;
      const meta = CATEGORY_META.find(c => c.id === groupName) || { icon: '📻', styleClass: '' };
      const block = document.createElement('section');
      block.className = 'group-block';

      const limit = (groupName === 'القرّاء' || groupName === 'ترجمات المعاني') ? 8 : groupStations.length;
      const shown = groupStations.slice(0, limit);

      const heading = document.createElement('div');
      heading.className = `group-heading ${meta.styleClass || ''}`;
      heading.innerHTML = `
        <div class="group-heading-left">
          <span>${meta.icon}</span>
          <h3>${escapeHtml(groupName)}</h3>
          <span class="group-count">${groupStations.length} قناة</span>
        </div>
        ${groupStations.length > limit
          ? `<button class="btn btn-sm btn-blue view-all-group-btn">عرض الكل (${groupStations.length}) ←</button>`
          : `<button class="btn btn-sm view-all-group-btn">فتح القسم</button>`
        }
      `;
      heading.querySelector('.view-all-group-btn').onclick = () => {
        const targetId = CATEGORY_META.some(c => c.id === groupName) ? groupName : 'CUSTOM';
        switchCategory(targetId);
      };

      const grid = document.createElement('div');
      grid.className = 'stations-grid';
      shown.forEach(st => grid.appendChild(createStationCard(st, groupStations)));

      block.appendChild(heading);
      block.appendChild(grid);
      frag.appendChild(block);
    });
    stationsContainer.appendChild(frag);
  } else {
    const grid = document.createElement('div');
    grid.className = 'stations-grid';
    const frag = document.createDocumentFragment();
    list.forEach((st, idx) => frag.appendChild(createStationCard(st, list, idx, list.length)));
    grid.appendChild(frag);
    stationsContainer.appendChild(grid);
  }

  updateChannelIndexBadge();
}

function updateChannelIndexBadge() {
  if (!state.currentStation || state.currentSurah) {
    channelIndexBadge.style.display = 'none';
    return;
  }
  const q = state.activeQueue.length ? state.activeQueue : getFilteredStations();
  const idx = q.findIndex(s => s.id === state.currentStation.id);
  if (idx >= 0) {
    channelIndexBadge.textContent = `قناة ${idx + 1} / ${q.length}`;
    channelIndexBadge.style.display = 'inline-block';
  } else {
    channelIndexBadge.style.display = 'none';
  }
}

// Audio Engine (HLS + Reconnect + Fade + Surah Resume)
function destroyHls() {
  if (state.hls) {
    state.hls.destroy();
    state.hls = null;
  }
}

function clearReconnectTimer() {
  if (state.reconnectTimerId) {
    clearTimeout(state.reconnectTimerId);
    state.reconnectTimerId = null;
  }
}

function setPlayerStatus(type, text, showAlt = false) {
  statusDot.className = 'status-dot ' + type;
  playerStatus.textContent = text;
  findAltBtn.style.display = showAlt ? 'inline-flex' : 'none';
  syncOverlayUI();
}

function recordRecent(station) {
  if (!station || station.isDirectory) return;
  state.recentIds = [station.id, ...state.recentIds.filter(id => id !== station.id)].slice(0, 12);
  saveJSON(STORAGE_KEYS.RECENT, state.recentIds);
  saveJSON(STORAGE_KEYS.LAST_PLAYED, {
    stationId: station.id,
    surahNum: state.currentSurah ? state.currentSurah.surahNum : null
  });
}

function playStreamUrl(url, resumeAtSec = 0) {
  clearReconnectTimer();
  destroyHls();
  audio.pause();
  const isHls = url.toLowerCase().includes('.m3u8');

  const startPlayback = () => {
    if (resumeAtSec > 3 && !isHls) {
      const seekOnce = () => {
        if (Number.isFinite(audio.duration) && resumeAtSec < audio.duration - 5) {
          audio.currentTime = resumeAtSec;
        }
        audio.removeEventListener('loadedmetadata', seekOnce);
      };
      audio.addEventListener('loadedmetadata', seekOnce);
    }
    audio.volume = audio.muted ? 0 : Math.min(0.15, state.targetVolume);
    audio.playbackRate = state.currentSurah ? SPEED_OPTIONS[state.speedIdx] : 1;
    audio.play()
      .then(() => fadeAudioTo(state.targetVolume, 650))
      .catch(handlePlayError);
  };

  if (isHls && window.Hls && Hls.isSupported()) {
    if (window.v91CreateHls) {
      state.hls = window.v91CreateHls(audio, url, startPlayback, handlePlayError);
    } else {
      state.hls = new Hls({ enableWorker: true });
      state.hls.loadSource(url);
      state.hls.attachMedia(audio);
      state.hls.on(Hls.Events.MANIFEST_PARSED, startPlayback);
      state.hls.on(Hls.Events.ERROR, (_, data) => { if (data.fatal) handlePlayError(); });
    }
  } else {
    audio.src = url;
    audio.load();
    startPlayback();
  }
}

function playStation(station) {
  state.userPausedManually = false;
  state.pausedForPrayer = false;
  if (window.v92StopAdhanNow) window.v92StopAdhanNow(false);
  state.currentStation = station;
  state.currentSurah = null;
  state.fallbackAttemptedFor = null;
  state.reconnectAttempts = 0;
  surahProgressStrip.classList.remove('visible');
  playerName.textContent = station.name;
  const g = station.group || '';
  document.getElementById('playerArt').textContent =
    g.includes('القرآن') || station.surahs ? '🕌' : (g.includes('أخبار') ? '📰' : '🎵');
  setPlayerStatus('loading', 'جاري الاتصال بالبث المباشر...', false);
  playPauseBtn.textContent = '⏸';
  recordRecent(station);
  updateMediaSession(station.name, g || 'بث مباشر');
  playStreamUrl(station.url);
  applyStationMood(station);
  if (window.v8ShowMiniPlayer) window.v8ShowMiniPlayer(true);
  updateChannelIndexBadge();
  syncPlayingCardUI();
  renderNavAndTabs();
}

function playSurah(station, surahNum) {
  state.userPausedManually = false;
  state.pausedForPrayer = false;
  if (window.v92StopAdhanNow) window.v92StopAdhanNow(false);
  state.currentStation = station;
  state.currentSurah = { station, surahNum };
  state.reconnectAttempts = 0;
  const padded = String(surahNum).padStart(3, '0');
  const url = station.surahs.server + padded + '.mp3';
  const sName = SURAH_NAMES[surahNum - 1] || ('سورة ' + surahNum);
  const posKey = `${station.id}:${surahNum}`;
  const savedSec = state.surahPositions[posKey] || 0;

  surahProgressStrip.classList.add('visible');
  surahSeekSlider.value = 0;
  surahCurrentTimeEl.textContent = formatTimeMMSS(savedSec);
  surahDurationEl.textContent = '00:00';
  speedToggleBtn.textContent = `${SPEED_OPTIONS[state.speedIdx]}x`;

  playerName.textContent = `${station.name} — سورة ${sName}`;
  document.getElementById('playerArt').textContent = '📖';
  setPlayerStatus('loading', savedSec > 5 ? `استكمال من ${formatTimeMMSS(savedSec)}...` : 'جاري تحميل السورة...', false);
  playPauseBtn.textContent = '⏸';
  recordRecent(station);
  updateMediaSession(`سورة ${sName}`, station.name);
  if (window.v4PlaySurahWithOfflineSupport) {
    window.v4PlaySurahWithOfflineSupport(url, savedSec);
  } else {
    playStreamUrl(url, savedSec);
  }
  renderSurahGrid(document.getElementById('surahSearchInput').value);
  applyStationMood(station);
  if (window.v8ShowMiniPlayer) window.v8ShowMiniPlayer(true);
  updateChannelIndexBadge();
  syncPlayingCardUI();
}

function pauseAudio(reasonText = 'متوقف مؤقتاً', smoothFade = true) {
  clearReconnectTimer();
  const finish = () => {
    audio.pause();
    audio.volume = state.targetVolume;
    state.isPlaying = false;
    playPauseBtn.textContent = '▶';
    setPlayerStatus('', reasonText, false);
    document.title = `يونس راديو ${APP_VERSION} — القرآن الكريم والإذاعات العربية`;
    syncPlayingCardUI();
  };
  if (smoothFade && state.isPlaying && !audio.muted) {
    fadeAudioTo(0, 450, finish);
  } else {
    finish();
  }
}

function togglePlayPause() {
  if (!state.currentStation) {
    const list = getFilteredStations();
    if (list.length > 0) {
      state.activeQueue = list;
      playStation(list[0]);
    }
    return;
  }
  if (state.isPlaying) {
    state.userPausedManually = true;
    pauseAudio();
  } else {
    state.userPausedManually = false;
    state.pausedForPrayer = false;
    if (window.v92StopAdhanNow) window.v92StopAdhanNow(false);
    setPlayerStatus('loading', 'جاري استئناف التشغيل...', false);
    if (!audio.src && !state.hls) {
      if (state.currentSurah) {
        playSurah(state.currentSurah.station, state.currentSurah.surahNum);
      } else {
        playStation(state.currentStation);
      }
      return;
    }
    audio.volume = audio.muted ? 0 : Math.min(0.15, state.targetVolume);
    audio.play()
      .then(() => fadeAudioTo(state.targetVolume, 550))
      .catch(handlePlayError);
  }
}

async function tryAutoFallbackStream(station) {
  if (!station || !station.searchHint) return false;
  setPlayerStatus('loading', 'جاري البحث عن رابط بث بديل تلقائياً...', false);
  for (const base of RADIO_API_MIRRORS) {
    try {
      const url = `${base}/json/stations/byname/${encodeURIComponent(station.searchHint)}?limit=8&order=clickcount&reverse=true&hidebroken=true`;
      const res = await fetch(url);
      if (!res.ok) continue;
      const items = await res.json();
      const candidate = items.find(i => {
        const u = (i.url_resolved || i.url || '').trim();
        return u && u.startsWith('https://') && u !== station.url;
      });
      if (candidate) {
        const altUrl = (candidate.url_resolved || candidate.url).trim();
        station.url = altUrl;
        state.urlOverrides[station.id] = altUrl;
        saveJSON(STORAGE_KEYS.URL_OVERRIDES, state.urlOverrides);
        showToast(`تم التحويل تلقائياً وحفظ رابط شغال لـ ${station.name}`);
        playStreamUrl(altUrl);
        return true;
      }
    } catch {}
  }
  return false;
}

async function handlePlayError() {
  // Silent Auto-Reconnect for live streams (up to 2 attempts before fallback)
  if (state.currentStation && !state.currentSurah && navigator.onLine && state.reconnectAttempts < 2) {
    state.reconnectAttempts++;
    setPlayerStatus('loading', `إعادة الاتصال تلقائياً (${state.reconnectAttempts}/2)...`, false);
    clearReconnectTimer();
    state.reconnectTimerId = setTimeout(() => {
      if (state.currentStation) playStreamUrl(state.currentStation.url);
    }, state.reconnectAttempts * 2200);
    return;
  }

  if (state.currentStation && !state.currentSurah && state.currentStation.searchHint && state.fallbackAttemptedFor !== state.currentStation.id) {
    state.fallbackAttemptedFor = state.currentStation.id;
    const ok = await tryAutoFallbackStream(state.currentStation);
    if (ok) return;
  }

  state.isPlaying = false;
  playPauseBtn.textContent = '▶';
  setPlayerStatus('error', 'تعذر تشغيل هذا الرابط حالياً', true);
  syncPlayingCardUI();
}

audio.addEventListener('playing', () => {
  state.isPlaying = true;
  state.reconnectAttempts = 0;
  playPauseBtn.textContent = '⏸';
  setPlayerStatus('live', state.currentSurah ? 'قيد التشغيل (سورة)' : 'بث مباشر شغال الآن', false);
  if (state.currentStation) {
    document.title = `▶ ${playerName.textContent} — يونس راديو`;
  }
  if (window.v4UpdateStreamQuality) window.v4UpdateStreamQuality('live');
  if (window.v4SyncPipWindow) window.v4SyncPipWindow();
  syncPlayingCardUI();
});

audio.addEventListener('waiting', () => {
  setPlayerStatus('loading', 'جاري التحميل المؤقت...', false);
  if (window.v4UpdateStreamQuality) window.v4UpdateStreamQuality('buffering');
});

audio.addEventListener('error', () => {
  if (audio.src) handlePlayError();
});

// Surah progress bar & position persistence
let lastPosSaveSec = 0;
audio.addEventListener('timeupdate', () => {
  if (!state.currentSurah) return;
  const cur = audio.currentTime || 0;
  const dur = audio.duration || 0;
  surahCurrentTimeEl.textContent = formatTimeMMSS(cur);
  const npCur = document.getElementById('npSurahCur');
  const npDur = document.getElementById('npSurahDur');
  const npSeek = document.getElementById('npSurahSeek');
  if (npCur) npCur.textContent = formatTimeMMSS(cur);
  if (Number.isFinite(dur) && dur > 0) {
    if ('mediaSession' in navigator && typeof navigator.mediaSession.setPositionState === 'function') {
      try {
        navigator.mediaSession.setPositionState({ duration: dur, playbackRate: audio.playbackRate || 1, position: Math.min(cur, dur) });
      } catch {}
    }
    surahDurationEl.textContent = formatTimeMMSS(dur);
    surahSeekSlider.max = Math.floor(dur);
    surahSeekSlider.value = Math.floor(cur);
    if (npDur) npDur.textContent = formatTimeMMSS(dur);
    if (npSeek) { npSeek.max = Math.floor(dur); npSeek.value = Math.floor(cur); }
  }
  if (Math.abs(cur - lastPosSaveSec) >= 5) {
    lastPosSaveSec = cur;
    const key = `${state.currentSurah.station.id}:${state.currentSurah.surahNum}`;
    state.surahPositions[key] = Math.floor(cur);
    saveJSON(STORAGE_KEYS.SURAH_POS, state.surahPositions);
  }
});

audio.addEventListener('ended', () => {
  if (state.currentSurah) {
    const key = `${state.currentSurah.station.id}:${state.currentSurah.surahNum}`;
    delete state.surahPositions[key];
    saveJSON(STORAGE_KEYS.SURAH_POS, state.surahPositions);
    if (window.v4MarkSurahCompleted) window.v4MarkSurahCompleted(state.currentSurah.surahNum, true);
    if (window.v4IsSurahLoopEnabled && window.v4IsSurahLoopEnabled()) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
      return;
    }

    const list = state.currentSurah.station.surahs.list;
    const idx = list.indexOf(state.currentSurah.surahNum);
    if (idx >= 0 && idx < list.length - 1) {
      playSurah(state.currentSurah.station, list[idx + 1]);
      return;
    }
  }
  state.isPlaying = false;
  playPauseBtn.textContent = '▶';
  setPlayerStatus('', 'انتهى التشغيل', false);
  syncPlayingCardUI();
});

// Auto-resume stream if internet connection returns
window.addEventListener('online', () => {
  if (state.currentStation && !state.currentSurah && statusDot.classList.contains('error')) {
    showToast('عاد الاتصال بالإنترنت — جاري إعادة تشغيل البث...');
    state.reconnectAttempts = 0;
    playStreamUrl(state.currentStation.url);
  }
});

function playAdjacent(step) {
  if (state.currentSurah) {
    const list = state.currentSurah.station.surahs.list;
    const idx = list.indexOf(state.currentSurah.surahNum);
    const nextIdx = (idx + step + list.length) % list.length;
    playSurah(state.currentSurah.station, list[nextIdx]);
    return;
  }
  let list = state.activeQueue.length ? state.activeQueue : getFilteredStations();
  if (!list.length) list = getAllLocalStations();
  if (!list.length) return;
  const idx = state.currentStation ? list.findIndex(s => s.id === state.currentStation.id) : -1;
  const nextIdx = idx === -1 ? 0 : (idx + step + list.length) % list.length;
  state.activeQueue = list;
  playStation(list[nextIdx]);
  showToast(`${step > 0 ? '⏭ القناة التالية' : '⏮ القناة السابقة'}: ${list[nextIdx].name}`);
}

function updateMediaSession(title, artist) {
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title,
      artist,
      album: `يونس راديو ${APP_VERSION}`,
      artwork: [
        { src: './icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: './icons/icon-512.png', sizes: '512x512', type: 'image/png' }
      ]
    });
    navigator.mediaSession.setActionHandler('play', () => togglePlayPause());
    navigator.mediaSession.setActionHandler('pause', () => pauseAudio());
    navigator.mediaSession.setActionHandler('previoustrack', () => playAdjacent(-1));
    navigator.mediaSession.setActionHandler('nexttrack', () => playAdjacent(1));
    try {
      navigator.mediaSession.setActionHandler('seekbackward', (d) => {
        if (state.currentSurah) audio.currentTime = Math.max(0, audio.currentTime - (d.seekOffset || 15));
      });
      navigator.mediaSession.setActionHandler('seekforward', (d) => {
        if (state.currentSurah && Number.isFinite(audio.duration)) {
          audio.currentTime = Math.min(audio.duration, audio.currentTime + (d.seekOffset || 15));
        }
      });
      navigator.mediaSession.setActionHandler('seekto', (d) => {
        if (state.currentSurah && typeof d.seekTime === 'number' && Number.isFinite(audio.duration)) {
          audio.currentTime = Math.max(0, Math.min(audio.duration, d.seekTime));
        }
      });
    } catch {}
  }
}

// Favorites, Reordering, Custom Station CRUD
function toggleFavorite(id) {
  const idx = state.favorites.indexOf(id);
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
    showToast('تمت الإزالة من المفضلة');
  } else {
    state.favorites.push(id);
    showToast('تمت الإضافة إلى المفضلة ⭐');
  }
  saveJSON(STORAGE_KEYS.FAVS, state.favorites);
  renderNavAndTabs();
  renderStations();
  renderTasbihUI();
  renderCarFavs();
  syncNowPlayingSheetUI();
  if (window.v4SyncPipWindow) window.v4SyncPipWindow();
  if (window.v4RenderSpeedDial) window.v4RenderSpeedDial();
  if (window.v41SyncIsland) window.v41SyncIsland();
  if (window.v91SyncProModes) window.v91SyncProModes();
}

function moveFavorite(id, dir) {
  const idx = state.favorites.indexOf(id);
  const newIdx = idx + dir;
  if (idx < 0 || newIdx < 0 || newIdx >= state.favorites.length) return;
  [state.favorites[idx], state.favorites[newIdx]] = [state.favorites[newIdx], state.favorites[idx]];
  saveJSON(STORAGE_KEYS.FAVS, state.favorites);
  renderStations();
  renderCarFavs();
  syncNowPlayingSheetUI();
  if (window.v4SyncPipWindow) window.v4SyncPipWindow();
  if (window.v4RenderSpeedDial) window.v4RenderSpeedDial();
  if (window.v41SyncIsland) window.v41SyncIsland();
  if (window.v91SyncProModes) window.v91SyncProModes();
}

function openEditStationModal(station) {
  document.getElementById('stationModalTitle').textContent = 'تعديل القناة الإذاعية';
  document.getElementById('editStationId').value = station.id;
  document.getElementById('newStationName').value = station.name;
  document.getElementById('newStationUrl').value = station.url;
  document.getElementById('newStationGroup').value = station.group || 'محطاتي المضافة';
  document.getElementById('saveStationBtn').textContent = 'حفظ التعديلات';
  document.getElementById('addModal').classList.add('open');
}

function deleteCustomStation(id) {
  state.customStations = state.customStations.filter(s => s.id !== id);
  state.favorites = state.favorites.filter(fid => fid !== id);
  saveJSON(STORAGE_KEYS.CUSTOM, state.customStations);
  saveJSON(STORAGE_KEYS.FAVS, state.favorites);
  showToast('تم حذف القناة');
  renderNavAndTabs();
  renderStations();
  renderTasbihUI();
}

function saveDirectoryStation(station) {
  const exists = state.customStations.some(s => s.url === station.url);
  if (exists) {
    showToast('القناة محفوظة بالفعل في قائمتك');
    return;
  }
  const newItem = {
    id: 'custom-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
    name: station.name,
    url: station.url,
    group: 'محطاتي المضافة',
    isCustom: true
  };
  state.customStations.unshift(newItem);
  state.favorites.push(newItem.id);
  saveJSON(STORAGE_KEYS.CUSTOM, state.customStations);
  saveJSON(STORAGE_KEYS.FAVS, state.favorites);
  showToast(`تم حفظ "${station.name}" في محطاتي والمفضلة ⭐`);
  renderNavAndTabs();
}

// Share / Deep Linking
function buildShareUrl(station, surahNum = null) {
  const base = window.location.origin + window.location.pathname;
  const params = new URLSearchParams();
  if (surahNum && station) {
    params.set('reciter', station.id);
    params.set('surah', String(surahNum));
  } else if (station) {
    params.set('ch', station.id);
  }
  return `${base}?${params.toString()}`;
}

async function shareStationLink(station, surahNum = null) {
  if (!station) {
    showToast('اختر قناة أولاً لمشاركتها');
    return;
  }
  const url = buildShareUrl(station, surahNum);
  const title = surahNum
    ? `${station.name} — سورة ${SURAH_NAMES[surahNum - 1] || surahNum}`
    : station.name;

  if (navigator.share) {
    try {
      await navigator.share({ title: `يونس راديو: ${title}`, url });
      return;
    } catch {}
  }
  try {
    await navigator.clipboard.writeText(url);
    showToast(`تم نسخ الرابط المباشر لـ "${title}" 🔗`);
  } catch {
    showToast(url);
  }
}

// Health Check Engine (tests visible channels safely using temporary <audio> probe)
function probeAudioUrl(url, timeoutMs = 5500) {
  return new Promise((resolve) => {
    if (url.toLowerCase().includes('.m3u8')) {
      fetch(url, { mode: 'no-cors' }).then(() => resolve('ok')).catch(() => resolve('fail'));
      return;
    }
    const probe = new Audio();
    probe.preload = 'metadata';
    let settled = false;
    const done = (res) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      probe.src = '';
      resolve(res);
    };
    const timer = setTimeout(() => done('fail'), timeoutMs);
    probe.addEventListener('loadedmetadata', () => done('ok'));
    probe.addEventListener('canplay', () => done('ok'));
    probe.addEventListener('error', () => done('fail'));
    probe.src = url;
    probe.load();
  });
}

async function runHealthCheck() {
  if (state.healthChecking) return;
  const list = getFilteredStations();
  if (!list.length) return;
  state.healthChecking = true;
  healthCheckBtn.textContent = '⏳ جاري الفحص...';
  list.forEach(s => { state.healthStatus[s.id] = 'checking'; });
  renderStations();

  let okCount = 0;
  let failCount = 0;
  for (const st of list) {
    const res = await probeAudioUrl(st.url);
    state.healthStatus[st.id] = res;
    if (res === 'ok') okCount++; else failCount++;
    renderStations();
  }
  state.healthChecking = false;
  healthCheckBtn.textContent = '🩺 فحص الروابط';
  showToast(`انتهى الفحص: ${okCount} شغال ✅ • ${failCount} متوقف ❌`);
}

// Live Directory Fetcher
async function fetchDirectory(type, value) {
  state.directoryLoading = true;
  renderStations();

  let endpoint = '';
  if (type === 'country') {
    endpoint = `/json/stations/bycountrycodeexact/${encodeURIComponent(value)}?limit=60&order=clickcount&reverse=true&hidebroken=true`;
  } else if (type === 'tag') {
    endpoint = `/json/stations/bytag/${encodeURIComponent(value)}?limit=60&order=clickcount&reverse=true&hidebroken=true`;
  } else {
    endpoint = `/json/stations/byname/${encodeURIComponent(value)}?limit=60&order=clickcount&reverse=true&hidebroken=true`;
  }

  let data = null;
  for (const base of RADIO_API_MIRRORS) {
    try {
      const res = await fetch(base + endpoint);
      if (res.ok) { data = await res.json(); break; }
    } catch {}
  }

  state.directoryLoading = false;
  if (!data) {
    state.directoryStations = [];
    renderStations();
    showToast('تعذر الاتصال بالدليل العالمي، تأكد من الإنترنت');
    return;
  }

  const seenUrls = new Set();
  state.directoryStations = data
    .filter(item => {
      const u = (item.url_resolved || item.url || '').trim();
      if (!u || !u.startsWith('http') || seenUrls.has(u)) return false;
      seenUrls.add(u);
      return true;
    })
    .map(item => ({
      id: 'dir-' + item.stationuuid,
      name: item.name.trim(),
      url: (item.url_resolved || item.url).trim(),
      group: 'دليل المحطات المباشر',
      country: item.country || '',
      bitrate: item.bitrate || 0,
      codec: item.codec || '',
      tags: item.tags || '',
      isDirectory: true
    }));

  renderStations();
}

// Smart Contextual Banner (Morning / Evening / Friday Kahf / Night Mulk)
function setupSmartBanner() {
  const banner = document.getElementById('smartBanner');
  const iconEl = document.getElementById('smartBannerIcon');
  const msgEl = document.getElementById('smartBannerMsg');
  const actionBtn = document.getElementById('smartBannerActionBtn');

  const now = new Date();
  const day = now.getDay(); // 5 = Friday
  const hr = now.getHours();

  let suggestion = null;
  if (day === 5 && hr >= 6 && hr <= 17) {
    suggestion = {
      icon: '🕌',
      msg: 'جمعة مباركة — هل تود الاستماع إلى سورة الكهف الآن؟',
      btnText: '📖 تشغيل سورة الكهف',
      action: () => {
        const reciter = findStationById('maher') || getAllLocalStations().find(s => s.surahs);
        if (reciter) playSurah(reciter, 18);
      }
    };
  } else if (hr >= 5 && hr < 11) {
    suggestion = {
      icon: '🌅',
      msg: 'صباح الخير — ابدأ يومك بالاستماع إلى أذكار الصباح',
      btnText: '▶ أذكار الصباح',
      action: () => {
        const st = findStationById('athkar-sabah');
        if (st) playStation(st);
      }
    };
  } else if (hr >= 15 && hr < 20) {
    suggestion = {
      icon: '🌇',
      msg: 'مساء الخير — وقت أذكار المساء والسكينة',
      btnText: '▶ أذكار المساء',
      action: () => {
        const st = findStationById('athkar-masa');
        if (st) playStation(st);
      }
    };
  } else if (hr >= 21 || hr < 4) {
    suggestion = {
      icon: '🌙',
      msg: 'قبل النوم — استمع إلى سورة الملك أو آيات السكينة',
      btnText: '▶ سورة الملك',
      action: () => {
        const st = findStationById('surah-al-mulk');
        if (st) playStation(st);
      }
    };
  }

  if (!suggestion) {
    banner.style.display = 'none';
    return;
  }
  iconEl.textContent = suggestion.icon;
  msgEl.textContent = suggestion.msg;
  actionBtn.textContent = suggestion.btnText;
  state.smartBannerAction = suggestion.action;
  banner.style.display = 'flex';
}

// Prayer Times Engine (Aladhan API + GPS + Adhan Audio + Optimized DOM Updates)
function format12Hour(hhmm) {
  const [hStr, mStr] = hhmm.split(':');
  let h = parseInt(hStr, 10);
  const suffix = h >= 12 ? 'م' : 'ص';
  h = h % 12 || 12;
  return `${h}:${mStr} ${suffix}`;
}

function parsePrayerDate(hhmm, dayOffset = 0) {
  const [h, m] = hhmm.split(':').map(n => parseInt(n, 10));
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  d.setHours(h, m, 0, 0);
  return d;
}

function playGentleChime() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.25);
      gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + i * 0.25 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.25 + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.25);
      osc.stop(ctx.currentTime + i * 0.25 + 0.7);
    });
  } catch {}
}

function triggerAdhanAudio(prayerName = 'الصلاة') {
  const mKey = (state.prayerCfg && state.prayerCfg.adhanReciter) || 'makkah';
  const entry = MUEZZIN_OPTIONS[mKey] || MUEZZIN_OPTIONS.makkah;
  const urls = entry.urls || [];
  if (window.v92ShowAdhanBar) window.v92ShowAdhanBar(prayerName, 'playing');
  let idx = 0;
  const tryPlay = () => {
    if (idx >= urls.length) {
      playGentleChime();
      setTimeout(() => { if (window.v92StopAdhanNow) window.v92StopAdhanNow(true); }, 2500);
      return;
    }
    adhanAudio.src = urls[idx++];
    adhanAudio.volume = state.targetVolume;
    adhanAudio.play().catch(tryPlay);
  };
  tryPlay();
}
window.v9TestAdhanAudio = function v9TestAdhanAudio() {
  if (!adhanAudio.paused) {
    adhanAudio.pause();
    adhanAudio.currentTime = 0;
    showToast('تم إيقاف تجربة الأذان');
    return;
  }
  triggerAdhanAudio();
  showToast('🔊 جاري تجربة صوت الأذان المختار (اضغط مرة أخرى للإيقاف)');
};

async function loadPrayerTimes() {
  const pill = document.getElementById('nextPrayerPill');
  pill.textContent = '🕌 جاري تحديث مواقيت الصلاة...';
  state.lastRenderedNextPrayerKey = null;

  try {
    let url = '';
    if (state.prayerCfg.cityVal === 'GPS' && state.prayerCfg.gpsCoords) {
      const { lat, lng } = state.prayerCfg.gpsCoords;
      url = `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lng}&method=4`;
    } else {
      const [city, country, method] = state.prayerCfg.cityVal.split('|');
      url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=${method}`;
    }
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const json = await res.json();
    const t = json.data.timings;
    state.prayerTimings = {
      Fajr: t.Fajr.slice(0, 5),
      Dhuhr: t.Dhuhr.slice(0, 5),
      Asr: t.Asr.slice(0, 5),
      Maghrib: t.Maghrib.slice(0, 5),
      Isha: t.Isha.slice(0, 5)
    };
    const hijri = json.data.date.hijri;
    const hijriText = `${hijri.day} ${hijri.month.ar} ${hijri.year} هـ`;
    let gregToday = '';
    try { gregToday = new Intl.DateTimeFormat('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()); } catch {}
    document.getElementById('prayerDateText').textContent = hijriText;
    document.getElementById('zenDate').textContent = gregToday ? `${hijriText}  •  ${gregToday}` : hijriText;
    if (window.v9ApplyAutoPrayerTheme) window.v9ApplyAutoPrayerTheme();
    if (window.v8RenderHomeView && state.activeCategory === 'HOME') window.v8RenderHomeView();
    updatePrayerUI();
  } catch {
    pill.textContent = '🕌 تعذر جلب المواقيت حالياً';
  }
}

function renderPrayerGridCells(nextKey) {
  const keys = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  const grid = document.getElementById('prayerGrid');
  grid.innerHTML = keys.map(k => `
    <div class="prayer-cell ${k === nextKey ? 'upcoming' : ''}">
      <span class="p-name">${PRAYER_AR[k]}</span>
      <span class="p-time">${format12Hour(state.prayerTimings[k])}</span>
    </div>
  `).join('');
  state.lastRenderedNextPrayerKey = nextKey;
}

function updatePrayerUI() {
  if (window.v4CheckRadioAlarm) window.v4CheckRadioAlarm();
  // Update Zen clock even if prayer timings not loaded yet
  const now = new Date();
  if (document.getElementById('zenOverlay').classList.contains('open')) {
    const h = String(now.getHours() % 12 || 12).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('zenClock').textContent = `${h}:${m}:${s}`;
  }

  // Track listening stats once per second while playing
  if (state.isPlaying && state.currentStation) {
    const tKey = todayKey();
    if (state.stats.day !== tKey) {
      state.stats.day = tKey;
      state.stats.todaySec = 0;
    }
    state.stats.todaySec++;
    state.stats.totalSec++;
    const stName = state.currentStation.name;
    state.stats.plays[stName] = (state.stats.plays[stName] || 0) + 1;
    if (state.stats.totalSec % 15 === 0) saveJSON(STORAGE_KEYS.STATS, state.stats);
  }

  if (!state.prayerTimings) return;
  const keys = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  let nextKey = null;
  let nextDate = null;

  for (const k of keys) {
    const dt = parsePrayerDate(state.prayerTimings[k], 0);
    const diffSec = Math.floor((now - dt) / 1000);
    const triggerId = `${now.toDateString()}-${k}`;

    // Configurable pre-prayer preparation reminder (Default: 5 minutes before prayer + gentle chime!)
    const preMin = state.prayerCfg.preReminderMin !== undefined ? Number(state.prayerCfg.preReminderMin) : 5;
    const preSec = Math.floor((dt - now) / 1000);
    if (preMin > 0 && preSec > (preMin * 60 - 25) && preSec <= (preMin * 60) && state.lastPreReminderKey !== triggerId) {
      state.lastPreReminderKey = triggerId;
      playGentleChime();
      const preMsg = `🕌 استعد للصلاة — يتبقى ${preMin} دقائق على أذان ${PRAYER_AR[k]}`;
      showToast(preMsg);
      if ('Notification' in window && Notification.permission === 'granted') {
        try { new Notification('يونس راديو — الاستعداد للصلاة', { body: preMsg, icon: './icons/icon-192.png' }); } catch {}
      }
      if (window.v5NotifyPrayerEvent) window.v5NotifyPrayerEvent('pre', PRAYER_AR[k], preMsg);
    }

    // Exact prayer time trigger
    if (diffSec >= 0 && diffSec < 45 && state.lastTriggeredPrayerKey !== triggerId) {
      state.lastTriggeredPrayerKey = triggerId;
      const wasPlaying = state.isPlaying;
      if (state.prayerCfg.pauseAtPrayer && wasPlaying) {
        state.pausedForPrayer = true;
        pauseAudio(`🕌 توقف تلقائياً لدخول وقت صلاة ${PRAYER_AR[k]}`, true);
        showToast(`🕌 حان الآن موعد أذان ${PRAYER_AR[k]} — تم إيقاف الراديو تلقائياً`);
        if (window.v5NotifyPrayerEvent) window.v5NotifyPrayerEvent('adhan', PRAYER_AR[k], `حان الآن موعد أذان ${PRAYER_AR[k]} — تم إيقاف الراديو تلقائياً`);
      }
      if (!state.prayerCfg.pauseAtPrayer || !wasPlaying) {
        if (window.v5NotifyPrayerEvent) window.v5NotifyPrayerEvent('adhan', PRAYER_AR[k], `حان الآن موعد أذان ${PRAYER_AR[k]}`);
      }
      if (state.prayerCfg.playAdhanAudio) {
        triggerAdhanAudio(PRAYER_AR[k]);
      } else if (state.pausedForPrayer && window.v92ShowAdhanBar) {
        window.v92ShowAdhanBar(PRAYER_AR[k], 'dua');
      }
      const rawResume = state.prayerCfg.resumeAfterMin;
      if (state.prayerCfg.pauseAtPrayer && wasPlaying) {
        clearTimeout(state.prayerResumeTimerId);
        if (String(rawResume) === 'after_adhan') {
          if (!state.prayerCfg.playAdhanAudio) {
            state.prayerResumeTimerId = setTimeout(() => {
              if (state.pausedForPrayer && state.currentStation && !state.isPlaying && window.v92FreshRecoverPlayback) {
                state.pausedForPrayer = false;
                window.v92FreshRecoverPlayback('تم استئناف البث تلقائياً بعد الأذان 🔊');
              }
            }, 3 * 60 * 1000);
          }
        } else {
          const resumeMin = Number(rawResume || 0);
          if (resumeMin > 0) {
            state.prayerResumeTimerId = setTimeout(() => {
              if (state.pausedForPrayer && state.currentStation && !state.isPlaying) {
                state.pausedForPrayer = false;
                if (window.v92FreshRecoverPlayback) window.v92FreshRecoverPlayback('تم استئناف تشغيل الراديو تلقائياً بعد الصلاة 🔊');
                else togglePlayPause();
              }
            }, resumeMin * 60 * 1000);
          }
        }
      }
    }

    if (dt > now && !nextKey) {
      nextKey = k;
      nextDate = dt;
    }
  }

  if (!nextKey) {
    nextKey = 'Fajr';
    nextDate = parsePrayerDate(state.prayerTimings.Fajr, 1);
  }

  const remSec = Math.max(0, Math.floor((nextDate - now) / 1000));
  const hh = String(Math.floor(remSec / 3600)).padStart(2, '0');
  const mm = String(Math.floor((remSec % 3600) / 60)).padStart(2, '0');
  const ss = String(remSec % 60).padStart(2, '0');
  const pillText = `🕌 الصلاة القادمة: ${PRAYER_AR[nextKey]} بعد ${hh}:${mm}:${ss}`;

  const remMinTotal = Math.ceil(remSec / 60);
  const shortRem = remMinTotal >= 60 ? `${Math.floor(remMinTotal / 60)}س ${remMinTotal % 60}د` : `${remMinTotal}د`;
  const nextTime12 = format12Hour(state.prayerTimings[nextKey]);
  const cityLabel = (typeof window.v8GetActiveCityName === 'function') ? window.v8GetActiveCityName() : 'أبها';
  const hijriStr = document.getElementById('prayerDateText')?.textContent?.trim() || '';
  let gregStr = '';
  try {
    gregStr = new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }).format(now);
  } catch { gregStr = now.toLocaleDateString('ar'); }
  state.nextPrayerInfo = {
    key: nextKey,
    arName: PRAYER_AR[nextKey],
    nextTime12,
    nextEpochMs: nextDate.getTime(),
    countdown: `${hh}:${mm}:${ss}`,
    remSec,
    cityLabel,
    hijriStr,
    gregStr,
    shortText: `${PRAYER_AR[nextKey]} ${shortRem}`,
    fullText: pillText
  };
  if (window.v8SyncPrayerDisplays) window.v8SyncPrayerDisplays(state.nextPrayerInfo);
  const diPrayerPill = document.getElementById('diCompactPrayer');
  if (diPrayerPill) diPrayerPill.textContent = state.nextPrayerInfo.shortText;
  const diExpPrayer = document.getElementById('diExpPrayerBadge');
  if (diExpPrayer) diExpPrayer.textContent = `🕌 ${state.nextPrayerInfo.shortText}`;

  document.getElementById('nextPrayerPill').textContent = pillText;
  document.getElementById('zenPrayerPill').textContent = pillText;

  // Only re-render grid cells when nextKey actually changes!
  if (state.lastRenderedNextPrayerKey !== nextKey) {
    renderPrayerGridCells(nextKey);
  }
}

// Surahs Modal & Quran Text Reader
function openSurahModal(station) {
  state.activeSurahModalStation = station;
  document.getElementById('surahModalTitle').textContent = `القارئ: ${station.name}`;
  document.getElementById('surahModalSub').textContent = `${station.surahs.rewaya} — ${station.surahs.list.length} سورة متاحة`;
  document.getElementById('surahSearchInput').value = '';
  renderSurahGrid('');
  document.getElementById('surahModal').classList.add('open');
}

function renderSurahGrid(query) {
  if (window.v4RenderSurahGridEnhanced) { window.v4RenderSurahGridEnhanced(query); return; }
  const station = state.activeSurahModalStation;
  if (!station) return;
  const grid = document.getElementById('surahGrid');
  const qNorm = normalizeArabic(query);
  grid.innerHTML = '';

  station.surahs.list.forEach(num => {
    const name = SURAH_NAMES[num - 1] || ('سورة ' + num);
    if (qNorm && !normalizeArabic(name).includes(qNorm) && !String(num).includes(qNorm)) return;

    const isActive = state.currentSurah && state.currentSurah.station.id === station.id && state.currentSurah.surahNum === num;
    const savedPos = state.surahPositions[`${station.id}:${num}`] || 0;

    const btn = document.createElement('button');
    btn.className = 'surah-btn' + (isActive ? ' active' : '');
    btn.innerHTML = `
      <span><span class="surah-num">${num}.</span> سورة ${name}</span>
      ${savedPos > 10 ? `<span class="surah-resume-dot" title="استكمال من ${formatTimeMMSS(savedPos)}">●</span>` : ''}
    `;
    btn.onclick = () => playSurah(station, num);
    grid.appendChild(btn);
  });
}

async function openQuranTextModal() {
  if (window.v4OpenQuranTextEnhanced) { return window.v4OpenQuranTextEnhanced(); }
  if (!state.currentSurah) {
    showToast('اختر سورة من أي قارئ أولاً لقراءتها');
    return;
  }
  const { surahNum, station } = state.currentSurah;
  const sName = SURAH_NAMES[surahNum - 1] || surahNum;
  const box = document.getElementById('quranTextBox');
  document.getElementById('quranTextTitle').textContent = `📖 سورة ${sName}`;
  document.getElementById('quranTextSub').textContent = `بصوت ${station.name}`;
  box.style.fontSize = state.quranFontSize + 'px';
  document.getElementById('quranTextModal').classList.add('open');

  if (state.quranTextCache[surahNum]) {
    box.innerHTML = state.quranTextCache[surahNum];
    return;
  }

  box.innerHTML = '<div style="text-align:center; padding:24px;">⏳ جاري تحميل آيات السورة الكريمة...</div>';
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/quran-uthmani`);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const json = await res.json();
    const ayahs = json.data.ayahs || [];
    const bismillahPrefix = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ';

    let html = '';
    if (surahNum !== 1 && surahNum !== 9) {
      html += `<div class="quran-bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>`;
    }
    html += ayahs.map((a, idx) => {
      let txt = a.text;
      if (idx === 0 && surahNum !== 1 && surahNum !== 9 && txt.startsWith(bismillahPrefix)) {
        txt = txt.slice(bismillahPrefix.length);
      }
      return `${escapeHtml(txt)}<span class="ayah-num">${a.numberInSurah}</span>`;
    }).join(' ');

    state.quranTextCache[surahNum] = html;
    box.innerHTML = html;
  } catch {
    box.innerHTML = '<div style="text-align:center; padding:24px; color:var(--danger);">تعذر تحميل نص السورة حالياً، تأكد من الاتصال بالإنترنت.</div>';
  }
}

// Tasbih Counter
function renderTasbihUI() {
  const tKey = todayKey();
  if (state.tasbih.day !== tKey) {
    state.tasbih.day = tKey;
    state.tasbih.todayTotal = 0;
  }
  document.getElementById('tasbihPhraseSelect').value = state.tasbih.phrase;
  document.getElementById('tasbihTargetSelect').value = String(state.tasbih.target);
  document.getElementById('tasbihCountVal').textContent = state.tasbih.count;
  document.getElementById('tasbihTargetSub').textContent =
    state.tasbih.target > 0 ? `من ${state.tasbih.target}` : 'عدّاد مفتوح';
  document.getElementById('tasbihTodayBadge').textContent = `إجمالي اليوم: ${state.tasbih.todayTotal}`;
  const topBtn = document.getElementById('topTasbihBtn');
  if (topBtn) {
    topBtn.textContent = state.tasbih.todayTotal > 0 ? `📿 السبحة (${state.tasbih.todayTotal})` : '📿 السبحة';
  }
}

// Listening Stats Modal
function renderStatsModal() {
  const todayMins = Math.floor((state.stats.todaySec || 0) / 60);
  const totalMins = Math.floor((state.stats.totalSec || 0) / 60);
  document.getElementById('statTodayMins').textContent = `${todayMins} دقيقة`;
  document.getElementById('statTotalMins').textContent = totalMins >= 60
    ? `${(totalMins / 60).toFixed(1)} ساعة`
    : `${totalMins} دقيقة`;

  const top = Object.entries(state.stats.plays || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const container = document.getElementById('topStationsList');
  if (!top.length) {
    container.innerHTML = '<div class="empty-state" style="padding:18px;">لا توجد بيانات استماع مسجلة بعد.</div>';
    return;
  }
  container.innerHTML = top.map(([name, secs], i) => `
    <div class="top-station-item">
      <span>${i + 1}. ${escapeHtml(name)}</span>
      <span class="pill">${Math.max(1, Math.round(secs / 60))} د</span>
    </div>
  `).join('');
}

// Zen & Car Overlays Sync
function syncOverlayUI() {
  const title = state.currentStation ? playerName.textContent : 'اختر قناة للبدء';
  const statusTxt = playerStatus.textContent || 'جاهز للتشغيل';

  document.getElementById('zenStationName').textContent = title;
  document.getElementById('zenStatus').textContent = statusTxt;
  document.getElementById('zenPlayBtn').textContent = state.isPlaying ? '⏸' : '▶';

  document.getElementById('carStationName').textContent = title;
  document.getElementById('carStationSub').textContent = statusTxt;
  document.getElementById('carPlayBtn').innerHTML = state.isPlaying
    ? '<span>⏸</span><span>إيقاف</span>'
    : '<span>▶</span><span>تشغيل</span>';

  renderCarFavs();
  syncNowPlayingSheetUI();
  if (window.v4SyncPipWindow) window.v4SyncPipWindow();
  if (window.v4RenderSpeedDial) window.v4RenderSpeedDial();
  if (window.v41SyncIsland) window.v41SyncIsland();
  if (window.v91SyncProModes) window.v91SyncProModes();
}

function renderCarFavs() {
  const grid = document.getElementById('carFavsGrid');
  if (!grid) return;
  const allMap = new Map(getAllLocalStations().map(s => [s.id, s]));
  const favStations = state.favorites.map(id => allMap.get(id)).filter(Boolean).slice(0, 8);
  grid.innerHTML = '';
  favStations.forEach((st, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'car-fav-btn' + (state.currentStation && state.currentStation.id === st.id ? ' active' : '');
    btn.innerHTML = `<span class="car-fav-idx">${idx + 1}</span><span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(st.name)}</span>`;
    btn.onclick = () => {
      state.activeQueue = favStations;
      playStation(st);
    };
    grid.appendChild(btn);
  });
}

// Sleep Timer with Smooth Fade-out
function setSleepTimer(minutes) {
  clearInterval(state.sleepTimerId);
  if (!minutes || minutes <= 0) {
    state.sleepEndTime = null;
    timerBadge.style.display = 'none';
    return;
  }
  state.sleepEndTime = Date.now() + minutes * 60 * 1000;
  timerBadge.style.display = 'inline-block';
  showToast(`سيتم إيقاف الراديو تلقائياً بعد ${minutes} دقيقة`);

  const updateBadge = () => {
    const rem = Math.max(0, Math.ceil((state.sleepEndTime - Date.now()) / 1000));
    if (rem <= 0) {
      clearInterval(state.sleepTimerId);
      pauseAudio('انتهى مؤقت النوم', true);
      timerBadge.style.display = 'none';
      sleepTimerSelect.value = '0';
      showToast('انتهى مؤقت النوم — تم إيقاف الراديو بلطف 🌙');
      return;
    }
    const m = Math.floor(rem / 60);
    const s = String(rem % 60).padStart(2, '0');
    timerBadge.textContent = `⏱️ ${m}:${s}`;
  };
  updateBadge();
  state.sleepTimerId = setInterval(updateBadge, 1000);
}

// Sidebar Drawer Helper
function setMenuOpen(open) {
  const sidebar = document.getElementById('sidebar');
  const toggle = document.getElementById('menuToggleBtn');
  sidebar.classList.toggle('open', open);
  document.getElementById('sidebarBackdrop').classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// ==================== Event Bindings ====================
playPauseBtn.onclick = togglePlayPause;
document.getElementById('prevBtn').onclick = () => playAdjacent(-1);
document.getElementById('nextBtn').onclick = () => playAdjacent(1);
document.getElementById('shareCurrentBtn').onclick = () => {
  shareStationLink(state.currentStation, state.currentSurah ? state.currentSurah.surahNum : null);
};

// Surah seekbar controls
surahSeekSlider.oninput = (e) => {
  if (!state.currentSurah) return;
  audio.currentTime = Number(e.target.value);
};
document.getElementById('seekBackBtn').onclick = () => {
  if (state.currentSurah) audio.currentTime = Math.max(0, audio.currentTime - 15);
};
document.getElementById('seekFwdBtn').onclick = () => {
  if (state.currentSurah && Number.isFinite(audio.duration)) {
    audio.currentTime = Math.min(audio.duration, audio.currentTime + 15);
  }
};
speedToggleBtn.onclick = () => {
  state.speedIdx = (state.speedIdx + 1) % SPEED_OPTIONS.length;
  const spd = SPEED_OPTIONS[state.speedIdx];
  audio.playbackRate = spd;
  speedToggleBtn.textContent = `${spd}x`;
  showToast(`سرعة التلاوة: ${spd}x`);
};
document.getElementById('readSurahTextBtn').onclick = openQuranTextModal;
document.getElementById('fontSmallerBtn').onclick = () => {
  state.quranFontSize = Math.max(16, state.quranFontSize - 2);
  document.getElementById('quranTextBox').style.fontSize = state.quranFontSize + 'px';
  saveJSON(STORAGE_KEYS.QURAN_FONT, state.quranFontSize);
};
document.getElementById('fontLargerBtn').onclick = () => {
  state.quranFontSize = Math.min(40, state.quranFontSize + 2);
  document.getElementById('quranTextBox').style.fontSize = state.quranFontSize + 'px';
  saveJSON(STORAGE_KEYS.QURAN_FONT, state.quranFontSize);
};

// Volume
applyVolume(loadJSON(STORAGE_KEYS.VOL, 80), false);
volumeSlider.oninput = (e) => applyVolume(Number(e.target.value), false);
document.getElementById('volDownBtn').onclick = () => applyVolume(Number(volumeSlider.value) - 10, true);
document.getElementById('volUpBtn').onclick = () => applyVolume(Number(volumeSlider.value) + 10, true);
muteBtn.onclick = () => {
  audio.muted = !audio.muted;
  muteBtn.textContent = audio.muted ? '🔇' : (state.targetVolume < 0.45 ? '🔉' : '🔊');
  showToast(audio.muted ? 'تم كتم الصوت 🔇' : 'تم تشغيل الصوت 🔊');
};

sleepTimerSelect.onchange = (e) => setSleepTimer(Number(e.target.value));

// Search
searchInput.oninput = (e) => {
  state.searchQuery = e.target.value;
  searchClearBtn.classList.toggle('visible', state.searchQuery.length > 0);
  renderStations();
};
searchClearBtn.onclick = () => {
  searchInput.value = '';
  state.searchQuery = '';
  searchClearBtn.classList.remove('visible');
  renderStations();
  searchInput.focus();
};

document.getElementById('surahSearchInput').oninput = (e) => renderSurahGrid(e.target.value);
healthCheckBtn.onclick = () => openAuditModal('CURRENT_VIEW', true);

// Smart banner buttons
document.getElementById('smartBannerActionBtn').onclick = () => {
  if (state.smartBannerAction) state.smartBannerAction();
};
document.getElementById('smartBannerCloseBtn').onclick = () => {
  document.getElementById('smartBanner').style.display = 'none';
};

// Theme & Sidebar
const _thSel = document.getElementById('themeSelect');
if (_thSel) _thSel.onchange = (e) => setTheme(e.target.value);
document.getElementById('menuToggleBtn').onclick = () => {
  setMenuOpen(!document.getElementById('sidebar').classList.contains('open'));
};
document.getElementById('sidebarCloseBtn').onclick = () => setMenuOpen(false);
document.getElementById('sidebarBackdrop').onclick = () => setMenuOpen(false);
window.matchMedia('(min-width: 981px)').addEventListener('change', (mq) => {
  if (mq.matches) setMenuOpen(false);
});

// Keep content above player bar dynamically
const playerBarEl = document.getElementById('playerBar');
const syncPlayerHeight = () => {
  document.documentElement.style.setProperty('--player-h', playerBarEl.offsetHeight + 'px');
};
if ('ResizeObserver' in window) new ResizeObserver(syncPlayerHeight).observe(playerBarEl);
syncPlayerHeight();

// Topbar & Prayer controls
const _tpBtn = document.getElementById('togglePrayerBarBtn');
if (_tpBtn) {
  _tpBtn.onclick = () => {
    const pm = document.getElementById('prayerSettingsModal');
    if (pm) pm.classList.add('open');
  };
}

const citySelect = document.getElementById('citySelect');
const gpsOptGroup = document.getElementById('gpsOptGroup');
const pauseAtPrayerToggle = document.getElementById('pauseAtPrayerToggle');
const playAdhanAudioToggle = document.getElementById('playAdhanAudioToggle');
const resumeAfterSelect = document.getElementById('resumeAfterSelect');

if (state.prayerCfg.gpsCoords) gpsOptGroup.style.display = '';
citySelect.value = state.prayerCfg.cityVal || 'Abha|Saudi Arabia|4';
pauseAtPrayerToggle.checked = !!state.prayerCfg.pauseAtPrayer;
playAdhanAudioToggle.checked = !!state.prayerCfg.playAdhanAudio;
resumeAfterSelect.value = String(state.prayerCfg.resumeAfterMin ?? 'after_adhan');
document.getElementById('prayerBar').style.display = state.prayerCfg.barVisible === false ? 'none' : 'flex';

citySelect.onchange = () => {
  state.prayerCfg.cityVal = citySelect.value;
  saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
  loadPrayerTimes();
};

document.getElementById('gpsLocationBtn').onclick = () => {
  if (!navigator.geolocation) {
    showToast('المتصفح لا يدعم تحديد الموقع الجغرافي');
    return;
  }
  showToast('جاري تحديد موقعك لحساب مواقيت الصلاة...');
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      state.prayerCfg.gpsCoords = {
        lat: Number(pos.coords.latitude.toFixed(4)),
        lng: Number(pos.coords.longitude.toFixed(4))
      };
      state.prayerCfg.cityVal = 'GPS';
      gpsOptGroup.style.display = '';
      citySelect.value = 'GPS';
      saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
      loadPrayerTimes();
      showToast('تم تحديث مواقيت الصلاة حسب موقعك الحالي 📍');
    },
    () => showToast('تعذر الحصول على الموقع — تأكد من السماح بالوصول للموقع')
  );
};

pauseAtPrayerToggle.onchange = () => {
  state.prayerCfg.pauseAtPrayer = pauseAtPrayerToggle.checked;
  saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
  showToast(pauseAtPrayerToggle.checked ? 'تم تفعيل الإيقاف التلقائي عند الأذان 🕌' : 'تم إلغاء الإيقاف التلقائي عند الأذان');
};

playAdhanAudioToggle.onchange = () => {
  state.prayerCfg.playAdhanAudio = playAdhanAudioToggle.checked;
  saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
  showToast(playAdhanAudioToggle.checked ? 'سيتم تشغيل صوت الأذان عند دخول الوقت 🔊' : 'تم إيقاف صوت الأذان التلقائي');
};
const adhanReciterSel = document.getElementById('adhanReciterSelect');
if (adhanReciterSel) {
  adhanReciterSel.value = state.prayerCfg.adhanReciter || 'makkah';
  adhanReciterSel.onchange = () => {
    state.prayerCfg.adhanReciter = adhanReciterSel.value;
    saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
    showToast('تم حفظ صوت المؤذن المختار ✅');
  };
}
const testAdhanBtn = document.getElementById('testAdhanBtn');
if (testAdhanBtn) {
  testAdhanBtn.onclick = () => { if (window.v9TestAdhanAudio) window.v9TestAdhanAudio(); };
}

const preReminderSelect = document.getElementById('preReminderSelect');
if (preReminderSelect) {
  preReminderSelect.value = String(state.prayerCfg.preReminderMin ?? 5);
  preReminderSelect.onchange = () => {
    state.prayerCfg.preReminderMin = Number(preReminderSelect.value);
    saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
    showToast(state.prayerCfg.preReminderMin > 0 ? `🔔 تم ضبط تنبيه الاستعداد قبل الصلاة بـ ${state.prayerCfg.preReminderMin} دقائق` : 'تم إيقاف التنبيه المسبق');
  };
}
resumeAfterSelect.onchange = () => {
  const val = resumeAfterSelect.value;
  state.prayerCfg.resumeAfterMin = val === 'after_adhan' ? 'after_adhan' : Number(val);
  saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
};

// Directory Events
document.getElementById('dirPresets').addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  document.querySelectorAll('#dirPresets .chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  fetchDirectory(chip.dataset.type, chip.dataset.val);
});
document.getElementById('dirSearchBtn').onclick = () => {
  const q = document.getElementById('dirSearchInput').value.trim();
  if (!q) return;
  document.querySelectorAll('#dirPresets .chip').forEach(c => c.classList.remove('active'));
  fetchDirectory('search', q);
};
document.getElementById('dirSearchInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('dirSearchBtn').click();
});
findAltBtn.onclick = () => {
  if (!state.currentStation) return;
  const hint = state.currentStation.searchHint || state.currentStation.name.split(' ')[0];
  state.activeCategory = 'DIRECTORY';
  document.getElementById('dirSearchInput').value = hint;
  renderNavAndTabs();
  fetchDirectory('search', hint);
  showToast(`جاري البحث عن روابط بديلة لـ ${state.currentStation.name}...`);
};

// Add / Edit Custom Station
document.getElementById('openAddModalBtn').onclick = () => {
  setMenuOpen(false);
  document.getElementById('stationModalTitle').textContent = 'إضافة قناة إذاعية جديدة';
  document.getElementById('editStationId').value = '';
  document.getElementById('newStationName').value = '';
  document.getElementById('newStationUrl').value = '';
  document.getElementById('newStationGroup').value = 'أغاني وترفيه';
  document.getElementById('saveStationBtn').textContent = 'حفظ وتشغيل';
  document.getElementById('addModal').classList.add('open');
};

document.getElementById('saveStationBtn').onclick = () => {
  const editId = document.getElementById('editStationId').value;
  const name = document.getElementById('newStationName').value.trim();
  const url = document.getElementById('newStationUrl').value.trim();
  const group = document.getElementById('newStationGroup').value;
  if (!name || !url) {
    showToast('من فضلك أدخل اسم القناة ورابط البث');
    return;
  }

  if (editId) {
    const existing = state.customStations.find(s => s.id === editId);
    if (existing) {
      existing.name = name;
      existing.url = url;
      existing.group = group;
      saveJSON(STORAGE_KEYS.CUSTOM, state.customStations);
      closeModal('addModal');
      renderNavAndTabs();
      renderStations();
      showToast('تم حفظ تعديلات القناة ✅');
      return;
    }
  }

  const newStation = { id: 'custom-' + Date.now(), name, url, group, isCustom: true };
  state.customStations.unshift(newStation);
  saveJSON(STORAGE_KEYS.CUSTOM, state.customStations);
  closeModal('addModal');
  renderNavAndTabs();
  renderStations();
  renderTasbihUI();
  state.activeQueue = [newStation, ...getAllLocalStations()];
  playStation(newStation);
  showToast('تمت إضافة القناة وتشغيلها ✅');
};

// Tools Modals: Tasbih, Stats, Zen, Car
document.getElementById('openTasbihBtn').onclick = () => {
  setMenuOpen(false);
  renderTasbihUI();
  document.getElementById('tasbihModal').classList.add('open');
};
document.getElementById('tasbihPhraseSelect').onchange = (e) => {
  state.tasbih.phrase = e.target.value;
  state.tasbih.count = 0;
  saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
  renderTasbihUI();
};
document.getElementById('tasbihTargetSelect').onchange = (e) => {
  state.tasbih.target = Number(e.target.value);
  saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
  renderTasbihUI();
};
document.getElementById('tasbihTapBtn').onclick = () => {
  state.tasbih.count++;
  state.tasbih.todayTotal++;
  if (navigator.vibrate) navigator.vibrate(15);
  const reachedTarget = state.tasbih.target > 0 && state.tasbih.count >= state.tasbih.target;
  if (window.v92PlayTasbihSound) window.v92PlayTasbihSound(reachedTarget);
  if (reachedTarget) {
    showToast(`تقبل الله! أتممت ${state.tasbih.target} من "${state.tasbih.phrase}" ✨`);
    if (navigator.vibrate) navigator.vibrate([30, 50, 30]);
    state.tasbih.count = 0;
  }
  saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
  renderTasbihUI();
};
document.getElementById('tasbihResetBtn').onclick = () => {
  state.tasbih.count = 0;
  saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
  renderTasbihUI();
};

document.getElementById('openStatsBtn').onclick = () => {
  setMenuOpen(false);
  renderStatsModal();
  document.getElementById('statsModal').classList.add('open');
};
document.getElementById('resetStatsBtn').onclick = () => {
  state.stats = { day: todayKey(), todaySec: 0, totalSec: 0, plays: {} };
  saveJSON(STORAGE_KEYS.STATS, state.stats);
  renderStatsModal();
  showToast('تم مسح الإحصائيات المحلية');
};

// Zen & Car Mode
document.getElementById('openZenBtn').onclick = () => {
  setMenuOpen(false);
  syncOverlayUI();
  document.getElementById('zenOverlay').classList.add('open');
  updatePrayerUI();
  requestWakeLock(true);
};
document.getElementById('closeZenBtn').onclick = () => { document.getElementById('zenOverlay').classList.remove('open'); releaseWakeLockIfAuto(); };
document.getElementById('zenPlayBtn').onclick = togglePlayPause;
document.getElementById('zenPrevBtn').onclick = () => playAdjacent(-1);
document.getElementById('zenNextBtn').onclick = () => playAdjacent(1);

document.getElementById('openCarBtn').onclick = () => {
  setMenuOpen(false);
  syncOverlayUI();
  document.getElementById('carOverlay').classList.add('open');
  requestWakeLock(true);
};
document.getElementById('closeCarBtn').onclick = () => { document.getElementById('carOverlay').classList.remove('open'); releaseWakeLockIfAuto(); };
document.getElementById('carPlayBtn').onclick = togglePlayPause;
document.getElementById('carPrevBtn').onclick = () => playAdjacent(-1);
document.getElementById('carNextBtn').onclick = () => playAdjacent(1);

// Export / Import
document.getElementById('exportBtn').onclick = () => {
  const payload = {
    version: APP_VERSION,
    favorites: state.favorites,
    customStations: state.customStations,
    prayerCfg: state.prayerCfg,
    surahPositions: state.surahPositions
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `younis-radio-backup-${APP_VERSION}.json`;
  a.click();
  showToast('تم تصدير نسخة احتياطية من قنواتك وإعداداتك');
};

document.getElementById('importBtn').onclick = () => document.getElementById('importFile').click();
document.getElementById('importFile').onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (Array.isArray(parsed.favorites)) state.favorites = parsed.favorites;
      if (Array.isArray(parsed.customStations)) state.customStations = parsed.customStations;
      if (parsed.prayerCfg) state.prayerCfg = { ...state.prayerCfg, ...parsed.prayerCfg };
      if (parsed.surahPositions) state.surahPositions = { ...state.surahPositions, ...parsed.surahPositions };
      saveJSON(STORAGE_KEYS.FAVS, state.favorites);
      saveJSON(STORAGE_KEYS.CUSTOM, state.customStations);
      saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
      saveJSON(STORAGE_KEYS.SURAH_POS, state.surahPositions);
      renderNavAndTabs();
      renderStations();
      showToast('تم استيراد النسخة الاحتياطية بنجاح ✅');
    } catch {
      showToast('ملف النسخة الاحتياطية غير صالح');
    }
  };
  reader.readAsText(file);
};

// Delegated modal close handlers (guaranteed to work on ALL modals including Theme Studio!)
document.addEventListener('click', (e) => {
  const closeBtn = e.target.closest('[data-close]');
  if (closeBtn) {
    e.preventDefault();
    e.stopPropagation();
    closeModal(closeBtn.dataset.close);
    return;
  }
  if (e.target.classList && e.target.classList.contains('modal-backdrop')) {
    e.target.classList.remove('open');
  }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    setMenuOpen(false);
    document.querySelectorAll('.modal-backdrop.open, .fullscreen-overlay.open, .now-playing-sheet.open').forEach(el => el.classList.remove('open'));
    releaseWakeLockIfAuto();
    return;
  }
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
  if (e.code === 'Space') {
    e.preventDefault();
    togglePlayPause();
  } else if (e.key === 'm' || e.key === 'M') {
    muteBtn.click();
  } else if (e.key === 'z' || e.key === 'Z') {
    document.getElementById('zenOverlay').classList.toggle('open');
    syncOverlayUI();
    updatePrayerUI();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    applyVolume(Number(volumeSlider.value) + 5, true);
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    applyVolume(Number(volumeSlider.value) - 5, true);
  } else if (e.key === 'ArrowLeft' || e.key === 'n' || e.key === 'N') {
    e.preventDefault();
    playAdjacent(1);
  } else if (e.key === 'ArrowRight' || e.key === 'p' || e.key === 'P') {
    e.preventDefault();
    playAdjacent(-1);
  } else if (e.key >= '1' && e.key <= '9' && !e.ctrlKey && !e.altKey && !e.metaKey) {
    if (window.v4PlaySpeedDialIndex) {
      e.preventDefault();
      window.v4PlaySpeedDialIndex(Number(e.key) - 1);
    }
  }
});

// PWA Installation & Service Worker Registration
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  state.deferredInstallPrompt = e;
  document.getElementById('installPwaBtn').style.display = 'inline-flex';
  const desc = document.getElementById('androidInstallDesc');
  const steps = document.getElementById('androidManualSteps');
  if (desc) desc.textContent = 'جهازك يدعم التثبيت المباشر بضغطة واحدة! اضغط الزر بالأسفل:';
  if (steps) steps.style.display = 'none';
});

document.getElementById('installPwaBtn').onclick = async () => {
  if (!state.deferredInstallPrompt) return;
  state.deferredInstallPrompt.prompt();
  const choice = await state.deferredInstallPrompt.userChoice;
  if (choice.outcome === 'accepted') showToast('تم تثبيت يونس راديو على جهازك 📲');
  state.deferredInstallPrompt = null;
  document.getElementById('installPwaBtn').style.display = 'none';
};

if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Deep Linking & Session Restore on Startup
function handleStartupSelection() {
  const params = new URLSearchParams(window.location.search);
  const chId = params.get('ch');
  const reciterId = params.get('reciter');
  const surahParam = Number(params.get('surah'));
  const modeParam = params.get('mode');
  if (modeParam === 'car') {
    setTimeout(() => document.getElementById('openCarBtn').click(), 250);
  } else if (modeParam === 'zen') {
    setTimeout(() => document.getElementById('openZenBtn').click(), 250);
  }
  if (window.v4HandleStartupParams) window.v4HandleStartupParams(params);

  if (reciterId && surahParam >= 1 && surahParam <= 114) {
    const reciter = findStationById(reciterId);
    if (reciter && reciter.surahs) {
      playSurah(reciter, surahParam);
      showToast(`تم فتح سورة ${SURAH_NAMES[surahParam - 1]} — ${reciter.name}`);
      return;
    }
  }
  if (chId) {
    const st = findStationById(chId);
    if (st) {
      playStation(st);
      showToast(`تم فتح قناة: ${st.name}`);
      return;
    }
  }

  // Otherwise prepare last played station in player bar ready for 1-click resume
  const last = loadJSON(STORAGE_KEYS.LAST_PLAYED, null);
  if (last && last.stationId) {
    const st = findStationById(last.stationId);
    if (st) {
      state.currentStation = st;
      if (last.surahNum && st.surahs) {
        state.currentSurah = { station: st, surahNum: last.surahNum };
        const sName = SURAH_NAMES[last.surahNum - 1] || last.surahNum;
        playerName.textContent = `${st.name} — سورة ${sName}`;
        surahProgressStrip.classList.add('visible');
        const savedSec = state.surahPositions[`${st.id}:${last.surahNum}`] || 0;
        surahCurrentTimeEl.textContent = formatTimeMMSS(savedSec);
      } else {
        playerName.textContent = st.name;
      }
      setPlayerStatus('', 'آخر استماع — اضغط ▶ للاستكمال', false);
      syncOverlayUI();
    }
  }
}

// (App initialization runs at the very end of the file after all modules are ready)


// ==================== v2.1 Smart Station Auditor, Auto-Fixer & Packs Importer ====================

function probeStreamAdvanced(url, timeoutMs = 5500) {
  return new Promise((resolve) => {
    if (!url || !url.startsWith('http')) {
      resolve('fail');
      return;
    }
    const lower = url.toLowerCase();
    if (lower.includes('.pls') || lower.includes('.m3u') && !lower.includes('.m3u8')) {
      resolve('fail');
      return;
    }
    if (lower.includes('.m3u8')) {
      const controller = new AbortController();
      const timer = setTimeout(() => { controller.abort(); resolve('fail'); }, timeoutMs);
      fetch(url, { method: 'GET', mode: 'cors', signal: controller.signal })
        .then(res => { clearTimeout(timer); resolve(res.ok ? 'ok' : 'fail'); })
        .catch(() => {
          // Fallback to Hls or no-cors check for streams without CORS headers
          fetch(url, { method: 'GET', mode: 'no-cors', signal: controller.signal })
            .then(() => { clearTimeout(timer); resolve('ok'); })
            .catch(() => { clearTimeout(timer); resolve('fail'); });
        });
      return;
    }

    const probe = new Audio();
    probe.preload = 'metadata';
    let settled = false;
    const done = (res) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try { probe.pause(); probe.src = ''; probe.load(); } catch {}
      resolve(res);
    };
    const timer = setTimeout(() => done('fail'), timeoutMs);
    probe.addEventListener('loadedmetadata', () => done('ok'));
    probe.addEventListener('canplay', () => done('ok'));
    probe.addEventListener('error', () => done('fail'));
    probe.src = url;
    probe.load();
  });
}

function getAuditCandidates(scope) {
  const all = getAllLocalStations();
  if (scope === 'MAIN_ARABIC') {
    return all.filter(s => s.isCustom || !s.url.includes('qurango.net'));
  }
  if (scope === 'CURRENT_VIEW') {
    return getFilteredStations().filter(s => !s.isDirectory);
  }
  if (scope === 'FAVS') {
    const map = new Map(all.map(s => [s.id, s]));
    return state.favorites.map(id => map.get(id)).filter(Boolean);
  }
  return all;
}

function updateRestoreHiddenBtn() {
  const btn = document.getElementById('restoreHiddenBtn');
  const count = state.hiddenIds.length;
  if (count > 0) {
    btn.style.display = 'inline-flex';
    btn.textContent = `♻️ استعادة المخفي (${count})`;
  } else {
    btn.style.display = 'none';
  }
}

function openAuditModal(defaultScope = 'MAIN_ARABIC', autoStart = false) {
  setMenuOpen(false);
  document.getElementById('auditScopeSelect').value = defaultScope;
  updateRestoreHiddenBtn();
  document.getElementById('auditModal').classList.add('open');
  if (autoStart) startStationAudit();
}

function renderAuditResults() {
  const listEl = document.getElementById('auditResultsList');
  const bulkEl = document.getElementById('auditBulkActions');
  const brokenItems = state.auditItems.filter(it => it.status === 'fail');
  const okCount = state.auditItems.filter(it => it.status === 'ok' || it.status === 'fixed').length;
  const failCount = brokenItems.length;

  document.getElementById('auditOkBadge').textContent = `✅ ${okCount} شغال`;
  document.getElementById('auditFailBadge').textContent = `❌ ${failCount} متوقف`;
  bulkEl.style.display = (!state.auditRunning && failCount > 0) ? 'flex' : 'none';

  // Show broken first, then fixed, then working
  const sorted = [...state.auditItems].sort((a, b) => {
    const rank = { fail: 0, fixing: 1, checking: 2, fixed: 3, ok: 4 };
    return (rank[a.status] ?? 5) - (rank[b.status] ?? 5);
  });

  if (!sorted.length) {
    listEl.innerHTML = '<div class="empty-state" style="padding:20px;">لا توجد محطات في هذا النطاق.</div>';
    return;
  }

  listEl.innerHTML = '';
  sorted.forEach(item => {
    const row = document.createElement('div');
    row.className = 'audit-item' + (item.status === 'fail' ? ' broken' : (item.status === 'fixed' ? ' fixed' : ''));

    let statusText = '⏳ في الانتظار...';
    if (item.status === 'checking') statusText = '⏳ جاري الاختبار...';
    else if (item.status === 'ok') statusText = '✅ الرابط شغال';
    else if (item.status === 'fixed') statusText = '✅ تم إصلاح الرابط وتحديثه تلقائياً';
    else if (item.status === 'fixing') statusText = '🔄 جاري البحث عن رابط بديل شغال...';
    else if (item.status === 'fail') statusText = '❌ الرابط متوقف أو محجوب حالياً';

    row.innerHTML = `
      <div class="audit-item-info">
        <div class="audit-item-name">${escapeHtml(item.station.name)}</div>
        <div class="audit-item-meta">${escapeHtml(item.station.group || '')} • ${statusText}</div>
      </div>
      <div class="audit-item-actions">
        ${item.status === 'fail' ? `<button class="btn btn-sm btn-gold btn-fix-one" title="البحث تلقائياً عن رابط بديل شغال">🔄 إصلاح</button>` : ''}
        ${item.status === 'fail' ? `<button class="btn btn-sm btn-danger btn-hide-one" title="حذف/إخفاء المحطة المتوقفة">🗑️</button>` : ''}
        ${item.status === 'ok' || item.status === 'fixed' ? `<button class="btn btn-sm btn-play-one" title="تجربة التشغيل">▶</button>` : ''}
      </div>
    `;

    const fixBtn = row.querySelector('.btn-fix-one');
    if (fixBtn) fixBtn.onclick = () => autoFixSingleAuditItem(item);

    const hideBtn = row.querySelector('.btn-hide-one');
    if (hideBtn) hideBtn.onclick = () => removeOrHideStation(item.station, true);

    const playBtn = row.querySelector('.btn-play-one');
    if (playBtn) playBtn.onclick = () => playStation(item.station);

    listEl.appendChild(row);
  });
}

async function startStationAudit() {
  if (state.auditRunning) return;
  const scope = document.getElementById('auditScopeSelect').value;
  const candidates = getAuditCandidates(scope);
  if (!candidates.length) {
    showToast('لا توجد محطات لفحصها في هذا القسم');
    return;
  }

  state.auditRunning = true;
  state.auditAbort = false;
  state.auditItems = candidates.map(st => ({ station: st, status: 'checking' }));

  document.getElementById('auditProgressWrap').style.display = 'flex';
  document.getElementById('startAuditBtn').style.display = 'none';
  document.getElementById('stopAuditBtn').style.display = 'inline-flex';
  document.getElementById('auditProgressFill').style.width = '0%';
  document.getElementById('auditProgressText').textContent = `جاري فحص 0 / ${candidates.length}...`;
  renderAuditResults();

  let doneCount = 0;
  const BATCH_SIZE = 5;
  for (let i = 0; i < state.auditItems.length; i += BATCH_SIZE) {
    if (state.auditAbort) break;
    const batch = state.auditItems.slice(i, i + BATCH_SIZE);
    await Promise.all(batch.map(async (item) => {
      if (state.auditAbort) return;
      const res = await probeStreamAdvanced(item.station.url, 5500);
      item.status = res;
      state.healthStatus[item.station.id] = res;
      doneCount++;
      const pct = Math.round((doneCount / state.auditItems.length) * 100);
      document.getElementById('auditProgressFill').style.width = pct + '%';
      document.getElementById('auditProgressText').textContent = `جاري فحص ${doneCount} / ${state.auditItems.length} (${pct}%)`;
    }));
    renderAuditResults();
  }

  state.auditRunning = false;
  document.getElementById('startAuditBtn').style.display = 'inline-flex';
  document.getElementById('stopAuditBtn').style.display = 'none';

  const failCount = state.auditItems.filter(it => it.status === 'fail').length;
  const okCount = state.auditItems.filter(it => it.status === 'ok').length;
  document.getElementById('auditProgressText').textContent = state.auditAbort
    ? `تم إيقاف الفحص (${doneCount} / ${state.auditItems.length})`
    : `اكتمل الفحص: ${okCount} شغال ✅ • ${failCount} متوقف ❌`;

  renderAuditResults();
  renderStations();
}

async function findVerifiedReplacementUrl(station) {
  const hint = station.searchHint || station.name.replace(/\(.*?\)/g, '').trim();
  for (const base of RADIO_API_MIRRORS) {
    try {
      const url = `${base}/json/stations/byname/${encodeURIComponent(hint)}?limit=10&order=clickcount&reverse=true&hidebroken=true`;
      const res = await fetch(url);
      if (!res.ok) continue;
      const items = await res.json();
      for (const cand of items) {
        const u = (cand.url_resolved || cand.url || '').trim();
        if (!u || !u.startsWith('https://') || u === station.url) continue;
        const ok = await probeStreamAdvanced(u, 4500);
        if (ok === 'ok') return u;
      }
    } catch {}
  }
  return null;
}

async function autoFixSingleAuditItem(item) {
  item.status = 'fixing';
  renderAuditResults();
  const newUrl = await findVerifiedReplacementUrl(item.station);
  if (newUrl) {
    item.station.url = newUrl;
    if (item.station.isCustom) {
      const target = state.customStations.find(s => s.id === item.station.id);
      if (target) target.url = newUrl;
      saveJSON(STORAGE_KEYS.CUSTOM, state.customStations);
    } else {
      state.urlOverrides[item.station.id] = newUrl;
      saveJSON(STORAGE_KEYS.URL_OVERRIDES, state.urlOverrides);
    }
    state.healthStatus[item.station.id] = 'ok';
    item.status = 'fixed';
    showToast(`✅ تم إصلاح رابط "${item.station.name}" تلقائياً`);
  } else {
    item.status = 'fail';
    showToast(`لم يتم العثور على بديل شغال لـ "${item.station.name}" — يمكنك إزالتها`);
  }
  renderAuditResults();
  renderStations();
}

function removeOrHideStation(station, updateAuditList = false) {
  if (station.isCustom) {
    state.customStations = state.customStations.filter(s => s.id !== station.id);
    saveJSON(STORAGE_KEYS.CUSTOM, state.customStations);
  } else if (!state.hiddenIds.includes(station.id)) {
    state.hiddenIds.push(station.id);
    saveJSON(STORAGE_KEYS.HIDDEN_IDS, state.hiddenIds);
  }
  state.favorites = state.favorites.filter(id => id !== station.id);
  saveJSON(STORAGE_KEYS.FAVS, state.favorites);

  if (updateAuditList) {
    state.auditItems = state.auditItems.filter(it => it.station.id !== station.id);
    renderAuditResults();
  }
  updateRestoreHiddenBtn();
  renderNavAndTabs();
  renderStations();
  renderTasbihUI();
}

// Export Clean Updated stations.js Ready for Direct GitHub Upload
function exportCleanStationsJs() {
  const activeStations = getAllLocalStations();
  const cleaned = activeStations.map(st => {
    const copy = { id: st.id, name: st.name, url: st.url, group: st.group || 'محطاتي المضافة' };
    if (st.subtag) copy.subtag = st.subtag;
    if (st.searchHint) copy.searchHint = st.searchHint;
    if (st.surahs) {
      const isAll114 = Array.isArray(st.surahs.list) && st.surahs.list.length === 114;
      copy.surahs = {
        server: st.surahs.server,
        rewaya: st.surahs.rewaya,
        list: isAll114 ? 'all' : st.surahs.list
      };
    }
    return copy;
  });

  const fileContent = `// يونس راديو — بيانات القنوات والسور (محدثة ونظيفة ${APP_VERSION})
// تم تصديرها تلقائياً بعد فحص الروابط وإزالة المتوقف وإضافة الباقات الجديدة

const ALL_SURAH_NUMS = Array.from({ length: 114 }, (_, i) => i + 1);

const SURAH_NAMES = ${JSON.stringify(SURAH_NAMES)};

const RAW_BUILTIN_STATIONS = ${JSON.stringify(cleaned)};

const BUILTIN_STATIONS = RAW_BUILTIN_STATIONS.map(st => {
  if (st.surahs && st.surahs.list === 'all') {
    return { ...st, surahs: { ...st.surahs, list: ALL_SURAH_NUMS } };
  }
  return st;
});
`;

  const blob = new Blob([fileContent], { type: 'application/javascript;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'stations.js';
  a.click();
  showToast(`تم تنزيل stations.js نظيفاً (${cleaned.length} قناة) — ارفعه على GitHub ✅`);
}

// ==================== Verified Station Packs Importer ====================
const PACK_DEFAULT_GROUP = {
  EG: 'أغاني وترفيه',
  SA: 'أغاني وترفيه',
  GULF: 'أغاني وترفيه',
  LEVANT: 'أغاني وترفيه',
  SPORT: 'أخبار ومنوعات',
  TARAB: 'أغاني وترفيه',
  NEWS: 'أخبار ومنوعات',
  QURAN_API: 'إذاعات القرآن الكريم'
};

async function fetchRadioBrowser(endpoint) {
  for (const base of RADIO_API_MIRRORS) {
    try {
      const res = await fetch(base + endpoint);
      if (res.ok) return await res.json();
    } catch {}
  }
  return null;
}

function classifyRadioItem(item, packCode) {
  const txt = normalizeArabic(`${item.name || ''} ${item.tags || ''}`);
  if (packCode === 'QURAN_API' || txt.includes('quran') || txt.includes('قران') || txt.includes('قرآن') || txt.includes('سنه')) {
    return 'إذاعات القرآن الكريم';
  }
  if (packCode === 'NEWS' || packCode === 'SPORT' || txt.includes('news') || txt.includes('sport') || txt.includes('اخبار') || txt.includes('رياضه')) {
    return 'أخبار ومنوعات';
  }
  return PACK_DEFAULT_GROUP[packCode] || 'أغاني وترفيه';
}

async function loadStationPack(packCode) {
  state.activePackCode = packCode;
  state.packItems = [];
  state.packSelectedIds = new Set();
  updatePackImportBtn();

  const listEl = document.getElementById('packsResultsList');
  listEl.innerHTML = '<div class="empty-state" style="padding:24px;">⏳ جاري جلب الإذاعات الشغالة والموثّقة (HTTPS)...</div>';

  const existingUrls = new Set(getAllLocalStations().map(s => s.url.trim().toLowerCase()));
  const existingNames = new Set(getAllLocalStations().map(s => normalizeArabic(s.name)));
  let rawResults = [];

  if (packCode === 'QURAN_API') {
    try {
      const res = await fetch('https://mp3quran.net/api/v3/radios?language=ar');
      if (res.ok) {
        const json = await res.json();
        rawResults = (json.radios || []).map(r => ({
          id: 'mp3q-' + r.id,
          name: (r.name || '').trim(),
          url: (r.url || '').trim(),
          country: 'MP3Quran',
          bitrate: 128,
          codec: 'MP3',
          autoGroup: 'إذاعات القرآن الكريم'
        }));
      }
    } catch {}
  } else {
    let endpoints = [];
    if (packCode === 'EG') endpoints = ['/json/stations/bycountrycodeexact/EG?limit=60&order=clickcount&reverse=true&hidebroken=true'];
    else if (packCode === 'SA') endpoints = ['/json/stations/bycountrycodeexact/SA?limit=50&order=clickcount&reverse=true&hidebroken=true'];
    else if (packCode === 'GULF') {
      endpoints = [
        '/json/stations/bycountrycodeexact/AE?limit=25&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/bycountrycodeexact/KW?limit=15&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/bycountrycodeexact/QA?limit=15&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/bycountrycodeexact/OM?limit=10&order=clickcount&reverse=true&hidebroken=true'
      ];
    } else if (packCode === 'LEVANT') {
      endpoints = [
        '/json/stations/bycountrycodeexact/LB?limit=20&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/bycountrycodeexact/JO?limit=15&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/bycountrycodeexact/MA?limit=15&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/bycountrycodeexact/TN?limit=15&order=clickcount&reverse=true&hidebroken=true'
      ];
    } else if (packCode === 'SPORT') {
      endpoints = [
        '/json/stations/byname/sport?limit=40&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/bytag/arabic?limit=40&order=clickcount&reverse=true&hidebroken=true'
      ];
    } else if (packCode === 'TARAB') {
      endpoints = [
        '/json/stations/bytag/arabic?limit=60&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/byname/tarab?limit=25&order=clickcount&reverse=true&hidebroken=true'
      ];
    } else if (packCode === 'NEWS') {
      endpoints = [
        '/json/stations/bytag/arabic?limit=50&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/byname/arab?limit=40&order=clickcount&reverse=true&hidebroken=true'
      ];
    }

    const responses = await Promise.all(endpoints.map(ep => fetchRadioBrowser(ep)));
    const flat = responses.filter(Boolean).flat();
    rawResults = flat
      .filter(it => {
        if (it.lastcheckok !== 1) return false;
        const u = (it.url_resolved || it.url || '').trim();
        if (!u.startsWith('https://')) return false;
        if (packCode === 'SPORT') {
          const hay = normalizeArabic(`${it.name} ${it.tags} ${it.country}`);
          return hay.includes('sport') || hay.includes('رياض') || hay.includes('كوره') || hay.includes('on sport');
        }
        if (packCode === 'NEWS') {
          const hay = normalizeArabic(`${it.name} ${it.tags}`);
          return hay.includes('news') || hay.includes('talk') || hay.includes('اخبار') || hay.includes('ثقاف');
        }
        return true;
      })
      .map(it => ({
        id: 'pack-' + it.stationuuid,
        name: (it.name || '').trim(),
        url: (it.url_resolved || it.url).trim(),
        country: it.country || '',
        bitrate: it.bitrate || 0,
        codec: it.codec || '',
        autoGroup: classifyRadioItem(it, packCode)
      }));
  }

  // Deduplicate against existing channels and inside pack
  const seenUrls = new Set(existingUrls);
  const seenNames = new Set(existingNames);
  state.packItems = rawResults.filter(it => {
    const uKey = it.url.toLowerCase();
    const nKey = normalizeArabic(it.name);
    if (!it.name || !it.url.startsWith('https://') || seenUrls.has(uKey) || seenNames.has(nKey)) return false;
    seenUrls.add(uKey);
    seenNames.add(nKey);
    return true;
  }).slice(0, 50);

  renderPackResults();
}

function updatePackImportBtn() {
  document.getElementById('packImportSelectedBtn').textContent = `✅ إضافة المحدد (${state.packSelectedIds.size})`;
}

function renderPackResults() {
  const listEl = document.getElementById('packsResultsList');
  if (!state.packItems.length) {
    listEl.innerHTML = '<div class="empty-state" style="padding:22px;">جميع محطات هذه الباقة موجودة لديك بالفعل أو تعذر الجلب حالياً.</div>';
    updatePackImportBtn();
    return;
  }

  listEl.innerHTML = '';
  state.packItems.forEach(item => {
    const row = document.createElement('div');
    row.className = 'pack-item';
    const checked = state.packSelectedIds.has(item.id);
    row.innerHTML = `
      <input type="checkbox" class="pack-check" ${checked ? 'checked' : ''} />
      <div class="pack-item-info">
        <div class="pack-item-name">${escapeHtml(item.name)}</div>
        <div class="pack-item-meta">${escapeHtml(item.country || '')} • ${escapeHtml(item.autoGroup)} ${item.bitrate ? '• ' + item.bitrate + ' kbps' : ''} ${item.codec ? '• ' + escapeHtml(item.codec) : ''}</div>
      </div>
      <div class="pack-item-actions">
        <button class="btn btn-sm btn-preview-pack" title="تجربة التشغيل قبل الإضافة">▶ تجربة</button>
      </div>
    `;

    const cb = row.querySelector('.pack-check');
    cb.onchange = () => {
      if (cb.checked) state.packSelectedIds.add(item.id);
      else state.packSelectedIds.delete(item.id);
      updatePackImportBtn();
    };

    row.querySelector('.btn-preview-pack').onclick = () => {
      playStation({ ...item, group: item.autoGroup, isDirectory: true });
    };

    listEl.appendChild(row);
  });
  updatePackImportBtn();
}

// Bind v2.1 Audit & Packs Events
document.getElementById('openAuditBtn').onclick = () => openAuditModal('MAIN_ARABIC', false);
document.getElementById('startAuditBtn').onclick = startStationAudit;
document.getElementById('stopAuditBtn').onclick = () => { state.auditAbort = true; };

document.getElementById('autoFixAllBrokenBtn').onclick = async () => {
  const broken = state.auditItems.filter(it => it.status === 'fail');
  if (!broken.length) return;
  showToast(`جاري محاولة إصلاح ${broken.length} محطة متوقفة تلقائياً...`);
  for (const item of broken) {
    await autoFixSingleAuditItem(item);
  }
};

document.getElementById('hideAllBrokenBtn').onclick = () => {
  const broken = state.auditItems.filter(it => it.status === 'fail');
  if (!broken.length) return;
  const count = broken.length;
  broken.forEach(item => removeOrHideStation(item.station, false));
  state.auditItems = state.auditItems.filter(it => it.status !== 'fail');
  renderAuditResults();
  showToast(`تمت إزالة/إخفاء ${count} محطة متوقفة بنجاح ✅`);
};

document.getElementById('restoreHiddenBtn').onclick = () => {
  state.hiddenIds = [];
  saveJSON(STORAGE_KEYS.HIDDEN_IDS, state.hiddenIds);
  updateRestoreHiddenBtn();
  renderNavAndTabs();
  renderStations();
  renderTasbihUI();
  showToast('تمت استعادة جميع المحطات المخفية ♻️');
};

document.getElementById('exportStationsJsBtn').onclick = exportCleanStationsJs;
document.getElementById('exportStationsJsBtn2').onclick = exportCleanStationsJs;

const openPacksHandler = () => {
  setMenuOpen(false);
  document.getElementById('packsModal').classList.add('open');
  if (!state.packItems.length) loadStationPack(state.activePackCode);
};
document.getElementById('openPacksBtn').onclick = openPacksHandler;
document.getElementById('topOpenPacksBtn').onclick = openPacksHandler;

document.getElementById('packPresetChips').addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  document.querySelectorAll('#packPresetChips .chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  loadStationPack(chip.dataset.pack);
});

document.getElementById('packSelectAllBtn').onclick = () => {
  if (state.packSelectedIds.size === state.packItems.length) {
    state.packSelectedIds.clear();
  } else {
    state.packItems.forEach(it => state.packSelectedIds.add(it.id));
  }
  renderPackResults();
};

document.getElementById('packImportSelectedBtn').onclick = () => {
  if (!state.packSelectedIds.size) {
    showToast('حدد محطة واحدة على الأقل للإضافة');
    return;
  }
  const targetSel = document.getElementById('packTargetGroupSelect').value;
  let added = 0;
  state.packItems.forEach(it => {
    if (!state.packSelectedIds.has(it.id)) return;
    const grp = targetSel === 'AUTO' ? it.autoGroup : targetSel;
    state.customStations.unshift({
      id: 'custom-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      name: it.name,
      url: it.url,
      group: grp,
      subtag: `${it.country || 'بث مباشر'}${it.bitrate ? ' • ' + it.bitrate + ' kbps' : ''}`,
      searchHint: it.name.split(' ').slice(0, 2).join(' '),
      isCustom: true
    });
    added++;
  });
  saveJSON(STORAGE_KEYS.CUSTOM, state.customStations);
  state.packItems = state.packItems.filter(it => !state.packSelectedIds.has(it.id));
  state.packSelectedIds.clear();
  renderPackResults();
  renderNavAndTabs();
  renderStations();
  renderTasbihUI();
  showToast(`تمت إضافة ${added} محطة شغالة بنجاح ✅`);
};


// ==================== v3.0 App Edition: Graphics, Visualizer, Ambient Mixer, Sheet & Mobile UX ====================

// Custom crisp vector SVG avatars per station category
const VECTOR_ICONS = {
  quran: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-2.8 2.2-5 4.8-5 8h10c0-3.2-2.2-5.8-5-8z"/><path d="M5 11v9h14v-9"/><path d="M9 20v-4a3 3 0 0 1 6 0v4"/></svg>`,
  reciter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>`,
  azkar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z"/></svg>`,
  news: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M12 3a14 14 0 0 0 0 18"/><path d="M12 3a14 14 0 0 1 0 18"/></svg>`,
  music: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  radio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="12" rx="3"/><path d="M7 8l9-5"/><circle cx="8.5" cy="14" r="2.5"/><line x1="14" y1="12" x2="17" y2="12"/><line x1="14" y1="16" x2="17" y2="16"/></svg>`
};

function getStationVisualMeta(station) {
  const g = (station && station.group) || '';
  if (g === 'إذاعات القرآن الكريم' || g === 'تلاوات متنوعة' || g === 'ترجمات المعاني') {
    return { cls: 'av-quran', mood: 'quran', svg: VECTOR_ICONS.quran, emoji: '🕌' };
  }
  if (g === 'القرّاء' || (station && station.surahs)) {
    return { cls: 'av-quran', mood: 'quran', svg: VECTOR_ICONS.reciter, emoji: '🎙️' };
  }
  if (g === 'الأذكار والرقية' || g === 'التفسير والسيرة والحديث') {
    return { cls: 'av-azkar', mood: 'azkar', svg: VECTOR_ICONS.azkar, emoji: '📿' };
  }
  if (g === 'أخبار ومنوعات') {
    return { cls: 'av-news', mood: 'news', svg: VECTOR_ICONS.news, emoji: '📰' };
  }
  if (g === 'أغاني وترفيه') {
    return { cls: 'av-music', mood: 'music', svg: VECTOR_ICONS.music, emoji: '🎵' };
  }
  return { cls: 'av-default', mood: 'quran', svg: VECTOR_ICONS.radio, emoji: '📻' };
}

function applyStationMood(station) {
  const meta = getStationVisualMeta(station);
  document.documentElement.setAttribute('data-mood', meta.mood);
}

// ===== Live 60fps Canvas Audio Visualizer (100% CORS-Safe across all MP3/AAC/HLS streams) =====
const MOOD_COLORS = {
  quran: ['#10b981', '#34d399', '#38bdf8'],
  azkar: ['#f59e0b', '#fbbf24', '#10b981'],
  news: ['#38bdf8', '#60a5fa', '#2dd4bf'],
  music: ['#a78bfa', '#f472b6', '#38bdf8']
};

function startVisualizerLoop() {
  const miniCanvas = document.getElementById('miniVizCanvas');
  const sheetCanvas = document.getElementById('sheetVizCanvas');
  const zenCanvas = document.getElementById('zenVizCanvas');

  const drawBars = (canvas, barCount, t, active, volScale, colors) => {
    if (!canvas || canvas.offsetParent === null) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const grad = ctx.createLinearGradient(0, h, w, 0);
    grad.addColorStop(0, colors[0]);
    grad.addColorStop(0.5, colors[1]);
    grad.addColorStop(1, colors[2]);
    ctx.fillStyle = grad;

    const gap = Math.max(3, Math.floor(w / (barCount * 2.8)));
    const barW = Math.max(3, (w - gap * (barCount + 1)) / barCount);

    for (let i = 0; i < barCount; i++) {
      const norm = i / Math.max(1, barCount - 1);
      const centerWeight = 1 - Math.abs(norm - 0.5) * 1.15;
      let amp = 0.08;
      if (active) {
        const wave1 = Math.sin(t * 5.2 + i * 0.58);
        const wave2 = Math.cos(t * 3.1 - i * 0.92);
        const wave3 = Math.sin(t * 7.8 + i * 1.35);
        const raw = (wave1 * 0.45 + wave2 * 0.35 + wave3 * 0.2 + 1) * 0.5;
        amp = (0.14 + raw * 0.78 * centerWeight) * Math.max(0.25, volScale);
      } else {
        amp = 0.08 + 0.04 * Math.sin(t * 1.8 + i * 0.4);
      }
      const bh = Math.max(5, Math.min(h - 6, amp * h));
      const x = gap + i * (barW + gap);
      const y = (h - bh) / 2;
      const r = Math.min(barW / 2, bh / 2);

      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(x, y, barW, bh, r);
      } else {
        ctx.rect(x, y, barW, bh);
      }
      ctx.fill();
    }
  };

  let phase = 0;
  let lastDrawTs = 0;
  const sheetEl = document.getElementById('nowPlayingSheet');
  const zenEl = document.getElementById('zenOverlay');
  const carEl = document.getElementById('carOverlay');
  const carCanvas = document.getElementById('carVizCanvas');
  let cachedTheme = '';
  let themeColors = ['#14b8a6', '#2dd4bf', '#fbbf24'];

  const getThemeVizColors = () => {
    const t = document.documentElement.getAttribute('data-theme') || 'nabawi';
    if (t !== cachedTheme) {
      cachedTheme = t;
      const cs = getComputedStyle(document.documentElement);
      const acc = (cs.getPropertyValue('--accent') || '#14b8a6').trim();
      const gld = (cs.getPropertyValue('--gold') || '#fbbf24').trim();
      const accH = (cs.getPropertyValue('--accent-hover') || acc).trim();
      themeColors = [acc, gld, accH];
    }
    return themeColors;
  };

  const tick = (nowTs) => {
    requestAnimationFrame(tick);
    if (document.hidden) return;
    const sheetOpen = sheetEl && sheetEl.classList.contains('open');
    const zenOpen = zenEl && zenEl.classList.contains('open');
    const carOpen = carEl && carEl.classList.contains('open');
    const miniHidden = document.body.classList.contains('v8-player-hidden');
    if (miniHidden && !sheetOpen && !zenOpen && !carOpen) return;

    const minFrameMs = state.isPlaying ? 32 : 160;
    if (nowTs - lastDrawTs < minFrameMs) return;
    lastDrawTs = nowTs;

    phase += state.isPlaying ? 0.06 : 0.035;
    const colors = getThemeVizColors();
    const active = state.isPlaying && !audio.muted;
    const volScale = state.targetVolume;

    if (!miniHidden) drawBars(miniCanvas, 10, phase, active, volScale, colors);
    if (sheetOpen) drawBars(sheetCanvas, 34, phase, active, volScale, colors);
    if (zenOpen) drawBars(zenCanvas, 28, phase, active, volScale, colors);
    if (carOpen) drawBars(carCanvas, 26, phase, active, volScale, colors);
  };
  requestAnimationFrame(tick);
}

// ===== Wake Lock API (Keeps screen awake in Car Mode, Zen Mode, or Manual Toggle) =====
let wakeLockSentinel = null;
let wakeLockManual = false;

async function requestWakeLock(isAuto = false) {
  if (!('wakeLock' in navigator)) return;
  try {
    if (!wakeLockSentinel) {
      wakeLockSentinel = await navigator.wakeLock.request('screen');
      wakeLockSentinel.addEventListener('release', () => {
        wakeLockSentinel = null;
        updateWakeLockBtnUI();
      });
    }
    if (!isAuto) wakeLockManual = true;
    updateWakeLockBtnUI();
  } catch {}
}

async function releaseWakeLockIfAuto() {
  if (wakeLockManual) return;
  if (wakeLockSentinel) {
    try { await wakeLockSentinel.release(); } catch {}
    wakeLockSentinel = null;
    updateWakeLockBtnUI();
  }
}

async function toggleManualWakeLock() {
  if (!('wakeLock' in navigator)) {
    showToast('متصفحك لا يدعم قفل إضاءة الشاشة');
    return;
  }
  if (wakeLockManual && wakeLockSentinel) {
    wakeLockManual = false;
    try { await wakeLockSentinel.release(); } catch {}
    wakeLockSentinel = null;
    showToast('تم إيقاف قفل إضاءة الشاشة');
  } else {
    await requestWakeLock(false);
    showToast('الشاشة ستبقى مضيئة 💡');
  }
  updateWakeLockBtnUI();
}

function updateWakeLockBtnUI() {
  const btn = document.getElementById('npWakeLockBtn');
  if (!btn) return;
  const active = !!wakeLockSentinel;
  btn.classList.toggle('active', active);
  btn.textContent = active ? '💡 الشاشة مضيئة' : '💡 إبقاء الشاشة';
}

// ===== Pure Web Audio API Offline Ambient Soundscape Mixer (Rain / Ocean / Warm Noise) =====
const ambientEngine = {
  ctx: null,
  source: null,
  gain: null,
  lfo: null,
  mode: 'off',
  volume: 0.30
};

function stopAmbientSound() {
  try {
    if (ambientEngine.source) { ambientEngine.source.stop(); ambientEngine.source.disconnect(); }
    if (ambientEngine.lfo) { ambientEngine.lfo.stop(); ambientEngine.lfo.disconnect(); }
  } catch {}
  ambientEngine.source = null;
  ambientEngine.lfo = null;
  ambientEngine.mode = 'off';
  updateAmbientUI();
}

function startAmbientSound(mode) {
  stopAmbientSound();
  if (mode === 'off') return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) { showToast('المتصفح لا يدعم Web Audio'); return; }
    if (!ambientEngine.ctx) ambientEngine.ctx = new Ctx();
    const ctx = ambientEngine.ctx;
    if (ctx.state === 'suspended') ctx.resume();

    // Generate 4 seconds of seamless stereo noise buffer
    const bufSize = ctx.sampleRate * 4;
    const buffer = ctx.createBuffer(2, bufSize, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let lastOut = 0;
      for (let i = 0; i < bufSize; i++) {
        const white = Math.random() * 2 - 1;
        // Brown/Pink hybrid smoothing
        lastOut = (lastOut + 0.04 * white) / 1.04;
        data[i] = mode === 'rain' ? (white * 0.25 + lastOut * 2.2) : (lastOut * 3.2);
      }
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    if (mode === 'rain') {
      filter.type = 'bandpass';
      filter.frequency.value = 1100;
      filter.Q.value = 0.6;
      gain.gain.value = ambientEngine.volume * 0.35;
    } else if (mode === 'ocean') {
      filter.type = 'lowpass';
      filter.frequency.value = 460;
      gain.gain.value = ambientEngine.volume * 0.42;
      // Slow breathing LFO to simulate ocean waves
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.14;
      lfoGain.gain.value = 220;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();
      ambientEngine.lfo = lfo;
    } else {
      // Warm brown noise for calm focus
      filter.type = 'lowpass';
      filter.frequency.value = 320;
      gain.gain.value = ambientEngine.volume * 0.45;
    }

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();

    ambientEngine.source = src;
    ambientEngine.gain = gain;
    ambientEngine.mode = mode;
    updateAmbientUI();
  } catch {
    showToast('تعذر تشغيل الصوت الخلفي');
  }
}

function updateAmbientUI() {
  const labels = { off: 'متوقف', rain: '🌧️ مطر هادئ', ocean: '🌊 أمواج البحر', warm: '🔥 ضجيج دافئ' };
  const tag = document.getElementById('ambientActiveTag');
  if (tag) tag.textContent = labels[ambientEngine.mode] || 'متوقف';
  document.querySelectorAll('#ambientPills [data-amb]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.amb === ambientEngine.mode);
  });
}

// ===== Expanded "Now Playing" Bottom Sheet Sync & Gestures =====
function syncNowPlayingSheetUI() {
  const sheet = document.getElementById('nowPlayingSheet');
  if (!sheet) return;
  sheet.classList.toggle('is-playing', state.isPlaying);

  const st = state.currentStation;
  const meta = getStationVisualMeta(st);
  document.getElementById('npDiscArt').textContent = state.currentSurah ? '📖' : meta.emoji;
  document.getElementById('npCategoryLabel').textContent = st ? (st.group || 'بث مباشر') : 'يونس راديو • بث مباشر';
  document.getElementById('npStationName').textContent = st ? playerName.textContent : 'اختر قناة لبدء الاستماع';
  document.getElementById('npStatusText').textContent = playerStatus.textContent || 'جاهز للتشغيل';
  document.getElementById('npStatusDot').className = statusDot.className;
  document.getElementById('npPlayBtn').textContent = state.isPlaying ? '⏸' : '▶';

  const npSurahBox = document.getElementById('npSurahBox');
  npSurahBox.classList.toggle('visible', !!state.currentSurah);
  document.getElementById('npSpeedBtn').textContent = `${SPEED_OPTIONS[state.speedIdx]}x`;

  const favBtn = document.getElementById('npFavBtn');
  const isFav = st && state.favorites.includes(st.id);
  favBtn.classList.toggle('active', !!isFav);
  favBtn.textContent = isFav ? '★ بالمفضلة' : '☆ المفضلة';

  const sleepVal = Number(sleepTimerSelect.value || 0);
  const tBtn = document.getElementById('npTimerCycleBtn');
  tBtn.classList.toggle('active', sleepVal > 0);
  tBtn.textContent = sleepVal > 0 ? `⏱️ النوم: ${sleepVal}د` : '⏱️ النوم: إيقاف';
  updateWakeLockBtnUI();
}

function openNowPlayingSheet() {
  syncNowPlayingSheetUI();
  const sheet = document.getElementById('nowPlayingSheet');
  sheet.classList.add('open');
  sheet.setAttribute('aria-hidden', 'false');
}

function closeNowPlayingSheet() {
  const sheet = document.getElementById('nowPlayingSheet');
  sheet.classList.remove('open');
  sheet.setAttribute('aria-hidden', 'true');
}

// Sync Mobile Bottom Navigation Active Highlight
function syncBottomNavActive(catId) {
  document.querySelectorAll('#mobileBottomNav .bnav-btn').forEach(btn => {
    const target = btn.dataset.bnav;
    const isRadioSub = !['HOME', 'MY_DAY', 'MUSHAF', 'WORSHIP', 'LIBRARY'].includes(catId);
    const match = (target === catId) || (target === 'ALL' && isRadioSub) || (target === 'WORSHIP' && catId === 'MY_DAY');
    btn.classList.toggle('active', match);
  });
}

// ===== Bind v3.0 Interactions =====
document.getElementById('playerInfoExpandTrigger').onclick = (e) => {
  if (e.target.closest('#findAltBtn')) return;
  openNowPlayingSheet();
};
document.getElementById('expandSheetBtn').onclick = (e) => {
  e.stopPropagation();
  openNowPlayingSheet();
};
document.getElementById('closeNpSheetBtn').onclick = closeNowPlayingSheet;
document.getElementById('npDragHandle').onclick = closeNowPlayingSheet;
document.getElementById('npPlayBtn').onclick = togglePlayPause;
document.getElementById('npPrevBtn').onclick = () => playAdjacent(-1);
document.getElementById('npNextBtn').onclick = () => playAdjacent(1);
document.getElementById('npShareBtn').onclick = () => shareStationLink(state.currentStation, state.currentSurah ? state.currentSurah.surahNum : null);
document.getElementById('npFavBtn').onclick = () => {
  if (!state.currentStation || state.currentStation.isDirectory) {
    showToast('اختر قناة محفوظة لإضافتها للمفضلة');
    return;
  }
  toggleFavorite(state.currentStation.id);
  syncNowPlayingSheetUI();
  if (window.v4SyncPipWindow) window.v4SyncPipWindow();
  if (window.v4RenderSpeedDial) window.v4RenderSpeedDial();
  if (window.v41SyncIsland) window.v41SyncIsland();
  if (window.v91SyncProModes) window.v91SyncProModes();
};
document.getElementById('npWakeLockBtn').onclick = toggleManualWakeLock;
document.getElementById('npZenBtn').onclick = () => { closeNowPlayingSheet(); document.getElementById('openZenBtn').click(); };
document.getElementById('npCarBtn').onclick = () => { closeNowPlayingSheet(); document.getElementById('openCarBtn').click(); };

const SLEEP_CYCLE = [0, 15, 30, 45, 60];
document.getElementById('npTimerCycleBtn').onclick = () => {
  const cur = Number(sleepTimerSelect.value || 0);
  const next = SLEEP_CYCLE[(SLEEP_CYCLE.indexOf(cur) + 1) % SLEEP_CYCLE.length];
  sleepTimerSelect.value = String(next);
  setSleepTimer(next);
  syncNowPlayingSheetUI();
  if (window.v4SyncPipWindow) window.v4SyncPipWindow();
  if (window.v4RenderSpeedDial) window.v4RenderSpeedDial();
  if (window.v41SyncIsland) window.v41SyncIsland();
  if (window.v91SyncProModes) window.v91SyncProModes();
};

// Surah controls inside Sheet
document.getElementById('npSurahSeek').oninput = (e) => {
  if (state.currentSurah) audio.currentTime = Number(e.target.value);
};
document.getElementById('npSeekBack').onclick = () => document.getElementById('seekBackBtn').click();
document.getElementById('npSeekFwd').onclick = () => document.getElementById('seekFwdBtn').click();
document.getElementById('npSpeedBtn').onclick = () => {
  speedToggleBtn.click();
  syncNowPlayingSheetUI();
  if (window.v4SyncPipWindow) window.v4SyncPipWindow();
  if (window.v4RenderSpeedDial) window.v4RenderSpeedDial();
  if (window.v41SyncIsland) window.v41SyncIsland();
  if (window.v91SyncProModes) window.v91SyncProModes();
};
document.getElementById('npReadTextBtn').onclick = () => {
  closeNowPlayingSheet();
  openQuranTextModal();
};

// Ambient Mixer Events
document.getElementById('ambientPills').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-amb]');
  if (!btn) return;
  startAmbientSound(btn.dataset.amb);
});
document.getElementById('ambientVolSlider').oninput = (e) => {
  const v = Number(e.target.value);
  document.getElementById('ambientVolPct').textContent = v + '%';
  ambientEngine.volume = v / 100;
  if (ambientEngine.gain && ambientEngine.ctx) {
    const mult = ambientEngine.mode === 'rain' ? 0.35 : 0.43;
    ambientEngine.gain.gain.setTargetAtTime(ambientEngine.volume * mult, ambientEngine.ctx.currentTime, 0.08);
  }
};

// Mobile Bottom Navigation Bar Events
document.getElementById('mobileBottomNav').addEventListener('click', (e) => {
  const btn = e.target.closest('.bnav-btn');
  if (!btn) return;
  const target = btn.dataset.bnav;
  if (target === 'MORE') {
    setMenuOpen(true);
  } else {
    switchCategory(target);
  }
});

// Swipe Gestures: Mini Player (Left/Right = Next/Prev) & Expanded Sheet (Swipe Down = Close)
(function initTouchGestures() {
  let startX = 0, startY = 0;
  const miniBar = document.getElementById('playerBar');
  miniBar.addEventListener('touchstart', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  miniBar.addEventListener('touchend', (e) => {
    if (!startX && !startY) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    startX = 0; startY = 0;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      playAdjacent(dx < 0 ? 1 : -1);
    } else if (dy < -65 && Math.abs(dy) > Math.abs(dx) * 1.4) {
      openNowPlayingSheet();
    }
  }, { passive: true });

  const sheet = document.getElementById('nowPlayingSheet');
  let sheetY = 0;
  sheet.addEventListener('touchstart', (e) => {
    if (sheet.scrollTop > 10 || e.target.tagName === 'INPUT') { sheetY = 0; return; }
    sheetY = e.touches[0].clientY;
  }, { passive: true });
  sheet.addEventListener('touchend', (e) => {
    if (!sheetY) return;
    const dy = e.changedTouches[0].clientY - sheetY;
    sheetY = 0;
    if (dy > 95) closeNowPlayingSheet();
  }, { passive: true });
})();

// Install Guide Modal Triggers
const openInstallModal = () => {
  setMenuOpen(false);
  const m = document.getElementById('installModal');
  m.classList.add('open');
  const mb = m.querySelector('.modal-body');
  if (mb) mb.scrollTop = 0;
};
document.getElementById('openInstallGuideBtn').onclick = openInstallModal;
document.getElementById('topInstallBtn').onclick = () => {
  if (state.deferredInstallPrompt) {
    document.getElementById('installPwaBtn').click();
  } else {
    openInstallModal();
  }
};

// ==================== Unified App Initializer (invoked after v4-features.js loads) ====================
window.initYounisRadio = function initYounisRadio() {
  if (window.v4InitBeforeRender) window.v4InitBeforeRender();
  setTheme(loadJSON(STORAGE_KEYS.THEME, 'nabawi'));
  setupSmartBanner();
  renderNavAndTabs();
  renderStations();
  renderTasbihUI();
  loadPrayerTimes();
  handleStartupSelection();
  startVisualizerLoop();
  setInterval(updatePrayerUI, 1000);
};
