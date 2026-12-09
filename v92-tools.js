// يونس راديو v9.2 — صوت السبحة الفوري (خرز خشبي / كريستال)، المفكرة الشيك، التقويم الهجري والميلادي، شريط إيقاف الأذان، وحارس استقرار البث
'use strict';

(function initV92Suite() {
  // ==================== 0. Zero-Latency Offline Web Audio Tasbih Sound Engine ====================
  let tasbihAudioCtx = null;
  function getTasbihCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!tasbihAudioCtx) tasbihAudioCtx = new AC();
    if (tasbihAudioCtx.state === 'suspended') {
      try { tasbihAudioCtx.resume(); } catch {}
    }
    return tasbihAudioCtx;
  }

  window.v92PlayTasbihSound = function v92PlayTasbihSound(isMilestone = false) {
    const mode = (state.tasbih && state.tasbih.soundMode) ? state.tasbih.soundMode : 'wood';
    if (mode === 'off') return;
    const ctx = getTasbihCtx();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      if (isMilestone) {
        // Uplifting gentle two-note harmonic chime upon completing target (33 / 100)
        [523.25, 659.25, 783.99].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.085);
          gain.gain.setValueAtTime(0.0001, now + idx * 0.085);
          gain.gain.exponentialRampToValueAtTime(0.16, now + idx * 0.085 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.085 + 0.34);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.085);
          osc.stop(now + idx * 0.085 + 0.36);
        });
        return;
      }

      if (mode === 'crystal') {
        // Soft crystal bell tick
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1180, now);
        osc.frequency.exponentialRampToValueAtTime(760, now + 0.065);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.16, now + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.095);
      } else {
        // Realistic wooden prayer bead click ("wood" default): short resonant body + crisp attack
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(210, now + 0.045);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.24, now + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.06);

        // Subtle crisp bead-knock overtone
        const osc2 = ctx.createOscillator();
        const g2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(1520, now);
        osc2.frequency.exponentialRampToValueAtTime(620, now + 0.022);
        g2.gain.setValueAtTime(0.11, now);
        g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.026);
        osc2.connect(g2);
        g2.connect(ctx.destination);
        osc2.start(now);
        osc2.stop(now + 0.03);
      }
    } catch {}
  };

  function syncTasbihSoundButtons() {
    const mode = (state.tasbih && state.tasbih.soundMode) ? state.tasbih.soundMode : 'wood';
    document.querySelectorAll('#tasbihSoundRow [data-tsound]').forEach(btn => {
      btn.classList.toggle('btn-primary', btn.dataset.tsound === mode);
    });
  }

  // ==================== 1. Sleek Mini Notebook State & Offline Hijri/Gregorian Engine ====================
  const NOTES_KEY = 'younis_v92_notes';
  const TAG_META = {
    benefit: { label: '💡 فائدة', cls: 'tag-benefit' },
    task: { label: '✅ مهمة', cls: 'tag-task' },
    thought: { label: '🌿 خاطرة', cls: 'tag-thought' },
    reminder: { label: '📌 تذكير', cls: 'tag-reminder' }
  };

  let notes = loadJSON(NOTES_KEY, [
    {
      id: 'n-welcome-1',
      title: 'أهلاً بك في مفكرتك اليومية ✨',
      body: 'دوّن هنا فوائدك من القرآن والسنة، مهامك اليومية، أو خواطرك السريعة — ويمكنك ربط أي ملاحظة بتاريخ في التقويم.',
      tag: 'benefit',
      pinned: true,
      done: false,
      dateKey: '',
      createdAt: Date.now()
    }
  ]);

  let noteFilterTag = 'ALL';
  let noteSearch = '';
  let calYear = new Date().getFullYear();
  let calMonth = new Date().getMonth();
  let calSelectedISO = todayKey();

  function saveNotes() { saveJSON(NOTES_KEY, notes); }

  function getHijriParts(dateObj) {
    try {
      const fmtEn = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric' });
      const parts = fmtEn.formatToParts(dateObj);
      const day = Number(parts.find(p => p.type === 'day')?.value || 1);
      const month = Number(parts.find(p => p.type === 'month')?.value || 1);
      const year = Number(parts.find(p => p.type === 'year')?.value || 1448);
      const monthName = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { month: 'long' }).format(dateObj);
      const fullAr = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(dateObj);
      return { day, month, year, monthName, fullAr };
    } catch {
      return { day: dateObj.getDate(), month: 1, year: 1448, monthName: 'هجري', fullAr: '' };
    }
  }

  function getGregorianAr(dateObj) {
    try {
      return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }).format(dateObj);
    } catch { return dateObj.toLocaleDateString(); }
  }

  function getIslamicOccasion(hMonth, hDay) {
    if (hMonth === 1 && hDay === 1) return '🌙 رأس السنة الهجرية';
    if (hMonth === 1 && hDay === 10) return '✨ يوم عاشوراء';
    if (hMonth === 9 && hDay === 1) return '🌙 غرة شهر رمضان المبارك';
    if (hMonth === 9 && hDay >= 21 && hDay % 2 === 1) return '✨ ليالي العشر الأواخر (تحرّي ليلة القدر)';
    if (hMonth === 10 && hDay === 1) return '🎉 عيد الفطر المبارك';
    if (hMonth === 12 && hDay === 9) return '🕋 يوم عرفة المبارك';
    if (hMonth === 12 && hDay === 10) return '🎉 عيد الأضحى المبارك';
    if (hDay === 13 || hDay === 14 || hDay === 15) return '🌕 من الأيام البيض (يُستحب صيامها)';
    return '';
  }

  function dateToISO(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  // ==================== 2. Sleek Mini Notebook Modal ====================
  window.v92OpenNotebook = function v92OpenNotebook(prefillDateISO = '') {
    const m = document.getElementById('v92NotebookModal');
    if (!m) return;
    m.classList.add('open');
    const dtInp = document.getElementById('v92NoteDateInp');
    if (dtInp && prefillDateISO) dtInp.value = prefillDateISO;
    renderNotebookList();
  };

  function renderNotebookList() {
    const wrap = document.getElementById('v92NotesListWrap');
    const countEl = document.getElementById('v92NotesCount');
    if (!wrap) return;
    const qn = normalizeArabic(noteSearch);
    const sorted = [...notes].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.createdAt - a.createdAt));
    const filtered = sorted.filter(n => {
      if (noteFilterTag !== 'ALL' && n.tag !== noteFilterTag) return false;
      if (qn && !normalizeArabic((n.title || '') + ' ' + (n.body || '')).includes(qn)) return false;
      return true;
    });
    if (countEl) countEl.textContent = `${notes.length} ملاحظة`;

    if (!filtered.length) {
      wrap.innerHTML = '<div class="empty-state" style="padding:22px;">لا توجد ملاحظات مطابقة — اكتب أول خاطرة أو مهمة بالأعلى ✨</div>';
      return;
    }

    wrap.innerHTML = `<div class="v92-notes-grid">${filtered.map(n => {
      const tm = TAG_META[n.tag] || TAG_META.benefit;
      return `
        <div class="v92-note-card ${tm.cls} ${n.pinned ? 'is-pinned' : ''} ${n.done ? 'is-done' : ''}">
          <div class="v92-note-head">
            <span class="pill" style="font-size:11px;">${tm.label}</span>
            <div style="display:flex; gap:4px;">
              <button type="button" class="btn btn-sm v92-n-pin" data-nid="${n.id}" title="تثبيت بالأعلى">${n.pinned ? '📌' : '📍'}</button>
              <button type="button" class="btn btn-sm v92-n-done" data-nid="${n.id}" title="إنجاز">${n.done ? '↩️' : '✓'}</button>
              <button type="button" class="btn btn-sm v92-n-copy" data-nid="${n.id}" title="نسخ">📋</button>
              <button type="button" class="btn btn-sm btn-danger v92-n-del" data-nid="${n.id}" title="حذف">✕</button>
            </div>
          </div>
          ${n.title ? `<div class="v92-note-title">${escapeHtml(n.title)}</div>` : ''}
          <div class="v92-note-body">${escapeHtml(n.body)}</div>
          <div class="v92-note-foot">
            <span>${n.dateKey ? '📅 ' + n.dateKey : new Date(n.createdAt).toLocaleDateString('ar-EG')}</span>
            <button type="button" class="btn btn-sm v92-n-share" data-nid="${n.id}" style="padding:2px 8px; font-size:11px;">📤 مشاركة</button>
          </div>
        </div>
      `;
    }).join('')}</div>`;

    wrap.querySelectorAll('.v92-n-pin').forEach(b => b.onclick = () => {
      const it = notes.find(x => x.id === b.dataset.nid);
      if (it) { it.pinned = !it.pinned; saveNotes(); renderNotebookList(); }
    });
    wrap.querySelectorAll('.v92-n-done').forEach(b => b.onclick = () => {
      const it = notes.find(x => x.id === b.dataset.nid);
      if (it) { it.done = !it.done; saveNotes(); renderNotebookList(); }
    });
    wrap.querySelectorAll('.v92-n-copy').forEach(b => b.onclick = async () => {
      const it = notes.find(x => x.id === b.dataset.nid);
      if (!it) return;
      try { await navigator.clipboard.writeText((it.title ? it.title + '\n' : '') + it.body); } catch {}
      showToast('تم نسخ الملاحظة 📋');
    });
    wrap.querySelectorAll('.v92-n-del').forEach(b => b.onclick = () => {
      notes = notes.filter(x => x.id !== b.dataset.nid);
      saveNotes();
      renderNotebookList();
      if (document.getElementById('v92CalendarModal')?.classList.contains('open')) renderDualCalendar();
    });
    wrap.querySelectorAll('.v92-n-share').forEach(b => b.onclick = () => {
      const it = notes.find(x => x.id === b.dataset.nid);
      if (it && window.v8OpenShareSheet) {
        window.v8OpenShareSheet({
          header: `📝 ${it.title || 'فائدة من مفكرتي'}`,
          body: it.body,
          footer: 'مفكرة يونس راديو ✨',
          plainText: `${it.title ? it.title + '\n' : ''}${it.body}\n— يونس راديو`,
          filename: `note-${it.id}.png`
        });
      }
    });
  }

  // ==================== 3. Dual Hijri & Gregorian Calendar Modal ====================
  window.v92OpenCalendar = function v92OpenCalendar() {
    const m = document.getElementById('v92CalendarModal');
    if (!m) return;
    m.classList.add('open');
    renderDualCalendar();
  };

  function renderDualCalendar() {
    const body = document.getElementById('v92CalendarBody');
    if (!body) return;
    const firstDay = new Date(calYear, calMonth, 1);
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const lastDay = new Date(calYear, calMonth, daysInMonth);
    const hStart = getHijriParts(firstDay);
    const hEnd = getHijriParts(lastDay);
    const gMonthTitle = new Intl.DateTimeFormat('ar-EG', { month: 'long', year: 'numeric' }).format(firstDay);
    const hMonthRange = hStart.monthName === hEnd.monthName
      ? `${hStart.monthName} ${hStart.year} هـ`
      : `${hStart.monthName} – ${hEnd.monthName} ${hEnd.year} هـ`;

    const startOffset = (firstDay.getDay() + 1) % 7;
    const todayISO = todayKey();
    const notedDates = new Set(notes.filter(n => n.dateKey).map(n => n.dateKey));

    let cellsHtml = '';
    for (let i = 0; i < startOffset; i++) cellsHtml += '<div class="v92-cal-cell is-empty"></div>';
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(calYear, calMonth, d);
      const iso = dateToISO(dt);
      const hp = getHijriParts(dt);
      const dow = dt.getDay();
      const isWhite = (hp.day === 13 || hp.day === 14 || hp.day === 15);
      const isSunnahFast = (dow === 1 || dow === 4);
      const hasNote = notedDates.has(iso);
      const cls = [
        'v92-cal-cell',
        iso === todayISO ? 'is-today' : '',
        iso === calSelectedISO ? 'is-selected' : '',
        isWhite && iso !== todayISO ? 'is-white-day' : ''
      ].filter(Boolean).join(' ');

      cellsHtml += `
        <button type="button" class="${cls}" data-ciso="${iso}">
          <span class="v92-cal-h">${hp.day}</span>
          <span class="v92-cal-g">${d}</span>
          <span class="v92-cal-dots">
            ${isWhite ? '<span class="v92-cal-dot white" title="الأيام البيض"></span>' : ''}
            ${isSunnahFast ? '<span class="v92-cal-dot sunnah" title="صيام سنة"></span>' : ''}
            ${hasNote ? '<span class="v92-cal-dot note" title="ملاحظة محفوظة"></span>' : ''}
          </span>
        </button>
      `;
    }

    const selParts = calSelectedISO.split('-').map(Number);
    const selDate = new Date(selParts[0], selParts[1] - 1, selParts[2]);
    const selH = getHijriParts(selDate);
    const selG = getGregorianAr(selDate);
    const occasion = getIslamicOccasion(selH.month, selH.day);
    const selDow = selDate.getDay();
    const fastHint = (selDow === 1 || selDow === 4) ? '🌙 يُستحب صيام هذا اليوم (الإثنين / الخميس)' : '';
    const dayNotes = notes.filter(n => n.dateKey === calSelectedISO);

    body.innerHTML = `
      <div class="v92-cal-header">
        <div>
          <div class="v92-cal-month-title">📅 ${escapeHtml(hMonthRange)}</div>
          <div class="v92-cal-month-sub">${escapeHtml(gMonthTitle)}</div>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" class="btn btn-sm" id="v92CalPrev">⏮ السابق</button>
          <button type="button" class="btn btn-sm btn-primary" id="v92CalToday">اليوم</button>
          <button type="button" class="btn btn-sm" id="v92CalNext">التالي ⏭</button>
        </div>
      </div>

      <div class="v92-cal-weekdays">
        ${['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'].map(w => `<div class="v92-cal-wday">${w}</div>`).join('')}
      </div>
      <div class="v92-cal-grid">${cellsHtml}</div>

      <div style="display:flex; gap:12px; flex-wrap:wrap; font-size:11.5px; color:var(--text-secondary); justify-content:center;">
        <span><span class="v92-cal-dot white" style="display:inline-block; vertical-align:middle;"></span> الأيام البيض (13-14-15 هـ)</span>
        <span><span class="v92-cal-dot sunnah" style="display:inline-block; vertical-align:middle;"></span> صيام الإثنين/الخميس</span>
        <span><span class="v92-cal-dot note" style="display:inline-block; vertical-align:middle;"></span> ملاحظة في المفكرة</span>
      </div>

      <div class="v92-cal-detail-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <div>
            <div style="font-size:15px; font-weight:800; color:var(--accent);">${escapeHtml(selH.fullAr)}</div>
            <div style="font-size:12.5px; color:var(--text-secondary); margin-top:2px;">الموافق ميلادياً: ${escapeHtml(selG)}</div>
          </div>
          <button type="button" class="btn btn-sm btn-primary" id="v92CalAddNoteBtn">📝 أضف ملاحظة لهذا اليوم</button>
        </div>
        ${occasion ? `<div class="pill" style="color:var(--gold); border-color:rgba(245,158,11,0.45); width:fit-content;">${occasion}</div>` : ''}
        ${fastHint ? `<div style="font-size:12px; color:var(--accent); font-weight:700;">${fastHint}</div>` : ''}
        ${dayNotes.length ? `
          <div style="display:flex; flex-direction:column; gap:5px; margin-top:4px;">
            <strong style="font-size:12px; color:var(--text-secondary);">ملاحظات هذا اليوم (${dayNotes.length}):</strong>
            ${dayNotes.map(dn => `<div style="font-size:12.5px; padding:6px 10px; border-radius:10px; background:var(--bg-card); border:1px solid var(--border);">• <strong>${escapeHtml(dn.title || '')}</strong> ${escapeHtml(dn.body)}</div>`).join('')}
          </div>
        ` : ''}
      </div>
    `;

    document.getElementById('v92CalPrev').onclick = () => {
      calMonth--; if (calMonth < 0) { calMonth = 11; calYear--; }
      renderDualCalendar();
    };
    document.getElementById('v92CalNext').onclick = () => {
      calMonth++; if (calMonth > 11) { calMonth = 0; calYear++; }
      renderDualCalendar();
    };
    document.getElementById('v92CalToday').onclick = () => {
      const now = new Date();
      calYear = now.getFullYear(); calMonth = now.getMonth(); calSelectedISO = todayKey();
      renderDualCalendar();
    };
    document.getElementById('v92CalAddNoteBtn').onclick = () => {
      document.getElementById('v92CalendarModal').classList.remove('open');
      window.v92OpenNotebook(calSelectedISO);
    };
    body.querySelectorAll('[data-ciso]').forEach(btn => {
      btn.onclick = () => { calSelectedISO = btn.dataset.ciso; renderDualCalendar(); };
    });
  }

  // ==================== 4. Stop-Adhan Floating Bar + Post-Adhan Dua + Instant Resume ====================
  let adhanDuaHideTimer = null;

  window.v92ShowAdhanBar = function v92ShowAdhanBar(prayerName, mode = 'playing') {
    const bar = document.getElementById('v92AdhanBar');
    const titleEl = document.getElementById('v92AdhanTitle');
    const stopBtn = document.getElementById('v92StopAdhanBtn');
    const resumeBtn = document.getElementById('v92ResumeNowBtn');
    const duaEl = document.getElementById('v92AdhanDuaBox');
    if (!bar) return;
    clearTimeout(adhanDuaHideTimer);

    if (mode === 'playing') {
      if (titleEl) titleEl.textContent = `🕌 يرفع الآن أذان ${prayerName || 'الصلاة'}`;
      if (stopBtn) stopBtn.style.display = 'inline-flex';
      if (resumeBtn) resumeBtn.style.display = state.pausedForPrayer ? 'inline-flex' : 'none';
      if (duaEl) duaEl.style.display = 'none';
      bar.classList.add('open');
    } else if (mode === 'dua') {
      if (titleEl) titleEl.textContent = '🤲 دعاء ما بعد الأذان';
      if (stopBtn) stopBtn.style.display = 'none';
      if (resumeBtn) resumeBtn.style.display = (state.pausedForPrayer && !state.isPlaying) ? 'inline-flex' : 'none';
      if (duaEl) duaEl.style.display = 'block';
      bar.classList.add('open');
      adhanDuaHideTimer = setTimeout(() => bar.classList.remove('open'), 18000);
    } else {
      bar.classList.remove('open');
    }
  };

  window.v92StopAdhanNow = function v92StopAdhanNow(showDuaCard = false) {
    if (typeof adhanAudio !== 'undefined' && adhanAudio) {
      try { adhanAudio.pause(); adhanAudio.currentTime = 0; } catch {}
    }
    if (showDuaCard) {
      window.v92ShowAdhanBar('', 'dua');
      if (state.pausedForPrayer && state.prayerCfg && String(state.prayerCfg.resumeAfterMin) === 'after_adhan') {
        state.pausedForPrayer = false;
        setTimeout(() => {
          if (state.currentStation && !state.isPlaying && typeof window.v92FreshRecoverPlayback === 'function') {
            window.v92FreshRecoverPlayback('تم استئناف البث تلقائياً بعد انتهاء الأذان 🔊');
          }
        }, 900);
      }
    } else {
      window.v92ShowAdhanBar('', 'hide');
    }
  };

  // ==================== 5. Rock-Solid Fresh Stream Recovery & 7-Second Auto-Heal Watchdog ====================
  let lastProgressTs = Date.now();
  let lastAudioTime = 0;
  let lastHealTs = 0;
  let webHiddenWhilePlaying = false;

  window.v92FreshRecoverPlayback = function v92FreshRecoverPlayback(toastMsg = '') {
    if (!state.currentStation) return;
    if (state.currentSurah) {
      const { station, surahNum } = state.currentSurah;
      const savedPos = (typeof audio !== 'undefined' && audio.currentTime > 2) ? audio.currentTime : 0;
      if (savedPos > 0) {
        state.surahPositions[`${station.id}:${surahNum}`] = savedPos;
        saveJSON(STORAGE_KEYS.SURAH_POS, state.surahPositions);
      }
      playSurah(station, surahNum);
    } else {
      playStation(state.currentStation);
    }
    lastProgressTs = Date.now();
    if (toastMsg) showToast(toastMsg);
  };

  function startPlaybackWatchdog() {
    if (typeof audio === 'undefined' || !audio) return;

    audio.addEventListener('timeupdate', () => {
      if (audio.currentTime !== lastAudioTime) {
        lastAudioTime = audio.currentTime;
        lastProgressTs = Date.now();
      }
    });
    audio.addEventListener('playing', () => { lastProgressTs = Date.now(); });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        webHiddenWhilePlaying = !!state.isPlaying;
      } else if (webHiddenWhilePlaying && state.currentStation && !state.userPausedManually) {
        webHiddenWhilePlaying = false;
        setTimeout(() => {
          if (audio.paused || audio.readyState < 2) {
            window.v92FreshRecoverPlayback('🔄 تم إعادة ربط البث تلقائياً بدون تقطيع');
          }
        }, 900);
      }
    });

    window.addEventListener('online', () => {
      if (state.isPlaying && state.currentStation && !state.userPausedManually) {
        setTimeout(() => window.v92FreshRecoverPlayback('🌐 عاد الاتصال — تم تنشيط البث تلقائياً'), 1000);
      }
    });

    setInterval(() => {
      if (!state.isPlaying || state.userPausedManually || !state.currentStation || state.currentSurah) return;
      if (navigator.onLine === false) return;
      const now = Date.now();
      const stalledForMs = now - lastProgressTs;
      if (stalledForMs > 8000 && (now - lastHealTs) > 15000 && (audio.readyState < 3 || audio.paused)) {
        lastHealTs = now;
        lastProgressTs = now;
        window.v92FreshRecoverPlayback('🔄 تم تنشيط البث تلقائياً بعد تغيّر الشبكة');
      }
    }, 3000);
  }

  // ==================== 6. Wire Tasbih Sound, Notebook, Calendar, Adhan Bar & Watchdog ====================
  function wireV92Events() {
    if (state.tasbih && !state.tasbih.soundMode) {
      state.tasbih.soundMode = 'wood';
      saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
    }
    syncTasbihSoundButtons();
    document.querySelectorAll('#tasbihSoundRow [data-tsound]').forEach(btn => {
      btn.onclick = () => {
        state.tasbih.soundMode = btn.dataset.tsound;
        saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
        syncTasbihSoundButtons();
        if (btn.dataset.tsound !== 'off') window.v92PlayTasbihSound(false);
        showToast(btn.dataset.tsound === 'off' ? '🔇 تم كتم صوت السبحة' : `🔊 تم اختيار صوت السبحة: ${btn.textContent.trim()}`);
      };
    });

    const saveNoteBtn = document.getElementById('v92AddNoteBtn');
    if (saveNoteBtn) {
      saveNoteBtn.onclick = () => {
        const title = (document.getElementById('v92NoteTitleInp').value || '').trim();
        const body = (document.getElementById('v92NoteBodyInp').value || '').trim();
        const tag = document.getElementById('v92NoteTagSel').value || 'benefit';
        const dateKey = (document.getElementById('v92NoteDateInp').value || '').trim();
        if (!body && !title) { showToast('اكتب عنواناً أو نصاً للملاحظة أولاً'); return; }
        notes.unshift({
          id: 'n-' + Date.now(), title, body: body || title, tag,
          pinned: false, done: false, dateKey, createdAt: Date.now()
        });
        saveNotes();
        document.getElementById('v92NoteTitleInp').value = '';
        document.getElementById('v92NoteBodyInp').value = '';
        document.getElementById('v92NoteDateInp').value = '';
        renderNotebookList();
        showToast('📝 تم حفظ الملاحظة في المفكرة بنجاح');
      };
    }

    const nSearch = document.getElementById('v92NoteSearchInp');
    if (nSearch) nSearch.oninput = (e) => { noteSearch = e.target.value; renderNotebookList(); };
    document.querySelectorAll('#v92NoteTagChips [data-ntag]').forEach(btn => {
      btn.onclick = () => {
        noteFilterTag = btn.dataset.ntag;
        document.querySelectorAll('#v92NoteTagChips [data-ntag]').forEach(b => b.classList.toggle('active', b === btn));
        renderNotebookList();
      };
    });

    const openNbSide = document.getElementById('openNotebookBtn');
    if (openNbSide) openNbSide.onclick = () => { setMenuOpen(false); window.v92OpenNotebook(); };
    const openCalSide = document.getElementById('openCalendarBtn');
    if (openCalSide) openCalSide.onclick = () => { setMenuOpen(false); window.v92OpenCalendar(); };

    const stopAdhanBtn = document.getElementById('v92StopAdhanBtn');
    if (stopAdhanBtn) stopAdhanBtn.onclick = () => {
      window.v92StopAdhanNow(true);
      showToast('تم إيقاف صوت الأذان');
    };
    const closeAdhanBtn = document.getElementById('v92CloseAdhanBarBtn');
    if (closeAdhanBtn) closeAdhanBtn.onclick = () => window.v92ShowAdhanBar('', 'hide');
    const resumeNowBtn = document.getElementById('v92ResumeNowBtn');
    if (resumeNowBtn) resumeNowBtn.onclick = () => {
      clearTimeout(state.prayerResumeTimerId);
      state.pausedForPrayer = false;
      window.v92StopAdhanNow(false);
      window.v92FreshRecoverPlayback('▶ تم استئناف تشغيل البث الآن');
    };

    if (typeof adhanAudio !== 'undefined' && adhanAudio) {
      adhanAudio.addEventListener('ended', () => window.v92StopAdhanNow(true));
    }

    startPlaybackWatchdog();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(wireV92Events, 130), { once: true });
  } else {
    setTimeout(wireV92Events, 130);
  }
})();
