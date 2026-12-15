// ============================================================
// 일렉트로 FC (Electro FC) - 커리큘럼, 개념, 9급 기출, 선수단 데이터
// 교재: 기초전자이론 Part 01(1~6강) & Part 02(7~18강)
// ============================================================

window.ELECTRO_DATA = {
  // 인강 1~18강 진도 목록 (사용자의 실제 강의 목록 기준)
  lectures: [
    { no: 2,  label: "2강 · 기초이론 (전기 본질·기본용어)",       partId: "part1" },
    { no: 3,  label: "3강 · 커패시터 (CCF · 기본 특성)",          partId: "part1" },
    { no: 4,  label: "4강 · 커패시터 연결 (직·병렬)",             partId: "part1" },
    { no: 5,  label: "5강 · 소자의 물리적 구조 (R·C·L)",          partId: "part1" },
    { no: 6,  label: "6강 · 인덕턴스 (L 특성·연결·에너지)",       partId: "part1" },
    { no: 7,  label: "7강 · 저항의 직/병렬 회로 (현재 진도!)",    partId: "part2" },
    { no: 8,  label: "8강 · 측정계기 (전류계·전압계·분류/배율기)", partId: "part2" },
    { no: 9,  label: "9강 · 마디, 루프, 메쉬, 가지 & KCL/KVL",    partId: "part2" },
    { no: 10, label: "10강 · Node-Voltage Method (마디전압법)",   partId: "part2" },
    { no: 11, label: "11강 · 망로 전류법 (Mesh-Current)",         partId: "part2" },
    { no: 12, label: "12~13강 · 회로해석법 & 전원의 합성/변환",   partId: "part2" },
    { no: 14, label: "14강 · 테브냉/노턴 등가회로 & 최대전력",    partId: "part2" },
    { no: 16, label: "15~16강 · 선형회로의 성질 (중첩의 원리)",   partId: "part2" },
    { no: 18, label: "17~18강 · 휘스톤 브리지 & 종합 예제",       partId: "part2" }
  ],

  parts: [
    {
      id: "part1",
      code: "Part 01",
      title: "기초이론",
      subtitle: "1~6강 · 전기의 본질, 물리적 구조, 커패시터 & 인덕턴스",
      color: "#10b981",
      chapters: [
        {
          id: "p1_c1",
          code: "2강 · Ch 01~02",
          lectureNo: 2,
          title: "전기의 본질 & 기본용어",
          desc: "전하·전류·전압·전력, 옴의 법칙, 단락/개방, 수동부호규정",
          formulas: [
            "전하량 Q = I·t [C]  (전자 1개 전하량 e = 1.6 × 10⁻¹⁹ C, 1 C ≈ 6.25 × 10¹⁸개)",
            "전류 I = dQ/dt [A],   전압 V = W/Q [V],   옴의 법칙 V = I·R",
            "전력 P = V·I = I²R = V²/R [W],   전력량 W = P·t [J]",
            "단락(Short): R = 0 → V = 0 V  |  개방(Open): R = ∞ → I = 0 A (전압은 존재 가능)",
            "수동부호규정: 전류가 (+)단자로 유입 시 P = VI > 0이면 소비, P < 0이면 공급"
          ]
        },
        {
          id: "p1_c2",
          code: "3~4강 · Ch 03~04",
          lectureNo: 4,
          title: "커패시터(C) 특성과 연결",
          desc: "i = C(dv/dt), 축적에너지, 직·병렬 합성 및 커패시터 전압분배",
          formulas: [
            "전하-전압: Q = C·V,   전류-전압: i = C·(dv/dt),   DC 정상상태 → 개방(Open)",
            "축적 에너지: W = ½ C V² = ½ Q V = Q² / (2C) [J]",
            "커패시터 병렬: C_eq = C₁ + C₂  (저항 직렬과 동일!)",
            "커패시터 직렬: 1/C_eq = 1/C₁ + 1/C₂  →  C_eq = (C₁·C₂)/(C₁ + C₂)",
            "[9급 단골] 직렬 커패시터 전압분배: V₁ = V · C₂ / (C₁ + C₂)  (용량이 작을수록 높은 전압!)"
          ]
        },
        {
          id: "p1_c3",
          code: "5강 · 물리적 구조",
          lectureNo: 5,
          title: "소자(R·C·L)의 물리적 구조",
          desc: "도체 저항(인장 시 n²배), 평행판 콘덴서, 솔레노이드 인덕턴스",
          formulas: [
            "도체 저항: R = ρ·(l/A)  |  부피 일정하게 길이를 n배 늘리면(인장) R' = n²·R !",
            "도체 지름(반지름)을 2배로 키우면 단면적 4배 → 저항은 1/4배",
            "평행판 커패시터: C = ε·(A/d) = ε₀εᵣ·(A/d)  (면적 A에 비례, 거리 d에 반비례)",
            "유전체 삽입 시: 전압원 연결(V 일정) → Q↑, W↑  |  전원 분리(Q 일정) → V↓, W↓",
            "솔레노이드 인덕터: L = μ·N²·(A/l)  (권수 N의 제곱에 비례!)"
          ]
        },
        {
          id: "p1_c4",
          code: "6강 · 인덕턴스",
          lectureNo: 6,
          title: "인덕터(L) 특성과 연결",
          desc: "v = L(di/dt), 자계 에너지, 직·병렬 합성",
          formulas: [
            "전압-전류: v = L·(di/dt),   자속쇄교수 NΦ = L·I",
            "DC 정상상태: di/dt = 0 → v = 0 V → 단락(Short)처럼 동작",
            "인덕터는 전류의 순간적 급변을 방해 (전류 연속성 유지)",
            "축적 에너지: W = ½ L I² [J]",
            "상호유도 없을 때: 직렬 L_eq = L₁ + L₂,   병렬 1/L_eq = 1/L₁ + 1/L₂ (저항과 동일)"
          ]
        }
      ]
    },
    {
      id: "part2",
      code: "Part 02",
      title: "기본회로망 이론",
      subtitle: "7~18강 · 직병렬, 측정계기, KCL/KVL, 마디·망로, 테브난·중첩·브리지",
      color: "#3b82f6",
      chapters: [
        {
          id: "p2_c1",
          code: "7강 · Ch 01",
          lectureNo: 7,
          title: "저항의 직/병렬 회로",
          desc: "합성저항, 전압분배·전류분배, 소비전력 비, Y-Δ 변환",
          formulas: [
            "저항 직렬: R_eq = R₁ + R₂,   전압분배: V₁ = V · R₁ / (R₁ + R₂)",
            "저항 병렬: R_eq = (R₁·R₂)/(R₁ + R₂),   전류분배: I₁ = I · R₂ / (R₁ + R₂)",
            "[9급 단골] 직렬 연결 시 소비전력 P = I²R ∝ R  |  병렬 연결 시 P = V²/R ∝ 1/R",
            "동일 저항 R을 n개 직렬 → nR,   n개 병렬 → R/n (직렬/병렬 비 = n²배)",
            "동일 저항 Y-Δ 변환: R_Δ = 3·R_Y,   R_Y = R_Δ / 3"
          ]
        },
        {
          id: "p2_c3",
          code: "8강 · Ch 03",
          lectureNo: 8,
          title: "측정계기 (전류계·전압계)",
          desc: "내부저항 조건, 분류기(Shunt)와 배율기(Multiplier)",
          formulas: [
            "전류계: 직렬 연결, 이상적 내부저항 = 0 Ω",
            "전압계: 병렬 연결, 이상적 내부저항 = ∞ Ω",
            "분류기(전류계 범위 m배 확대, 병렬 연결): R_s = R_a / (m - 1)",
            "배율기(전압계 범위 m배 확대, 직렬 연결): R_m = (m - 1) · R_v"
          ]
        },
        {
          id: "p2_c4",
          code: "9강 · Ch 04~05",
          lectureNo: 9,
          title: "회로망 용어 & 키르히호프 법칙",
          desc: "마디/가지/루프/망로, 독립방정식 수, KCL & KVL",
          formulas: [
            "독립 마디 방정식 수 = n - 1,   독립 망로 방정식 수 l = b - n + 1",
            "모든 망로(Mesh)는 폐로(Loop)이지만, 역은 성립하지 않음",
            "KCL (전류법칙): ∑I_in = ∑I_out  (근거: 전하량 보존 법칙)",
            "KVL (전압법칙): 폐로 내 ∑V = 0  (근거: 에너지 보존 법칙)"
          ]
        },
        {
          id: "p2_c6",
          code: "10강 · Ch 06",
          lectureNo: 10,
          title: "Node-Voltage Method",
          desc: "마디전압법(절점해석법), 기준마디, 슈퍼노드",
          formulas: [
            "기반 법칙: KCL (각 비기준 마디에 KCL 적용)",
            "비평면 회로에도 적용 가능, 전류원이 많을 때 유리",
            "두 비기준 마디 사이에 전압원만 존재 → 슈퍼노드(Supernode) 형성"
          ]
        },
        {
          id: "p2_c7",
          code: "11강 · Ch 07",
          lectureNo: 11,
          title: "망로 전류법 (Mesh-Current)",
          desc: "KVL 기반 해석, 평면회로 조건, 슈퍼메시",
          formulas: [
            "기반 법칙: KVL (각 망로에 KVL 적용)",
            "평면회로(Planar circuit)에만 적용 가능!",
            "두 망로가 전류원을 공유 → 슈퍼메시(Supermesh) 형성"
          ]
        },
        {
          id: "p2_c2",
          code: "12~13강 · Ch 02",
          lectureNo: 12,
          title: "전원의 합성 & 등가변환",
          desc: "이상적·실제 전원, 전압원↔전류원 변환, 종속전원",
          formulas: [
            "이상적 전압원: 내부저항 0 Ω  |  이상적 전류원: 내부저항 ∞ Ω",
            "실전원 등가변환: V_s = I_s · R_s,  I_s = V_s / R_s (저항값 동일, 직렬↔병렬)",
            "값이 다른 이상적 전압원의 병렬 연결 불가 / 전류원의 직렬 연결 불가",
            "종속전원 4종: VCVS, VCCS, CCVS, CCCS"
          ]
        },
        {
          id: "p2_c8",
          code: "14~16강 · Ch 08",
          lectureNo: 14,
          title: "테브난·노턴·중첩·최대전력",
          desc: "등가회로 변환, 최대전력전달 조건, 선형성과 중첩의 원리",
          formulas: [
            "테브난 등가회로: V_th(개방전압) + R_th(독립전압원 단락, 독립전류원 개방)",
            "노턴 등가회로: I_N = V_th / R_th,  R_N = R_th (병렬)",
            "최대전력전달(DC): R_L = R_th 일 때 P_max = V_th² / (4·R_th), 효율 50%",
            "중첩의 원리: 선형회로만 적용 가능! 전력(P = I²R)은 비선형이므로 중첩 불가!"
          ]
        },
        {
          id: "p2_c9",
          code: "17~18강 · 브리지",
          lectureNo: 18,
          title: "휘스톤 브리지 & 종합 해석",
          desc: "브리지 평형조건(R₁R₄ = R₂R₃), 대칭회로 및 기출 종합",
          formulas: [
            "휘트스톤 브리지 평형조건: 대변 저항의 곱이 같음 (R₁·R₄ = R₂·R₃)",
            "평형 시 중앙 브리지(검류계) 전류 = 0 A → 개방 또는 단락해도 등가저항 동일",
            "밀만의 정리: 병렬 전압원 공통 전압 V = (∑ V_k/R_k) / (∑ 1/R_k)"
          ]
        }
      ]
    }
  ],

  // ============================================================
  // 4-3-3 포메이션 슬롯 (11명 베스트 11)
  // ============================================================
  formation433: [
    { slotId: "LW",  label: "LW",  role: "FW", row: 0, col: 0, name: "왼쪽 윙어" },
    { slotId: "ST",  label: "ST",  role: "FW", row: 0, col: 1, name: "스트라이커" },
    { slotId: "RW",  label: "RW",  role: "FW", row: 0, col: 2, name: "오른쪽 윙어" },
    { slotId: "LCM", label: "CM",  role: "MF", row: 1, col: 0, name: "중앙 미드필더" },
    { slotId: "CDM", label: "CDM", role: "MF", row: 1, col: 1, name: "수비형 미드필더" },
    { slotId: "RCM", label: "CM",  role: "MF", row: 1, col: 2, name: "중앙 미드필더" },
    { slotId: "LB",  label: "LB",  role: "DF", row: 2, col: 0, name: "왼쪽 풀백" },
    { slotId: "LCB", label: "CB",  role: "DF", row: 2, col: 1, name: "센터백" },
    { slotId: "RCB", label: "CB",  role: "DF", row: 2, col: 2, name: "센터백" },
    { slotId: "RB",  label: "RB",  role: "DF", row: 2, col: 3, name: "오른쪽 풀백" },
    { slotId: "GK",  label: "GK",  role: "GK", row: 3, col: 0, name: "골키퍼" }
  ],

  // ============================================================
  // 축구 선수 풀 (players.js의 190명 로스터 연동)
  // ============================================================
  players: window.ELECTRO_PLAYERS || [],

  // ============================================================
  // 정적 개념 & 9급 통신직 기출유형 문제 은행
  // isExam: true -> [9급 기출유형] 배지 표시!
  // lectureNo: 해당 문제가 해금되는 강의 번호
  // ============================================================
  staticQuestions: [
    // ================= 2강: 기초이론 (전기 본질 & 기본용어) =================
    {
      id: "s_p1c1_1", chapterId: "p1_c1", lectureNo: 2, type: "ox", isExam: false,
      question: "전류의 방향은 자유전자의 실제 이동 방향과 동일하다.",
      answer: "X",
      explanation: "전류는 양(+)전하의 이동 방향으로 정의하므로, 음(-)전하인 자유전자의 실제 이동 방향과는 반대입니다."
    },
    {
      id: "s_p1c1_2", chapterId: "p1_c1", lectureNo: 2, type: "ox", isExam: false,
      question: "단락(Short)된 두 단자 사이의 저항은 0 Ω이며 양단 전압도 0 V이다.",
      answer: "O",
      explanation: "단락(Short)은 R = 0 Ω이므로 V = I·R = 0 V가 됩니다."
    },
    {
      id: "s_p1c1_3", chapterId: "p1_c1", lectureNo: 2, type: "ox", isExam: true,
      examTag: "9급 기출유형",
      question: "개방(Open)된 두 단자 사이에는 전류가 흐르지 않으므로 양단 전압도 항상 0 V이다.",
      answer: "X",
      explanation: "개방(Open)은 R = ∞이므로 전류 I = 0 A이지만, 양단에는 전압(개방단자전압)이 존재할 수 있습니다."
    },
    {
      id: "s_p1c1_4", chapterId: "p1_c1", lectureNo: 2, type: "ox", isExam: true,
      examTag: "9급 기출유형",
      question: "수동부호규정에서 어떤 소자의 (+)단자로 전류 2 A가 유입되고 양단 전압이 -5 V라면, 이 소자는 10 W의 전력을 공급(발생)하고 있다.",
      answer: "O",
      explanation: "수동부호규정에서 P = V·I = (-5 V)(2 A) = -10 W < 0 이므로 전력을 소비하는 것이 아니라 10 W를 공급(발생)합니다."
    },
    {
      id: "s_p1c1_5", chapterId: "p1_c1", lectureNo: 2, type: "mcq", isExam: true,
      examTag: "9급 기출유형",
      question: "전자 1개의 전하량을 1.6 × 10⁻¹⁹ C이라 할 때, 도선의 단면에 2 A의 전류가 4초 동안 흘렀다면 통과한 전자의 총 개수는?",
      options: ["5 × 10¹⁹ 개", "1.28 × 10⁻¹⁸ 개", "2.5 × 10¹⁹ 개", "8 × 10¹⁹ 개"],
      answer: 0,
      explanation: "총 전하량 Q = I·t = 2 × 4 = 8 C. 전자 개수 N = Q / e = 8 / (1.6 × 10⁻¹⁹) = 5 × 10¹⁹ 개입니다."
    },
    {
      id: "s_p1c1_6", chapterId: "p1_c1", lectureNo: 2, type: "mcq", isExam: true,
      examTag: "9급 기출유형",
      question: "정격 100 V, 500 W인 전열기를 50 V 전원에 연결했을 때 소비되는 전력은? (단, 저항은 온도에 무관)",
      options: ["125 W", "250 W", "500 W", "1000 W"],
      answer: 0,
      explanation: "P = V²/R 이므로 저항이 일정할 때 전압이 1/2배가 되면 전력은 (1/2)² = 1/4배가 됩니다. 500 × 1/4 = 125 W!"
    },

    // ================= 3~4강: 커패시터 특성과 연결 =================
    {
      id: "s_p1c2_1", chapterId: "p1_c2", lectureNo: 3, type: "ox", isExam: true,
      examTag: "9급 기출유형",
      question: "커패시터(콘덴서)는 직류(DC) 정상상태에서 단락(Short) 회로처럼 동작한다.",
      answer: "X",
      explanation: "DC 정상상태에서는 전압 변화(dv/dt)가 0이므로 i = C(dv/dt) = 0 A가 되어 개방(Open) 회로처럼 동작합니다."
    },
    {
      id: "s_p1c2_2", chapterId: "p1_c2", lectureNo: 3, type: "ox", isExam: false,
      question: "커패시터 양단의 전압은 순간적으로 불연속하게 급변할 수 없다.",
      answer: "O",
      explanation: "전압이 순간 급변하면 dv/dt = ∞가 되어 무한대의 전류가 필요하므로, 커패시터 전압은 연속성을 유지합니다."
    },
    {
      id: "s_p1c2_3", chapterId: "p1_c2", lectureNo: 4, type: "ox", isExam: true,
      examTag: "9급 기출유형",
      question: "서로 다른 두 커패시터 C₁, C₂를 직렬 연결하여 전압을 인가하면, 정전용량이 큰 커패시터에 더 높은 전압이 걸린다.",
      answer: "X",
      explanation: "직렬 연결된 커패시터는 전하량 Q가 같으므로 V = Q/C에 따라 정전용량 C가 '작은' 쪽에 더 높은 전압이 걸립니다! (V₁ = V · C₂/(C₁+C₂))"
    },
    {
      id: "s_p1c2_4", chapterId: "p1_c2", lectureNo: 4, type: "mcq", isExam: true,
      examTag: "9급 국가직 스타일",
      question: "정전용량이 3 μF과 6 μF인 두 커패시터를 직렬 연결하고 양단에 12 V를 인가했다. 3 μF 커패시터에 걸리는 전압은?",
      options: ["8 V", "4 V", "6 V", "9 V"],
      answer: 0,
      explanation: "커패시터 직렬 전압분배는 상대편 용량이 분자! V₁ = 12 × 6 / (3 + 6) = 72 / 9 = 8 V. (또는 C_eq = 2 μF → Q = 24 μC → V₁ = 24/3 = 8 V)"
    },
    {
      id: "s_p1c2_5", chapterId: "p1_c2", lectureNo: 4, type: "mcq", isExam: true,
      examTag: "9급 지방직 스타일",
      question: "동일한 커패시터 C를 n개 병렬 연결했을 때의 합성 정전용량은 n개 직렬 연결했을 때의 몇 배인가?",
      options: ["n² 배", "n 배", "2n 배", "1 / n² 배"],
      answer: 0,
      explanation: "병렬 합성 C_p = nC, 직렬 합성 C_s = C/n 이므로 C_p / C_s = (nC) / (C/n) = n² 배입니다."
    },
    {
      id: "s_p1c2_6", chapterId: "p1_c2", lectureNo: 3, type: "mcq", isExam: true,
      examTag: "9급 기출유형",
      question: "20 μF 커패시터에 100 V를 충전했을 때 축적되는 정전에너지는?",
      options: ["0.1 J", "0.2 J", "1 J", "0.01 J"],
      answer: 0,
      explanation: "W = ½CV² = ½ × (20 × 10⁻⁶) × (100)² = 10 × 10⁻⁶ × 10⁴ = 0.1 J 입니다."
    },

    // ================= 5강: 소자의 물리적 구조 (9급 최빈출!) =================
    {
      id: "s_p1c3_1", chapterId: "p1_c3", lectureNo: 5, type: "mcq", isExam: true,
      examTag: "9급 초단골 기출",
      question: "저항이 5 Ω인 균일한 원통형 도선을 부피 변화 없이 잡아당겨 길이를 3배로 늘렸을 때, 변화된 저항값은?",
      options: ["45 Ω", "15 Ω", "30 Ω", "5/3 Ω"],
      answer: 0,
      explanation: "부피(V = A·l)가 일정할 때 길이가 n배가 되면 단면적 A는 1/n배가 되므로, R' = ρ(nl / (A/n)) = n²R! 따라서 3² × 5 = 45 Ω입니다."
    },
    {
      id: "s_p1c3_2", chapterId: "p1_c3", lectureNo: 5, type: "mcq", isExam: true,
      examTag: "9급 기출유형",
      question: "평행판 커패시터의 극판 면적을 2배로 늘리고, 극판 사이 거리를 1/2배로 줄인 뒤, 비유전율이 3인 유전체를 채우면 정전용량은 처음의 몇 배가 되는가?",
      options: ["12배", "6배", "4배", "3배"],
      answer: 0,
      explanation: "C = ε₀εᵣ(A/d)에서 εᵣ=3, A→2A, d→d/2 이므로 C' = 3 × (2 / 0.5) × C = 12C 입니다."
    },
    {
      id: "s_p1c3_3", chapterId: "p1_c3", lectureNo: 5, type: "ox", isExam: true,
      examTag: "9급 기출유형",
      question: "일정한 직류 전압원 V가 계속 연결된 평행판 커패시터 사이에 유전체(εᵣ > 1)를 삽입하면, 축적 에너지는 증가한다.",
      answer: "O",
      explanation: "전원이 연결되어 V가 일정할 때 C가 εᵣ배 증가하므로, W = ½CV² 역시 εᵣ배 증가합니다! (반대로 전원을 분리해 Q가 일정할 때는 W = Q²/(2C)이므로 감소!)"
    },
    {
      id: "s_p1c3_4", chapterId: "p1_c3", lectureNo: 5, type: "mcq", isExam: true,
      examTag: "9급 기출유형",
      question: "전하 Q가 충전된 평행판 커패시터를 전원에서 분리한 상태에서 극판 간격 d를 2배로 넓히면, 축적 에너지 W는 어떻게 변하는가?",
      options: ["2배로 증가한다", "1/2배로 감소한다", "4배로 증가한다", "변화 없다"],
      answer: 0,
      explanation: "전원 분리 시 전하량 Q가 일정! d가 2배 → C = εA/d는 1/2배 → W = Q²/(2C)는 2배로 증가합니다. (외력이 극판을 당기며 일을 했기 때문)"
    },
    {
      id: "s_p1c3_5", chapterId: "p1_c3", lectureNo: 5, type: "mcq", isExam: true,
      examTag: "9급 기출유형",
      question: "단면적과 길이가 일정한 솔레노이드 코일의 권수(감은 수) N을 2배로 늘리면, 자기인덕턴스 L은 몇 배가 되는가?",
      options: ["4배", "2배", "8배", "1/2배"],
      answer: 0,
      explanation: "솔레노이드 인덕턴스 L = μN²A / l 이므로 권수 N의 제곱에 비례합니다. N이 2배면 L은 4배!"
    },
    {
      id: "s_p1c3_6", chapterId: "p1_c3", lectureNo: 5, type: "ox", isExam: false,
      question: "같은 재질과 길이를 가진 원형 도선의 지름을 2배로 늘리면, 저항값은 1/2배가 된다.",
      answer: "X",
      explanation: "원형 단면적 A = π(d/2)² 이므로 지름이 2배가 되면 단면적은 4배가 되어 저항은 1/4배가 됩니다."
    },

    // ================= 6강: 인덕턴스 =================
    {
      id: "s_p1c4_1", chapterId: "p1_c4", lectureNo: 6, type: "ox", isExam: true,
      examTag: "9급 기출유형",
      question: "인덕터(코일)는 직류(DC) 정상상태에서 단락(Short) 회로처럼 동작한다.",
      answer: "O",
      explanation: "DC 정상상태에서는 전류 변화율 di/dt = 0 이므로 v = L(di/dt) = 0 V가 되어 단락(Short)과 같습니다."
    },
    {
      id: "s_p1c4_2", chapterId: "p1_c4", lectureNo: 6, type: "ox", isExam: false,
      question: "상호유도가 없는 인덕터를 병렬 연결하면 합성 인덕턴스는 각 인덕턴스의 합(L₁ + L₂)이다.",
      answer: "X",
      explanation: "상호유도가 없는 인덕터의 연결 공식은 저항과 동일합니다! 직렬이 L₁ + L₂이고, 병렬은 1/L_eq = 1/L₁ + 1/L₂ 입니다."
    },
    {
      id: "s_p1c4_3", chapterId: "p1_c4", lectureNo: 6, type: "mcq", isExam: true,
      examTag: "9급 기출유형",
      question: "4 H의 인덕터에 흐르는 전류가 0.2초 동안 2 A에서 7 A로 일정하게 증가할 때, 인덕터 양단에 유도되는 전압의 크기는?",
      options: ["100 V", "50 V", "20 V", "40 V"],
      answer: 0,
      explanation: "v = L · (Δi / Δt) = 4 × (7 - 2) / 0.2 = 4 × 25 = 100 V 입니다."
    },
    {
      id: "s_p1c4_4", chapterId: "p1_c4", lectureNo: 6, type: "mcq", isExam: true,
      examTag: "9급 기출유형",
      question: "인덕턴스 20 mH인 코일에 10 A의 직류 전류가 흐를 때 축적되는 자계 에너지는?",
      options: ["1 J", "2 J", "0.5 J", "10 J"],
      answer: 0,
      explanation: "W = ½LI² = ½ × (20 × 10⁻³) × 10² = 10 × 10⁻³ × 100 = 1 J 입니다."
    },

    // ================= 7강: 저항의 직/병렬 회로 (현재 진도!) =================
    {
      id: "s_p2c1_1", chapterId: "p2_c1", lectureNo: 7, type: "ox", isExam: false,
      question: "두 저항 R₁, R₂가 병렬 연결되어 있을 때, 저항값이 더 큰 쪽에 더 큰 전류가 흐른다.",
      answer: "X",
      explanation: "병렬에서는 양단 전압이 같으므로 I = V/R에 따라 저항이 작은 쪽에 더 큰 전류가 흐릅니다. (전류분배: 상대편 저항이 분자!)"
    },
    {
      id: "s_p2c1_2", chapterId: "p2_c1", lectureNo: 7, type: "mcq", isExam: true,
      examTag: "9급 국가직 스타일",
      question: "3 Ω과 6 Ω의 저항을 직렬 연결한 뒤, 이 조합에 다시 9 Ω 저항을 병렬 연결했다. 전체 합성저항은?",
      options: ["4.5 Ω", "9 Ω", "18 Ω", "2 Ω"],
      answer: 0,
      explanation: "3 Ω + 6 Ω = 9 Ω(직렬). 이제 9 Ω과 9 Ω을 병렬 연결하면 9 / 2 = 4.5 Ω입니다."
    },
    {
      id: "s_p2c1_3", chapterId: "p2_c1", lectureNo: 7, type: "mcq", isExam: true,
      examTag: "9급 기출유형",
      question: "저항 R₁ = 4 Ω, R₂ = 12 Ω을 병렬 연결하여 일정 전압을 인가했을 때, 소비전력의 비 P₁ : P₂는?",
      options: ["3 : 1", "1 : 3", "9 : 1", "1 : 9"],
      answer: 0,
      explanation: "병렬 연결은 전압 V가 같으므로 P = V²/R ∝ 1/R! 저항에 반비례하므로 P₁ : P₂ = (1/4) : (1/12) = 3 : 1 입니다."
    },
    {
      id: "s_p2c1_4", chapterId: "p2_c1", lectureNo: 7, type: "mcq", isExam: true,
      examTag: "9급 기출유형",
      question: "10 Ω 저항 3개가 Δ(델타) 결선되어 있을 때, 이를 등가 Y(와이) 결선으로 변환한 각 저항값은?",
      options: ["10/3 Ω", "30 Ω", "10 Ω", "5 Ω"],
      answer: 0,
      explanation: "동일 저항 변환 공식: R_Y = R_Δ / 3 = 10/3 Ω (반대로 Y→Δ는 3배!)"
    },
    {
      id: "s_p2c1_5", chapterId: "p2_c1", lectureNo: 7, type: "ox", isExam: true,
      examTag: "9급 기출유형",
      question: "서로 다른 두 저항 R₁, R₂를 직렬 연결했을 때, 소비전력은 저항값이 큰 쪽에서 더 크게 소비된다.",
      answer: "O",
      explanation: "직렬 연결은 전류 I가 동일하므로 P = I²R ∝ R, 즉 저항이 큰 쪽이 더 많은 전력을 소비합니다."
    },

    // ================= 8강: 측정계기 =================
    {
      id: "s_p2c3_1", chapterId: "p2_c3", lectureNo: 8, type: "ox", isExam: true,
      examTag: "9급 기출유형",
      question: "전류계는 측정하려는 회로에 직렬로 연결하며, 내부저항이 클수록 이상적이다.",
      answer: "X",
      explanation: "전류계는 직렬 연결이 맞지만, 회로 전류에 영향을 주지 않도록 내부저항이 매우 작아야(이상적 0 Ω) 합니다."
    },
    {
      id: "s_p2c3_2", chapterId: "p2_c3", lectureNo: 8, type: "mcq", isExam: true,
      examTag: "9급 기출유형",
      question: "내부저항이 90 Ω인 전류계의 측정 범위를 10배로 확대하기 위해 병렬로 연결해야 할 분류기 저항 R_s는?",
      options: ["10 Ω", "810 Ω", "9 Ω", "900 Ω"],
      answer: 0,
      explanation: "분류기 공식 R_s = R_a / (m - 1) = 90 / (10 - 1) = 90 / 9 = 10 Ω입니다."
    },
    {
      id: "s_p2c3_3", chapterId: "p2_c3", lectureNo: 8, type: "mcq", isExam: true,
      examTag: "9급 기출유형",
      question: "내부저항이 1 kΩ이고 최대눈금이 10 V인 전압계로 100 V까지 측정하려 할 때, 직렬로 연결할 배율기 저항은?",
      options: ["9 kΩ", "10 kΩ", "11 kΩ", "100 Ω"],
      answer: 0,
      explanation: "배율 m = 100 / 10 = 10배. 배율기 R_m = (m - 1)·R_v = (10 - 1) × 1 kΩ = 9 kΩ입니다."
    },

    // ================= 9강: 마디/루프/메쉬/가지 & KCL/KVL =================
    {
      id: "s_p2c4_1", chapterId: "p2_c4", lectureNo: 9, type: "ox", isExam: true,
      examTag: "9급 기출유형",
      question: "키르히호프 전류법칙(KCL)은 에너지 보존 법칙에 근거한다.",
      answer: "X",
      explanation: "KCL은 전하량 보존 법칙, KVL이 에너지 보존 법칙에 근거합니다!"
    },
    {
      id: "s_p2c4_2", chapterId: "p2_c4", lectureNo: 9, type: "mcq", isExam: true,
      examTag: "9급 기출유형",
      question: "가지(Branch)가 7개, 마디(Node)가 4개인 연결 회로망에서 독립 망로(Mesh) 방정식의 개수는?",
      options: ["4개", "3개", "5개", "2개"],
      answer: 0,
      explanation: "독립 망로 방정식 수 l = b - n + 1 = 7 - 4 + 1 = 4개입니다. (독립 마디 방정식은 n - 1 = 3개)"
    },

    // ================= 10~11강: 마디전압법 & 망로전류법 =================
    {
      id: "s_p2c6_1", chapterId: "p2_c6", lectureNo: 10, type: "ox", isExam: true,
      examTag: "9급 기출유형",
      question: "마디전압법(Node-Voltage Method)은 각 비기준 마디에 KCL을 적용하여 방정식을 세운다.",
      answer: "O",
      explanation: "마디전압법은 KCL 기반, 망로전류법은 KVL 기반입니다."
    },
    {
      id: "s_p2c7_1", chapterId: "p2_c7", lectureNo: 11, type: "ox", isExam: true,
      examTag: "9급 기출유형",
      question: "망로전류법(Mesh-Current Method)은 비평면 회로에도 제약 없이 적용할 수 있다.",
      answer: "X",
      explanation: "망로전류법은 평면회로(도선 교차 없이 그릴 수 있는 회로)에만 적용 가능합니다. 비평면 회로는 마디전압법을 씁니다."
    },

    // ================= 12~13강: 전원의 합성 & 변환 =================
    {
      id: "s_p2c2_1", chapterId: "p2_c2", lectureNo: 12, type: "ox", isExam: true,
      examTag: "9급 기출유형",
      question: "이상적인 전압원의 내부저항은 0 Ω이고, 이상적인 전류원의 내부저항은 ∞ Ω이다.",
      answer: "O",
      explanation: "이상적 전압원은 내부저항 0 Ω, 이상적 전류원은 내부저항 ∞ Ω입니다."
    },
    {
      id: "s_p2c2_2", chapterId: "p2_c2", lectureNo: 12, type: "ox", isExam: false,
      question: "전압값이 서로 다른 두 이상적 전압원은 병렬로 직접 연결할 수 있다.",
      answer: "X",
      explanation: "병렬 단자 전압은 같아야 하므로(KVL), 값이 다른 이상적 전압원의 병렬 연결은 불가능합니다."
    },

    // ================= 14~16강: 테브난·노턴·중첩·최대전력 =================
    {
      id: "s_p2c8_1", chapterId: "p2_c8", lectureNo: 16, type: "ox", isExam: true,
      examTag: "9급 초단골 기출",
      question: "중첩의 원리를 이용하여 각 전원에 의한 소비전력을 따로 구해 더하면 전체 소비전력을 구할 수 있다.",
      answer: "X",
      explanation: "전력(P = I²R)은 비선형이므로 중첩의 원리를 적용할 수 없습니다! 전압과 전류만 중첩 가능합니다."
    },
    {
      id: "s_p2c8_2", chapterId: "p2_c8", lectureNo: 14, type: "ox", isExam: true,
      examTag: "9급 기출유형",
      question: "직류 회로에서 부하에 최대전력이 전달될 때(R_L = R_th), 전원의 전력 전달 효율은 50%이다.",
      answer: "O",
      explanation: "내부저항 R_th와 부하저항 R_L이 같으므로 전체 전력의 절반만 부하에 전달되어 효율은 50%입니다."
    },
    {
      id: "s_p2c8_3", chapterId: "p2_c8", lectureNo: 14, type: "ox", isExam: true,
      examTag: "9급 기출유형",
      question: "테브난 등가저항을 구할 때 독립 전압원은 단락(Short), 독립 전류원은 개방(Open)으로 처리한다.",
      answer: "O",
      explanation: "독립전원 제거 시 V=0(단락), I=0(개방)으로 처리합니다. 단, 종속전원은 절대 제거하지 않습니다!"
    },

    // ================= 17~18강: 휘스톤 브리지 =================
    {
      id: "s_p2c9_1", chapterId: "p2_c9", lectureNo: 18, type: "ox", isExam: true,
      examTag: "9급 기출유형",
      question: "휘트스톤 브리지에서 대변 저항의 곱이 같을 때(R₁R₄ = R₂R₃) 중앙 검류계에 흐르는 전류는 0 A이다.",
      answer: "O",
      explanation: "평형 조건(R₁R₄ = R₂R₃)을 만족하면 중앙 두 마디의 전위가 같아 검류계 전류가 0 A가 됩니다."
    }
  ]
};
