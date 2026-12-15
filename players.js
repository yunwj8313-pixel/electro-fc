// ============================================================
// 일렉트로 FC (Electro FC) - 초대형 선수 데이터베이스 (185명+)
// 역대 레전드(FC 26/27 아이콘·히어로) + 유럽 5대 리그 현역 선수
// 각 선수의 영문 위키피디아 슬러그(wiki)로 실시간 공식 인물 사진 연동
// ============================================================

window.ELECTRO_LEAGUES = [
  { id: "ALL",    name: "전체 리그",    short: "ALL",    badge: "🌍" },
  { id: "ICON",   name: "역대 레전드",  short: "ICON",   badge: "👑" },
  { id: "PL",     name: "프리미어리그", short: "PL",     badge: "🦁" },
  { id: "LALIGA", name: "라리가",       short: "LaLiga", badge: "🇪🇸" },
  { id: "SERIEA", name: "세리에 A",     short: "SerieA", badge: "🇮🇹" },
  { id: "BUNDES", name: "분데스리가",   short: "Bundes", badge: "🇩🇪" },
  { id: "LIGUE1", name: "리그 1",       short: "Ligue1", badge: "🇫🇷" }
];

window.ELECTRO_PLAYERS = [
  // ==========================================================
  // 👑 역대 레전드 (FC 26/27 ICON & HERO) - 55명
  // ==========================================================
  // GK
  { id: "yashin",       name: "레프 야신",         eng: "YASHIN",        pos: "GK",  role: "GK", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 95, nation: "🇷🇺", wiki: "Lev_Yashin" },
  { id: "buffon",       name: "잔루이지 부폰",      eng: "BUFFON",        pos: "GK",  role: "GK", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 94, nation: "🇮🇹", wiki: "Gianluigi_Buffon" },
  { id: "casillas",     name: "이케르 카시야스",    eng: "CASILLAS",      pos: "GK",  role: "GK", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 93, nation: "🇪🇸", wiki: "Iker_Casillas" },
  { id: "vandersar",    name: "에드윈 반 데르 사르", eng: "VAN DER SAR",   pos: "GK",  role: "GK", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 93, nation: "🇳🇱", wiki: "Edwin_van_der_Sar" },
  { id: "schmeichel",   name: "페테르 슈마이켈",    eng: "SCHMEICHEL",    pos: "GK",  role: "GK", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 92, nation: "🇩🇰", wiki: "Peter_Schmeichel" },
  { id: "kahn",         name: "올리버 칸",         eng: "KAHN",          pos: "GK",  role: "GK", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 93, nation: "🇩🇪", wiki: "Oliver_Kahn" },

  // LB
  { id: "maldini",      name: "파올로 말디니",      eng: "MALDINI",       pos: "LB",  role: "DF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 95, nation: "🇮🇹", wiki: "Paolo_Maldini" },
  { id: "rcarlos",      name: "호베르투 카를루스",   eng: "R. CARLOS",     pos: "LB",  role: "DF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 93, nation: "🇧🇷", wiki: "Roberto_Carlos" },
  { id: "ashleycole",   name: "애슐리 콜",         eng: "ASHLEY COLE",   pos: "LB",  role: "DF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 91, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "Ashley_Cole" },
  { id: "marcelo",      name: "마르셀루",          eng: "MARCELO",       pos: "LB",  role: "DF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 92, nation: "🇧🇷", wiki: "Marcelo_(footballer,_born_1988)" },

  // CB
  { id: "beckenbauer",  name: "프란츠 베켄바우어",   eng: "BECKENBAUER",   pos: "CB",  role: "DF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 96, nation: "🇩🇪", wiki: "Franz_Beckenbauer" },
  { id: "nesta",        name: "알레산드로 네스타",   eng: "NESTA",         pos: "CB",  role: "DF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 93, nation: "🇮🇹", wiki: "Alessandro_Nesta" },
  { id: "cannavaro",    name: "파비오 칸나바로",    eng: "CANNAVARO",     pos: "CB",  role: "DF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 93, nation: "🇮🇹", wiki: "Fabio_Cannavaro" },
  { id: "ramos",        name: "세르히오 라모스",    eng: "RAMOS",         pos: "CB",  role: "DF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 93, nation: "🇪🇸", wiki: "Sergio_Ramos" },
  { id: "puyol",        name: "카를레스 푸욜",      eng: "PUYOL",         pos: "CB",  role: "DF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 92, nation: "🇪🇸", wiki: "Carles_Puyol" },
  { id: "ferdinand",    name: "리오 퍼디난드",      eng: "FERDINAND",     pos: "CB",  role: "DF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 92, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "Rio_Ferdinand" },
  { id: "vidic",        name: "네마냐 비디치",      eng: "VIDIC",         pos: "CB",  role: "DF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 91, nation: "🇷🇸", wiki: "Nemanja_Vidić" },

  // RB
  { id: "cafu",         name: "카푸",              eng: "CAFU",          pos: "RB",  role: "DF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 94, nation: "🇧🇷", wiki: "Cafu" },
  { id: "lahm",         name: "필립 람",           eng: "LAHM",          pos: "RB",  role: "DF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 93, nation: "🇩🇪", wiki: "Philipp_Lahm" },
  { id: "zanetti",      name: "하비에르 사네티",    eng: "ZANETTI",       pos: "RB",  role: "DF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 92, nation: "🇦🇷", wiki: "Javier_Zanetti" },
  { id: "thuram",       name: "릴리앙 튀랑",        eng: "THURAM",        pos: "RB",  role: "DF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 92, nation: "🇫🇷", wiki: "Lilian_Thuram" },

  // CDM
  { id: "matthaus",     name: "로타어 마테우스",    eng: "MATTHAUS",      pos: "CDM", role: "MF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 95, nation: "🇩🇪", wiki: "Lothar_Matthäus" },
  { id: "vieira",       name: "파트리크 비에이라",   eng: "VIEIRA",        pos: "CDM", role: "MF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 94, nation: "🇫🇷", wiki: "Patrick_Vieira" },
  { id: "makelele",     name: "클로드 마켈렐레",    eng: "MAKELELE",      pos: "CDM", role: "MF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 91, nation: "🇫🇷", wiki: "Claude_Makélélé" },
  { id: "rijkaard",     name: "프랑크 레이카르트",   eng: "RIJKAARD",      pos: "CDM", role: "MF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 92, nation: "🇳🇱", wiki: "Frank_Rijkaard" },
  { id: "pirlo",        name: "안드레아 피를로",    eng: "PIRLO",         pos: "CDM", role: "MF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 93, nation: "🇮🇹", wiki: "Andrea_Pirlo" },
  { id: "xabialonso",   name: "사비 알론소",        eng: "XABI ALONSO",   pos: "CDM", role: "MF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 91, nation: "🇪🇸", wiki: "Xabi_Alonso" },

  // CM
  { id: "zidane",       name: "지네딘 지단",        eng: "ZIDANE",        pos: "CM",  role: "MF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 96, nation: "🇫🇷", wiki: "Zinedine_Zidane" },
  { id: "gullit",       name: "루드 굴리트",        eng: "GULLIT",        pos: "CM",  role: "MF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 95, nation: "🇳🇱", wiki: "Ruud_Gullit" },
  { id: "iniesta",      name: "안드레스 이니에스타", eng: "INIESTA",       pos: "CM",  role: "MF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 94, nation: "🇪🇸", wiki: "Andrés_Iniesta" },
  { id: "xavi",         name: "사비 에르난데스",    eng: "XAVI",          pos: "CM",  role: "MF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 94, nation: "🇪🇸", wiki: "Xavi" },
  { id: "kaka",         name: "카카",              eng: "KAKA",          pos: "CM",  role: "MF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 93, nation: "🇧🇷", wiki: "Kaká" },
  { id: "gerrard",      name: "스티븐 제라드",      eng: "GERRARD",       pos: "CM",  role: "MF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 92, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "Steven_Gerrard" },
  { id: "lampard",      name: "프랭크 램파드",      eng: "LAMPARD",       pos: "CM",  role: "MF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 92, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "Frank_Lampard" },
  { id: "scholes",      name: "폴 스콜스",         eng: "SCHOLES",       pos: "CM",  role: "MF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 91, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "Paul_Scholes" },
  { id: "beckham",      name: "데이비드 베컴",      eng: "BECKHAM",       pos: "CM",  role: "MF", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 92, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "David_Beckham" },
  { id: "parkjisung",   name: "박지성",            eng: "PARK JI-SUNG",  pos: "CM",  role: "MF", league: "ICON", club: "HERO 레전드", rarity: "WC",   ovr: 90, nation: "🇰🇷", wiki: "Park_Ji-sung" },

  // LW
  { id: "cr7",          name: "크리스티아누 호날두", eng: "C. RONALDO",    pos: "LW",  role: "FW", league: "ICON", club: "GOAT 레전드", rarity: "ICON", ovr: 97, nation: "🇵🇹", wiki: "Cristiano_Ronaldo" },
  { id: "ronaldinho",   name: "호나우지뉴",        eng: "RONALDINHO",    pos: "LW",  role: "FW", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 95, nation: "🇧🇷", wiki: "Ronaldinho" },
  { id: "henry",        name: "티에리 앙리",        eng: "HENRY",         pos: "LW",  role: "FW", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 95, nation: "🇫🇷", wiki: "Thierry_Henry" },
  { id: "ribery",       name: "프랑크 리베리",      eng: "RIBERY",        pos: "LW",  role: "FW", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 92, nation: "🇫🇷", wiki: "Franck_Ribéry" },
  { id: "hazard",       name: "에덴 아자르",        eng: "HAZARD",        pos: "LW",  role: "FW", league: "ICON", club: "HERO 레전드", rarity: "ICON", ovr: 92, nation: "🇧🇪", wiki: "Eden_Hazard" },
  { id: "neymar",       name: "네이마르",          eng: "NEYMAR JR",     pos: "LW",  role: "FW", league: "ICON", club: "스타 레전드", rarity: "ICON", ovr: 93, nation: "🇧🇷", wiki: "Neymar" },

  // ST
  { id: "pele",         name: "펠레",              eng: "PELE",          pos: "ST",  role: "FW", league: "ICON", club: "GOAT 레전드", rarity: "ICON", ovr: 98, nation: "🇧🇷", wiki: "Pelé" },
  { id: "maradona",     name: "디에고 마라도나",    eng: "MARADONA",      pos: "ST",  role: "FW", league: "ICON", club: "GOAT 레전드", rarity: "ICON", ovr: 97, nation: "🇦🇷", wiki: "Diego_Maradona" },
  { id: "cruyff",       name: "요한 크루이프",      eng: "CRUYFF",        pos: "ST",  role: "FW", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 96, nation: "🇳🇱", wiki: "Johan_Cruyff" },
  { id: "r9",           name: "호나우두 (R9)",      eng: "RONALDO R9",    pos: "ST",  role: "FW", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 97, nation: "🇧🇷", wiki: "Ronaldo_(Brazilian_footballer)" },
  { id: "vanbasten",    name: "마르코 반 바스텐",   eng: "VAN BASTEN",    pos: "ST",  role: "FW", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 94, nation: "🇳🇱", wiki: "Marco_van_Basten" },
  { id: "eusebio",      name: "에우제비우",        eng: "EUSEBIO",       pos: "ST",  role: "FW", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 95, nation: "🇵🇹", wiki: "Eusébio" },
  { id: "rooney",       name: "웨인 루니",         eng: "ROONEY",        pos: "ST",  role: "FW", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 92, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "Wayne_Rooney" },
  { id: "drogba",       name: "디디에 드로그바",    eng: "DROGBA",        pos: "ST",  role: "FW", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 92, nation: "🇨🇮", wiki: "Didier_Drogba" },
  { id: "zlatan",       name: "즐라탄 이브라히모비치", eng: "IBRAHIMOVIC", pos: "ST",  role: "FW", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 93, nation: "🇸🇪", wiki: "Zlatan_Ibrahimović" },
  { id: "chabumkun",    name: "차범근",            eng: "CHA BUM-KUN",   pos: "ST",  role: "FW", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 91, nation: "🇰🇷", wiki: "Cha_Bum-kun" },

  // RW
  { id: "messi",        name: "리오넬 메시",        eng: "MESSI",         pos: "RW",  role: "FW", league: "ICON", club: "GOAT 레전드", rarity: "ICON", ovr: 98, nation: "🇦🇷", wiki: "Lionel_Messi" },
  { id: "figo",         name: "루이스 피구",        eng: "FIGO",          pos: "RW",  role: "FW", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 93, nation: "🇵🇹", wiki: "Luís_Figo" },
  { id: "robben",       name: "아르연 로벤",        eng: "ROBBEN",        pos: "RW",  role: "FW", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 93, nation: "🇳🇱", wiki: "Arjen_Robben" },
  { id: "bale",         name: "가레스 베일",        eng: "BALE",          pos: "RW",  role: "FW", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 92, nation: "🏴󠁧󠁢󠁷󠁬󠁳󠁿", wiki: "Gareth_Bale" },
  { id: "garrincha",    name: "가린샤",            eng: "GARRINCHA",     pos: "RW",  role: "FW", league: "ICON", club: "ICON 레전드", rarity: "ICON", ovr: 94, nation: "🇧🇷", wiki: "Garrincha" },

  // ==========================================================
  // 🦁 프리미어리그 (PL) - 38명
  // ==========================================================
  // GK
  { id: "alisson",      name: "알리송 베케르",      eng: "ALISSON",       pos: "GK",  role: "GK", league: "PL", club: "리버풀",          rarity: "WC",   ovr: 89, nation: "🇧🇷", wiki: "Alisson_Becker" },
  { id: "ederson",      name: "에데르송",          eng: "EDERSON",       pos: "GK",  role: "GK", league: "PL", club: "맨체스터 시티",    rarity: "GOLD", ovr: 87, nation: "🇧🇷", wiki: "Ederson_(footballer,_born_1993)" },
  { id: "raya",         name: "다비드 라야",        eng: "DAVID RAYA",    pos: "GK",  role: "GK", league: "PL", club: "아스널",          rarity: "GOLD", ovr: 86, nation: "🇪🇸", wiki: "David_Raya" },
  { id: "emimartinez",  name: "에밀리아노 마르티네스", eng: "E. MARTINEZ", pos: "GK",  role: "GK", league: "PL", club: "아스톤 빌라",      rarity: "GOLD", ovr: 88, nation: "🇦🇷", wiki: "Emiliano_Martínez" },

  // LB
  { id: "gvardiol",     name: "요슈코 그바르디올",   eng: "GVARDIOL",      pos: "LB",  role: "DF", league: "PL", club: "맨체스터 시티",    rarity: "WC",   ovr: 88, nation: "🇭🇷", wiki: "Joško_Gvardiol" },
  { id: "robertson",    name: "앤디 로버트슨",      eng: "ROBERTSON",     pos: "LB",  role: "DF", league: "PL", club: "리버풀",          rarity: "GOLD", ovr: 85, nation: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", wiki: "Andy_Robertson" },
  { id: "cucurella",    name: "마르크 쿠쿠렐라",    eng: "CUCURELLA",     pos: "LB",  role: "DF", league: "PL", club: "첼시",            rarity: "RARE", ovr: 84, nation: "🇪🇸", wiki: "Marc_Cucurella" },
  { id: "udogie",       name: "데스티니 우도기",    eng: "UDOGIE",        pos: "LB",  role: "DF", league: "PL", club: "토트넘",          rarity: "RARE", ovr: 83, nation: "🇮🇹", wiki: "Destiny_Udogie" },

  // CB
  { id: "vandijk",      name: "버질 반 다이크",     eng: "VAN DIJK",      pos: "CB",  role: "DF", league: "PL", club: "리버풀",          rarity: "WC",   ovr: 91, nation: "🇳🇱", wiki: "Virgil_van_Dijk" },
  { id: "saliba",       name: "윌리엄 살리바",      eng: "SALIBA",        pos: "CB",  role: "DF", league: "PL", club: "아스널",          rarity: "WC",   ovr: 90, nation: "🇫🇷", wiki: "William_Saliba" },
  { id: "dias",         name: "후벵 디아스",        eng: "RUBEN DIAS",    pos: "CB",  role: "DF", league: "PL", club: "맨체스터 시티",    rarity: "GOLD", ovr: 88, nation: "🇵🇹", wiki: "Rúben_Dias" },
  { id: "gabriel",      name: "가브리엘 마갈량이스", eng: "GABRIEL",       pos: "CB",  role: "DF", league: "PL", club: "아스널",          rarity: "GOLD", ovr: 88, nation: "🇧🇷", wiki: "Gabriel_Magalhães" },
  { id: "vandeven",     name: "미키 판 더 펜",      eng: "VAN DE VEN",    pos: "CB",  role: "DF", league: "PL", club: "토트넘",          rarity: "RARE", ovr: 85, nation: "🇳🇱", wiki: "Micky_van_de_Ven" },
  { id: "romero",       name: "크리스티안 로메로",   eng: "ROMERO",        pos: "CB",  role: "DF", league: "PL", club: "토트넘",          rarity: "GOLD", ovr: 86, nation: "🇦🇷", wiki: "Cristian_Romero" },

  // RB
  { id: "taa",          name: "알렉산더-아놀드",    eng: "ALEXANDER-ARNOLD", pos: "RB", role: "DF", league: "PL", club: "리버풀",        rarity: "WC",   ovr: 89, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "Trent_Alexander-Arnold" },
  { id: "reecejames",   name: "리스 제임스",        eng: "REECE JAMES",   pos: "RB",  role: "DF", league: "PL", club: "첼시",            rarity: "RARE", ovr: 84, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "Reece_James_(footballer,_born_1999)" },
  { id: "pedroporro",   name: "페드로 포로",        eng: "PEDRO PORRO",   pos: "RB",  role: "DF", league: "PL", club: "토트넘",          rarity: "RARE", ovr: 84, nation: "🇪🇸", wiki: "Pedro_Porro" },

  // CDM
  { id: "rodri",        name: "로드리",            eng: "RODRI",         pos: "CDM", role: "MF", league: "PL", club: "맨체스터 시티",    rarity: "WC",   ovr: 92, nation: "🇪🇸", wiki: "Rodri_(footballer,_born_1996)" },
  { id: "rice",         name: "데클런 라이스",      eng: "DECLAN RICE",   pos: "CDM", role: "MF", league: "PL", club: "아스널",          rarity: "WC",   ovr: 89, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "Declan_Rice" },
  { id: "caicedo",      name: "모이세스 카이세도",   eng: "CAICEDO",       pos: "CDM", role: "MF", league: "PL", club: "첼시",            rarity: "GOLD", ovr: 86, nation: "🇪🇨", wiki: "Moisés_Caicedo" },
  { id: "guimaraes",    name: "브루노 기마랑이스",   eng: "GUIMARAES",     pos: "CDM", role: "MF", league: "PL", club: "뉴캐슬",          rarity: "GOLD", ovr: 86, nation: "🇧🇷", wiki: "Bruno_Guimarães" },

  // CM
  { id: "kdb",          name: "케빈 데브라이너",    eng: "DE BRUYNE",     pos: "CM",  role: "MF", league: "PL", club: "맨체스터 시티",    rarity: "WC",   ovr: 91, nation: "🇧🇪", wiki: "Kevin_De_Bruyne" },
  { id: "odegaard",     name: "마르틴 외데고르",    eng: "ODEGAARD",      pos: "CM",  role: "MF", league: "PL", club: "아스널",          rarity: "WC",   ovr: 90, nation: "🇳🇴", wiki: "Martin_Ødegaard" },
  { id: "palmer",       name: "콜 파머",           eng: "COLE PALMER",   pos: "CM",  role: "MF", league: "PL", club: "첼시",            rarity: "WC",   ovr: 89, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "Cole_Palmer" },
  { id: "bruno",        name: "브루노 페르난데스",   eng: "B. FERNANDES",  pos: "CM",  role: "MF", league: "PL", club: "맨체스터 유나이티드", rarity: "GOLD", ovr: 88, nation: "🇵🇹", wiki: "Bruno_Fernandes" },
  { id: "macallister",  name: "맥 알리스터",        eng: "MAC ALLISTER",  pos: "CM",  role: "MF", league: "PL", club: "리버풀",          rarity: "GOLD", ovr: 87, nation: "🇦🇷", wiki: "Alexis_Mac_Allister" },
  { id: "bsilva",       name: "베르나르두 실바",    eng: "B. SILVA",      pos: "CM",  role: "MF", league: "PL", club: "맨체스터 시티",    rarity: "GOLD", ovr: 88, nation: "🇵🇹", wiki: "Bernardo_Silva" },
  { id: "maddison",     name: "제임스 매디슨",      eng: "MADDISON",      pos: "CM",  role: "MF", league: "PL", club: "토트넘",          rarity: "RARE", ovr: 85, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "James_Maddison" },

  // LW
  { id: "son",          name: "손흥민",            eng: "SON HEUNG-MIN", pos: "LW",  role: "FW", league: "PL", club: "토트넘",          rarity: "WC",   ovr: 90, nation: "🇰🇷", wiki: "Son_Heung-min" },
  { id: "foden",        name: "필 포든",           eng: "PHIL FODEN",    pos: "LW",  role: "FW", league: "PL", club: "맨체스터 시티",    rarity: "WC",   ovr: 89, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "Phil_Foden" },
  { id: "luisdiaz",     name: "루이스 디아스",      eng: "LUIS DIAZ",     pos: "LW",  role: "FW", league: "PL", club: "리버풀",          rarity: "GOLD", ovr: 87, nation: "🇨🇴", wiki: "Luis_Díaz_(Colombian_footballer)" },
  { id: "martinelli",   name: "가브리엘 마르티넬리", eng: "MARTINELLI",    pos: "LW",  role: "FW", league: "PL", club: "아스널",          rarity: "RARE", ovr: 84, nation: "🇧🇷", wiki: "Gabriel_Martinelli" },

  // ST
  { id: "haaland",      name: "엘링 홀란드",        eng: "HAALAND",       pos: "ST",  role: "FW", league: "PL", club: "맨체스터 시티",    rarity: "WC",   ovr: 92, nation: "🇳🇴", wiki: "Erling_Haaland" },
  { id: "isak",         name: "알렉산데르 이삭",    eng: "ISAK",          pos: "ST",  role: "FW", league: "PL", club: "뉴캐슬",          rarity: "WC",   ovr: 89, nation: "🇸🇪", wiki: "Alexander_Isak" },
  { id: "watkins",      name: "올리 왓킨스",        eng: "WATKINS",       pos: "ST",  role: "FW", league: "PL", club: "아스톤 빌라",      rarity: "GOLD", ovr: 86, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "Ollie_Watkins" },
  { id: "hwang",        name: "황희찬",            eng: "HWANG HEE-CHAN",pos: "ST",  role: "FW", league: "PL", club: "울버햄프턴",       rarity: "RARE", ovr: 83, nation: "🇰🇷", wiki: "Hwang_Hee-chan" },

  // RW
  { id: "salah",        name: "모하메드 살라",      eng: "SALAH",         pos: "RW",  role: "FW", league: "PL", club: "리버풀",          rarity: "WC",   ovr: 91, nation: "🇪🇬", wiki: "Mohamed_Salah" },
  { id: "saka",         name: "부카요 사카",        eng: "SAKA",          pos: "RW",  role: "FW", league: "PL", club: "아스널",          rarity: "WC",   ovr: 90, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "Bukayo_Saka" },
  { id: "kulusevski",   name: "데얀 쿨루셉스키",    eng: "KULUSEVSKI",    pos: "RW",  role: "FW", league: "PL", club: "토트넘",          rarity: "RARE", ovr: 85, nation: "🇸🇪", wiki: "Dejan_Kulusevski" },

  // ==========================================================
  // 🇪🇸 라리가 (La Liga) - 29명
  // ==========================================================
  // GK
  { id: "courtois",     name: "티보 쿠르투아",      eng: "COURTOIS",      pos: "GK",  role: "GK", league: "LALIGA", club: "레알 마드리드",     rarity: "WC",   ovr: 90, nation: "🇧🇪", wiki: "Thibaut_Courtois" },
  { id: "oblak",        name: "얀 오블락",         eng: "OBLAK",         pos: "GK",  role: "GK", league: "LALIGA", club: "아틀레티코 마드리드", rarity: "GOLD", ovr: 88, nation: "🇸🇮", wiki: "Jan_Oblak" },
  { id: "terstegen",    name: "테어 슈테겐",        eng: "TER STEGEN",    pos: "GK",  role: "GK", league: "LALIGA", club: "FC 바르셀로나",     rarity: "GOLD", ovr: 88, nation: "🇩🇪", wiki: "Marc-André_ter_Stegen" },

  // LB
  { id: "balde",        name: "알레한드로 발데",    eng: "BALDE",         pos: "LB",  role: "DF", league: "LALIGA", club: "FC 바르셀로나",     rarity: "RARE", ovr: 84, nation: "🇪🇸", wiki: "Alejandro_Balde" },
  { id: "fmendy",       name: "페를랑 멘디",        eng: "F. MENDY",      pos: "LB",  role: "DF", league: "LALIGA", club: "레알 마드리드",     rarity: "RARE", ovr: 84, nation: "🇫🇷", wiki: "Ferland_Mendy" },

  // CB
  { id: "rudiger",      name: "안토니오 뤼디거",    eng: "RUDIGER",       pos: "CB",  role: "DF", league: "LALIGA", club: "레알 마드리드",     rarity: "WC",   ovr: 89, nation: "🇩🇪", wiki: "Antonio_Rüdiger" },
  { id: "araujo",       name: "로날드 아라우호",    eng: "ARAUJO",        pos: "CB",  role: "DF", league: "LALIGA", club: "FC 바르셀로나",     rarity: "GOLD", ovr: 87, nation: "🇺🇾", wiki: "Ronald_Araújo" },
  { id: "militao",      name: "에데르 밀리탕",      eng: "MILITAO",       pos: "CB",  role: "DF", league: "LALIGA", club: "레알 마드리드",     rarity: "GOLD", ovr: 86, nation: "🇧🇷", wiki: "Éder_Militão" },
  { id: "cubarsi",      name: "파우 쿠바르시",      eng: "CUBARSI",       pos: "CB",  role: "DF", league: "LALIGA", club: "FC 바르셀로나",     rarity: "RARE", ovr: 84, nation: "🇪🇸", wiki: "Pau_Cubarsí" },

  // RB
  { id: "carvajal",     name: "다니 카르바할",      eng: "CARVAJAL",      pos: "RB",  role: "DF", league: "LALIGA", club: "레알 마드리드",     rarity: "GOLD", ovr: 87, nation: "🇪🇸", wiki: "Dani_Carvajal" },
  { id: "kounde",       name: "쥘 쿤데",           eng: "KOUNDE",        pos: "RB",  role: "DF", league: "LALIGA", club: "FC 바르셀로나",     rarity: "GOLD", ovr: 87, nation: "🇫🇷", wiki: "Jules_Koundé" },

  // CDM
  { id: "tchouameni",   name: "오렐리앵 추아메니",   eng: "TCHOUAMENI",    pos: "CDM", role: "MF", league: "LALIGA", club: "레알 마드리드",     rarity: "GOLD", ovr: 86, nation: "🇫🇷", wiki: "Aurélien_Tchouaméni" },
  { id: "camavinga",    name: "에두아르도 카마빙가", eng: "CAMAVINGA",     pos: "CDM", role: "MF", league: "LALIGA", club: "레알 마드리드",     rarity: "GOLD", ovr: 86, nation: "🇫🇷", wiki: "Eduardo_Camavinga" },
  { id: "dejong",       name: "프렝키 데 용",       eng: "DE JONG",       pos: "CDM", role: "MF", league: "LALIGA", club: "FC 바르셀로나",     rarity: "GOLD", ovr: 87, nation: "🇳🇱", wiki: "Frenkie_de_Jong" },

  // CM
  { id: "bellingham",   name: "주드 벨링엄",        eng: "BELLINGHAM",    pos: "CM",  role: "MF", league: "LALIGA", club: "레알 마드리드",     rarity: "WC",   ovr: 91, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "Jude_Bellingham" },
  { id: "valverde",     name: "페데리코 발베르데",   eng: "VALVERDE",      pos: "CM",  role: "MF", league: "LALIGA", club: "레알 마드리드",     rarity: "WC",   ovr: 90, nation: "🇺🇾", wiki: "Federico_Valverde" },
  { id: "modric",       name: "루카 모드리치",      eng: "MODRIC",        pos: "CM",  role: "MF", league: "LALIGA", club: "레알 마드리드",     rarity: "WC",   ovr: 89, nation: "🇭🇷", wiki: "Luka_Modrić" },
  { id: "pedri",        name: "페드리",            eng: "PEDRI",         pos: "CM",  role: "MF", league: "LALIGA", club: "FC 바르셀로나",     rarity: "WC",   ovr: 90, nation: "🇪🇸", wiki: "Pedri" },
  { id: "gavi",         name: "가비",              eng: "GAVI",          pos: "CM",  role: "MF", league: "LALIGA", club: "FC 바르셀로나",     rarity: "RARE", ovr: 85, nation: "🇪🇸", wiki: "Gavi_(footballer)" },
  { id: "olmo",         name: "다니 올모",         eng: "DANI OLMO",     pos: "CM",  role: "MF", league: "LALIGA", club: "FC 바르셀로나",     rarity: "GOLD", ovr: 86, nation: "🇪🇸", wiki: "Dani_Olmo" },

  // LW
  { id: "vini",         name: "비니시우스 주니오르", eng: "VINICIUS JR",   pos: "LW",  role: "FW", league: "LALIGA", club: "레알 마드리드",     rarity: "WC",   ovr: 92, nation: "🇧🇷", wiki: "Vinícius_Júnior" },
  { id: "raphinha",     name: "하피냐",            eng: "RAPHINHA",      pos: "LW",  role: "FW", league: "LALIGA", club: "FC 바르셀로나",     rarity: "WC",   ovr: 89, nation: "🇧🇷", wiki: "Raphinha" },
  { id: "nicowilliams", name: "니코 윌리엄스",      eng: "NICO WILLIAMS", pos: "LW",  role: "FW", league: "LALIGA", club: "아틀레틱 빌바오",   rarity: "GOLD", ovr: 87, nation: "🇪🇸", wiki: "Nico_Williams" },

  // ST
  { id: "mbappe",       name: "킬리안 음바페",      eng: "MBAPPE",        pos: "ST",  role: "FW", league: "LALIGA", club: "레알 마드리드",     rarity: "WC",   ovr: 92, nation: "🇫🇷", wiki: "Kylian_Mbappé" },
  { id: "lewandowski",  name: "로베르트 레반도프스키", eng: "LEWANDOWSKI", pos: "ST",  role: "FW", league: "LALIGA", club: "FC 바르셀로나",     rarity: "WC",   ovr: 89, nation: "🇵🇱", wiki: "Robert_Lewandowski" },
  { id: "julianalvarez",name: "훌리안 알바레스",    eng: "J. ALVAREZ",    pos: "ST",  role: "FW", league: "LALIGA", club: "아틀레티코 마드리드", rarity: "GOLD", ovr: 87, nation: "🇦🇷", wiki: "Julián_Alvarez" },
  { id: "griezmann",    name: "앙투안 그리즈만",    eng: "GRIEZMANN",     pos: "ST",  role: "FW", league: "LALIGA", club: "아틀레티코 마드리드", rarity: "GOLD", ovr: 88, nation: "🇫🇷", wiki: "Antoine_Griezmann" },

  // RW
  { id: "yamal",        name: "라민 야말",         eng: "LAMINE YAMAL",  pos: "RW",  role: "FW", league: "LALIGA", club: "FC 바르셀로나",     rarity: "WC",   ovr: 90, nation: "🇪🇸", wiki: "Lamine_Yamal" },
  { id: "rodrygo",      name: "호드리구",          eng: "RODRYGO",       pos: "RW",  role: "FW", league: "LALIGA", club: "레알 마드리드",     rarity: "GOLD", ovr: 87, nation: "🇧🇷", wiki: "Rodrygo" },
  { id: "kubo",         name: "구보 다케후사",      eng: "KUBO",          pos: "RW",  role: "FW", league: "LALIGA", club: "레알 소시에다드",   rarity: "RARE", ovr: 84, nation: "🇯🇵", wiki: "Takefusa_Kubo" },

  // ==========================================================
  // 🇮🇹 세리에 A (Serie A) - 21명
  // ==========================================================
  // GK
  { id: "maignan",      name: "마이크 메냥",        eng: "MAIGNAN",       pos: "GK",  role: "GK", league: "SERIEA", club: "AC 밀란",          rarity: "GOLD", ovr: 88, nation: "🇫🇷", wiki: "Mike_Maignan" },
  { id: "sommer",       name: "얀 좀머",           eng: "SOMMER",        pos: "GK",  role: "GK", league: "SERIEA", club: "인터 밀란",        rarity: "GOLD", ovr: 87, nation: "🇨🇭", wiki: "Yann_Sommer" },

  // LB
  { id: "theo",         name: "테오 에르난데스",    eng: "THEO",          pos: "LB",  role: "DF", league: "SERIEA", club: "AC 밀란",          rarity: "WC",   ovr: 89, nation: "🇫🇷", wiki: "Theo_Hernandez" },
  { id: "dimarco",      name: "페데리코 디마르코",   eng: "DIMARCO",       pos: "LB",  role: "DF", league: "SERIEA", club: "인터 밀란",        rarity: "GOLD", ovr: 87, nation: "🇮🇹", wiki: "Federico_Dimarco" },

  // CB
  { id: "bastoni",      name: "알레산드로 바스토니", eng: "BASTONI",       pos: "CB",  role: "DF", league: "SERIEA", club: "인터 밀란",        rarity: "WC",   ovr: 89, nation: "🇮🇹", wiki: "Alessandro_Bastoni" },
  { id: "bremer",       name: "글레이송 브레메르",   eng: "BREMER",        pos: "CB",  role: "DF", league: "SERIEA", club: "유벤투스",         rarity: "GOLD", ovr: 87, nation: "🇧🇷", wiki: "Bremer_(footballer)" },
  { id: "buongiorno",   name: "알레산드로 부온조르노", eng: "BUONGIORNO",  pos: "CB",  role: "DF", league: "SERIEA", club: "나폴리",           rarity: "RARE", ovr: 84, nation: "🇮🇹", wiki: "Alessandro_Buongiorno" },

  // RB
  { id: "dilorenzo",    name: "디 로렌초",         eng: "DI LORENZO",    pos: "RB",  role: "DF", league: "SERIEA", club: "나폴리",           rarity: "RARE", ovr: 84, nation: "🇮🇹", wiki: "Giovanni_Di_Lorenzo" },
  { id: "dumfries",     name: "덴젤 둠프리스",      eng: "DUMFRIES",      pos: "RB",  role: "DF", league: "SERIEA", club: "인터 밀란",        rarity: "RARE", ovr: 85, nation: "🇳🇱", wiki: "Denzel_Dumfries" },

  // CDM
  { id: "calhanoglu",   name: "하칸 찰하노글루",    eng: "CALHANOGLU",    pos: "CDM", role: "MF", league: "SERIEA", club: "인터 밀란",        rarity: "GOLD", ovr: 88, nation: "🇹🇷", wiki: "Hakan_Çalhanoğlu" },
  { id: "mctominay",    name: "스콧 맥토미니",      eng: "MCTOMINAY",     pos: "CDM", role: "MF", league: "SERIEA", club: "나폴리",           rarity: "RARE", ovr: 84, nation: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", wiki: "Scott_McTominay" },

  // CM
  { id: "barella",      name: "니콜로 바렐라",      eng: "BARELLA",       pos: "CM",  role: "MF", league: "SERIEA", club: "인터 밀란",        rarity: "WC",   ovr: 89, nation: "🇮🇹", wiki: "Nicolò_Barella" },
  { id: "reijnders",    name: "티자니 레인더르스",   eng: "REIJNDERS",     pos: "CM",  role: "MF", league: "SERIEA", club: "AC 밀란",          rarity: "GOLD", ovr: 86, nation: "🇳🇱", wiki: "Tijjani_Reijnders" },

  // LW
  { id: "leao",         name: "하파엘 레앙",        eng: "RAFAEL LEAO",   pos: "LW",  role: "FW", league: "SERIEA", club: "AC 밀란",          rarity: "GOLD", ovr: 87, nation: "🇵🇹", wiki: "Rafael_Leão" },
  { id: "lookman",      name: "아데몰라 루크먼",    eng: "LOOKMAN",       pos: "LW",  role: "FW", league: "SERIEA", club: "아탈란타",         rarity: "GOLD", ovr: 86, nation: "🇳🇬", wiki: "Ademola_Lookman" },
  { id: "yildiz",       name: "케난 일디즈",        eng: "YILDIZ",        pos: "LW",  role: "FW", league: "SERIEA", club: "유벤투스",         rarity: "RARE", ovr: 83, nation: "🇹🇷", wiki: "Kenan_Yıldız" },

  // ST
  { id: "lautaro",      name: "라우타로 마르티네스", eng: "LAUTARO",       pos: "ST",  role: "FW", league: "SERIEA", club: "인터 밀란",        rarity: "WC",   ovr: 90, nation: "🇦🇷", wiki: "Lautaro_Martínez" },
  { id: "mthuram",      name: "마르쿠스 튀람",      eng: "M. THURAM",     pos: "ST",  role: "FW", league: "SERIEA", club: "인터 밀란",        rarity: "GOLD", ovr: 87, nation: "🇫🇷", wiki: "Marcus_Thuram" },
  { id: "vlahovic",     name: "두샨 블라호비치",    eng: "VLAHOVIC",      pos: "ST",  role: "FW", league: "SERIEA", club: "유벤투스",         rarity: "RARE", ovr: 85, nation: "🇷🇸", wiki: "Dušan_Vlahović" },

  // RW
  { id: "pulisic",      name: "크리스천 풀리식",    eng: "PULISIC",       pos: "RW",  role: "FW", league: "SERIEA", club: "AC 밀란",          rarity: "GOLD", ovr: 86, nation: "🇺🇸", wiki: "Christian_Pulisic" },
  { id: "dybala",       name: "파울로 디발라",      eng: "DYBALA",        pos: "RW",  role: "FW", league: "SERIEA", club: "AS 로마",          rarity: "GOLD", ovr: 87, nation: "🇦🇷", wiki: "Paulo_Dybala" },

  // ==========================================================
  // 🇩🇪 분데스리가 (Bundesliga) - 23명
  // ==========================================================
  // GK
  { id: "neuer",        name: "마누엘 노이어",      eng: "NEUER",         pos: "GK",  role: "GK", league: "BUNDES", club: "바이에른 뮌헨",     rarity: "WC",   ovr: 89, nation: "🇩🇪", wiki: "Manuel_Neuer" },
  { id: "kobel",        name: "그레고어 코벨",      eng: "KOBEL",         pos: "GK",  role: "GK", league: "BUNDES", club: "도르트문트",       rarity: "GOLD", ovr: 88, nation: "🇨🇭", wiki: "Gregor_Kobel" },

  // LB
  { id: "davies",       name: "알폰소 데이비스",    eng: "DAVIES",        pos: "LB",  role: "DF", league: "BUNDES", club: "바이에른 뮌헨",     rarity: "GOLD", ovr: 87, nation: "🇨🇦", wiki: "Alphonso_Davies" },
  { id: "grimaldo",     name: "알렉스 그리말도",    eng: "GRIMALDO",      pos: "LB",  role: "DF", league: "BUNDES", club: "레버쿠젠",         rarity: "GOLD", ovr: 87, nation: "🇪🇸", wiki: "Álex_Grimaldo" },

  // CB
  { id: "kimminjae",    name: "김민재",            eng: "KIM MIN-JAE",   pos: "CB",  role: "DF", league: "BUNDES", club: "바이에른 뮌헨",     rarity: "GOLD", ovr: 87, nation: "🇰🇷", wiki: "Kim_Min-jae" },
  { id: "upamecano",    name: "다요 우파메카노",    eng: "UPAMECANO",     pos: "CB",  role: "DF", league: "BUNDES", club: "바이에른 뮌헨",     rarity: "GOLD", ovr: 86, nation: "🇫🇷", wiki: "Dayot_Upamecano" },
  { id: "tah",          name: "요나탄 타",         eng: "JONATHAN TAH",  pos: "CB",  role: "DF", league: "BUNDES", club: "레버쿠젠",         rarity: "GOLD", ovr: 87, nation: "🇩🇪", wiki: "Jonathan_Tah" },
  { id: "schlotterbeck",name: "니코 슐로터베크",    eng: "SCHLOTTERBECK", pos: "CB",  role: "DF", league: "BUNDES", club: "도르트문트",       rarity: "RARE", ovr: 85, nation: "🇩🇪", wiki: "Nico_Schlotterbeck" },

  // RB
  { id: "kimmich",      name: "요주아 키미히",      eng: "KIMMICH",       pos: "RB",  role: "DF", league: "BUNDES", club: "바이에른 뮌헨",     rarity: "WC",   ovr: 89, nation: "🇩🇪", wiki: "Joshua_Kimmich" },
  { id: "frimpong",     name: "제레미 프림퐁",      eng: "FRIMPONG",      pos: "RB",  role: "DF", league: "BUNDES", club: "레버쿠젠",         rarity: "GOLD", ovr: 86, nation: "🇳🇱", wiki: "Jeremie_Frimpong" },

  // CDM
  { id: "xhaka",        name: "그라니트 자카",      eng: "XHAKA",         pos: "CDM", role: "MF", league: "BUNDES", club: "레버쿠젠",         rarity: "GOLD", ovr: 87, nation: "🇨🇭", wiki: "Granit_Xhaka" },
  { id: "palhinha",     name: "주앙 팔리냐",        eng: "PALHINHA",      pos: "CDM", role: "MF", league: "BUNDES", club: "바이에른 뮌헨",     rarity: "RARE", ovr: 85, nation: "🇵🇹", wiki: "João_Palhinha" },

  // CM
  { id: "musiala",      name: "자말 무시알라",      eng: "MUSIALA",       pos: "CM",  role: "MF", league: "BUNDES", club: "바이에른 뮌헨",     rarity: "WC",   ovr: 90, nation: "🇩🇪", wiki: "Jamal_Musiala" },
  { id: "wirtz",        name: "플로리안 비르츠",    eng: "WIRTZ",         pos: "CM",  role: "MF", league: "BUNDES", club: "레버쿠젠",         rarity: "WC",   ovr: 90, nation: "🇩🇪", wiki: "Florian_Wirtz" },
  { id: "xavisimons",   name: "사비 시몬스",        eng: "XAVI SIMONS",   pos: "CM",  role: "MF", league: "BUNDES", club: "RB 라이프치히",     rarity: "GOLD", ovr: 86, nation: "🇳🇱", wiki: "Xavi_Simons" },
  { id: "leejaesung",   name: "이재성",            eng: "LEE JAE-SUNG",  pos: "CM",  role: "MF", league: "BUNDES", club: "마인츠 05",        rarity: "RARE", ovr: 83, nation: "🇰🇷", wiki: "Lee_Jae-sung" },
  { id: "brandt",       name: "율리안 브란트",      eng: "BRANDT",        pos: "CM",  role: "MF", league: "BUNDES", club: "도르트문트",       rarity: "RARE", ovr: 85, nation: "🇩🇪", wiki: "Julian_Brandt" },

  // LW
  { id: "sane",         name: "리로이 사네",        eng: "LEROY SANE",    pos: "LW",  role: "FW", league: "BUNDES", club: "바이에른 뮌헨",     rarity: "GOLD", ovr: 86, nation: "🇩🇪", wiki: "Leroy_Sané" },
  { id: "adeyemi",      name: "카림 아데예미",      eng: "ADEYEMI",       pos: "LW",  role: "FW", league: "BUNDES", club: "도르트문트",       rarity: "RARE", ovr: 83, nation: "🇩🇪", wiki: "Karim_Adeyemi" },

  // ST
  { id: "kane",         name: "해리 케인",         eng: "HARRY KANE",    pos: "ST",  role: "FW", league: "BUNDES", club: "바이에른 뮌헨",     rarity: "WC",   ovr: 91, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "Harry_Kane" },
  { id: "guirassy",     name: "세루 기라시",        eng: "GUIRASSY",      pos: "ST",  role: "FW", league: "BUNDES", club: "도르트문트",       rarity: "GOLD", ovr: 86, nation: "🇬🇳", wiki: "Serhou_Guirassy" },
  { id: "openda",       name: "로이스 오펜다",      eng: "OPENDA",        pos: "ST",  role: "FW", league: "BUNDES", club: "RB 라이프치히",     rarity: "RARE", ovr: 85, nation: "🇧🇪", wiki: "Loïs_Openda" },

  // RW
  { id: "olise",        name: "마이클 올리세",      eng: "OLISE",         pos: "RW",  role: "FW", league: "BUNDES", club: "바이에른 뮌헨",     rarity: "GOLD", ovr: 87, nation: "🇫🇷", wiki: "Michael_Olise" },

  // ==========================================================
  // 🇫🇷 리그 1 (Ligue 1) - 18명
  // ==========================================================
  // GK
  { id: "donnarumma",   name: "잔루이지 돈나룸마",   eng: "DONNARUMMA",    pos: "GK",  role: "GK", league: "LIGUE1", club: "파리 생제르맹",     rarity: "WC",   ovr: 89, nation: "🇮🇹", wiki: "Gianluigi_Donnarumma" },
  { id: "chevalier",    name: "뤼카 슈발리에",      eng: "CHEVALIER",     pos: "GK",  role: "GK", league: "LIGUE1", club: "릴 OSC",          rarity: "RARE", ovr: 84, nation: "🇫🇷", wiki: "Lucas_Chevalier" },

  // LB
  { id: "nunomendes",   name: "누누 멘데스",        eng: "NUNO MENDES",   pos: "LB",  role: "DF", league: "LIGUE1", club: "파리 생제르맹",     rarity: "GOLD", ovr: 87, nation: "🇵🇹", wiki: "Nuno_Mendes_(footballer,_born_2002)" },

  // CB
  { id: "marquinhos",   name: "마르퀴뇨스",        eng: "MARQUINHOS",    pos: "CB",  role: "DF", league: "LIGUE1", club: "파리 생제르맹",     rarity: "GOLD", ovr: 88, nation: "🇧🇷", wiki: "Marquinhos" },
  { id: "pacho",        name: "윌리안 파초",        eng: "PACHO",         pos: "CB",  role: "DF", league: "LIGUE1", club: "파리 생제르맹",     rarity: "RARE", ovr: 84, nation: "🇪🇨", wiki: "Willian_Pacho" },

  // RB
  { id: "hakimi",       name: "아슈라프 하키미",    eng: "HAKIMI",        pos: "RB",  role: "DF", league: "LIGUE1", club: "파리 생제르맹",     rarity: "WC",   ovr: 89, nation: "🇲🇦", wiki: "Achraf_Hakimi" },

  // CDM
  { id: "vitinha",      name: "비티냐",            eng: "VITINHA",       pos: "CDM", role: "MF", league: "LIGUE1", club: "파리 생제르맹",     rarity: "WC",   ovr: 89, nation: "🇵🇹", wiki: "Vitinha_(footballer,_born_February_2000)" },
  { id: "joaoneves",    name: "주앙 네베스",        eng: "JOAO NEVES",    pos: "CDM", role: "MF", league: "LIGUE1", club: "파리 생제르맹",     rarity: "GOLD", ovr: 86, nation: "🇵🇹", wiki: "João_Neves_(footballer)" },
  { id: "rabiot",       name: "아드리앵 라비오",    eng: "RABIOT",        pos: "CDM", role: "MF", league: "LIGUE1", club: "마르세유",         rarity: "RARE", ovr: 84, nation: "🇫🇷", wiki: "Adrien_Rabiot" },

  // CM
  { id: "zaireemery",   name: "자이르-에메리",      eng: "ZAIRE-EMERY",   pos: "CM",  role: "MF", league: "LIGUE1", club: "파리 생제르맹",     rarity: "GOLD", ovr: 86, nation: "🇫🇷", wiki: "Warren_Zaïre-Emery" },
  { id: "fabianruiz",   name: "파비안 루이스",      eng: "FABIAN RUIZ",   pos: "CM",  role: "MF", league: "LIGUE1", club: "파리 생제르맹",     rarity: "GOLD", ovr: 86, nation: "🇪🇸", wiki: "Fabián_Ruiz" },
  { id: "golovin",      name: "알렉산드르 골로빈",   eng: "GOLOVIN",       pos: "CM",  role: "MF", league: "LIGUE1", club: "AS 모나코",        rarity: "RARE", ovr: 83, nation: "🇷🇺", wiki: "Aleksandr_Golovin_(footballer)" },

  // LW
  { id: "kvara",        name: "크바라츠헬리아",     eng: "KVARATSKHELIA", pos: "LW",  role: "FW", league: "LIGUE1", club: "파리 생제르맹",     rarity: "WC",   ovr: 89, nation: "🇬🇪", wiki: "Khvicha_Kvaratskhelia" },
  { id: "barcola",      name: "브래들리 바르콜라",   eng: "BARCOLA",       pos: "LW",  role: "FW", league: "LIGUE1", club: "파리 생제르맹",     rarity: "GOLD", ovr: 86, nation: "🇫🇷", wiki: "Bradley_Barcola" },

  // ST
  { id: "jdavid",       name: "조너선 데이비드",    eng: "J. DAVID",      pos: "ST",  role: "FW", league: "LIGUE1", club: "릴 OSC",          rarity: "GOLD", ovr: 85, nation: "🇨🇦", wiki: "Jonathan_David" },
  { id: "gramos",       name: "곤살루 하무스",      eng: "G. RAMOS",      pos: "ST",  role: "FW", league: "LIGUE1", club: "파리 생제르맹",     rarity: "RARE", ovr: 84, nation: "🇵🇹", wiki: "Gonçalo_Ramos" },

  // RW
  { id: "dembele",      name: "우스만 뎀벨레",      eng: "DEMBELE",       pos: "RW",  role: "FW", league: "LIGUE1", club: "파리 생제르맹",     rarity: "WC",   ovr: 90, nation: "🇫🇷", wiki: "Ousmane_Dembélé" },
  { id: "kangin",       name: "이강인",            eng: "LEE KANG-IN",   pos: "RW",  role: "FW", league: "LIGUE1", club: "파리 생제르맹",     rarity: "GOLD", ovr: 86, nation: "🇰🇷", wiki: "Lee_Kang-in" },
  { id: "greenwood",    name: "메이슨 그린우드",    eng: "GREENWOOD",     pos: "RW",  role: "FW", league: "LIGUE1", club: "마르세유",         rarity: "RARE", ovr: 84, nation: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", wiki: "Mason_Greenwood" }
];
