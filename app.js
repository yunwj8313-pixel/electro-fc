// ============================================================
// 일렉트로 FC (Electro FC) - 메인 애플리케이션 로직
// ============================================================

(function () {
  const STORAGE_KEY = "electro_fc_save_v1";

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function daysBetween(dateA, dateB) {
    if (!dateA || !dateB) return 99;
    const a = new Date(dateA + "T00:00:00");
    const b = new Date(dateB + "T00:00:00");
    return Math.round((b - a) / 86400000);
  }

  function defaultState() {
    return {
      currentLecture: 7, // 기본값: 현재 사용자가 수강 중인 7강
      streak: 0,
      lastStudyDate: null,
      dailyDoneDate: null,
      hearts: 5,
      maxHearts: 5,
      coins: 150,      // 첫 시작 웰컴 자금
      tickets: 2,      // 첫 시작 무료 스카우트 티켓 2장!
      totalSolved: 0,
      totalCorrect: 0,
      chapterProgress: {}, // { chapterId: { cleared: number, correct: number, total: number } }
      wrongBank: {},       // { key: { key, templateId, chapterId, lectureNo, question, explanation, streakToClear, wrongCount } }
      ownedPlayers: {},    // { playerId: { level: 1..5, count: number } }
      squad: {             // 4-3-3 슬롯별 배치된 playerId
        LW: null, ST: null, RW: null,
        LCM: null, CDM: null, RCM: null,
        LB: null, LCB: null, RCB: null, RB: null,
        GK: null
      }
    };
  }

  let state = loadState();
  let activeQuiz = null;
  let selectedLeagueFilter = "ALL";
  let showFullDex = false;
  let walkoutTimer = null;

  // 선수 공식 사진 URL 조회 + 깨짐 방지 SVG 폴백
  function getFallbackAvatar(player) {
    const initials = (player.eng || player.name || "?").slice(0, 2).toUpperCase();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#1e293b"/><text x="50" y="58" text-anchor="middle" fill="#e2e8f0" font-size="34" font-family="sans-serif" font-weight="bold">${initials}</text></svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function getPlayerPhoto(player) {
    const map = window.ELECTRO_PLAYER_PHOTOS || {};
    return map[player.id] || getFallbackAvatar(player);
  }

  function getLeagueInfo(leagueId) {
    return (window.ELECTRO_LEAGUES || []).find(l => l.id === leagueId) || { id: leagueId, name: leagueId, short: leagueId, badge: "⚽" };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed, squad: { ...defaultState().squad, ...(parsed.squad || {}) } };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function openModal(html) {
    document.getElementById("modalBox").innerHTML = html;
    document.getElementById("modalBackdrop").classList.add("open");
  }

  function closeModal() {
    clearTimeout(walkoutTimer);
    document.getElementById("modalBackdrop").classList.remove("open");
    activeQuiz = null;
  }

  // 선수 최종 OVR 계산 (기본 OVR + 강화 보너스)
  function getPlayerOvr(playerId) {
    const p = window.ELECTRO_DATA.players.find(x => x.id === playerId);
    if (!p) return 0;
    const own = state.ownedPlayers[playerId];
    const lvl = own ? own.level : 1;
    return p.ovr + (lvl - 1);
  }

  // 팀 컨디션 계산 (마지막 학습일 기준)
  function getTeamCondition() {
    const today = todayStr();
    if (!state.lastStudyDate) return { label: "보통 →", cls: "cond-mid", arrow: "→", needRecover: false };
    const diff = daysBetween(state.lastStudyDate, today);
    if (diff <= 0) return { label: "최상 ↑", cls: "cond-up", arrow: "↑", needRecover: false };
    if (diff === 1) return { label: "양호 ↗", cls: "cond-mid", arrow: "↗", needRecover: false };
    return { label: "하락 ↘ (복습필요)", cls: "cond-down", arrow: "↘", needRecover: true };
  }

  // 학습 완료 시 스트릭/날짜 갱신
  function touchStudyActivity(isDaily) {
    const today = todayStr();
    if (state.lastStudyDate !== today) {
      if (state.lastStudyDate && daysBetween(state.lastStudyDate, today) === 1) {
        state.streak += 1;
      } else {
        state.streak = 1;
      }
      state.lastStudyDate = today;
    }
    if (isDaily) {
      state.dailyDoneDate = today;
    }
  }

  // ============================================================
  // 전체 화면 렌더링
  // ============================================================
  function renderAll() {
    renderHud();
    renderLectureSelect();
    renderTrainTab();
    renderSquadTab();
    renderScoutTab();
    renderNotesTab();
  }

  function renderHud() {
    const today = todayStr();
    const dailyDone = state.dailyDoneDate === today;
    const streakEl = document.getElementById("hudStreak");
    streakEl.textContent = `🔥 ${state.streak}일`;
    streakEl.classList.toggle("active", dailyDone);

    document.getElementById("hudHearts").textContent = `❤️ ${state.hearts}/${state.maxHearts}`;
    document.getElementById("hudCoins").textContent = `🪙 ${state.coins}`;
    document.getElementById("hudTickets").textContent = `🎟️ ${state.tickets}`;
  }

  function renderLectureSelect() {
    const sel = document.getElementById("lectureSelect");
    if (sel.options.length === 0) {
      for (const lec of window.ELECTRO_DATA.lectures) {
        const opt = document.createElement("option");
        opt.value = lec.no;
        opt.textContent = lec.label;
        sel.appendChild(opt);
      }
    }
    sel.value = String(state.currentLecture);
  }

  function renderTrainTab() {
    const today = todayStr();
    const dailyDone = state.dailyDoneDate === today;
    const badge = document.getElementById("dailyStatusBadge");
    if (dailyDone) {
      badge.className = "badge badge-green";
      badge.textContent = "✅ 오늘 데일리 완료! (추가 훈련 가능)";
    } else {
      badge.className = "badge badge-amber";
      badge.textContent = "🔥 오늘 데일리 미완료 · 스트릭 유지 필수!";
    }

    document.getElementById("dailyDesc").innerHTML =
      `현재 진도(<strong>1~${state.currentLecture}강</strong>) 범위에서 OX 퀴즈 + 직접 수치 계산 문제가 출제됩니다. 완료 시 <strong>스카우트 티켓 1장 + 120코인 + 스트릭</strong>!`;

    const pendingWrongs = Object.values(state.wrongBank).filter(w => w.streakToClear > 0);
    const wrongBadge = document.getElementById("wrongCountBadge");
    wrongBadge.textContent = `🔁 미정복 오답 ${pendingWrongs.length}개`;
    const btnClinic = document.getElementById("btnStartClinic");
    btnClinic.disabled = pendingWrongs.length === 0;
    btnClinic.textContent = pendingWrongs.length > 0
      ? `🩹 오답 클리닉 시작 (${pendingWrongs.length}문제)`
      : "✅ 미정복 오답 없음!";

    // 챕터 로드맵 렌더링
    const wrap = document.getElementById("roadmapContainer");
    let html = "";
    for (const part of window.ELECTRO_DATA.parts) {
      html += `
        <div class="part-section">
          <div class="part-header">
            <div>
              <h3>${part.code}. ${part.title}</h3>
              <small>${part.subtitle}</small>
            </div>
          </div>
          <div class="chapter-grid">
      `;
      for (const ch of part.chapters) {
        const prog = state.chapterProgress[ch.id] || { cleared: 0, correct: 0, total: 0 };
        const pct = Math.min(100, prog.cleared * 34);
        const unlocked = ch.lectureNo <= state.currentLecture;
        const isCurrent = ch.lectureNo === state.currentLecture;
        const statusBadge = isCurrent
          ? `<span class="badge badge-blue">📍 현재 진도</span>`
          : unlocked
            ? `<span class="badge badge-green">수강 범위</span>`
            : `<span class="badge badge-amber">🔒 ${ch.lectureNo}강 예정</span>`;

        html += `
          <div class="chapter-card ${unlocked ? "unlocked" : "locked"} ${isCurrent ? "current-focus" : ""}">
            <div class="chapter-top">
              <span class="chapter-code">${ch.code}</span>
              ${statusBadge}
            </div>
            <h4 class="chapter-title">${ch.title}</h4>
            <p class="chapter-desc">${ch.desc}</p>
            <div>
              <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--muted); margin-bottom:4px;">
                <span>숙련도 (${prog.cleared}회 완료)</span>
                <span>${pct}%</span>
              </div>
              <div class="mastery-bar"><div class="mastery-fill" style="width:${pct}%"></div></div>
            </div>
            <div class="chapter-actions">
              <button class="btn btn-ghost btn-sm" onclick="window.ELECTRO_APP.openConceptModal('${ch.id}')">📘 1분 개념</button>
              <button class="btn btn-primary btn-sm" style="flex:1;" onclick="window.ELECTRO_APP.startChapterQuiz('${ch.id}')">⚡ 집중 훈련</button>
            </div>
          </div>
        `;
      }
      html += `</div></div>`;
    }
    wrap.innerHTML = html;
  }

  // ============================================================
  // 베스트 11 (4-3-3 피치) 렌더링
  // ============================================================
  function renderSquadTab() {
    const slots = window.ELECTRO_DATA.formation433;
    const cond = getTeamCondition();
    let filled = 0;
    let ovrSum = 0;

    for (const s of slots) {
      const pid = state.squad[s.slotId];
      if (pid && state.ownedPlayers[pid]) {
        filled++;
        ovrSum += getPlayerOvr(pid);
      }
    }

    document.getElementById("squadFilled").textContent = `${filled} / 11`;
    document.getElementById("squadOvr").textContent = filled > 0 ? Math.round(ovrSum / filled) : 0;
    const condEl = document.getElementById("squadCondLabel");
    condEl.textContent = cond.label;
    condEl.className = cond.cls;

    document.getElementById("btnCondRecover").style.display = cond.needRecover ? "inline-flex" : "none";

    // 행(row 0..3)별로 그룹화해 피치 그리기
    const pitch = document.getElementById("pitchContainer");
    let html = "";
    for (let r = 0; r <= 3; r++) {
      const rowSlots = slots.filter(s => s.row === r);
      html += `<div class="pitch-row">`;
      for (const s of rowSlots) {
        const pid = state.squad[s.slotId];
        const player = pid ? window.ELECTRO_DATA.players.find(x => x.id === pid) : null;
        if (!player) {
          html += `
            <div class="slot-card empty" onclick="window.ELECTRO_APP.openSwapModal('${s.slotId}')">
              <div class="slot-top"><span>${s.label}</span><span>+</span></div>
              <div style="font-size:24px; opacity:0.5;">👤</div>
              <div class="slot-name">${s.name}<br/><small style="opacity:0.7;">클릭하여 배치</small></div>
            </div>
          `;
        } else {
          const own = state.ownedPlayers[pid];
          const ovr = getPlayerOvr(pid);
          const enhBadge = own && own.level > 1 ? `<div class="slot-enhance">+${own.level}</div>` : "";
          const photo = getPlayerPhoto(player);
          const fallback = getFallbackAvatar(player);
          html += `
            <div class="slot-card rarity-${player.rarity}" onclick="window.ELECTRO_APP.openSwapModal('${s.slotId}')">
              ${enhBadge}
              <div class="slot-top">
                <span class="slot-ovr">${ovr}</span>
                <span>${player.nation} ${player.pos}</span>
              </div>
              <img class="player-avatar" src="${photo}" alt="${player.name}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}'" />
              <div class="slot-name">${player.name}</div>
              <div class="slot-cond ${cond.cls}">${cond.arrow} ${player.club || player.rarity}</div>
            </div>
          `;
        }
      }
      html += `</div>`;
    }
    pitch.innerHTML = html;
  }

  // ============================================================
  // 선수 영입(가챠) & 락커룸 / 190명 전체 도감 렌더링
  // ============================================================
  function renderScoutTab() {
    document.getElementById("btnPackTicket").disabled = state.tickets < 1;
    document.getElementById("btnPackTicket").textContent = `🎟️ 티켓 1장으로 뽑기 (보유 ${state.tickets})`;
    document.getElementById("btnPackCoin").disabled = state.coins < 100;
    document.getElementById("btnPackMulti5").disabled = state.coins < 450;
    document.getElementById("btnPackLegend").disabled = state.coins < 280;
    document.querySelectorAll(".pos-pack-btn").forEach(btn => {
      btn.disabled = state.coins < 160;
    });
    document.querySelectorAll(".league-pack-btn").forEach(btn => {
      btn.disabled = state.coins < 150;
    });

    const ownedIds = Object.keys(state.ownedPlayers);
    const totalPlayers = window.ELECTRO_DATA.players.length;
    document.getElementById("collectionCount").textContent = `${ownedIds.length} / ${totalPlayers}명 수집`;

    const dexBtn = document.getElementById("btnToggleDex");
    dexBtn.textContent = showFullDex ? "🎽 내 보유 선수만 보기" : `📖 ${totalPlayers}명 전체 도감 보기`;

    // 리그 필터 바 렌더링
    const filterBar = document.getElementById("leagueFilterBar");
    filterBar.innerHTML = (window.ELECTRO_LEAGUES || []).map(lg => {
      const countInLeague = window.ELECTRO_DATA.players.filter(p => lg.id === "ALL" || p.league === lg.id).length;
      const ownedInLeague = ownedIds.filter(id => {
        const p = window.ELECTRO_DATA.players.find(x => x.id === id);
        return p && (lg.id === "ALL" || p.league === lg.id);
      }).length;
      return `
        <button class="filter-chip ${selectedLeagueFilter === lg.id ? "active" : ""}"
          onclick="window.ELECTRO_APP.setLeagueFilter('${lg.id}')">
          ${lg.badge} ${lg.name} (${ownedInLeague}/${countInLeague})
        </button>
      `;
    }).join("");

    const roster = document.getElementById("rosterContainer");
    let list;
    if (showFullDex) {
      list = window.ELECTRO_DATA.players
        .filter(p => selectedLeagueFilter === "ALL" || p.league === selectedLeagueFilter)
        .sort((a, b) => {
          const ao = state.ownedPlayers[a.id] ? 1 : 0;
          const bo = state.ownedPlayers[b.id] ? 1 : 0;
          if (bo !== ao) return bo - ao;
          return b.ovr - a.ovr;
        });
    } else {
      list = ownedIds
        .map(id => window.ELECTRO_DATA.players.find(p => p.id === id))
        .filter(p => p && (selectedLeagueFilter === "ALL" || p.league === selectedLeagueFilter))
        .sort((a, b) => getPlayerOvr(b.id) - getPlayerOvr(a.id));
    }

    if (list.length === 0) {
      roster.innerHTML = `<p style="color:var(--muted); font-size:13px; grid-column:1/-1;">이 리그에 아직 영입한 선수가 없습니다. 위 팩에서 영입하거나 <strong>전체 도감 보기</strong>를 눌러 선수들을 확인해 보세요!</p>`;
      return;
    }

    roster.innerHTML = list.map(p => {
      const own = state.ownedPlayers[p.id];
      const photo = getPlayerPhoto(p);
      const fallback = getFallbackAvatar(p);
      const lg = getLeagueInfo(p.league);

      if (!own) {
        return `
          <div class="slot-card unowned" style="width:100%;">
            <div class="slot-top">
              <span class="slot-ovr" style="opacity:0.65;">${p.ovr}</span>
              <span>${p.nation} ${p.pos}</span>
            </div>
            <img class="player-avatar" src="${photo}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}'" />
            <div class="slot-name">${p.name}</div>
            <div class="slot-club">${lg.badge} ${p.club} · 미보유</div>
          </div>
        `;
      }

      const ovr = getPlayerOvr(p.id);
      const inSquad = Object.values(state.squad).includes(p.id);
      const enhBadge = own.level > 1 ? `<div class="slot-enhance">+${own.level}</div>` : "";
      return `
        <div class="slot-card rarity-${p.rarity}" style="width:100%;" onclick="window.ELECTRO_APP.quickPlacePlayer('${p.id}')">
          ${enhBadge}
          <div class="slot-top">
            <span class="slot-ovr">${ovr}</span>
            <span>${p.nation} ${p.pos}</span>
          </div>
          <img class="player-avatar" src="${photo}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}'" />
          <div class="slot-name">${p.name}</div>
          <div class="slot-club">${inSquad ? "✅ 선발 출전중" : `${lg.badge} ${p.club}`}</div>
        </div>
      `;
    }).join("");
  }

  // ============================================================
  // 공식집 & 오답노트 탭 렌더링
  // ============================================================
  function renderNotesTab() {
    const pendingWrongs = Object.values(state.wrongBank).filter(w => w.streakToClear > 0);
    const wWrap = document.getElementById("wrongListContainer");
    document.getElementById("btnNotesClinic").disabled = pendingWrongs.length === 0;

    if (pendingWrongs.length === 0) {
      wWrap.innerHTML = `<p style="color:var(--muted); font-size:13px;">현재 미정복 오답이 없습니다! 아주 훌륭합니다 👏</p>`;
    } else {
      wWrap.innerHTML = pendingWrongs.map(w => `
        <div class="wrong-item">
          <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:6px;">
            <span class="badge badge-rose">졸업까지 연속 ${w.streakToClear}회 정답 필요</span>
            <small style="color:var(--muted);">누적 오답 ${w.wrongCount}회</small>
          </div>
          <div style="font-size:14px; font-weight:700; margin-bottom:6px;">${w.question}</div>
          <div style="font-size:12px; color:#cbd5e1; line-height:1.5;">💡 ${w.explanation}</div>
        </div>
      `).join("");
    }

    const fWrap = document.getElementById("formulaCheatSheet");
    let fHtml = "";
    for (const part of window.ELECTRO_DATA.parts) {
      for (const ch of part.chapters) {
        const unlocked = ch.lectureNo <= state.currentLecture;
        fHtml += `
          <div style="margin-bottom:16px; opacity:${unlocked ? 1 : 0.65};">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
              <span class="badge ${unlocked ? "badge-green" : "badge-amber"}">${ch.code}</span>
              <strong>${ch.title}</strong>
            </div>
            <ul class="formula-list">
              ${ch.formulas.map(f => `<li>${f}</li>`).join("")}
            </ul>
          </div>
        `;
      }
    }
    fWrap.innerHTML = fHtml;
  }

  // ============================================================
  // 퀴즈 세션 진행 엔진 (세션 내 오답 즉시 재출제 포함!)
  // ============================================================
  function startQuiz(mode, chapterId) {
    if (state.hearts <= 0 && mode !== "wrong" && mode !== "condition") {
      showToast("❤️ 하트가 부족합니다! 오답 클리닉 또는 하트 충전을 이용해 주세요.");
      if (Object.values(state.wrongBank).some(w => w.streakToClear > 0)) {
        openModal(`
          <h2 style="margin-top:0;">❤️ 하트가 모두 소진되었습니다!</h2>
          <p style="color:var(--muted); line-height:1.6;">오답 클리닉에서 틀렸던 문제를 복습하면 하트 5개가 즉시 모두 회복됩니다.</p>
          <div style="display:flex; gap:10px; margin-top:16px;">
            <button class="btn btn-rose" style="flex:1;" onclick="window.ELECTRO_APP.startWrongClinic()">🩹 오답 클리닉으로 하트 회복</button>
            <button class="btn btn-ghost" onclick="window.ELECTRO_APP.refillHeartsFree()">닫기</button>
          </div>
        `);
      } else {
        state.hearts = state.maxHearts;
        saveState();
        renderHud();
        showToast("❤️ 오답이 없어 하트가 무료로 회복되었습니다!");
      }
      return;
    }

    const count = mode === "condition" ? 3 : 6;
    const questions = window.QUIZ_ENGINE.buildSession({
      mode,
      currentLecture: state.currentLecture,
      chapterId,
      wrongBank: state.wrongBank,
      count
    });

    if (questions.length === 0) {
      showToast("해당 범위에 출제할 문제가 없습니다.");
      return;
    }

    activeQuiz = {
      mode,
      chapterId: chapterId || null,
      queue: questions,
      retryQueue: [],       // 이번 세션에서 틀린 문제 → 세션 끝에서 즉시 재출제!
      inRetryPhase: false,
      index: 0,
      firstTryTotal: questions.length,
      firstTryCorrect: 0,
      answered: false,
      showChoicesHint: false
    };

    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    if (!activeQuiz) return;

    // 현재 큐가 끝났는데 오답 재도전 큐가 남아있으면 듀오링고식 재도전 라운드 시작!
    if (activeQuiz.index >= activeQuiz.queue.length) {
      if (activeQuiz.retryQueue.length > 0) {
        activeQuiz.queue = [...activeQuiz.retryQueue];
        activeQuiz.retryQueue = [];
        activeQuiz.index = 0;
        activeQuiz.inRetryPhase = true;
        activeQuiz.answered = false;
        activeQuiz.showChoicesHint = false;
        showToast("🔁 방금 틀린 문제를 다시 풀어 완전 정복해 보세요!");
      } else {
        finishQuizSession();
        return;
      }
    }

    const q = activeQuiz.queue[activeQuiz.index];
    const pct = Math.round((activeQuiz.index / activeQuiz.queue.length) * 100);
    const modeLabel = activeQuiz.inRetryPhase
      ? "🔁 오답 즉시 재도전 라운드"
      : activeQuiz.mode === "daily" ? "⚽ 데일리 훈련"
      : activeQuiz.mode === "exam" ? "🏆 9급 기출 매치"
      : activeQuiz.mode === "wrong" ? "🩹 오답 클리닉"
      : activeQuiz.mode === "condition" ? "⚡ 컨디션 회복 훈련"
      : "📘 챕터 집중 훈련";

    let badges = `<span class="badge ${activeQuiz.inRetryPhase ? "badge-rose" : "badge-green"}">${modeLabel}</span>`;
    if (q.isExam) badges += `<span class="badge badge-blue">🏛️ ${q.examTag || "9급 기출유형"}</span>`;
    if (q.isReviewRetry) badges += `<span class="badge badge-amber">🔁 누적 오답 반복출제</span>`;
    if (q.type === "calc") badges += `<span class="badge badge-purple">🧮 직접 계산</span>`;

    let interactionHtml = "";
    if (q.type === "ox") {
      interactionHtml = `
        <div class="ox-grid">
          <button class="choice-btn ox-btn" id="opt_O" onclick="window.ELECTRO_APP.submitAnswer('O')">⭕ O</button>
          <button class="choice-btn ox-btn" id="opt_X" onclick="window.ELECTRO_APP.submitAnswer('X')">❌ X</button>
        </div>
      `;
    } else if (q.type === "mcq") {
      interactionHtml = q.options.map((opt, idx) => `
        <button class="choice-btn" id="opt_${idx}" onclick="window.ELECTRO_APP.submitAnswer(${idx})">
          ${idx + 1}. ${opt}
        </button>
      `).join("");
    } else if (q.type === "calc") {
      interactionHtml = `
        <div class="calc-input-row">
          <input id="calcInput" type="number" step="any" placeholder="정답 숫자를 입력하세요" onkeydown="if(event.key==='Enter') window.ELECTRO_APP.submitCalcInput()" />
          <span class="calc-unit">${q.unit}</span>
          <button class="btn btn-primary" onclick="window.ELECTRO_APP.submitCalcInput()">확인</button>
        </div>
        <div style="text-align:right; margin-bottom:8px;">
          <button class="btn btn-ghost btn-sm" id="btnToggleHint" onclick="window.ELECTRO_APP.toggleCalcChoices()">💡 객관식 보기(4지선다)로 풀기</button>
        </div>
        <div id="calcChoicesWrap" style="display:none;">
          ${q.choices.options.map((opt, idx) => `
            <button class="choice-btn" id="opt_${idx}" onclick="window.ELECTRO_APP.submitCalcChoice(${idx})">
              ${idx + 1}. ${opt}
            </button>
          `).join("")}
        </div>
      `;
    }

    openModal(`
      <div class="quiz-header">
        <button class="btn btn-ghost btn-sm" onclick="window.ELECTRO_APP.closeModal()">✕ 나가기</button>
        <div class="quiz-progress"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>
        <span style="font-size:12px; font-weight:800; color:var(--muted);">${activeQuiz.index + 1} / ${activeQuiz.queue.length}</span>
      </div>
      <div class="quiz-badges">${badges}</div>
      ${q.svg ? `<div class="circuit-wrap">${q.svg}</div>` : ""}
      <div class="quiz-question">${q.question}</div>
      <div id="quizInteraction">${interactionHtml}</div>
      <div id="quizFeedback"></div>
    `);

    if (q.type === "calc") {
      setTimeout(() => {
        const inp = document.getElementById("calcInput");
        if (inp) inp.focus();
      }, 60);
    }
  }

  function evaluateAnswer(isCorrect, userPickedBtnId, correctBtnId) {
    if (!activeQuiz || activeQuiz.answered) return;
    activeQuiz.answered = true;

    const q = activeQuiz.queue[activeQuiz.index];
    const wKey = window.QUIZ_ENGINE.getWrongKey(q);

    // 버튼 비활성화 & 색칠
    document.querySelectorAll("#quizInteraction button, #quizInteraction input").forEach(el => el.disabled = true);
    if (correctBtnId) {
      const cBtn = document.getElementById(correctBtnId);
      if (cBtn) cBtn.classList.add("correct");
    }
    if (!isCorrect && userPickedBtnId) {
      const uBtn = document.getElementById(userPickedBtnId);
      if (uBtn) uBtn.classList.add("wrong");
    }

    if (!activeQuiz.inRetryPhase) {
      state.totalSolved += 1;
      if (isCorrect) {
        state.totalCorrect += 1;
        activeQuiz.firstTryCorrect += 1;
      }
    }

    // 오답노트 SRS 갱신
    if (isCorrect) {
      if (state.wrongBank[wKey] && state.wrongBank[wKey].streakToClear > 0) {
        state.wrongBank[wKey].streakToClear -= 1;
        if (state.wrongBank[wKey].streakToClear <= 0) {
          showToast("🎉 오답노트 문제 완전 정복 완료!");
        }
      }
    } else {
      // 틀렸을 때: 하트 감소 (클리닉/재도전 제외) + 오답 큐 등록 + 세션 내 즉시 재출제 예약!
      if (!activeQuiz.inRetryPhase && activeQuiz.mode !== "wrong" && state.hearts > 0) {
        state.hearts -= 1;
      }
      const prev = state.wrongBank[wKey];
      state.wrongBank[wKey] = {
        key: wKey,
        templateId: q.templateId || null,
        chapterId: q.chapterId,
        lectureNo: q.lectureNo || 2,
        question: q.question,
        explanation: q.explanation,
        streakToClear: 2, // 2회 연속 맞혀야 완전 졸업!
        wrongCount: (prev ? prev.wrongCount : 0) + 1
      };
      // 세션 끝에서 다시 풀도록 예약 (중복 방지)
      if (!activeQuiz.retryQueue.some(item => window.QUIZ_ENGINE.getWrongKey(item) === wKey)) {
        activeQuiz.retryQueue.push({ ...q });
      }
    }

    saveState();
    renderHud();

    const answerText = q.type === "calc"
      ? `${q.answer} ${q.unit}`
      : q.type === "ox" ? q.answer : q.options[q.answer];

    const fb = document.getElementById("quizFeedback");
    fb.innerHTML = `
      <div class="feedback-box ${isCorrect ? "ok" : "bad"}">
        <div style="font-weight:900; font-size:15px; margin-bottom:6px;">
          ${isCorrect ? "✅ 정답입니다! 나이스 슛! ⚽" : `❌ 아쉬워요! 정답은 [ ${answerText} ] 입니다.`}
        </div>
        <div>💡 <strong>해설:</strong> ${q.explanation}</div>
        ${!isCorrect ? `<div style="margin-top:6px; font-size:12px; color:#fda4af;">🔁 이 문제는 세션 마지막에 다시 한 번 출제되며, 오답노트에 등록되었습니다.</div>` : ""}
        <div style="margin-top:12px; text-align:right;">
          <button class="btn ${isCorrect ? "btn-primary" : "btn-rose"}" onclick="window.ELECTRO_APP.nextQuestion()">다음 문제 →</button>
        </div>
      </div>
    `;
  }

  function finishQuizSession() {
    const mode = activeQuiz.mode;
    const acc = Math.round((activeQuiz.firstTryCorrect / Math.max(1, activeQuiz.firstTryTotal)) * 100);
    let rewardCoins = 0;
    let rewardTickets = 0;
    let bonusMsg = "";

    const today = todayStr();
    const isFirstDailyToday = mode === "daily" && state.dailyDoneDate !== today;

    if (mode === "daily") {
      touchStudyActivity(true);
      rewardCoins = isFirstDailyToday ? 120 : 60;
      rewardTickets = isFirstDailyToday ? 1 : 0;
      if (isFirstDailyToday && state.streak > 0 && state.streak % 7 === 0) {
        rewardTickets += 1;
        bonusMsg = "🔥 7일 연속 스트릭 보너스! 추가 티켓 +1장!";
      }
    } else if (mode === "exam") {
      touchStudyActivity(false);
      rewardCoins = 100 + Math.round(acc * 0.6);
      if (acc >= 80) {
        rewardTickets = 1;
        bonusMsg = "🏆 9급 기출 80% 이상 고득점 보너스! 스카우트 티켓 +1장!";
      }
    } else if (mode === "wrong") {
      touchStudyActivity(false);
      state.hearts = state.maxHearts;
      rewardCoins = 80;
      bonusMsg = "❤️ 오답 클리닉 완료! 하트가 5/5로 완전 회복되었습니다!";
    } else if (mode === "condition") {
      touchStudyActivity(false);
      rewardCoins = 50;
      bonusMsg = "⚡ 팀 전체 컨디션이 최상(↑)으로 회복되었습니다!";
    } else if (mode === "chapter") {
      touchStudyActivity(false);
      const cid = activeQuiz.chapterId;
      const prev = state.chapterProgress[cid] || { cleared: 0, correct: 0, total: 0 };
      prev.cleared += 1;
      prev.correct += activeQuiz.firstTryCorrect;
      prev.total += activeQuiz.firstTryTotal;
      state.chapterProgress[cid] = prev;
      rewardCoins = 85;
      if (prev.cleared === 1) {
        rewardTickets = 1;
        bonusMsg = "🎁 챕터 최초 클리어 보상! 스카우트 티켓 +1장!";
      }
    }

    state.coins += rewardCoins;
    state.tickets += rewardTickets;
    saveState();
    renderAll();

    openModal(`
      <div style="text-align:center; padding:8px 4px;">
        <div style="font-size:46px; margin-bottom:6px;">${acc >= 80 ? "🏆" : "⚽"}</div>
        <h2 style="margin:0 0 6px;">훈련 완료!</h2>
        <p style="color:var(--muted); margin:0 0 16px;">첫 시도 정답률 <strong>${acc}%</strong> (${activeQuiz.firstTryCorrect}/${activeQuiz.firstTryTotal}) · 틀린 문제까지 모두 정복했습니다!</p>
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
          <span class="stat-pill coins">🪙 +${rewardCoins} 코인</span>
          ${rewardTickets > 0 ? `<span class="stat-pill tickets">🎟️ +${rewardTickets} 스카우트 티켓</span>` : ""}
          <span class="stat-pill streak active">🔥 ${state.streak}일 연속</span>
        </div>
        ${bonusMsg ? `<div class="feedback-box ok" style="margin-bottom:14px; font-weight:700;">${bonusMsg}</div>` : ""}
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
          ${state.tickets > 0 || state.coins >= 100
            ? `<button class="btn btn-amber" onclick="window.ELECTRO_APP.goToScout()">🎴 지금 선수 영입하러 가기</button>`
            : ""}
          <button class="btn btn-primary" onclick="window.ELECTRO_APP.closeModal()">확인</button>
        </div>
      </div>
    `);
  }

  // ============================================================
  // 가챠(선수 영입) & 스쿼드 배치 로직
  // ============================================================
  function rollRarity(odds) {
    const r = Math.random() * 100;
    let acc = 0;
    for (const [rarity, prob] of odds) {
      acc += prob;
      if (r <= acc) return rarity;
    }
    return odds[odds.length - 1][0];
  }

  // 선수 1명 추첨 및 보유/강화 반영 헬퍼
  function drawOnePlayer(pool, odds) {
    const rarity = rollRarity(odds);
    let tierPool = pool.filter(p => p.rarity === rarity);
    if (tierPool.length === 0) tierPool = pool;
    const picked = tierPool[Math.floor(Math.random() * tierPool.length)];

    const existed = state.ownedPlayers[picked.id];
    let statusMsg = "🎉 신규 선수 합류!";
    let isNew = true;
    if (existed) {
      isNew = false;
      existed.count += 1;
      if (existed.level < 5) {
        existed.level += 1;
        statusMsg = `🔥 중복 영입! 강화 성공 (+${existed.level}강, OVR +1)!`;
      } else {
        state.coins += 60;
        statusMsg = "💎 이미 +5강 MAX 선수! 이적 보상 +60 코인 환급!";
      }
    } else {
      state.ownedPlayers[picked.id] = { level: 1, count: 1 };
      autoPlaceIfEmpty(picked);
    }
    return { picked, statusMsg, isNew };
  }

  function renderSingleReveal(picked, statusMsg) {
    const ovr = getPlayerOvr(picked.id);
    const level = state.ownedPlayers[picked.id].level;
    const photo = getPlayerPhoto(picked);
    const fallback = getFallbackAvatar(picked);
    const lg = getLeagueInfo(picked.league);
    const rarityTitle = {
      ICON: "👑 ICON LEGEND WALKOUT!",
      WC:   "🌟 WORLD CLASS WALKOUT!",
      GOLD: "✨ GOLD STAR!",
      RARE: "⚽ RARE PLAYER"
    }[picked.rarity];

    openModal(`
      <div class="walkout-stage">
        <div class="badge ${picked.rarity === "ICON" ? "badge-amber" : picked.rarity === "WC" ? "badge-blue" : "badge-green"}" style="margin:0 auto 8px;">${rarityTitle}</div>
        <div class="pack-reveal-card rarity-${picked.rarity}">
          <div style="width:100%; display:flex; justify-content:space-between; align-items:center; font-weight:900;">
            <div style="text-align:left;">
              <div style="font-size:34px; line-height:1;">${ovr}</div>
              <div style="font-size:14px;">${picked.pos}</div>
            </div>
            <div style="text-align:right; font-size:12px;">
              <div>${lg.badge} ${lg.short}</div>
              <div style="opacity:0.85;">+${level}강</div>
            </div>
          </div>
          <div class="reveal-photo-wrap">
            <img class="reveal-photo" src="${photo}" alt="${picked.name}" onerror="this.onerror=null;this.src='${fallback}'" />
            <div class="reveal-flag-badge">${picked.nation}</div>
          </div>
          <div>
            <div style="font-size:20px; font-weight:900; letter-spacing:-0.3px;">${picked.name}</div>
            <div style="font-size:11px; font-weight:700; opacity:0.85;">${picked.eng} · ${picked.club}</div>
          </div>
        </div>
        <p style="font-weight:800; color:#fde68a; margin:10px 0 16px;">${statusMsg}</p>
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="window.ELECTRO_APP.goToSquad()">🏟️ 베스트 11 확인</button>
          <button class="btn btn-ghost" onclick="window.ELECTRO_APP.closeModal()">닫기</button>
        </div>
      </div>
    `);
  }

  function openPack(packType, filterValue) {
    let odds;
    let pool = window.ELECTRO_DATA.players;

    if (packType === "ticket") {
      if (state.tickets < 1) return showToast("🎟️ 스카우트 티켓이 부족합니다!");
      state.tickets -= 1;
      odds = [["ICON", 5], ["WC", 15], ["GOLD", 34], ["RARE", 46]];
    } else if (packType === "coin") {
      if (state.coins < 100) return showToast("🪙 코인이 부족합니다!");
      state.coins -= 100;
      odds = [["ICON", 5], ["WC", 15], ["GOLD", 34], ["RARE", 46]];
    } else if (packType === "league") {
      if (state.coins < 150) return showToast("🪙 코인이 부족합니다! (150코인 필요)");
      state.coins -= 150;
      pool = pool.filter(p => p.league === filterValue);
      odds = [["WC", 22], ["GOLD", 48], ["RARE", 30]];
    } else if (packType === "position") {
      if (state.coins < 160) return showToast("🪙 코인이 부족합니다! (160코인 필요)");
      state.coins -= 160;
      if (filterValue === "FW") pool = pool.filter(p => p.role === "FW");
      else if (filterValue === "MF") pool = pool.filter(p => p.role === "MF");
      else if (filterValue === "DEFGK") pool = pool.filter(p => p.role === "DF" || p.role === "GK");
      odds = [["ICON", 7], ["WC", 21], ["GOLD", 42], ["RARE", 30]];
    } else if (packType === "legend") {
      if (state.coins < 280) return showToast("🪙 코인이 부족합니다! (280코인 필요)");
      state.coins -= 280;
      odds = [["ICON", 25], ["WC", 45], ["GOLD", 30]];
    }

    const { picked, statusMsg } = drawOnePlayer(pool, odds);
    saveState();
    renderAll();

    // 1단계 워크아웃 드라마 티저 → 0.7초 후 실제 선수 사진 공개!
    const lg = getLeagueInfo(picked.league);
    const tierHint = picked.rarity === "ICON" ? "👑 찬란한 황금빛 아우라... ICON 레전드 등장!!"
      : picked.rarity === "WC" ? "🌟 푸른 섬광! 월드클래스 스타 등장!"
      : "⚡ 스카우트 리포트 도착! 선수가 입장합니다...";

    openModal(`
      <div class="walkout-stage" style="cursor:pointer;" onclick="window.ELECTRO_APP.skipWalkout()">
        <div class="walkout-teaser">
          <div style="font-size:13px; font-weight:800; color:#fde68a; margin-bottom:14px;">${tierHint}</div>
          <div style="font-size:52px; margin-bottom:8px;">${picked.nation}</div>
          <div style="font-size:22px; font-weight:900; letter-spacing:1px;">${picked.pos} · ${lg.badge} ${lg.name}</div>
          <div style="font-size:13px; color:var(--muted); margin-top:8px;">${picked.club}</div>
          <div style="font-size:11px; color:var(--sky); margin-top:16px;">클릭하면 바로 공개됩니다</div>
        </div>
      </div>
    `);

    window.ELECTRO_APP._pendingReveal = () => renderSingleReveal(picked, statusMsg);
    clearTimeout(walkoutTimer);
    walkoutTimer = setTimeout(() => {
      if (window.ELECTRO_APP._pendingReveal) {
        const fn = window.ELECTRO_APP._pendingReveal;
        window.ELECTRO_APP._pendingReveal = null;
        fn();
      }
    }, 750);
  }

  // 5연속 뽑기 (450코인, GOLD 이상 1명 확정!)
  function openMultiPack5() {
    if (state.coins < 450) return showToast("🪙 5연뽑에는 450코인이 필요합니다!");
    state.coins -= 450;

    const pool = window.ELECTRO_DATA.players;
    const results = [];
    for (let i = 0; i < 4; i++) {
      results.push(drawOnePlayer(pool, [["ICON", 6], ["WC", 16], ["GOLD", 36], ["RARE", 42]]));
    }
    // 5번째 슬롯은 GOLD 이상 확정!
    results.push(drawOnePlayer(pool, [["ICON", 12], ["WC", 33], ["GOLD", 55]]));

    saveState();
    renderAll();

    const rankScore = { ICON: 4, WC: 3, GOLD: 2, RARE: 1 };
    const best = [...results].sort((a, b) => (rankScore[b.picked.rarity] - rankScore[a.picked.rarity]) || (b.picked.ovr - a.picked.ovr))[0];
    const bestPhoto = getPlayerPhoto(best.picked);
    const bestFallback = getFallbackAvatar(best.picked);

    const cardsHtml = results.map(({ picked, isNew }) => {
      const ovr = getPlayerOvr(picked.id);
      const photo = getPlayerPhoto(picked);
      const fallback = getFallbackAvatar(picked);
      return `
        <div class="slot-card rarity-${picked.rarity}" style="width:100%; min-height:142px; cursor:default;">
          <div class="slot-top">
            <span class="slot-ovr" style="font-size:16px;">${ovr}</span>
            <span>${picked.nation} ${picked.pos}</span>
          </div>
          <img class="player-avatar" src="${photo}" alt="${picked.name}" onerror="this.onerror=null;this.src='${fallback}'" />
          <div class="slot-name">${picked.name}</div>
          <div class="slot-club">${isNew ? "🆕 NEW" : "🔥 강화+1"}</div>
        </div>
      `;
    }).join("");

    openModal(`
      <div style="text-align:center;">
        <span class="badge badge-amber" style="margin:0 auto 6px;">✨ 5연속 스카우트 결과!</span>
        <h2 style="margin:4px 0 8px;">최고 영입: ${best.picked.nation} ${best.picked.name} (${best.picked.rarity})</h2>
        <div style="display:flex; justify-content:center; margin-bottom:8px;">
          <div class="reveal-photo-wrap" style="width:104px; height:104px;">
            <img class="reveal-photo" src="${bestPhoto}" alt="${best.picked.name}" onerror="this.onerror=null;this.src='${bestFallback}'" />
            <div class="reveal-flag-badge">${best.picked.nation}</div>
          </div>
        </div>
        <div class="multi-reveal-grid">${cardsHtml}</div>
        <div style="display:flex; gap:10px; justify-content:center; margin-top:12px;">
          <button class="btn btn-primary" onclick="window.ELECTRO_APP.goToSquad()">🏟️ 베스트 11 확인</button>
          <button class="btn btn-ghost" onclick="window.ELECTRO_APP.closeModal()">닫기</button>
        </div>
      </div>
    `);
  }

  // 빈 해당 포지션 슬롯이 있으면 자동 선발 배치
  function autoPlaceIfEmpty(player) {
    const matchingSlots = window.ELECTRO_DATA.formation433.filter(s => s.label === player.pos);
    for (const s of matchingSlots) {
      if (!state.squad[s.slotId]) {
        state.squad[s.slotId] = player.id;
        return true;
      }
    }
    return false;
  }

  function autoFillBestSquad() {
    const slots = window.ELECTRO_DATA.formation433;
    const used = new Set();
    for (const s of slots) state.squad[s.slotId] = null;

    // 포지션 일치하는 최고 OVR 선수 배치
    for (const s of slots) {
      const candidates = Object.keys(state.ownedPlayers)
        .map(id => window.ELECTRO_DATA.players.find(p => p.id === id))
        .filter(p => p && p.pos === s.label && !used.has(p.id))
        .sort((a, b) => getPlayerOvr(b.id) - getPlayerOvr(a.id));

      if (candidates.length > 0) {
        state.squad[s.slotId] = candidates[0].id;
        used.add(candidates[0].id);
      }
    }
    saveState();
    renderAll();
    showToast("✨ 보유 선수 중 최고 OVR 베스트 11로 자동 배치했습니다!");
  }

  function openSwapModal(slotId) {
    const slot = window.ELECTRO_DATA.formation433.find(s => s.slotId === slotId);
    if (!slot) return;

    const candidates = Object.keys(state.ownedPlayers)
      .map(id => window.ELECTRO_DATA.players.find(p => p.id === id))
      .filter(p => p && p.pos === slot.label)
      .sort((a, b) => getPlayerOvr(b.id) - getPlayerOvr(a.id));

    if (candidates.length === 0) {
      openModal(`
        <h3 style="margin-top:0;">${slot.label} (${slot.name}) 빈 포지션</h3>
        <p style="color:var(--muted); font-size:14px;">아직 보유한 <strong>${slot.label}</strong> 선수가 없습니다. 오늘의 훈련을 완료하고 스카우트 팩에서 영입해 보세요!</p>
        <div style="display:flex; gap:8px; margin-top:14px;">
          <button class="btn btn-amber" onclick="window.ELECTRO_APP.goToScout()">🎴 선수 영입 가기</button>
          <button class="btn btn-ghost" onclick="window.ELECTRO_APP.closeModal()">닫기</button>
        </div>
      `);
      return;
    }

    const listHtml = candidates.map(p => {
      const ovr = getPlayerOvr(p.id);
      const lvl = state.ownedPlayers[p.id].level;
      const isHere = state.squad[slotId] === p.id;
      return `
        <button class="choice-btn ${isHere ? "correct" : ""}" onclick="window.ELECTRO_APP.assignSlot('${slotId}', '${p.id}')">
          ${p.nation} <strong>${p.name}</strong> (${p.rarity} · OVR ${ovr} · +${lvl}강) ${isHere ? "✅ 현재 선발" : ""}
        </button>
      `;
    }).join("");

    openModal(`
      <h3 style="margin-top:0;">🔄 ${slot.label} (${slot.name}) 선수 선택</h3>
      <div>${listHtml}</div>
      <div style="text-align:right; margin-top:10px;">
        <button class="btn btn-ghost btn-sm" onclick="window.ELECTRO_APP.closeModal()">닫기</button>
      </div>
    `);
  }

  function switchTab(tabName) {
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tabName));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === `tab-${tabName}`));
    renderAll();
  }

  // ============================================================
  // 외부 호출 API (HTML onclick 연결)
  // ============================================================
  window.ELECTRO_APP = {
    closeModal,
    startChapterQuiz(cid) { startQuiz("chapter", cid); },
    startWrongClinic() { closeModal(); startQuiz("wrong"); },
    refillHeartsFree() { closeModal(); },
    openConceptModal(cid) {
      let found = null;
      for (const p of window.ELECTRO_DATA.parts) {
        const c = p.chapters.find(x => x.id === cid);
        if (c) found = c;
      }
      if (!found) return;
      openModal(`
        <span class="badge badge-blue">${found.code}</span>
        <h2 style="margin:8px 0 4px;">${found.title}</h2>
        <p style="color:var(--muted); font-size:13px; margin:0 0 12px;">${found.desc}</p>
        <ul class="formula-list">
          ${found.formulas.map(f => `<li>${f}</li>`).join("")}
        </ul>
        <div style="display:flex; gap:10px; margin-top:16px;">
          <button class="btn btn-primary" style="flex:1;" onclick="window.ELECTRO_APP.startChapterQuiz('${found.id}')">⚡ 개념 봤으니 바로 퀴즈 풀기</button>
          <button class="btn btn-ghost" onclick="window.ELECTRO_APP.closeModal()">닫기</button>
        </div>
      `);
    },
    submitAnswer(val) {
      if (!activeQuiz) return;
      const q = activeQuiz.queue[activeQuiz.index];
      const isCorrect = val === q.answer;
      const uId = `opt_${val}`;
      const cId = `opt_${q.answer}`;
      evaluateAnswer(isCorrect, uId, cId);
    },
    submitCalcInput() {
      if (!activeQuiz) return;
      const q = activeQuiz.queue[activeQuiz.index];
      const raw = document.getElementById("calcInput").value.trim();
      if (raw === "") {
        showToast("숫자를 입력하거나 아래 객관식 보기를 열어주세요!");
        return;
      }
      const num = parseFloat(raw);
      const tol = Math.max(0.05, Math.abs(q.answer) * 0.02);
      const isCorrect = !isNaN(num) && Math.abs(num - q.answer) <= tol;
      evaluateAnswer(isCorrect, null, null);
    },
    toggleCalcChoices() {
      const wrap = document.getElementById("calcChoicesWrap");
      const btn = document.getElementById("btnToggleHint");
      if (wrap) {
        wrap.style.display = "block";
        if (btn) btn.style.display = "none";
      }
    },
    submitCalcChoice(idx) {
      if (!activeQuiz) return;
      const q = activeQuiz.queue[activeQuiz.index];
      const isCorrect = idx === q.choices.answerIndex;
      evaluateAnswer(isCorrect, `opt_${idx}`, `opt_${q.choices.answerIndex}`);
    },
    nextQuestion() {
      if (!activeQuiz) return;
      activeQuiz.index += 1;
      activeQuiz.answered = false;
      renderQuizQuestion();
    },
    openSwapModal,
    assignSlot(slotId, playerId) {
      // 이미 다른 같은 포지션 슬롯에 있으면 위치 교환
      const prevSlot = Object.keys(state.squad).find(k => state.squad[k] === playerId);
      const displaced = state.squad[slotId];
      state.squad[slotId] = playerId;
      if (prevSlot && prevSlot !== slotId) {
        state.squad[prevSlot] = displaced || null;
      }
      saveState();
      closeModal();
      renderAll();
      showToast("🏟️ 선발 라인업이 변경되었습니다!");
    },
    quickPlacePlayer(playerId) {
      const p = window.ELECTRO_DATA.players.find(x => x.id === playerId);
      if (!p) return;
      const matchingSlots = window.ELECTRO_DATA.formation433.filter(s => s.label === p.pos);
      if (matchingSlots.length === 0) return;
      const target = matchingSlots.find(s => !state.squad[s.slotId]) || matchingSlots[0];
      this.assignSlot(target.slotId, playerId);
    },
    goToScout() { closeModal(); switchTab("scout"); },
    goToSquad() { closeModal(); switchTab("squad"); },
    setLeagueFilter(lgId) {
      selectedLeagueFilter = lgId;
      renderScoutTab();
    },
    skipWalkout() {
      clearTimeout(walkoutTimer);
      if (this._pendingReveal) {
        const fn = this._pendingReveal;
        this._pendingReveal = null;
        fn();
      }
    }
  };

  // ============================================================
  // 이벤트 바인딩 초기화
  // ============================================================
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("lectureSelect").addEventListener("change", (e) => {
    state.currentLecture = Number(e.target.value);
    saveState();
    renderAll();
    showToast(`📚 내 진도를 ${state.currentLecture}강까지로 설정했습니다!`);
  });

  document.getElementById("btnStartDaily").addEventListener("click", () => startQuiz("daily"));
  document.getElementById("btnStartExam").addEventListener("click", () => startQuiz("exam"));
  document.getElementById("btnStartClinic").addEventListener("click", () => startQuiz("wrong"));
  document.getElementById("btnNotesClinic").addEventListener("click", () => startQuiz("wrong"));
  document.getElementById("btnCondRecover").addEventListener("click", () => startQuiz("condition"));
  document.getElementById("btnAutoSquad").addEventListener("click", autoFillBestSquad);

  document.getElementById("btnPackTicket").addEventListener("click", () => openPack("ticket"));
  document.getElementById("btnPackCoin").addEventListener("click", () => openPack("coin"));
  document.getElementById("btnPackMulti5").addEventListener("click", openMultiPack5);
  document.getElementById("btnPackLegend").addEventListener("click", () => openPack("legend"));
  document.querySelectorAll(".pos-pack-btn").forEach(btn => {
    btn.addEventListener("click", () => openPack("position", btn.dataset.role));
  });
  document.querySelectorAll(".league-pack-btn").forEach(btn => {
    btn.addEventListener("click", () => openPack("league", btn.dataset.league));
  });
  document.getElementById("btnToggleDex").addEventListener("click", () => {
    showFullDex = !showFullDex;
    renderScoutTab();
  });

  // 백업 / 복원 / 초기화
  document.getElementById("btnExportData").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `electro-fc-backup-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("💾 백업 파일이 다운로드되었습니다!");
  });

  document.getElementById("inputImportData").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = { ...defaultState(), ...parsed };
        saveState();
        renderAll();
        showToast("✅ 백업 데이터를 성공적으로 복원했습니다!");
      } catch {
        showToast("❌ 올바른 백업 JSON 파일이 아닙니다.");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("btnResetData").addEventListener("click", () => {
    if (confirm("정말 모든 학습 기록과 선수단을 초기화할까요?")) {
      state = defaultState();
      saveState();
      renderAll();
      showToast("🗑️ 데이터가 초기화되었습니다.");
    }
  });

  // 모달 바깥 클릭 닫기 (퀴즈 중 오클릭 방지를 위해 퀴즈 아닐 때만)
  document.getElementById("modalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "modalBackdrop" && !activeQuiz) closeModal();
  });

  // PWA 원클릭 설치 버튼 (Android Chrome beforeinstallprompt 연동)
  let deferredInstallPrompt = null;
  const installBtn = document.getElementById("btnInstallPwa");
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installBtn) installBtn.style.display = "inline-flex";
  });

  if (installBtn) {
    installBtn.addEventListener("click", async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      if (outcome === "accepted") {
        showToast("📲 일렉트로 FC 앱 설치가 시작되었습니다!");
        installBtn.style.display = "none";
      }
      deferredInstallPrompt = null;
    });
  }

  window.addEventListener("appinstalled", () => {
    if (installBtn) installBtn.style.display = "none";
    showToast("✅ 일렉트로 FC 앱 설치 완료!");
  });

  renderAll();
})();
