// ============================================================
// 일렉트로 FC (Electro FC) - 동적 계산 문제 & SVG 회로도 엔진
// ============================================================

window.QUIZ_ENGINE = (function () {
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  // 계산 문제용 4지선다 오답 보기 자동 생성
  function makeNumericChoices(answer, unit) {
    const set = new Set([answer]);
    const candidates = [
      round2(answer * 2),
      round2(answer / 2),
      round2(answer + 2),
      round2(answer + 4),
      round2(Math.max(0.5, answer - 2)),
      round2(answer * 1.5),
      round2(answer * 0.75),
      round2(answer + 5),
      round2(answer * 3)
    ];
    for (const c of candidates) {
      if (set.size >= 4) break;
      if (c > 0 && Math.abs(c - answer) > 0.05) set.add(c);
    }
    let fallback = 1;
    while (set.size < 4) {
      if (!set.has(answer + fallback)) set.add(round2(answer + fallback));
      fallback++;
    }
    const list = Array.from(set).sort(() => Math.random() - 0.5);
    return {
      options: list.map(v => `${v} ${unit}`),
      answerIndex: list.indexOf(answer)
    };
  }

  // ============================================================
  // SVG 회로도 생성기 (시각적 직관 극대화)
  // ============================================================
  const SVG = {
    seriesResistors(V, R1, R2) {
      return `
        <svg viewBox="0 0 340 165" class="circuit-svg" aria-label="직렬 저항 회로도">
          <rect x="0" y="0" width="340" height="165" rx="12" fill="#0f172a"/>
          <!-- 전선 -->
          <polyline points="60,130 60,40 120,40" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
          <line x1="180" y1="40" x2="220" y2="40" stroke="#94a3b8" stroke-width="2.5"/>
          <polyline points="280,40 300,40 300,130 60,130" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
          <!-- 전압원 -->
          <circle cx="60" cy="85" r="20" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
          <text x="60" y="79" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="bold">+</text>
          <text x="60" y="97" text-anchor="middle" fill="#94a3b8" font-size="13" font-weight="bold">−</text>
          <text x="26" y="90" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">${V}V</text>
          <!-- R1 -->
          <rect x="120" y="28" width="60" height="24" rx="4" fill="#1e293b" stroke="#10b981" stroke-width="2.5"/>
          <text x="150" y="44" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">R₁=${R1}Ω</text>
          <!-- R2 -->
          <rect x="220" y="28" width="60" height="24" rx="4" fill="#1e293b" stroke="#f59e0b" stroke-width="2.5"/>
          <text x="250" y="44" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">R₂=${R2}Ω</text>
          <!-- 전류 화살표 -->
          <text x="195" y="120" text-anchor="middle" fill="#64748b" font-size="11">직렬 연결 (Series)</text>
        </svg>`;
    },

    parallelResistors(I_or_V, R1, R2, isCurrentSource) {
      const sourceLabel = isCurrentSource ? `${I_or_V}A` : `${I_or_V}V`;
      const sourceInner = isCurrentSource
        ? `<line x1="60" y1="97" x2="60" y2="73" stroke="#38bdf8" stroke-width="2.5"/><polygon points="60,69 55,77 65,77" fill="#38bdf8"/>`
        : `<text x="60" y="79" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="bold">+</text><text x="60" y="97" text-anchor="middle" fill="#94a3b8" font-size="13" font-weight="bold">−</text>`;
      return `
        <svg viewBox="0 0 340 175" class="circuit-svg" aria-label="병렬 저항 회로도">
          <rect x="0" y="0" width="340" height="175" rx="12" fill="#0f172a"/>
          <!-- 상/하단 모선 -->
          <line x1="60" y1="35" x2="270" y2="35" stroke="#94a3b8" stroke-width="2.5"/>
          <line x1="60" y1="140" x2="270" y2="140" stroke="#94a3b8" stroke-width="2.5"/>
          <line x1="60" y1="35" x2="60" y2="140" stroke="#94a3b8" stroke-width="2.5"/>
          <!-- 전원 -->
          <circle cx="60" cy="87" r="20" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
          ${sourceInner}
          <text x="25" y="92" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">${sourceLabel}</text>
          <!-- R1 가지 -->
          <line x1="165" y1="35" x2="165" y2="62" stroke="#94a3b8" stroke-width="2.5"/>
          <rect x="137" y="62" width="56" height="50" rx="4" fill="#1e293b" stroke="#10b981" stroke-width="2.5"/>
          <text x="165" y="83" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">R₁</text>
          <text x="165" y="100" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">${R1}Ω</text>
          <line x1="165" y1="112" x2="165" y2="140" stroke="#94a3b8" stroke-width="2.5"/>
          <!-- R2 가지 -->
          <line x1="270" y1="35" x2="270" y2="62" stroke="#94a3b8" stroke-width="2.5"/>
          <rect x="242" y="62" width="56" height="50" rx="4" fill="#1e293b" stroke="#f59e0b" stroke-width="2.5"/>
          <text x="270" y="83" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">R₂</text>
          <text x="270" y="100" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">${R2}Ω</text>
          <line x1="270" y1="112" x2="270" y2="140" stroke="#94a3b8" stroke-width="2.5"/>
          <!-- 마디 점 -->
          <circle cx="165" cy="35" r="3.5" fill="#38bdf8"/>
          <circle cx="165" cy="140" r="3.5" fill="#38bdf8"/>
        </svg>`;
    },

    mixedResistors(R1, R2, R3) {
      return `
        <svg viewBox="0 0 340 175" class="circuit-svg" aria-label="직병렬 혼합 회로도">
          <rect x="0" y="0" width="340" height="175" rx="12" fill="#0f172a"/>
          <!-- 입력 단자 a, b -->
          <circle cx="30" cy="50" r="4" fill="#38bdf8"/>
          <text x="20" y="45" fill="#38bdf8" font-size="12" font-weight="bold">a</text>
          <circle cx="30" cy="135" r="4" fill="#38bdf8"/>
          <text x="20" y="142" fill="#38bdf8" font-size="12" font-weight="bold">b</text>
          <!-- R1 직렬 -->
          <line x1="34" y1="50" x2="72" y2="50" stroke="#94a3b8" stroke-width="2.5"/>
          <rect x="72" y="38" width="58" height="24" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
          <text x="101" y="54" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">${R1}Ω</text>
          <line x1="130" y1="50" x2="275" y2="50" stroke="#94a3b8" stroke-width="2.5"/>
          <line x1="34" y1="135" x2="275" y2="135" stroke="#94a3b8" stroke-width="2.5"/>
          <!-- R2 병렬 -->
          <line x1="185" y1="50" x2="185" y2="72" stroke="#94a3b8" stroke-width="2.5"/>
          <rect x="160" y="72" width="50" height="40" rx="4" fill="#1e293b" stroke="#10b981" stroke-width="2.5"/>
          <text x="185" y="96" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">${R2}Ω</text>
          <line x1="185" y1="112" x2="185" y2="135" stroke="#94a3b8" stroke-width="2.5"/>
          <!-- R3 병렬 -->
          <line x1="275" y1="50" x2="275" y2="72" stroke="#94a3b8" stroke-width="2.5"/>
          <rect x="250" y="72" width="50" height="40" rx="4" fill="#1e293b" stroke="#f59e0b" stroke-width="2.5"/>
          <text x="275" y="96" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">${R3}Ω</text>
          <line x1="275" y1="112" x2="275" y2="135" stroke="#94a3b8" stroke-width="2.5"/>
          <circle cx="185" cy="50" r="3.5" fill="#10b981"/>
          <circle cx="185" cy="135" r="3.5" fill="#10b981"/>
          <text x="170" y="162" text-anchor="middle" fill="#94a3b8" font-size="11">단자 a-b 사이 합성저항 R_ab = ?</text>
        </svg>`;
    },

    seriesCapacitors(V, C1, C2) {
      return `
        <svg viewBox="0 0 340 160" class="circuit-svg" aria-label="직렬 커패시터 회로도">
          <rect x="0" y="0" width="340" height="160" rx="12" fill="#0f172a"/>
          <polyline points="60,125 60,42 135,42" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
          <line x1="147" y1="42" x2="225" y2="42" stroke="#94a3b8" stroke-width="2.5"/>
          <polyline points="237,42 295,42 295,125 60,125" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
          <!-- 전압원 -->
          <circle cx="60" cy="84" r="19" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
          <text x="60" y="79" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="bold">+</text>
          <text x="60" y="95" text-anchor="middle" fill="#94a3b8" font-size="12" font-weight="bold">−</text>
          <text x="26" y="88" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">${V}V</text>
          <!-- C1 -->
          <line x1="135" y1="24" x2="135" y2="60" stroke="#10b981" stroke-width="3.5"/>
          <line x1="147" y1="24" x2="147" y2="60" stroke="#10b981" stroke-width="3.5"/>
          <text x="141" y="82" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700">C₁=${C1}μF</text>
          <!-- C2 -->
          <line x1="225" y1="24" x2="225" y2="60" stroke="#f59e0b" stroke-width="3.5"/>
          <line x1="237" y1="24" x2="237" y2="60" stroke="#f59e0b" stroke-width="3.5"/>
          <text x="231" y="82" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="700">C₂=${C2}μF</text>
          <text x="185" y="145" text-anchor="middle" fill="#64748b" font-size="11">커패시터 직렬 연결</text>
        </svg>`;
    },

    thevenin(Vth, Rth) {
      return `
        <svg viewBox="0 0 340 165" class="circuit-svg" aria-label="테브난 등가회로">
          <rect x="0" y="0" width="340" height="165" rx="12" fill="#0f172a"/>
          <rect x="30" y="18" width="195" height="128" rx="8" fill="none" stroke="#334155" stroke-dasharray="5,4" stroke-width="1.8"/>
          <text x="125" y="140" text-anchor="middle" fill="#64748b" font-size="11">테브난 등가회로</text>
          <polyline points="75,122 75,45 125,45" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
          <line x1="190" y1="45" x2="280" y2="45" stroke="#94a3b8" stroke-width="2.5"/>
          <polyline points="280,122 75,122" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
          <!-- Vth -->
          <circle cx="75" cy="84" r="19" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
          <text x="75" y="79" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="bold">+</text>
          <text x="75" y="95" text-anchor="middle" fill="#94a3b8" font-size="12" font-weight="bold">−</text>
          <text x="48" y="88" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">${Vth}V</text>
          <!-- Rth -->
          <rect x="125" y="33" width="65" height="24" rx="4" fill="#1e293b" stroke="#10b981" stroke-width="2.5"/>
          <text x="157" y="49" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">Rth=${Rth}Ω</text>
          <!-- RL -->
          <line x1="280" y1="45" x2="280" y2="62" stroke="#94a3b8" stroke-width="2.5"/>
          <rect x="255" y="62" width="50" height="42" rx="4" fill="#1e293b" stroke="#f59e0b" stroke-width="2.5"/>
          <text x="280" y="87" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="700">R_L</text>
          <line x1="280" y1="104" x2="280" y2="122" stroke="#94a3b8" stroke-width="2.5"/>
        </svg>`;
    },

    wheatstone(R1, R2, R3) {
      return `
        <svg viewBox="0 0 340 170" class="circuit-svg" aria-label="휘트스톤 브리지">
          <rect x="0" y="0" width="340" height="170" rx="12" fill="#0f172a"/>
          <polygon points="170,20 280,85 170,150 60,85" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
          <line x1="60" y1="85" x2="280" y2="85" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,3"/>
          <circle cx="170" cy="85" r="14" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="170" y="89" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="bold">G=0</text>
          <rect x="86" y="36" width="54" height="22" rx="4" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
          <text x="113" y="51" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">R₁=${R1}Ω</text>
          <rect x="200" y="36" width="54" height="22" rx="4" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
          <text x="227" y="51" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">R₂=${R2}Ω</text>
          <rect x="86" y="112" width="54" height="22" rx="4" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
          <text x="113" y="127" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">R₃=${R3}Ω</text>
          <rect x="200" y="112" width="54" height="22" rx="4" fill="#1e293b" stroke="#ef4444" stroke-width="2"/>
          <text x="227" y="127" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="700">Rₓ = ?</text>
        </svg>`;
    }
  };

  // ============================================================
  // 동적 계산 문제 템플릿 목록 (진도 lectureNo 연동)
  // ============================================================
  const dynamicTemplates = [
    // 2강: 옴의 법칙 & 소비전력
    {
      templateId: "dyn_p1c1_power",
      chapterId: "p1_c1",
      lectureNo: 2,
      isExam: false,
      generate() {
        const R = pick([2, 4, 5, 8, 10, 20]);
        const I = pick([2, 3, 4, 5]);
        const V = I * R;
        const P = V * I;
        return {
          id: `${this.templateId}_${R}_${I}`,
          templateId: this.templateId,
          chapterId: this.chapterId,
          lectureNo: this.lectureNo,
          type: "calc",
          isExam: false,
          unit: "W",
          answer: P,
          question: `저항 ${R} Ω 양단에 ${V} V의 직류 전압을 인가했을 때, 이 저항에서 소비되는 전력 P는 몇 W인가?`,
          explanation: `I = V / R = ${V} / ${R} = ${I} A 이고, 소비전력 P = V·I = V²/R = ${V}² / ${R} = ${P} W 입니다.`,
          choices: makeNumericChoices(P, "W")
        };
      }
    },

    // 3~4강: 커패시터 직렬 전압분배 (9급 단골!)
    {
      templateId: "dyn_p1c2_cap_vdiv",
      chapterId: "p1_c2",
      lectureNo: 4,
      isExam: true,
      generate() {
        const pairs = [
          [2, 6, 16], [3, 6, 18], [4, 12, 20], [2, 4, 12], [6, 12, 24], [3, 9, 16]
        ];
        const [C1, C2, V] = pick(pairs);
        const V1 = round2((V * C2) / (C1 + C2));
        return {
          id: `${this.templateId}_${C1}_${C2}_${V}`,
          templateId: this.templateId,
          chapterId: this.chapterId,
          lectureNo: this.lectureNo,
          type: "calc",
          isExam: true,
          examTag: "9급 기출유형",
          unit: "V",
          answer: V1,
          svg: SVG.seriesCapacitors(V, C1, C2),
          question: `그림과 같이 C₁ = ${C1} μF, C₂ = ${C2} μF를 직렬 연결하고 ${V} V를 인가했다. C₁ 양단에 걸리는 전압 V₁은 몇 V인가?`,
          explanation: `커패시터 직렬 전압분배는 상대편 용량이 분자! V₁ = V × C₂/(C₁ + C₂) = ${V} × ${C2}/(${C1}+${C2}) = ${V1} V 입니다.`,
          choices: makeNumericChoices(V1, "V")
        };
      }
    },

    // 3~4강: 커패시터 직렬 합성 정전용량
    {
      templateId: "dyn_p1c2_cap_series",
      chapterId: "p1_c2",
      lectureNo: 4,
      isExam: false,
      generate() {
        const pairs = [
          [6, 3], [12, 4], [10, 10], [6, 12], [20, 5], [15, 10], [8, 8]
        ];
        const [C1, C2] = pick(pairs);
        const Ceq = round2((C1 * C2) / (C1 + C2));
        return {
          id: `${this.templateId}_${C1}_${C2}`,
          templateId: this.templateId,
          chapterId: this.chapterId,
          lectureNo: this.lectureNo,
          type: "calc",
          isExam: false,
          unit: "μF",
          answer: Ceq,
          question: `C₁ = ${C1} μF와 C₂ = ${C2} μF 두 커패시터를 직렬 연결했을 때, 합성 정전용량 C_eq는 몇 μF인가?`,
          explanation: `커패시터 직렬은 저항 병렬과 같은 공식! C_eq = (C₁·C₂)/(C₁ + C₂) = (${C1}×${C2})/(${C1}+${C2}) = ${Ceq} μF 입니다.`,
          choices: makeNumericChoices(Ceq, "μF")
        };
      }
    },

    // 5강: 도선 인장 저항 변화 (9급 최빈출!)
    {
      templateId: "dyn_p1c3_wire_stretch",
      chapterId: "p1_c3",
      lectureNo: 5,
      isExam: true,
      generate() {
        const R = pick([2, 3, 4, 5, 10]);
        const n = pick([2, 3, 4]);
        const ans = R * n * n;
        return {
          id: `${this.templateId}_${R}_${n}`,
          templateId: this.templateId,
          chapterId: this.chapterId,
          lectureNo: this.lectureNo,
          type: "calc",
          isExam: true,
          examTag: "9급 초단골",
          unit: "Ω",
          answer: ans,
          question: `저항이 ${R} Ω인 균일한 도선을 부피 변화 없이 잡아 늘려 길이를 ${n}배로 만들었다. 늘어난 도선의 저항은 몇 Ω인가?`,
          explanation: `부피(A·l) 일정 시 길이가 ${n}배 → 단면적은 1/${n}배이므로 R' = n²·R = ${n}² × ${R} = ${ans} Ω 입니다.`,
          choices: makeNumericChoices(ans, "Ω")
        };
      }
    },

    // 6강: 인덕터 유도전압 & 자계 에너지
    {
      templateId: "dyn_p1c4_inductor_v",
      chapterId: "p1_c4",
      lectureNo: 6,
      isExam: true,
      generate() {
        const L = pick([2, 3, 4, 5]);
        const di = pick([4, 6, 8, 10]);
        const dt = pick([0.2, 0.5, 1, 2]);
        const v = round2(L * (di / dt));
        return {
          id: `${this.templateId}_${L}_${di}_${dt}`,
          templateId: this.templateId,
          chapterId: this.chapterId,
          lectureNo: this.lectureNo,
          type: "calc",
          isExam: true,
          examTag: "9급 기출유형",
          unit: "V",
          answer: v,
          question: `인덕턴스 L = ${L} H인 코일에 흐르는 전류가 ${dt}초 동안 ${di} A만큼 일정하게 변할 때, 코일 양단에 유도되는 전압의 크기는 몇 V인가?`,
          explanation: `유도전압 v = L · (Δi / Δt) = ${L} × (${di} / ${dt}) = ${v} V 입니다.`,
          choices: makeNumericChoices(v, "V")
        };
      }
    },

    // 7강 (현재 진도!): 저항 직렬 전압분배 (SVG)
    {
      templateId: "dyn_p2c1_vdiv",
      chapterId: "p2_c1",
      lectureNo: 7,
      isExam: true,
      generate() {
        const pairs = [
          [2, 6, 16], [3, 7, 20], [4, 6, 30], [5, 15, 20], [2, 8, 25], [6, 4, 50]
        ];
        const [R1, R2, V] = pick(pairs);
        const V2 = round2((V * R2) / (R1 + R2));
        return {
          id: `${this.templateId}_${R1}_${R2}_${V}`,
          templateId: this.templateId,
          chapterId: this.chapterId,
          lectureNo: this.lectureNo,
          type: "calc",
          isExam: true,
          examTag: "9급 기출유형",
          unit: "V",
          answer: V2,
          svg: SVG.seriesResistors(V, R1, R2),
          question: `그림과 같은 직렬 회로에서 저항 R₂(${R2} Ω) 양단에 걸리는 전압 V₂는 몇 V인가?`,
          explanation: `전압분배법칙: V₂ = V × R₂ / (R₁ + R₂) = ${V} × ${R2} / (${R1} + ${R2}) = ${V2} V 입니다.`,
          choices: makeNumericChoices(V2, "V")
        };
      }
    },

    // 7강 (현재 진도!): 저항 병렬 전류분배 (SVG)
    {
      templateId: "dyn_p2c1_cdiv",
      chapterId: "p2_c1",
      lectureNo: 7,
      isExam: true,
      generate() {
        const sets = [
          [3, 6, 9], [4, 12, 8], [2, 6, 12], [6, 12, 6], [5, 20, 10], [3, 9, 12]
        ];
        const [R1, R2, Itot] = pick(sets);
        const I1 = round2((Itot * R2) / (R1 + R2));
        return {
          id: `${this.templateId}_${R1}_${R2}_${Itot}`,
          templateId: this.templateId,
          chapterId: this.chapterId,
          lectureNo: this.lectureNo,
          type: "calc",
          isExam: true,
          examTag: "9급 기출유형",
          unit: "A",
          answer: I1,
          svg: SVG.parallelResistors(Itot, R1, R2, true),
          question: `그림과 같이 ${Itot} A 전류원이 R₁ = ${R1} Ω, R₂ = ${R2} Ω 병렬 회로에 전류를 공급할 때, R₁에 흐르는 전류 I₁은 몇 A인가?`,
          explanation: `전류분배법칙(상대편 저항이 분자!): I₁ = I × R₂ / (R₁ + R₂) = ${Itot} × ${R2} / (${R1} + ${R2}) = ${I1} A 입니다.`,
          choices: makeNumericChoices(I1, "A")
        };
      }
    },

    // 7강 (현재 진도!): 직·병렬 혼합 회로 합성저항 (SVG)
    {
      templateId: "dyn_p2c1_mixed",
      chapterId: "p2_c1",
      lectureNo: 7,
      isExam: true,
      generate() {
        const sets = [
          [4, 6, 3], [5, 12, 4], [2, 6, 6], [7, 10, 10], [3, 12, 6], [6, 20, 5]
        ];
        const [R1, R2, R3] = pick(sets);
        const Rp = round2((R2 * R3) / (R2 + R3));
        const Req = round2(R1 + Rp);
        return {
          id: `${this.templateId}_${R1}_${R2}_${R3}`,
          templateId: this.templateId,
          chapterId: this.chapterId,
          lectureNo: this.lectureNo,
          type: "calc",
          isExam: true,
          examTag: "9급 기출유형",
          unit: "Ω",
          answer: Req,
          svg: SVG.mixedResistors(R1, R2, R3),
          question: `그림의 직·병렬 혼합 회로에서 단자 a-b 사이에서 바라본 전체 합성저항 R_ab는 몇 Ω인가?`,
          explanation: `먼저 병렬 부분: (${R2} × ${R3}) / (${R2} + ${R3}) = ${Rp} Ω. 여기에 직렬 R₁ = ${R1} Ω을 더하면 R_ab = ${R1} + ${Rp} = ${Req} Ω 입니다.`,
          choices: makeNumericChoices(Req, "Ω")
        };
      }
    },

    // 8강: 분류기 / 배율기 계산
    {
      templateId: "dyn_p2c3_shunt",
      chapterId: "p2_c3",
      lectureNo: 8,
      isExam: true,
      generate() {
        const sets = [
          [90, 10], [40, 5], [80, 9], [100, 11], [60, 4], [45, 10]
        ];
        const [Ra, m] = pick(sets);
        const Rs = round2(Ra / (m - 1));
        return {
          id: `${this.templateId}_${Ra}_${m}`,
          templateId: this.templateId,
          chapterId: this.chapterId,
          lectureNo: this.lectureNo,
          type: "calc",
          isExam: true,
          examTag: "9급 기출유형",
          unit: "Ω",
          answer: Rs,
          question: `내부저항 R_a = ${Ra} Ω인 전류계의 측정 범위를 ${m}배로 확대하기 위해 병렬로 연결해야 할 분류기 저항 R_s는 몇 Ω인가?`,
          explanation: `분류기 공식: R_s = R_a / (m - 1) = ${Ra} / (${m} - 1) = ${Rs} Ω 입니다.`,
          choices: makeNumericChoices(Rs, "Ω")
        };
      }
    },

    // 9강: KCL 마디 전류 계산
    {
      templateId: "dyn_p2c4_kcl",
      chapterId: "p2_c4",
      lectureNo: 9,
      isExam: false,
      generate() {
        const i1 = pick([3, 5, 7, 8, 10]);
        const i2 = pick([2, 4, 6, 9]);
        const i3 = pick([1, 2, 3, 4]);
        const ix = i1 + i2 - i3;
        return {
          id: `${this.templateId}_${i1}_${i2}_${i3}`,
          templateId: this.templateId,
          chapterId: this.chapterId,
          lectureNo: this.lectureNo,
          type: "calc",
          isExam: false,
          unit: "A",
          answer: ix,
          question: `어떤 한 마디(Node)로 전류 ${i1} A와 ${i2} A가 유입되고, ${i3} A와 미지 전류 Iₓ가 유출된다면 KCL에 의해 Iₓ는 몇 A인가?`,
          explanation: `KCL(유입 합 = 유출 합): ${i1} + ${i2} = ${i3} + Iₓ  →  Iₓ = ${i1 + i2} - ${i3} = ${ix} A 입니다.`,
          choices: makeNumericChoices(ix, "A")
        };
      }
    },

    // 14강: 테브난 최대전력전달 (SVG)
    {
      templateId: "dyn_p2c8_maxpower",
      chapterId: "p2_c8",
      lectureNo: 14,
      isExam: true,
      generate() {
        const sets = [
          [20, 5], [12, 3], [16, 4], [24, 6], [10, 5], [40, 10]
        ];
        const [Vth, Rth] = pick(sets);
        const Pmax = round2((Vth * Vth) / (4 * Rth));
        return {
          id: `${this.templateId}_${Vth}_${Rth}`,
          templateId: this.templateId,
          chapterId: this.chapterId,
          lectureNo: this.lectureNo,
          type: "calc",
          isExam: true,
          examTag: "9급 초단골",
          unit: "W",
          answer: Pmax,
          svg: SVG.thevenin(Vth, Rth),
          question: `그림의 테브난 등가회로(V_th = ${Vth} V, R_th = ${Rth} Ω)에서 부하저항 R_L에 전달될 수 있는 최대전력 P_max는 몇 W인가?`,
          explanation: `최대전력 조건은 R_L = R_th = ${Rth} Ω이며, P_max = V_th² / (4·R_th) = ${Vth}² / (4 × ${Rth}) = ${Pmax} W 입니다.`,
          choices: makeNumericChoices(Pmax, "W")
        };
      }
    },

    // 17~18강: 휘트스톤 브리지 미지저항 (SVG)
    {
      templateId: "dyn_p2c9_bridge",
      chapterId: "p2_c9",
      lectureNo: 18,
      isExam: true,
      generate() {
        const sets = [
          [2, 4, 5], [3, 6, 4], [5, 10, 6], [4, 8, 3], [2, 6, 4], [10, 20, 15]
        ];
        const [R1, R2, R3] = pick(sets);
        const Rx = round2((R2 * R3) / R1);
        return {
          id: `${this.templateId}_${R1}_${R2}_${R3}`,
          templateId: this.templateId,
          chapterId: this.chapterId,
          lectureNo: this.lectureNo,
          type: "calc",
          isExam: true,
          examTag: "9급 기출유형",
          unit: "Ω",
          answer: Rx,
          svg: SVG.wheatstone(R1, R2, R3),
          question: `그림의 휘트스톤 브리지가 평형 상태(검류계 전류 G = 0 A)일 때, 미지저항 Rₓ는 몇 Ω인가?`,
          explanation: `브리지 평형조건: R₁ · Rₓ = R₂ · R₃  →  Rₓ = (${R2} × ${R3}) / ${R1} = ${Rx} Ω 입니다.`,
          choices: makeNumericChoices(Rx, "Ω")
        };
      }
    }
  ];

  // ============================================================
  // 세션 문제 세트 생성기
  // mode: 'daily' | 'exam' | 'chapter' | 'wrong' | 'condition'
  // ============================================================
  function buildSession({ mode, currentLecture, chapterId, wrongBank, count }) {
    const allStatic = window.ELECTRO_DATA.staticQuestions;
    let poolStatic = [];
    let poolDyn = [];

    if (mode === "chapter" && chapterId) {
      poolStatic = allStatic.filter(q => q.chapterId === chapterId);
      poolDyn = dynamicTemplates.filter(t => t.chapterId === chapterId);
    } else if (mode === "exam") {
      // 현재 이해도(진도) 이하의 9급 기출유형만 추출
      poolStatic = allStatic.filter(q => q.lectureNo <= currentLecture && q.isExam);
      poolDyn = dynamicTemplates.filter(t => t.lectureNo <= currentLecture && t.isExam);
    } else {
      // daily / condition: 현재 진도 이하 전체
      poolStatic = allStatic.filter(q => q.lectureNo <= currentLecture);
      poolDyn = dynamicTemplates.filter(t => t.lectureNo <= currentLecture);
    }

    const result = [];
    const usedKeys = new Set();

    // 1. 오답 반복 출제 모드 ('wrong') 또는 데일리/기출에 오답 우선 섞기
    const pendingWrongs = Object.values(wrongBank || {}).filter(w => w.streakToClear > 0);

    if (mode === "wrong") {
      const shuffledWrongs = [...pendingWrongs].sort(() => Math.random() - 0.5).slice(0, count || 6);
      for (const w of shuffledWrongs) {
        const q = reviveWrongItem(w);
        if (q) result.push({ ...q, isReviewRetry: true });
      }
      return result;
    }

    // 데일리/기출에서는 현재 진도 내 미정복 오답을 최대 2문제 자동 삽입!
    if ((mode === "daily" || mode === "exam") && pendingWrongs.length > 0) {
      const eligibleWrongs = pendingWrongs.filter(w => (w.lectureNo || 2) <= currentLecture);
      const inject = eligibleWrongs.sort(() => Math.random() - 0.5).slice(0, 2);
      for (const w of inject) {
        const q = reviveWrongItem(w);
        if (q) {
          result.push({ ...q, isReviewRetry: true });
          usedKeys.add(w.key);
        }
      }
    }

    const targetCount = count || 6;
    // 계산 문제 비율 확보 (약 40~50%)
    const targetDynCount = Math.min(poolDyn.length > 0 ? Math.max(2, Math.floor(targetCount / 2)) : 0, targetCount - result.length);
    const shuffledDyn = [...poolDyn].sort(() => Math.random() - 0.5);

    let dynAdded = 0;
    let guard = 0;
    while (dynAdded < targetDynCount && poolDyn.length > 0 && guard < 20) {
      const tpl = shuffledDyn[guard % shuffledDyn.length];
      guard++;
      const q = tpl.generate();
      const key = tpl.templateId;
      if (!usedKeys.has(key) || guard > poolDyn.length) {
        result.push(q);
        usedKeys.add(key);
        dynAdded++;
      }
    }

    // 나머지는 정적 OX/객관식 문제로 채우기
    const shuffledStatic = [...poolStatic].sort(() => Math.random() - 0.5);
    for (const sq of shuffledStatic) {
      if (result.length >= targetCount) break;
      if (!usedKeys.has(sq.id)) {
        result.push({ ...sq });
        usedKeys.add(sq.id);
      }
    }

    // 만약 챕터 문제 수가 적어 부족하면 동적 문제 추가 생성
    let extraGuard = 0;
    while (result.length < targetCount && poolDyn.length > 0 && extraGuard < 10) {
      const tpl = poolDyn[extraGuard % poolDyn.length];
      result.push(tpl.generate());
      extraGuard++;
    }

    return result.sort(() => Math.random() - 0.5);
  }

  // 오답노트에 저장된 항목을 다시 풀 수 있는 문제 객체로 복원 (동적 문제는 새 숫자로 재생성하거나 그대로 복원!)
  function reviveWrongItem(w) {
    if (w.templateId) {
      const tpl = dynamicTemplates.find(t => t.templateId === w.templateId);
      if (tpl) {
        const fresh = tpl.generate();
        fresh.wrongKey = w.key;
        return fresh;
      }
    }
    const st = window.ELECTRO_DATA.staticQuestions.find(q => q.id === w.key);
    if (st) return { ...st, wrongKey: w.key };
    return null;
  }

  function getWrongKey(q) {
    return q.wrongKey || q.templateId || q.id;
  }

  return {
    buildSession,
    getWrongKey,
    dynamicTemplates
  };
})();
