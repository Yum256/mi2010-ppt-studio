// MI2010 PPT Studio — Interactive Final Exam Review App
(function () {
  'use strict';

  const STORAGE_KEY = 'mi2010_ppt_studio_v1';
  const THEME_KEY = 'mi2010_ppt_theme';
  const TOPICS = window.PPT_TOPICS || [];
  const EXAMS = window.PPT_EXAMS || [];
  const FREQ = window.PPT_FREQ_MATRIX || [];
  const PROBLEMS = window.PPT_PROBLEMS || [];
  const DRILLS = window.PPT_DRILLS || [];
  const MCQS = window.PPT_MCQS || [];
  const CASIO = window.PPT_CASIO_880 || [];
  const THEORY = window.PPT_THEORY_DEEP || {};
  const ME = window.MathEngine;
  const ic = window.uiIcon || (() => '');

  const topicMap = Object.fromEntries(TOPICS.map(t => [t.id, t]));
  const topicTones = {
    errors: 'tone-warn',
    nonlinear: '',
    linear: 'tone-emerald',
    interp: '',
    lsq: 'tone-emerald',
    integral: 'tone-warn',
    ode: 'tone-emerald'
  };

  // ---------------- Persistent State ----------------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      problemStatus: {},
      problemNotes: {},
      drillStatus: {},
      casioDone: {},
      mcqAnswers: {}, // single: number, multi: number[]
      bookmarks: {}
    };
  }
  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  // ---------------- UI View State ----------------
  const ui = {
    tab: 'dashboard',
    examView: 'problem', // 'problem' | 'paper'
    examFilter: { topic: 'all', examId: 'all', status: 'all', search: '' },
    problemId: PROBLEMS[0] ? PROBLEMS[0].id : null,
    paperId: EXAMS[0] ? EXAMS[0].id : '2025.2-d1',
    revealedSteps: 0,
    showAllSteps: false,
    paperRevealed: {},

    // 90-minute Mock Exam Timer
    timerSec: 90 * 60,
    timerRunning: false,
    timerHandle: null,

    // Interactive Table Drills
    drillFilter: { topic: 'all', status: 'all' },
    drillId: DRILLS[0] ? DRILLS[0].id : null,
    drillInputs: {},
    drillChecked: {},
    drillShowHint: false,

    // MCQ Studio
    mcqFilter: { topic: 'all', source: 'all', status: 'all', search: '' },
    mcqOrder: MCQS.map(q => q.id),
    mcqIndex: 0,
    mcqMultiDraft: {}, // { qId: [idx,...] }

    // Live Calculator
    calcMode: 'nonlinear',
    calcResultHtml: '',

    // Casio fx-880BTG Guide
    casioTopic: CASIO[0] ? CASIO[0].id : 'c880-setup',
    casioShowAll: false,
    casioSearch: '',

    // Theory Handbook
    theoryTopic: TOPICS[0] ? TOPICS[0].id : 'errors',
    theoryShowAll: false,
    theorySearch: ''
  };

  // ---------------- Helpers ----------------
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function f7(n) { return ME ? ME.fmt(n, 7) : String(n); }
  function fT(n, d = 6) { return ME ? ME.fmtTrim(n, d) : String(n); }

  function parseNum(s) {
    const cleaned = String(s ?? '').trim().replace(/\s+/g, '').replace(',', '.').replace(/−/g, '-');
    if (cleaned === '') return NaN;
    // Support simple fractions like 16/3 or 2/3
    if (/^[+-]?\d+(\.\d+)?\/[+-]?\d+(\.\d+)?$/.test(cleaned)) {
      const [a, b] = cleaned.split('/').map(Number);
      return b !== 0 ? a / b : NaN;
    }
    return Number(cleaned);
  }

  function isMcqCorrect(q, ans) {
    if (ans === undefined || ans === null) return false;
    if (q.multi) {
      if (!Array.isArray(ans)) return false;
      const a = [...new Set(ans)].sort((x, y) => x - y);
      const b = [...q.answers].sort((x, y) => x - y);
      return a.length === b.length && a.every((v, i) => v === b[i]);
    }
    return ans === q.answer;
  }

  function showToast(msg) {
    const box = document.getElementById('toastContainer');
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `${ic('checkCircle', 15)} <span>${esc(msg)}</span>`;
    box.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function hydrateStaticIcons() {
    document.querySelectorAll('[data-icon]').forEach(n => { n.innerHTML = ic(n.dataset.icon, 17); });
    const o = document.getElementById('openSidebarBtn');
    const c = document.getElementById('closeSidebarBtn');
    if (o) o.innerHTML = ic('menu', 19);
    if (c) c.innerHTML = ic('x', 18);
  }

  // ---------------- Theme Management (Modern Web Guidance) ----------------
  function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
  }
  function applyThemeUI() {
    const isDark = getCurrentTheme() === 'dark';
    const btn = document.getElementById('themeToggleBtn');
    if (btn) btn.setAttribute('aria-pressed', String(isDark));
    document.getElementById('themeIcon').innerHTML = ic(isDark ? 'sun' : 'moon', 16);
    document.getElementById('themeLabel').textContent = isDark ? 'Chế độ sáng' : 'Chế độ tối';
  }
  function toggleTheme() {
    const target = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    const sysDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const sys = sysDark ? 'dark' : 'light';
    try {
      if (target === sys) localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, target);
    } catch (_) {}
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = target === sys ? 'light dark' : target;
    document.documentElement.setAttribute('data-theme', target);
    applyThemeUI();
  }

  // ---------------- Stats & Chrome ----------------
  function getStats() {
    const probDone = PROBLEMS.filter(p => state.problemStatus[p.id] === 'done').length;
    const drillDone = DRILLS.filter(d => state.drillStatus[d.id] === 'done').length;
    const mcqDone = Object.keys(state.mcqAnswers).length;
    const mcqCorrect = MCQS.filter(q => isMcqCorrect(q, state.mcqAnswers[q.id])).length;
    const total = PROBLEMS.length + DRILLS.length + MCQS.length;
    const mastered = probDone + drillDone + mcqCorrect;
    const pct = total ? Math.round((mastered / total) * 100) : 0;
    const bookmarks = Object.values(state.bookmarks).filter(Boolean).length;
    return { probDone, drillDone, mcqDone, mcqCorrect, total, mastered, pct, bookmarks };
  }

  function updateChrome() {
    const s = getStats();
    document.getElementById('navExamCount').textContent = PROBLEMS.length;
    document.getElementById('navLabCount').textContent = DRILLS.length;
    document.getElementById('navMcqCount').textContent = MCQS.length;
    const nc = document.getElementById('navCasioCount');
    if (nc) nc.textContent = CASIO.length;
    document.getElementById('sidebarProgressPct').textContent = `${s.pct}%`;
    document.getElementById('sidebarProgressFill').style.width = `${s.pct}%`;
    document.getElementById('sidebarProgressBar').setAttribute('aria-valuenow', String(s.pct));
    document.getElementById('sidebarBookmarkCount').innerHTML = `${s.bookmarks} ${ic('starFilled', 13)}`;
    document.getElementById('topExamChip').innerHTML = `${ic('exams', 14)} Tự luận: ${s.probDone}/${PROBLEMS.length}`;
    document.getElementById('topLabChip').innerHTML = `${ic('checkCircle', 14)} Bảng &amp; TN: ${s.drillDone + s.mcqCorrect}/${DRILLS.length + MCQS.length}`;

    document.querySelectorAll('.nav-item').forEach(btn => {
      const act = btn.dataset.tab === ui.tab;
      btn.classList.toggle('active', act);
      if (act) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    const titles = {
      dashboard: ['Tổng quan lộ trình ôn tập', '12 đề cuối kỳ (mỗi kỳ 1 đề đại diện, 2018.1 → 2025.2) + Giải mẫu FaMI Rebel Club'],
      exams: ['Tự luận & Giải mẫu Cuối kỳ', 'Xem theo từng câu (64 bài) hoặc thi thử trọn bộ 1 Đề gốc (90 phút, 100% tự luận)'],
      lab: ['Điền bảng thực hành', 'Luyện bấm máy & điền từng ô số — chấp nhận cả dấu "," thập phân lẫn dấu chấm "."'],
      mcq: ['Nhẩm nhanh & Bẫy (bổ trợ)', 'Lưu ý: Đề CK 100% tự luận! Mục này gồm 15 câu GK 2025.1 + 30 câu bẫy lý thuyết để nhẩm nhanh'],
      calc: ['Máy tính kiểm chứng trực tiếp', 'Tự nhập đề bất kỳ để sinh Bảng sai phân, Bảng tích S, Jacobi, Simpson, RK4'],
      casio: ['Mẹo bấm máy Casio fx-880BTG', 'Chuẩn tên phím thật của 880 (HOME, TOOLS, CATALOG, VARIABLE, FUNCTION, Spreadsheet)'],
      theory: ['Sổ tay Lý thuyết hiểu bản chất', '7 chuyên đề trọng tâm với sơ đồ SVG & công thức chốt 30 giây trước giờ thi']
    };
    document.getElementById('pageTitle').textContent = titles[ui.tab][0];
    document.getElementById('pageSubtitle').textContent = titles[ui.tab][1];
  }

  // ---------------- Main Render ----------------
  function render() {
    updateChrome();
    const el = document.getElementById('mainContent');
    if (ui.tab === 'dashboard') renderDashboard(el);
    else if (ui.tab === 'exams') renderExams(el);
    else if (ui.tab === 'lab') renderLab(el);
    else if (ui.tab === 'mcq') renderMcq(el);
    else if (ui.tab === 'calc') renderCalc(el);
    else if (ui.tab === 'casio') renderCasio(el);
    else if (ui.tab === 'theory') renderTheory(el);
  }

  // ---------------- 1. DASHBOARD ----------------
  function renderDashboard(el) {
    const s = getStats();
    const circ = 2 * Math.PI * 27;
    const offset = circ * (1 - s.pct / 100);
    const sampleCount = PROBLEMS.filter(p => p.isSampleSolution).length;

    const topicCards = TOPICS.map((t, idx) => {
      const tP = PROBLEMS.filter(p => p.topic === t.id);
      const tPok = tP.filter(p => state.problemStatus[p.id] === 'done').length;
      const tD = DRILLS.filter(d => d.topic === t.id);
      const tDok = tD.filter(d => state.drillStatus[d.id] === 'done').length;
      const tM = MCQS.filter(q => q.topic === t.id);
      const tMok = tM.filter(q => isMcqCorrect(q, state.mcqAnswers[q.id])).length;
      const total = tP.length + tD.length + tM.length;
      const done = tPok + tDok + tMok;
      const pct = total ? Math.round((done / total) * 100) : 0;
      const num = String(idx + 1).padStart(2, '0');
      return `
        <article class="topic-card">
          <div style="display:flex;gap:11px;align-items:center">
            <div class="topic-icon ${topicTones[t.id] || ''}">${ic(t.id, 19)}</div>
            <div>
              <h4>${esc(t.name)}</h4>
              <span class="topic-card-meta">Chương ${num} • ${done}/${total} hoàn thành (${pct}%)</span>
            </div>
          </div>
          <p>${esc(t.desc)}</p>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div class="topic-actions">
            <button type="button" class="btn btn-sm" data-jump="exams" data-topic="${t.id}">${ic('exams', 14)} Tự luận (${tPok}/${tP.length})</button>
            ${tD.length ? `<button type="button" class="btn btn-sm" data-jump="lab" data-topic="${t.id}">${ic('lab', 14)} Điền bảng (${tDok}/${tD.length})</button>` : ''}
            ${tM.length ? `<button type="button" class="btn btn-sm" data-jump="mcq" data-topic="${t.id}">${ic('mcq', 14)} TN (${tMok}/${tM.length})</button>` : ''}
            <button type="button" class="btn btn-sm btn-ghost" data-jump="theory" data-topic="${t.id}">${ic('theory', 14)} Lý thuyết</button>
          </div>
        </article>`;
    }).join('');

    const freqRows = FREQ.map(fr => {
      const pct = Math.round((fr.count / fr.total) * 100);
      return `
        <div class="freq-row">
          <div>
            <strong>${esc(fr.name)}</strong>
            <div class="muted-sub">${esc(fr.highlight)}</div>
          </div>
          <div class="freq-track" aria-label="${fr.name}: ${fr.count}/${fr.total} đề"><div class="freq-bar" style="width:${pct}%"></div></div>
          <div class="freq-pct">${fr.count}/${fr.total} đề</div>
        </div>`;
    }).join('');

    el.innerHTML = `
      <section class="hero-banner">
        <div class="hero-main">
          <div class="hero-eyebrow">${ic('award', 13)} MI2010 / MI2110 • Phương pháp tính — ĐHBK Hà Nội</div>
          <h3>Không gian ôn thi cuối kỳ theo chuẩn FaMI Rebel Club</h3>
          <p>Trọn bộ <strong>${EXAMS.length} đề thi cuối kỳ (mỗi kỳ 1 đề đại diện, ${PROBLEMS.length} bài)</strong> từ 2018.1 đến 2025.2 — đủ mọi dạng bài (Newton tiến/lùi, Lagrange, Jacobi 3×3/4×4, bẫy y&lt;0, Simpson, Euler ẩn/hình thang, RK4). Kèm <strong>${sampleCount} lời giải mẫu 2025.2</strong>, <strong>${DRILLS.length} bài điền bảng</strong>, <strong>mẹo Casio fx-880BTG</strong> và <strong>máy tính kiểm chứng</strong>.</p>
          <div class="hero-actions">
            <button type="button" class="btn hero-btn-solid" id="dashGoSample">${ic('exams', 16)} Xem đề mẫu 2025.2</button>
            <button type="button" class="btn hero-btn" id="dashGoPaper">${ic('clock', 16)} Thi thử 90 phút</button>
            <button type="button" class="btn hero-btn" id="dashGoLab">${ic('lab', 16)} Điền bảng thực hành</button>
            <button type="button" class="btn hero-btn" id="dashGoCasio">${ic('keyboard', 16)} Mẹo Casio 880</button>
            <button type="button" class="btn hero-btn" id="dashGoCalc">${ic('calc', 16)} Máy tính kiểm chứng</button>
          </div>
        </div>
        <div class="hero-ring-wrap" aria-label="Tiến độ tổng thể ${s.pct}%">
          <svg class="ring-svg" viewBox="0 0 64 64" aria-hidden="true">
            <circle class="ring-track" cx="32" cy="32" r="27"></circle>
            <circle class="ring-progress" cx="32" cy="32" r="27" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
          </svg>
          <div>
            <div class="ring-meta-val">${s.pct}%</div>
            <div class="ring-meta-lbl">${s.mastered} / ${s.total} mục<br>đã nắm chắc</div>
          </div>
        </div>
      </section>

      <section class="stats-grid" aria-label="Thống kê ôn tập">
        <div class="stat-card">
          <div class="stat-card-top"><span class="stat-title">Bài tự luận cuối kỳ</span><span class="stat-icon-well">${ic('exams', 17)}</span></div>
          <div class="stat-value">${s.probDone} <span class="stat-denom">/ ${PROBLEMS.length}</span></div>
          <div class="stat-sub">${EXAMS.length} đề gốc (2018.1 → 2025.2)</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-top"><span class="stat-title">Điền bảng thực hành</span><span class="stat-icon-well emerald">${ic('lab', 17)}</span></div>
          <div class="stat-value">${s.drillDone} <span class="stat-denom">/ ${DRILLS.length}</span></div>
          <div class="stat-sub">Jacobi, Newton, Simpson, RK4</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-top"><span class="stat-title">Nhẩm nhanh &amp; Bẫy</span><span class="stat-icon-well success">${ic('mcq', 17)}</span></div>
          <div class="stat-value">${s.mcqCorrect} <span class="stat-denom">/ ${MCQS.length}</span></div>
          <div class="stat-sub">Bổ trợ: GK 2025.1 + bẫy CK</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-top"><span class="stat-title">Đánh dấu ôn lại</span><span class="stat-icon-well warn">${ic('star', 17)}</span></div>
          <div class="stat-value">${s.bookmarks}</div>
          <div class="stat-sub">Gắn sao câu khó &amp; bẫy dấu âm</div>
        </div>
      </section>

      <section class="card">
        <div class="section-header" style="margin:0 0 14px">
          <h3>Tần suất ra đề cuối kỳ (12 đề đại diện, 2018.1 → 2025.2)</h3>
          <span>Ưu tiên ôn từ trên xuống để ăn chắc 8+</span>
        </div>
        <div class="freq-grid">${freqRows}</div>
      </section>

      <div class="section-header">
        <h3>7 Chuyên đề trọng tâm MI2010</h3>
        <span>Bấm trực tiếp vào chế độ luyện tương ứng</span>
      </div>
      <div class="topics-grid">${topicCards}</div>
    `;

    document.getElementById('dashGoSample').onclick = () => {
      ui.examView = 'problem';
      ui.examFilter = { topic: 'all', examId: '2025.2-d1', status: 'all', search: '' };
      ui.problemId = '20252-d1-c1'; ui.revealedSteps = 0; ui.showAllSteps = false;
      switchTab('exams');
    };
    document.getElementById('dashGoPaper').onclick = () => {
      ui.examView = 'paper'; ui.paperId = '2025.2-d1';
      switchTab('exams');
    };
    document.getElementById('dashGoLab').onclick = () => switchTab('lab');
    document.getElementById('dashGoCasio').onclick = () => switchTab('casio');
    document.getElementById('dashGoCalc').onclick = () => switchTab('calc');

    el.querySelectorAll('[data-jump]').forEach(btn => {
      btn.onclick = () => {
        const target = btn.dataset.jump, topic = btn.dataset.topic;
        if (target === 'exams') { ui.examView = 'problem'; ui.examFilter = { topic, examId: 'all', status: 'all', search: '' }; ui.revealedSteps = 0; ui.showAllSteps = false; }
        if (target === 'lab') { ui.drillFilter = { topic, status: 'all' }; }
        if (target === 'mcq') { ui.mcqFilter = { topic, source: 'all', status: 'all', search: '' }; ui.mcqIndex = 0; }
        if (target === 'theory') { ui.theoryTopic = topic; ui.theoryShowAll = false; }
        switchTab(target);
      };
    });
  }

  // ---------------- 2. EXAMS (102 PROBLEMS + 19 MOCK PAPERS) ----------------
  function formatTimer(sec) {
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderExams(el) {
    const modeBar = `
      <div class="toolbar">
        <div class="mode-tabs" role="tablist" aria-label="Chế độ xem đề">
          <button type="button" class="mode-tab ${ui.examView === 'problem' ? 'active' : ''}" data-eview="problem" role="tab" aria-selected="${ui.examView === 'problem'}">${ic('layers', 15)} Theo từng bài (${PROBLEMS.length})</button>
          <button type="button" class="mode-tab ${ui.examView === 'paper' ? 'active' : ''}" data-eview="paper" role="tab" aria-selected="${ui.examView === 'paper'}">${ic('fileText', 15)} Trọn bộ 1 Đề (${EXAMS.length} đề)</button>
        </div>
        ${ui.examView === 'paper' ? `
          <select id="paperSelect" aria-label="Chọn đề thi">
            ${EXAMS.map(e => `<option value="${e.id}" ${ui.paperId === e.id ? 'selected' : ''}>${esc(e.term)} — ${esc(e.paper)} (${e.code})${e.isSample ? ' ★ Giải mẫu FaMI' : ''}</option>`).join('')}
          </select>
          <span class="timer-pill" id="examTimerPill" style="margin-left:auto">${ic('clock', 15)} <span id="examTimerText">${formatTimer(ui.timerSec)}</span></span>
          <button type="button" class="btn btn-sm ${ui.timerRunning ? '' : 'btn-primary'}" id="timerToggleBtn">${ui.timerRunning ? 'Tạm dừng' : 'Bắt đầu 90p'}</button>
          <button type="button" class="btn btn-sm" id="timerResetBtn">${ic('rotateCcw', 13)} Đặt lại</button>
        ` : `
          <select id="exTopicSel" aria-label="Lọc chuyên đề">
            <option value="all">Tất cả chuyên đề</option>
            ${TOPICS.map(t => `<option value="${t.id}" ${ui.examFilter.topic === t.id ? 'selected' : ''}>${esc(t.short)}</option>`).join('')}
          </select>
          <select id="exPaperSel" aria-label="Lọc học kỳ / đề">
            <option value="all">Mọi đề (2018 → 2025)</option>
            ${EXAMS.map(e => `<option value="${e.id}" ${ui.examFilter.examId === e.id ? 'selected' : ''}>${esc(e.term)} ${esc(e.paper)}${e.isSample ? ' ★' : ''}</option>`).join('')}
          </select>
          <select id="exStatusSel" aria-label="Lọc trạng thái">
            <option value="all" ${ui.examFilter.status === 'all' ? 'selected' : ''}>Mọi trạng thái</option>
            <option value="none" ${ui.examFilter.status === 'none' ? 'selected' : ''}>Chưa luyện</option>
            <option value="need" ${ui.examFilter.status === 'need' ? 'selected' : ''}>Cần ôn lại</option>
            <option value="partial" ${ui.examFilter.status === 'partial' ? 'selected' : ''}>Được 1 phần</option>
            <option value="done" ${ui.examFilter.status === 'done' ? 'selected' : ''}>Đã thành thạo</option>
            <option value="starred" ${ui.examFilter.status === 'starred' ? 'selected' : ''}>Đã đánh dấu sao</option>
          </select>
          <input type="text" id="exSearchInput" aria-label="Tìm bài tự luận" placeholder="Tìm (VD: Jacobi, Simpson, bảng tích, y < 0, RK4...)" value="${esc(ui.examFilter.search)}" />
        `}
      </div>
    `;

    if (ui.examView === 'paper') {
      const meta = EXAMS.find(e => e.id === ui.paperId) || EXAMS[0];
      const items = PROBLEMS.filter(p => p.examId === meta.id);
      const cards = items.map(p => {
        const open = !!ui.paperRevealed[p.id];
        return `
          <article class="card paper-problem-card">
            <div class="question-meta">
              <div class="question-tags">
                <span class="chip chip-primary">${esc(p.number)} (${esc(p.points)})</span>
                <span class="chip">${ic(p.topic, 13)} ${esc(p.category)}</span>
                ${p.isSampleSolution ? `<span class="chip chip-emerald">${ic('award', 12)} Giải mẫu FaMI</span>` : ''}
              </div>
              <button type="button" class="btn btn-sm ${open ? 'btn-emerald' : ''}" data-paper-toggle="${p.id}">
                ${ic(open ? 'eyeOff' : 'eye', 14)} ${open ? 'Ẩn lời giải' : 'Hiện lời giải mẫu'}
              </button>
            </div>
            <div class="question-stem">${p.prompt}</div>
            ${open ? `<div class="step-card solution-card"><h5>${ic('checkCircle', 16)} Lời giải / Hướng dẫn</h5>${p.finalAnswerHtml}</div>` : ''}
          </article>`;
      }).join('');

      el.innerHTML = modeBar + `
        <div class="card" style="margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
          <div>
            <h3 style="margin:0;font-size:19px">Đề thi cuối kỳ ${esc(meta.term)} — ${esc(meta.paper)} (${esc(meta.code)})</h3>
            <p class="muted-note" style="margin:4px 0 0">Thời gian làm bài: 90 phút • Các kết quả tính lấy ít nhất 7 chữ số phần thập phân${meta.date ? ` • Ngày thi: ${esc(meta.date)}` : ''} • ${esc(meta.note)}</p>
          </div>
          <div style="display:flex;gap:8px">
            <button type="button" class="btn btn-sm" id="paperRevealAllBtn">${ic('eye', 14)} Hiện tất cả</button>
            <button type="button" class="btn btn-sm" id="paperHideAllBtn">${ic('eyeOff', 14)} Ẩn tất cả</button>
          </div>
        </div>
        ${cards}
      `;
      bindExamCommon(el);
      document.getElementById('paperSelect').onchange = (e) => { ui.paperId = e.target.value; render(); };
      document.getElementById('paperRevealAllBtn').onclick = () => { items.forEach(p => ui.paperRevealed[p.id] = true); render(); };
      document.getElementById('paperHideAllBtn').onclick = () => { items.forEach(p => ui.paperRevealed[p.id] = false); render(); };
      el.querySelectorAll('[data-paper-toggle]').forEach(btn => {
        btn.onclick = () => { ui.paperRevealed[btn.dataset.paperToggle] = !ui.paperRevealed[btn.dataset.paperToggle]; render(); };
      });
      document.getElementById('timerToggleBtn').onclick = () => {
        if (ui.timerRunning) {
          clearInterval(ui.timerHandle); ui.timerRunning = false; ui.timerHandle = null;
        } else {
          ui.timerRunning = true;
          ui.timerHandle = setInterval(() => {
            if (ui.timerSec > 0) ui.timerSec--;
            else { clearInterval(ui.timerHandle); ui.timerRunning = false; showToast('Hết 90 phút làm bài!'); }
            const t = document.getElementById('examTimerText');
            if (t) t.textContent = formatTimer(ui.timerSec);
          }, 1000);
        }
        render();
      };
      document.getElementById('timerResetBtn').onclick = () => {
        clearInterval(ui.timerHandle); ui.timerRunning = false; ui.timerHandle = null; ui.timerSec = 90 * 60; render();
      };
      return;
    }

    // Problem-by-problem view
    const kw = ui.examFilter.search.trim().toLowerCase();
    const list = PROBLEMS.filter(p => {
      if (ui.examFilter.topic !== 'all' && p.topic !== ui.examFilter.topic) return false;
      if (ui.examFilter.examId !== 'all' && p.examId !== ui.examFilter.examId) return false;
      const st = state.problemStatus[p.id] || 'none';
      if (ui.examFilter.status === 'starred' && !state.bookmarks[p.id]) return false;
      else if (ui.examFilter.status !== 'all' && ui.examFilter.status !== 'starred' && st !== ui.examFilter.status) return false;
      if (kw && !`${p.title} ${p.category} ${p.source} ${p.prompt}`.toLowerCase().includes(kw)) return false;
      return true;
    });

    if (!list.find(p => p.id === ui.problemId)) {
      ui.problemId = list[0] ? list[0].id : null;
      ui.revealedSteps = 0; ui.showAllSteps = false;
    }
    const cur = list.find(p => p.id === ui.problemId);
    if (!cur) {
      el.innerHTML = modeBar + `<div class="card" style="text-align:center;padding:38px">Không có bài tự luận nào khớp bộ lọc hiện tại.</div>`;
      bindExamCommon(el); bindExamFilters(); return;
    }

    const stBadge = (id) => {
      const st = state.problemStatus[id];
      if (st === 'done') return `<span class="chip chip-success">${ic('check', 11)} Chắc</span>`;
      if (st === 'partial') return `<span class="chip chip-warn">1 phần</span>`;
      if (st === 'need') return `<span class="chip chip-danger">Ôn lại</span>`;
      return '';
    };
    const sidebarCards = list.map(p => `
      <button type="button" class="list-card ${p.id === cur.id ? 'active' : ''}" data-pid="${p.id}">
        <div class="list-card-title">
          <span>${esc(p.title)}</span>
          ${state.bookmarks[p.id] ? `<span style="color:var(--warn)">${ic('starFilled', 13)}</span>` : ''}
        </div>
        <div class="list-card-meta">
          <span>${esc(p.term)} ${esc(p.paper)} • ${esc(p.number)}</span>
          ${p.isSampleSolution ? `<span class="chip chip-emerald" style="padding:1px 6px;font-size:10.5px">FaMI</span>` : ''}
          ${stBadge(p.id)}
        </div>
      </button>`).join('');

    const curStatus = state.problemStatus[cur.id] || '';
    const isStarred = !!state.bookmarks[cur.id];
    const shownCount = ui.showAllSteps ? cur.steps.length : ui.revealedSteps;
    const stepsHtml = cur.steps.slice(0, shownCount).map(st => `
      <div class="step-card"><h5>${ic('lightbulb', 15)} ${esc(st.title)}</h5><div>${st.html}</div></div>`).join('');

    el.innerHTML = modeBar + `
      <div class="split-layout">
        <div class="item-list" aria-label="Danh sách ${list.length} bài tự luận">${sidebarCards}</div>
        <article class="card">
          <div class="question-meta">
            <div class="question-tags">
              <span class="chip chip-primary">${ic(cur.topic, 13)} ${esc(cur.category)}</span>
              <span class="chip ${cur.isSampleSolution ? 'chip-emerald' : ''}">${esc(cur.source)} • ${esc(cur.points)}</span>
            </div>
            <button type="button" class="star-btn ${isStarred ? 'active' : ''}" id="exStarBtn" aria-pressed="${isStarred}">
              ${ic(isStarred ? 'starFilled' : 'star', 14)} ${isStarred ? 'Đã đánh dấu' : 'Đánh dấu ôn'}
            </button>
          </div>
          <h3 style="margin:0 0 10px;font-size:18px">${esc(cur.number)}: ${esc(cur.title)}</h3>
          <div class="question-stem">${cur.prompt}</div>

          <label for="exScratch" style="font-size:12.5px;font-weight:700;color:var(--text-soft);display:flex;align-items:center;gap:6px;margin-top:12px">
            ${ic('editNote', 15)} Nháp tính tay (tự động lưu):
          </label>
          <textarea class="scratchpad" id="exScratch" placeholder="Nháp bước kiểm tra chéo trội, bảng sai phân, hệ số q, k₁..k₄ tại đây...">${esc(state.problemNotes[cur.id] || '')}</textarea>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">
            <button type="button" class="btn btn-primary" id="exNextStepBtn" ${shownCount >= cur.steps.length ? 'disabled' : ''}>
              ${ic('lightbulb', 15)} Gợi ý bước tiếp (${shownCount}/${cur.steps.length})
            </button>
            <button type="button" class="btn btn-emerald" id="exToggleAnsBtn">
              ${ic(ui.showAllSteps ? 'eyeOff' : 'bookOpen', 15)} ${ui.showAllSteps ? 'Ẩn lời giải mẫu' : 'Hiện toàn bộ lời giải mẫu'}
            </button>
          </div>

          ${stepsHtml}
          ${ui.showAllSteps ? `
            <div class="step-card solution-card">
              <h5>${ic('checkCircle', 16)} Lời giải / Hướng dẫn chuẩn đi thi ${cur.isSampleSolution ? '(theo mẫu FaMI Rebel Club)' : '(đã kiểm chứng 15 chữ số)'}</h5>
              <div>${cur.finalAnswerHtml}</div>
            </div>` : ''}

          <div class="rating-bar">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-soft)">Tự đánh giá:</span>
            <button type="button" class="btn btn-sm ${curStatus === 'need' ? 'btn-primary' : ''}" data-rate="need">${ic('xCircle', 14)} Cần ôn lại</button>
            <button type="button" class="btn btn-sm ${curStatus === 'partial' ? 'btn-primary' : ''}" data-rate="partial">${ic('alertTriangle', 14)} Được 1 phần</button>
            <button type="button" class="btn btn-sm ${curStatus === 'done' ? 'btn-emerald' : ''}" data-rate="done">${ic('checkCircle', 14)} Đã thành thạo</button>
          </div>
        </article>
      </div>
    `;

    bindExamCommon(el); bindExamFilters();
    el.querySelectorAll('[data-pid]').forEach(btn => {
      btn.onclick = () => { ui.problemId = btn.dataset.pid; ui.revealedSteps = 0; ui.showAllSteps = false; render(); };
    });
    document.getElementById('exScratch').oninput = (e) => { state.problemNotes[cur.id] = e.target.value; saveState(); };
    document.getElementById('exNextStepBtn').onclick = () => { if (ui.revealedSteps < cur.steps.length) { ui.revealedSteps++; render(); } };
    document.getElementById('exToggleAnsBtn').onclick = () => { ui.showAllSteps = !ui.showAllSteps; if (ui.showAllSteps) ui.revealedSteps = cur.steps.length; render(); };
    document.getElementById('exStarBtn').onclick = () => { state.bookmarks[cur.id] = !state.bookmarks[cur.id]; saveState(); render(); };
    el.querySelectorAll('[data-rate]').forEach(btn => {
      btn.onclick = () => { state.problemStatus[cur.id] = btn.dataset.rate; saveState(); showToast('Đã lưu mức độ tự đánh giá'); render(); };
    });
  }

  function bindExamCommon(el) {
    el.querySelectorAll('[data-eview]').forEach(btn => {
      btn.onclick = () => { ui.examView = btn.dataset.eview; render(); };
    });
  }
  function bindExamFilters() {
    document.getElementById('exTopicSel').onchange = (e) => { ui.examFilter.topic = e.target.value; render(); };
    document.getElementById('exPaperSel').onchange = (e) => { ui.examFilter.examId = e.target.value; render(); };
    document.getElementById('exStatusSel').onchange = (e) => { ui.examFilter.status = e.target.value; render(); };
    const sEl = document.getElementById('exSearchInput');
    sEl.oninput = (e) => {
      ui.examFilter.search = e.target.value; render();
      const s2 = document.getElementById('exSearchInput');
      if (s2) { s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); }
    };
  }

  // ---------------- 3. INTERACTIVE TABLE DRILLS ----------------
  function renderLab(el) {
    const list = DRILLS.filter(d => {
      if (ui.drillFilter.topic !== 'all' && d.topic !== ui.drillFilter.topic) return false;
      const done = state.drillStatus[d.id] === 'done';
      if (ui.drillFilter.status === 'done' && !done) return false;
      if (ui.drillFilter.status === 'todo' && done) return false;
      return true;
    });
    if (!list.find(d => d.id === ui.drillId)) {
      ui.drillId = list[0] ? list[0].id : null;
      ui.drillShowHint = false;
    }
    const cur = list.find(d => d.id === ui.drillId);
    const toolbar = `
      <div class="toolbar">
        <select id="lbTopicSel" aria-label="Lọc chuyên đề điền bảng">
          <option value="all">Tất cả chuyên đề (${DRILLS.length})</option>
          ${TOPICS.map(t => `<option value="${t.id}" ${ui.drillFilter.topic === t.id ? 'selected' : ''}>${esc(t.short)}</option>`).join('')}
        </select>
        <select id="lbStatusSel" aria-label="Lọc trạng thái">
          <option value="all" ${ui.drillFilter.status === 'all' ? 'selected' : ''}>Mọi trạng thái</option>
          <option value="todo" ${ui.drillFilter.status === 'todo' ? 'selected' : ''}>Chưa hoàn thành</option>
          <option value="done" ${ui.drillFilter.status === 'done' ? 'selected' : ''}>Đã thành thạo</option>
        </select>
        <span class="chip chip-emerald" style="margin-left:auto">${ic('checkCircle', 13)} Hỗ trợ dấu "," thập phân &amp; phân số "16/3"</span>
      </div>`;

    if (!cur) {
      el.innerHTML = toolbar + `<div class="card" style="text-align:center;padding:36px">Không có bài điền bảng nào khớp bộ lọc.</div>`;
      bindLabToolbar(); return;
    }

    const sidebar = list.map(d => `
      <button type="button" class="list-card ${d.id === cur.id ? 'active' : ''}" data-did="${d.id}">
        <div class="list-card-title">
          <span>${esc(d.title)}</span>
          ${state.drillStatus[d.id] === 'done' ? `<span style="color:var(--success)">${ic('checkCircle', 15)}</span>` : ''}
        </div>
        <div class="list-card-meta">${ic(d.topic, 13)} <span>${esc(d.difficulty)}</span></div>
      </button>`).join('');

    const vals = ui.drillInputs[cur.id] || cur.fields.map(() => '');
    const chks = ui.drillChecked[cur.id] || [];
    const okCount = chks.filter(x => x === true).length;
    const isDone = state.drillStatus[cur.id] === 'done';

    const gridHtml = cur.fields.map((fl, i) => {
      const st = chks[i];
      const cls = st === true ? 'drill-field is-ok' : (st === false ? 'drill-field is-bad' : 'drill-field');
      const fb = st === true
        ? `<span class="drill-feedback">Đúng (${fT(fl.value, 7)})</span>`
        : (st === false ? `<span class="drill-feedback">Đáp án chuẩn: ${fT(fl.value, 7)}</span>` : '');
      return `
        <div class="${cls}">
          <label for="df-${i}">${esc(fl.label)}</label>
          <input type="text" id="df-${i}" data-df="${i}" value="${esc(vals[i] || '')}" placeholder="${esc(fl.placeholder)}" autocomplete="off" spellcheck="false" />
          ${fb}
        </div>`;
    }).join('');

    el.innerHTML = toolbar + `
      <div class="split-layout">
        <div class="item-list" aria-label="Danh sách bài điền bảng">${sidebar}</div>
        <article class="card">
          <div class="question-meta">
            <div class="question-tags">
              <span class="chip chip-primary">${ic(cur.topic, 13)} ${esc(cur.difficulty)}</span>
              <span class="chip chip-emerald">${esc(cur.source)}</span>
            </div>
            ${chks.length ? `<span class="chip ${okCount === cur.fields.length ? 'chip-success' : 'chip-warn'}">Đúng ${okCount}/${cur.fields.length} ô</span>` : ''}
          </div>
          <h3 style="margin:0 0 8px;font-size:18px">${esc(cur.title)}</h3>
          <p style="margin:0 0 12px;color:var(--text-muted)">${esc(cur.description)}</p>
          <div class="drill-grid">${gridHtml}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-primary" id="lbCheckBtn">${ic('checkCircle', 15)} Kiểm tra tất cả ô</button>
            <button type="button" class="btn" id="lbFillBtn">${ic('eye', 15)} Điền đáp án mẫu</button>
            <button type="button" class="btn" id="lbClearBtn">${ic('rotateCcw', 14)} Xóa</button>
            <button type="button" class="btn" id="lbHintBtn">${ic(ui.drillShowHint ? 'eyeOff' : 'lightbulb', 15)} ${ui.drillShowHint ? 'Ẩn gợi ý' : 'Gợi ý công thức'}</button>
            <button type="button" class="btn ${isDone ? 'btn-emerald' : ''}" id="lbDoneBtn" style="margin-left:auto">${ic(isDone ? 'checkCircle' : 'circle', 15)} ${isDone ? 'Đã thành thạo' : 'Đánh dấu xong'}</button>
          </div>
          ${ui.drillShowHint ? `<div class="callout info"><span class="callout-icon">${ic('lightbulb', 17)}</span><div><strong>Công thức:</strong> ${esc(cur.formulaHint)}</div></div>` : ''}
          <div class="callout"><span class="callout-icon">${ic('alertTriangle', 17)}</span><div><strong>Bẫy hay mất điểm:</strong> ${esc(cur.trap)}</div></div>
        </article>
      </div>`;

    bindLabToolbar();
    el.querySelectorAll('[data-did]').forEach(btn => {
      btn.onclick = () => { ui.drillId = btn.dataset.did; ui.drillShowHint = false; render(); };
    });
    el.querySelectorAll('[data-df]').forEach(inp => {
      inp.oninput = (e) => {
        const i = Number(e.target.dataset.df);
        if (!ui.drillInputs[cur.id]) ui.drillInputs[cur.id] = cur.fields.map(() => '');
        ui.drillInputs[cur.id][i] = e.target.value;
      };
    });
    document.getElementById('lbCheckBtn').onclick = () => {
      const vArr = ui.drillInputs[cur.id] || cur.fields.map(() => '');
      const res = cur.fields.map((fl, i) => {
        const u = parseNum(vArr[i]);
        return Number.isFinite(u) && Math.abs(u - fl.value) <= fl.tol;
      });
      ui.drillChecked[cur.id] = res;
      if (res.every(Boolean)) {
        state.drillStatus[cur.id] = 'done'; saveState();
        showToast('Chính xác 100%! Đã tự đánh dấu thành thạo');
      } else {
        showToast(`Đúng ${res.filter(Boolean).length}/${res.length} ô — xem lại ô viền đỏ`);
      }
      render();
    };
    document.getElementById('lbFillBtn').onclick = () => {
      ui.drillInputs[cur.id] = cur.fields.map(fl => fT(fl.value, 7));
      ui.drillChecked[cur.id] = cur.fields.map(() => true);
      render();
    };
    document.getElementById('lbClearBtn').onclick = () => {
      ui.drillInputs[cur.id] = cur.fields.map(() => '');
      ui.drillChecked[cur.id] = [];
      render();
    };
    document.getElementById('lbHintBtn').onclick = () => { ui.drillShowHint = !ui.drillShowHint; render(); };
    document.getElementById('lbDoneBtn').onclick = () => {
      state.drillStatus[cur.id] = isDone ? 'todo' : 'done'; saveState(); render();
    };
  }
  function bindLabToolbar() {
    document.getElementById('lbTopicSel').onchange = (e) => { ui.drillFilter.topic = e.target.value; render(); };
    document.getElementById('lbStatusSel').onchange = (e) => { ui.drillFilter.status = e.target.value; render(); };
  }

  // ---------------- 4. MCQ STUDIO (SINGLE + MULTI-SELECT) ----------------
  function getFilteredMcqs() {
    const byId = Object.fromEntries(MCQS.map(q => [q.id, q]));
    const kw = ui.mcqFilter.search.trim().toLowerCase();
    return ui.mcqOrder.map(id => byId[id]).filter(Boolean).filter(q => {
      if (ui.mcqFilter.topic !== 'all' && q.topic !== ui.mcqFilter.topic) return false;
      if (ui.mcqFilter.source !== 'all' && q.source !== ui.mcqFilter.source) return false;
      const ans = state.mcqAnswers[q.id];
      const ok = isMcqCorrect(q, ans);
      if (ui.mcqFilter.status === 'unanswered' && ans !== undefined) return false;
      if (ui.mcqFilter.status === 'wrong' && (ans === undefined || ok)) return false;
      if (ui.mcqFilter.status === 'correct' && !ok) return false;
      if (ui.mcqFilter.status === 'starred' && !state.bookmarks[q.id]) return false;
      if (kw && !`${q.question} ${q.explanation}`.toLowerCase().includes(kw)) return false;
      return true;
    });
  }

  function renderMcq(el) {
    const sources = [...new Set(MCQS.map(q => q.source))];
    const list = getFilteredMcqs();
    if (ui.mcqIndex >= list.length) ui.mcqIndex = Math.max(0, list.length - 1);
    const cur = list[ui.mcqIndex];

    const toolbar = `
      <div class="toolbar">
        <select id="mqTopic" aria-label="Lọc chuyên đề trắc nghiệm">
          <option value="all">Tất cả chuyên đề (${MCQS.length})</option>
          ${TOPICS.map(t => `<option value="${t.id}" ${ui.mcqFilter.topic === t.id ? 'selected' : ''}>${esc(t.short)}</option>`).join('')}
        </select>
        <select id="mqSource" aria-label="Lọc nguồn đề">
          <option value="all">Mọi nguồn</option>
          ${sources.map(src => `<option value="${esc(src)}" ${ui.mcqFilter.source === src ? 'selected' : ''}>${esc(src)}</option>`).join('')}
        </select>
        <select id="mqStatus" aria-label="Lọc trạng thái">
          <option value="all" ${ui.mcqFilter.status === 'all' ? 'selected' : ''}>Mọi trạng thái</option>
          <option value="unanswered" ${ui.mcqFilter.status === 'unanswered' ? 'selected' : ''}>Chưa làm</option>
          <option value="wrong" ${ui.mcqFilter.status === 'wrong' ? 'selected' : ''}>Câu sai</option>
          <option value="correct" ${ui.mcqFilter.status === 'correct' ? 'selected' : ''}>Câu đúng</option>
          <option value="starred" ${ui.mcqFilter.status === 'starred' ? 'selected' : ''}>Đánh dấu sao</option>
        </select>
        <input type="text" id="mqSearch" aria-label="Tìm câu trắc nghiệm" placeholder="Tìm (VD: tiên nghiệm, Gauss-Jordan, Simpson...)" value="${esc(ui.mcqFilter.search)}" />
        <button type="button" class="btn btn-sm" id="mqShuffle">${ic('shuffle', 14)} Xáo trộn</button>
        <button type="button" class="btn btn-sm" id="mqClearGrp">${ic('rotateCcw', 14)} Làm lại nhóm</button>
      </div>`;

    if (!cur) {
      el.innerHTML = toolbar + `<div class="card" style="text-align:center;padding:38px">Không có câu trắc nghiệm nào khớp bộ lọc.</div>`;
      bindMcqToolbar(list); return;
    }

    const ans = state.mcqAnswers[cur.id];
    const answered = ans !== undefined;
    const isOk = answered && isMcqCorrect(cur, ans);
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    const multiDraft = ui.mcqMultiDraft[cur.id] || [];
    const deckPct = Math.round(((ui.mcqIndex + 1) / list.length) * 100);

    const optHtml = cur.options.map((o, idx) => {
      let cls = 'option-btn', stIcon = '';
      if (answered) {
        cls += ' locked';
        const isRightOpt = cur.multi ? cur.answers.includes(idx) : cur.answer === idx;
        const wasChosen = cur.multi ? ans.includes(idx) : ans === idx;
        if (isRightOpt) { cls += ' correct'; stIcon = `<span class="option-status-icon">${ic('checkCircle', 18)}</span>`; }
        else if (wasChosen) { cls += ' wrong'; stIcon = `<span class="option-status-icon">${ic('xCircle', 18)}</span>`; }
      } else if (cur.multi && multiDraft.includes(idx)) {
        cls += ' selected';
      }
      return `<button type="button" class="${cls}" data-opt="${idx}"><span class="option-letter">${letters[idx]}</span><span class="option-text">${esc(o)}</span>${stIcon}</button>`;
    }).join('');

    const rightLabels = cur.multi ? cur.answers.map(i => letters[i]).join(', ') : letters[cur.answer];
    const paletteHtml = list.map((q, i) => {
      const a = state.mcqAnswers[q.id];
      let c = 'pal-btn';
      if (i === ui.mcqIndex) c += ' current';
      if (a !== undefined) c += isMcqCorrect(q, a) ? ' ok' : ' bad';
      if (state.bookmarks[q.id]) c += ' starred';
      return `<button type="button" class="${c}" data-pal="${i}" aria-label="Câu ${i + 1}">${i + 1}</button>`;
    }).join('');

    el.innerHTML = toolbar + `
      <div class="callout info" style="margin-top:0"><span class="callout-icon">${ic('lightbulb', 16)}</span><div><strong>Lưu ý:</strong> Đề thi cuối kỳ MI2010 là <strong>100% tự luận</strong>. Mục này chỉ dùng để nhẩm nhanh công thức và tránh bẫy (gồm 15 câu <strong>Giữa kỳ 2025.1 Mã 602</strong> + 30 câu bẫy lý thuyết/tính toán rút ra từ 12 đề cuối kỳ).</div></div>
      <div class="mcq-layout">
        <div class="card">
          <div class="deck-progress-strip" aria-hidden="true"><div class="deck-progress-fill" style="width:${deckPct}%"></div></div>
          <div class="question-meta">
            <div class="question-tags">
              <span class="chip chip-primary">Câu ${ui.mcqIndex + 1} / ${list.length}</span>
              <span class="chip">${ic(cur.topic, 13)} ${esc((topicMap[cur.topic] || {}).short || cur.topic)}</span>
              <span class="chip chip-emerald">${esc(cur.source)}</span>
              ${cur.multi ? `<span class="chip chip-warn">Chọn nhiều đáp án</span>` : ''}
            </div>
            <div style="display:flex;gap:8px;align-items:center">
              ${answered ? `<button type="button" class="btn btn-sm" id="mqRetryOne">${ic('rotateCcw', 13)} Thử lại</button>` : ''}
              <button type="button" class="star-btn ${state.bookmarks[cur.id] ? 'active' : ''}" id="mqStar" aria-pressed="${!!state.bookmarks[cur.id]}">
                ${ic(state.bookmarks[cur.id] ? 'starFilled' : 'star', 14)} ${state.bookmarks[cur.id] ? 'Đã đánh dấu' : 'Đánh dấu'}
              </button>
            </div>
          </div>
          <div class="question-stem" style="font-weight:600">${esc(cur.question)}</div>
          <div class="options-list">${optHtml}</div>
          ${cur.multi && !answered ? `
            <div style="margin-top:14px;display:flex;gap:10px;align-items:center">
              <button type="button" class="btn btn-primary" id="mqSubmitMulti" ${multiDraft.length === 0 ? 'disabled' : ''}>${ic('checkCircle', 15)} Chấm đáp án (đã chọn ${multiDraft.length})</button>
              <span class="muted-note" style="margin:0">Phải chọn đúng TẤT CẢ đáp án đúng.</span>
            </div>` : ''}
          ${answered ? `
            <div class="explanation-box ${isOk ? 'correct-box' : 'wrong-box'}" role="status">
              <div class="explanation-title">${isOk ? ic('checkCircle', 17) : ic('xCircle', 17)} <span>${isOk ? 'Chính xác!' : `Chưa đúng — Đáp án chuẩn: ${rightLabels}`}</span></div>
              <div class="explanation-body">${esc(cur.explanation)}</div>
            </div>` : ''}
          <div class="nav-controls">
            <button type="button" class="btn" id="mqPrev" ${ui.mcqIndex === 0 ? 'disabled' : ''}>${ic('arrowLeft', 15)} Câu trước</button>
            <span class="shortcut-hint"><kbd class="keycap">A</kbd>–<kbd class="keycap">F</kbd> chọn <kbd class="keycap">←</kbd><kbd class="keycap">→</kbd> chuyển câu</span>
            <button type="button" class="btn btn-primary" id="mqNext" ${ui.mcqIndex >= list.length - 1 ? 'disabled' : ''}>Câu tiếp ${ic('arrowRight', 15)}</button>
          </div>
        </div>
        <aside class="card palette-card" aria-label="Bảng chọn câu hỏi">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong style="font-size:13.5px">Danh sách (${list.length})</strong>
            <span class="tnum" style="color:var(--text-soft)">Đúng ${list.filter(q => isMcqCorrect(q, state.mcqAnswers[q.id])).length}/${list.filter(q => state.mcqAnswers[q.id] !== undefined).length}</span>
          </div>
          <div class="palette-grid">${paletteHtml}</div>
          <div class="palette-legend">
            <span class="legend-item"><span class="legend-dot ok"></span>Đúng</span>
            <span class="legend-item"><span class="legend-dot bad"></span>Sai</span>
            <span class="legend-item"><span class="legend-dot star"></span>Đánh dấu</span>
          </div>
        </aside>
      </div>`;

    bindMcqToolbar(list);
    el.querySelectorAll('[data-opt]').forEach(btn => {
      btn.onclick = () => {
        if (answered) return;
        const idx = Number(btn.dataset.opt);
        if (cur.multi) {
          const curDraft = ui.mcqMultiDraft[cur.id] || [];
          ui.mcqMultiDraft[cur.id] = curDraft.includes(idx) ? curDraft.filter(x => x !== idx) : [...curDraft, idx];
        } else {
          state.mcqAnswers[cur.id] = idx; saveState();
        }
        render();
      };
    });
    const subM = document.getElementById('mqSubmitMulti');
    if (subM) subM.onclick = () => { state.mcqAnswers[cur.id] = [...(ui.mcqMultiDraft[cur.id] || [])]; saveState(); render(); };
    const rOne = document.getElementById('mqRetryOne');
    if (rOne) rOne.onclick = () => { delete state.mcqAnswers[cur.id]; delete ui.mcqMultiDraft[cur.id]; saveState(); render(); };
    document.getElementById('mqStar').onclick = () => { state.bookmarks[cur.id] = !state.bookmarks[cur.id]; saveState(); render(); };
    document.getElementById('mqPrev').onclick = () => { if (ui.mcqIndex > 0) { ui.mcqIndex--; render(); } };
    document.getElementById('mqNext').onclick = () => { if (ui.mcqIndex < list.length - 1) { ui.mcqIndex++; render(); } };
    el.querySelectorAll('[data-pal]').forEach(btn => { btn.onclick = () => { ui.mcqIndex = Number(btn.dataset.pal); render(); }; });
  }
  function bindMcqToolbar(list) {
    document.getElementById('mqTopic').onchange = (e) => { ui.mcqFilter.topic = e.target.value; ui.mcqIndex = 0; render(); };
    document.getElementById('mqSource').onchange = (e) => { ui.mcqFilter.source = e.target.value; ui.mcqIndex = 0; render(); };
    document.getElementById('mqStatus').onchange = (e) => { ui.mcqFilter.status = e.target.value; ui.mcqIndex = 0; render(); };
    document.getElementById('mqSearch').oninput = (e) => {
      ui.mcqFilter.search = e.target.value; ui.mcqIndex = 0; render();
      const s = document.getElementById('mqSearch'); if (s) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); }
    };
    document.getElementById('mqShuffle').onclick = () => {
      for (let i = ui.mcqOrder.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ui.mcqOrder[i], ui.mcqOrder[j]] = [ui.mcqOrder[j], ui.mcqOrder[i]]; }
      ui.mcqIndex = 0; showToast('Đã xáo trộn thứ tự câu hỏi'); render();
    };
    document.getElementById('mqClearGrp').onclick = () => {
      list.forEach(q => { delete state.mcqAnswers[q.id]; delete ui.mcqMultiDraft[q.id]; });
      ui.mcqIndex = 0; saveState(); showToast('Đã xóa đáp án nhóm câu hiện tại'); render();
    };
  }

  // ---------------- 5. LIVE INTERACTIVE CALCULATOR ----------------
  function renderCalc(el) {
    const modes = [
      ['nonlinear', 'PT phi tuyến'],
      ['jacobi', 'Jacobi Ax = b'],
      ['interp', 'Nội suy & Bảng tích S'],
      ['lsq', 'BP tối thiểu'],
      ['integral', 'Tích phân số'],
      ['ode', 'Cauchy (ODE)']
    ];
    const modeTabs = `<div class="toolbar"><div class="mode-tabs" role="tablist">${modes.map(([k, lbl]) =>
      `<button type="button" class="mode-tab ${ui.calcMode === k ? 'active' : ''}" data-cm="${k}" role="tab" aria-selected="${ui.calcMode === k}">${lbl}</button>`
    ).join('')}</div><span class="chip chip-emerald" style="margin-left:auto">Chạy offline • 15 chữ số IEEE-754</span></div>`;

    let formHtml = '';
    if (ui.calcMode === 'nonlinear') {
      formHtml = `
        <p class="muted-note" style="margin:0">Hỗ trợ hàm: <code>ln(x), exp(x), sin(x), cos(x), sqrt(x), cbrt(x), x^3, 2x</code>. Mặc định là Câu 1 đề CK 2025.2:</p>
        <div class="calc-form-grid">
          <div class="calc-field span-2"><label for="cNlF">f(x)</label><input id="cNlF" value="2*x^2 - 3*ln(x) - 4"></div>
          <div class="calc-field"><label for="cNlMethod">Phương pháp</label><select id="cNlMethod"><option value="newton">Tiếp tuyến (Newton)</option><option value="secant">Dây cung</option><option value="bisection">Chia đôi</option></select></div>
          <div class="calc-field"><label for="cNlA">Đầu mút a</label><input id="cNlA" value="1.5"></div>
          <div class="calc-field"><label for="cNlB">Đầu mút b</label><input id="cNlB" value="2"></div>
          <div class="calc-field"><label for="cNlN">Số bước lặp (max)</label><input id="cNlN" value="5"></div>
        </div>`;
    } else if (ui.calcMode === 'jacobi') {
      formHtml = `
        <p class="muted-note" style="margin:0">Nhập mỗi hàng ma trận A cách nhau bởi dấu phẩy hoặc khoảng trắng. Mặc định là Câu 2 đề CK 2025.2:</p>
        <div class="calc-form-grid">
          <div class="calc-field span-2"><label for="cJacA">Ma trận A (mỗi hàng 1 dòng)</label><textarea id="cJacA">10 -1 2 1\n1 20 -1 2\n2 3 20 1\n-1 2 3 10</textarea></div>
          <div class="calc-field"><label for="cJacB">Véc-tơ b</label><input id="cJacB" value="1, 4, 6, 4"></div>
          <div class="calc-field"><label for="cJacX0">Xấp xỉ đầu x⁽⁰⁾</label><input id="cJacX0" value="0.1, 0.2, 0.3, 0.4"></div>
          <div class="calc-field"><label for="cJacEps">Sai số ε</label><input id="cJacEps" value="0.001"></div>
          <div class="calc-field"><label for="cJacSteps">Số bước hiển thị</label><input id="cJacSteps" value="5"></div>
        </div>`;
    } else if (ui.calcMode === 'interp') {
      formHtml = `
        <p class="muted-note" style="margin:0">Tự động sinh <strong>Bảng sai phân + Bảng tích S (Horner) + p(t)</strong>. Mặc định là Câu 3 đề CK 2025.2:</p>
        <div class="calc-form-grid">
          <div class="calc-field span-2"><label for="cIntX">Mốc x (cách nhau dấu phẩy)</label><input id="cIntX" value="1, 1.5, 2, 2.5, 3, 3.5, 4"></div>
          <div class="calc-field span-2"><label for="cIntY">Giá trị y</label><input id="cIntY" value="0, 0.811, 1.386, 1.833, 2.198, 2.506, 2.772"></div>
          <div class="calc-field"><label for="cIntMode">Công thức</label><select id="cIntMode"><option value="fwd">Newton tiến cách đều</option><option value="bwd">Newton lùi cách đều</option><option value="gen">Newton mốc bất kỳ</option></select></div>
          <div class="calc-field"><label for="cIntEval">Tính tại x =</label><input id="cIntEval" value="1.8"></div>
        </div>`;
    } else if (ui.calcMode === 'lsq') {
      formHtml = `
        <p class="muted-note" style="margin:0">Tuyến tính hóa tự động các mô hình phổ biến nhất đề thi cuối kỳ HUST:</p>
        <div class="calc-form-grid">
          <div class="calc-field span-2"><label for="cLsqX">Dãy x</label><input id="cLsqX" value="1, 1.1, 1.2, 1.3, 1.4, 1.5"></div>
          <div class="calc-field span-2"><label for="cLsqY">Dãy y</label><input id="cLsqY" value="3.7, 4.0, 4.4, 4.8, 5.4, 5.8"></div>
          <div class="calc-field"><label for="cLsqModel">Mô hình</label><select id="cLsqModel">
            <option value="exp_shift">y = a·e^(bx) + c</option>
            <option value="exp_neg">y = a·e^(bx) (y &lt; 0)</option>
            <option value="pow">y = a·x^b</option>
            <option value="inv_lin">y = (ax + b)⁻¹</option>
            <option value="ax2_bx">y = ax² + b/x</option>
            <option value="ax_bx2">y = ax + b/x²</option>
            <option value="ax_b">y = ax + b</option>
          </select></div>
          <div class="calc-field"><label for="cLsqC">Hằng số c (nếu có)</label><input id="cLsqC" value="0.5"></div>
        </div>`;
    } else if (ui.calcMode === 'integral') {
      formHtml = `
        <p class="muted-note" style="margin:0">Tính Hình thang / Simpson kèm bảng nút &amp; ước lượng M₂ / M₄:</p>
        <div class="calc-form-grid">
          <div class="calc-field span-2"><label for="cQdF">Hàm f(x)</label><input id="cQdF" value="x^2 * exp(x)"></div>
          <div class="calc-field"><label for="cQdA">Cận dưới a</label><input id="cQdA" value="0"></div>
          <div class="calc-field"><label for="cQdB">Cận trên b</label><input id="cQdB" value="1"></div>
          <div class="calc-field"><label for="cQdN">Số đoạn n (Simpson chẵn)</label><input id="cQdN" value="4"></div>
          <div class="calc-field"><label for="cQdM">Phương pháp</label><select id="cQdM"><option value="simpson">Simpson</option><option value="trap">Hình thang</option></select></div>
        </div>`;
    } else {
      formHtml = `
        <p class="muted-note" style="margin:0">Giải hệ 2 PT: <code>x′ = f(t,x,y), y′ = g(t,x,y)</code>. (Với PT bậc 2 <code>y″ = G(x,y,y′)</code> thì đặt <code>f = y</code>!)</p>
        <div class="calc-form-grid">
          <div class="calc-field span-2"><label for="cOdeF">f(t, x, y) = x′</label><input id="cOdeF" value="t + x + y"></div>
          <div class="calc-field span-2"><label for="cOdeG">g(t, x, y) = y′</label><input id="cOdeG" value="x*y + 2*x + 1"></div>
          <div class="calc-field"><label for="cOdeT0">t₀</label><input id="cOdeT0" value="1"></div>
          <div class="calc-field"><label for="cOdeX0">x₀</label><input id="cOdeX0" value="2"></div>
          <div class="calc-field"><label for="cOdeY0">y₀</label><input id="cOdeY0" value="-2"></div>
          <div class="calc-field"><label for="cOdeH">Bước h</label><input id="cOdeH" value="0.1"></div>
          <div class="calc-field"><label for="cOdeS">Số bước</label><input id="cOdeS" value="2"></div>
          <div class="calc-field"><label for="cOdeM">Phương pháp</label><select id="cOdeM"><option value="heun">Euler cải tiến (hình thang)</option><option value="euler">Euler hiện</option><option value="rk4">RK4 cổ điển</option></select></div>
        </div>`;
    }

    el.innerHTML = modeTabs + `
      <div class="card">
        <h3 style="margin:0 0 6px;font-size:18px">Máy tính kiểm chứng: ${esc(modes.find(m => m[0] === ui.calcMode)[1])}</h3>
        ${formHtml}
        <button type="button" class="btn btn-primary" id="calcRunBtn">${ic('play', 15)} Tính &amp; Xuất bảng chuẩn FaMI</button>
        <div class="calc-output" id="calcOut">${ui.calcResultHtml || '<p class="muted-note">Bấm <strong>Tính &amp; Xuất bảng chuẩn FaMI</strong> để chạy thử với đề mẫu hoặc sửa số liệu của bạn.</p>'}</div>
      </div>`;

    el.querySelectorAll('[data-cm]').forEach(b => { b.onclick = () => { ui.calcMode = b.dataset.cm; ui.calcResultHtml = ''; render(); }; });
    document.getElementById('calcRunBtn').onclick = runCalc;
  }

  function runCalc() {
    const out = document.getElementById('calcOut');
    try {
      let html = '';
      if (ui.calcMode === 'nonlinear') {
        const f = ME.compileExpr(document.getElementById('cNlF').value, ['x']);
        const df = x => ME.numDeriv1(f, x);
        const ddf = x => ME.numDeriv2(f, x);
        const a = parseNum(document.getElementById('cNlA').value);
        const b = parseNum(document.getElementById('cNlB').value);
        const steps = Math.max(1, Math.min(25, parseInt(document.getElementById('cNlN').value, 10) || 5));
        const method = document.getElementById('cNlMethod').value;
        if (method === 'bisection') {
          const r = ME.bisection(f, a, b, { maxIter: steps });
          html = `<div class="table-scroll"><table class="ppt-table full-width"><thead><tr><th>n</th><th>a</th><th>b</th><th>xₙ</th><th>Dấu f(xₙ)</th><th>Δₙ</th></tr></thead><tbody>${r.rows.map(x => `<tr><th>${x.n}</th><td class="tnum">${f7(x.a)}</td><td class="tnum">${f7(x.b)}</td><td class="tnum"><strong>${f7(x.mid)}</strong></td><td>${x.sign}</td><td class="tnum">${f7(x.err)}</td></tr>`).join('')}</tbody></table></div>`;
        } else {
          const m1 = ME.sampleMaxAbs(df, a, b, 1000).min;
          const M1 = ME.sampleMaxAbs(df, a, b, 1000).max;
          const M2 = ME.sampleMaxAbs(ddf, a, b, 1000).max;
          const pick = (f(a) * ddf(a) > 0) ? a : b;
          const other = pick === a ? b : a;
          if (method === 'newton') {
            const r = ME.newtonRaphson(f, df, pick, m1, M2, { maxIter: steps });
            html = `<p>Chọn <strong>x₀ = ${pick}</strong> (vì <code>f(x₀)f''(x₀) &gt; 0</code>) • <code>m₁ ≈ ${f7(m1)}</code>, <code>M₂ ≈ ${f7(M2)}</code>, <code>M₂/(2m₁) ≈ ${f7(M2/(2*m1))}</code>.</p>` +
              `<div class="table-scroll"><table class="ppt-table full-width"><thead><tr><th>k</th><th>xₖ₊₁</th><th>Δxₖ₊₁ (M₂/2m₁)</th><th>|f(xₖ₊₁)|/m₁</th></tr></thead><tbody>${r.rows.map(x => `<tr><th>${x.k}</th><td class="tnum"><strong>${f7(x.xNext)}</strong></td><td class="tnum">${f7(x.errPost)}</td><td class="tnum">${f7(x.errF)}</td></tr>`).join('')}</tbody></table></div>`;
          } else {
            const r = ME.secantChord(f, a, b, pick, other, m1, M1, { maxIter: steps });
            html = `<p>Chọn chốt <strong>d = ${pick}</strong>, <strong>x₀ = ${other}</strong> • <code>m₁ ≈ ${f7(m1)}</code>, <code>M₁ ≈ ${f7(M1)}</code>.</p>` +
              `<div class="table-scroll"><table class="ppt-table full-width"><thead><tr><th>k</th><th>xₖ</th><th>xₖ₊₁</th><th>Hậu nghiệm</th><th>|f|/m₁</th></tr></thead><tbody>${r.rows.map(x => `<tr><th>${x.k}</th><td class="tnum">${f7(x.xPrev)}</td><td class="tnum"><strong>${f7(x.xNext)}</strong></td><td class="tnum">${f7(x.errPost)}</td><td class="tnum">${f7(x.errF)}</td></tr>`).join('')}</tbody></table></div>`;
          }
        }
      } else if (ui.calcMode === 'jacobi') {
        const A = document.getElementById('cJacA').value.trim().split(/\n+/).map(ln => ln.trim().split(/[\s,;]+/).map(Number));
        const b = document.getElementById('cJacB').value.trim().split(/[\s,;]+/).map(Number);
        const x0 = document.getElementById('cJacX0').value.trim().split(/[\s,;]+/).map(Number);
        const eps = parseNum(document.getElementById('cJacEps').value);
        const steps = Math.max(1, Math.min(20, parseInt(document.getElementById('cJacSteps').value, 10) || 5));
        const dom = ME.checkDominance(A);
        const mode = dom.rowDom ? 'row' : 'col';
        const r = ME.jacobiSolve(A, b, x0, { mode, maxIter: steps, eps: Number.isFinite(eps) ? eps : null });
        html = `<p>Chéo trội hàng: <strong>${dom.rowDom ? 'CÓ' : 'KHÔNG'}</strong> (q<sub>hàng</sub>=${f7(dom.qRow)}) • Chéo trội cột: <strong>${dom.colDom ? 'CÓ' : 'KHÔNG'}</strong> (q<sub>cột</sub>=${f7(dom.qCol)}, λ<sub>cột</sub>=${f7(dom.lambdaCol)}).</p>` +
          `<p>Chọn chế độ <strong>${mode === 'row' ? 'chéo trội hàng (λ=1)' : 'chéo trội cột'}</strong> • <code>q = ${f7(r.q)}</code> • <code>λq/(1−q) = ${f7(r.postFactor)}</code>${r.nPrior ? ` • <strong>Số bước tiên nghiệm đạt ε=${eps}: n = ${r.nPrior}</strong>` : ''}.</p>` +
          `<div class="table-scroll"><table class="ppt-table full-width"><thead><tr><th>k</th><th>xₖ₊₁</th><th>Sai số hậu nghiệm</th></tr></thead><tbody>${r.rows.map(x => `<tr><th>${x.k}</th><td class="tnum">(${x.xNext.map(v => f7(v)).join('; ')})ᵀ</td><td class="tnum">${f7(x.errPost)}</td></tr>`).join('')}</tbody></table></div>`;
      } else if (ui.calcMode === 'interp') {
        const xs = document.getElementById('cIntX').value.split(/[\s,;]+/).filter(Boolean).map(Number);
        const ys = document.getElementById('cIntY').value.split(/[\s,;]+/).filter(Boolean).map(Number);
        const mode = document.getElementById('cIntMode').value;
        const xEv = parseNum(document.getElementById('cIntEval').value);
        if (xs.length !== ys.length || xs.length < 2) throw new Error('Số lượng mốc x và y phải bằng nhau (≥ 2).');
        const nt = mode === 'fwd' ? ME.newtonForwardEqui(xs, ys) : (mode === 'bwd' ? ME.newtonBackwardEqui(xs, ys) : ME.newtonGeneral(xs, ys, 'forward'));
        const cols = mode === 'gen' ? nt.divCols : nt.diffCols;
        const tbl = `<div class="table-scroll"><table class="ppt-table compact"><thead><tr><th>xₖ</th><th>yₖ</th>${cols.slice(1).map((_, k) => `<th>${mode === 'gen' ? 'TSP' : 'SP'}${k + 1}</th>`).join('')}</tr></thead><tbody>${xs.map((x, i) => `<tr><th>${fT(x, 4)}</th>${cols.map(c => c[i] === null ? '<td class="empty-cell"></td>' : `<td class="tnum">${fT(c[i], 6)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
        const pt = nt.prodTable;
        const deg = pt.width - 1;
        const pTbl = `<div class="table-scroll"><table class="ppt-table compact"><thead><tr><th>aₙ</th>${Array.from({ length: pt.width }, (_, i) => `<th>${deg - i === 0 ? '1' : `t^${deg - i}`}</th>`).join('')}</tr></thead><tbody>${pt.rows.map(rw => `<tr><th class="hl-cell">${fT(rw.a, 4)}</th>${rw.coeffs.map(c => `<td class="tnum">${Math.abs(c) < 1e-12 ? '' : fT(c, 5)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
        const val = mode === 'gen' ? nt.eval(xEv) : nt.evalX(xEv);
        const dval = mode !== 'gen' ? nt.evalDerivX(xEv) : null;
        html = `<p><strong>Bảng sai phân:</strong></p>${tbl}<p><strong>Bảng tích S (Horner):</strong></p>${pTbl}<div class="eq-line">Hệ số chính tắc (bậc cao → thấp): [${nt.coeffsDesc.map(v => f7(v)).join(', ')}]</div><div class="eq-line"><span class="boxed-ans">f(${xEv}) ≈ ${f7(val)}</span>${dval !== null ? ` &nbsp; <span class="boxed-ans">f'(${xEv}) ≈ ${f7(dval)}</span>` : ''}</div>`;
      } else if (ui.calcMode === 'lsq') {
        const xs = document.getElementById('cLsqX').value.split(/[\s,;]+/).filter(Boolean).map(Number);
        const ys = document.getElementById('cLsqY').value.split(/[\s,;]+/).filter(Boolean).map(Number);
        const m = document.getElementById('cLsqModel').value;
        const c = parseNum(document.getElementById('cLsqC').value) || 0;
        let lsq, summary = '';
        if (m === 'exp_shift') { lsq = ME.leastSquares2(xs, ys, ()=>1, x=>x, y=>Math.log(y - c)); summary = `a = ${f7(Math.exp(lsq.c1))}, b = ${f7(lsq.c2)} → y = ${f7(Math.exp(lsq.c1))}·e^(${f7(lsq.c2)}x) + ${c}`; }
        else if (m === 'exp_neg') { lsq = ME.leastSquares2(xs, ys, ()=>1, x=>x, y=>Math.log(-y)); summary = `a = ${f7(-Math.exp(lsq.c1))}, b = ${f7(lsq.c2)} → y = ${f7(-Math.exp(lsq.c1))}·e^(${f7(lsq.c2)}x)`; }
        else if (m === 'pow') { lsq = ME.leastSquares2(xs, ys, ()=>1, x=>Math.log(x), y=>Math.log(y)); summary = `a = ${f7(Math.exp(lsq.c1))}, b = ${f7(lsq.c2)} → y = ${f7(Math.exp(lsq.c1))}·x^(${f7(lsq.c2)})`; }
        else if (m === 'inv_lin') { lsq = ME.leastSquares2(xs, ys, x=>x, ()=>1, y=>1/y); summary = `a = ${f7(lsq.c1)}, b = ${f7(lsq.c2)} → y = (${f7(lsq.c1)}x + ${f7(lsq.c2)})⁻¹`; }
        else if (m === 'ax2_bx') { lsq = ME.leastSquares2(xs, ys, x=>x*x, x=>1/x, y=>y); summary = `a = ${f7(lsq.c1)}, b = ${f7(lsq.c2)} → y = ${f7(lsq.c1)}x² + (${f7(lsq.c2)})/x`; }
        else if (m === 'ax_bx2') { lsq = ME.leastSquares2(xs, ys, x=>x, x=>1/(x*x), y=>y); summary = `a = ${f7(lsq.c1)}, b = ${f7(lsq.c2)} → y = ${f7(lsq.c1)}x + (${f7(lsq.c2)})/x²`; }
        else { lsq = ME.leastSquares2(xs, ys, x=>x, ()=>1, y=>y); summary = `a = ${f7(lsq.c1)}, b = ${f7(lsq.c2)} → y = ${f7(lsq.c1)}x + ${f7(lsq.c2)}`; }
        html = `<div class="eq-line">Hệ chuẩn: ${f7(lsq.s11)}·c₁ + ${f7(lsq.s12)}·c₂ = ${f7(lsq.t1)} &nbsp;|&nbsp; ${f7(lsq.s12)}·c₁ + ${f7(lsq.s22)}·c₂ = ${f7(lsq.t2)}</div><div class="eq-line"><span class="boxed-ans">${esc(summary)}</span></div>`;
      } else if (ui.calcMode === 'integral') {
        const f = ME.compileExpr(document.getElementById('cQdF').value, ['x']);
        const a = parseNum(document.getElementById('cQdA').value);
        const b = parseNum(document.getElementById('cQdB').value);
        const n = parseInt(document.getElementById('cQdN').value, 10) || 4;
        const m = document.getElementById('cQdM').value;
        const r = m === 'simpson' ? ME.simpson(f, a, b, n) : ME.trapezoidal(f, a, b, n);
        const M = m === 'simpson'
          ? ME.sampleMaxAbs(x => ME.numDeriv4(f, x, 0.02), a, b, 400).max
          : ME.sampleMaxAbs(x => ME.numDeriv2(f, x, 1e-4), a, b, 400).max;
        const err = m === 'simpson' ? (M * (b - a) * Math.pow(r.h, 4)) / 180 : (M * (b - a) * Math.pow(r.h, 2)) / 12;
        html = `<div class="table-scroll"><table class="ppt-table compact"><thead><tr><th>i</th>${r.pts.map(p => `<th>${p.i}</th>`).join('')}</tr></thead><tbody><tr><th>xᵢ</th>${r.pts.map(p => `<td class="tnum">${fT(p.x, 4)}</td>`).join('')}</tr><tr><th>yᵢ</th>${r.pts.map(p => `<td class="tnum">${f7(p.y)}</td>`).join('')}</tr></tbody></table></div><div class="eq-line"><span class="boxed-ans">I ≈ ${f7(r.I)}</span> &nbsp; (h = ${fT(r.h, 6)}, ước lượng ΔI ≤ ${f7(err)})</div>`;
      } else {
        const f = ME.compileExpr(document.getElementById('cOdeF').value, ['t', 'x', 'y']);
        const g = ME.compileExpr(document.getElementById('cOdeG').value, ['t', 'x', 'y']);
        const t0 = parseNum(document.getElementById('cOdeT0').value);
        const x0 = parseNum(document.getElementById('cOdeX0').value);
        const y0 = parseNum(document.getElementById('cOdeY0').value);
        const h = parseNum(document.getElementById('cOdeH').value);
        const s = Math.max(1, Math.min(20, parseInt(document.getElementById('cOdeS').value, 10) || 2));
        const m = document.getElementById('cOdeM').value;
        if (m === 'euler') {
          const rows = ME.eulerExplicit2D(f, g, t0, x0, y0, h, s);
          html = `<div class="table-scroll"><table class="ppt-table full-width"><thead><tr><th>k</th><th>tₖ</th><th>xₖ₊₁</th><th>yₖ₊₁</th></tr></thead><tbody>${rows.map(r => `<tr><th>${r.k}</th><td class="tnum">${fT(r.t, 4)}</td><td class="tnum"><strong>${f7(r.xNext)}</strong></td><td class="tnum"><strong>${f7(r.yNext)}</strong></td></tr>`).join('')}</tbody></table></div>`;
        } else if (m === 'heun') {
          const rows = ME.eulerHeun2D(f, g, t0, x0, y0, h, s);
          html = `<div class="table-scroll"><table class="ppt-table full-width"><thead><tr><th>k</th><th>tₖ</th><th>x*</th><th>y*</th><th>xₖ₊₁</th><th>yₖ₊₁</th></tr></thead><tbody>${rows.map(r => `<tr><th>${r.k}</th><td class="tnum">${fT(r.t, 4)}</td><td class="tnum">${f7(r.xStar)}</td><td class="tnum">${f7(r.yStar)}</td><td class="tnum"><strong>${f7(r.xNext)}</strong></td><td class="tnum"><strong>${f7(r.yNext)}</strong></td></tr>`).join('')}</tbody></table></div>`;
        } else {
          const rows = ME.rk4_2D(f, g, t0, x0, y0, h, s);
          html = `<div class="table-scroll"><table class="ppt-table compact full-width"><thead><tr><th>k</th><th>tₖ</th><th>k₁/l₁</th><th>k₂/l₂</th><th>k₃/l₃</th><th>k₄/l₄</th><th>xₖ₊₁</th><th>yₖ₊₁</th></tr></thead><tbody>${rows.map(r => `<tr><th>${r.k}</th><td class="tnum">${fT(r.t, 4)}</td><td class="tnum">${f7(r.k1)}<br><span class="muted-sub">${f7(r.l1)}</span></td><td class="tnum">${f7(r.k2)}<br><span class="muted-sub">${f7(r.l2)}</span></td><td class="tnum">${f7(r.k3)}<br><span class="muted-sub">${f7(r.l3)}</span></td><td class="tnum">${f7(r.k4)}<br><span class="muted-sub">${f7(r.l4)}</span></td><td class="tnum"><strong>${f7(r.xNext)}</strong></td><td class="tnum"><strong>${f7(r.yNext)}</strong></td></tr>`).join('')}</tbody></table></div>`;
        }
      }
      ui.calcResultHtml = html;
      out.innerHTML = html;
    } catch (err) {
      out.innerHTML = `<div class="callout" style="border-left-color:var(--danger);background:var(--danger-bg);border-color:var(--danger-border)"><span class="callout-icon" style="color:var(--danger)">${ic('xCircle', 17)}</span><div><strong>Lỗi nhập liệu:</strong> ${esc(err.message)}</div></div>`;
    }
  }

  // ---------------- 5b. CASIO fx-880BTG GUIDE ----------------
  function renderCasio(el) {
    const kw = ui.casioSearch.trim().toLowerCase();
    const casioDoneMap = state.casioDone || {};
    const doneCount = CASIO.filter(c => casioDoneMap[c.id]).length;
    const matches = (c) => {
      if (!kw) return true;
      return `${c.title} ${c.summary} ${c.trap} ${c.steps.map(s => s.title + ' ' + s.detail).join(' ')}`.toLowerCase().includes(kw);
    };
    const filtered = CASIO.filter(matches);
    if (!ui.casioShowAll && !filtered.find(c => c.id === ui.casioTopic) && filtered[0]) ui.casioTopic = filtered[0].id;
    const toShow = (ui.casioShowAll || kw) ? filtered : filtered.filter(c => c.id === ui.casioTopic);
    const curIdx = CASIO.findIndex(c => c.id === ui.casioTopic);

    const toc = CASIO.map((c, idx) => `
      <button type="button" class="list-card ${!ui.casioShowAll && !kw && c.id === ui.casioTopic ? 'active' : ''}" data-cs="${c.id}" style="${matches(c) ? '' : 'opacity:0.4'}">
        <div class="list-card-title">
          <span style="display:flex;gap:8px;align-items:center"><span class="chapter-num">0${idx + 1}</span><span>${esc(c.title)}</span></span>
          ${casioDoneMap[c.id] ? `<span style="color:var(--success)">${ic('checkCircle', 14)}</span>` : ''}
        </div>
        <div class="list-card-meta"><span>${esc(c.badge)}</span></div>
      </button>`).join('');

    const cards = toShow.map(c => {
      const done = !!casioDoneMap[c.id];
      const stepsHtml = c.steps.map((s, i) => `
        <div class="casio-step-item">
          <div class="casio-step-num">${i + 1}</div>
          <div><h5>${esc(s.title)}</h5><p>${s.detail}</p></div>
        </div>`).join('');
      return `
        <article class="card theory-section">
          <div class="question-meta">
            <div class="question-tags">
              <span class="chip chip-primary">${ic('keyboard', 13)} Casio fx-880BTG</span>
              <span class="chip chip-emerald">${esc(c.badge)}</span>
            </div>
            <button type="button" class="btn btn-sm ${done ? 'btn-emerald' : ''}" data-cs-done="${c.id}">
              ${ic(done ? 'checkCircle' : 'circle', 14)} ${done ? 'Đã bấm thành thạo' : 'Đánh dấu đã thuộc'}
            </button>
          </div>
          <h3 style="margin:0 0 8px;font-size:19px">${esc(c.title)}</h3>
          <p style="margin:0 0 10px;color:var(--text-muted)">${esc(c.summary)}</p>
          <div class="casio-lcd" aria-label="Mô phỏng màn hình Casio fx-880BTG"><span class="casio-lcd-label">CASIO fx-880BTG • Màn hình gợi ý</span>${esc(c.lcdPreview)}</div>
          <div class="casio-steps">${stepsHtml}</div>
          ${c.tableHtml ? `<div class="sol-block-title">${esc(c.exampleTitle)}</div>${c.tableHtml}` : ''}
          ${c.exampleHtml ? `<div class="sol-block-title">${esc(c.exampleTitle)}</div>${c.exampleHtml}` : ''}
          <div class="callout"><span class="callout-icon">${ic('alertTriangle', 17)}</span><div><strong>Bẫy hay gặp trên fx-880BTG:</strong> ${c.trap}</div></div>
        </article>`;
    }).join('');

    el.innerHTML = `
      <div class="toolbar">
        <input type="text" id="csSearch" aria-label="Tìm mẹo Casio 880" placeholder="Tìm nhanh (VD: Spreadsheet, Matrix, 2-Variable, Solver, Radian, VARIABLE...)" value="${esc(ui.casioSearch)}" />
        <button type="button" class="btn btn-sm ${!ui.casioShowAll ? 'btn-primary' : ''}" id="csOne">${ic('bookOpen', 14)} Từng mục</button>
        <button type="button" class="btn btn-sm ${ui.casioShowAll ? 'btn-primary' : ''}" id="csAll">${ic('layers', 14)} Hiện cả ${CASIO.length} mục</button>
        <span class="chip chip-emerald">${ic('checkCircle', 13)} Đã thuộc ${doneCount}/${CASIO.length}</span>
      </div>
      <div class="split-layout">
        <nav class="item-list" aria-label="Mục lục mẹo Casio fx-880BTG">${toc}</nav>
        <div>
          ${cards || '<div class="card" style="text-align:center;padding:34px">Không tìm thấy mẹo nào khớp từ khóa.</div>'}
          ${(!ui.casioShowAll && !kw && toShow.length === 1) ? `
            <div class="nav-controls" style="border-top:none;margin-top:4px">
              <button type="button" class="btn" id="csPrev" ${curIdx <= 0 ? 'disabled' : ''}>${ic('arrowLeft', 15)} Mục trước</button>
              <span class="tnum" style="color:var(--text-soft)">Mục ${curIdx + 1} / ${CASIO.length}</span>
              <button type="button" class="btn btn-primary" id="csNext" ${curIdx >= CASIO.length - 1 ? 'disabled' : ''}>Mục tiếp ${ic('arrowRight', 15)}</button>
            </div>` : ''}
        </div>
      </div>`;

    document.getElementById('csSearch').oninput = (e) => {
      ui.casioSearch = e.target.value; render();
      const s = document.getElementById('csSearch'); if (s) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); }
    };
    document.getElementById('csOne').onclick = () => { ui.casioShowAll = false; render(); };
    document.getElementById('csAll').onclick = () => { ui.casioShowAll = true; render(); };
    el.querySelectorAll('[data-cs]').forEach(b => { b.onclick = () => { ui.casioTopic = b.dataset.cs; ui.casioShowAll = false; ui.casioSearch = ''; window.scrollTo({ top: 0, behavior: 'smooth' }); render(); }; });
    el.querySelectorAll('[data-cs-done]').forEach(b => {
      b.onclick = () => {
        if (!state.casioDone) state.casioDone = {};
        state.casioDone[b.dataset.csDone] = !state.casioDone[b.dataset.csDone];
        saveState(); render();
      };
    });
    const pB = document.getElementById('csPrev'), nB = document.getElementById('csNext');
    if (pB) pB.onclick = () => { ui.casioTopic = CASIO[curIdx - 1].id; window.scrollTo({ top: 0, behavior: 'smooth' }); render(); };
    if (nB) nB.onclick = () => { ui.casioTopic = CASIO[curIdx + 1].id; window.scrollTo({ top: 0, behavior: 'smooth' }); render(); };
  }

  // ---------------- 6. THEORY HANDBOOK ----------------
  function renderTheory(el) {
    const kw = ui.theorySearch.trim().toLowerCase();
    const matches = (t) => {
      if (!kw) return true;
      const d = THEORY[t.id] || {};
      return `${t.name} ${t.desc} ${d.essence || ''} ${d.mechanics || ''} ${d.traps || ''} ${d.summaryHtml || ''}`.toLowerCase().includes(kw);
    };
    const filtered = TOPICS.filter(matches);
    if (!ui.theoryShowAll && !filtered.find(t => t.id === ui.theoryTopic) && filtered[0]) ui.theoryTopic = filtered[0].id;
    const toShow = (ui.theoryShowAll || kw) ? filtered : filtered.filter(t => t.id === ui.theoryTopic);
    const curIdx = TOPICS.findIndex(t => t.id === ui.theoryTopic);

    const toc = TOPICS.map((t, idx) => `
      <button type="button" class="list-card ${!ui.theoryShowAll && !kw && t.id === ui.theoryTopic ? 'active' : ''}" data-ths="${t.id}" style="${matches(t) ? '' : 'opacity:0.4'}">
        <div class="list-card-title"><span style="display:flex;gap:8px;align-items:center"><span class="chapter-num">0${idx + 1}</span><span>${esc(t.short)}</span></span><span style="color:var(--text-soft)">${ic(t.id, 15)}</span></div>
        <div class="list-card-meta"><span>${esc(t.desc)}</span></div>
      </button>`).join('');

    const cards = toShow.map(t => {
      const d = THEORY[t.id] || {};
      const num = String(TOPICS.findIndex(x => x.id === t.id) + 1).padStart(2, '0');
      return `
        <article class="card theory-section">
          <div class="question-meta"><div class="question-tags"><span class="chip chip-primary">Chương ${num} / 0${TOPICS.length}</span><span class="chip chip-emerald">Học hiểu bản chất</span></div></div>
          <h3><span class="topic-icon ${topicTones[t.id] || ''}" style="width:36px;height:36px">${ic(t.id, 18)}</span> ${esc(t.name)}</h3>
          <div class="theory-block essence"><div class="theory-block-head">${ic('target', 15)} Bản chất cốt lõi</div><div>${d.essence || ''}</div></div>
          <div class="theory-block mechanics"><div class="theory-block-head">${ic('cpu', 15)} Cơ chế, Minh họa SVG &amp; Công thức</div><div>${d.mechanics || ''}</div></div>
          <div class="theory-block traps"><div class="theory-block-head">${ic('alertTriangle', 15)} Bẫy đi thi MI2010 hay mất điểm</div><div>${d.traps || ''}</div></div>
          <div class="theory-block summary"><div class="theory-block-head">${ic('zap', 15)} Chốt nhanh 30 giây trước giờ thi</div><div>${d.summaryHtml || ''}</div></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--border)">
            <button type="button" class="btn btn-sm btn-primary" data-tj="exams" data-topic="${t.id}">${ic('exams', 14)} Luyện tự luận (${PROBLEMS.filter(p => p.topic === t.id).length})</button>
            <button type="button" class="btn btn-sm" data-tj="lab" data-topic="${t.id}">${ic('lab', 14)} Điền bảng (${DRILLS.filter(x => x.topic === t.id).length})</button>
            <button type="button" class="btn btn-sm" data-tj="mcq" data-topic="${t.id}">${ic('mcq', 14)} Nhẩm nhanh &amp; Bẫy (${MCQS.filter(q => q.topic === t.id).length})</button>
          </div>
        </article>`;
    }).join('');

    el.innerHTML = `
      <div class="toolbar">
        <input type="text" id="thSearch" aria-label="Tìm kiếm lý thuyết" placeholder="Tìm nhanh (VD: bảng tích, chéo trội, Simpson, Euler ẩn, y < 0...)" value="${esc(ui.theorySearch)}" />
        <button type="button" class="btn btn-sm ${!ui.theoryShowAll ? 'btn-primary' : ''}" id="thOne">${ic('bookOpen', 14)} Đọc từng chương</button>
        <button type="button" class="btn btn-sm ${ui.theoryShowAll ? 'btn-primary' : ''}" id="thAll">${ic('layers', 14)} Hiện cả 7 chương</button>
      </div>
      <div class="split-layout">
        <nav class="item-list" aria-label="Mục lục 7 chuyên đề">${toc}</nav>
        <div>
          ${cards || '<div class="card" style="text-align:center;padding:34px">Không tìm thấy nội dung khớp từ khóa.</div>'}
          ${(!ui.theoryShowAll && !kw && toShow.length === 1) ? `
            <div class="nav-controls" style="border-top:none;margin-top:4px">
              <button type="button" class="btn" id="thPrev" ${curIdx <= 0 ? 'disabled' : ''}>${ic('arrowLeft', 15)} Chương trước</button>
              <span class="tnum" style="color:var(--text-soft)">Chương ${curIdx + 1} / ${TOPICS.length}</span>
              <button type="button" class="btn btn-primary" id="thNext" ${curIdx >= TOPICS.length - 1 ? 'disabled' : ''}>Chương tiếp ${ic('arrowRight', 15)}</button>
            </div>` : ''}
        </div>
      </div>`;

    document.getElementById('thSearch').oninput = (e) => {
      ui.theorySearch = e.target.value; render();
      const s = document.getElementById('thSearch'); if (s) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); }
    };
    document.getElementById('thOne').onclick = () => { ui.theoryShowAll = false; render(); };
    document.getElementById('thAll').onclick = () => { ui.theoryShowAll = true; render(); };
    el.querySelectorAll('[data-ths]').forEach(b => { b.onclick = () => { ui.theoryTopic = b.dataset.ths; ui.theoryShowAll = false; ui.theorySearch = ''; window.scrollTo({ top: 0, behavior: 'smooth' }); render(); }; });
    const pB = document.getElementById('thPrev'), nB = document.getElementById('thNext');
    if (pB) pB.onclick = () => { ui.theoryTopic = TOPICS[curIdx - 1].id; window.scrollTo({ top: 0, behavior: 'smooth' }); render(); };
    if (nB) nB.onclick = () => { ui.theoryTopic = TOPICS[curIdx + 1].id; window.scrollTo({ top: 0, behavior: 'smooth' }); render(); };
    el.querySelectorAll('[data-tj]').forEach(b => {
      b.onclick = () => {
        const t = b.dataset.topic;
        if (b.dataset.tj === 'exams') { ui.examView = 'problem'; ui.examFilter = { topic: t, examId: 'all', status: 'all', search: '' }; }
        if (b.dataset.tj === 'lab') ui.drillFilter = { topic: t, status: 'all' };
        if (b.dataset.tj === 'mcq') { ui.mcqFilter = { topic: t, source: 'all', status: 'all', search: '' }; ui.mcqIndex = 0; }
        switchTab(b.dataset.tj);
      };
    });
  }

  // ---------------- Global Nav & Keyboard ----------------
  function closeDrawer() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarScrim').classList.remove('open');
  }
  function openDrawer() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarScrim').classList.add('open');
  }
  function switchTab(tab) {
    ui.tab = tab; closeDrawer(); window.scrollTo({ top: 0, behavior: 'instant' }); render();
  }

  document.querySelectorAll('.nav-item').forEach(btn => { btn.onclick = () => switchTab(btn.dataset.tab); });
  document.getElementById('openSidebarBtn').onclick = openDrawer;
  document.getElementById('closeSidebarBtn').onclick = closeDrawer;
  document.getElementById('sidebarScrim').onclick = closeDrawer;
  document.getElementById('themeToggleBtn').onclick = toggleTheme;
  document.getElementById('resetProgressBtn').onclick = () => {
    if (!confirm('Bạn có chắc muốn xóa toàn bộ tiến độ, nháp tính tay và đánh dấu sao không?')) return;
    state = { problemStatus: {}, problemNotes: {}, drillStatus: {}, casioDone: {}, mcqAnswers: {}, bookmarks: {} };
    ui.drillInputs = {}; ui.drillChecked = {}; ui.mcqMultiDraft = {};
    saveState(); showToast('Đã đặt lại toàn bộ tiến độ'); render();
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
    if (ui.tab !== 'mcq') return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    const list = getFilteredMcqs(), cur = list[ui.mcqIndex];
    if (!cur) return;
    if (e.key === 'ArrowRight' && ui.mcqIndex < list.length - 1) { ui.mcqIndex++; render(); }
    else if (e.key === 'ArrowLeft' && ui.mcqIndex > 0) { ui.mcqIndex--; render(); }
    else if (state.mcqAnswers[cur.id] === undefined) {
      const map = { '1':0,'2':1,'3':2,'4':3,'5':4,'6':5,a:0,b:1,c:2,d:3,e:4,f:5 };
      const k = e.key.toLowerCase();
      if (map[k] !== undefined && map[k] < cur.options.length) {
        if (cur.multi) {
          const d = ui.mcqMultiDraft[cur.id] || [];
          ui.mcqMultiDraft[cur.id] = d.includes(map[k]) ? d.filter(x => x !== map[k]) : [...d, map[k]];
        } else {
          state.mcqAnswers[cur.id] = map[k]; saveState();
        }
        render();
      }
    }
  });

  // Boot
  hydrateStaticIcons();
  applyThemeUI();
  render();
})();
