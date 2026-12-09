// يونس راديو v9.1 — أيقونات الميديا SVG، توسيط التبويبات تلقائياً، محرك شاشة السيارة والمكتب Pro، ومشغّل HLS المقوّى
'use strict';

(function initV91ProSuite() {
  // ==================== 1. Pure Crisp SVG Media Controls (ZERO Orange Emojis!) ====================
  const MEDIA_SVGS = {
    play: '<svg class="v91-micon" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.5 4.8a1.2 1.2 0 0 1 1.8-1l11.2 7.2a1.2 1.2 0 0 1 0 2L9.3 20.2a1.2 1.2 0 0 1-1.8-1V4.8z"/></svg>',
    pause: '<svg class="v91-micon" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4.5" height="16" rx="1.6"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.6"/></svg>',
    prev: '<svg class="v91-micon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="4.5" y="5" width="2.8" height="14" rx="1.2"/><path d="M19 5.5a1 1 0 0 0-1.5-.85l-9.2 6.5a1 1 0 0 0 0 1.7l9.2 6.5A1 1 0 0 0 19 18.5v-13z"/></svg>',
    next: '<svg class="v91-micon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="16.7" y="5" width="2.8" height="14" rx="1.2"/><path d="M5 5.5a1 1 0 0 1 1.5-.85l9.2 6.5a1 1 0 0 1 0 1.7l-9.2 6.5A1 1 0 0 1 5 18.5v-13z"/></svg>',
    vol: '<svg class="v91-micon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" opacity="0.22"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.8 5.5a9.5 9.5 0 0 1 0 13"/></svg>',
    mute: '<svg class="v91-micon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" opacity="0.22"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>'
  };

  window.v91MediaSvg = function v91MediaSvg(name, size) {
    let svg = MEDIA_SVGS[name] || MEDIA_SVGS.play;
    if (size) {
      svg = svg.replace(/width="\d+" height="\d+"/, `width="${size}" height="${size}"`);
    }
    return svg;
  };

  // ==================== 2. Universal Scrollable Tab Centering (Fixes ALL 6 Bars!) ====================
  window.v91CenterActiveTab = function v91CenterActiveTab(containerOrId) {
    const container = typeof containerOrId === 'string'
      ? document.getElementById(containerOrId)
      : containerOrId;
    if (!container) return;
    requestAnimationFrame(() => {
      const active = container.querySelector('.active');
      if (!active) return;
      try {
        active.scrollIntoView({ behavior: 'auto', inline: 'center', block: 'nearest' });
      } catch {
        const targetLeft = active.offsetLeft - (container.clientWidth - active.clientWidth) / 2;
        container.scrollLeft = targetLeft;
      }
    });
  };

  // ==================== 3. Hardened HLS.js Factory (Zero Stuttering + Auto-Recovery) ====================
  window.v91CreateHls = function v91CreateHls(mediaEl, url, onReady, onFatalGiveUp) {
    if (!window.Hls || !Hls.isSupported()) return null;
    const hls = new Hls({
      enableWorker: true,
      lowLatencyMode: false,
      maxBufferLength: 30,
      maxMaxBufferLength: 60,
      backBufferLength: 15,
      liveSyncDurationCount: 3,
      manifestLoadingMaxRetry: 4,
      manifestLoadingRetryDelay: 1200,
      levelLoadingMaxRetry: 4,
      fragLoadingMaxRetry: 6,
      fragLoadingRetryDelay: 1000
    });
    let netRetries = 0;
    let mediaRetries = 0;

    hls.loadSource(url);
    hls.attachMedia(mediaEl);
    hls.on(Hls.Events.MANIFEST_PARSED, () => {
      netRetries = 0;
      if (typeof onReady === 'function') onReady(hls);
    });
    hls.on(Hls.Events.ERROR, (_, data) => {
      if (!data.fatal) return;
      if (data.type === Hls.ErrorTypes.NETWORK_ERROR && netRetries < 3) {
        netRetries++;
        try { hls.startLoad(); } catch {}
        return;
      }
      if (data.type === Hls.ErrorTypes.MEDIA_ERROR && mediaRetries < 2) {
        mediaRetries++;
        try { hls.recoverMediaError(); } catch {}
        return;
      }
      if (typeof onFatalGiveUp === 'function') onFatalGiveUp(data);
    });
    return hls;
  };

  // ==================== 4. Sync All Media Play/Pause/Volume/Logo UI Across Mini, Sheet, Car & Desk ====================
  window.v91SyncProModes = function v91SyncProModes() {
    const playing = !!(typeof state !== 'undefined' && state.isPlaying);
    const muted = !!(typeof audio !== 'undefined' && audio && audio.muted);
    const vol = Math.round(((typeof state !== 'undefined' && state.targetVolume) ?? 0.8) * 100);

    // Mini Player Play/Pause + Logo Art
    const ppBtn = document.getElementById('playPauseBtn');
    if (ppBtn) ppBtn.innerHTML = window.v91MediaSvg(playing ? 'pause' : 'play', 20);
    const pArt = document.getElementById('playerArt');
    if (pArt && !pArt.querySelector('img')) {
      pArt.innerHTML = '<img src="./icons/icon-192.png" alt="يونس راديو" />';
    }

    // Expanded Sheet Play/Pause/Prev/Next + Logo Disc + Volume
    const npPlay = document.getElementById('npPlayBtn');
    if (npPlay) npPlay.innerHTML = window.v91MediaSvg(playing ? 'pause' : 'play', 28);
    const npPrev = document.getElementById('npPrevBtn');
    if (npPrev) npPrev.innerHTML = window.v91MediaSvg('prev', 22);
    const npNext = document.getElementById('npNextBtn');
    if (npNext) npNext.innerHTML = window.v91MediaSvg('next', 22);
    const npDisc = document.getElementById('npDiscArt');
    if (npDisc && !npDisc.querySelector('img')) {
      npDisc.innerHTML = '<img src="./icons/icon-192.png" alt="يونس راديو" />';
    }
    const npVol = document.getElementById('npVolumeSlider');
    const npVolPct = document.getElementById('npVolPct');
    const npMute = document.getElementById('npMuteBtn');
    if (npVol) npVol.value = String(vol);
    if (npVolPct) npVolPct.textContent = vol + '%';
    if (npMute) npMute.innerHTML = window.v91MediaSvg(muted || vol === 0 ? 'mute' : 'vol', 18);

    // Car Mode Controls + Volume + Tasbih
    const carPlay = document.getElementById('carPlayBtn');
    if (carPlay) {
      carPlay.innerHTML = `${window.v91MediaSvg(playing ? 'pause' : 'play', 32)}<span>${playing ? 'إيقاف' : 'تشغيل'}</span>`;
    }
    const carPrev = document.getElementById('carPrevBtn');
    if (carPrev) carPrev.innerHTML = `${window.v91MediaSvg('prev', 24)}<span>السابقة</span>`;
    const carNext = document.getElementById('carNextBtn');
    if (carNext) carNext.innerHTML = `${window.v91MediaSvg('next', 24)}<span>التالية</span>`;
    const carVol = document.getElementById('carVolumeSlider');
    const carMute = document.getElementById('carMuteBtn');
    if (carVol) carVol.value = String(vol);
    if (carMute) carMute.innerHTML = window.v91MediaSvg(muted || vol === 0 ? 'mute' : 'vol', 20);
    const carTasbVal = document.getElementById('carTasbihVal');
    const carTasbPhr = document.getElementById('carTasbihPhrase');
    if (carTasbVal && state.tasbih) carTasbVal.textContent = String(state.tasbih.todayTotal || 0);
    if (carTasbPhr && state.tasbih) carTasbPhr.textContent = state.tasbih.phrase || 'سبحان الله';

    // Desk / Zen Mode Controls + Volume + Ambient Pills + Favorites
    const zenPlay = document.getElementById('zenPlayBtn');
    if (zenPlay) zenPlay.innerHTML = window.v91MediaSvg(playing ? 'pause' : 'play', 22);
    const zenPrev = document.getElementById('zenPrevBtn');
    if (zenPrev) zenPrev.innerHTML = `${window.v91MediaSvg('prev', 17)}<span>السابقة</span>`;
    const zenNext = document.getElementById('zenNextBtn');
    if (zenNext) zenNext.innerHTML = `<span>التالية</span>${window.v91MediaSvg('next', 17)}`;
    const zenVol = document.getElementById('zenVolumeSlider');
    const zenMute = document.getElementById('zenMuteBtn');
    if (zenVol) zenVol.value = String(vol);
    if (zenMute) zenMute.innerHTML = window.v91MediaSvg(muted || vol === 0 ? 'mute' : 'vol', 18);

    // Dynamic Island Play/Pause SVG
    const diPlay = document.getElementById('diPlayBtn');
    if (diPlay) diPlay.innerHTML = window.v91MediaSvg(playing ? 'pause' : 'play', 18);

    // Sync Desk Mode Ambient Buttons
    const curAmb = (typeof ambientEngine !== 'undefined' && ambientEngine.mode) ? ambientEngine.mode : 'off';
    document.querySelectorAll('#zenAmbGrid [data-zamb]').forEach(b => {
      b.classList.toggle('btn-primary', b.dataset.zamb === curAmb);
    });

    // Render Desk Mode Quick Favorites Strip if Desk Mode is open
    const zenOverlay = document.getElementById('zenOverlay');
    if (zenOverlay && zenOverlay.classList.contains('open')) {
      renderZenFavsStrip();
    }
  };

  function renderZenFavsStrip() {
    const strip = document.getElementById('zenFavsStrip');
    if (!strip || typeof getAllLocalStations !== 'function') return;
    const allMap = new Map(getAllLocalStations().map(s => [s.id, s]));
    const favs = (state.favorites || []).map(id => allMap.get(id)).filter(Boolean).slice(0, 10);
    strip.innerHTML = '';
    favs.forEach(st => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const active = state.currentStation && state.currentStation.id === st.id;
      btn.className = 'zen-fav-pill' + (active ? ' active' : '');
      btn.textContent = st.name;
      btn.onclick = () => {
        state.activeQueue = favs;
        playStation(st);
      };
      strip.appendChild(btn);
    });
  }

  // ==================== 5. Car Mode Live Clock + Optional GPS Speedometer ====================
  let carSpeedWatchId = null;

  function stopCarGpsSpeed() {
    if (carSpeedWatchId !== null && navigator.geolocation) {
      try { navigator.geolocation.clearWatch(carSpeedWatchId); } catch {}
      carSpeedWatchId = null;
    }
    const pill = document.getElementById('carSpeedPill');
    if (pill) {
      pill.classList.remove('active');
      pill.textContent = '🚗 السرعة GPS';
    }
  }

  function toggleCarGpsSpeed() {
    if (carSpeedWatchId !== null) {
      stopCarGpsSpeed();
      return;
    }
    if (!navigator.geolocation) {
      showToast('الجهاز لا يدعم قراءة السرعة عبر GPS');
      return;
    }
    const pill = document.getElementById('carSpeedPill');
    if (pill) {
      pill.classList.add('active');
      pill.textContent = '🚗 0 كم/س';
    }
    carSpeedWatchId = navigator.geolocation.watchPosition(
      (pos) => {
        const mps = pos.coords && typeof pos.coords.speed === 'number' && pos.coords.speed >= 0 ? pos.coords.speed : 0;
        const kmh = Math.round(mps * 3.6);
        if (pill) pill.textContent = `🚗 ${kmh} كم/س`;
      },
      () => {
        stopCarGpsSpeed();
        showToast('تعذر قراءة السرعة — تأكد من تفعيل الموقع GPS');
      },
      { enableHighAccuracy: true, maximumAge: 1500 }
    );
  }

  // ==================== 6. Desk Mode Built-in Pomodoro Focus Timer + Quote Ticker ====================
  const pomo = {
    totalSec: 25 * 60,
    remSec: 25 * 60,
    running: false,
    timerId: null
  };

  function renderPomoUI() {
    const disp = document.getElementById('zenPomoDisplay');
    const bar = document.getElementById('zenPomoProgress');
    const btn = document.getElementById('zenPomoStartBtn');
    const m = String(Math.floor(pomo.remSec / 60)).padStart(2, '0');
    const s = String(pomo.remSec % 60).padStart(2, '0');
    if (disp) disp.textContent = `${m}:${s}`;
    if (bar) {
      const pct = pomo.totalSec > 0 ? Math.round(((pomo.totalSec - pomo.remSec) / pomo.totalSec) * 100) : 0;
      bar.style.width = pct + '%';
    }
    if (btn) btn.textContent = pomo.running ? '⏸ إيقاف مؤقت' : '▶ ابدأ التركيز';
  }

  function togglePomo() {
    if (pomo.running) {
      clearInterval(pomo.timerId);
      pomo.running = false;
      renderPomoUI();
      return;
    }
    if (pomo.remSec <= 0) pomo.remSec = pomo.totalSec;
    pomo.running = true;
    renderPomoUI();
    pomo.timerId = setInterval(() => {
      pomo.remSec--;
      if (pomo.remSec <= 0) {
        clearInterval(pomo.timerId);
        pomo.running = false;
        pomo.remSec = 0;
        renderPomoUI();
        if (typeof playGentleChime === 'function') playGentleChime();
        showToast('🎉 انتهت جلسة التركيز! خذ استراحة قصيرة واذكر الله ✨');
        return;
      }
      renderPomoUI();
    }, 1000);
  }

  function refreshZenQuote() {
    const qEl = document.getElementById('zenQuoteText');
    if (!qEl) return;
    const pool = (window.V9_RAQAIQ_QUOTES && window.V9_RAQAIQ_QUOTES.length)
      ? window.V9_RAQAIQ_QUOTES
      : [{ text: 'ألا بذكر الله تطمئن القلوب', author: 'سورة الرعد' }];
    const item = pool[Math.floor(Math.random() * pool.length)];
    qEl.textContent = `«${item.text}» — ${item.author}`;
  }

  // ==================== 7. Live 1-Second Clock Sync for Car & Desk Modes ====================
  function updateCockpitClocks() {
    const now = new Date();
    const hh = String(now.getHours() % 12 || 12).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const ampm = now.getHours() >= 12 ? 'م' : 'ص';

    const zenOverlay = document.getElementById('zenOverlay');
    if (zenOverlay && zenOverlay.classList.contains('open')) {
      const zc = document.getElementById('zenClock');
      const zs = document.getElementById('zenSecBadge');
      if (zc) zc.textContent = `${hh}:${mm}`;
      if (zs) zs.textContent = `${ss} ${ampm}`;
      // Update Prayer Progress Bar (rough 4h window visualization)
      if (state.nextPrayerInfo && typeof state.nextPrayerInfo.remSec === 'number') {
        const pct = Math.max(4, Math.min(100, Math.round(100 - (state.nextPrayerInfo.remSec / 14400) * 100)));
        const pf = document.getElementById('zenPrayerFill');
        if (pf) pf.style.width = pct + '%';
      }
    }

    const carOverlay = document.getElementById('carOverlay');
    if (carOverlay && carOverlay.classList.contains('open')) {
      const cc = document.getElementById('carClock');
      if (cc) cc.textContent = `${hh}:${mm} ${ampm}`;
    }
  }

  // ==================== 8. Bind All v9.1 Pro Controls ====================
  function bindV91ProEvents() {
    // Now Playing Sheet Volume & Mute
    const npVol = document.getElementById('npVolumeSlider');
    if (npVol) npVol.oninput = (e) => { applyVolume(Number(e.target.value), false); window.v91SyncProModes(); };
    const npMute = document.getElementById('npMuteBtn');
    if (npMute) npMute.onclick = () => { muteBtn.click(); window.v91SyncProModes(); };

    // Car Mode Volume, Mute, Speedometer, Tasbih Phrase Cycle
    const carVol = document.getElementById('carVolumeSlider');
    if (carVol) carVol.oninput = (e) => { applyVolume(Number(e.target.value), false); window.v91SyncProModes(); };
    const carVolDown = document.getElementById('carVolDownBtn');
    if (carVolDown) carVolDown.onclick = () => { applyVolume(Number(volumeSlider.value) - 10, false); window.v91SyncProModes(); };
    const carVolUp = document.getElementById('carVolUpBtn');
    if (carVolUp) carVolUp.onclick = () => { applyVolume(Number(volumeSlider.value) + 10, false); window.v91SyncProModes(); };
    const carMute = document.getElementById('carMuteBtn');
    if (carMute) carMute.onclick = () => { muteBtn.click(); window.v91SyncProModes(); };
    const carSpd = document.getElementById('carSpeedPill');
    if (carSpd) carSpd.onclick = toggleCarGpsSpeed;
    const closeCar = document.getElementById('closeCarBtn');
    if (closeCar) closeCar.addEventListener('click', stopCarGpsSpeed);

    const carPhrCycle = document.getElementById('carTasbihCycleBtn');
    if (carPhrCycle) {
      const phrases = ['سبحان الله', 'الحمد لله', 'الله أكبر', 'لا إله إلا الله', 'أستغفر الله العظيم', 'اللهم صلّ على محمد'];
      carPhrCycle.onclick = (e) => {
        e.stopPropagation();
        const curIdx = phrases.indexOf(state.tasbih.phrase);
        state.tasbih.phrase = phrases[(curIdx + 1) % phrases.length];
        saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
        renderTasbihUI();
        window.v91SyncProModes();
      };
    }

    // Desk / Zen Mode Volume, Mute, Pomodoro, Ambient Grid & Quote Refresh
    const zenVol = document.getElementById('zenVolumeSlider');
    if (zenVol) zenVol.oninput = (e) => { applyVolume(Number(e.target.value), false); window.v91SyncProModes(); };
    const zenMute = document.getElementById('zenMuteBtn');
    if (zenMute) zenMute.onclick = () => { muteBtn.click(); window.v91SyncProModes(); };

    document.querySelectorAll('#zenPomoPresets [data-pmin]').forEach(btn => {
      btn.onclick = () => {
        clearInterval(pomo.timerId);
        pomo.running = false;
        pomo.totalSec = Number(btn.dataset.pmin) * 60;
        pomo.remSec = pomo.totalSec;
        document.querySelectorAll('#zenPomoPresets [data-pmin]').forEach(b => b.classList.remove('btn-primary'));
        btn.classList.add('btn-primary');
        renderPomoUI();
      };
    });
    const pomoStart = document.getElementById('zenPomoStartBtn');
    if (pomoStart) pomoStart.onclick = togglePomo;
    const pomoReset = document.getElementById('zenPomoResetBtn');
    if (pomoReset) {
      pomoReset.onclick = () => {
        clearInterval(pomo.timerId);
        pomo.running = false;
        pomo.remSec = pomo.totalSec;
        renderPomoUI();
      };
    }

    document.querySelectorAll('#zenAmbGrid [data-zamb]').forEach(btn => {
      btn.onclick = () => {
        if (typeof startAmbientSound === 'function') startAmbientSound(btn.dataset.zamb);
        window.v91SyncProModes();
      };
    });

    const zenRefreshQ = document.getElementById('zenRefreshQuoteBtn');
    if (zenRefreshQ) zenRefreshQ.onclick = refreshZenQuote;

    renderPomoUI();
    refreshZenQuote();
    window.v91SyncProModes();
    setInterval(updateCockpitClocks, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(bindV91ProEvents, 120), { once: true });
  } else {
    setTimeout(bindV91ProEvents, 120);
  }
})();
