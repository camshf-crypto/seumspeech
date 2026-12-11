import { useParams } from "react-router-dom";
import { COURSE_PAGES, ONEONONE, LINKS } from "../config";

/**
 * 스피치 · 보이스 · 시그니처 과정 페이지 (/course/:slug)
 * 글은 config.js 의 COURSE_PAGES 에서 slug 로 찾아 그린다. 디자인은 1:1 과정 페이지(OneOnOne.jsx)와 같은 톤.
 *
 * 과정마다 있는 칸만 그린다 (없는 칸은 건너뜀)
 *   title · tagline         맨 위 제목
 *   headline · intro        첫 소개 (headline 없으면 "○○이란?")
 *   targets / targetsTitle  이런 분께 (카드)
 *   pillars                 핵심 역량 3~4개 (번호 카드)
 *   sections                그 밖의 카드 묶음 [{ title, sub, items, dark }]
 *   curriculum              주차별 커리큘럼 (sub · outcome 있으면 같이 표시)
 *   beforeAfter             첫날 / 마지막 날 비교
 *   programs                가격이 있는 상품 카드
 *   afterSections           커리큘럼 뒤에 오는 카드 묶음
 *   faq                     자주 묻는 질문
 *   notice                  맨 아래 작은 안내 문구
 *   cta                     마지막 남색 상담 칸 { title, sub }
 *   showOneOnOne            false 면 1:1 개인지도 프로그램 칸을 숨김 (기본은 보여 줌)
 */

const TargetIcons = [
  (p) => (<svg viewBox="0 0 24 24" fill="none" {...p}><path d="M13 2L4 14h7l-1 8 9-12h-7z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>),
  (p) => (<svg viewBox="0 0 24 24" fill="none" {...p}><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.6" /><path d="M5 20a7 7 0 0114 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>),
  (p) => (<svg viewBox="0 0 24 24" fill="none" {...p}><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" /><path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>),
  (p) => (<svg viewBox="0 0 24 24" fill="none" {...p}><rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M8 9h8M8 13h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>),
  (p) => (<svg viewBox="0 0 24 24" fill="none" {...p}><path d="M21 11.5a8.38 8.38 0 01-9 8.5 8.5 8.5 0 01-3.8-.9L3 20l1.9-5.2A8.5 8.5 0 1121 11.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>),
];

// 받침이 있으면 "이란", 없으면 "란" (예: 프레젠테이션이란 / 보이스 기초란)
function iran(word) {
  const c = (word || "").charCodeAt(word.length - 1);
  if (c < 0xac00 || c > 0xd7a3) return "이란";
  return (c - 0xac00) % 28 ? "이란" : "란";
}

// 줄바꿈(\n)이 들어간 글을 그대로 보여 주기
const Lines = ({ text, className = "" }) => <span className={`whitespace-pre-line ${className}`}>{text}</span>;

function SectionTitle({ title, sub, dark }) {
  return (
    <div className="mb-12 text-center">
      <h2 className={`text-2xl font-bold leading-snug md:text-3xl ${dark ? "text-white" : "text-slate-800"}`}>
        <Lines text={title} />
      </h2>
      {sub && <p className={`mx-auto mt-4 max-w-2xl leading-relaxed ${dark ? "text-white/70" : "text-slate-500"}`}><Lines text={sub} /></p>}
    </div>
  );
}

// 카드 묶음 (번호 · 제목 · 설명 · 점 목록)
function CardSection({ s, alt }) {
  const dark = s.dark;
  const n = s.items.length;
  const cols = n === 4 ? "lg:grid-cols-4" : n === 2 ? "md:grid-cols-2" : n >= 5 && n !== 6 ? "lg:grid-cols-3" : "md:grid-cols-3";
  return (
    <section className={`py-20 ${dark ? "bg-seum-navy" : alt ? "bg-slate-50" : ""}`}>
      <div className="mx-auto max-w-5xl px-6">
        <SectionTitle title={s.title} sub={s.sub} dark={dark} />
        <div className={`grid gap-5 sm:grid-cols-2 ${cols}`}>
          {s.items.map((it, i) => (
            <div key={i} className={`rounded-2xl p-6 ${dark ? "bg-white/5" : "border border-slate-100 bg-white shadow-sm"}`}>
              {s.numbered !== false && (
                <span className={`text-sm font-extrabold ${dark ? "text-sky-300" : "text-seum-blue"}`}>{String(i + 1).padStart(2, "0")}</span>
              )}
              <h3 className={`mt-2 text-lg font-bold ${dark ? "text-white" : "text-slate-800"}`}><Lines text={it.title} /></h3>
              {it.q && <p className={`mt-1 text-sm font-semibold ${dark ? "text-sky-200" : "text-seum-navy"}`}>{it.q}</p>}
              {it.desc && <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-white/60" : "text-slate-500"}`}><Lines text={it.desc} /></p>}
              {it.bullets && (
                <ul className="mt-3 space-y-1.5">
                  {it.bullets.map((b) => (
                    <li key={b} className={`flex gap-2 text-sm ${dark ? "text-white/70" : "text-slate-600"}`}>
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-seum-blue" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
        {s.note && <p className={`mt-8 text-center text-sm ${dark ? "text-white/60" : "text-slate-500"}`}><Lines text={s.note} /></p>}
      </div>
    </section>
  );
}

export default function CoursePage() {
  const { slug } = useParams();
  const O = COURSE_PAGES[slug];
  const consult = () => (window.location.href = "/consult");
  const enroll = () => (window.location.href = LINKS.enroll);

  if (!O) {
    return (
      <div className="bg-white pt-16">
        <div className="py-32 text-center text-slate-500">준비 중인 과정입니다.</div>
      </div>
    );
  }

  // 배경을 번갈아 칠하기 위한 순번
  let k = 1;
  const alt = () => (k++ % 2 === 1);

  return (
    <div className="bg-white pt-16">
      <div className="border-b border-slate-100 bg-slate-50 py-12 text-center">
        <h1 className="mt-2 text-3xl font-extrabold text-slate-800">{O.title}</h1>
        {O.tagline && <p className="mt-3 text-slate-500">{O.tagline}</p>}
      </div>

      {/* 첫 소개 */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="mb-6 text-2xl font-bold leading-snug text-slate-800 md:text-3xl">
            {O.headline ? <Lines text={O.headline} /> : (<>{O.title}<span className="text-seum-blue">{iran(O.title)}?</span></>)}
          </h2>
          {[].concat(O.intro ?? []).map((p, i) => (
            <p key={i} className="mt-3 leading-relaxed text-slate-600"><Lines text={p} /></p>
          ))}
        </div>
      </section>

      {/* 이런 분께 */}
      {O.targets?.length > 0 && (
        <section className={`py-20 ${alt() ? "bg-slate-50" : ""}`}>
          <div className="mx-auto max-w-5xl px-6">
            <SectionTitle title={O.targetsTitle ?? `${O.title} 교육 대상`} sub={O.targetsSub} />
            <div className={`grid grid-cols-2 gap-5 ${O.targets.length === 3 || O.targets.length === 6 ? "md:grid-cols-3" : "md:grid-cols-5"}`}>
              {O.targets.map((t, i) => {
                const Icon = TargetIcons[i % TargetIcons.length];
                return (
                  <div key={i} className="rounded-2xl bg-white p-6 text-center shadow-sm">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-seum-blue/10 text-seum-blue">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mb-2 font-bold text-slate-800"><Lines text={t.title} /></h3>
                    <p className="text-xs leading-relaxed text-slate-500"><Lines text={t.desc} /></p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 핵심 역량 */}
      {O.pillars && <CardSection s={O.pillars} alt={alt()} />}

      {/* 그 밖의 카드 묶음 */}
      {O.sections?.map((s, i) => <CardSection key={i} s={s} alt={alt()} />)}

      {/* 커리큘럼 */}
      {O.curriculum?.length > 0 && (
        <section className={`py-20 ${alt() ? "bg-slate-50" : ""}`}>
          <div className="mx-auto max-w-4xl px-6">
            <SectionTitle title={O.curriculumTitle ?? `${O.title} 커리큘럼`} sub={O.curriculumSub} />
            <div className="space-y-4">
              {O.curriculum.map((c, i) => (
                <div key={i} className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-6 sm:flex-row sm:items-start">
                  <div className="flex flex-shrink-0 items-start gap-4 sm:w-72">
                    <span className="flex h-10 w-14 flex-shrink-0 items-center justify-center rounded-lg bg-seum-navy text-sm font-bold text-white">
                      {c.step}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold leading-snug text-slate-800">{c.title}</h3>
                      {c.sub && <p className="mt-1 text-sm text-slate-500">{c.sub}</p>}
                    </div>
                  </div>
                  <div className="flex-1">
                    {c.points?.length > 0 && (
                      <ul className="flex flex-wrap gap-x-5 gap-y-2">
                        {c.points.map((p, j) => (
                          <li key={j} className="flex items-center gap-1.5 text-sm text-slate-600">
                            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-seum-blue" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    )}
                    {c.outcome && (
                      <p className="mt-3 inline-block rounded-md bg-seum-blue/10 px-2.5 py-1 text-xs font-bold text-seum-blue">결과물 · {c.outcome}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 첫날 / 마지막 날 비교 */}
      {O.beforeAfter && (
        <section className={`py-20 ${alt() ? "bg-slate-50" : ""}`}>
          <div className="mx-auto max-w-4xl px-6">
            <SectionTitle title={O.beforeAfter.title} sub={O.beforeAfter.sub} />
            <div className="grid gap-5 sm:grid-cols-2">
              {[O.beforeAfter.before, O.beforeAfter.after].map((b, i) => (
                <div key={i} className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm">
                  <span className={`inline-block rounded-md px-3 py-1 text-xs font-extrabold ${i ? "bg-seum-blue text-white" : "bg-slate-100 text-slate-500"}`}>
                    {i ? "AFTER" : "BEFORE"}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-slate-800">{b.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">{b.desc}</p>
                </div>
              ))}
            </div>
            {O.beforeAfter.note && <p className="mt-6 text-center text-xs leading-relaxed text-slate-400"><Lines text={O.beforeAfter.note} /></p>}
          </div>
        </section>
      )}

      {/* 커리큘럼 뒤 카드 묶음 */}
      {O.afterSections?.map((s, i) => <CardSection key={i} s={s} alt={alt()} />)}

      {/* 가격 상품 */}
      {O.programs && (
        <section className={`py-20 ${alt() ? "bg-slate-50" : ""}`}>
          <div className="mx-auto max-w-4xl px-6">
            <SectionTitle title={O.programs.title} sub={O.programs.sub} />
            <div className="grid gap-5 md:grid-cols-2">
              {O.programs.items.map((p, i) => (
                <div key={i} className={`flex flex-col rounded-2xl p-7 ${i ? "bg-seum-navy text-white" : "border border-slate-200 bg-white"}`}>
                  <h3 className={`text-lg font-bold ${i ? "text-white" : "text-slate-800"}`}>{p.title}</h3>
                  <p className={`mt-3 text-3xl font-extrabold ${i ? "text-white" : "text-seum-navy"}`}>{p.price}</p>
                  <p className={`mt-1 text-sm ${i ? "text-white/60" : "text-slate-500"}`}>{p.period}</p>
                  <ul className="mt-5 flex-1 space-y-2">
                    {p.bullets.map((b) => (
                      <li key={b} className={`flex gap-2 text-sm ${i ? "text-white/80" : "text-slate-600"}`}>
                        <span className={i ? "text-sky-300" : "text-seum-blue"}>✓</span>{b}
                      </li>
                    ))}
                  </ul>
                  {p.for && <p className={`mt-5 text-sm font-semibold ${i ? "text-sky-200" : "text-seum-blue"}`}>{p.for}</p>}
                </div>
              ))}
            </div>
            {O.programs.note && <p className="mt-6 text-center text-xs text-slate-400">{O.programs.note}</p>}
          </div>
        </section>
      )}

      {/* 자주 묻는 질문 */}
      {O.faq?.length > 0 && (
        <section className={`py-20 ${alt() ? "bg-slate-50" : ""}`}>
          <div className="mx-auto max-w-3xl px-6">
            <SectionTitle title="자주 묻는 질문" />
            <div className="space-y-3">
              {O.faq.map((f, i) => (
                <details key={i} className="group rounded-2xl border border-slate-200 bg-white p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between font-bold text-slate-800">
                    <span>Q. {f.q}</span>
                    <span className="text-slate-400 transition group-open:rotate-180">⌄</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 1:1 개인지도 (기존 과정용) */}
      {O.showOneOnOne !== false && (
        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-5xl px-6">
            <SectionTitle title="1:1 개인지도 프로그램" sub="효과를 높이는 밀착 코칭 수업" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ONEONONE.features.map((f, i) => (
                <div key={i} className="rounded-2xl bg-white p-6 shadow-sm">
                  <span className="text-2xl font-extrabold text-seum-blue">{f.no}.</span>
                  <h3 className="mb-2 mt-3 text-lg font-bold text-slate-800">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-500">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 마지막 상담 칸 */}
      <section className="bg-seum-navy py-20 text-center text-white">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-2xl font-extrabold leading-snug md:text-3xl">
            <Lines text={O.cta?.title ?? `${O.title}, 지금 시작하세요.`} />
          </h2>
          {O.cta?.sub && <p className="mt-4 text-white/70"><Lines text={O.cta.sub} /></p>}
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <button onClick={consult} className="rounded-xl bg-white px-8 py-3.5 text-sm font-bold text-seum-navy hover:bg-slate-100">
              수강 상담 신청
            </button>
            <button onClick={enroll} className="rounded-xl border border-white/50 px-8 py-3.5 text-sm font-bold text-white hover:bg-white/10">
              수강신청 바로가기
            </button>
          </div>
          {O.notice && <p className="mt-8 text-xs leading-relaxed text-white/50"><Lines text={O.notice} /></p>}
        </div>
      </section>
    </div>
  );
}