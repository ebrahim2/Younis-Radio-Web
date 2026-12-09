// يونس راديو — الجزيرة الجانبية المختفية + نظام "ذِكرٌ وثواب" الدوري (v8.0)
'use strict';

(function initDynamicIslandV42() {
  const DI_KEYS = {
    CFG: 'younis_v42_island_cfg',
    INBOX: 'younis_v42_island_inbox',
    SPIRITUAL_STATS: 'younis_v42_spiritual_stats'
  };

  const DOCK_ORDER = ['left', 'right', 'top'];
  const DOCK_LABELS = { left: '📌 يسار', right: '📌 يمين', top: '📌 أعلى' };

  const cfg = loadJSON(DI_KEYS.CFG, {
    enabled: true,
    autoTuck: true,
    dock: 'left',
    ghostOpacity: 28,
    osNotif: false,
    spiritualEnabled: true,
    spiritualIntervalMin: 5,
    spQuran: true,
    spDua: true,
    spZikr: true
  });

  let inbox = loadJSON(DI_KEYS.INBOX, []);
  let spStats = loadJSON(DI_KEYS.SPIRITUAL_STATS, { day: todayKey(), readToday: 0 });
  let unreadCount = 0;
  let stealthTimer = null;
  let alertTimer = null;
  let spiritualHideTimer = null;
  let spiritualLoopTimer = null;
  let isExpanded = false;
  let currentSpiritualItem = null;
  let lastSpiritualIdx = -1;

  const islandEl = document.getElementById('dynamicIsland');
  const miniEqEl = document.getElementById('diMiniEq');
  const compactTitleEl = document.getElementById('diCompactTitle');
  const unreadBadgeEl = document.getElementById('diUnreadBadge');
  const alertIconEl = document.getElementById('diAlertIcon');
  const alertTagEl = document.getElementById('diAlertTag');
  const alertMsgEl = document.getElementById('diAlertMsg');
  const expArtEl = document.getElementById('diExpArt');
  const expNameEl = document.getElementById('diExpName');
  const expSubEl = document.getElementById('diExpSub');
  const playBtnEl = document.getElementById('diPlayBtn');
  const muteBtnEl = document.getElementById('diMuteBtn');
  const dockCycleBtn = document.getElementById('diDockCycleBtn');

  if (!islandEl) return;

  function saveCfg() {
    saveJSON(DI_KEYS.CFG, cfg);
  }

  function ensureSpDay() {
    const t = todayKey();
    if (spStats.day !== t) {
      spStats = { day: t, readToday: 0 };
      saveJSON(DI_KEYS.SPIRITUAL_STATS, spStats);
    }
  }

  function updateSpiritualStatsUI() {
    ensureSpDay();
    const pill = document.getElementById('diSpiritualReadCountPill');
    if (pill) pill.textContent = `قُرئ اليوم: ${spStats.readToday}`;
  }

  function applyIslandAppearance() {
    document.body.classList.toggle('island-active', !!cfg.enabled);
    islandEl.classList.toggle('hidden-mode', !cfg.enabled);
    islandEl.classList.remove('dock-top', 'dock-right', 'dock-left');
    islandEl.classList.add('dock-' + (cfg.dock || 'left'));
    islandEl.classList.toggle('auto-tuck', !!cfg.autoTuck);
    islandEl.style.setProperty('--island-ghost-opacity', String((cfg.ghostOpacity || 28) / 100));

    if (dockCycleBtn) dockCycleBtn.textContent = DOCK_LABELS[cfg.dock] || '📌 يسار';

    // Sync settings modal inputs
    const setCheck = (id, v) => { const el = document.getElementById(id); if (el) el.checked = !!v; };
    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = String(v); };

    setCheck('diEnabledToggle', cfg.enabled);
    setCheck('diAutoTuckToggle', cfg.autoTuck);
    setVal('diDockSelect', cfg.dock || 'left');
    setVal('diOpacitySlider', cfg.ghostOpacity || 28);
    const opV = document.getElementById('diOpacityVal');
    if (opV) opV.textContent = (cfg.ghostOpacity || 28) + '%';

    setCheck('diSpEnabledToggle', cfg.spiritualEnabled);
    setVal('diSpIntervalSelect', cfg.spiritualIntervalMin || 5);
    setCheck('diSpCatQuran', cfg.spQuran);
    setCheck('diSpCatDua', cfg.spDua);
    setCheck('diSpCatZikr', cfg.spZikr);
    updateSpiritualStatsUI();
  }

  function isIslandBusy() {
    return isExpanded || islandEl.classList.contains('is-alert') || islandEl.classList.contains('is-spiritual');
  }

  function scheduleStealth(delayMs = 3000) {
    clearTimeout(stealthTimer);
    if (isIslandBusy()) return;
    stealthTimer = setTimeout(() => {
      if (!isIslandBusy() && !islandEl.matches(':hover')) {
        islandEl.classList.add('is-stealth');
      }
    }, delayMs);
  }

  function wakeIsland() {
    clearTimeout(stealthTimer);
    islandEl.classList.remove('is-stealth');
  }

  function setExpanded(open) {
    isExpanded = !!open;
    islandEl.classList.toggle('is-expanded', isExpanded);
    if (isExpanded) {
      islandEl.classList.remove('is-alert', 'is-spiritual');
      clearTimeout(alertTimer);
      clearTimeout(spiritualHideTimer);
      wakeIsland();
      unreadCount = 0;
      updateUnreadBadge();
      window.v41SyncIsland();
    } else {
      scheduleStealth(2200);
    }
  }

  function updateUnreadBadge() {
    if (!unreadBadgeEl) return;
    unreadBadgeEl.textContent = unreadCount > 9 ? '9+' : String(unreadCount);
    unreadBadgeEl.classList.toggle('has-unread', unreadCount > 0);
  }

  function classifyMessage(msg, meta) {
    if (meta && meta.icon && meta.tag) return meta;
    const s = String(msg || '');
    if (s.includes('أذان') || s.includes('صلاة') || s.includes('🕌')) return { icon: '🕌', tag: 'مواقيت الصلاة' };
    if (s.includes('منبّه') || s.includes('⏰')) return { icon: '⏰', tag: 'منبّه الإذاعة' };
    if (s.includes('تذكير') || s.includes('رسالة') || s.includes('📩')) return { icon: '📩', tag: 'رسالة / تذكير' };
    if (s.includes('المفضلة') || s.includes('⭐')) return { icon: '⭐', tag: 'المفضلة' };
    if (s.includes('بدون إنترنت') || s.includes('💾')) return { icon: '💾', tag: 'الذاكرة المحلية' };
    if (s.includes('القناة') || s.includes('⏭') || s.includes('⏮') || s.includes('⚡')) return { icon: '📻', tag: 'تبديل القناة' };
    if (s.includes('الصوت') || s.includes('🔇') || s.includes('🔊')) return { icon: '🔊', tag: 'الصوت' };
    return { icon: '🔔', tag: 'يونس راديو' };
  }

  function formatNowTime() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function renderInboxList() {
    const listEl = document.getElementById('diInboxList');
    if (!listEl) return;
    if (!inbox.length) {
      listEl.innerHTML = '<div class="empty-state" style="padding:16px;">لا توجد إشعارات مسجلة بعد.</div>';
      return;
    }
    listEl.innerHTML = inbox.map(it => `
      <div class="di-inbox-item">
        <div>
          <strong style="color:var(--accent);">${escapeHtml(it.icon)} ${escapeHtml(it.tag)}</strong>
          <div style="margin-top:2px;">${escapeHtml(it.msg)}</div>
        </div>
        <span class="di-inbox-time">${escapeHtml(it.time)}</span>
      </div>
    `).join('');
  }

  function sendNativeOsNotif(tag, msg) {
    if (!cfg.osNotif || typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    const important = tag.includes('الصلاة') || tag.includes('منبّه') || tag.includes('رسالة') || tag.includes('آية') || tag.includes('دعاء') || tag.includes('ذِكر');
    if (document.hidden || important) {
      try {
        new Notification(`يونس راديو — ${tag}`, {
          body: msg,
          icon: './icons/icon-192.png',
          badge: './icons/icon-192.png'
        });
      } catch {}
    }
  }

  // ==================== Periodic Spiritual Reminders Engine (ذِكرٌ وثواب) ====================
  function getEligibleSpiritualItems() {
    const base = (typeof SPIRITUAL_REMINDERS !== 'undefined' && Array.isArray(SPIRITUAL_REMINDERS))
      ? SPIRITUAL_REMINDERS.filter(item => {
          if (item.type === 'quran') return cfg.spQuran;
          if (item.type === 'dua') return cfg.spDua;
          if (item.type === 'zikr') return cfg.spZikr;
          return true;
        })
      : [];
    const personalDuas = (typeof window.v7GetIslandPersonalDuas === 'function')
      ? window.v7GetIslandPersonalDuas()
      : [];
    return [...personalDuas, ...base];
  }

  function pickNextSpiritualItem() {
    const pool = getEligibleSpiritualItems();
    if (!pool.length) return null;
    if (pool.length === 1) return pool[0];
    let idx = Math.floor(Math.random() * pool.length);
    if (idx === lastSpiritualIdx) idx = (idx + 1) % pool.length;
    lastSpiritualIdx = idx;
    return pool[idx];
  }

  function hideSpiritualCard() {
    clearTimeout(spiritualHideTimer);
    islandEl.classList.remove('is-spiritual');
    scheduleStealth(1800);
  }

  function scheduleSpiritualAutoHide(ms = 11000) {
    clearTimeout(spiritualHideTimer);
    spiritualHideTimer = setTimeout(() => {
      if (!islandEl.matches(':hover')) {
        hideSpiritualCard();
      }
    }, ms);
  }

  function showSpiritualReminder(forceEvenIfHidden = false) {
    if (!cfg.enabled && !forceEvenIfHidden) return;
    if (isExpanded && !forceEvenIfHidden) return;

    const item = pickNextSpiritualItem();
    if (!item) return;
    currentSpiritualItem = item;

    document.getElementById('diSpBadge').textContent = `${item.icon} ${item.tag}`;
    document.getElementById('diSpRef').textContent = item.ref || '';
    document.getElementById('diSpText').textContent = item.text;

    clearTimeout(alertTimer);
    clearTimeout(stealthTimer);
    islandEl.classList.remove('is-stealth', 'is-expanded', 'is-alert');
    isExpanded = false;
    islandEl.classList.add('is-spiritual');

    // Also log silently in inbox & forward to PiP/OS notifications
    inbox.unshift({ icon: item.icon, tag: item.tag, msg: item.text, time: formatNowTime() });
    inbox = inbox.slice(0, 30);
    saveJSON(DI_KEYS.INBOX, inbox);
    renderInboxList();

    if (window.v4PipShowAlert) {
      window.v4PipShowAlert(item.icon, item.tag, item.text);
    }
    sendNativeOsNotif(item.tag, item.text);

    scheduleSpiritualAutoHide(11000);
  }

  function restartSpiritualScheduler() {
    clearInterval(spiritualLoopTimer);
    if (!cfg.spiritualEnabled) return;
    const intervalMs = Math.max(1, Number(cfg.spiritualIntervalMin || 5)) * 60 * 1000;
    spiritualLoopTimer = setInterval(() => {
      if (cfg.spiritualEnabled) showSpiritualReminder(false);
    }, intervalMs);
  }

  // ==================== Primary Notification Hook ====================
  window.v41IslandNotify = function v41IslandNotify(msg, meta = null) {
    const info = classifyMessage(msg, meta);
    const cleanMsg = String(msg || '');

    if (info.tag !== 'الصوت') {
      inbox.unshift({ icon: info.icon, tag: info.tag, msg: cleanMsg, time: formatNowTime() });
      inbox = inbox.slice(0, 30);
      saveJSON(DI_KEYS.INBOX, inbox);
      if (!isExpanded) {
        unreadCount++;
        updateUnreadBadge();
      }
      renderInboxList();
    }

    if (window.v4PipShowAlert) {
      window.v4PipShowAlert(info.icon, info.tag, cleanMsg);
    }
    sendNativeOsNotif(info.tag, cleanMsg);

    if (!cfg.enabled) return false;

    alertIconEl.textContent = info.icon;
    alertTagEl.textContent = info.tag;
    alertMsgEl.textContent = cleanMsg;

    clearTimeout(spiritualHideTimer);
    islandEl.classList.remove('is-stealth', 'is-expanded', 'is-spiritual');
    isExpanded = false;
    islandEl.classList.add('is-alert');

    clearTimeout(alertTimer);
    alertTimer = setTimeout(() => {
      islandEl.classList.remove('is-alert');
      scheduleStealth(1800);
    }, 3400);

    return true;
  };

  window.v41SyncIsland = function v41SyncIsland() {
    const st = state.currentStation;
    const title = st ? playerName.textContent : 'يونس راديو';
    const sub = playerStatus.textContent || 'جاهز للتشغيل';
    const meta = getStationVisualMeta(st);

    if (compactTitleEl) compactTitleEl.textContent = title;
    if (miniEqEl) miniEqEl.classList.toggle('live', !!state.isPlaying);
    if (expArtEl) expArtEl.textContent = state.currentSurah ? '📖' : meta.emoji;
    if (expNameEl) expNameEl.textContent = title;
    if (expSubEl) expSubEl.textContent = sub;
    if (playBtnEl) playBtnEl.textContent = state.isPlaying ? '⏸' : '▶';
    if (muteBtnEl) muteBtnEl.textContent = audio.muted ? '🔇' : '🔊';
  };

  // ==================== Drag-to-Snap + Swipe-to-Tuck (v9.2 Instant Finger Dismiss!) ====================
  let dragStartX = 0, dragStartY = 0, didDrag = false, swipeDismissMode = false;

  islandEl.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, input, a, select')) return;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    didDrag = false;
    swipeDismissMode = isExpanded || islandEl.classList.contains('is-alert') || islandEl.classList.contains('is-spiritual');
    if (swipeDismissMode) {
      islandEl.classList.add('v92-swiping');
    } else {
      wakeIsland();
    }
  });

  islandEl.addEventListener('pointermove', (e) => {
    if (!swipeDismissMode || (!dragStartX && !dragStartY)) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (Math.abs(dx) > 10 || dy < -10) {
      const tx = Math.max(-180, Math.min(180, dx));
      const ty = dy < 0 ? Math.max(-90, dy) : 0;
      islandEl.style.setProperty('transform', `translate(${tx}px, ${ty}px)`, 'important');
      islandEl.style.opacity = String(Math.max(0.35, 1 - Math.hypot(tx, ty) / 190));
    }
  });

  const finishIslandPointer = (e) => {
    if (!dragStartX && !dragStartY) return;
    const dx = (e.clientX || dragStartX) - dragStartX;
    const dy = (e.clientY || dragStartY) - dragStartY;
    dragStartX = 0; dragStartY = 0;

    if (swipeDismissMode) {
      swipeDismissMode = false;
      islandEl.classList.remove('v92-swiping');
      islandEl.style.removeProperty('transform');
      islandEl.style.removeProperty('opacity');
      if (Math.abs(dx) > 45 || dy < -42) {
        didDrag = true;
        clearTimeout(alertTimer);
        clearTimeout(spiritualHideTimer);
        islandEl.classList.remove('is-alert', 'is-spiritual');
        setExpanded(false);
        clearTimeout(stealthTimer);
        if (cfg.autoStealth) islandEl.classList.add('is-stealth');
      }
      return;
    }

    if (Math.hypot(dx, dy) > 45) {
      didDrag = true;
      const vw = window.innerWidth;
      if (e.clientY < 95) cfg.dock = 'top';
      else if (e.clientX > vw / 2) cfg.dock = 'right';
      else cfg.dock = 'left';
      saveCfg();
      applyIslandAppearance();
      scheduleStealth(2200);
    }
  };
  islandEl.addEventListener('pointerup', finishIslandPointer);
  islandEl.addEventListener('pointercancel', finishIslandPointer);

  document.getElementById('diCompactTrigger').onclick = () => {
    if (didDrag) { didDrag = false; return; }
    setExpanded(true);
  };
  document.getElementById('diAlertView').onclick = () => {
    clearTimeout(alertTimer);
    islandEl.classList.remove('is-alert');
    setExpanded(true);
  };

  islandEl.addEventListener('mouseenter', () => {
    wakeIsland();
    if (islandEl.classList.contains('is-spiritual')) {
      clearTimeout(spiritualHideTimer);
    }
  });
  islandEl.addEventListener('mouseleave', () => {
    if (islandEl.classList.contains('is-spiritual')) {
      scheduleSpiritualAutoHide(5000);
    } else if (!isExpanded) {
      scheduleStealth(1600);
    }
  });

  document.addEventListener('click', (e) => {
    if (isExpanded && !islandEl.contains(e.target)) {
      setExpanded(false);
    }
  });

  // Spiritual Card Action Buttons
  document.getElementById('diSpReadBtn').onclick = (e) => {
    e.stopPropagation();
    ensureSpDay();
    spStats.readToday++;
    saveJSON(DI_KEYS.SPIRITUAL_STATS, spStats);
    updateSpiritualStatsUI();
    if (navigator.vibrate) navigator.vibrate(20);
    hideSpiritualCard();
    window.v41IslandNotify(`تقبّل الله! كُتب لك الأجر (قرأت اليوم ${spStats.readToday}) ✨`, { icon: '🌟', tag: 'ذِكرٌ وثواب' });
  };

  document.getElementById('diSpNextBtn').onclick = (e) => {
    e.stopPropagation();
    showSpiritualReminder(true);
  };

  document.getElementById('diSpCopyBtn').onclick = async (e) => {
    e.stopPropagation();
    if (!currentSpiritualItem) return;
    const copyTxt = `${currentSpiritualItem.text}${currentSpiritualItem.ref ? ' [' + currentSpiritualItem.ref + ']' : ''}`;
    try {
      await navigator.clipboard.writeText(copyTxt);
      hideSpiritualCard();
      window.v41IslandNotify('تم النسخ — شاركها لتنال الأجر والثواب 📋', { icon: '📋', tag: 'صدقة جارية' });
    } catch {}
  };

  document.getElementById('diSpCloseBtn').onclick = (e) => {
    e.stopPropagation();
    hideSpiritualCard();
  };

  // Expanded Island Controls + Prominent Topbar Tasbih Button
  document.getElementById('diCollapseBtn').onclick = (e) => { e.stopPropagation(); setExpanded(false); };
  document.getElementById('diPlayBtn').onclick = (e) => { e.stopPropagation(); togglePlayPause(); };
  document.getElementById('diPrevBtn').onclick = (e) => { e.stopPropagation(); playAdjacent(-1); };
  document.getElementById('diNextBtn').onclick = (e) => { e.stopPropagation(); playAdjacent(1); };
  document.getElementById('diMuteBtn').onclick = (e) => { e.stopPropagation(); muteBtn.click(); window.v41SyncIsland(); };

  document.getElementById('diQuickTasbihBtn').onclick = (e) => {
    e.stopPropagation();
    setExpanded(false);
    document.getElementById('openTasbihBtn').click();
  };
  document.getElementById('diQuickZikrBtn').onclick = (e) => {
    e.stopPropagation();
    setExpanded(false);
    showSpiritualReminder(true);
  };
  const diPipBtn = document.getElementById('diPipIslandBtn');
  if (diPipBtn) {
    diPipBtn.onclick = (e) => {
      e.stopPropagation();
      setExpanded(false);
      if (window.v4OpenFloatingPip) window.v4OpenFloatingPip();
    };
  }

  const topTasbihBtn = document.getElementById('topTasbihBtn');
  if (topTasbihBtn) {
    topTasbihBtn.onclick = () => document.getElementById('openTasbihBtn').click();
  }

  dockCycleBtn.onclick = (e) => {
    e.stopPropagation();
    const idx = DOCK_ORDER.indexOf(cfg.dock || 'left');
    cfg.dock = DOCK_ORDER[(idx + 1) % DOCK_ORDER.length];
    saveCfg();
    applyIslandAppearance();
  };

  function openIslandModal() {
    setExpanded(false);
    setMenuOpen(false);
    unreadCount = 0;
    updateUnreadBadge();
    applyIslandAppearance();
    renderInboxList();
    updateOsNotifBtnUI();
    document.getElementById('islandModal').classList.add('open');
  }

  document.getElementById('diOpenSettingsBtn').onclick = (e) => { e.stopPropagation(); openIslandModal(); };
  document.getElementById('openIslandModalBtn').onclick = openIslandModal;

  // Settings Modal Bindings
  document.getElementById('diEnabledToggle').onchange = (e) => {
    cfg.enabled = e.target.checked;
    saveCfg();
    applyIslandAppearance();
    if (cfg.enabled) scheduleStealth(2000);
  };
  document.getElementById('diAutoTuckToggle').onchange = (e) => {
    cfg.autoTuck = e.target.checked;
    saveCfg();
    applyIslandAppearance();
    scheduleStealth(1400);
  };
  document.getElementById('diDockSelect').onchange = (e) => {
    cfg.dock = e.target.value;
    saveCfg();
    applyIslandAppearance();
    scheduleStealth(1600);
  };
  document.getElementById('diOpacitySlider').oninput = (e) => {
    cfg.ghostOpacity = Number(e.target.value);
    saveCfg();
    applyIslandAppearance();
  };

  // Spiritual Reminders Settings Bindings
  document.getElementById('diSpEnabledToggle').onchange = (e) => {
    cfg.spiritualEnabled = e.target.checked;
    saveCfg();
    restartSpiritualScheduler();
  };
  document.getElementById('diSpIntervalSelect').onchange = (e) => {
    cfg.spiritualIntervalMin = Number(e.target.value);
    saveCfg();
    restartSpiritualScheduler();
    window.v41IslandNotify(`سيظهر ذِكر أو آية تلقائياً كل ${cfg.spiritualIntervalMin} دقائق ✨`, { icon: '✨', tag: 'ذِكرٌ وثواب' });
  };
  document.getElementById('diSpCatQuran').onchange = (e) => { cfg.spQuran = e.target.checked; saveCfg(); };
  document.getElementById('diSpCatDua').onchange = (e) => { cfg.spDua = e.target.checked; saveCfg(); };
  document.getElementById('diSpCatZikr').onchange = (e) => { cfg.spZikr = e.target.checked; saveCfg(); };
  document.getElementById('diShowSpiritualNowBtn').onclick = () => {
    closeModal('islandModal');
    showSpiritualReminder(true);
  };

  document.getElementById('diLaunchPipStealthBtn').onclick = () => {
    closeModal('islandModal');
    if (window.v4OpenFloatingPip) window.v4OpenFloatingPip();
  };

  function updateOsNotifBtnUI() {
    const btn = document.getElementById('diEnableOsNotifBtn');
    if (!btn) return;
    if (typeof Notification === 'undefined') {
      btn.textContent = '🔕 غير مدعوم بالمتصفح';
      return;
    }
    const granted = Notification.permission === 'granted' && cfg.osNotif;
    btn.textContent = granted ? '✅ إشعارات النظام مفعّلة' : '🔔 تفعيل إشعارات النظام';
  }

  document.getElementById('diEnableOsNotifBtn').onclick = async () => {
    if (typeof Notification === 'undefined') {
      showToast('متصفحك لا يدعم إشعارات النظام');
      return;
    }
    if (Notification.permission === 'granted') {
      cfg.osNotif = !cfg.osNotif;
      saveCfg();
      updateOsNotifBtnUI();
      showToast(cfg.osNotif ? 'تم تفعيل إشعارات النظام 🔔' : 'تم إيقاف إشعارات النظام');
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        cfg.osNotif = true;
        saveCfg();
        updateOsNotifBtnUI();
        window.v41IslandNotify('تم تفعيل إشعارات النظام — ستصلك الآيات والأذكار وتنبيهات الأذان حتى بالخلفية', { icon: '🔔', tag: 'إشعارات النظام' });
      } else {
        showToast('لم يتم منح إذن الإشعارات من المتصفح');
      }
    } catch {
      showToast('تعذر تفعيل إشعارات النظام');
    }
  };

  // Custom Reminders
  document.getElementById('diSendReminderBtn').onclick = () => {
    const inp = document.getElementById('diReminderTextInput');
    const delayMin = Number(document.getElementById('diReminderDelaySelect').value || 0);
    const txt = inp.value.trim();
    if (!txt) {
      window.v41IslandNotify('اكتب نص الرسالة أو التذكير أولاً', { icon: '📩', tag: 'تذكير' });
      return;
    }
    inp.value = '';
    if (delayMin <= 0) {
      closeModal('islandModal');
      window.v41IslandNotify(txt, { icon: '📩', tag: 'رسالة واردة' });
    } else {
      window.v41IslandNotify(`تم جدولة تذكير "${txt}" بعد ${delayMin} دقيقة`, { icon: '⏱️', tag: 'تذكير مجدول' });
      setTimeout(() => {
        if (typeof playGentleChime === 'function') playGentleChime();
        window.v41IslandNotify(txt, { icon: '📩', tag: 'تذكير الآن' });
      }, delayMin * 60 * 1000);
    }
  };

  document.getElementById('diClearInboxBtn').onclick = () => {
    inbox = [];
    unreadCount = 0;
    saveJSON(DI_KEYS.INBOX, inbox);
    updateUnreadBadge();
    renderInboxList();
  };

  if ('BroadcastChannel' in window) {
    try {
      const ch = new BroadcastChannel('younis-radio-island');
      ch.onmessage = (ev) => {
        if (ev.data && ev.data.msg) {
          window.v41IslandNotify(ev.data.msg, { icon: ev.data.icon || '📩', tag: ev.data.tag || 'رسالة واردة' });
        }
      };
    } catch {}
  }

  // Init Edge Island & Spiritual Reminders Scheduler
  applyIslandAppearance();
  window.v41SyncIsland();
  renderInboxList();
  scheduleStealth(2600);
  restartSpiritualScheduler();

  // Gentle welcome verse/zikr 15 seconds after opening so user sees the blessing card right away
  if (cfg.spiritualEnabled) {
    setTimeout(() => {
      if (cfg.spiritualEnabled && !isExpanded && !islandEl.classList.contains('is-alert')) {
        showSpiritualReminder(false);
      }
    }, 15000);
  }


  // ==================== v4.4 Unified Device Detection & 1-Click Permissions Center ====================
  function updatePermissionBadges() {
    const nBadge = document.getElementById('permNotifBadge');
    const gBadge = document.getElementById('permGpsBadge');
    if (nBadge) {
      if (typeof Notification === 'undefined') nBadge.textContent = '🔔 الإشعارات: غير مدعوم';
      else if (Notification.permission === 'granted') nBadge.textContent = '🔔 الإشعارات: مفعّلة ✅';
      else if (Notification.permission === 'denied') nBadge.textContent = '🔔 الإشعارات: مرفوضة';
      else nBadge.textContent = '🔔 الإشعارات: بانتظار التفعيل';
    }
    if (gBadge) {
      gBadge.textContent = state.prayerCfg.gpsCoords ? '📍 الموقع: مفعّل ✅' : '📍 الموقع: اختياري';
    }
  }

  function detectAndHighlightDevice() {
    const ua = navigator.userAgent || '';
    const hint = document.getElementById('detectedDeviceHint');
    const winCard = document.getElementById('windowsInstallCard');
    const andCard = document.getElementById('androidDirectInstallCard');
    const iosCard = document.getElementById('iosInstallCard');
    if (!hint) return;

    if (/Windows/i.test(ua)) {
      hint.textContent = 'تم اكتشاف جهازك: كمبيوتر Windows — يمكنك تثبيت جزيرة ويندوز فوق كل البرامج';
      if (winCard) winCard.style.borderColor = 'var(--accent)';
    } else if (/Android/i.test(ua)) {
      hint.textContent = 'تم اكتشاف جهازك: هاتف Android — يمكنك تثبيت التطبيق مباشرة على الشاشة الرئيسية';
      if (andCard) andCard.style.borderColor = 'var(--accent)';
    } else if (/iPhone|iPad|iPod/i.test(ua)) {
      hint.textContent = 'تم اكتشاف جهازك: iPhone / iPad — أضفه للشاشة الرئيسية من Safari';
      if (iosCard) iosCard.style.borderColor = 'var(--accent)';
    }
    updatePermissionBadges();
  }

  const grantAllBtn = document.getElementById('grantAllPermsBtn');
  if (grantAllBtn) {
    grantAllBtn.onclick = async () => {
      if (typeof Notification !== 'undefined' && Notification.permission !== 'granted') {
        try {
          const p = await Notification.requestPermission();
          if (p === 'granted') {
            cfg.osNotif = true;
            saveCfg();
            updateOsNotifBtnUI();
          }
        } catch {}
      } else if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        cfg.osNotif = true;
        saveCfg();
        updateOsNotifBtnUI();
      }
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            state.prayerCfg.gpsCoords = {
              lat: Number(pos.coords.latitude.toFixed(4)),
              lng: Number(pos.coords.longitude.toFixed(4))
            };
            state.prayerCfg.cityVal = 'GPS';
            const grp = document.getElementById('gpsOptGroup');
            const sel = document.getElementById('citySelect');
            if (grp) grp.style.display = '';
            if (sel) sel.value = 'GPS';
            saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
            loadPrayerTimes();
            updatePermissionBadges();
          },
          () => updatePermissionBadges()
        );
      }
      if (typeof requestWakeLock === 'function') requestWakeLock(true);
      updatePermissionBadges();
      window.v41IslandNotify('تم تفعيل الصلاحيات بنجاح — استمتع بكامل مزايا يونس راديو ✨', { icon: '🔐', tag: 'الصلاحيات' });
    };
  }

  window.addEventListener('beforeinstallprompt', () => {
    const deskBtn = document.getElementById('installDesktopPwaBtn');
    if (deskBtn) {
      deskBtn.style.display = 'inline-flex';
      deskBtn.onclick = () => document.getElementById('installPwaBtn').click();
    }
  });

  detectAndHighlightDevice();


  // ==================== v4.6 Bidirectional Bridge (Volume + Tasbih + Instant WebView2 Sync!) ====================
  let desktopBridgeOnline = false;

  function buildBridgePayload() {
    const st = state.currentStation;
    const meta = getStationVisualMeta(st);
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
      version: APP_VERSION
    };
  }

  function pushWebViewStateNow() {
    if (window.chrome && window.chrome.webview) {
      try {
        window.chrome.webview.postMessage({ type: 'state', payload: buildBridgePayload() });
      } catch {}
    }
  }

  function executeRemoteCommand(cmd, value = null) {
    if (cmd === 'toggle') {
      togglePlayPause();
    } else if (cmd === 'next') {
      playAdjacent(1);
    } else if (cmd === 'prev') {
      playAdjacent(-1);
    } else if (cmd === 'mute') {
      muteBtn.click();
    } else if (cmd === 'setVolume' && value !== null && value !== undefined) {
      applyVolume(Number(value), false);
    } else if (cmd === 'volUp') {
      applyVolume(Number(volumeSlider.value) + 10, false);
    } else if (cmd === 'volDown') {
      applyVolume(Number(volumeSlider.value) - 10, false);
    } else if (cmd === 'tasbih') {
      const btn = document.getElementById('tasbihTapBtn');
      if (btn) btn.click();
    } else if (cmd === 'tasbihReset') {
      state.tasbih.count = 0;
      saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
      renderTasbihUI();
    } else if (cmd === 'tasbihPhrase' && value) {
      state.tasbih.phrase = String(value);
      state.tasbih.count = 0;
      saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
      renderTasbihUI();
    } else if (cmd === 'zikr') {
      showSpiritualReminder(true);
    }
    pushWebViewStateNow();
  }

  window.younisHostCommand = executeRemoteCommand;
  window.younisGetLiveState = buildBridgePayload;

  const _origSyncIsland = window.v41SyncIsland;
  window.v41SyncIsland = function v46WrappedSync() {
    if (typeof _origSyncIsland === 'function') _origSyncIsland();
    pushWebViewStateNow();
  };

  if (window.chrome && window.chrome.webview) {
    // Running inside YounisRadioDesktop.exe: use the built-in OS-wide Edge Island & hide redundant web download buttons
    document.body.classList.remove('island-active');
    if (islandEl) islandEl.classList.add('hidden-mode');
    document.querySelectorAll('a[href*="Younis-Island-Windows.zip"], #diLaunchPipStealthBtn').forEach(el => {
      el.style.display = 'none';
    });

    window.chrome.webview.addEventListener('message', (ev) => {
      if (ev.data && ev.data.cmd) {
        executeRemoteCommand(ev.data.cmd, ev.data.value);
      }
    });

    // Also push live volume immediately whenever user drags volume inside the main app
    if (typeof volumeSlider !== 'undefined' && volumeSlider) {
      volumeSlider.addEventListener('input', pushWebViewStateNow);
    }
    setInterval(pushWebViewStateNow, 750);
    setTimeout(pushWebViewStateNow, 300);
  } else {
    async function pollLocalhostBridge() {
      const badge = document.getElementById('bridgeSyncBadge');
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 900);
        const res = await fetch('http://127.0.0.1:47321/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(buildBridgePayload()),
          signal: ctrl.signal
        });
        clearTimeout(t);
        if (res.ok) {
          const data = await res.json();
          if (!desktopBridgeOnline) {
            desktopBridgeOnline = true;
            if (badge) badge.textContent = '🏝️ جزيرة ويندوز: متصلة ومتزامنة 🟢';
          }
          if (Array.isArray(data.commands)) {
            data.commands.forEach(c => {
              if (typeof c === 'string') executeRemoteCommand(c);
              else if (c && c.cmd) executeRemoteCommand(c.cmd, c.value);
            });
          }
          setTimeout(pollLocalhostBridge, 650);
          return;
        }
      } catch {}
      desktopBridgeOnline = false;
      if (badge) badge.textContent = '🏝️ جزيرة ويندوز: غير مشغّلة';
      setTimeout(pollLocalhostBridge, 5000);
    }
    setTimeout(pollLocalhostBridge, 1200);
  }

  const deskPwaBtn = document.getElementById('installDesktopPwaBtn');
  if (deskPwaBtn) {
    deskPwaBtn.onclick = () => {
      if (state.deferredInstallPrompt) {
        document.getElementById('installPwaBtn').click();
      } else {
        showToast('من شريط العنوان في Chrome / Edge / Brave اضغط أيقونة التثبيت أو القائمة ← Apps ← Install as app 📲');
      }
    };
  }
})();
