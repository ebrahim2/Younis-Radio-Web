// يونس راديو — وحدة التطويرات v5.0 (التسجيل السريع، المفضلة السريعة بالجزيرة، المطر والنوم، جسر سطح المكتب والأندرويد الشامل)
'use strict';

(function initV5Upgrades() {
  const AMB_CYCLE = ['off', 'rain', 'ocean', 'warm'];
  const AMB_LABELS = { off: '🌧️ خلفية', rain: '🌧️ مطر', ocean: '🌊 بحر', warm: '🔥 دافئ' };
  const SLEEP_STEPS = [0, 15, 30, 45, 60];

  const v5 = {
    isRecording: false,
    recStartMs: 0,
    recTimerId: null,
    recAbortCtrl: null,
    recMediaRecorder: null,
    recChunks: [],
    recStationName: '',
    pausedBySystem: false,
    lastPrayerAlertSeq: 0
  };

  function getRecDurationText() {
    if (!v5.isRecording) return '';
    const sec = Math.max(0, Math.floor((Date.now() - v5.recStartMs) / 1000));
    return formatTimeMMSS(sec);
  }

  function updateRecordButtonsUI() {
    const dur = getRecDurationText();
    const pBtn = document.getElementById('playerRecBtn');
    const diBtn = document.getElementById('diQuickRecBtn');
    if (pBtn) {
      pBtn.classList.toggle('rec-active-btn', v5.isRecording);
      pBtn.textContent = v5.isRecording ? `⏹ ${dur}` : '🔴';
      pBtn.title = v5.isRecording ? 'إيقاف التسجيل وحفظ المقطع الصوتي' : 'تسجيل مقطع من التلاوة أو الإذاعة';
    }
    if (diBtn) {
      diBtn.classList.toggle('rec-active-btn', v5.isRecording);
      diBtn.textContent = v5.isRecording ? `⏹ ${dur}` : '🔴 تسجيل';
    }
  }

  function saveRecordedBlob(chunks, mimeType, ext) {
    if (!chunks || !chunks.length) {
      showToast('لم يتم التقاط بيانات صوتية كافية للحفظ');
      return;
    }
    const blob = new Blob(chunks, { type: mimeType || 'audio/mpeg' });
    if (blob.size < 1024) {
      showToast('التسجيل قصير جداً أو البث يمنع الحفظ المباشر');
      return;
    }
    const safeName = (v5.recStationName || 'younis-radio').replace(/[\\/:*?"<>|]+/g, '').slice(0, 36).trim() || 'younis-radio';
    const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${safeName}-${stamp}.${ext}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 15000);
    showToast(`💾 تم حفظ التسجيل بنجاح (${(blob.size / 1024).toFixed(0)} KB)`, { icon: '🎙️', tag: 'التسجيل' });
  }

  function stopRecording(saveFile = true) {
    if (!v5.isRecording) return;
    v5.isRecording = false;
    clearInterval(v5.recTimerId);
    v5.recTimerId = null;

    if (v5.recMediaRecorder && v5.recMediaRecorder.state !== 'inactive') {
      try { v5.recMediaRecorder.stop(); } catch {}
      v5.recMediaRecorder = null;
      updateRecordButtonsUI();
      pushFullV5State();
      return;
    }

    if (v5.recAbortCtrl) {
      try { v5.recAbortCtrl.abort(); } catch {}
      v5.recAbortCtrl = null;
    }
    if (saveFile && v5.recChunks.length) {
      saveRecordedBlob(v5.recChunks, 'audio/mpeg', 'mp3');
    }
    v5.recChunks = [];
    updateRecordButtonsUI();
    pushFullV5State();
  }

  async function startRecording() {
    if (!state.currentStation || !state.isPlaying) {
      showToast('شغّل أي قناة أو سورة أولاً لبدء التسجيل 🔴');
      return;
    }
    const srcUrl = audio.currentSrc || state.currentStation.url || '';
    v5.recStationName = playerName.textContent || state.currentStation.name || 'younis-radio';
    v5.recChunks = [];
    v5.isRecording = true;
    v5.recStartMs = Date.now();
    updateRecordButtonsUI();
    v5.recTimerId = setInterval(() => {
      updateRecordButtonsUI();
      pushFullV5State();
    }, 1000);
    pushFullV5State();
    showToast('🔴 بدأ التسجيل — اضغط مرة أخرى للإيقاف والحفظ', { icon: '🔴', tag: 'التسجيل' });

    if (srcUrl && !srcUrl.toLowerCase().includes('.m3u8')) {
      try {
        const ctrl = new AbortController();
        v5.recAbortCtrl = ctrl;
        const res = await fetch(srcUrl, { signal: ctrl.signal });
        if (res.ok && res.body) {
          const reader = res.body.getReader();
          let totalBytes = 0;
          const MAX_BYTES = 28 * 1024 * 1024;
          while (v5.isRecording) {
            const { done, value } = await reader.read();
            if (done) break;
            if (value) {
              v5.recChunks.push(value);
              totalBytes += value.byteLength;
              if (totalBytes >= MAX_BYTES) {
                stopRecording(true);
                return;
              }
            }
          }
          return;
        }
      } catch {
        if (!v5.isRecording) return;
      }
    }

    try {
      const stream = typeof audio.captureStream === 'function'
        ? audio.captureStream()
        : (typeof audio.mozCaptureStream === 'function' ? audio.mozCaptureStream() : null);
      if (stream && typeof MediaRecorder !== 'undefined') {
        const mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : 'audio/webm';
        const mr = new MediaRecorder(stream, { mimeType: mime });
        v5.recMediaRecorder = mr;
        const localChunks = [];
        mr.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) localChunks.push(ev.data); };
        mr.onstop = () => saveRecordedBlob(localChunks, mime, 'webm');
        mr.start(1000);
        return;
      }
    } catch {}

    v5.isRecording = false;
    clearInterval(v5.recTimerId);
    updateRecordButtonsUI();
    pushFullV5State();
    showToast('هذه المحطة تمنع التسجيل المباشر من خادمها — جرّب محطة أخرى أو سورة قرآنية');
  }

  window.v5ToggleRecording = function v5ToggleRecording() {
    if (v5.isRecording) stopRecording(true);
    else startRecording();
  };

  function renderWebIslandFavs() {
    const drawer = document.getElementById('diFavsDrawer');
    if (!drawer) return;
    const allMap = new Map(getAllLocalStations().map(s => [s.id, s]));
    const favs = state.favorites.map(id => allMap.get(id)).filter(Boolean).slice(0, 12);
    if (!favs.length) {
      drawer.innerHTML = '<div style="font-size:11.5px; color:#94a3b8; text-align:center; padding:6px;">أضف قنوات للمفضلة ⭐ للوصول السريع هنا</div>';
      return;
    }
    drawer.innerHTML = '';
    favs.forEach(st => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isCur = state.currentStation && state.currentStation.id === st.id;
      btn.className = 'di-fav-item' + (isCur ? ' active' : '');
      const meta = getStationVisualMeta(st);
      btn.textContent = `${meta.emoji} ${st.name}`;
      btn.onclick = (e) => {
        e.stopPropagation();
        state.activeQueue = favs;
        playStation(st);
        drawer.classList.remove('open');
      };
      drawer.appendChild(btn);
    });
  }

  function updateWebIslandFocusUI() {
    const ambBtn = document.getElementById('diQuickAmbientBtn');
    const slpBtn = document.getElementById('diQuickSleepBtn');
    const mode = (typeof ambientEngine !== 'undefined' && ambientEngine.mode) ? ambientEngine.mode : 'off';
    if (ambBtn) {
      ambBtn.textContent = AMB_LABELS[mode] || '🌧️ خلفية';
      ambBtn.classList.toggle('active', mode !== 'off');
    }
    const sleepActive = !!(state.sleepEndTime && state.sleepEndTime > Date.now());
    if (slpBtn) {
      if (sleepActive) {
        const rem = Math.max(0, Math.ceil((state.sleepEndTime - Date.now()) / 1000));
        slpBtn.textContent = `⏱️ ${Math.floor(rem / 60)}:${String(rem % 60).padStart(2, '0')}`;
        slpBtn.classList.add('active');
      } else {
        slpBtn.textContent = '⏱️ نوم';
        slpBtn.classList.remove('active');
      }
    }
  }

  function cycleAmbientMode(specificMode = null) {
    if (typeof startAmbientSound !== 'function' || typeof ambientEngine === 'undefined') return;
    const next = specificMode && AMB_CYCLE.includes(specificMode)
      ? specificMode
      : AMB_CYCLE[(AMB_CYCLE.indexOf(ambientEngine.mode || 'off') + 1) % AMB_CYCLE.length];
    startAmbientSound(next);
    updateWebIslandFocusUI();
    pushFullV5State();
  }

  function cycleSleepTimerQuick() {
    const cur = Number(sleepTimerSelect.value || 0);
    const next = SLEEP_STEPS[(SLEEP_STEPS.indexOf(cur) + 1) % SLEEP_STEPS.length];
    sleepTimerSelect.value = String(next);
    setSleepTimer(next);
    updateWebIslandFocusUI();
    pushFullV5State();
  }

  const favTrigger = document.getElementById('diFavToggleTrigger');
  if (favTrigger) {
    favTrigger.onclick = (e) => {
      e.stopPropagation();
      const drawer = document.getElementById('diFavsDrawer');
      if (!drawer) return;
      renderWebIslandFavs();
      drawer.classList.toggle('open');
    };
  }

  const ambQuickBtn = document.getElementById('diQuickAmbientBtn');
  if (ambQuickBtn) ambQuickBtn.onclick = (e) => { e.stopPropagation(); cycleAmbientMode(); };

  const sleepQuickBtn = document.getElementById('diQuickSleepBtn');
  if (sleepQuickBtn) sleepQuickBtn.onclick = (e) => { e.stopPropagation(); cycleSleepTimerQuick(); };

  const recQuickBtn = document.getElementById('diQuickRecBtn');
  if (recQuickBtn) recQuickBtn.onclick = (e) => { e.stopPropagation(); window.v5ToggleRecording(); };

  const playerRecBtn = document.getElementById('playerRecBtn');
  if (playerRecBtn) playerRecBtn.onclick = () => window.v5ToggleRecording();

  function buildV5Payload() {
    const st = state.currentStation;
    const meta = getStationVisualMeta(st);
    const allMap = new Map(getAllLocalStations().map(s => [s.id, s]));
    const favList = state.favorites
      .map(id => allMap.get(id))
      .filter(Boolean)
      .slice(0, 14)
      .map(s => ({ id: s.id, name: s.name, emoji: getStationVisualMeta(s).emoji }));

    let sleepRem = '';
    if (state.sleepEndTime && state.sleepEndTime > Date.now()) {
      const rem = Math.max(0, Math.ceil((state.sleepEndTime - Date.now()) / 1000));
      sleepRem = `${Math.floor(rem / 60)}:${String(rem % 60).padStart(2, '0')}`;
    }

    return {
      name: st ? playerName.textContent : 'اختر قناة لبدء الاستماع',
      status: playerStatus.textContent || 'جاهز للتشغيل',
      isPlaying: !!state.isPlaying,
      muted: !!audio.muted,
      volume: Math.round((state.targetVolume ?? 0.8) * 100),
      emoji: state.currentSurah ? '📖' : (meta ? meta.emoji : '📻'),
      tasbih: state.tasbih ? (state.tasbih.todayTotal || 0) : 0,
      tasbihCount: state.tasbih ? (state.tasbih.count || 0) : 0,
      tasbihTarget: state.tasbih ? (state.tasbih.target ?? 33) : 33,
      tasbihPhrase: state.tasbih ? (state.tasbih.phrase || 'سبحان الله') : 'سبحان الله',
      nextPrayerName: state.nextPrayerInfo ? state.nextPrayerInfo.arName : '',
      nextPrayerShort: state.nextPrayerInfo ? state.nextPrayerInfo.shortText : '',
      nextPrayerFull: state.nextPrayerInfo ? state.nextPrayerInfo.fullText : '',
      favoritesList: favList,
      ambientMode: (typeof ambientEngine !== 'undefined' && ambientEngine.mode) ? ambientEngine.mode : 'off',
      sleepRemaining: sleepRem,
      isRecording: !!v5.isRecording,
      recordDuration: getRecDurationText(),
      version: APP_VERSION
    };
  }

  function pushFullV5State() {
    if (document.hidden && !state.isPlaying) return;
    updateWebIslandFocusUI();
    const hasWebView = !!(window.chrome && window.chrome.webview);
    const hasAndroid = !!(window.AndroidBridge && typeof window.AndroidBridge.onStateUpdate === 'function');
    if (!hasWebView && !hasAndroid) return;
    const payload = buildV5Payload();
    if (hasWebView) {
      try { window.chrome.webview.postMessage({ type: 'state', payload }); } catch {}
    }
    if (hasAndroid) {
      try { window.AndroidBridge.onStateUpdate(JSON.stringify(payload)); } catch {}
    }
  }

  window.v5NotifyPrayerEvent = function v5NotifyPrayerEvent(kind, prayerName, message) {
    if (window.chrome && window.chrome.webview) {
      try {
        window.chrome.webview.postMessage({
          type: 'prayerAlert',
          payload: { kind, prayerName, message, seq: ++v5.lastPrayerAlertSeq }
        });
      } catch {}
    }
  };

  function handleV5Command(cmd, value = null) {
    if (cmd === 'playStationById' && value) {
      const target = findStationById(String(value));
      if (target) {
        playStation(target);
        pushFullV5State();
      }
      return true;
    }
    if (cmd === 'setAmbient') {
      cycleAmbientMode(value ? String(value) : null);
      return true;
    }
    if (cmd === 'cycleSleep') {
      cycleSleepTimerQuick();
      return true;
    }
    if (cmd === 'toggleRecord') {
      window.v5ToggleRecording();
      return true;
    }
    if (cmd === 'duckForSystem') {
      if (state.isPlaying && !audio.muted) {
        v5.duckedBySystem = true;
        fadeAudioTo(Math.max(0.12, state.targetVolume * 0.25), 200);
      }
      return true;
    }
    if (cmd === 'unduckFromSystem') {
      if (v5.duckedBySystem) {
        v5.duckedBySystem = false;
        if (state.isPlaying && !audio.muted) fadeAudioTo(state.targetVolume, 350);
      }
      return true;
    }
    if (cmd === 'pauseForSystem') {
      if (state.isPlaying && !state.userPausedManually) {
        v5.pausedBySystem = true;
        pauseAudio(value ? String(value) : 'متوقف مؤقتاً (مكالمة أو فيديو خارجي)', false);
        pushFullV5State();
      }
      return true;
    }
    if (cmd === 'resumeFromSystem') {
      if (v5.duckedBySystem) {
        v5.duckedBySystem = false;
        if (state.isPlaying && !audio.muted) fadeAudioTo(state.targetVolume, 350);
      }
      if (v5.pausedBySystem && !state.userPausedManually && state.currentStation) {
        v5.pausedBySystem = false;
        setTimeout(() => {
          if (state.userPausedManually || !state.currentStation) return;
          if (window.v92FreshRecoverPlayback) {
            window.v92FreshRecoverPlayback('🔄 عاد البث تلقائياً بعد انتهاء المكالمة / الفيديو');
          } else if (!state.isPlaying) {
            togglePlayPause();
          }
          pushFullV5State();
        }, 900);
      }
      return true;
    }
    return false;
  }

  const prevExec = window.younisHostCommand;
  window.younisHostCommand = function v5UnifiedCommand(cmd, value = null) {
    if (!handleV5Command(cmd, value) && typeof prevExec === 'function') {
      prevExec(cmd, value);
    }
    pushFullV5State();
  };
  window.younisGetLiveState = buildV5Payload;

  if (window.chrome && window.chrome.webview) {
    window.chrome.webview.addEventListener('message', (ev) => {
      if (ev.data && ev.data.cmd) {
        handleV5Command(ev.data.cmd, ev.data.value);
      }
    });
  }

  setInterval(pushFullV5State, 1000);
  setTimeout(pushFullV5State, 500);
})();

// ==================== v8.0 Cloud Sync Stations + Khatmah Streak + Spotlight Search API + Android APK Bridge ====================
(function initV51Extensions() {
  const V51_KEYS = {
    STREAK: 'younis_v51_streak',
    CLOUD_CACHE: 'younis_v51_cloud_stations'
  };

  const CLOUD_ENDPOINTS = [
    'https://raw.githubusercontent.com/ebrahim2/Younis-Radio-Desktop/main/stations-live.json',
    'https://raw.githubusercontent.com/ebrahim2/Younis-Radio-Web/main/stations-live.json'
  ];

  let streakData = loadJSON(V51_KEYS.STREAK, { goalDays: 30, streakDays: 0, lastActiveDay: '', todayDone: 0 });

  function getYesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function renderStreakUI() {
    const t = todayKey();
    if (streakData.lastActiveDay && streakData.lastActiveDay !== t && streakData.lastActiveDay !== getYesterdayKey()) {
      streakData.streakDays = 0;
    }
    if (streakData.lastActiveDay !== t) {
      streakData.todayDone = 0;
    }
    const perDay = Math.max(1, Math.ceil(114 / Number(streakData.goalDays || 30)));
    const wirdEl = document.getElementById('khatmahWirdTxt');
    const pillEl = document.getElementById('khatmahStreakPill');
    const selEl = document.getElementById('khatmahGoalDaysSelect');
    if (wirdEl) wirdEl.textContent = `🎯 ورد اليوم المقترح: ${streakData.todayDone} / ${perDay} سور`;
    if (pillEl) pillEl.textContent = `🔥 ${streakData.streakDays} يوم متواصل`;
    if (selEl) selEl.value = String(streakData.goalDays || 30);
  }

  function recordDailyWirdProgress() {
    const t = todayKey();
    if (streakData.lastActiveDay !== t) {
      if (streakData.lastActiveDay === getYesterdayKey()) streakData.streakDays++;
      else streakData.streakDays = Math.max(1, streakData.streakDays || 1);
      streakData.lastActiveDay = t;
      streakData.todayDone = 1;
    } else {
      streakData.todayDone = (streakData.todayDone || 0) + 1;
    }
    saveJSON(V51_KEYS.STREAK, streakData);
    renderStreakUI();
  }

  const goalSel = document.getElementById('khatmahGoalDaysSelect');
  if (goalSel) {
    goalSel.onchange = (e) => {
      streakData.goalDays = Number(e.target.value || 30);
      saveJSON(V51_KEYS.STREAK, streakData);
      renderStreakUI();
    };
  }

  const origMarkDone = window.v4MarkSurahCompleted;
  if (typeof origMarkDone === 'function') {
    window.v4MarkSurahCompleted = function v51WrappedMark(surahNum, silent) {
      origMarkDone(surahNum, silent);
      recordDailyWirdProgress();
    };
  }

  // Cloud Sync Stations: silently updates broken URLs or adds newly published stations from GitHub without reinstalling!
  function applyCloudStationsData(data) {
    if (!data || typeof data !== 'object') return 0;
    let changed = 0;
    if (data.liveTvOverrides && typeof data.liveTvOverrides === 'object') {
      window.v8LiveTvOverrides = data.liveTvOverrides;
    }
    if (data.urlFixes && typeof data.urlFixes === 'object') {
      Object.entries(data.urlFixes).forEach(([id, newUrl]) => {
        if (typeof newUrl === 'string' && newUrl.startsWith('https://') && state.urlOverrides[id] !== newUrl) {
          state.urlOverrides[id] = newUrl;
          changed++;
        }
      });
      if (changed > 0) saveJSON(STORAGE_KEYS.URL_OVERRIDES, state.urlOverrides);
    }
    if (Array.isArray(data.extraStations)) {
      const existingIds = new Set(BUILTIN_STATIONS.map(s => s.id));
      data.extraStations.forEach(st => {
        if (st && st.id && st.name && st.url && !existingIds.has(st.id)) {
          BUILTIN_STATIONS.push(st);
          existingIds.add(st.id);
          changed++;
        }
      });
    }
    if (changed > 0) {
      renderNavAndTabs();
      renderStations();
    }
    return changed;
  }

  async function syncCloudStations() {
    const cached = loadJSON(V51_KEYS.CLOUD_CACHE, null);
    if (cached) applyCloudStationsData(cached);

    for (const url of CLOUD_ENDPOINTS) {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 5000);
        const res = await fetch(`${url}?t=${Date.now()}`, { signal: ctrl.signal });
        clearTimeout(t);
        if (res.ok) {
          const json = await res.json();
          saveJSON(V51_KEYS.CLOUD_CACHE, json);
          const count = applyCloudStationsData(json);
          if (count > 0) {
            showToast(`☁️ تم تحديث ${count} محطة عن بُعد تلقائياً`, { icon: '☁️', tag: 'تحديث المحطات' });
          }
          break;
        }
      } catch {}
    }
  }

  // Spotlight Quick Search API for Windows Desktop (Ctrl + Alt + K) & Android
  function getAllSearchableCatalog() {
    const list = getAllLocalStations().slice(0, 220).map(s => ({
      id: s.id,
      name: s.name,
      norm: normalizeArabic(s.name + ' ' + (s.group || '')),
      group: s.group || '',
      emoji: getStationVisualMeta(s).emoji,
      hasSurahs: !!s.surahs
    }));
    return list;
  }

  // Push catalog once to WebView2 host for instant 0ms Spotlight filtering
  function pushCatalogToHost() {
    if (window.chrome && window.chrome.webview) {
      try {
        window.chrome.webview.postMessage({
          type: 'catalog',
          payload: {
            stations: getAllSearchableCatalog(),
            streakDays: streakData.streakDays || 0
          }
        });
      } catch {}
    }
  }

  // Handle Spotlight play commands & Surah direct play (e.g. "سورة الكهف")
  function handleV51HostMsg(cmd, value) {
    if (cmd === 'playQuery' && value) {
      const q = normalizeArabic(String(value));
      // Check if user searched for a Surah name!
      const surahIdx = SURAH_NAMES.findIndex(sn => normalizeArabic(sn) === q || normalizeArabic('سورة ' + sn) === q);
      if (surahIdx >= 0) {
        const reciter = (state.currentStation && state.currentStation.surahs)
          ? state.currentStation
          : (findStationById('maher') || getAllLocalStations().find(s => s.surahs));
        if (reciter) {
          playSurah(reciter, surahIdx + 1);
          return true;
        }
      }
      const match = getAllLocalStations().find(s => normalizeArabic(s.name).includes(q));
      if (match) {
        playStation(match);
        return true;
      }
    }
    if (cmd === 'requestCatalog') {
      pushCatalogToHost();
      return true;
    }
    return false;
  }

  if (window.chrome && window.chrome.webview) {
    window.chrome.webview.addEventListener('message', (ev) => {
      if (ev.data && ev.data.cmd) handleV51HostMsg(ev.data.cmd, ev.data.value);
    });
    setTimeout(pushCatalogToHost, 1200);
    setTimeout(pushCatalogToHost, 4000);
  }

  // Android Native APK Enhancements (hide Windows download links, expose Floating Bubble button!)
  if (window.AndroidBridge) {
    document.querySelectorAll('a[href*="Younis-Island-Windows.zip"], #windowsInstallCard, #diLaunchPipStealthBtn').forEach(el => {
      el.style.display = 'none';
    });
    const bubbleBtn = document.getElementById('androidFloatingBubbleBtn');
    if (bubbleBtn) {
      bubbleBtn.style.display = 'inline-flex';
      bubbleBtn.onclick = () => {
        try { window.AndroidBridge.toggleFloatingBubble(); } catch {}
      };
    }
  }

  renderStreakUI();
  setTimeout(syncCloudStations, 2500);
})();
