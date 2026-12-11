import { Link } from "react-router-dom";

/**
 * 시그니처 - 30분 말하기 체질진단 (/diagnosis)
 * 글은 모두 이 파일 맨 위 D 안에 있다. 글만 고치면 화면이 바뀐다.
 * 예약 버튼은 상담 신청(/consult)으로 가고, 관심과정이 "말하기 체질진단"으로 미리 선택된다.
 *
 * 교정 전후 영상: beforeAfter.before / after 에 유튜브 주소를 넣으면 그 칸이 나타난다.
 *                 (비워 두면 칸 자체가 안 보임)
 */
const D = {
  price: "250,000원",
  hero: {
    title: "당신은 말로\n무엇을 이루고 싶습니까?",
    sub: "투자 유치, 중요한 발표, 커리어 성장, 리더십, 인간관계.\n목표가 다르면 말하기 처방도 달라야 합니다.",
    badge: "30분 말하기 체질진단",
    by: "김지윤 대표원장 직접 진행",
    steps: ["목표 분석", "종합진단", "집중교정"],
  },
  goals: {
    title: "당신에게 말하기가 중요한 이유",
    items: [
      { t: "투자·비즈니스", d: "투자자에게 사업의 가치를 설득력 있게 전달하고 싶습니다." },
      { t: "발표·프레젠테이션", d: "중요한 발표에서 준비한 실력을 보여주고 싶습니다." },
      { t: "직장·커리어", d: "보고와 회의에서 명확하게 말하고 인정받고 싶습니다." },
      { t: "리더십", d: "구성원에게 방향을 전달하고 신뢰를 얻고 싶습니다." },
      { t: "대화·인간관계", d: "상대와 자연스럽게 대화하고 관계를 이어가고 싶습니다." },
      { t: "자기표현", d: "내 전문성과 매력을 자신 있게 드러내고 싶습니다." },
    ],
    closing: "부족한 말을 고치는 것만이 아니라,\n원하는 결과에 가까워지는 말하기를 설계합니다.",
  },
  concept: {
    title: "말하기에도 체질이 있습니다.",
    text: "말하기 체질은 심리, 사고, 음성, 표현 습관이 상황에 따라 나타나는 개인의 말하기 특성을 의미합니다.\n잘하는 부분은 살리고, 목표를 가로막는 습관부터 바꿉니다.",
  },
  causes: {
    title: "같은 말하기 문제라도 원인은 다릅니다.",
    sub: "말이 빠르다는 같은 고민도 원인은 사람마다 다릅니다.",
    symptom: "말이 빨라진다",
    items: [
      { cause: "심리적 긴장", fix: "긴장 조절" },
      { cause: "불안정한 호흡", fix: "호흡 훈련" },
      { cause: "사고 정리 부족", fix: "구조화 훈련" },
      { cause: "발화 습관", fix: "완급 조절" },
    ],
    closing: "원인을 알아야 제대로 바꿀 수 있습니다.",
    note: "위 연결은 가능한 원인과 교정 방향의 예시입니다.",
  },
  types: {
    title: "나의 말하기에는 어떤 습관이 나타날까요?",
    sub: "아래는 관찰 가능한 말하기 습관의 예시입니다. 하나의 유형으로 사람을 단정하지 않습니다.",
    items: [
      { t: "긴장형", d: "중요한 순간에 떨린다" },
      { t: "과속형", d: "말이 빨라진다" },
      { t: "장황형", d: "핵심보다 설명이 길다" },
      { t: "위축형", d: "목소리와 말끝이 약하다" },
      { t: "단조형", d: "말에 강약이 부족하다" },
      { t: "경직형", d: "대본 없이는 말하기 어렵다" },
    ],
    note: "교육용 유형 설계안이며 검증된 심리검사나 의료 진단이 아닙니다.",
  },
  method: {
    title: "진단이 먼저다. 훈련은 그다음이다.",
    items: [
      { t: "목표 분석", d: "말로 이루고 싶은 결과와 실제 상황을 파악합니다." },
      { t: "종합진단", d: "사전 설문과 영상, 실전 과제로 강점과 개선점을 살핍니다." },
      { t: "집중교정", d: "목표와 현재 역량의 간극을 살펴 우선순위 한 가지를 훈련합니다." },
    ],
    formula: "목표 × 말하기 특성 × 맞춤 교정",
  },
  areas: {
    title: "당신의 말하기를\n6가지 영역에서 분석합니다.",
    items: [
      { t: "말하기 심리", d: "긴장 · 평가 의식 · 발표불안" },
      { t: "사고 구조", d: "논리 · 정보 정리 · 핵심 파악" },
      { t: "음성 구조", d: "호흡 · 발성 · 음도 · 공명" },
      { t: "언어 습관", d: "어휘 · 문장 · 표현 습관" },
      { t: "전달 방식", d: "속도 · 강조 · 억양 · 말끝" },
      { t: "비언어 표현", d: "시선 · 표정 · 자세 · 제스처" },
    ],
    note: "발성과 발음뿐 아니라 사고와 전달 습관까지 함께 살펴 우선 교정 방향을 제시합니다.",
  },
  cases: {
    title: "목표가 다르면 검사도, 교정도 달라집니다.",
    items: [
      { t: "투자 유치를 앞둔 창업자", task: "1분 사업 소개 및 투자자 질문 응답", see: "핵심 가치, 근거, 설득력", fix: "핵심 메시지와 음성 강조" },
      { t: "회사 발표를 앞둔 직장인", task: "실제 발표 도입부", see: "긴장, 흐름, 전달력", fix: "호흡과 의미 단위 끊기" },
      { t: "대화가 어려운 사람", task: "일상 대화 역할 연습", see: "질문, 반응, 경청", fix: "열린 질문과 대화 확장" },
    ],
    note: "가상의 상담 사례입니다. 실제 교정 방향은 개인별 관찰 결과에 따라 달라집니다.",
  },
  session: {
    title: "종합진단 + 30분 집중교정",
    sub: "사전 설문과 1분 말하기 영상으로 준비하고, 대표원장과 집중 진단을 진행합니다.",
    items: [
      { min: 3, t: "사전검사 확인", d: "가장 중요한 목표 한 가지 확인" },
      { min: 7, t: "실전 말하기 검사", d: "목표에 맞는 실전 과제 수행" },
      { min: 7, t: "핵심 문제 분석", d: "강점·개선점 및 목표와의 간극 설명" },
      { min: 8, t: "맞춤 집중 교정", d: "목표 달성에 필요한 핵심 습관 한 가지 교정" },
      { min: 3, t: "교정 전후 비교", d: "동일 과제를 통해 변화 확인" },
      { min: 2, t: "맞춤 처방", d: "실천 과제 및 훈련 방향 안내" },
    ],
  },
  beforeAfter: {
    title: "같은 사람, 같은 과제. 달라지는 전달력.",
    before: "", // 예: "https://www.youtube.com/embed/영상ID"
    after: "",
    closing: "당신의 변화는 당신의 눈과 귀로 직접 확인합니다.",
  },
  report: {
    title: "진단은 30분.\n당신에게 남는 것은 그 이상.",
    sub: "개인별 결과보고서, 교정 전후 영상, 맞춤 훈련법과 14일 실천 가이드를 제공합니다.",
    items: [
      "개인별 말하기 체질진단 결과보고서",
      "6대 말하기 영역 분석",
      "Before & After 비교 영상",
      "개인별 맞춤 교정법",
      "14일 실천 훈련 가이드",
      "14일 후 영상 피드백 1회",
    ],
  },
  director: {
    title: "김지윤 대표원장이 직접 진행합니다.",
    career: "前 아나운서 · 경희대학교 언론정보학 대학원 · 4,000명 이상 스피치 코칭 경험 · 『우아한 대화법』 저자 · 기업 및 리더십 교육",
    quote: "수많은 사람을 가르치며 발견한 것은 말하기 문제의 원인이 모두 다르다는 사실입니다.\n이제 당신에게 필요한 말하기를 찾아드리겠습니다.",
  },
  forYou: {
    title: "지금 당신에게 체질진단이 필요한 순간",
    items: [
      "투자·사업 제안을 앞두고 설득력을 높이고 싶은 분",
      "중요한 발표나 회의에서 실력을 발휘하고 싶은 분",
      "직급에 맞는 리더십과 신뢰감을 키우고 싶은 분",
      "대화와 관계 형성이 어려운 분",
      "이미 말을 잘하지만 더 높은 수준의 표현력을 원하는 분",
      "자신의 말하기 특성과 개선 방향을 알고 싶은 분",
    ],
  },
  priceBox: {
    title: "30분 말하기 체질진단",
    sub: "자신의 언변으로 존재가치를 인정받을 수 있도록.",
    detail: "30분 1:1 · 사전검사 · 진단 · 교정 · 결과보고서",
    by: "김지윤 대표원장 직접 진행 · 사전예약제",
  },
  faq: [
    { q: "30분 안에 모든 말하기 문제가 해결되나요?", a: "핵심 문제와 교정 방향을 찾고 초기 교정을 경험하는 교육 서비스입니다. 지속적인 변화에는 개인별 훈련이 필요합니다." },
    { q: "사전 준비는 무엇인가요?", a: "사전 설문과 1분 말하기 영상을 제출해 주시면 됩니다. 자세한 제출 방법은 예약 후 안내해 드립니다." },
    { q: "진단은 어디서 하나요? 예약 변경·취소는요?", a: "마포본점(서울특별시 마포구 독막로 230 5층)에서 진행합니다. 예약 변경·취소는 상담 시 안내해 드립니다." },
  ],
};

const RESERVE = "/consult?course=" + encodeURIComponent("말하기 체질진단");
const n2 = (i) => String(i + 1).padStart(2, "0");
const Lines = ({ text }) => <span className="whitespace-pre-line">{text}</span>;

function Title({ title, sub, dark, left }) {
  return (
    <div className={`mb-12 ${left ? "" : "text-center"}`}>
      <h2 className={`text-2xl font-bold leading-snug md:text-3xl ${dark ? "text-white" : "text-slate-800"}`}><Lines text={title} /></h2>
      {sub && <p className={`mt-4 leading-relaxed ${left ? "" : "mx-auto max-w-2xl"} ${dark ? "text-white/70" : "text-slate-500"}`}><Lines text={sub} /></p>}
    </div>
  );
}

const ReserveBtn = ({ light, children = "체질진단 예약하기" }) => (
  <Link
    to={RESERVE}
    className={`group inline-flex items-center gap-3 px-7 py-4 font-semibold transition ${
      light ? "bg-white text-seum-navy hover:bg-slate-100" : "bg-seum-blue text-white hover:bg-[#2a63c4]"
    }`}
  >
    {children} <span className="transition group-hover:translate-x-1">→</span>
  </Link>
);

const Check = () => (
  <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 flex-shrink-0 text-seum-blue" fill="none">
    <path d="M5 10.5l3.2 3L15 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SUBNAV = [
  ["#process", "진단 과정"],
  ["#report", "결과보고서"],
  ["#price", "가격·예약"],
];

export default function DiagnosisPage() {
  const ba = D.beforeAfter;
  const total = D.session.items.reduce((s, x) => s + x.min, 0);

  return (
    <div className="bg-white pt-16">
      {/* ── 첫 화면 ── */}
      <section className="bg-seum-navy text-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.4fr_1fr] md:items-center md:py-28">
          <div>
            <p className="mb-5 text-sm font-semibold text-sky-300">세움 시그니처 · 1:1 프라이빗</p>
            <h1 className="text-3xl font-extrabold leading-tight md:text-5xl"><Lines text={D.hero.title} /></h1>
            <p className="mt-6 leading-relaxed text-white/75"><Lines text={D.hero.sub} /></p>
            <p className="mt-8 text-lg font-bold">{D.hero.badge}</p>
            <p className="mt-1 text-sm text-white/70">{D.hero.by} · {D.price}</p>
            <div className="mt-8"><ReserveBtn /></div>
          </div>
          <div className="border border-white/20">
            {D.hero.steps.map((s, i) => (
              <div key={s} className={`flex items-center gap-5 px-7 py-6 ${i ? "border-t border-white/20" : ""}`}>
                <span className="text-sm font-extrabold text-sky-300">{n2(i)}</span>
                <span className="text-xl font-bold">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 페이지 안 바로가기 ── */}
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl justify-center gap-8 px-6 py-4 text-sm font-semibold text-slate-600">
          {SUBNAV.map(([h, l]) => (
            <a key={h} href={h} className="hover:text-seum-blue">{l}</a>
          ))}
        </div>
      </nav>

      {/* ── 목표 ── */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <Title title={D.goals.title} />
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {D.goals.items.map((g, i) => (
              <div key={g.t} className="border border-slate-200 bg-white p-6">
                <span className="text-sm font-extrabold text-seum-blue">{n2(i)}</span>
                <h3 className="mt-2 text-lg font-bold text-slate-800">{g.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{g.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-center text-lg font-bold leading-relaxed text-seum-navy"><Lines text={D.goals.closing} /></p>
        </div>
      </section>

      {/* ── 체질이란 ── */}
      <section className="bg-seum-navy py-20 text-center text-white">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-2xl font-bold md:text-4xl">{D.concept.title}</h2>
          <p className="mt-6 leading-relaxed text-white/75"><Lines text={D.concept.text} /></p>
        </div>
      </section>

      {/* ── 같은 증상, 다른 원인 ── */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <Title title={D.causes.title} sub={D.causes.sub} />
          <div className="flex justify-center">
            <span className="bg-seum-navy px-8 py-3 font-bold text-white">{D.causes.symptom}</span>
          </div>
          <div className="mx-auto h-8 w-px bg-slate-300" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {D.causes.items.map((c) => (
              <div key={c.cause} className="text-center">
                <div className="border border-slate-200 bg-slate-50 px-3 py-4 text-sm font-semibold text-slate-700">{c.cause}</div>
                <div className="py-2 text-slate-400">↓</div>
                <div className="bg-seum-blue px-3 py-4 text-sm font-bold text-white">{c.fix}</div>
              </div>
            ))}
          </div>
          <p className="mt-12 text-center text-lg font-bold text-seum-navy">{D.causes.closing}</p>
          <p className="mt-2 text-center text-xs text-slate-400">{D.causes.note}</p>
        </div>
      </section>

      {/* ── 말하기 유형 ── */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <Title title={D.types.title} sub={D.types.sub} />
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {D.types.items.map((t, i) => (
              <div key={t.t} className="border border-slate-200 bg-white p-6">
                <span className="text-sm font-extrabold text-seum-blue">{n2(i)}</span>
                <h3 className="mt-2 text-xl font-bold text-slate-800">{t.t}</h3>
                <p className="mt-2 text-sm text-slate-500">{t.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-slate-400">{D.types.note}</p>
        </div>
      </section>

      {/* ── 세움 방식 3단계 ── */}
      <section id="process" className="scroll-mt-40 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <Title title={D.method.title} />
          <div className="grid gap-4 md:grid-cols-3">
            {D.method.items.map((m, i) => (
              <div key={m.t} className="border-t-4 border-seum-blue bg-slate-50 p-7">
                <span className="text-sm font-extrabold text-seum-blue">{n2(i)}</span>
                <h3 className="mt-2 text-xl font-bold text-slate-800">{m.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">{m.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-lg font-bold text-seum-navy">{D.method.formula}</p>
        </div>
      </section>

      {/* ── 6가지 분석 영역 ── */}
      <section className="bg-seum-navy py-20 text-white">
        <div className="mx-auto max-w-5xl px-6">
          <Title title={D.areas.title} dark />
          <div className="grid border-l border-t border-white/15 sm:grid-cols-2 md:grid-cols-3">
            {D.areas.items.map((a, i) => (
              <div key={a.t} className="border-b border-r border-white/15 p-7">
                <span className="text-sm font-extrabold text-sky-300">{n2(i)}</span>
                <h3 className="mt-2 text-lg font-bold">{a.t}</h3>
                <p className="mt-2 text-sm text-white/65">{a.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-white/70">{D.areas.note}</p>
        </div>
      </section>

      {/* ── 목표별 사례 ── */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <Title title={D.cases.title} />
          <div className="grid gap-4 md:grid-cols-3">
            {D.cases.items.map((c, i) => (
              <div key={c.t} className="border border-slate-200 p-6">
                <span className="text-sm font-extrabold text-seum-blue">{n2(i)}</span>
                <h3 className="mt-2 text-lg font-bold text-slate-800">{c.t}</h3>
                <dl className="mt-4 space-y-2 text-sm">
                  {[["실전 과제", c.task], ["관찰", c.see], ["교정 예시", c.fix]].map(([k, v]) => (
                    <div key={k} className="flex gap-3">
                      <dt className="w-16 flex-shrink-0 font-semibold text-seum-navy">{k}</dt>
                      <dd className="text-slate-600">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-slate-400">{D.cases.note}</p>
        </div>
      </section>

      {/* ── 30분 진행 순서 ── */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <Title title={D.session.title} sub={D.session.sub} />
          <div className="border-t border-slate-300">
            {D.session.items.map((s) => (
              <div key={s.t} className="grid grid-cols-[72px_1fr] items-center gap-4 border-b border-slate-200 py-5 md:grid-cols-[96px_1fr_1.3fr]">
                <div>
                  <span className="text-3xl font-extrabold text-seum-navy">{String(s.min).padStart(2, "0")}</span>
                  <span className="ml-1 text-xs text-slate-400">분</span>
                </div>
                <h3 className="font-bold text-slate-800">{s.t}</h3>
                <p className="col-start-2 text-sm text-slate-500 md:col-start-auto">{s.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-right text-sm font-semibold text-seum-navy">총 {total}분</p>
        </div>
      </section>

      {/* ── 교정 전후 영상 (주소가 있을 때만) ── */}
      {(ba.before || ba.after) && (
        <section className="py-20">
          <div className="mx-auto max-w-5xl px-6">
            <Title title={ba.title} />
            <div className="grid gap-6 md:grid-cols-2">
              {[["BEFORE", "진단 전 평소 말하기", ba.before], ["AFTER", "맞춤 교정 적용 후", ba.after]].map(([k, d, src]) => (
                <div key={k}>
                  <div className="aspect-video bg-slate-100">
                    {src && <iframe src={src} title={k} className="h-full w-full" allowFullScreen />}
                  </div>
                  <p className="mt-3 font-bold text-slate-800">{k}</p>
                  <p className="text-sm text-slate-500">{d}</p>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-lg font-bold text-seum-navy">{ba.closing}</p>
          </div>
        </section>
      )}

      {/* ── 결과보고서 ── */}
      <section id="report" className="scroll-mt-40 py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 md:grid-cols-[1.2fr_1fr]">
          <div>
            <Title title={D.report.title} sub={D.report.sub} left />
            <ul className="grid gap-3 sm:grid-cols-2">
              {D.report.items.map((it) => (
                <li key={it} className="flex gap-2 border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
                  <Check /> {it}
                </li>
              ))}
            </ul>
          </div>
          <div className="mx-auto w-full max-w-xs bg-seum-navy p-8 text-white shadow-xl">
            <p className="text-xs font-semibold text-sky-300">세움 시그니처</p>
            <p className="mt-8 text-2xl font-extrabold leading-snug">말하기 체질진단<br />결과보고서</p>
            <div className="my-6 h-px bg-white/20" />
            <p className="text-sm text-white/70">개인별 분석 · 맞춤 교정 방향</p>
            <div className="mt-10 space-y-2">
              {[80, 60, 70].map((w) => (
                <div key={w} className="h-1.5 bg-white/15"><div className="h-full bg-sky-300/70" style={{ width: `${w}%` }} /></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 대표원장 ── */}
      <section className="bg-slate-50 py-20 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-2xl font-bold text-slate-800 md:text-3xl">{D.director.title}</h2>
          <p className="mt-5 text-sm leading-relaxed text-slate-500">{D.director.career}</p>
          <p className="mt-8 text-lg leading-relaxed text-seum-navy"><Lines text={D.director.quote} /></p>
          <Link to="/teachers" className="mt-8 inline-block border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:border-seum-navy">
            강사진 소개 보기 →
          </Link>
        </div>
      </section>

      {/* ── 이런 분께 ── */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <Title title={D.forYou.title} />
          <ul className="grid gap-3 md:grid-cols-2">
            {D.forYou.items.map((it) => (
              <li key={it} className="flex gap-3 border border-slate-200 px-5 py-4 text-slate-700">
                <Check /> {it}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 가격 ── */}
      <section id="price" className="scroll-mt-40 bg-seum-navy py-20 text-center text-white">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-2xl font-bold md:text-3xl">{D.priceBox.title}</h2>
          <p className="mt-3 text-white/70">{D.priceBox.sub}</p>
          <p className="mt-6 text-sm text-white/80">{D.priceBox.detail}</p>
          <p className="mt-4 text-5xl font-extrabold md:text-6xl">{D.price}</p>
          <p className="mt-4 text-sm text-white/70">{D.priceBox.by}</p>
          <div className="mt-10"><ReserveBtn light>말하기 체질진단 예약하기</ReserveBtn></div>
        </div>
      </section>

      {/* ── 자주 묻는 질문 ── */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <Title title="예약 안내 및 자주 묻는 질문" />
          <div className="border-t border-slate-200">
            {D.faq.map((f) => (
              <details key={f.q} className="group border-b border-slate-200 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-slate-800">
                  {f.q}
                  <span className="ml-4 text-seum-blue transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}