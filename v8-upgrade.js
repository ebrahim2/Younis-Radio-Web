// يونس راديو v8.0 — الواجهة الرئيسية البسيطة والهادئة + التاريخ الهجري والميلادي + المشاركة المباشرة للتطبيقات + شريط المواقيت النحيف + ربط إشعار الصلاة الدائم لأندرويد
'use strict';

(function initV8CalmAndDirectShare() {
  const CITY_AR_MAP = {
    'Abha|Saudi Arabia|4': 'أبها',
    'Khamis Mushait|Saudi Arabia|4': 'خميس مشيط',
    'Riyadh|Saudi Arabia|4': 'الرياض',
    'Jeddah|Saudi Arabia|4': 'جدة',
    'Makkah|Saudi Arabia|4': 'مكة المكرمة',
    'Madinah|Saudi Arabia|4': 'المدينة المنورة',
    'Dammam|Saudi Arabia|4': 'الدمام',
    'Cairo|Egypt|5': 'القاهرة',
    'Alexandria|Egypt|5': 'الإسكندرية',
    'Mansoura|Egypt|5': 'المنصورة',
    'Tanta|Egypt|5': 'طنطا',
    'Asyut|Egypt|5': 'أسيوط',
    'GPS': 'موقعي GPS'
  };

  let activeSharePayload = null;
  let lastAndroidPrayerPushMs = 0;
  let lastAndroidPrayerSig = '';

  // ==================== 1. City & Dual Date Helpers (Hijri + Gregorian) ====================
  window.v8GetActiveCityName = function v8GetActiveCityName() {
    const val = (state && state.prayerCfg && state.prayerCfg.cityVal) || 'Abha|Saudi Arabia|4';
    if (CITY_AR_MAP[val]) return CITY_AR_MAP[val];
    const sel = document.getElementById('citySelect');
    if (sel && sel.selectedOptions && sel.selectedOptions[0]) {
      return sel.selectedOptions[0].textContent.replace('📍', '').trim();
    }
    return 'أبها';
  };

  function getDualDateStrings() {
    const now = new Date();
    let weekday = '';
    let greg = '';
    try {
      weekday = new Intl.DateTimeFormat('ar-EG', { weekday: 'long' }).format(now);
      greg = new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }).format(now) + ' م';
    } catch {
      greg = now.toLocaleDateString('ar');
    }
    let hijri = document.getElementById('prayerDateText')?.textContent?.trim() || '';
    if (!hijri) {
      try {
        hijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(now) + ' هـ';
      } catch {
        hijri = '';
      }
    }
    return { weekday, hijri, greg };
  }

  function syncCityPills() {
    const city = window.v8GetActiveCityName();
    const topEl = document.getElementById('v8TopCityName');
    const slimEl = document.getElementById('v8SlimCityTag');
    if (topEl) topEl.textContent = city;
    if (slimEl) slimEl.textContent = '📍 ' + city;
  }

  // ==================== 2. Smart On-Demand Mini Player ====================
  window.v8ShowMiniPlayer = function v8ShowMiniPlayer(visible) {
    document.body.classList.toggle('v8-player-hidden', !visible);
  };

  // Start hidden on calm Home screen if nothing is actively playing
  window.v8ShowMiniPlayer(!!state.isPlaying);
  if (typeof audio !== 'undefined' && audio) {
    audio.addEventListener('playing', () => {
      window.v8ShowMiniPlayer(true);
      const qBtn = document.getElementById('v8QuickPlayRadioBtn');
      if (qBtn) qBtn.textContent = '⏸';
    });
    audio.addEventListener('pause', () => {
      const qBtn = document.getElementById('v8QuickPlayRadioBtn');
      if (qBtn) qBtn.textContent = '▶';
    });
  }

  const dismissBtn = document.getElementById('v8DismissPlayerBtn');
  if (dismissBtn) {
    dismissBtn.onclick = (e) => {
      e.stopPropagation();
      if (state.isPlaying) pauseAudio('متوقف مؤقتاً', false);
      window.v8ShowMiniPlayer(false);
    };
  }

  // ==================== 3. Calm & Joyful Home Screen Renderer ====================
  window.v8RenderHomeView = function v8RenderHomeView() {
    const panel = document.getElementById('homePanel');
    if (!panel) return;
    syncCityPills();

    const { weekday, hijri, greg } = getDualDateStrings();
    const lastMushaf = (typeof window.v8GetLastMushafInfo === 'function')
      ? window.v8GetLastMushafInfo()
      : { num: 1, name: 'الفاتحة' };
    const lastStationName = state.currentStation ? state.currentStation.name : 'إذاعة القرآن الكريم';
    const gem = (typeof window.v8GetDailyGem === 'function')
      ? window.v8GetDailyGem()
      : {
          tag: '📜 حديث شريف',
          text: 'اتق الله حيثما كنت، وأتبع السيئة الحسنة تمحها، وخالق الناس بخلق حسن.',
          src: 'أبو ذر ومعاذ رضي الله عنهما',
          header: '📜 الأربعون النووية • #18',
          footer: 'يونس راديو'
        };

    const np = state.nextPrayerInfo || null;
    const nextName = np ? np.arName : '...';
    const nextCd = np ? np.countdown : '--:--:--';
    const nextT12 = np ? np.nextTime12 : '';
    const keys = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
    const timings = state.prayerTimings || null;
    const tasbihTotal = (state.tasbih && state.tasbih.todayTotal) || 0;

    panel.innerHTML = `
      <div class="v8-home-grid">
        <div class="v8-home-col">
          <!-- Hero Prayer & Dual-Date Card -->
          <div class="v8-hero-prayer">
            <div class="v8-hero-brand-row">
              <img src="./icons/icon-192.png" alt="يونس راديو" />
              <span class="v9-calligraphy-title" style="font-size:22px !important;">يونس راديو</span>
            </div>
            <div class="v8-hero-dates-line">
              <span>${escapeHtml(weekday)}</span>
              ${hijri ? `<span class="v8-hero-dates-sep">•</span><span>${escapeHtml(hijri)}</span>` : ''}
              <span class="v8-hero-dates-sep">|</span>
              <span>${escapeHtml(greg)}</span>
            </div>

            <div class="v8-hero-next-label">
              الصلاة القادمة: <strong id="v8HomeNextName">${escapeHtml(nextName)}</strong>
              <span id="v8HomeNextTime" style="font-size:12.5px; color:var(--text-muted); margin-right:5px;">${nextT12 ? '(' + escapeHtml(nextT12) + ')' : ''}</span>
            </div>

            <div class="v8-hero-countdown" id="v8HomeCountdown">${escapeHtml(nextCd)}</div>

            <div class="v8-hero-five-row" id="v8HomeFiveRow">
              ${keys.map(k => {
                const isUp = np && np.key === k;
                const tStr = timings ? format12Hour(timings[k]) : '--:--';
                return `
                  <div class="v8-five-cell ${isUp ? 'upcoming' : ''}">
                    <span class="fn">${PRAYER_AR[k]}</span>
                    <span class="ft">${tStr}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Daily Gem ("نفحة اليوم") with Direct Share -->
          <div class="v8-gem-card">
            <div class="v8-gem-head">
              <span class="v8-gem-badge">✨ نفحة اليوم • ${escapeHtml(gem.tag)}</span>
            </div>
            <div class="v8-gem-text">«${escapeHtml(gem.text)}»</div>
            <div class="v8-gem-foot">
              <span class="v8-gem-src">${escapeHtml(gem.src)}</span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="btn btn-sm" id="v8GemCopyBtn">📋 نسخ</button>
                <button type="button" class="btn btn-sm btn-primary" id="v8GemShareBtn">📤 مشاركة</button>
              </div>
            </div>
          </div>
        </div>

        <div class="v8-home-col">
          <!-- 4 Spacious 2x2 Main Gateways (v9.0 Theme-Adaptive Vector Icons) -->
          <div class="v8-gateways-grid">
            <div class="v8-gate-card gate-mushaf" id="v8GateMushaf" role="button" tabindex="0">
              <div class="v8-gate-top">
                <div class="v8-gate-icon">${window.v9SvgIcon ? window.v9SvgIcon('mushaf', 24) : '📖'}</div>
                <span class="pill">604 صفحة</span>
              </div>
              <div class="v8-gate-title">المصحف الشريف</div>
              <div class="v8-gate-sub">أكمل من ص ${lastMushaf.page || 1} • سورة ${escapeHtml(lastMushaf.name)}</div>
            </div>

            <div class="v8-gate-card gate-radio" id="v8GateRadio" role="button" tabindex="0">
              <div class="v8-gate-top">
                <div class="v8-gate-icon">${window.v9SvgIcon ? window.v9SvgIcon('radio', 24) : '📻'}</div>
                <button type="button" class="v8-gate-quick-play" id="v8QuickPlayRadioBtn" title="تشغيل أو إيقاف فوري">${state.isPlaying ? '⏸' : '▶'}</button>
              </div>
              <div class="v8-gate-title">الراديو والقرّاء</div>
              <div class="v8-gate-sub">${escapeHtml(lastStationName)}</div>
            </div>

            <div class="v8-gate-card gate-live" id="v8GateLiveTv" role="button" tabindex="0">
              <div class="v8-gate-top">
                <div class="v8-gate-icon">${window.v9SvgIcon ? window.v9SvgIcon('livetv', 24) : '🕋'}</div>
                <span class="pill">7 قنوات</span>
              </div>
              <div class="v8-gate-title">البث المباشر</div>
              <div class="v8-gate-sub">الحرمين، المجد، زاد، الرسالة</div>
            </div>

            <div class="v8-gate-card gate-worship" id="v8GateWorship" role="button" tabindex="0">
              <div class="v8-gate-top">
                <div class="v8-gate-icon">${window.v9SvgIcon ? window.v9SvgIcon('worship', 24) : '🕌'}</div>
                <span class="pill">مكتبة شاملة</span>
              </div>
              <div class="v8-gate-title">العبادة والمكتبة</div>
              <div class="v8-gate-sub">الأذكار، كلام السلف، السنة، الصيام</div>
            </div>
          </div>

          <!-- Calm Quick Shortcuts Row (v9.0 Theme-Adaptive Vector Icons) -->
          <div class="v8-calm-pills-row">
            <button type="button" class="v8-calm-pill" id="v8PillTasbih">${window.v9SvgIcon ? window.v9SvgIcon('tasbih', 16) : '📿'} <span>السبحة ${tasbihTotal > 0 ? '(' + tasbihTotal + ')' : ''}</span></button>
            <button type="button" class="v8-calm-pill" id="v8PillAzkar">${window.v9SvgIcon ? window.v9SvgIcon('azkar', 16) : '🤲'} <span>الأذكار</span></button>
            <button type="button" class="v8-calm-pill" id="v8PillMyDay">${window.v9SvgIcon ? window.v9SvgIcon('myday', 16) : '🌙'} <span>يومي الإيماني</span></button>
            <button type="button" class="v8-calm-pill" id="v8PillQibla">${window.v9SvgIcon ? window.v9SvgIcon('qibla', 16) : '🧭'} <span>القبلة</span></button>
            <button type="button" class="v8-calm-pill" id="v8PillLibrary">${window.v9SvgIcon ? window.v9SvgIcon('library', 16) : '📜'} <span>المكتبة الشاملة</span></button>
            <button type="button" class="v8-calm-pill" id="v8PillNotebook">📝 <span>المفكرة</span></button>
            <button type="button" class="v8-calm-pill" id="v8PillCalendar">📅 <span>التقويم</span></button>
          </div>
        </div>
      </div>
    `;

    // Bind Home Gateway Clicks
    document.getElementById('v8GateMushaf').onclick = () => {
      if (window.v8OpenLastMushaf) window.v8OpenLastMushaf();
      else switchCategory('MUSHAF');
    };
    document.getElementById('v8GateRadio').onclick = () => switchCategory('ALL');
    document.getElementById('v8QuickPlayRadioBtn').onclick = (e) => {
      e.stopPropagation();
      if (state.currentStation) {
        togglePlayPause();
      } else {
        const defSt = findStationById('cairo') || getAllLocalStations()[0];
        if (defSt) playStation(defSt);
      }
      window.v8ShowMiniPlayer(true);
      const btn = document.getElementById('v8QuickPlayRadioBtn');
      if (btn) btn.textContent = state.isPlaying ? '⏸' : '▶';
    };
    document.getElementById('v8GateLiveTv').onclick = () => {
      if (window.v8OpenLiveTvHub) window.v8OpenLiveTvHub();
      else switchCategory('WORSHIP');
    };
    document.getElementById('v8GateWorship').onclick = () => switchCategory('WORSHIP');

    document.getElementById('v8PillTasbih').onclick = () => document.getElementById('openTasbihBtn').click();
    document.getElementById('v8PillAzkar').onclick = () => document.getElementById('openAzkarBtn').click();
    document.getElementById('v8PillMyDay').onclick = () => switchCategory('MY_DAY');
    document.getElementById('v8PillQibla').onclick = () => document.getElementById('openQiblaBtn').click();
    document.getElementById('v8PillLibrary').onclick = () => switchCategory('LIBRARY');
    document.getElementById('v8PillNotebook').onclick = () => { if (window.v92OpenNotebook) window.v92OpenNotebook(); };
    document.getElementById('v8PillCalendar').onclick = () => { if (window.v92OpenCalendar) window.v92OpenCalendar(); };

    document.getElementById('v8GemCopyBtn').onclick = async () => {
      try { await navigator.clipboard.writeText(`«${gem.text}»\n— ${gem.src}\n📻 يونس راديو`); } catch {}
      showToast('تم نسخ نفحة اليوم 📋');
    };
    document.getElementById('v8GemShareBtn').onclick = () => {
      window.v8OpenShareSheet({
        header: gem.header,
        body: `«${gem.text}»`,
        footer: gem.footer,
        plainText: `«${gem.text}»\n— ${gem.src}\n📻 يونس راديو`,
        filename: 'younis-daily-gem.png'
      });
    };
  };

  // ==================== 4. Live 1-Second Prayer Sync (Home + Slim Bar + Android Persistent Notification!) ====================
  window.v8SyncPrayerDisplays = function v8SyncPrayerDisplays(info) {
    if (!info) return;
    syncCityPills();

    const cdEl = document.getElementById('v8HomeCountdown');
    const nmEl = document.getElementById('v8HomeNextName');
    const tmEl = document.getElementById('v8HomeNextTime');
    if (cdEl) cdEl.textContent = info.countdown;
    if (nmEl) nmEl.textContent = info.arName;
    if (tmEl && info.nextTime12) tmEl.textContent = `(${info.nextTime12})`;
    const carPB = document.getElementById('carPrayerBadge');
    if (carPB) carPB.textContent = `🕌 ${info.arName} ${info.countdown}`;
    const fiveRow = document.getElementById('v8HomeFiveRow');
    if (fiveRow && state.prayerTimings && fiveRow.dataset.activeKey !== info.key) {
      fiveRow.dataset.activeKey = info.key;
      const ks = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
      fiveRow.innerHTML = ks.map(k => `
        <div class="v8-five-cell ${k === info.key ? 'upcoming' : ''}">
          <span class="fn">${PRAYER_AR[k]}</span>
          <span class="ft">${format12Hour(state.prayerTimings[k])}</span>
        </div>
      `).join('');
    }

    // Sync Android Persistent Prayer Countdown Notification (exact look: City | Hijri • Gregorian + live Chronometer + Open/Update Location!)
    if (window.AndroidBridge && typeof window.AndroidBridge.updatePrayerNotification === 'function') {
      const nowMs = Date.now();
      const sig = `${info.cityLabel}|${info.key}|${info.hijriStr}|${info.nextTime12}`;
      if (sig !== lastAndroidPrayerSig || (nowMs - lastAndroidPrayerPushMs) > 60000) {
        lastAndroidPrayerSig = sig;
        lastAndroidPrayerPushMs = nowMs;
        try {
          window.AndroidBridge.updatePrayerNotification(JSON.stringify({
            city: info.cityLabel,
            hijri: info.hijriStr,
            greg: info.gregStr,
            prayerName: info.arName,
            prayerTime: info.nextTime12,
            nextEpochMs: info.nextEpochMs
          }));
        } catch {}
      }
    }
  };

  // ==================== 5. Topbar, On-Demand Search, & Slim Prayer Strip Bindings ====================
  const cityPillBtn = document.getElementById('v8CityPillBtn');
  if (cityPillBtn) {
    cityPillBtn.onclick = () => document.getElementById('prayerSettingsModal').classList.add('open');
  }

  const openPSettingsBtn = document.getElementById('v8OpenPrayerSettingsBtn');
  if (openPSettingsBtn) {
    openPSettingsBtn.onclick = (e) => {
      e.stopPropagation();
      document.getElementById('prayerSettingsModal').classList.add('open');
    };
  }

  const slimHead = document.getElementById('v8SlimPrayerHead');
  if (slimHead) {
    slimHead.onclick = () => {
      const bar = document.getElementById('prayerBar');
      const chev = document.getElementById('v8SlimChevron');
      if (!bar) return;
      const exp = bar.classList.toggle('expanded');
      if (chev) chev.textContent = exp ? '⌃' : '⌄';
    };
  }

  const searchToggleBtn = document.getElementById('v8ToggleSearchBtn');
  const searchDrawer = document.getElementById('v8SearchDrawer');
  if (searchToggleBtn && searchDrawer) {
    searchToggleBtn.onclick = () => {
      const isOpen = searchDrawer.classList.toggle('open');
      if (isOpen) {
        if (state.activeCategory === 'HOME') switchCategory('ALL');
        setTimeout(() => searchInput.focus(), 80);
      } else if (state.searchQuery) {
        searchInput.value = '';
        state.searchQuery = '';
        searchClearBtn.classList.remove('visible');
        renderStations();
      }
    };
  }

  // Re-sync Home view whenever city changes
  const citySel = document.getElementById('citySelect');
  if (citySel) {
    citySel.addEventListener('change', () => {
      syncCityPills();
      if (state.activeCategory === 'HOME') window.v8RenderHomeView();
    });
  }

  // ==================== 6. Direct Share Engine (WhatsApp / Telegram Directly — NO Gallery Pollution!) ====================
  function buildThemedCardCanvas(headerText, bodyText, footerText) {
    const cs = getComputedStyle(document.documentElement);
    const bgMain = (cs.getPropertyValue('--bg-main') || '#061314').trim();
    const accent = (cs.getPropertyValue('--accent') || '#14b8a6').trim();
    const gold = (cs.getPropertyValue('--gold') || '#fbbf24').trim();
    const textPrim = (cs.getPropertyValue('--text-primary') || '#f8fafc').trim();
    const isLight = ['light', 'parchment', 'azhar-marble', 'mughal-jade'].includes(document.documentElement.getAttribute('data-theme'));

    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 1080, 1080);
    if (isLight) {
      grad.addColorStop(0, bgMain);
      grad.addColorStop(1, '#ffffff');
    } else {
      grad.addColorStop(0, bgMain);
      grad.addColorStop(0.55, '#0b2b2c');
      grad.addColorStop(1, bgMain);
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1080);

    // Subtle decorative corner glow
    const rad = ctx.createRadialGradient(540, 480, 40, 540, 480, 500);
    rad.addColorStop(0, isLight ? 'rgba(139, 38, 53, 0.08)' : 'rgba(20, 184, 166, 0.18)');
    rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 1080, 1080);

    // Double Islamic frame
    ctx.strokeStyle = gold;
    ctx.lineWidth = 4;
    ctx.strokeRect(50, 50, 980, 980);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(70, 70, 940, 940);

    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.fillStyle = isLight ? accent : gold;
    ctx.font = 'bold 34px Cairo, Tahoma, sans-serif';
    ctx.fillText(headerText, 540, 162);

    const fontSize = bodyText.length > 260 ? 33 : (bodyText.length > 140 ? 41 : 48);
    ctx.fillStyle = textPrim;
    ctx.font = `700 ${fontSize}px Amiri, "Traditional Arabic", serif`;
    const words = bodyText.split(' ');
    const lines = [];
    let cur = '';
    for (const w of words) {
      const test = cur ? cur + ' ' + w : w;
      if (ctx.measureText(test).width > 830 && cur) { lines.push(cur); cur = w; }
      else cur = test;
    }
    if (cur) lines.push(cur);

    const lineH = Math.round(fontSize * 1.82);
    const maxLines = 10;
    const shown = lines.slice(0, maxLines);
    let y = Math.max(245, 530 - (shown.length * lineH) / 2 + lineH / 2);
    shown.forEach((ln, i) => ctx.fillText(ln, 540, y + i * lineH));

    ctx.fillStyle = accent;
    ctx.font = 'bold 26px Cairo, Tahoma, sans-serif';
    ctx.fillText(footerText || '📻 يونس راديو', 540, 962);

    return canvas;
  }

  window.v8OpenShareSheet = function v8OpenShareSheet(payload) {
    activeSharePayload = payload;
    const prev = document.getElementById('sharePreviewBox');
    if (prev) prev.textContent = payload.plainText || payload.body || '';
    document.getElementById('shareSheetModal').classList.add('open');
  };

  async function shareDirectlyAsText() {
    if (!activeSharePayload) return;
    const txt = activeSharePayload.plainText || `${activeSharePayload.body}\n— ${activeSharePayload.footer}`;
    closeModal('shareSheetModal');

    if (window.AndroidBridge && typeof window.AndroidBridge.shareText === 'function') {
      try {
        window.AndroidBridge.shareText(txt);
        return;
      } catch {}
    }
    if (navigator.share) {
      try {
        await navigator.share({ title: activeSharePayload.header || 'يونس راديو', text: txt });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(txt);
      showToast('تم نسخ النص — الصقه مباشرة في واتساب أو تيليجرام 📋');
    } catch {
      showToast('تعذر النسخ التلقائي');
    }
  }

  async function shareDirectlyAsCardImage(forceDownload = false) {
    if (!activeSharePayload) return;
    const { header, body, footer, plainText, filename } = activeSharePayload;
    const canvas = buildThemedCardCanvas(header || 'يونس راديو', body || '', footer || '📻 يونس راديو');
    const fname = filename || 'younis-card.png';
    closeModal('shareSheetModal');

    if (forceDownload) {
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = fname;
      a.click();
      showToast('💾 تم حفظ البطاقة في جهازك');
      return;
    }

    // 1. Native Android APK direct share via FileProvider (Cache dir -> WhatsApp/Telegram without touching Gallery!)
    if (window.AndroidBridge && typeof window.AndroidBridge.shareImageBase64 === 'function') {
      try {
        const b64 = canvas.toDataURL('image/png').split(',')[1];
        window.AndroidBridge.shareImageBase64(b64, plainText || header || 'يونس راديو');
        return;
      } catch {}
    }

    // 2. Mobile & Modern Web Share API with File attachment (Direct to WhatsApp/Telegram without saving to Downloads!)
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (blob && navigator.share && typeof File !== 'undefined') {
      try {
        const file = new File([blob], fname, { type: 'image/png' });
        if (!navigator.canShare || navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: header || 'يونس راديو',
            text: plainText || ''
          });
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    // 3. Desktop Web/Windows: Copy PNG Image straight to Clipboard (Ctrl+V directly into WhatsApp/Telegram!)
    if (blob && navigator.clipboard && typeof ClipboardItem !== 'undefined') {
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        showToast('✅ تم نسخ البطاقة كصورة — اضغط Ctrl+V في واتساب أو تيليجرام مباشرة!');
        return;
      } catch {}
    }

    // Fallback: Text Share or Download
    if (navigator.share) {
      try { await navigator.share({ title: header || 'يونس راديو', text: plainText || body }); return; } catch {}
    }
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = fname;
    a.click();
    showToast('متصفحك لا يدعم مشاركة الملفات مباشرة — تم تجهيز البطاقة للمشاركة 🖼️');
  }

  document.getElementById('shareAsTextBtn').onclick = shareDirectlyAsText;
  document.getElementById('shareAsCardBtn').onclick = () => shareDirectlyAsCardImage(false);
  document.getElementById('shareCopyOnlyBtn').onclick = async () => {
    if (!activeSharePayload) return;
    try { await navigator.clipboard.writeText(activeSharePayload.plainText || activeSharePayload.body); } catch {}
    closeModal('shareSheetModal');
    showToast('تم نسخ النص 📋');
  };
  document.getElementById('shareSavePngOptBtn').onclick = () => shareDirectlyAsCardImage(true);

  // ==================== 7. Android Back Button & Refresh Location Host Command ====================
  window.v8HandleAndroidBack = function v8HandleAndroidBack() {
    const openModal = document.querySelector('.modal-backdrop.open, .fullscreen-overlay.open, .now-playing-sheet.open');
    if (openModal) {
      openModal.classList.remove('open');
      return true;
    }
    const sb = document.getElementById('sidebar');
    if (sb && sb.classList.contains('open')) {
      setMenuOpen(false);
      return true;
    }
    if (window.v92ExitMushafFullscreenIfActive && window.v92ExitMushafFullscreenIfActive()) { return true; }
    if (window.v8ExitMushafCalmIfActive && window.v8ExitMushafCalmIfActive()) {
      return true;
    }
    if (state.activeCategory !== 'HOME') {
      switchCategory('HOME');
      return true;
    }
    return false;
  };

  // Handle "تحديث الموقع" button clicked from Android Persistent Prayer Notification!
  const prevHostCmd = window.younisHostCommand;
  window.younisHostCommand = function v8HostCmd(cmd, value = null) {
    if (cmd === 'refreshLocation') {
      const gpsBtn = document.getElementById('gpsLocationBtn');
      if (gpsBtn) gpsBtn.click();
      return;
    }
    if (typeof prevHostCmd === 'function') prevHostCmd(cmd, value);
  };

  // ==================== 8. Unified Clean App Boot (v9.0 — All Modules + Theme Icons + Modes + Splash) ====================
  function wireV9Modes() {
    const carTasbBtn = document.getElementById('carTasbihBtn');
    const carTasbVal = document.getElementById('carTasbihVal');
    if (carTasbVal && state.tasbih) carTasbVal.textContent = String(state.tasbih.todayTotal || 0);
    if (carTasbBtn) {
      carTasbBtn.onclick = () => {
        const tap = document.getElementById('tasbihTapBtn');
        if (tap) tap.click();
        if (carTasbVal && state.tasbih) carTasbVal.textContent = String(state.tasbih.todayTotal || 0);
      };
    }

    const zenAmbBtn = document.getElementById('zenAmbientBtn');
    if (zenAmbBtn) {
      zenAmbBtn.onclick = () => {
        if (typeof startAmbientSound !== 'function' || typeof ambientEngine === 'undefined') return;
        const next = ambientEngine.mode === 'rain' ? 'off' : 'rain';
        startAmbientSound(next);
        zenAmbBtn.classList.toggle('btn-primary', next === 'rain');
        zenAmbBtn.textContent = next === 'rain' ? '🌧️ مطر (شغال)' : '🌧️ مطر';
      };
    }

    // Hide splash screen smoothly
    const sp = document.getElementById('v9Splash');
    if (sp) {
      sp.onclick = () => sp.classList.add('hide');
      setTimeout(() => sp.classList.add('hide'), 650);
    }
  }

  function bootYounisRadioV90() {
    try {
      if (typeof window.initYounisRadio === 'function') {
        window.initYounisRadio();
      }
    } catch (err) {
      console.error('YounisRadio boot error:', err);
    }
    if (typeof window.v9RefreshAllThemeIcons === 'function') {
      window.v9RefreshAllThemeIcons();
    }
    syncCityPills();
    if (state.activeCategory === 'HOME') {
      window.v8RenderHomeView();
    }
    wireV9Modes();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootYounisRadioV90, { once: true });
  } else {
    bootYounisRadioV90();
  }
})();
