import { Link } from "react-router-dom";

/**
 * 리뉴얼(v9) 디자인 공통 부품 — 공개 홈페이지 모든 페이지가 이 파일 하나를 같이 쓴다.
 * 색은 tailwind.config.js 의 seum-navy(남색) · gold(금색) · ivory(아이보리) · deep(진남색)
 *
 *   <PageHero title sub buttons points />   페이지 맨 위 남색 첫 화면
 *   <JumpNav items={[["#id","이름"]]} />    페이지 안 바로가기 줄
 *   <Section tone="white|ivory|navy" id>     구역 (배경색만 바꿔 가며 쌓는다)
 *   <Title title sub dark left />            구역 제목 (금색 짧은 선 + 큰 제목)
 *   <Panels items cols />                    번호 카드 묶음
 *   <Pillars items />                        남색 구역 안의 3칸 기둥
 *   <Weeks items />                          주차별 커리큘럼 줄
 *   <Faq items />                            자주 묻는 질문
 *   <Note>                                   금색 왼쪽 줄 안내 문구
 *   <Btn to outline light>                   버튼 (금색 / 테두리)
 *   <CtaBand title sub buttons />            맨 아래 상담 안내 남색 띠
 */

export const Lines = ({ text, className = "" }) => <span className={`whitespace-pre-line ${className}`}>{text}</span>;
export const n2 = (i) => String(i + 1).padStart(2, "0");

const isOut = (to) => /^https?:/.test(to || "");

export function Btn({ to = "#", children, outline, light, className = "", onClick }) {
  const base = "group inline-flex items-center justify-center gap-3 px-7 py-4 text-[15px] font-bold transition";
  const look = outline
    ? light
      ? "border border-white/70 text-white hover:bg-white hover:text-seum-navy"
      : "border border-seum-navy text-seum-navy hover:bg-seum-navy hover:text-white"
    : "border border-gold bg-gold text-seum-navy hover:bg-[#d4bf96]";
  const inner = (
    <>
      {children} <span className="transition group-hover:translate-x-1">→</span>
    </>
  );
  if (onClick) return <button onClick={onClick} className={`${base} ${look} ${className}`}>{inner}</button>;
  if (isOut(to) || to.startsWith("#")) return <a href={to} className={`${base} ${look} ${className}`}>{inner}</a>;
  return <Link to={to} className={`${base} ${look} ${className}`}>{inner}</Link>;
}

/** 페이지 첫 화면 (남색). points 가 있으면 오른쪽에 금색 테두리 박스 */
export function PageHero({ kicker, title, sub, buttons = [], points, aside, children }) {
  const split = points || aside;
  // 오른쪽 박스가 없는 페이지는 낮게 (아카데미 소개·면접 페이지 등)
  const compact = !split;
  return (
    <section className={`relative overflow-hidden bg-seum-navy text-white ${compact ? "py-10 md:py-14" : "py-14 md:py-20"}`}>
      <div className="pointer-events-none absolute -right-44 -top-44 h-[500px] w-[500px] rounded-full border border-gold/25" />
      <div className={`relative mx-auto max-w-6xl px-6 ${split ? "grid items-center gap-10 md:grid-cols-[1.4fr_1fr] md:gap-14" : ""}`}>
        <div>
          {kicker && <p className={`text-sm font-semibold text-gold ${compact ? "mb-3" : "mb-5"}`}>{kicker}</p>}
          <h1 className={`font-bold leading-[1.25] tracking-[-0.04em] ${compact ? "text-[28px] md:text-[42px]" : "text-[32px] md:text-[52px]"}`}>
            <Lines text={title} />
          </h1>
          {sub && <p className={`max-w-2xl text-[15px] leading-relaxed text-slate-200 md:text-[17px] ${compact ? "mt-3" : "mt-6"}`}><Lines text={sub} /></p>}
          {children}
          {buttons.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {buttons.map((b, i) => (
                <Btn key={b.label} to={b.to} onClick={b.onClick} outline={i > 0} light>
                  {b.label}
                </Btn>
              ))}
            </div>
          )}
        </div>
        {aside}
        {points && (
          <div className="grid grid-cols-3 gap-3 border border-gold/40 p-5 md:grid-cols-1 md:gap-0 md:p-8">
            {points.map((p, i) => (
              <div key={p.t} className={`md:py-4 ${i < points.length - 1 ? "md:border-b md:border-white/20" : ""}`}>
                <small className="block text-[11px] font-semibold text-gold">{p.k || n2(i)}</small>
                <span className="mt-1 block text-base font-semibold md:text-2xl">{p.t}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function JumpNav({ items }) {
  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-8 gap-y-2 px-6 py-3.5 text-[13px] font-semibold text-slate-600">
        {items.map(([h, l]) => (
          <a key={h} href={h} className="hover:text-seum-navy hover:underline hover:underline-offset-4">{l}</a>
        ))}
      </div>
    </nav>
  );
}

const TONES = { white: "bg-white", ivory: "bg-ivory", navy: "bg-seum-navy text-white" };

export function Section({ tone = "white", id, children, narrow, className = "" }) {
  return (
    <section id={id} className={`scroll-mt-36 py-14 md:py-20 ${TONES[tone]} ${className}`}>
      <div className={`mx-auto px-6 ${narrow ? "max-w-3xl" : "max-w-6xl"}`}>{children}</div>
    </section>
  );
}

export function Title({ title, sub, dark, left, className = "" }) {
  return (
    <div className={`mb-10 md:mb-12 ${left ? "" : "text-center"} ${className}`}>
      <span className={`mb-5 block h-px w-12 bg-gold ${left ? "" : "mx-auto"}`} />
      <h2 className={`text-[26px] font-bold leading-[1.35] tracking-[-0.03em] md:text-[38px] ${dark ? "text-white" : "text-ink"}`}>
        <Lines text={title} />
      </h2>
      {sub && (
        <p className={`mt-4 leading-relaxed ${left ? "" : "mx-auto max-w-2xl"} ${dark ? "text-slate-300" : "text-[#687282]"}`}>
          <Lines text={sub} />
        </p>
      )}
    </div>
  );
}

/** 번호 카드 묶음. items: [{ title, desc, bullets, to, go }] */
export function Panels({ items, cols = 3, numbered = true, dark }) {
  const c = cols === 2 ? "md:grid-cols-2" : cols === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3";
  return (
    <div className={`grid gap-4 sm:grid-cols-2 ${c}`}>
      {items.map((it, i) => {
        const body = (
          <>
            {numbered && <span className={`text-xs font-bold tracking-[0.15em] ${dark ? "text-gold" : "text-gold-dark"}`}>{it.num || n2(i)}</span>}
            <h3 className={`mt-3 text-xl font-bold tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}><Lines text={it.title} /></h3>
            {it.q && <p className={`mt-1 text-sm font-semibold ${dark ? "text-gold" : "text-seum-navy"}`}>{it.q}</p>}
            {it.desc && <p className={`mt-2 text-[15px] leading-relaxed ${dark ? "text-slate-300" : "text-[#687282]"}`}><Lines text={it.desc} /></p>}
            {it.bullets && (
              <ul className="mt-3 space-y-1.5">
                {it.bullets.map((b) => (
                  <li key={b} className={`flex gap-2 text-sm ${dark ? "text-slate-300" : "text-[#526071]"}`}>
                    <span className="mt-2 h-1 w-1 flex-shrink-0 bg-gold" />
                    {b}
                  </li>
                ))}
              </ul>
            )}
            {it.to && <span className="mt-6 block text-sm font-bold text-seum-navy">{it.go || "자세히 보기"} →</span>}
          </>
        );
        const cls = `block p-6 md:p-7 ${dark ? "border border-white/20" : "border border-[#e5e2da] bg-white"} ${it.to ? "transition hover:-translate-y-1 hover:border-gold" : ""}`;
        return it.to ? (
          isOut(it.to) ? <a key={i} href={it.to} className={cls}>{body}</a> : <Link key={i} to={it.to} className={cls}>{body}</Link>
        ) : (
          <div key={i} className={cls}>{body}</div>
        );
      })}
    </div>
  );
}

/** 남색 구역 안 3~4칸 기둥. items: [{ k, title, q, desc }] */
export function Pillars({ items }) {
  const c = items.length === 4 ? "md:grid-cols-4" : items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3";
  return (
    <div className={`grid border border-white/20 ${c}`}>
      {items.map((p, i) => (
        <div key={i} className={`p-6 md:p-8 ${i < items.length - 1 ? "border-b border-white/20 md:border-b-0 md:border-r" : ""}`}>
          <b className="block text-[13px] tracking-[0.15em] text-gold">{p.k || n2(i)}</b>
          <h3 className="mt-2 text-2xl font-bold md:text-[28px]">{p.title}</h3>
          {p.q && <p className="mt-2 font-semibold text-white">{p.q}</p>}
          {p.desc && <p className="mt-2 text-sm leading-relaxed text-slate-300"><Lines text={p.desc} /></p>}
        </div>
      ))}
    </div>
  );
}

/** 주차별 커리큘럼 줄. items: [{ step, title, sub, points, outcome }] */
export function Weeks({ items, unit = "주차" }) {
  return (
    <div className="border-t-2 border-seum-navy">
      {items.map((w, i) => (
        <div key={i} className="grid grid-cols-[56px_1fr] gap-3 border-b border-[#e1e3e6] py-6 md:grid-cols-[96px_1fr_1fr] md:gap-6 md:py-7">
          <div className="text-2xl font-bold leading-none text-seum-navy md:text-[32px]">
            <small className="mb-2 block text-[11px] font-semibold tracking-[0.1em] text-gold-dark">{w.label || unit}</small>
            {w.step || n2(i)}
          </div>
          <div>
            <h3 className="text-lg font-bold text-ink md:text-[21px]"><Lines text={w.title} /></h3>
            {w.sub && <p className="mt-1 text-sm text-[#687282]">{w.sub}</p>}
          </div>
          <div className="col-start-2 md:col-start-auto">
            {w.points && (
              <ul className="list-disc space-y-1 pl-5 text-sm text-[#526071]">
                {w.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            )}
            {w.desc && <p className="text-sm text-[#526071]"><Lines text={w.desc} /></p>}
            {w.outcome && <p className="mt-2.5 text-[13px] font-bold text-seum-navy">결과물 · {w.outcome}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

export function Faq({ items }) {
  return (
    <div className="border-t border-[#ddd]">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-[#ddd] py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between font-bold text-ink">
            {f.q}
            <span className="ml-4 text-xl text-gold-dark transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 text-[15px] leading-relaxed text-[#687282]"><Lines text={f.a} /></p>
        </details>
      ))}
    </div>
  );
}

export function Note({ children, className = "" }) {
  return <p className={`border-l-[3px] border-gold bg-[#f7f5ef] px-5 py-3.5 text-[13px] text-[#5e5b55] ${className}`}>{children}</p>;
}

export function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-dark" fill="none">
      <path d="M5 10.5l3.2 3L15 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** 맨 아래 상담 안내 남색 띠 */
export function CtaBand({ title, sub, buttons = [{ label: "상담 신청하기", to: "/consult" }] }) {
  return (
    <section className="relative overflow-hidden bg-seum-navy py-16 text-center text-white md:py-20">
      <div className="pointer-events-none absolute -left-40 -bottom-48 h-[420px] w-[420px] rounded-full border border-gold/20" />
      <div className="relative mx-auto max-w-3xl px-6">
        <span className="mx-auto mb-5 block h-px w-12 bg-gold" />
        <h2 className="text-[26px] font-bold leading-snug tracking-[-0.03em] md:text-[36px]"><Lines text={title} /></h2>
        {sub && <p className="mt-4 text-slate-300"><Lines text={sub} /></p>}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {buttons.map((b, i) => (
            <Btn key={b.label} to={b.to} onClick={b.onClick} outline={i > 0} light>{b.label}</Btn>
          ))}
        </div>
      </div>
    </section>
  );
}