import Effects from "./Effects";

const now = [
  {
    k: "지금",
    title: "CJ프레시웨이",
    text: "프랜차이즈 본사를 상대로 식자재 물류(4PL) 영업을 해요. 새 고객사의 월 사용량과 매출로 물류비를 계산해서 조건을 제안하고, 기존 거래처의 수익성과 클레임을 챙겨요.",
  },
  {
    k: "그 전에",
    title: "카카오모빌리티",
    text: "B2B 사업 쪽에서 6개월 동안 인턴을 했어요. 기업 고객의 목소리를 데이터로 정리해서 서비스 개선과 영업 아이디어로 연결했어요.",
  },
  {
    k: "배운 곳",
    title: "연세대 · UIUC",
    text: "연세대 UIC에서 창의기술경영과 계량위험관리를 공부했어요. 미국 일리노이대(UIUC)에서 한 학기 교환학생도 했어요.",
    tools: ["Excel", "PowerPoint", "Python", "SQL", "Notion", "Figma"],
  },
];

const stories = [
  {
    wide: true,
    emoji: "🧩",
    theme: "지금 회사에서",
    title: "여러 사람 사이에서 이야기를 정리하는 자리",
    body: [
      <>4PL 물류는 프랜차이즈 본사의 전용 상품을 협력사가 만들고, 우리 센터에 보관했다가 가맹점으로 보내는 구조예요. 중간에 일이 꼬이면 <b>체인 본사 · 수급 담당자 · 협력사</b> 사이에서 무엇이 문제인지 정리하고 조율하는 게 제 몫이에요.</>,
      <>고객사 클레임이 들어오거나 새 상품이 필요하면 상품 담당자(MD)와 함께 대체 상품을 찾고, 사용량이 늘면 매입가를 다시 협의하기도 해요.</>,
    ],
  },
  {
    emoji: "🗂️",
    theme: "흩어진 걸 모으기",
    title: "3년치 인수인계 자료를 한 곳에",
    body: [
      <>학회 운영진을 하면서 자료가 여기저기 흩어져 있는 게 계속 불편했어요. 그래서 Notion으로 업무를 <b>6개 큰 갈래, 34개 작은 갈래</b>로 나누고 3년치 기록을 옮겨 담았어요.</>,
      <>그 뒤로 다음 기수가 일을 넘겨받는 시간이 확 줄었고, 선배한테 묻는 일도 절반쯤 줄었어요.</>,
    ],
  },
  {
    emoji: "🔍",
    theme: "숨은 패턴 찾기",
    title: "고객 문의 4,000건을 하나하나",
    body: [
      <>인턴 때 기업 고객 문의 <b>약 4,000건</b>을 유형별로 나눠 봤어요. 그러다 &quot;이 기능을 몰라서 안 쓰는구나&quot;라는 패턴이 보였어요.</>,
      <>그걸 근거로 화면 개선을 제안했고, 추가 영업 기회로도 이어졌어요. 매주 손으로 하던 정산 과정도 더 간단하게 다듬었어요.</>,
    ],
  },
  {
    emoji: "🧭",
    theme: "첫날 헤매지 않게",
    title: "신규입사자 가이드북 기획",
    body: [
      <>휴맥스모빌리티 일경험 프로그램에서 &apos;입사 전후에 왜 사람들이 떠날까&apos;를 고민했어요. 다른 회사 입사자들이 겪은 불편을 모아 보니, 첫 출근날 무엇을 해야 할지 모르는 막막함이 컸어요.</>,
      <>그래서 미리 깔아 둘 도구와 첫 주에 할 일을 정리한 가이드북을 기획했어요. 현직자 멘토에게 &quot;현실적&quot;이라는 평을 들었어요.</>,
    ],
  },
  {
    emoji: "🏠",
    theme: "같이 정리하기",
    title: "기숙사 공용공간 포스터",
    body: [
      <>기숙사 RA를 할 때 공용 냉장고와 공용 물품 때문에 불편 신고가 계속 들어왔어요. 혼자 규칙을 정하는 대신 1학년들과 모여 문제가 뭔지, 왜 생기는지, 어떻게 하면 좋을지 같이 정리했어요.</>,
      <>그 내용을 모둠별 포스터로 만들어 붙였더니, 들어오는 불편 신고가 눈에 띄게 줄었어요.</>,
    ],
  },
  {
    emoji: "🖼️",
    theme: "운영을 한 곳에",
    title: "전시 동아리 살림 정리",
    body: [
      <>전시회 관람 동아리 &apos;연세소풍&apos;에서 회계를 하다가 회장을 맡았어요. 여기저기 흩어져 있던 자료와 일정을 Google Workspace 한 곳으로 모았어요.</>,
      <>지난 학기 참여 인원을 보고 티켓을 미리 사 두는 식으로 회비도 꽤 아꼈어요.</>,
    ],
  },
  {
    emoji: "🤝",
    theme: "누구나 따라올 수 있게",
    title: "처음 배우는 사람을 위한 코딩 교재",
    body: [
      <>여성 가장의 경제적 자립을 돕는 코딩 강사 양성 프로젝트(CONA)에서 튜터를 했어요. 코딩이 처음인 분들도 따라올 수 있게 블록코딩 교재와 Python 도서관리 프로그램 영상을 직접 만들었어요.</>,
      <>수강생들과 함께 목표한 과정을 끝까지 마쳤어요.</>,
    ],
  },
];

const extras = [
  "🎃 행사 직전 사라진 장소를 다시 구해 학회 홈커밍 열기",
  "📸 졸업식 날 학회 홍보용 사진 부스 운영",
  "🎤 발표 대회 무대에 서서 Best Presenter 받기",
];

const me = [
  { emoji: "⛄", title: "눈 오면 눈사람", text: "눈이 오면 꼭 작은 눈사람을 만들어요. 미국 교환학생 때도 빼먹지 않았어요." },
  { emoji: "🖼️", title: "전시회 다니기", text: "조용히 전시 보러 다니는 걸 참 좋아했어요. 그런데 요즘은 안 간 지 한참 됐네요. 괜찮은 전시 있으면 알려 주세요." },
  { emoji: "📺", title: "드라마 · 예능", text: "크라임씬, 환승연애, 웰컴투 삼달리, 모래에도 꽃이 핀다. 추천 환영해요." },
  { emoji: "🍜", title: "가리는 거 없음", text: "음식도, 노래도, 영화도 다 잘 즐겨요. 뭐 먹을지 고민될 때 불러 주세요." },
  { emoji: "📢", title: "광고 공모전", text: "지하철 스크린도어를 거울처럼 써서 출근길을 응원하는 광고를 기획해 본 적 있어요." },
  { emoji: "💻", title: "조금씩 배우는 중", text: "컴퓨터 동아리에서 BigQuery, Figma, 웹크롤링을 맛봤고, 이제 여울에서 AI를 배워요." },
];

const timeline = [
  ["2020", <><b>연세대 UIC</b> 입학</>],
  ["2021", <>코딩 튜터, 전시 동아리, 광고 공모전</>],
  ["2022", <>기숙사 RA, 발표 대회 무대</>],
  ["2023", <><b>미국 교환학생</b>, 경영혁신학회 BIT 시작</>],
  ["2024", <>BIT 부회장, 기업들과 산학 프로젝트</>],
  ["2025", <><b>카카오모빌리티</b> 인턴</>],
  ["2026", <>졸업, 첫 회사 입사, 그리고 <b>여울 2기</b></>],
];

function Snowman() {
  return (
    <svg viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="120" cy="286" rx="78" ry="10" fill="#1e2a44" opacity=".08" />
      <circle cx="120" cy="215" r="72" fill="#fff" stroke="#e3e8f2" strokeWidth="3" />
      <circle cx="120" cy="112" r="52" fill="#fff" stroke="#e3e8f2" strokeWidth="3" />
      {/* scarf */}
      <path d="M72 150 Q120 172 168 150 L166 164 Q120 186 74 164 Z" fill="#f26b3a" />
      <rect x="140" y="160" width="18" height="44" rx="6" fill="#f26b3a" transform="rotate(-8 149 182)" />
      {/* face */}
      <circle cx="102" cy="104" r="6" fill="#1f2430" />
      <circle cx="138" cy="104" r="6" fill="#1f2430" />
      <circle cx="92" cy="122" r="8" fill="#ffc9b3" opacity=".8" />
      <circle cx="148" cy="122" r="8" fill="#ffc9b3" opacity=".8" />
      <path d="M120 112 L144 118 L120 122 Z" fill="#f59a3b" />
      <path d="M108 132 Q120 140 132 132" stroke="#1f2430" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* buttons */}
      <circle cx="120" cy="200" r="5" fill="#1e2a44" />
      <circle cx="120" cy="224" r="5" fill="#1e2a44" />
      <circle cx="120" cy="248" r="5" fill="#1e2a44" />
      {/* arms + notepad */}
      <path d="M50 196 L18 168 M30 178 L22 186" stroke="#8a5a3b" strokeWidth="5" strokeLinecap="round" />
      <path d="M190 196 L214 170" stroke="#8a5a3b" strokeWidth="5" strokeLinecap="round" />
      <rect x="200" y="132" width="34" height="42" rx="4" fill="#fff" stroke="#1e2a44" strokeWidth="3" transform="rotate(10 217 153)" />
      <path d="M208 146 L226 149 M207 154 L225 157 M206 162 L218 164" stroke="#f26b3a" strokeWidth="3" strokeLinecap="round" />
      {/* beanie */}
      <path d="M78 82 Q120 30 162 82 Z" fill="#1e2a44" />
      <rect x="74" y="76" width="92" height="14" rx="7" fill="#2f3e60" />
      <circle cx="120" cy="44" r="10" fill="#f26b3a" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Effects />

      <nav id="nav">
        <div className="wrap">
          <a href="#top" className="logo">yujin<span>.</span></a>
          <ul>
            <li><a href="#now">지금</a></li>
            <li><a href="#stories">해온 일</a></li>
            <li><a href="#me">이런 사람</a></li>
            <li><a href="#timeline">걸어온 길</a></li>
          </ul>
        </div>
      </nav>

      {/* HERO */}
      <header className="hero" id="top">
        <div className="wrap">
          <div>
            <p className="eyebrow">안녕하세요, 손유진입니다.</p>
            <h1>
              한 번 정리해 두면<br />
              <span className="hl">모두가 편해지는</span> 일에<br />
              진심입니다.
            </h1>
            <p className="lead">
              그래서 학회에서는 흩어져 있던 3년치 인수인계 자료를 한 곳에 모아 다음 기수가 헤매지 않게 했고, 인턴 때는 고객 문의 4,000건을 나눠 보며 같은 불편이 반복되는 이유를 찾았습니다.
              지금은 식자재 물류 영업을 하며 본사와 협력사 사이에 얽힌 일을 풀고 있고, 여울 2기에서는 그 정리를 AI와 함께 누구나 쓸 수 있는 구조로 만들어 보려 합니다.
            </p>
            <div className="btns">
              <a href="#stories" className="btn primary">해온 일 보기 →</a>
              <a href="#me" className="btn">나에 대해 더 보기</a>
            </div>
            <div className="tags">
              <span className="tag">식자재 물류 영업</span>
              <span className="tag">전 카카오모빌리티 인턴</span>
              <span className="tag">경영혁신학회 BIT 부회장</span>
              <span className="tag">여울 2기 AI 스터디</span>
            </div>
          </div>

          <div className="mascot" aria-hidden="true">
            <div className="bubble">눈 오면 꼭 만들어요 ⛄</div>
            <Snowman />
          </div>
        </div>
      </header>

      {/* NOW */}
      <section className="block" id="now">
        <div className="wrap">
          <p className="label reveal">NOW</p>
          <h2 className="reveal">숫자와 사람 사이에서 일하고 있어요</h2>
          <p className="section-lead reveal">경영을 공부했고, 회사에서는 매출표와 고객사 사이를 오가며 일합니다.</p>
          <div className="now-grid">
            {now.map((c) => (
              <div className="now-card reveal" key={c.title}>
                <p className="k">{c.k}</p>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                {c.tools && (
                  <div className="tools">
                    {c.tools.map((t) => <span key={t}>{t}</span>)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORIES */}
      <section className="block stories" id="stories">
        <div className="wrap">
          <p className="label reveal">STORIES</p>
          <h2 className="reveal">이런 걸 해왔어요</h2>
          <p className="section-lead reveal">거창한 것보다는, 불편한 게 보이면 그냥 못 넘어가는 쪽이었어요.</p>
          <div className="story-grid">
            {stories.map((s) => (
              <article className={`story reveal${s.wide ? " wide" : ""}`} key={s.title}>
                <div className="emoji">{s.emoji}</div>
                <p className="theme">{s.theme}</p>
                <h3>{s.title}</h3>
                {s.body.map((p, i) => <p key={i}>{p}</p>)}
              </article>
            ))}
          </div>
          <div className="extras reveal">
            <p className="extras-title">그 밖에 이런 일도 있었어요</p>
            <div className="chips">
              {extras.map((e) => <span className="chip" key={e}>{e}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* ME */}
      <section className="block" id="me">
        <div className="wrap">
          <p className="label reveal">ABOUT ME</p>
          <h2 className="reveal">일 말고, 이런 사람이에요</h2>
          <p className="section-lead reveal">ISTP인데, 좋아하는 게 생기면 생각보다 꽤 진심입니다.</p>
          <div className="me-grid">
            {me.map((m) => (
              <div className="me-card reveal" key={m.title}>
                <div className="emoji">{m.emoji}</div>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
          <div className="keywords reveal">
            <span className="k-title">나를 세 단어로</span>
            <span className="kw">일단 해보자</span>
            <span className="kw">효율적으로</span>
            <span className="kw">다 같이 으쌰으쌰</span>
          </div>
        </div>
      </section>

      {/* THINKING */}
      <section className="block" id="thinking" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="thinking reveal">
            <p className="label">LATELY</p>
            <h2>요즘 이런 걸 생각해요</h2>
            <p>영업 현장에 있으면 고객의 목소리를 매일 들어요. 그런데 그 목소리가 상품이나 일하는 방식으로 이어지는 순간을 보기는 생각보다 어렵더라고요.</p>
            <p>
              학회에서 &apos;혁신이 뭘까&apos;를 한참 고민하던 때, <b>&quot;진짜 혁신은 결국 레거시가 된다&quot;</b>는 선배의 말이 오래 남았어요. 사람이 바뀌어도 계속 돌아가는 구조를 만드는 일. 여울에서 AI로 그 첫 조각을 만들어 보고 싶어요.
            </p>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="block" id="timeline" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <p className="label reveal">TIMELINE</p>
          <h2 className="reveal">걸어온 길</h2>
          <div className="timeline">
            {timeline.map(([y, what]) => (
              <div className="t-row reveal" key={y}>
                <span className="y">{y}</span>
                <span className="dot"></span>
                <span className="what">{what}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <h2>여울에서 같이 정리해 봐요 ⛄</h2>
          <p>흩어진 아이디어가 있으면 언제든 말 걸어 주세요.</p>
          <p className="small">© 2026 손유진</p>
        </div>
      </footer>
    </>
  );
}
