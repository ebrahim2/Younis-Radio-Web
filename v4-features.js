// يونس راديو — وحدة المزايا المتقدمة (الإصدار v4.0 — Ultimate Edition)
// تتضمن: التفسير الميسّر وبطاقة الآية، الأذكار التفاعلية، الختمة والتكرار والعلامات المرجعية،
// التحميل بدون إنترنت، بوصلة القبلة، النافذة العائمة (PiP)، كود QR، الاختصار السريع 1-9،
// الثيمات الخمسة، قوائم التشغيل المخصصة، البودكاست العربي (RSS)، مؤشر الجودة، ومنبّه الإذاعة.
'use strict';

(function initV4Module() {
  const V4_KEYS = {
    KHATMAH: 'younis_v4_khatmah',
    BOOKMARKS: 'younis_v4_bookmarks',
    OFFLINE_INDEX: 'younis_v4_offline_surahs',
    AZKAR_PROG: 'younis_v4_azkar_prog',
    PLAYLISTS: 'younis_v4_playlists',
    CUSTOM_PODCASTS: 'younis_v4_custom_podcasts',
    ALARM: 'younis_v4_alarm'
  };

  const OFFLINE_CACHE_NAME = 'younis-offline-surahs-v4';

  const DEFAULT_PLAYLISTS = [
    { id: 'pl-morning', name: '🌅 الصباح', stationIds: ['cairo', 'athkar-sabah', 'radio-masr'] },
    { id: 'pl-work', name: '💼 الشغل والتركيز', stationIds: ['saudi', 'maher', 'sakeenah'] },
    { id: 'pl-car', name: '🚗 السيارة', stationIds: ['nogoum-fm', 'radio-9090', 'umm-kulthum'] },
    { id: 'pl-sleep', name: '🌙 قبل النوم', stationIds: ['surah-al-mulk', 'salma', 'athkar-masa'] }
  ];

  const v4 = {
    khatmahDone: new Set(loadJSON(V4_KEYS.KHATMAH, [])),
    bookmarks: loadJSON(V4_KEYS.BOOKMARKS, []), // [{ id, stationId, stationName, surahNum, timeSec, label }]
    offlineIndex: loadJSON(V4_KEYS.OFFLINE_INDEX, {}), // { url: { stationId, surahNum, name } }
    surahLoop: false,
    tafsirCache: {}, // { surahNum: [ayahTafsirStrings] }
    selectedAyah: null, // { surahNum, ayahNum, text, tafsir }
    azkarTab: 'morning',
    azkarState: loadJSON(V4_KEYS.AZKAR_PROG, { day: todayKey(), remaining: {} }),
    playlists: loadJSON(V4_KEYS.PLAYLISTS, DEFAULT_PLAYLISTS),
    activePlaylistId: null,
    customPodcasts: loadJSON(V4_KEYS.CUSTOM_PODCASTS, []),
    activePodcastId: CURATED_PODCASTS[0] ? CURATED_PODCASTS[0].id : null,
    podcastEpisodesCache: {},
    podcastLoading: false,
    currentEpisode: null,
    alarm: loadJSON(V4_KEYS.ALARM, { enabled: false, time: '06:00', stationId: 'cairo', lastFiredDay: '' }),
    qiblaBearing: 0,
    compassActive: false,
    pipWindow: null,
    qrMode: 'current',
    qrCurrentUrl: ''
  };

  if (v4.playlists.length && !v4.activePlaylistId) {
    v4.activePlaylistId = v4.playlists[0].id;
  }

  // ==================== 1. Speed Dial 1-9 Strip ====================
  function getSpeedDialStations() {
    const allMap = new Map(getAllLocalStations().map(s => [s.id, s]));
    const favs = state.favorites.map(id => allMap.get(id)).filter(Boolean);
    if (favs.length >= 6) return favs.slice(0, 9);
    const seen = new Set(favs.map(s => s.id));
    const extras = getAllLocalStations().filter(s => !seen.has(s.id)).slice(0, 9 - favs.length);
    return [...favs, ...extras].slice(0, 9);
  }

  window.v4RenderSpeedDial = function v4RenderSpeedDial() {
    const bar = document.getElementById('speedDialBar');
    if (!bar) return;
    const items = getSpeedDialStations();
    if (!items.length) { bar.style.display = 'none'; return; }
    bar.style.display = (typeof state !== 'undefined' && state.activeCategory === 'HOME') ? 'none' : 'flex';
    bar.innerHTML = '<span class="sd-label">⚡ سريع (1–9):</span>';
    items.forEach((st, idx) => {
      const isActive = state.currentStation && state.currentStation.id === st.id && !state.currentSurah;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sd-chip' + (isActive ? ' active' : '');
      btn.title = `اضغط رقم ${idx + 1} لتشغيل ${st.name}`;
      btn.innerHTML = `<span class="sd-num">${idx + 1}</span><span class="sd-name">${escapeHtml(st.name)}</span>`;
      btn.onclick = () => {
        state.activeQueue = items;
        playStation(st);
      };
      bar.appendChild(btn);
    });
    if (window.v91CenterActiveTab) window.v91CenterActiveTab(bar);
  };

  window.v4PlaySpeedDialIndex = function v4PlaySpeedDialIndex(idx) {
    const items = getSpeedDialStations();
    if (idx >= 0 && idx < items.length) {
      state.activeQueue = items;
      playStation(items[idx]);
      showToast(`⚡ اختصار #${idx + 1}: ${items[idx].name}`);
    }
  };

  // ==================== 2. Tap-to-Tafsir & Ayah Share Card (Canvas PNG) ====================
  window.v4OpenQuranTextEnhanced = async function v4OpenQuranTextEnhanced() {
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
    document.getElementById('tafsirDrawer').classList.remove('open');
    document.getElementById('quranTextModal').classList.add('open');

    if (state.quranTextCache['v4_' + surahNum]) {
      box.innerHTML = state.quranTextCache['v4_' + surahNum];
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
        return `<span class="ayah-clickable" data-surah="${surahNum}" data-ayah="${a.numberInSurah}" data-text="${escapeHtml(txt)}">${escapeHtml(txt)}<span class="ayah-num">${a.numberInSurah}</span></span>`;
      }).join(' ');

      state.quranTextCache['v4_' + surahNum] = html;
      box.innerHTML = html;
    } catch {
      box.innerHTML = '<div style="text-align:center; padding:24px; color:var(--danger);">تعذر تحميل نص السورة حالياً، تأكد من الاتصال بالإنترنت.</div>';
    }
  };

  async function showAyahTafsir(surahNum, ayahNum, ayahText, el) {
    document.querySelectorAll('#quranTextBox .ayah-clickable.selected').forEach(x => x.classList.remove('selected'));
    if (el) el.classList.add('selected');

    const drawer = document.getElementById('tafsirDrawer');
    const titleEl = document.getElementById('tafsirTitle');
    const bodyEl = document.getElementById('tafsirBody');
    const sName = SURAH_NAMES[surahNum - 1] || surahNum;

    titleEl.textContent = `📖 التفسير الميسّر — سورة ${sName} (آية ${ayahNum})`;
    bodyEl.textContent = '⏳ جاري جلب التفسير الميسّر...';
    drawer.classList.add('open');
    drawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    v4.selectedAyah = { surahNum, ayahNum, sName, text: ayahText, tafsir: '' };

    try {
      if (!v4.tafsirCache[surahNum]) {
        const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/ar.muyassar`);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const json = await res.json();
        v4.tafsirCache[surahNum] = (json.data.ayahs || []).map(a => a.text);
      }
      const tafsirTxt = v4.tafsirCache[surahNum][ayahNum - 1] || 'التفسير غير متوفر لهذه الآية حالياً.';
      v4.selectedAyah.tafsir = tafsirTxt;
      bodyEl.textContent = tafsirTxt;
    } catch {
      bodyEl.textContent = 'تعذر تحميل التفسير حالياً، تأكد من الاتصال بالإنترنت.';
    }
  }

  function downloadAyahShareCard() {
    if (!v4.selectedAyah) return;
    const { sName, ayahNum, text } = v4.selectedAyah;
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');

    // Deep Emerald-Midnight gradient background
    const grad = ctx.createLinearGradient(0, 0, 1080, 1080);
    grad.addColorStop(0, '#071426');
    grad.addColorStop(0.55, '#0b3b36');
    grad.addColorStop(1, '#071a2f');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1080);

    // Subtle radial ambient glow
    const rad = ctx.createRadialGradient(540, 460, 40, 540, 460, 480);
    rad.addColorStop(0, 'rgba(16, 185, 129, 0.22)');
    rad.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 1080, 1080);

    // Ornamental double gold/emerald frame
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.65)';
    ctx.lineWidth = 4;
    ctx.strokeRect(52, 52, 976, 976);
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(72, 72, 936, 936);

    // Header label
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 34px Cairo, Tahoma, sans-serif';
    ctx.fillText(`﴿ سورة ${sName} • الآية ${ayahNum} ﴾`, 540, 160);

    // Word-wrap Arabic Ayah text cleanly
    const fontSize = text.length > 260 ? 36 : (text.length > 150 ? 44 : 52);
    ctx.fillStyle = '#f8fafc';
    ctx.font = `700 ${fontSize}px Amiri, "Traditional Arabic", serif`;
    const maxWidth = 840;
    const words = text.split(' ');
    const lines = [];
    let currentLine = '';
    for (const w of words) {
      const test = currentLine ? currentLine + ' ' + w : w;
      if (ctx.measureText(test).width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = w;
      } else {
        currentLine = test;
      }
    }
    if (currentLine) lines.push(currentLine);

    const lineH = Math.round(fontSize * 1.85);
    const totalH = lines.length * lineH;
    let startY = Math.max(255, 535 - totalH / 2 + lineH / 2);
    lines.slice(0, 9).forEach((ln, i) => {
      ctx.fillText(ln, 540, startY + i * lineH);
    });

    // Footer branding
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 28px Cairo, Tahoma, sans-serif';
    ctx.fillText('📻 يونس راديو — القرآن الكريم والإذاعات العربية', 540, 965);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `ayah-${sName}-${ayahNum}.png`;
    a.click();
    showToast('تم حفظ بطاقة الآية المصممة 🖼️');
  }

  document.getElementById('quranTextBox').addEventListener('click', (e) => {
    const span = e.target.closest('.ayah-clickable');
    if (!span) return;
    showAyahTafsir(Number(span.dataset.surah), Number(span.dataset.ayah), span.dataset.text, span);
  });
  document.getElementById('closeTafsirBtn').onclick = () => document.getElementById('tafsirDrawer').classList.remove('open');
  document.getElementById('copyAyahBtn').onclick = async () => {
    if (!v4.selectedAyah) return;
    const full = `﴿ ${v4.selectedAyah.text} ﴾ [سورة ${v4.selectedAyah.sName}: ${v4.selectedAyah.ayahNum}]`;
    try { await navigator.clipboard.writeText(full); showToast('تم نسخ الآية الكريمة 📋'); } catch { showToast(full); }
  };
  document.getElementById('shareAyahCardBtn').onclick = () => {
    if (v4.selectedAyah && window.v8OpenShareSheet) {
      const { sName, ayahNum, text } = v4.selectedAyah;
      window.v8OpenShareSheet({
        header: `﴿ سورة ${sName} • الآية ${ayahNum} ﴾`,
        body: text,
        footer: '📖 المصحف الشريف — يونس راديو',
        plainText: `﴿ ${text} ﴾\n[سورة ${sName}: ${ayahNum}] — يونس راديو`,
        filename: `ayah-${sName}-${ayahNum}.png`
      });
    } else {
      downloadAyahShareCard();
    }
  };

  // ==================== 3. Khatmah Tracker, Surah Loop, Bookmarks & Offline Cache ====================
  function updateKhatmahUI() {
    const done = v4.khatmahDone.size;
    const pct = Math.round((done / 114) * 100);
    const txt = document.getElementById('khatmahProgressText');
    const fill = document.getElementById('khatmahProgressFill');
    const offPill = document.getElementById('offlineCountPill');
    if (txt) txt.textContent = `📖 متابعة الختمة: ${done} / 114 سورة (${pct}%)`;
    if (fill) fill.style.width = pct + '%';
    if (offPill) offPill.textContent = `💾 بدون نت: ${Object.keys(v4.offlineIndex).length}`;
  }

  function renderBookmarksStrip() {
    const strip = document.getElementById('surahBookmarksStrip');
    if (!strip) return;
    const station = state.activeSurahModalStation;
    const filtered = station
      ? v4.bookmarks.filter(b => b.stationId === station.id)
      : v4.bookmarks;

    if (!filtered.length) {
      strip.style.display = 'none';
      return;
    }
    strip.style.display = 'flex';
    strip.innerHTML = '';
    filtered.forEach(bm => {
      const chip = document.createElement('span');
      chip.className = 'bookmark-chip';
      const sName = SURAH_NAMES[bm.surahNum - 1] || bm.surahNum;
      chip.innerHTML = `<span>🔖 ${escapeHtml(bm.label || 'سورة ' + sName)} (${formatTimeMMSS(bm.timeSec)})</span><button class="bookmark-del" title="حذف العلامة">✕</button>`;
      chip.onclick = (e) => {
        if (e.target.classList.contains('bookmark-del')) {
          v4.bookmarks = v4.bookmarks.filter(x => x.id !== bm.id);
          saveJSON(V4_KEYS.BOOKMARKS, v4.bookmarks);
          renderBookmarksStrip();
          return;
        }
        const st = findStationById(bm.stationId);
        if (st && st.surahs) {
          state.surahPositions[`${st.id}:${bm.surahNum}`] = bm.timeSec;
          playSurah(st, bm.surahNum);
          closeModal('surahModal');
          showToast(`تم الانتقال إلى العلامة (${formatTimeMMSS(bm.timeSec)}) 🔖`);
        }
      };
      strip.appendChild(chip);
    });
  }

  window.v4MarkSurahCompleted = function v4MarkSurahCompleted(surahNum, silent = false) {
    if (!v4.khatmahDone.has(surahNum)) {
      v4.khatmahDone.add(surahNum);
      saveJSON(V4_KEYS.KHATMAH, [...v4.khatmahDone]);
      updateKhatmahUI();
      if (!silent) showToast(`تقبل الله! تم تسجيل سورة ${SURAH_NAMES[surahNum - 1]} في الختمة ✅`);
    }
  };

  window.v4IsSurahLoopEnabled = () => v4.surahLoop;

  async function toggleOfflineSurah(station, surahNum, btnEl) {
    if (!('caches' in window)) {
      showToast('المتصفح لا يدعم التخزين بدون إنترنت');
      return;
    }
    const padded = String(surahNum).padStart(3, '0');
    const url = station.surahs.server + padded + '.mp3';
    const sName = SURAH_NAMES[surahNum - 1] || surahNum;
    const cache = await caches.open(OFFLINE_CACHE_NAME);

    if (v4.offlineIndex[url]) {
      await cache.delete(url);
      delete v4.offlineIndex[url];
      saveJSON(V4_KEYS.OFFLINE_INDEX, v4.offlineIndex);
      updateKhatmahUI();
      renderSurahGrid(document.getElementById('surahSearchInput').value);
      showToast(`تم حذف سورة ${sName} من الذاكرة المحلية`);
      return;
    }

    if (btnEl) btnEl.textContent = '⏳';
    showToast(`جاري تنزيل سورة ${sName} للاستماع بدون نت...`);
    try {
      let res = null;
      try {
        res = await fetch(url);
      } catch {
        res = await fetch(url, { mode: 'no-cors' });
      }
      if (!res) throw new Error('fetch failed');
      await cache.put(url, res.clone());
      v4.offlineIndex[url] = { stationId: station.id, surahNum, name: `سورة ${sName} — ${station.name}` };
      saveJSON(V4_KEYS.OFFLINE_INDEX, v4.offlineIndex);
      updateKhatmahUI();
      renderSurahGrid(document.getElementById('surahSearchInput').value);
      showToast(`✅ تم حفظ سورة ${sName} للاستماع بدون إنترنت`);
    } catch {
      if (btnEl) btnEl.textContent = '⬇️';
      showToast('تعذر تنزيل السورة حالياً، تأكد من الاتصال بالإنترنت');
    }
  }

  let currentOfflineBlobUrl = null;
  window.v4PlaySurahWithOfflineSupport = async function v4PlaySurahWithOfflineSupport(url, resumeAtSec) {
    if (currentOfflineBlobUrl) {
      URL.revokeObjectURL(currentOfflineBlobUrl);
      currentOfflineBlobUrl = null;
    }
    if ('caches' in window && v4.offlineIndex[url]) {
      try {
        const cache = await caches.open(OFFLINE_CACHE_NAME);
        const match = await cache.match(url);
        if (match && match.type !== 'opaque') {
          const blob = await match.blob();
          currentOfflineBlobUrl = URL.createObjectURL(blob);
          playStreamUrl(currentOfflineBlobUrl, resumeAtSec);
          showToast('💾 جاري التشغيل من الذاكرة المحلية (بدون إنترنت)');
          return;
        }
      } catch {}
    }
    playStreamUrl(url, resumeAtSec);
  };

  window.v4RenderSurahGridEnhanced = function v4RenderSurahGridEnhanced(query) {
    const station = state.activeSurahModalStation;
    if (!station) return;
    updateKhatmahUI();
    renderBookmarksStrip();

    const grid = document.getElementById('surahGrid');
    const qNorm = normalizeArabic(query);
    grid.innerHTML = '';

    station.surahs.list.forEach(num => {
      const name = SURAH_NAMES[num - 1] || ('سورة ' + num);
      if (qNorm && !normalizeArabic(name).includes(qNorm) && !String(num).includes(qNorm)) return;

      const isActive = state.currentSurah && state.currentSurah.station.id === station.id && state.currentSurah.surahNum === num;
      const savedPos = state.surahPositions[`${station.id}:${num}`] || 0;
      const isDone = v4.khatmahDone.has(num);
      const url = station.surahs.server + String(num).padStart(3, '0') + '.mp3';
      const isCached = !!v4.offlineIndex[url];

      const row = document.createElement('div');
      row.className = 'surah-row-card';
      row.innerHTML = `
        <button class="surah-btn ${isActive ? 'active' : ''}">
          <span><span class="surah-num">${num}.</span> ${name}</span>
          ${savedPos > 10 ? `<span class="surah-resume-dot" title="استكمال من ${formatTimeMMSS(savedPos)}">●</span>` : ''}
        </button>
        <button class="surah-mini-btn ${isDone ? 'done' : ''}" title="${isDone ? 'مكتملة في الختمة' : 'تحديد كمكتملة في الختمة'}">${isDone ? '✓' : '○'}</button>
        <button class="surah-mini-btn ${isCached ? 'cached' : ''}" title="${isCached ? 'محفوظة بدون نت (اضغط للحذف)' : 'تنزيل للاستماع بدون إنترنت'}">${isCached ? '💾' : '⬇️'}</button>
      `;

      row.querySelector('.surah-btn').onclick = () => playSurah(station, num);
      const miniBtns = row.querySelectorAll('.surah-mini-btn');
      miniBtns[0].onclick = () => {
        if (v4.khatmahDone.has(num)) v4.khatmahDone.delete(num);
        else v4.khatmahDone.add(num);
        saveJSON(V4_KEYS.KHATMAH, [...v4.khatmahDone]);
        renderSurahGrid(document.getElementById('surahSearchInput').value);
      };
      miniBtns[1].onclick = () => toggleOfflineSurah(station, num, miniBtns[1]);
      grid.appendChild(row);
    });
  };

  document.getElementById('surahLoopBtn').onclick = () => {
    v4.surahLoop = !v4.surahLoop;
    const btn = document.getElementById('surahLoopBtn');
    btn.classList.toggle('btn-primary', v4.surahLoop);
    showToast(v4.surahLoop ? '🔁 تم تفعيل تكرار السورة تلقائياً' : 'تم إلغاء تكرار السورة');
  };

  document.getElementById('addBookmarkBtn').onclick = () => {
    if (!state.currentSurah) return;
    const { station, surahNum } = state.currentSurah;
    const curSec = Math.floor(audio.currentTime || 0);
    const sName = SURAH_NAMES[surahNum - 1] || surahNum;
    const defaultLabel = `سورة ${sName}`;
    v4.bookmarks.unshift({
      id: 'bm-' + Date.now(),
      stationId: station.id,
      stationName: station.name,
      surahNum,
      timeSec: curSec,
      label: defaultLabel
    });
    v4.bookmarks = v4.bookmarks.slice(0, 20);
    saveJSON(V4_KEYS.BOOKMARKS, v4.bookmarks);
    renderBookmarksStrip();
    showToast(`🔖 تم حفظ علامة مرجعية عند ${formatTimeMMSS(curSec)}`);
  };

  document.getElementById('resetKhatmahBtn').onclick = () => {
    v4.khatmahDone.clear();
    saveJSON(V4_KEYS.KHATMAH, []);
    renderSurahGrid(document.getElementById('surahSearchInput').value);
    showToast('تم تصفير سجل الختمة');
  };

  // ==================== 4. Interactive Azkar Modal ====================
  function ensureAzkarDay() {
    const t = todayKey();
    if (v4.azkarState.day !== t) {
      v4.azkarState = { day: t, remaining: {} };
      saveJSON(V4_KEYS.AZKAR_PROG, v4.azkarState);
    }
  }

  function renderAzkarDeck() {
    ensureAzkarDay();
    const list = AZKAR_DATA[v4.azkarTab] || [];
    const deck = document.getElementById('azkarDeck');
    deck.innerHTML = '';

    let doneCount = 0;
    list.forEach(z => {
      const rem = (v4.azkarState.remaining[z.id] !== undefined) ? v4.azkarState.remaining[z.id] : z.count;
      const isDone = rem <= 0;
      if (isDone) doneCount++;

      const card = document.createElement('div');
      card.className = 'zikr-card' + (isDone ? ' completed' : '');
      card.innerHTML = `
        <div class="zikr-top">
          <span class="zikr-title">${escapeHtml(z.title)}</span>
          <span class="zikr-counter-badge">${isDone ? '✓ تم' : rem}</span>
        </div>
        <div class="zikr-text">${escapeHtml(z.text)}</div>
        <div class="zikr-note">${escapeHtml(z.note || '')}</div>
      `;
      card.onclick = () => {
        if (rem <= 0) return;
        const next = rem - 1;
        v4.azkarState.remaining[z.id] = next;
        saveJSON(V4_KEYS.AZKAR_PROG, v4.azkarState);
        if (navigator.vibrate) navigator.vibrate(next === 0 ? [25, 40, 25] : 12);
        renderAzkarDeck();
      };
      deck.appendChild(card);
    });

    const pct = list.length ? Math.round((doneCount / list.length) * 100) : 0;
    document.getElementById('azkarProgressFill').style.width = pct + '%';
    document.getElementById('azkarProgressText').textContent = `${doneCount} / ${list.length} مكتمل (${pct}%)`;
    if (doneCount === list.length && list.length > 0) {
      showToast('تقبل الله منك الأذكار وجعلها في ميزان حسناتك ✨');
    }
  }

  document.getElementById('openAzkarBtn').onclick = () => {
    setMenuOpen(false);
    const hr = new Date().getHours();
    v4.azkarTab = hr >= 5 && hr < 14 ? 'morning' : (hr >= 14 && hr < 21 ? 'evening' : 'sleep');
    document.querySelectorAll('#azkarTabChips .chip').forEach(c => c.classList.toggle('active', c.dataset.azkarTab === v4.azkarTab));
    renderAzkarDeck();
    document.getElementById('azkarModal').classList.add('open');
  };
  document.getElementById('azkarTabChips').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-azkar-tab]');
    if (!chip) return;
    v4.azkarTab = chip.dataset.azkarTab;
    document.querySelectorAll('#azkarTabChips .chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    renderAzkarDeck();
  });
  document.getElementById('resetAzkarTabBtn').onclick = () => {
    const list = AZKAR_DATA[v4.azkarTab] || [];
    list.forEach(z => { v4.azkarState.remaining[z.id] = z.count; });
    saveJSON(V4_KEYS.AZKAR_PROG, v4.azkarState);
    renderAzkarDeck();
    showToast('تم إعادة تصفير عدّاد هذه الأذكار');
  };

  // ==================== 5. Qibla Compass (GPS + City Fallback + Live DeviceOrientation) ====================
  function computeQibla(lat, lng) {
    const KAABA_LAT = 21.422487 * Math.PI / 180;
    const KAABA_LNG = 39.826206 * Math.PI / 180;
    const phi = lat * Math.PI / 180;
    const lam = lng * Math.PI / 180;
    const dLam = KAABA_LNG - lam;

    const y = Math.sin(dLam);
    const x = Math.cos(phi) * Math.tan(KAABA_LAT) - Math.sin(phi) * Math.cos(dLam);
    let bearing = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;

    // Haversine distance in km
    const R = 6371;
    const dPhi = KAABA_LAT - phi;
    const a = Math.sin(dPhi / 2) ** 2 + Math.cos(phi) * Math.cos(KAABA_LAT) * Math.sin(dLam / 2) ** 2;
    const distKm = Math.round(2 * R * Math.asin(Math.sqrt(a)));
    return { bearing: Math.round(bearing), distKm };
  }

  function bearingDirectionAr(deg) {
    const dirs = ['شمال', 'شمال شرق', 'شرق', 'جنوب شرق', 'جنوب', 'جنوب غرب', 'غرب', 'شمال غرب'];
    return dirs[Math.round(deg / 45) % 8];
  }

  function refreshQiblaStatic() {
    let lat = 18.3067, lng = 42.7294, label = 'خميس مشيط';
    if (state.prayerCfg.cityVal === 'GPS' && state.prayerCfg.gpsCoords) {
      lat = state.prayerCfg.gpsCoords.lat;
      lng = state.prayerCfg.gpsCoords.lng;
      label = `موقعك GPS (${lat}, ${lng})`;
    } else if (CITY_COORDS[state.prayerCfg.cityVal]) {
      const c = CITY_COORDS[state.prayerCfg.cityVal];
      lat = c.lat; lng = c.lng; label = c.label;
    }
    const { bearing, distKm } = computeQibla(lat, lng);
    v4.qiblaBearing = bearing;
    document.getElementById('qiblaAngleBadge').textContent = `الزاوية: ${bearing}° (${bearingDirectionAr(bearing)})`;
    document.getElementById('qiblaDistanceBadge').textContent = `المسافة للكعبة: ${distKm} كم`;
    document.getElementById('qiblaLocationNote').textContent = `الموقع المستخدم: ${label}`;
    document.getElementById('qiblaNeedleGroup').setAttribute('transform', `rotate(${bearing} 120 120)`);
  }

  function handleCompassOrientation(ev) {
    let heading = null;
    if (typeof ev.webkitCompassHeading === 'number') {
      heading = ev.webkitCompassHeading;
    } else if (typeof ev.alpha === 'number') {
      heading = 360 - ev.alpha;
    }
    if (heading === null || Number.isNaN(heading)) return;
    const svg = document.getElementById('qiblaCompassSvg');
    if (svg) svg.style.transform = `rotate(${-heading}deg)`;
  }

  document.getElementById('openQiblaBtn').onclick = () => {
    setMenuOpen(false);
    refreshQiblaStatic();
    document.getElementById('qiblaModal').classList.add('open');
  };

  document.getElementById('enableCompassSensorBtn').onclick = async () => {
    try {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        const perm = await DeviceOrientationEvent.requestPermission();
        if (perm !== 'granted') { showToast('لم يتم منح صلاحية حساس البوصلة'); return; }
      }
      window.addEventListener('deviceorientationabsolute', handleCompassOrientation, true);
      window.addEventListener('deviceorientation', handleCompassOrientation, true);
      v4.compassActive = true;
      showToast('تم تفعيل حساس البوصلة الحية — وجّه هاتفك نحو السهم الذهبي 🧭');
    } catch {
      showToast('جهازك لا يدعم حساس البوصلة (تعمل الزاوية الثابتة بدقة)');
    }
  };

  document.getElementById('qiblaUseGpsBtn').onclick = () => {
    document.getElementById('gpsLocationBtn').click();
    setTimeout(refreshQiblaStatic, 1800);
  };

  // ==================== 6. Document Picture-in-Picture (Stealth Dynamic Island Floating Over All Apps) ====================
  window.v4SyncPipWindow = function v4SyncPipWindow() {
    if (!v4.pipWindow || v4.pipWindow.closed) { v4.pipWindow = null; return; }
    const doc = v4.pipWindow.document;
    const nameEl = doc.getElementById('pipName');
    const stEl = doc.getElementById('pipStatus');
    const playEl = doc.getElementById('pipPlay');
    const dotEl = doc.getElementById('pipDot');
    if (nameEl) nameEl.textContent = state.currentStation ? playerName.textContent : 'يونس راديو';
    if (stEl) stEl.textContent = playerStatus.textContent || 'جاهز للتشغيل';
    if (playEl) playEl.textContent = state.isPlaying ? '⏸' : '▶';
    if (dotEl) dotEl.className = 'dot ' + (state.isPlaying ? 'live' : '');
  };

  window.v4PipShowAlert = function v4PipShowAlert(icon, tag, msg) {
    if (!v4.pipWindow || v4.pipWindow.closed) return;
    const doc = v4.pipWindow.document;
    const box = doc.getElementById('pipAlertBanner');
    if (!box) return;
    box.textContent = `${icon} ${tag}: ${msg}`;
    box.classList.add('show');
    doc.body.classList.remove('dimmed');
    clearTimeout(box._t);
    box._t = setTimeout(() => {
      box.classList.remove('show');
      if (!doc.body.matches(':hover')) doc.body.classList.add('dimmed');
    }, 10500);
  };

  async function openFloatingPipPlayer() {
    setMenuOpen(false);
    if (!('documentPictureInPicture' in window)) {
      if (window.innerWidth <= 980) {
        openNowPlayingSheet();
        showToast('على الموبايل استخدم الجزيرة العائمة الشفافة المدمجة 🏝️');
      } else {
        showToast('الجزيرة فوق كل البرامج مدعومة في Chrome و Edge على الكمبيوتر');
      }
      return;
    }
    if (v4.pipWindow && !v4.pipWindow.closed) {
      v4.pipWindow.focus();
      return;
    }
    try {
      const pipWin = await window.documentPictureInPicture.requestWindow({ width: 340, height: 112 });
      v4.pipWindow = pipWin;
      pipWin.document.documentElement.dir = 'rtl';
      pipWin.document.documentElement.lang = 'ar';
      pipWin.document.head.innerHTML = `<title>🏝️ يونس راديو</title><style>
        *{box-sizing:border-box;margin:0;padding:0;font-family:'Segoe UI',Tahoma,sans-serif}
        body{background:#070d19;color:#f8fafc;height:100vh;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:10px 14px;overflow:hidden;transition:opacity .4s ease,filter .4s ease}
        body.dimmed{opacity:.36;filter:saturate(.5)}
        body:hover{opacity:1;filter:none}
        .top{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .info{display:flex;align-items:center;gap:8px;min-width:0;flex:1}
        .dot{width:9px;height:9px;border-radius:50%;background:#64748b;flex-shrink:0}
        .dot.live{background:#10b981;box-shadow:0 0 10px #10b981}
        .name{font-size:13.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .sub{font-size:11px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .ctrls{display:flex;align-items:center;gap:6px;flex-shrink:0}
        button{border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.08);color:#fff;border-radius:50%;width:34px;height:34px;font-size:14px;cursor:pointer;display:grid;place-items:center}
        button.play{width:40px;height:40px;background:linear-gradient(135deg,#10b981,#0284c7);border:none;font-size:16px}
        button:hover{filter:brightness(1.2)}
        .alert{display:none;background:rgba(245,158,11,.18);border:1px solid rgba(245,158,11,.55);color:#fef3c7;border-radius:10px;padding:5px 10px;font-size:11.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .alert.show{display:block}
      </style>`;
      pipWin.document.body.innerHTML = `
        <div class="alert" id="pipAlertBanner"></div>
        <div class="top">
          <div class="info">
            <span class="dot" id="pipDot"></span>
            <div style="min-width:0;flex:1">
              <div class="name" id="pipName"></div>
              <div class="sub" id="pipStatus"></div>
            </div>
          </div>
          <div class="ctrls">
            <button id="pipPrev" title="السابقة">⏮</button>
            <button id="pipPlay" class="play" title="تشغيل/إيقاف">▶</button>
            <button id="pipNext" title="التالية">⏭</button>
            <button id="pipMute" title="كتم">🔊</button>
          </div>
        </div>
      `;
      pipWin.document.getElementById('pipPlay').onclick = togglePlayPause;
      pipWin.document.getElementById('pipPrev').onclick = () => playAdjacent(-1);
      pipWin.document.getElementById('pipNext').onclick = () => playAdjacent(1);
      pipWin.document.getElementById('pipMute').onclick = () => muteBtn.click();
      pipWin.document.body.addEventListener('mouseleave', () => pipWin.document.body.classList.add('dimmed'));
      pipWin.document.body.addEventListener('mouseenter', () => pipWin.document.body.classList.remove('dimmed'));
      pipWin.addEventListener('pagehide', () => { v4.pipWindow = null; });
      window.v4SyncPipWindow();
    } catch {
      showToast('تعذر فتح الجزيرة العائمة فوق البرامج');
    }
  }
  window.v4OpenFloatingPip = openFloatingPipPlayer;

  const _openPipBtn = document.getElementById('openPipBtn'); if (_openPipBtn) _openPipBtn.onclick = openFloatingPipPlayer;
  document.getElementById('playerPipBtn').onclick = openFloatingPipPlayer;

  // ==================== 7. QR Code Share & Favorites Sync ====================
  function renderQrModal() {
    const base = window.location.origin + window.location.pathname;
    let url = base;
    let caption = 'امسح الكود بكاميرا الموبايل لفتح يونس راديو فوراً';

    if (v4.qrMode === 'current' && state.currentStation) {
      url = buildShareUrl(state.currentStation, state.currentSurah ? state.currentSurah.surahNum : null);
      caption = `مشاركة: ${playerName.textContent}`;
    } else if (v4.qrMode === 'favs') {
      const builtIds = state.favorites.filter(id => !id.startsWith('custom-')).slice(0, 30);
      url = `${base}?importFavs=${encodeURIComponent(builtIds.join(','))}`;
      caption = `نقل ${builtIds.length} قناة من مفضلتك للموبايل بمسحة واحدة ⭐`;
    } else if (v4.qrMode === 'full') {
      const compact = {
        f: state.favorites.filter(id => !id.startsWith('custom-')).slice(0, 30),
        k: [...v4.khatmahDone],
        p: v4.playlists.slice(0, 6).map(pl => [pl.name, pl.stationIds.filter(id => !id.startsWith('custom-')).slice(0, 12)])
      };
      const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(compact)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      url = `${base}?importFull=${b64}`;
      caption = `مزامنة شاملة: ${compact.f.length} مفضلة + ${compact.k.length} سورة ختمة + ${compact.p.length} قوائم 📦`;
    }

    v4.qrCurrentUrl = url;
    document.getElementById('qrCaption').textContent = caption;
    document.getElementById('qrUrlPreview').textContent = url;

    const canvas = document.getElementById('qrCanvas');
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (typeof window.qrcode === 'function') {
      try {
        const qr = window.qrcode(0, 'M');
        qr.addData(url);
        qr.make();
        const count = qr.getModuleCount();
        const pad = 12;
        const cell = (canvas.width - pad * 2) / count;
        ctx.fillStyle = '#070d19';
        for (let r = 0; r < count; r++) {
          for (let c = 0; c < count; c++) {
            if (qr.isDark(r, c)) {
              ctx.fillRect(pad + c * cell, pad + r * cell, Math.ceil(cell), Math.ceil(cell));
            }
          }
        }
        return;
      } catch {}
    }
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 14px Cairo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('انسخ الرابط بالأسفل للمشاركة', 110, 110);
  }

  function openQrModal(mode = 'current') {
    setMenuOpen(false);
    v4.qrMode = mode;
    document.querySelectorAll('#qrModeChips .chip').forEach(c => c.classList.toggle('active', c.dataset.qrmode === mode));
    renderQrModal();
    document.getElementById('qrSyncModal').classList.add('open');
  }

  document.getElementById('openQrSyncBtn').onclick = () => openQrModal('favs');
  document.getElementById('playerQrBtn').onclick = () => openQrModal('current');
  document.getElementById('qrModeChips').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-qrmode]');
    if (!chip) return;
    v4.qrMode = chip.dataset.qrmode;
    document.querySelectorAll('#qrModeChips .chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    renderQrModal();
  });
  document.getElementById('qrCopyUrlBtn').onclick = async () => {
    try { await navigator.clipboard.writeText(v4.qrCurrentUrl); showToast('تم نسخ الرابط 📋'); } catch {}
  };
  document.getElementById('qrDownloadBtn').onclick = () => {
    const a = document.createElement('a');
    a.href = document.getElementById('qrCanvas').toDataURL('image/png');
    a.download = 'younis-radio-qr.png';
    a.click();
    showToast('تم حفظ صورة كود QR');
  };

  // ==================== 8. Custom Playlists ====================
  window.v4GetPlaylistsCount = () => v4.playlists.length;

  window.v4GetActivePlaylistStations = function v4GetActivePlaylistStations() {
    const pl = v4.playlists.find(p => p.id === v4.activePlaylistId) || v4.playlists[0];
    if (!pl) return [];
    const allMap = new Map(getAllLocalStations().map(s => [s.id, s]));
    return pl.stationIds.map(id => allMap.get(id)).filter(Boolean);
  };

  window.v4RenderPlaylistsBar = function v4RenderPlaylistsBar() {
    const chips = document.getElementById('playlistsChips');
    const delBtn = document.getElementById('deletePlaylistBtn');
    if (!chips) return;
    chips.innerHTML = '';
    v4.playlists.forEach(pl => {
      const btn = document.createElement('button');
      btn.className = 'chip' + (pl.id === v4.activePlaylistId ? ' active' : '');
      btn.textContent = `${pl.name} (${pl.stationIds.length})`;
      btn.onclick = () => {
        v4.activePlaylistId = pl.id;
        renderStations();
      };
      chips.appendChild(btn);
    });
    if (delBtn) delBtn.style.display = v4.playlists.length > 1 ? 'inline-flex' : 'none';
    if (window.v91CenterActiveTab) window.v91CenterActiveTab(chips);
  };

  window.v4OpenPlaylistPicker = function v4OpenPlaylistPicker(station) {
    document.getElementById('playlistPickerStationName').textContent = station.name;
    const listEl = document.getElementById('playlistCheckboxesList');
    listEl.innerHTML = '';
    v4.playlists.forEach(pl => {
      const has = pl.stationIds.includes(station.id);
      const lbl = document.createElement('label');
      lbl.className = 'toggle-label';
      lbl.style.padding = '10px 12px';
      lbl.innerHTML = `<input type="checkbox" ${has ? 'checked' : ''} /><span>${escapeHtml(pl.name)} (${pl.stationIds.length})</span>`;
      lbl.querySelector('input').onchange = (e) => {
        if (e.target.checked) {
          if (!pl.stationIds.includes(station.id)) pl.stationIds.unshift(station.id);
        } else {
          pl.stationIds = pl.stationIds.filter(id => id !== station.id);
        }
        saveJSON(V4_KEYS.PLAYLISTS, v4.playlists);
        if (state.activeCategory === 'PLAYLISTS') renderStations();
      };
      listEl.appendChild(lbl);
    });
    document.getElementById('playlistPickerModal').classList.add('open');
  };

  document.getElementById('createPlaylistBtn').onclick = () => {
    const inp = document.getElementById('newPlaylistNameInput');
    const name = inp.value.trim();
    if (!name) { showToast('أدخل اسم القائمة الجديدة'); return; }
    const newPl = { id: 'pl-' + Date.now(), name: '📂 ' + name, stationIds: [] };
    v4.playlists.push(newPl);
    v4.activePlaylistId = newPl.id;
    saveJSON(V4_KEYS.PLAYLISTS, v4.playlists);
    inp.value = '';
    renderNavAndTabs();
    renderStations();
    showToast(`تم إنشاء قائمة "${name}" ✅`);
  };

  document.getElementById('deletePlaylistBtn').onclick = () => {
    if (v4.playlists.length <= 1) return;
    v4.playlists = v4.playlists.filter(p => p.id !== v4.activePlaylistId);
    v4.activePlaylistId = v4.playlists[0].id;
    saveJSON(V4_KEYS.PLAYLISTS, v4.playlists);
    renderNavAndTabs();
    renderStations();
    showToast('تم حذف القائمة');
  };

  // ==================== 9. Arabic RSS Podcasts (v4.3 Bulletproof Multi-Engine + iTunes Search) ====================
  function getAllPodcasts() {
    return [...v4.customPodcasts, ...CURATED_PODCASTS];
  }

  async function fetchWithTimeout(url, timeoutMs = 6500) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);
      return res;
    } catch (err) {
      clearTimeout(timer);
      throw err;
    }
  }

  function parseRssXmlEpisodes(xmlText, pod) {
    if (!xmlText || !xmlText.includes('<item')) return [];
    const doc = new DOMParser().parseFromString(xmlText, 'text/xml');
    const items = Array.from(doc.querySelectorAll('item')).slice(0, 25);
    return items.map((item, idx) => {
      const enc = item.querySelector('enclosure');
      let audioUrl = enc ? (enc.getAttribute('url') || '') : '';
      if (!audioUrl) {
        const media = item.getElementsByTagName('media:content')[0];
        if (media) audioUrl = media.getAttribute('url') || '';
      }
      const title = (item.querySelector('title')?.textContent || 'حلقة').trim();
      const rawDate = (item.querySelector('pubDate')?.textContent || '').trim();
      const pubDate = rawDate ? rawDate.slice(0, 16) : '';
      const durNode = item.getElementsByTagName('itunes:duration')[0];
      const dur = durNode ? durNode.textContent.trim() : '';
      return { id: `${pod.id}-xml-${idx}`, title, audioUrl: audioUrl.trim(), pubDate, duration: dur, podcastName: pod.name };
    }).filter(e => e.audioUrl && e.audioUrl.startsWith('http'));
  }

  async function resolveFreshRssViaItunes(query) {
    if (!query) return null;
    try {
      const res = await fetchWithTimeout(`https://itunes.apple.com/search?media=podcast&entity=podcast&limit=3&term=${encodeURIComponent(query)}`, 5500);
      if (!res.ok) return null;
      const json = await res.json();
      const hit = (json.results || []).find(r => r.feedUrl);
      return hit ? hit.feedUrl : null;
    } catch { return null; }
  }

  async function fetchRssAcrossEngines(rssUrl, pod) {
    // Strategy 1: Direct RSS XML fetch (Transistor / Anchor / Simplecast often allow direct CORS!)
    try {
      const res = await fetchWithTimeout(rssUrl, 5500);
      if (res.ok) {
        const txt = await res.text();
        const eps = parseRssXmlEpisodes(txt, pod);
        if (eps.length) return eps;
      }
    } catch {}

    // Strategy 2: rss2json API
    try {
      const res = await fetchWithTimeout(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`, 6500);
      if (res.ok) {
        const json = await res.json();
        if (json.status === 'ok' && Array.isArray(json.items)) {
          const eps = json.items
            .filter(it => it.enclosure && it.enclosure.link)
            .slice(0, 25)
            .map((it, idx) => ({
              id: `${pod.id}-r2j-${idx}`,
              title: (it.title || 'حلقة بدون عنوان').trim(),
              audioUrl: it.enclosure.link,
              pubDate: (it.pubDate || '').slice(0, 10),
              podcastName: pod.name
            }));
          if (eps.length) return eps;
        }
      }
    } catch {}

    // Strategy 3: AllOrigins JSON wrapper (more reliable CORS than /raw)
    try {
      const res = await fetchWithTimeout(`https://api.allorigins.win/get?url=${encodeURIComponent(rssUrl)}`, 6500);
      if (res.ok) {
        const json = await res.json();
        const eps = parseRssXmlEpisodes(json.contents || '', pod);
        if (eps.length) return eps;
      }
    } catch {}

    // Strategy 4: corsproxy.io
    try {
      const res = await fetchWithTimeout(`https://corsproxy.io/?${encodeURIComponent(rssUrl)}`, 6500);
      if (res.ok) {
        const txt = await res.text();
        const eps = parseRssXmlEpisodes(txt, pod);
        if (eps.length) return eps;
      }
    } catch {}

    return [];
  }

  let podcastRequestToken = 0;

  async function fetchPodcastEpisodes(pod, forceRefresh = false) {
    if (pod.isDirectCatalog && Array.isArray(pod.episodes)) {
      v4.podcastEpisodesCache[pod.id] = pod.episodes;
      v4.podcastLoading = false;
      renderPodcastEpisodesList();
      return pod.episodes;
    }

    if (!forceRefresh && v4.podcastEpisodesCache[pod.id] && v4.podcastEpisodesCache[pod.id].length) {
      v4.podcastLoading = false;
      renderPodcastEpisodesList();
      return v4.podcastEpisodesCache[pod.id];
    }

    const myToken = ++podcastRequestToken;
    v4.podcastLoading = true;
    renderPodcastEpisodesList();

    let episodes = [];
    try {
      episodes = await fetchRssAcrossEngines(pod.rss, pod);
      // If RSS URL changed on host, auto-discover fresh feedUrl from Apple iTunes!
      if (!episodes.length && pod.itunesQuery) {
        const freshUrl = await resolveFreshRssViaItunes(pod.itunesQuery);
        if (freshUrl && freshUrl !== pod.rss) {
          pod.rss = freshUrl;
          episodes = await fetchRssAcrossEngines(freshUrl, pod);
        }
      }
    } catch {} finally {
      if (myToken === podcastRequestToken) {
        v4.podcastLoading = false;
        v4.podcastEpisodesCache[pod.id] = episodes;
        renderPodcastEpisodesList();
      }
    }
    return episodes;
  }

  function playPodcastEpisode(ep) {
    v4.currentEpisode = ep;
    state.currentStation = { id: ep.id, name: ep.title, group: 'البودكاست العربي', url: ep.audioUrl };
    state.currentSurah = {
      station: { id: ep.id, name: ep.podcastName, surahs: { list: [1], server: '' } },
      surahNum: 1,
      isPodcast: true
    };
    const savedSec = state.surahPositions[ep.id] || 0;

    surahProgressStrip.classList.add('visible');
    surahCurrentTimeEl.textContent = formatTimeMMSS(savedSec);
    surahDurationEl.textContent = '00:00';
    playerName.textContent = `${ep.podcastName} — ${ep.title}`;
    document.getElementById('playerArt').textContent = '🎧';
    setPlayerStatus('loading', 'جاري تحميل حلقة البودكاست...', false);
    playPauseBtn.textContent = '⏸';
    updateMediaSession(ep.title, ep.podcastName);
    playStreamUrl(ep.audioUrl, savedSec);
    renderPodcastEpisodesList();
  }

  function renderPodcastEpisodesList() {
    if (state.activeCategory !== 'PODCASTS') return;
    const pod = getAllPodcasts().find(p => p.id === v4.activePodcastId) || getAllPodcasts()[0];
    if (!pod) return;

    if (v4.podcastLoading) {
      sectionMeta.textContent = 'جاري جلب الحلقات...';
      stationsContainer.innerHTML = `<div class="stations-grid">${Array.from({ length: 6 }, () => '<div class="skeleton-card"></div>').join('')}</div>`;
      return;
    }

    const eps = v4.podcastEpisodesCache[pod.id] || [];
    const qNorm = normalizeArabic(state.searchQuery);
    const filtered = qNorm ? eps.filter(e => normalizeArabic(e.title).includes(qNorm)) : eps;
    sectionMeta.textContent = `${filtered.length} حلقة`;

    if (!filtered.length) {
      stationsContainer.innerHTML = `
        <div class="empty-state" style="display:flex; flex-direction:column; align-items:center; gap:10px;">
          <div>تعذر جلب حلقات <strong>${escapeHtml(pod.name)}</strong> من خادم RSS حالياً (قد يكون محجوباً على الشبكة).</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
            <button class="btn btn-sm btn-primary" id="retryPodcastBtn">🔄 إعادة المحاولة</button>
            <button class="btn btn-sm btn-gold" id="switchDirectCatalogBtn">▶ تشغيل باقة التلاوات المختارة فوراً</button>
          </div>
        </div>`;
      const retryBtn = document.getElementById('retryPodcastBtn');
      if (retryBtn) retryBtn.onclick = () => fetchPodcastEpisodes(pod, true);
      const swBtn = document.getElementById('switchDirectCatalogBtn');
      if (swBtn) swBtn.onclick = () => {
        v4.activePodcastId = 'pod-seerah-direct';
        window.v4RenderPodcastsView();
      };
      return;
    }

    const wrap = document.createElement('div');
    wrap.className = 'episode-list';
    filtered.forEach(ep => {
      const isPlayingEp = v4.currentEpisode && v4.currentEpisode.id === ep.id && state.isPlaying;
      const card = document.createElement('div');
      card.className = 'episode-card' + (isPlayingEp ? ' playing' : '');
      card.innerHTML = `
        <div class="episode-info">
          <div class="episode-title">🎧 ${escapeHtml(ep.title)}</div>
          <div class="episode-meta">${escapeHtml(ep.podcastName)} ${ep.pubDate ? '• ' + escapeHtml(ep.pubDate) : ''} ${ep.duration ? '• ' + escapeHtml(ep.duration) : ''}</div>
        </div>
        <button class="btn btn-sm ${isPlayingEp ? 'btn-primary' : ''}">${isPlayingEp ? '⏸ إيقاف' : '▶ استماع'}</button>
      `;
      card.querySelector('button').onclick = () => {
        if (isPlayingEp) pauseAudio();
        else playPodcastEpisode(ep);
      };
      wrap.appendChild(card);
    });
    stationsContainer.innerHTML = '';
    stationsContainer.appendChild(wrap);
  }

  window.v4RenderPodcastsView = function v4RenderPodcastsView() {
    const chips = document.getElementById('podcastChips');
    if (!chips) return;
    const pods = getAllPodcasts();
    chips.innerHTML = '';
    pods.forEach(p => {
      const btn = document.createElement('button');
      btn.className = 'chip' + (p.id === v4.activePodcastId ? ' active' : '');
      btn.textContent = `🎙️ ${p.name}`;
      btn.onclick = () => {
        v4.activePodcastId = p.id;
        window.v4RenderPodcastsView();
      };
      chips.appendChild(btn);
    });
    if (window.v91CenterActiveTab) window.v91CenterActiveTab(chips);
    const activePod = pods.find(p => p.id === v4.activePodcastId) || pods[0];
    if (activePod) fetchPodcastEpisodes(activePod);
  };

  async function searchItunesPodcasts() {
    const inp = document.getElementById('customRssInput');
    const resBox = document.getElementById('podcastSearchResults');
    const q = inp.value.trim();
    if (!q) { showToast('اكتب اسم البودكاست للبحث عنه'); return; }
    if (q.startsWith('http')) { document.getElementById('addCustomRssBtn').click(); return; }

    resBox.style.display = 'flex';
    resBox.innerHTML = '<span style="font-size:12.5px; color:var(--text-secondary);">⏳ جاري البحث في دليل Apple Podcasts...</span>';
    try {
      const res = await fetchWithTimeout(`https://itunes.apple.com/search?media=podcast&entity=podcast&limit=8&term=${encodeURIComponent(q)}`, 6500);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      const hits = (json.results || []).filter(r => r.feedUrl);
      if (!hits.length) {
        resBox.innerHTML = '<span style="font-size:12.5px; color:var(--text-secondary);">لم يتم العثور على نتائج مطابقة — جرّب كلمة أخرى.</span>';
        return;
      }
      resBox.innerHTML = '';
      hits.forEach(hit => {
        const chip = document.createElement('button');
        chip.className = 'chip';
        chip.textContent = `+ 🎙️ ${hit.collectionName}`;
        chip.onclick = () => {
          const newPod = { id: 'pod-it-' + hit.collectionId, name: hit.collectionName, category: hit.primaryGenreName || 'بودكاست', rss: hit.feedUrl };
          if (!v4.customPodcasts.some(p => p.rss === newPod.rss)) {
            v4.customPodcasts.unshift(newPod);
            saveJSON(V4_KEYS.CUSTOM_PODCASTS, v4.customPodcasts);
          }
          v4.activePodcastId = newPod.id;
          resBox.style.display = 'none';
          inp.value = '';
          window.v4RenderPodcastsView();
          showToast(`تمت إضافة "${newPod.name}" — جاري تحميل الحلقات 🎧`);
        };
        resBox.appendChild(chip);
      });
    } catch {
      resBox.innerHTML = '<span style="font-size:12.5px; color:var(--danger);">تعذر البحث حالياً، تأكد من الاتصال بالإنترنت.</span>';
    }
  }

  document.getElementById('searchItunesPodBtn').onclick = searchItunesPodcasts;
  document.getElementById('customRssInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') searchItunesPodcasts();
  });

  document.getElementById('addCustomRssBtn').onclick = () => {
    const inp = document.getElementById('customRssInput');
    const rss = inp.value.trim();
    if (!rss || !rss.startsWith('http')) {
      searchItunesPodcasts();
      return;
    }
    const newPod = { id: 'pod-custom-' + Date.now(), name: 'بودكاست مضاف', category: 'مخصص', rss };
    v4.customPodcasts.unshift(newPod);
    v4.activePodcastId = newPod.id;
    saveJSON(V4_KEYS.CUSTOM_PODCASTS, v4.customPodcasts);
    inp.value = '';
    window.v4RenderPodcastsView();
    showToast('تمت إضافة رابط البودكاست — جاري جلب الحلقات 🎧');
  };

  // ==================== 10. Stream Quality Indicator & Radio Alarm ====================
  window.v4UpdateStreamQuality = function v4UpdateStreamQuality(mode) {
    const badge = document.getElementById('streamQualityBadge');
    if (!badge || !state.currentStation) return;
    badge.style.display = 'inline-flex';
    const url = (state.currentStation.url || '').toLowerCase();
    const fmt = url.includes('.m3u8') ? 'HLS' : (url.includes('.aac') ? 'AAC' : 'MP3');
    const br = state.currentStation.bitrate ? `${state.currentStation.bitrate}k` : 'HD';

    badge.classList.remove('good', 'warn');
    if (mode === 'buffering') {
      badge.classList.add('warn');
      badge.textContent = `⏳ ${fmt}`;
    } else {
      badge.classList.add('good');
      badge.textContent = `● ${fmt} ${br}`;
    }
  };

  function updateAlarmPillUI() {
    const pill = document.getElementById('alarmActivePill');
    if (!pill) return;
    if (v4.alarm.enabled && v4.alarm.time) {
      pill.textContent = `⏰ ${v4.alarm.time}`;
      pill.classList.add('visible');
    } else {
      pill.classList.remove('visible');
    }
  }

  function openAlarmModal() {
    setMenuOpen(false);
    const sel = document.getElementById('alarmStationSelect');
    const candidates = getAllLocalStations().slice(0, 40);
    sel.innerHTML = candidates.map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)}</option>`).join('');
    sel.value = v4.alarm.stationId || 'cairo';
    document.getElementById('alarmTimeInput').value = v4.alarm.time || '06:00';
    document.getElementById('alarmEnabledToggle').checked = !!v4.alarm.enabled;
    document.getElementById('alarmModal').classList.add('open');
  }

  document.getElementById('openAlarmBtn').onclick = openAlarmModal;
  document.getElementById('alarmActivePill').onclick = openAlarmModal;
  document.getElementById('saveAlarmBtn').onclick = () => {
    v4.alarm.time = document.getElementById('alarmTimeInput').value || '06:00';
    v4.alarm.stationId = document.getElementById('alarmStationSelect').value || 'cairo';
    v4.alarm.enabled = document.getElementById('alarmEnabledToggle').checked;
    v4.alarm.lastFiredDay = '';
    saveJSON(V4_KEYS.ALARM, v4.alarm);
    updateAlarmPillUI();
    closeModal('alarmModal');
    showToast(v4.alarm.enabled ? `⏰ تم ضبط منبّه الإذاعة على ${v4.alarm.time}` : 'تم إيقاف منبّه الإذاعة');
  };

  window.v4CheckRadioAlarm = function v4CheckRadioAlarm() {
    if (!v4.alarm.enabled || !v4.alarm.time) return;
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const tKey = todayKey();
    if (hhmm === v4.alarm.time && v4.alarm.lastFiredDay !== tKey) {
      v4.alarm.lastFiredDay = tKey;
      saveJSON(V4_KEYS.ALARM, v4.alarm);
      const st = findStationById(v4.alarm.stationId) || findStationById('cairo');
      if (st) {
        audio.volume = 0.05;
        playStation(st);
        setTimeout(() => fadeAudioTo(state.targetVolume, 6000), 400);
        showToast(`⏰ صباح الخير! يعمل الآن منبّه الإذاعة: ${st.name}`);
      }
    }
  };

  // ==================== Startup Query Params (?importFavs=... & ?tool=azkar|qibla) ====================
  window.v4HandleStartupParams = function v4HandleStartupParams(params) {
    const impFavs = params.get('importFavs');
    if (impFavs) {
      const incoming = impFavs.split(',').map(x => x.trim()).filter(Boolean);
      const validIds = new Set(getAllLocalStations().map(s => s.id));
      let added = 0;
      incoming.forEach(id => {
        if (validIds.has(id) && !state.favorites.includes(id)) {
          state.favorites.push(id);
          added++;
        }
      });
      if (added > 0) {
        saveJSON(STORAGE_KEYS.FAVS, state.favorites);
        renderNavAndTabs();
        renderStations();
        showToast(`📱 تم استيراد ${added} قناة إلى مفضلتك عبر كود QR ⭐`);
      }
    }
    const impFull = params.get('importFull');
    if (impFull) {
      try {
        const pad = impFull.replace(/-/g, '+').replace(/_/g, '/');
        const jsonStr = decodeURIComponent(escape(atob(pad)));
        const data = JSON.parse(jsonStr);
        const validIds = new Set(getAllLocalStations().map(s => s.id));
        if (Array.isArray(data.f)) {
          data.f.forEach(id => { if (validIds.has(id) && !state.favorites.includes(id)) state.favorites.push(id); });
          saveJSON(STORAGE_KEYS.FAVS, state.favorites);
        }
        if (Array.isArray(data.k)) {
          data.k.forEach(n => { if (n >= 1 && n <= 114) v4.khatmahDone.add(Number(n)); });
          saveJSON(V4_KEYS.KHATMAH, [...v4.khatmahDone]);
        }
        if (Array.isArray(data.p)) {
          data.p.forEach(([nm, ids]) => {
            if (!nm || !Array.isArray(ids)) return;
            const existing = v4.playlists.find(x => x.name === nm);
            const cleanIds = ids.filter(id => validIds.has(id));
            if (existing) {
              cleanIds.forEach(id => { if (!existing.stationIds.includes(id)) existing.stationIds.push(id); });
            } else {
              v4.playlists.push({ id: 'pl-qr-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5), name: nm, stationIds: cleanIds });
            }
          });
          saveJSON(V4_KEYS.PLAYLISTS, v4.playlists);
        }
        updateKhatmahUI();
        renderNavAndTabs();
        renderStations();
        showToast('📦 تمت مزامنة المفضلة والختمة والقوائم بالكامل عبر كود QR ✨');
      } catch {}
    }
    const tool = params.get('tool');
    if (tool === 'azkar') setTimeout(() => document.getElementById('openAzkarBtn').click(), 250);
    if (tool === 'qibla') setTimeout(() => document.getElementById('openQiblaBtn').click(), 250);
  };

  window.v4InitBeforeRender = function v4InitBeforeRender() {
    updateAlarmPillUI();
    updateKhatmahUI();
  };

  // Boot is triggered cleanly once ALL v4..v8 modules finish loading (in v8-upgrade.js)
})();
