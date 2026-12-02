/* =========================================================
   DEK71 KHUKHAN — Interactive Arena Engine
   - Supabase Realtime Broadcast + Presence (Live Stage)
   - TCAS Survivor 7-Stage Game + Downloadable PNG Card
   - SOP 5-Box Builder + Real-Time Thai/EN Cliché Scanner
   ========================================================= */

(function () {
  'use strict';

  const CFG = window.KHUKHAN_CONFIG;
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // ---------- Utility Helpers ----------
  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function makeId(prefix) {
    return prefix + '_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  }

  function getUrlParam(key) {
    return new URLSearchParams(window.location.search).get(key);
  }

  // ---------- Confetti Burst ----------
  const confettiCanvas = $('#confetti-canvas');
  const confettiCtx = confettiCanvas.getContext('2d');
  let confettiParts = [];
  let confettiAnim = null;

  function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeConfetti);
  resizeConfetti();

  function fireConfetti(count = 65) {
    const colors = ['#163366', '#2b5ea7', '#b8e03c', '#d4f06e', '#fbbf24', '#ffffff'];
    for (let i = 0; i < count; i++) {
      confettiParts.push({
        x: window.innerWidth * (0.2 + Math.random() * 0.6),
        y: window.innerHeight * 0.35,
        vx: (Math.random() - 0.5) * 14,
        vy: -Math.random() * 12 - 3,
        size: 6 + Math.random() * 6,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.3,
        life: 95 + Math.random() * 40
      });
    }
    if (!confettiAnim) tickConfetti();
  }

  function tickConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiParts = confettiParts.filter((p) => p.life > 0);
    for (const p of confettiParts) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.34;
      p.rot += p.vrot;
      p.life -= 1;
      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot);
      confettiCtx.fillStyle = p.color;
      confettiCtx.globalAlpha = Math.min(1, p.life / 25);
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      confettiCtx.restore();
    }
    if (confettiParts.length > 0) {
      confettiAnim = requestAnimationFrame(tickConfetti);
    } else {
      confettiAnim = null;
    }
  }

  // ---------- Profile Persistence ----------
  function loadProfile() {
    try {
      const saved = JSON.parse(localStorage.getItem('khukhan_profile_v1') || '{}');
      if (saved.id) return saved;
    } catch (_) {}
    const fresh = {
      id: makeId('dek71'),
      name: '',
      roomClass: ''
    };
    localStorage.setItem('khukhan_profile_v1', JSON.stringify(fresh));
    return fresh;
  }

  let profile = loadProfile();

  function saveProfile(name, roomClass) {
    profile.name = (name || '').trim().slice(0, 24);
    profile.roomClass = (roomClass || '').trim().slice(0, 12);
    localStorage.setItem('khukhan_profile_v1', JSON.stringify(profile));
    syncProfileUI();
  }

  function displayName() {
    if (profile.name) {
      return profile.roomClass ? `${profile.name} (${profile.roomClass})` : profile.name;
    }
    return 'น้อง DEK71 #' + profile.id.slice(-3).toUpperCase();
  }

  function syncProfileUI() {
    $('#header-profile-name').textContent = profile.name ? displayName() : 'ตั้งชื่อเล่น';
    $('#home-name-input').value = profile.name || '';
    $('#home-class-input').value = profile.roomClass || '';
  }

  // ---------- Supabase Client Helper ----------
  let sbClient = null;
  function getSupabase() {
    if (sbClient) return sbClient;
    if (!window.supabase || !window.supabase.createClient) return null;
    sbClient = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey, {
      realtime: { params: { eventsPerSecond: 10 } }
    });
    return sbClient;
  }

  // ---------- Room Selection ----------
  const urlRoom = getUrlParam('room');
  let currentRoom = CFG.rooms.some((r) => r.id === urlRoom) ? urlRoom : CFG.rooms[0].id;

  function populateRoomSelects() {
    ['#student-room-select', '#host-room-select'].forEach((sel) => {
      const el = $(sel);
      if (!el) return;
      el.innerHTML = CFG.rooms
        .map((r) => `<option value="${r.id}" ${r.id === currentRoom ? 'selected' : ''}>${escHtml(r.label)}</option>`)
        .join('');
    });
  }

  // ---------- QR Code Helper ----------
  function renderQrSvgDataUrl(url) {
    if (typeof window.qrcode !== 'function') return '';
    const qr = window.qrcode(0, 'M');
    qr.addData(url);
    qr.make();
    return qr.createDataURL(8, 4);
  }

  // =========================================================
  // TAB ROUTING (STUDENT APP)
  // =========================================================
  let activeTab = 'home';

  function switchTab(tab) {
    activeTab = tab;
    $$('.nav-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    ['home', 'live', 'survivor', 'sop'].forEach((t) => {
      const sec = $('#tab-' + t);
      if (sec) sec.classList.toggle('hidden', t !== tab);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (tab === 'live') {
      connectStudentLive();
    } else {
      disconnectStudentLive();
    }
  }

  // =========================================================
  // MODE 1A: STUDENT LIVE STAGE (Supabase Broadcast + Presence)
  // =========================================================
  let studentChannel = null;
  let studentLiveState = null; // synced from Host
  let studentPollChoice = localStorage.getItem('khukhan_poll_' + currentRoom) || null;
  let studentQuizAnswers = {}; // { [qId]: { choiceIdx, submittedAt } }
  let studentDreamCount = 0;
  let studentConnected = false;

  function setStudentConnStatus(state, text) {
    const dot = $('#student-conn-dot');
    const lbl = $('#student-conn-text');
    if (!dot || !lbl) return;
    dot.className = 'status-dot ' + state;
    lbl.textContent = text;
  }

  function disconnectStudentLive() {
    if (studentChannel) {
      try {
        studentChannel.unsubscribe();
      } catch (_) {}
      studentChannel = null;
      studentConnected = false;
    }
  }

  function connectStudentLive() {
    disconnectStudentLive();
    studentPollChoice = localStorage.getItem('khukhan_poll_' + currentRoom) || null;
    setStudentConnStatus('', 'กำลังเชื่อมต่อห้อง ' + currentRoom + '...');
    renderStudentLiveStage();

    const sb = getSupabase();
    if (!sb) {
      setStudentConnStatus('offline', 'ไม่สามารถโหลดระบบ Realtime ได้');
      return;
    }

    const ch = sb.channel('khukhan-live-' + currentRoom, {
      config: {
        broadcast: { self: false },
        presence: { key: profile.id }
      }
    });

    ch.on('broadcast', { event: 'state_sync' }, ({ payload }) => {
      if (!payload) return;
      const prevKey = studentLiveState
        ? `${studentLiveState.stage}|${studentLiveState.quizIndex}|${studentLiveState.quizPhase}|${studentLiveState.resetToken}`
        : '';
      const nextKey = `${payload.stage}|${payload.quizIndex}|${payload.quizPhase}|${payload.resetToken}`;

      if (studentLiveState && studentLiveState.resetToken !== payload.resetToken) {
        studentPollChoice = null;
        studentQuizAnswers = {};
        studentDreamCount = 0;
        localStorage.removeItem('khukhan_poll_' + currentRoom);
      }

      studentLiveState = payload;
      if (payload.onlineCount != null) {
        $('#student-online-count').textContent = `👥 ${payload.onlineCount} คน`;
      }

      // Celebrate if just revealed and student got it right
      if (prevKey !== nextKey && payload.quizPhase === 'reveal') {
        const qList = payload.stage === 'quiz_tcas' ? window.LIVE_QUIZ_TCAS : window.LIVE_QUIZ_SOP;
        const q = qList[payload.quizIndex];
        if (q && studentQuizAnswers[q.id] && studentQuizAnswers[q.id].choiceIdx === q.answer) {
          fireConfetti(45);
        }
      }

      renderStudentLiveStage();
    });

    ch.on('presence', { event: 'sync' }, () => {
      const pres = ch.presenceState();
      const cnt = Object.keys(pres).length;
      $('#student-online-count').textContent = `👥 ${cnt} คน`;
    });

    ch.subscribe(async (status) => {
      if (status === 'SUBSCRIBED') {
        studentConnected = true;
        setStudentConnStatus('connected', 'เชื่อมต่อสดแล้ว · ' + currentRoom);
        try {
          await ch.track({ role: 'student', name: displayName(), joinedAt: Date.now() });
          ch.send({
            type: 'broadcast',
            event: 'student_action',
            payload: { type: 'hello', clientId: profile.id, name: displayName(), roomClass: profile.roomClass }
          });
        } catch (_) {}
      } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        setStudentConnStatus('offline', 'การเชื่อมต่อสะดุด กำลังลองใหม่...');
      }
    });

    studentChannel = ch;
  }

  function sendStudentAction(payload) {
    if (!studentChannel || !studentConnected) return false;
    studentChannel.send({
      type: 'broadcast',
      event: 'student_action',
      payload: Object.assign({ clientId: profile.id, name: displayName(), roomClass: profile.roomClass }, payload)
    });
    return true;
  }

  function renderStudentLiveStage() {
    const root = $('#student-live-stage');
    if (!root) return;

    if (!studentLiveState || studentLiveState.stage === 'lobby') {
      const isHostLive = Boolean(studentLiveState);
      root.innerHTML = `
        <div class="card" style="text-align:center;">
          <span class="sticker-tag">${isHostLive ? '🟢 เชื่อมต่อกับจอวิทยากรเรียบร้อย!' : '⏳ รอวิทยากรเปิดกิจกรรมสด'}</span>
          <h2 style="margin:6px 0; color:var(--navy);">ยินดีต้อนรับ ${escHtml(displayName())}!</h2>
          <p style="color:var(--muted); font-size:0.9rem; margin:0 0 14px;">
            ${isHostLive
              ? 'ชื่อของน้องขึ้นไปบนจอโปรเจกเตอร์แล้ว! รอพี่ชาร์ป / พี่เวฟ กดเริ่มกิจกรรมถัดไปได้เลย (หน้าจอจะเปลี่ยนให้อัตโนมัติ)'
              : 'เมื่อพี่ชาร์ป หรือ พี่เวฟ เปิดจอ Host บนโปรเจกเตอร์ หน้านี้จะซิงก์เป็นโหวตสด / Quiz อัตโนมัติทันทีครับ!'}
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:8px; justify-content:center; margin-top:12px;">
            <button class="btn btn-lime btn-sm" id="st-ping-hello">👋 กดโบกมือขึ้นจอ</button>
            <button class="btn btn-outline btn-sm" id="st-go-surv">🎮 เล่น TCAS Survivor รอ</button>
            <button class="btn btn-outline btn-sm" id="st-go-sop">✍️ ร่าง SOP 5 ช่องรอ</button>
          </div>
        </div>
      `;
      $('#st-ping-hello').onclick = () => {
        sendStudentAction({ type: 'hello' });
        fireConfetti(25);
      };
      $('#st-go-surv').onclick = () => switchTab('survivor');
      $('#st-go-sop').onclick = () => switchTab('sop');
      return;
    }

    // --- STAGE: LIVE POLL ---
    if (studentLiveState.stage === 'poll') {
      const counts = studentLiveState.pollCounts || {};
      const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
      root.innerHTML = `
        <div class="card">
          <span class="mode-pill red">● LIVE POLL กำลังเปิดโหวต!</span>
          <h2 style="margin:8px 0 4px; color:var(--navy); font-size:1.18rem;">${escHtml(window.LIVE_POLL.question)}</h2>
          <p style="margin:0; font-size:0.84rem; color:var(--muted);">${escHtml(window.LIVE_POLL.subtitle)}</p>
          <div class="poll-options-student">
            ${window.LIVE_POLL.options
              .map((opt, idx) => {
                const c = counts[opt.id] || 0;
                const pct = Math.round((c / total) * 100);
                const selected = studentPollChoice === opt.id;
                return `
                  <button class="choice-btn ${selected ? 'selected' : ''}" data-poll-opt="${opt.id}">
                    <span class="choice-key">${idx + 1}</span>
                    <div style="flex:1;">
                      <div>${escHtml(opt.label)}</div>
                      ${studentPollChoice ? `<div style="font-size:0.75rem; color:var(--cobalt); margin-top:4px;">${c} คน (${pct}%)</div>` : ''}
                    </div>
                  </button>
                `;
              })
              .join('')}
          </div>
          ${studentPollChoice ? `<div class="flag-ok" style="margin-top:12px;">✅ ส่งโหวตขึ้นจอใหญ่เรียบร้อยแล้ว! (กดเปลี่ยนคำตอบได้ตลอดจนกว่าวิทยากรจะเปลี่ยนกิจกรรม)</div>` : ''}
        </div>
      `;
      $$('[data-poll-opt]').forEach((btn) => {
        btn.onclick = () => {
          const optId = btn.dataset.pollOpt;
          studentPollChoice = optId;
          localStorage.setItem('khukhan_poll_' + currentRoom, optId);
          sendStudentAction({ type: 'poll_vote', optionId: optId });
          fireConfetti(22);
          renderStudentLiveStage();
        };
      });
      return;
    }

    // --- STAGE: DREAM FACULTY WALL ---
    if (studentLiveState.stage === 'dream') {
      const canSend = studentDreamCount < 3;
      const topFacs = studentLiveState.topFaculties || [];
      root.innerHTML = `
        <div class="card">
          <span class="mode-pill lime">🌟 DREAM FACULTY WALL</span>
          <h2 style="margin:8px 0 4px; color:var(--navy); font-size:1.2rem;">คณะ / มหาวิทยาลัยในฝันของน้องคืออะไร?</h2>
          <p style="margin:0 0 10px; font-size:0.84rem; color:var(--muted);">พิมพ์แล้วกดส่งได้เลย ป้ายชื่อคณะของน้องจะเด้งขึ้นจอโปรเจกเตอร์ทันที! (ส่งได้สูงสุด 3 ป้าย)</p>

          <div style="display:flex; gap:8px;">
            <input type="text" id="dream-text-input" class="field" maxlength="32" placeholder="เช่น แพทย์ มข., วิศวะคอม, พยาบาล..." ${canSend ? '' : 'disabled'} />
            <button class="btn btn-primary" id="dream-send-btn" ${canSend ? '' : 'disabled'}>ส่งขึ้นจอ!</button>
          </div>

          <div style="font-size:0.78rem; color:var(--muted); margin-top:10px;">หรือแตะเลือกด่วน:</div>
          <div class="quick-chips">
            ${window.DREAM_QUICK_CHIPS.map((c) => `<button class="chip-btn" data-quick-dream="${escHtml(c)}" ${canSend ? '' : 'disabled'}>+ ${escHtml(c)}</button>`).join('')}
          </div>

          ${!canSend ? `<div class="flag-ok">🎉 น้องส่งครบ 3 ป้ายแล้ว ดูชื่อคณะเพื่อน ๆ บนจอใหญ่ได้เลย!</div>` : ''}

          ${topFacs.length ? `
            <div style="margin-top:14px; padding-top:12px; border-top:1.5px dashed var(--border);">
              <div style="font-weight:800; font-size:0.86rem; color:var(--navy); margin-bottom:6px;">🔥 Top คณะยอดฮิตในห้องตอนนี้</div>
              <div class="quick-chips" style="margin:0;">
                ${topFacs.map((f, i) => `<span class="sticker-tag" style="margin:0; transform:none;">#${i + 1} ${escHtml(f.name)} (${f.count})</span>`).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;

      const submitDream = (txt) => {
        const clean = (txt || '').trim().slice(0, 32);
        if (!clean || studentDreamCount >= 3) return;
        studentDreamCount += 1;
        sendStudentAction({ type: 'dream_submit', text: clean });
        fireConfetti(30);
        renderStudentLiveStage();
      };

      const sendBtn = $('#dream-send-btn');
      const inp = $('#dream-text-input');
      if (sendBtn && inp) {
        sendBtn.onclick = () => submitDream(inp.value);
        inp.onkeydown = (e) => { if (e.key === 'Enter') submitDream(inp.value); };
      }
      $$('[data-quick-dream]').forEach((b) => {
        b.onclick = () => submitDream(b.dataset.quickDream);
      });
      return;
    }

    // --- STAGE: LIVE QUIZ (TCAS or SOP) ---
    if (studentLiveState.stage === 'quiz_tcas' || studentLiveState.stage === 'quiz_sop') {
      const qList = studentLiveState.stage === 'quiz_tcas' ? window.LIVE_QUIZ_TCAS : window.LIVE_QUIZ_SOP;
      const idx = Math.min(studentLiveState.quizIndex || 0, qList.length - 1);
      const q = qList[idx];
      const phase = studentLiveState.quizPhase || 'question';
      const myAns = studentQuizAnswers[q.id];
      const myRankEntry = (studentLiveState.allRanks || []).find((r) => r.clientId === profile.id);

      if (phase === 'leaderboard') {
        const lb = studentLiveState.top5 || [];
        root.innerHTML = `
          <div class="card">
            <span class="sticker-tag">🏆 LIVE LEADERBOARD</span>
            <h2 style="margin:6px 0; color:var(--navy);">อันดับคะแนนล่าสุด!</h2>
            ${myRankEntry ? `
              <div class="meter-box" style="margin:10px 0;">
                <div>
                  <div style="font-size:0.78rem; opacity:0.9;">อันดับของคุณตอนนี้</div>
                  <div style="font-weight:800; font-size:1.1rem;">${escHtml(displayName())}</div>
                </div>
                <div style="text-align:right;">
                  <div class="meter-score">#${myRankEntry.rank}</div>
                  <div style="font-size:0.78rem; color:var(--lime-bright);">${myRankEntry.score} คะแนน</div>
                </div>
              </div>
            ` : ''}
            <div class="leaderboard-list">
              ${lb.length ? lb.map((r, i) => `
                <div class="lb-row rank-${i + 1}">
                  <span>${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '#' + (i + 1)} ${escHtml(r.name)}</span>
                  <span style="color:var(--navy);">${r.score} pts</span>
                </div>
              `).join('') : '<p style="color:var(--muted);">ยังไม่มีคะแนน</p>'}
            </div>
          </div>
        `;
        return;
      }

      const keys = ['A', 'B', 'C', 'D'];
      root.innerHTML = `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
            <span class="scenario-tag" style="margin:0;">${escHtml(q.tag)}</span>
            <span style="font-weight:800; font-size:0.84rem; color:var(--cobalt);">ข้อที่ ${idx + 1} / ${qList.length}</span>
          </div>
          <h2 style="margin:6px 0 12px; font-size:1.08rem; color:var(--navy); line-height:1.4;">${escHtml(q.q)}</h2>

          <div class="quiz-options-grid">
            ${q.choices
              .map((c, ci) => {
                let cls = 'choice-btn';
                if (phase === 'reveal') {
                  if (ci === q.answer) cls += ' correct';
                  else if (myAns && myAns.choiceIdx === ci) cls += ' wrong';
                } else if (myAns && myAns.choiceIdx === ci) {
                  cls += ' selected';
                }
                const disabled = phase === 'reveal' || Boolean(myAns);
                return `
                  <button class="${cls}" data-quiz-choice="${ci}" ${disabled ? 'disabled' : ''}>
                    <span class="choice-key">${keys[ci]}</span>
                    <span>${escHtml(c)}</span>
                  </button>
                `;
              })
              .join('')}
          </div>

          ${myAns && phase === 'question' ? `
            <div class="flag-ok" style="margin-top:12px;">⚡ ล็อกคำตอบข้อ ${keys[myAns.choiceIdx]} แล้ว! รอพี่วิทยากรกดเฉลยบนจอใหญ่...</div>
          ` : ''}

          ${phase === 'reveal' ? `
            <div class="explain-box ${myAns && myAns.choiceIdx === q.answer ? '' : 'bad'}">
              <div style="font-weight:800; margin-bottom:4px;">
                ${myAns
                  ? (myAns.choiceIdx === q.answer ? '🎉 ตอบถูกเป๊ะ! บวกคะแนนความไวเรียบร้อย!' : '😅 เฉียดไปนิด! ข้อที่ถูกคือ ' + keys[q.answer])
                  : '⏰ หมดเวลาข้อนี้! คำตอบที่ถูกคือ ' + keys[q.answer]}
              </div>
              <div>💡 ${escHtml(q.tip)}</div>
            </div>
          ` : ''}
        </div>
      `;

      $$('[data-quiz-choice]').forEach((btn) => {
        btn.onclick = () => {
          if (studentQuizAnswers[q.id] || phase !== 'question') return;
          const ci = Number(btn.dataset.quizChoice);
          const elapsedMs = Math.max(0, Date.now() - (studentLiveState.questionStartedAt || Date.now()));
          studentQuizAnswers[q.id] = { choiceIdx: ci, elapsedMs };
          sendStudentAction({
            type: 'quiz_answer',
            stage: studentLiveState.stage,
            qId: q.id,
            qIndex: idx,
            choiceIdx: ci,
            elapsedMs
          });
          renderStudentLiveStage();
        };
      });
    }
  }

  // =========================================================
  // MODE 1B: HOST PROJECTOR SCREEN (?host=1)
  // =========================================================
  let isHostMode = false;
  let hostChannel = null;
  let hostHeartbeatTimer = null;
  let hostCountdownTimer = null;
  let hostState = null;

  function freshHostState() {
    return {
      stage: 'lobby',
      quizIndex: 0,
      quizPhase: 'question', // 'question' | 'reveal' | 'leaderboard'
      questionStartedAt: Date.now(),
      timeLimitSec: 20,
      resetToken: makeId('rst'),
      knownPlayers: {}, // { clientId: { name, ts } }
      pollVotes: {}, // { clientId: optionId }
      dreams: [], // [{ clientId, name, text, ts }]
      scores: {}, // { clientId: { name, score, correct } }
      answeredMap: {} // { [qId]: { [clientId]: choiceIdx } }
    };
  }

  function loadHostState(room) {
    try {
      const raw = localStorage.getItem('khukhan_host_state_' + room);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.resetToken) return parsed;
      }
    } catch (_) {}
    return freshHostState();
  }

  function saveHostState() {
    try {
      localStorage.setItem('khukhan_host_state_' + currentRoom, JSON.stringify(hostState));
    } catch (_) {}
  }

  function getHostOnlineCount() {
    if (!hostChannel) return Object.keys(hostState.knownPlayers || {}).length;
    try {
      const pres = hostChannel.presenceState();
      const cnt = Object.keys(pres).filter((k) => !k.startsWith('host_')).length;
      return cnt;
    } catch (_) {
      return 0;
    }
  }

  function computePollCounts() {
    const counts = {};
    window.LIVE_POLL.options.forEach((o) => { counts[o.id] = 0; });
    Object.values(hostState.pollVotes || {}).forEach((optId) => {
      if (counts[optId] != null) counts[optId] += 1;
    });
    return counts;
  }

  function computeTopFaculties() {
    const freq = {};
    (hostState.dreams || []).forEach((d) => {
      const key = d.text.trim();
      if (!key) return;
      freq[key] = (freq[key] || 0) + 1;
    });
    return Object.entries(freq)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }

  function computeRankedScores() {
    return Object.entries(hostState.scores || {})
      .map(([clientId, v]) => ({ clientId, name: v.name, score: v.score, correct: v.correct }))
      .sort((a, b) => b.score - a.score)
      .map((item, idx) => Object.assign({ rank: idx + 1 }, item));
  }

  function broadcastHostState() {
    if (!hostChannel) return;
    const ranked = computeRankedScores();
    const payload = {
      stage: hostState.stage,
      quizIndex: hostState.quizIndex,
      quizPhase: hostState.quizPhase,
      questionStartedAt: hostState.questionStartedAt,
      timeLimitSec: hostState.timeLimitSec,
      resetToken: hostState.resetToken,
      onlineCount: getHostOnlineCount(),
      pollCounts: computePollCounts(),
      topFaculties: computeTopFaculties(),
      top5: ranked.slice(0, 5),
      allRanks: ranked.slice(0, 60)
    };
    try {
      hostChannel.send({ type: 'broadcast', event: 'state_sync', payload });
    } catch (_) {}
  }

  let syncThrottleTimer = null;
  function scheduleSyncBroadcast() {
    if (syncThrottleTimer) return;
    syncThrottleTimer = setTimeout(() => {
      syncThrottleTimer = null;
      broadcastHostState();
    }, 350);
  }

  function disconnectHost() {
    if (hostHeartbeatTimer) clearInterval(hostHeartbeatTimer);
    if (hostCountdownTimer) clearInterval(hostCountdownTimer);
    hostHeartbeatTimer = null;
    hostCountdownTimer = null;
    if (hostChannel) {
      try { hostChannel.unsubscribe(); } catch (_) {}
      hostChannel = null;
    }
  }

  function enterHostMode() {
    isHostMode = true;
    disconnectStudentLive();
    document.body.classList.add('host-mode');
    $('#student-app').classList.add('hidden');
    $('#host-app').classList.remove('hidden');
    populateRoomSelects();
    connectHostRoom();
  }

  function exitHostMode() {
    isHostMode = false;
    disconnectHost();
    document.body.classList.remove('host-mode');
    $('#host-app').classList.add('hidden');
    $('#student-app').classList.remove('hidden');
    const url = new URL(window.location.href);
    url.searchParams.delete('host');
    window.history.replaceState({}, '', url.toString());
  }

  function connectHostRoom() {
    disconnectHost();
    hostState = loadHostState(currentRoom);
    $('#host-conn-info').textContent = 'กำลังเชื่อมต่อห้อง ' + currentRoom + '...';
    renderHostStage();

    const sb = getSupabase();
    if (!sb) {
      $('#host-conn-info').textContent = 'โหลด Supabase Realtime ไม่สำเร็จ';
      return;
    }

    const ch = sb.channel('khukhan-live-' + currentRoom, {
      config: {
        broadcast: { self: false },
        presence: { key: 'host_' + currentRoom }
      }
    });

    ch.on('broadcast', { event: 'student_action' }, ({ payload }) => {
      if (!payload || !payload.clientId) return;
      const cid = payload.clientId;
      const pname = payload.name || 'DEK71';

      hostState.knownPlayers[cid] = { name: pname, ts: Date.now() };

      if (payload.type === 'hello') {
        scheduleSyncBroadcast();
      } else if (payload.type === 'poll_vote') {
        hostState.pollVotes[cid] = payload.optionId;
        scheduleSyncBroadcast();
      } else if (payload.type === 'dream_submit') {
        const clean = String(payload.text || '').trim().slice(0, 32);
        if (clean) {
          hostState.dreams.unshift({ clientId: cid, name: pname, text: clean, ts: Date.now() });
          if (hostState.dreams.length > 150) hostState.dreams.length = 150;
          scheduleSyncBroadcast();
        }
      } else if (payload.type === 'quiz_answer') {
        const qList = payload.stage === 'quiz_tcas' ? window.LIVE_QUIZ_TCAS : window.LIVE_QUIZ_SOP;
        const q = qList[payload.qIndex];
        if (q && hostState.stage === payload.stage && hostState.quizIndex === payload.qIndex && hostState.quizPhase === 'question') {
          if (!hostState.answeredMap[q.id]) hostState.answeredMap[q.id] = {};
          if (hostState.answeredMap[q.id][cid] == null) {
            hostState.answeredMap[q.id][cid] = payload.choiceIdx;
            if (!hostState.scores[cid]) hostState.scores[cid] = { name: pname, score: 0, correct: 0 };
            hostState.scores[cid].name = pname;
            if (payload.choiceIdx === q.answer) {
              const secUsed = Math.min(hostState.timeLimitSec, Math.max(0, (Date.now() - hostState.questionStartedAt) / 1000));
              const speedBonus = Math.round(((hostState.timeLimitSec - secUsed) / hostState.timeLimitSec) * 500);
              hostState.scores[cid].score += 500 + speedBonus;
              hostState.scores[cid].correct += 1;
            }
          }
        }
      }

      saveHostState();
      renderHostStage();
    });

    ch.on('presence', { event: 'sync' }, () => {
      const cnt = getHostOnlineCount();
      $('#host-online-badge').textContent = `👥 ออนไลน์ ${cnt} คน`;
    });

    ch.subscribe(async (status) => {
      if (status === 'SUBSCRIBED') {
        $('#host-conn-info').textContent = `🟢 Realtime พร้อมใช้งาน · ห้อง ${currentRoom}`;
        try {
          await ch.track({ role: 'host', joinedAt: Date.now() });
        } catch (_) {}
        broadcastHostState();
        hostHeartbeatTimer = setInterval(broadcastHostState, 3200);
      }
    });

    hostChannel = ch;
    startHostCountdownTicker();
  }

  function startHostCountdownTicker() {
    if (hostCountdownTimer) clearInterval(hostCountdownTimer);
    hostCountdownTimer = setInterval(() => {
      if (!isHostMode) return;
      if ((hostState.stage === 'quiz_tcas' || hostState.stage === 'quiz_sop') && hostState.quizPhase === 'question') {
        const el = $('#host-timer-display');
        if (el) {
          const rem = Math.max(0, Math.ceil(hostState.timeLimitSec - (Date.now() - hostState.questionStartedAt) / 1000));
          el.textContent = `⏱️ ${rem} วิ`;
          if (rem === 0) el.style.color = '#e11d48';
        }
      }
    }, 300);
  }

  function setHostStage(stage) {
    hostState.stage = stage;
    if (stage === 'quiz_tcas' || stage === 'quiz_sop') {
      hostState.quizIndex = 0;
      hostState.quizPhase = 'question';
      hostState.questionStartedAt = Date.now();
    }
    saveHostState();
    broadcastHostState();
    renderHostStage();
  }

  function renderHostStage() {
    if (!isHostMode || !hostState) return;
    $$('.host-stage-btn').forEach((b) => b.classList.toggle('active', b.dataset.stage === hostState.stage));
    const canvas = $('#host-canvas');
    const joinUrl = currentRoom === CFG.rooms[0].id
      ? CFG.liveUrl
      : `${CFG.liveUrl}?room=${encodeURIComponent(currentRoom)}`;

    // --- HOST 1: LOBBY & QR ---
    if (hostState.stage === 'lobby') {
      const qrSrc = renderQrSvgDataUrl(joinUrl);
      const players = Object.values(hostState.knownPlayers || {}).sort((a, b) => b.ts - a.ts);
      canvas.innerHTML = `
        <div class="host-lobby-grid">
          <div style="text-align:center;">
            <div class="qr-frame">
              ${qrSrc ? `<img src="${qrSrc}" alt="QR Code Join DEK71" />` : '<div style="padding:80px;">QR</div>'}
              <div style="margin-top:10px; font-weight:800; color:var(--navy); font-size:1.05rem;">สแกน QR เข้าเล่นพร้อมกันเลย!</div>
              <div style="font-size:0.8rem; color:var(--cobalt); word-break:break-all;">${escHtml(joinUrl)}</div>
            </div>
          </div>
          <div>
            <span class="sticker-tag" style="font-size:0.9rem; padding:6px 14px;">🚀 โครงการ TCAS DEK71 โรงเรียนขุขันธ์</span>
            <h1 style="margin:8px 0 8px; font-size:2.2rem; color:var(--navy); line-height:1.18;">ยกมือถือขึ้นมาสแกนเลย!<br/><span style="color:var(--cobalt);">TCAS 4 รอบ &amp; SOP Arena</span></h1>
            <p style="font-size:1.05rem; color:var(--muted); margin:0 0 14px;">
              เข้าแล้วตั้งชื่อเล่น + กดแท็บ <b>"📡 เล่นสด"</b> เพื่อร่วมโหวตคณะในฝันและแข่ง Quiz ชิงรางวัลหน้าเวที!
            </p>
            <div style="font-weight:800; color:var(--navy); font-size:1rem;">น้อง ๆ ที่เข้าห้องมาแล้ว (${players.length} คน):</div>
            <div class="player-cloud">
              ${players.length
                ? players.slice(0, 40).map((p) => `<span class="player-chip">👋 ${escHtml(p.name)}</span>`).join('')
                : '<span style="color:var(--muted); font-size:0.92rem;">กำลังรอน้อง ๆ สแกนเข้ามา...</span>'}
            </div>
          </div>
        </div>
      `;
      return;
    }

    // --- HOST 2: LIVE POLL ---
    if (hostState.stage === 'poll') {
      const counts = computePollCounts();
      const total = Object.values(counts).reduce((a, b) => a + b, 0);
      canvas.innerHTML = `
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:14px;">
            <span class="mode-pill red" style="font-size:0.92rem; padding:6px 14px;">● LIVE POLL · ผู้ร่วมโหวต ${total} คน</span>
            <span style="font-weight:800; color:var(--cobalt); font-size:0.95rem;">สแกนเข้าแท็บ "📡 เล่นสด" แล้วกดโหวตได้เลย!</span>
          </div>
          <h1 style="margin:0 0 22px; font-size:2rem; color:var(--navy);">${escHtml(window.LIVE_POLL.question)}</h1>
          <div>
            ${window.LIVE_POLL.options.map((opt) => {
              const c = counts[opt.id] || 0;
              const pct = total > 0 ? Math.round((c / total) * 100) : 0;
              return `
                <div class="bar-row">
                  <div class="bar-label-line">
                    <span>${escHtml(opt.label)}</span>
                    <span>${c} คน (${pct}%)</span>
                  </div>
                  <div class="bar-track">
                    <div class="bar-fill ${c > 0 ? 'has-votes' : ''}" style="width:${c > 0 ? Math.max(pct, 7) : 0}%;">${pct >= 8 ? pct + '%' : ''}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:10px;">
          <button class="btn btn-primary" id="host-next-dream">ไปต่อ: คณะในฝัน DEK71 Wall →</button>
        </div>
      `;
      $('#host-next-dream').onclick = () => setHostStage('dream');
      return;
    }

    // --- HOST 3: DREAM FACULTY WALL ---
    if (hostState.stage === 'dream') {
      const topFacs = computeTopFaculties();
      canvas.innerHTML = `
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
            <span class="sticker-tag" style="font-size:0.92rem;">🌟 DREAM FACULTY WALL · รวม ${hostState.dreams.length} ความฝัน</span>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${topFacs.slice(0, 5).map((f, i) => `<span class="mode-pill lime" style="font-size:0.84rem;">#${i + 1} ${escHtml(f.name)} (${f.count})</span>`).join('')}
            </div>
          </div>
          <h1 style="margin:0 0 14px; font-size:1.9rem; color:var(--navy);">คณะ &amp; มหาวิทยาลัยในฝันของ DEK71 โรงเรียนขุขันธ์!</h1>
          <div class="dream-wall-grid">
            ${hostState.dreams.length
              ? hostState.dreams.slice(0, 60).map((d, i) => `
                  <span class="dream-sticker c${i % 4}">${escHtml(d.text)} <small style="opacity:0.75; font-weight:700;">· ${escHtml(d.name.split(' ')[0])}</small></span>
                `).join('')
              : '<div style="color:var(--muted); margin:auto; font-size:1.1rem;">ให้น้อง ๆ พิมพ์ชื่อคณะในฝันจากมือถือ แล้วป้ายจะเด้งขึ้นมาตรงนี้สด ๆ เลยครับ!</div>'}
          </div>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:14px;">
          <button class="btn btn-primary" id="host-go-qtcas">เริ่มแข่ง Live Quiz: TCAS 4 รอบ →</button>
        </div>
      `;
      $('#host-go-qtcas').onclick = () => setHostStage('quiz_tcas');
      return;
    }

    // --- HOST 4 & 5: LIVE SPEED QUIZ ---
    if (hostState.stage === 'quiz_tcas' || hostState.stage === 'quiz_sop') {
      const qList = hostState.stage === 'quiz_tcas' ? window.LIVE_QUIZ_TCAS : window.LIVE_QUIZ_SOP;
      const idx = Math.min(hostState.quizIndex, qList.length - 1);
      const q = qList[idx];
      const phase = hostState.quizPhase;
      const ansMap = hostState.answeredMap[q.id] || {};
      const answeredCount = Object.keys(ansMap).length;
      const rem = Math.max(0, Math.ceil(hostState.timeLimitSec - (Date.now() - hostState.questionStartedAt) / 1000));
      const keys = ['A', 'B', 'C', 'D'];

      if (phase === 'leaderboard') {
        const ranked = computeRankedScores().slice(0, 5);
        canvas.innerHTML = `
          <div>
            <span class="sticker-tag" style="font-size:0.95rem;">🏆 TOP 5 LEADERBOARD · DEK71 ขุขันธ์</span>
            <h1 style="margin:8px 0 16px; font-size:2.1rem; color:var(--navy);">ตารางคะแนนผู้นำล่าสุด!</h1>
            <div class="leaderboard-list">
              ${ranked.length ? ranked.map((r, i) => `
                <div class="lb-row rank-${i + 1}">
                  <span>${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '#' + (i + 1)} ${escHtml(r.name)}</span>
                  <span style="color:var(--navy);">${r.score} คะแนน (${r.correct} ข้อถูก)</span>
                </div>
              `).join('') : '<p style="color:var(--muted); font-size:1.1rem;">ยังไม่มีผู้เล่นตอบถูกในรอบนี้</p>'}
            </div>
          </div>
          <div style="display:flex; justify-content:space-between; margin-top:18px;">
            <button class="btn btn-outline" id="host-back-q">← กลับดูข้อเมื่อกี้</button>
            ${idx + 1 < qList.length
              ? `<button class="btn btn-lime" id="host-next-q">ข้อถัดไป (ข้อ ${idx + 2}/${qList.length}) →</button>`
              : `<button class="btn btn-primary" id="host-finish-celebrate">🎉 ฉลองแชมป์ประจำห้อง!</button>`}
          </div>
        `;
        $('#host-back-q').onclick = () => {
          hostState.quizPhase = 'reveal';
          saveHostState(); broadcastHostState(); renderHostStage();
        };
        if ($('#host-next-q')) {
          $('#host-next-q').onclick = () => {
            hostState.quizIndex = idx + 1;
            hostState.quizPhase = 'question';
            hostState.questionStartedAt = Date.now();
            saveHostState(); broadcastHostState(); renderHostStage();
          };
        }
        if ($('#host-finish-celebrate')) {
          $('#host-finish-celebrate').onclick = () => fireConfetti(120);
        }
        return;
      }

      // Count per choice for reveal
      const choiceCounts = [0, 0, 0, 0];
      Object.values(ansMap).forEach((ci) => { if (choiceCounts[ci] != null) choiceCounts[ci] += 1; });

      canvas.innerHTML = `
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
            <span class="scenario-tag" style="font-size:0.9rem; padding:6px 13px; margin:0;">${escHtml(q.tag)} · ข้อ ${idx + 1}/${qList.length}</span>
            <div style="display:flex; align-items:center; gap:14px;">
              <span style="font-weight:800; color:var(--cobalt); font-size:1.05rem;">📥 ตอบแล้ว ${answeredCount} คน</span>
              <span id="host-timer-display" style="font-weight:800; font-size:1.3rem; color:${phase === 'question' ? 'var(--navy)' : 'var(--ok)'};">
                ${phase === 'question' ? '⏱️ ' + rem + ' วิ' : '✅ เฉลยแล้ว'}
              </span>
            </div>
          </div>

          <h1 style="margin:6px 0 18px; font-size:1.75rem; color:var(--navy); line-height:1.35;">${escHtml(q.q)}</h1>

          <div class="quiz-options-grid" style="gap:14px;">
            ${q.choices.map((c, ci) => {
              let cls = 'choice-btn';
              if (phase === 'reveal') {
                cls += ci === q.answer ? ' correct' : '';
              }
              return `
                <div class="${cls}" style="cursor:default; font-size:1.05rem; padding:16px;">
                  <span class="choice-key" style="width:34px; height:34px; font-size:1rem;">${keys[ci]}</span>
                  <div style="flex:1;">
                    <div>${escHtml(c)}</div>
                    ${phase === 'reveal' ? `<div style="font-size:0.84rem; color:var(--cobalt); margin-top:4px; font-weight:800;">เลือกข้อนี้ ${choiceCounts[ci]} คน</div>` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          ${phase === 'reveal' ? `
            <div class="explain-box" style="margin-top:16px; font-size:1.02rem;">
              <b>💡 สรุปจากพี่วิทยากร:</b> ${escHtml(q.tip)}
            </div>
          ` : ''}
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-top:16px; flex-wrap:wrap;">
          <div style="display:flex; gap:8px;">
            <button class="btn btn-outline btn-sm" id="host-prev-q" ${idx === 0 ? 'disabled' : ''}>← ข้อก่อนหน้า</button>
            <button class="btn btn-outline btn-sm" id="host-skip-q" ${idx + 1 >= qList.length ? 'disabled' : ''}>ข้ามไปข้อ ${idx + 2} →</button>
          </div>
          <div style="display:flex; gap:10px;">
            ${phase === 'question'
              ? `<button class="btn btn-lime" id="host-reveal-btn">🔔 ปิดรับคำตอบ &amp; เฉลย!</button>`
              : `<button class="btn btn-primary" id="host-show-lb-btn">🏆 ดู Top 5 Leaderboard →</button>`}
          </div>
        </div>
      `;

      $('#host-prev-q').onclick = () => {
        if (idx === 0) return;
        hostState.quizIndex = idx - 1;
        hostState.quizPhase = 'question';
        hostState.questionStartedAt = Date.now();
        saveHostState(); broadcastHostState(); renderHostStage();
      };
      $('#host-skip-q').onclick = () => {
        if (idx + 1 >= qList.length) return;
        hostState.quizIndex = idx + 1;
        hostState.quizPhase = 'question';
        hostState.questionStartedAt = Date.now();
        saveHostState(); broadcastHostState(); renderHostStage();
      };
      if ($('#host-reveal-btn')) {
        $('#host-reveal-btn').onclick = () => {
          hostState.quizPhase = 'reveal';
          saveHostState(); broadcastHostState(); renderHostStage();
          fireConfetti(40);
        };
      }
      if ($('#host-show-lb-btn')) {
        $('#host-show-lb-btn').onclick = () => {
          hostState.quizPhase = 'leaderboard';
          saveHostState(); broadcastHostState(); renderHostStage();
          fireConfetti(70);
        };
      }
    }
  }

  // =========================================================
  // MODE 2: TCAS SURVIVOR GAME (7 STAGES + DOWNLOADABLE PNG CARD)
  // =========================================================
  let surv = { idx: 0, hp: 3, score: 0, streak: 0, answered: null, finished: false };

  function resetSurvivor() {
    surv = { idx: 0, hp: 3, score: 0, streak: 0, answered: null, finished: false };
    renderSurvivor();
  }

  function renderSurvivor() {
    const root = $('#survivor-root');
    if (!root) return;

    if (surv.finished) {
      const arch = window.SURVIVOR_ARCHETYPES.find((a) => surv.score >= a.minScore) || window.SURVIVOR_ARCHETYPES[3];
      root.innerHTML = `
        <div class="result-card-showcase">
          <div class="archetype-badge">${escHtml(arch.badge)}</div>
          <div style="font-size:3rem; line-height:1.1; margin:4px 0;">${arch.emoji}</div>
          <h2 style="margin:6px 0 4px; font-size:1.55rem; color:var(--lime-bright);">${escHtml(arch.title)}</h2>
          <div style="font-size:0.9rem; opacity:0.92; margin-bottom:10px;">
            ผู้เล่น: <b>${escHtml(displayName())}</b> · รอด ${surv.score} / ${window.SURVIVOR_SCENARIOS.length} ด่าน · พลังชีวิตเหลือ ${'❤️'.repeat(Math.max(0, surv.hp)) || '💔'}
          </div>
          <p style="margin:0; font-size:0.92rem; line-height:1.55;">${escHtml(arch.desc)}</p>

          <div class="checklist-box">
            <div style="font-weight:800; color:var(--lime-bright);">✅ Action Checklist 3 ข้อที่ควรเริ่มสัปดาห์นี้:</div>
            <ul>
              ${arch.checklist.map((item) => `<li>${escHtml(item)}</li>`).join('')}
            </ul>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin-top:16px;">
            <button class="btn btn-lime" id="surv-download-card">📸 บันทึกการ์ด DEK71 (.PNG)</button>
            <button class="btn btn-outline" id="surv-go-sop">✍️ ไปร่าง SOP 5 ช่องต่อ</button>
            <button class="btn btn-outline" id="surv-replay">🔄 เล่นใหม่อีกรอบ</button>
          </div>
        </div>
      `;

      $('#surv-download-card').onclick = () => downloadSurvivorCardPng(arch);
      $('#surv-go-sop').onclick = () => switchTab('sop');
      $('#surv-replay').onclick = resetSurvivor;
      return;
    }

    const sc = window.SURVIVOR_SCENARIOS[surv.idx];
    const pct = Math.round((surv.idx / window.SURVIVOR_SCENARIOS.length) * 100);
    const hearts = '❤️'.repeat(Math.max(0, surv.hp)) + '🤍'.repeat(Math.max(0, 3 - Math.max(0, surv.hp)));

    root.innerHTML = `
      <div class="hud-bar">
        <div>
          <div style="font-size:0.74rem; color:var(--lime-bright);">พลังรอด TCAS (HP)</div>
          <div class="hp-hearts">${hearts}</div>
        </div>
        <div style="text-align:center;">
          <div style="font-size:0.74rem; opacity:0.85;">คะแนนรอด</div>
          <div style="font-weight:800; font-size:1.15rem;">${surv.score} / ${window.SURVIVOR_SCENARIOS.length}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:0.74rem; opacity:0.85;">Streak</div>
          <div style="font-weight:800; font-size:1.1rem; color:var(--lime-bright);">🔥 ${surv.streak}</div>
        </div>
      </div>

      <div class="progress-track">
        <div class="progress-fill" style="width:${pct}%;"></div>
      </div>

      <div class="card">
        <span class="scenario-tag">${escHtml(sc.step)}</span>
        <h2 style="margin:4px 0 8px; font-size:1.2rem; color:var(--navy);">${escHtml(sc.title)}</h2>
        <p style="margin:0 0 14px; font-size:0.93rem; color:var(--ink);">${escHtml(sc.story)}</p>

        <div style="display:grid; gap:10px;">
          ${sc.choices.map((ch, ci) => {
            let cls = 'choice-btn';
            if (surv.answered !== null) {
              if (ch.correct) cls += ' correct';
              else if (surv.answered === ci) cls += ' wrong';
            }
            return `
              <button class="${cls}" data-surv-choice="${ci}" ${surv.answered !== null ? 'disabled' : ''}>
                <span class="choice-key">${ci + 1}</span>
                <span>${escHtml(ch.text)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${surv.answered !== null ? `
          <div class="explain-box ${sc.choices[surv.answered].correct ? '' : 'bad'}">
            <div style="font-weight:800; margin-bottom:4px;">
              ${sc.choices[surv.answered].correct ? '✅ รอดด่านนี้แบบหล่อ ๆ!' : '⚠️ เกือบหลุดสิทธิ์แล้ว!'}
            </div>
            <div>${escHtml(sc.choices[surv.answered].msg)}</div>
            <div style="margin-top:12px;">
              <button class="btn btn-primary btn-block" id="surv-next-btn">
                ${surv.idx + 1 < window.SURVIVOR_SCENARIOS.length ? 'ลุยด่านต่อไป →' : 'เปิดการ์ดสายพันธุ์ DEK71 ของฉัน 🏆'}
              </button>
            </div>
          </div>
        ` : ''}
      </div>
    `;

    $$('[data-surv-choice]').forEach((btn) => {
      btn.onclick = () => {
        if (surv.answered !== null) return;
        const ci = Number(btn.dataset.survChoice);
        surv.answered = ci;
        const ch = sc.choices[ci];
        if (ch.correct) {
          surv.score += 1;
          surv.streak += 1;
          fireConfetti(35);
        } else {
          surv.hp = Math.max(0, surv.hp - 1);
          surv.streak = 0;
        }
        renderSurvivor();
      };
    });

    if ($('#surv-next-btn')) {
      $('#surv-next-btn').onclick = () => {
        if (surv.idx + 1 < window.SURVIVOR_SCENARIOS.length) {
          surv.idx += 1;
          surv.answered = null;
        } else {
          surv.finished = true;
          fireConfetti(90);
        }
        renderSurvivor();
      };
    }
  }

  function downloadSurvivorCardPng(arch) {
    const c = document.createElement('canvas');
    c.width = 1080;
    c.height = 1350;
    const ctx = c.getContext('2d');

    // Gradient background
    const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
    grad.addColorStop(0, '#163366');
    grad.addColorStop(1, '#2b5ea7');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1350);

    // Subtle lime corner shapes
    ctx.fillStyle = 'rgba(184, 224, 60, 0.16)';
    ctx.beginPath(); ctx.arc(980, 140, 260, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(100, 1220, 220, 0, Math.PI * 2); ctx.fill();

    // Inner card frame
    ctx.fillStyle = '#ffffff';
    roundRect(ctx, 70, 90, 940, 1170, 42);
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#b8e03c';
    ctx.stroke();

    // Top badge
    ctx.fillStyle = '#b8e03c';
    roundRect(ctx, 260, 150, 560, 74, 37);
    ctx.fill();
    ctx.fillStyle = '#163366';
    ctx.font = '800 34px "LINE Seed Sans TH", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DEK71 โรงเรียนขุขันธ์ · TCAS SURVIVOR', 540, 199);

    // Emoji & Title
    ctx.font = '120px sans-serif';
    ctx.fillText(arch.emoji, 540, 365);

    ctx.fillStyle = '#2b5ea7';
    ctx.font = '800 34px "LINE Seed Sans TH", sans-serif';
    ctx.fillText(arch.badge, 540, 440);

    ctx.fillStyle = '#163366';
    ctx.font = '800 50px "LINE Seed Sans TH", sans-serif';
    wrapCanvasText(ctx, arch.title, 540, 520, 820, 62);

    // Player & Score Pill
    ctx.fillStyle = '#163366';
    roundRect(ctx, 160, 630, 760, 110, 26);
    ctx.fill();
    ctx.fillStyle = '#d4f06e';
    ctx.font = '800 38px "LINE Seed Sans TH", sans-serif';
    ctx.fillText(`${displayName()} · รอด ${surv.score}/7 ด่าน`, 540, 698);

    // Checklist Box
    ctx.fillStyle = '#f5f9f2';
    roundRect(ctx, 120, 790, 840, 330, 28);
    ctx.fill();
    ctx.strokeStyle = '#163366';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#163366';
    ctx.font = '800 34px "LINE Seed Sans TH", sans-serif';
    ctx.fillText('✅ Checklist เตรียมพร้อม DEK71:', 165, 855);

    ctx.font = '400 28px "LINE Seed Sans TH", sans-serif';
    let y = 915;
    arch.checklist.forEach((item, idx) => {
      y = wrapCanvasTextLeft(ctx, `${idx + 1}. ${item}`, 165, y, 750, 38) + 14;
    });

    // Footer
    ctx.textAlign = 'center';
    ctx.fillStyle = '#52637d';
    ctx.font = '700 26px "LINE Seed Sans TH", sans-serif';
    ctx.fillText('แนะแนว TCAS 4 รอบ & SOP · พี่ชาร์ป × พี่เวฟ · รร.ขุขันธ์', 540, 1200);

    const a = document.createElement('a');
    a.download = 'DEK71-Khukhan-Survivor-Card.png';
    a.href = c.toDataURL('image/png');
    a.click();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapCanvasText(ctx, text, cx, y, maxWidth, lineHeight) {
    let line = '';
    for (const ch of text) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxWidth && line.length > 0) {
        ctx.fillText(line, cx, y);
        line = ch;
        y += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, cx, y);
  }

  function wrapCanvasTextLeft(ctx, text, x, y, maxWidth, lineHeight) {
    let line = '';
    for (const ch of text) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxWidth && line.length > 0) {
        ctx.fillText(line, x, y);
        line = ch;
        y += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, y);
    return y + lineHeight;
  }

  // =========================================================
  // MODE 3: SOP 5-BOX BUILDER & CLICHÉ SCANNER (TH + EN)
  // =========================================================
  let sopLang = 'th';
  function sopStorageKey() { return 'khukhan_sop_v1_' + sopLang; }

  function loadSopDraft() {
    try {
      return JSON.parse(localStorage.getItem(sopStorageKey()) || '{}');
    } catch (_) {
      return {};
    }
  }

  function saveSopDraft(data) {
    localStorage.setItem(sopStorageKey(), JSON.stringify(data));
  }

  function renderSopBuilder() {
    const tpl = window.SOP_TEMPLATES[sopLang];
    const saved = loadSopDraft();

    $$('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === sopLang));
    $('#sop-speaker-sub').textContent = tpl.speaker;
    $('#sop-faculty-input').placeholder = tpl.facultyPlaceholder;
    $('#sop-faculty-input').value = saved.faculty || '';

    const container = $('#sop-boxes-container');
    container.innerHTML = tpl.boxes.map((box, i) => `
      <div class="sop-step-card">
        <div class="sop-step-head">
          <label class="label" style="margin:0;" for="sop-box-${box.id}">
            <span class="step-num">${i + 1}</span>${escHtml(box.title)}
          </label>
          <button type="button" class="tip-toggle" data-toggle-ex="${box.id}">ดูตัวอย่าง ปัง vs พัง</button>
        </div>
        <div style="font-size:0.78rem; color:var(--muted); margin-bottom:7px;">${escHtml(box.hint)}</div>
        <div class="example-drawer hidden" id="ex-${box.id}">
          <div style="color:var(--ok); margin-bottom:4px;">${escHtml(box.goodEx)}</div>
          <div style="color:var(--danger);">${escHtml(box.badEx)}</div>
        </div>
        <textarea id="sop-box-${box.id}" data-sop-field="${box.id}" class="field" placeholder="${escHtml(box.placeholder)}">${escHtml(saved[box.id] || '')}</textarea>
        <div id="flag-${box.id}"></div>
      </div>
    `).join('');

    $$('[data-toggle-ex]').forEach((btn) => {
      btn.onclick = () => {
        const el = $('#ex-' + btn.dataset.toggleEx);
        if (el) el.classList.toggle('hidden');
      };
    });

    const onEdit = () => {
      const data = { faculty: $('#sop-faculty-input').value };
      tpl.boxes.forEach((b) => {
        data[b.id] = $('#sop-box-' + b.id).value;
      });
      saveSopDraft(data);
      evaluateSop(data);
    };

    $('#sop-faculty-input').oninput = onEdit;
    $$('[data-sop-field]').forEach((ta) => { ta.oninput = onEdit; });
    $('#sop-result-area').classList.add('hidden');
    evaluateSop(saved);
  }

  function evaluateSop(data) {
    const tpl = window.SOP_TEMPLATES[sopLang];
    let filledScore = 0;
    let totalFlags = 0;

    if ((data.faculty || '').trim().length >= 3) filledScore += 10;

    tpl.boxes.forEach((box) => {
      const txt = (data[box.id] || '').trim();
      const flagEl = $('#flag-' + box.id);
      const hits = [];

      tpl.cliches.forEach((rule) => {
        rule.pattern.lastIndex = 0;
        if (rule.pattern.test(txt)) {
          hits.push(rule);
        }
      });

      if (txt.length >= 25) filledScore += 18;
      else if (txt.length >= 8) filledScore += 9;

      if (hits.length > 0) {
        totalFlags += hits.length;
        flagEl.innerHTML = hits.map((h) => `
          <div class="flag-alert">⚠️ พบคำซ้ำซาก/คำต้องห้าม: "${escHtml(h.word)}" — 💡 ${escHtml(h.fix)}</div>
        `).join('');
      } else if (txt.length >= 25) {
        flagEl.innerHTML = `<div class="flag-ok">✅ ช่องนี้คมชัดและไม่พบคำต้องห้าม!</div>`;
      } else {
        flagEl.innerHTML = '';
      }
    });

    const finalPct = Math.max(0, Math.min(100, filledScore - totalFlags * 8));
    $('#sop-meter-fill').style.width = finalPct + '%';
    $('#sop-meter-score').textContent = finalPct + '%';
    $('#sop-flag-summary').textContent = totalFlags > 0
      ? `⚠️ พบคำต้องห้าม ${totalFlags} จุด (แก้แล้วคะแนนพุ่ง!)`
      : (finalPct >= 80 ? '🌟 โครงร่างคมมาก พร้อมส่ง!' : 'ยังไม่พบคำต้องห้าม');
  }

  function generateSopDraftText() {
    const data = loadSopDraft();
    const faculty = (data.faculty || (sopLang === 'th' ? '[ระบุคณะ/มหาวิทยาลัยเป้าหมาย]' : '[Target Faculty & University]')).trim();
    const h = (data.hook || '').trim();
    const e = (data.evidence || '').trim();
    const g = (data.growth || '').trim();
    const w = (data.why || '').trim();
    const f = (data.goal || '').trim();

    if (!h && !e && !w) {
      alert(sopLang === 'th' ? 'ลองกรอกข้อมูลอย่างน้อย 2–3 ช่อง หรือกดปุ่ม "ดูตัวอย่างสำเร็จรูป" ก่อนนะครับ' : 'Please fill in at least 2–3 boxes or click "Sample Draft" first.');
      return;
    }

    let draft = '';
    if (sopLang === 'th') {
      draft =
`STATEMENT OF PURPOSE (ฉบับร่าง — ${displayName()})
เป้าหมาย: ${faculty}

[ย่อหน้า 1 — Hook จุดประกายความสนใจ]
${h || '(เติมเหตุการณ์จริงที่จุดประกายความสนใจของคุณ)'}

[ย่อหน้า 2 — Evidence & Growth ประสบการณ์จริงและการเติบโต]
${e || '(เติมผลงาน/กิจกรรมที่ลงมือทำจริงและผลลัพธ์)'} ${g ? '\n' + g : ''}

[ย่อหน้า 3 — Why This Faculty ทำไมต้องคณะนี้ มหาวิทยาลัยนี้]
${w || '(เติมเหตุผลที่เชื่อมโยงกับหลักสูตร/รายวิชา/ห้องแล็บของคณะนี้)'}

[ย่อหน้า 4 — Future Impact เป้าหมายในอนาคต]
${f || '(เติมเป้าหมายหลังเรียนจบและคุณค่าที่จะส่งต่อให้สังคม/ชุมชน)'}

— ร่างจากเวิร์กชอป SOP 5 ช่อง รร.ขุขันธ์ (DEK71) —`;
    } else {
      draft =
`STATEMENT OF PURPOSE (Draft — ${displayName()})
Target Program: ${faculty}

[Paragraph 1 — The Hook]
${h || '(Add a specific high-school moment that sparked your curiosity.)'}

[Paragraph 2 — Evidence & Growth]
${e || '(Describe 1–2 concrete projects using the STAR method.)'} ${g ? '\n' + g : ''}

[Paragraph 3 — Why This Program & University]
${w || '(Connect your goals to specific courses, labs, or opportunities at this university.)'}

[Paragraph 4 — Future Vision]
${f || '(State how you plan to apply your degree to create real-world impact.)'}

— Drafted via Khukhan DEK71 SOP 5-Box Builder (Smart AI Rule: You are the Author, AI is the Editor) —`;
    }

    $('#sop-draft-text').textContent = draft;
    $('#sop-result-area').classList.remove('hidden');
    fireConfetti(45);
    $('#sop-result-area').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function fillSopSample() {
    const sample = sopLang === 'th'
      ? {
          faculty: 'คณะวิศวกรรมศาสตร์ สาขาวิศวกรรมคอมพิวเตอร์ มหาวิทยาลัยขอนแก่น',
          hook: 'ตอน ม.5 ผมเห็นชาวบ้านใน อ.ขุขันธ์ ต้องเดาความชื้นในแปลงผักทุกเช้า ผมจึงลองนำบอร์ดไมโครคอนโทรลเลอร์มาต่อเซนเซอร์วัดความชื้นและแจ้งเตือนผ่านมือถือ ทำให้ผมค้นพบว่าเทคโนโลยีแก้ปัญหาใกล้ตัวได้จริง',
          evidence: 'ในฐานะหัวหน้าทีมโครงงานวิทยาศาสตร์ ผมรับผิดชอบเขียนโค้ดรับค่าจากเซนเซอร์และออกแบบกล่องกันน้ำร่วมกับเพื่อนอีก 2 คน ทดลองใช้งานจริง 3 สัปดาห์ในแปลงทดลองของโรงเรียน จนช่วยลดการใช้น้ำลงได้ 25%',
          growth: 'แม้ต้นแบบสองรุ่นแรกจะช็อตเพราะความชื้นสูง แต่การไล่เช็กวงจรซ้ำทำให้ผมฝึกการแก้ปัญหาอย่างเป็นระบบ เรียนรู้การฟังความเห็นเพื่อนร่วมทีม และไม่ยอมแพ้ต่อความผิดพลาด',
          why: 'ผมประทับใจหลักสูตรวิศวกรรมคอมพิวเตอร์ มข. ที่มีรายวิชา Embedded Systems & IoT และเน้นการนำโครงงานไปประยุกต์ใช้กับชุมชนภาคอีสาน ซึ่งตรงกับแนวทางที่ผมอยากต่อยอดมากที่สุด',
          goal: 'หลังสำเร็จการศึกษา ผมตั้งใจพัฒนาอุปกรณ์ Smart Farming ราคาประหยัดที่เกษตรกรใน จ.ศรีสะเกษ และภาคอีสานสามารถเข้าถึงได้จริง เพื่อยกระดับรายได้และลดต้นทุนการผลิตอย่างยั่งยืน'
        }
      : {
          faculty: 'Faculty of Engineering (Computer Engineering), Khon Kaen University',
          hook: 'When local vegetable growers in Khukhan struggled to judge soil moisture during the dry season, I built a simple microcontroller sensor in M.5 that sent moisture alerts to a phone—sparking my determination to study Computer Engineering.',
          evidence: 'As the lead programmer of a three-student science project at Khukhan School, I coded the sensor logic and tested our weatherproof prototype for three weeks, reducing daily water usage by 25% in our school garden.',
          growth: 'Debugging two short-circuited prototypes taught me systematic troubleshooting, clear communication with teammates, and the patience to turn failed experiments into usable designs.',
          why: 'Khon Kaen University’s hands-on Embedded Systems and AI labs, combined with its strong focus on community innovation across Northeastern Thailand, offer the ideal environment to turn my curiosity into engineering impact.',
          goal: 'After graduation, I aim to design affordable, bilingual smart-agriculture tools that help smallholder farmers in Sisaket cut costs and adapt to changing weather.'
        };
    saveSopDraft(sample);
    renderSopBuilder();
  }

  // =========================================================
  // INITIALIZATION & EVENT WIRING
  // =========================================================
  function init() {
    syncProfileUI();
    populateRoomSelects();
    renderSurvivor();
    renderSopBuilder();

    // Navigation
    $$('.nav-tab').forEach((btn) => {
      btn.onclick = () => switchTab(btn.dataset.tab);
    });
    $('#brand-home-btn').onclick = () => switchTab('home');
    $$('[data-goto]').forEach((card) => {
      card.onclick = () => switchTab(card.dataset.goto);
    });

    // Home Profile Save
    $('#save-profile-btn').onclick = () => {
      saveProfile($('#home-name-input').value, $('#home-class-input').value);
      fireConfetti(25);
      const btn = $('#save-profile-btn');
      btn.textContent = 'บันทึกแล้ว ✓';
      setTimeout(() => { btn.textContent = 'บันทึก ✓'; }, 1500);
    };

    // Header Profile Modal
    $('#edit-profile-btn').onclick = () => {
      $('#modal-name-input').value = profile.name || '';
      $('#modal-class-input').value = profile.roomClass || '';
      $('#profile-modal').classList.remove('hidden');
    };
    $('#close-profile-modal').onclick = () => $('#profile-modal').classList.add('hidden');
    $('#confirm-profile-modal').onclick = () => {
      saveProfile($('#modal-name-input').value, $('#modal-class-input').value);
      $('#profile-modal').classList.add('hidden');
      if (activeTab === 'live' && studentConnected) {
        sendStudentAction({ type: 'hello' });
        renderStudentLiveStage();
      }
    };

    // Room switchers
    $('#student-room-select').onchange = (e) => {
      currentRoom = e.target.value;
      studentLiveState = null;
      studentQuizAnswers = {};
      studentDreamCount = 0;
      connectStudentLive();
    };

    $('#host-room-select').onchange = (e) => {
      currentRoom = e.target.value;
      connectHostRoom();
    };

    // SOP Events
    $$('.lang-btn').forEach((b) => {
      b.onclick = () => {
        sopLang = b.dataset.lang;
        renderSopBuilder();
      };
    });
    $('#sop-generate-btn').onclick = generateSopDraftText;
    $('#sop-demo-fill-btn').onclick = fillSopSample;
    $('#sop-clear-btn').onclick = () => {
      if (!confirm('ล้างข้อความในทุกช่องของภาษานี้ใช่ไหมครับ?')) return;
      localStorage.removeItem(sopStorageKey());
      renderSopBuilder();
    };
    $('#sop-copy-btn').onclick = async () => {
      const txt = $('#sop-draft-text').textContent;
      try {
        await navigator.clipboard.writeText(txt);
        $('#sop-copy-btn').textContent = 'คัดลอกแล้ว ✓';
        setTimeout(() => { $('#sop-copy-btn').textContent = '📋 คัดลอกข้อความ'; }, 1600);
      } catch (_) {
        alert('คัดลอกไม่สำเร็จ กรุณากดค้างเพื่อเลือกข้อความครับ');
      }
    };
    $('#sop-download-btn').onclick = () => {
      const txt = $('#sop-draft-text').textContent;
      const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `SOP-Draft-${sopLang.toUpperCase()}-DEK71.txt`;
      a.click();
    };

    // Host Mode Modal & Controls
    $('#open-host-modal-btn').onclick = () => {
      $('#host-pin-input').value = '';
      $('#host-pin-err').classList.add('hidden');
      $('#host-pin-modal').classList.remove('hidden');
      setTimeout(() => $('#host-pin-input').focus(), 60);
    };
    $('#close-host-modal').onclick = () => $('#host-pin-modal').classList.add('hidden');
    const tryUnlockHost = () => {
      if ($('#host-pin-input').value.trim() === CFG.hostPin) {
        $('#host-pin-modal').classList.add('hidden');
        enterHostMode();
      } else {
        $('#host-pin-err').classList.remove('hidden');
      }
    };
    $('#confirm-host-modal').onclick = tryUnlockHost;
    $('#host-pin-input').onkeydown = (e) => { if (e.key === 'Enter') tryUnlockHost(); };

    $('#host-exit-btn').onclick = exitHostMode;
    $('#host-reset-btn').onclick = () => {
      if (!confirm('รีเซ็ตผลโหวต ความฝัน และคะแนนทั้งหมดของห้องนี้ใช่ไหมครับ?')) return;
      hostState = freshHostState();
      saveHostState();
      broadcastHostState();
      renderHostStage();
    };
    $$('.host-stage-btn').forEach((b) => {
      b.onclick = () => setHostStage(b.dataset.stage);
    });

    // Check URL param for direct Host Mode or Tab
    if (getUrlParam('host') === '1') {
      enterHostMode();
    } else if (['live', 'survivor', 'sop'].includes(getUrlParam('tab'))) {
      switchTab(getUrlParam('tab'));
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
