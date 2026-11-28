// يونس راديو — وحدة الجزيرة العائمة الشفافة ومركز الإشعارات (v4.1)
'use strict';

(function initDynamicIsland() {
  const DI_KEYS = {
    CFG: 'younis_v41_island_cfg',
    INBOX: 'younis_v41_island_inbox'
  };

  const DOCK_ORDER = ['top', 'right', 'left'];
  const DOCK_LABELS = { top: '📌 أعلى', right: '📌 يمين', left: '📌 يسار' };

  const cfg = loadJSON(DI_KEYS.CFG, {
    enabled: true,
    autoTuck: true,
    dock: 'top',
    ghostOpacity: 22,
    osNotif: false
  });

  let inbox = loadJSON(DI_KEYS.INBOX, []);
  let unreadCount = 0;
  let stealthTimer = null;
  let alertTimer = null;
  let isExpanded = false;

  const islandEl = document.getElementById('dynamicIsland');
  const dotEl = document.getElementById('diDot');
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

  function applyIslandAppearance() {
    document.body.classList.toggle('island-active', !!cfg.enabled);
    islandEl.classList.toggle('hidden-mode', !cfg.enabled);
    islandEl.classList.remove('dock-top', 'dock-right', 'dock-left');
    islandEl.classList.add('dock-' + (cfg.dock || 'top'));
    islandEl.classList.toggle('auto-tuck', !!cfg.autoTuck);
    islandEl.style.setProperty('--island-ghost-opacity', String((cfg.ghostOpacity || 22) / 100));

    if (dockCycleBtn) dockCycleBtn.textContent = DOCK_LABELS[cfg.dock] || '📌 أعلى';

    // Sync settings modal inputs
    const enT = document.getElementById('diEnabledToggle');
    const tkT = document.getElementById('diAutoTuckToggle');
    const dkS = document.getElementById('diDockSelect');
    const opS = document.getElementById('diOpacitySlider');
    const opV = document.getElementById('diOpacityVal');
    if (enT) enT.checked = !!cfg.enabled;
    if (tkT) tkT.checked = !!cfg.autoTuck;
    if (dkS) dkS.value = cfg.dock || 'top';
    if (opS) opS.value = String(cfg.ghostOpacity || 22);
    if (opV) opV.textContent = (cfg.ghostOpacity || 22) + '%';
  }

  function scheduleStealth(delayMs = 3500) {
    clearTimeout(stealthTimer);
    if (isExpanded || islandEl.classList.contains('is-alert')) return;
    stealthTimer = setTimeout(() => {
      if (!isExpanded && !islandEl.classList.contains('is-alert') && !islandEl.matches(':hover')) {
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
      islandEl.classList.remove('is-alert');
      wakeIsland();
      unreadCount = 0;
      updateUnreadBadge();
      window.v41SyncIsland();
    } else {
      scheduleStealth(2600);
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
    // Always fire OS notification if tab is hidden, or for high-priority alerts (Prayer / Alarm / Reminder)
    const important = tag.includes('الصلاة') || tag.includes('منبّه') || tag.includes('رسالة');
    if (document.hidden || important) {
      try {
        new Notification(`يونس راديو — ${tag}`, {
          body: msg,
          icon: './icons/icon-192.png',
          badge: './icons/icon-192.png',
          silent: false
        });
      } catch {}
    }
  }

  // Primary hook called by showToast() and BroadcastChannel/Reminders
  window.v41IslandNotify = function v41IslandNotify(msg, meta = null) {
    const info = classifyMessage(msg, meta);
    const cleanMsg = String(msg || '');

    // Log into inbox (skip rapid volume slider noise)
    if (info.tag !== 'الصوت') {
      inbox.unshift({ icon: info.icon, tag: info.tag, msg: cleanMsg, time: formatNowTime() });
      inbox = inbox.slice(0, 25);
      saveJSON(DI_KEYS.INBOX, inbox);
      if (!isExpanded) {
        unreadCount++;
        updateUnreadBadge();
      }
      renderInboxList();
    }

    // Forward alert to Desktop Floating PiP Island if open!
    if (window.v4PipShowAlert) {
      window.v4PipShowAlert(info.icon, info.tag, cleanMsg);
    }

    // Forward to Native OS Notification (reaches Android DynamicSpot / Windows Notification Center)
    sendNativeOsNotif(info.tag, cleanMsg);

    if (!cfg.enabled) return false;

    alertIconEl.textContent = info.icon;
    alertTagEl.textContent = info.tag;
    alertMsgEl.textContent = cleanMsg;

    islandEl.classList.remove('is-stealth', 'is-expanded');
    isExpanded = false;
    islandEl.classList.add('is-alert');

    clearTimeout(alertTimer);
    alertTimer = setTimeout(() => {
      islandEl.classList.remove('is-alert');
      scheduleStealth(2000);
    }, 3600);

    return true;
  };

  window.v41SyncIsland = function v41SyncIsland() {
    const st = state.currentStation;
    const title = st ? playerName.textContent : 'يونس راديو';
    const sub = playerStatus.textContent || 'جاهز للتشغيل';
    const meta = getStationVisualMeta(st);

    if (compactTitleEl) compactTitleEl.textContent = title;
    if (dotEl) {
      dotEl.className = 'di-dot ' + (state.isPlaying ? 'live' : (statusDot.classList.contains('loading') ? 'loading' : ''));
    }
    if (expArtEl) expArtEl.textContent = state.currentSurah ? '📖' : meta.emoji;
    if (expNameEl) expNameEl.textContent = title;
    if (expSubEl) expSubEl.textContent = sub;
    if (playBtnEl) playBtnEl.textContent = state.isPlaying ? '⏸' : '▶';
    if (muteBtnEl) muteBtnEl.textContent = audio.muted ? '🔇' : '🔊';
  };

  // ==================== Drag-to-Snap to Any Screen Edge (Top / Right / Left) ====================
  let dragStartX = 0, dragStartY = 0, didDrag = false;
  islandEl.addEventListener('pointerdown', (e) => {
    if (isExpanded || e.target.closest('button')) return;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    didDrag = false;
    wakeIsland();
  });

  islandEl.addEventListener('pointerup', (e) => {
    if (!dragStartX && !dragStartY) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    dragStartX = 0; dragStartY = 0;
    if (Math.hypot(dx, dy) > 45) {
      didDrag = true;
      const vw = window.innerWidth;
      if (e.clientY < 110) cfg.dock = 'top';
      else if (e.clientX > vw / 2) cfg.dock = 'right';
      else cfg.dock = 'left';
      saveCfg();
      applyIslandAppearance();
      scheduleStealth(2500);
    }
  });

  // Compact click -> expand; Hover -> peek without expanding
  document.getElementById('diCompactTrigger').onclick = () => {
    if (didDrag) { didDrag = false; return; }
    setExpanded(true);
  };
  document.getElementById('diAlertView').onclick = () => {
    clearTimeout(alertTimer);
    islandEl.classList.remove('is-alert');
    setExpanded(true);
  };

  islandEl.addEventListener('mouseenter', wakeIsland);
  islandEl.addEventListener('mouseleave', () => {
    if (!isExpanded) scheduleStealth(1800);
  });

  // Click outside island collapses it smoothly
  document.addEventListener('click', (e) => {
    if (isExpanded && !islandEl.contains(e.target)) {
      setExpanded(false);
    }
  });

  // Expanded Island Controls
  document.getElementById('diCollapseBtn').onclick = (e) => { e.stopPropagation(); setExpanded(false); };
  document.getElementById('diPlayBtn').onclick = (e) => { e.stopPropagation(); togglePlayPause(); };
  document.getElementById('diPrevBtn').onclick = (e) => { e.stopPropagation(); playAdjacent(-1); };
  document.getElementById('diNextBtn').onclick = (e) => { e.stopPropagation(); playAdjacent(1); };
  document.getElementById('diMuteBtn').onclick = (e) => { e.stopPropagation(); muteBtn.click(); window.v41SyncIsland(); };
  document.getElementById('diPipIslandBtn').onclick = (e) => {
    e.stopPropagation();
    setExpanded(false);
    if (window.v4OpenFloatingPip) window.v4OpenFloatingPip();
  };
  dockCycleBtn.onclick = (e) => {
    e.stopPropagation();
    const idx = DOCK_ORDER.indexOf(cfg.dock || 'top');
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
    if (cfg.enabled) scheduleStealth(2500);
  };
  document.getElementById('diAutoTuckToggle').onchange = (e) => {
    cfg.autoTuck = e.target.checked;
    saveCfg();
    applyIslandAppearance();
    scheduleStealth(1500);
  };
  document.getElementById('diDockSelect').onchange = (e) => {
    cfg.dock = e.target.value;
    saveCfg();
    applyIslandAppearance();
    scheduleStealth(1800);
  };
  document.getElementById('diOpacitySlider').oninput = (e) => {
    cfg.ghostOpacity = Number(e.target.value);
    saveCfg();
    applyIslandAppearance();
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
        window.v41IslandNotify('تم تفعيل إشعارات النظام بنجاح — ستصلك تنبيهات الأذان والمنبّه حتى في الخلفية', { icon: '🔔', tag: 'إشعارات النظام' });
      } else {
        showToast('لم يتم منح إذن الإشعارات من المتصفح');
      }
    } catch {
      showToast('تعذر تفعيل إشعارات النظام');
    }
  };

  // Custom Reminders / Messages into the Island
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

  // Listen for cross-tab messages via BroadcastChannel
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

  // Initial sync & stealth tuck
  applyIslandAppearance();
  window.v41SyncIsland();
  renderInboxList();
  scheduleStealth(3200);
})();
