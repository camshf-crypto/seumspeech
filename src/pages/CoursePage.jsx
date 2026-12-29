import { Navigate, useParams } from "react-router-dom";
import MockupPage from "./MockupPage";
import ReelsSpeech from "./ReelsSpeech";
import { MOCK_PAGES } from "../mockup/pages";
import { COURSE_PAGES, ONEONONE, LINKS } from "../config";
import { PageHero, JumpNav, Section, Title, Panels, Pillars, Weeks, Faq, Note, CtaBand, Lines } from "../components/v9";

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

// 받침이 있으면 "이란", 없으면 "란" (예: 프레젠테이션이란 / 보이스 기초란)
function iran(word) {
  const c = (word || "").charCodeAt(word.length - 1);
  if (c < 0xac00 || c > 0xd7a3) return "이란";
  return (c - 0xac00) % 28 ? "이란" : "란";
}

// "1주" → { big: "01", unit: "주차" } / "3강" → { big: "03", unit: "강" }
function splitStep(step = "") {
  const m = String(step).match(/^(\d+)\s*(.*)$/);
  if (!m) return { big: step, unit: "" };
  const unit = m[2] === "주" ? "주차" : m[2];
  return { big: m[1].padStart(2, "0"), unit };
}

// 카드 묶음 { title, sub, items, dark, note }
function CardSection({ s, tone }) {
  const dark = s.dark;
  const n = s.items.length;
  return (
    <Section tone={dark ? "navy" : tone}>
      <Title title={s.title} sub={s.sub} dark={dark} />
      <Panels items={s.items} dark={dark} numbered={s.numbered !== false} cols={n === 4 ? 4 : n === 2 ? 2 : 3} />
      {s.note && <p className={`mt-8 text-center text-sm ${dark ? "text-slate-300" : "text-[#687282]"}`}><Lines text={s.note} /></p>}
    </Section>
  );
}

export default function CoursePage() {
  const { slug } = useParams();
  const O = COURSE_PAGES[slug];

  // 릴스 스피치는 전용 페이지. 예전 주소(/course/camera)로 들어오면 새 주소로 보낸다
  if (slug === "reels") return <ReelsSpeech />;
  if (slug === "camera") return <Navigate to="/course/reels" replace />;

  // 리뉴얼 시안(v24)이 있는 과정은 시안 디자인 그대로 보여 준다
  if (MOCK_PAGES[slug]) return <MockupPage key={slug} pageKey={slug} />;

  if (!O) {
    return <div className="py-32 text-center text-slate-500">준비 중인 과정입니다.</div>;
  }

  // 흰색 · 아이보리 번갈아 칠하기
  let k = 0;
  const tone = () => (k++ % 2 === 0 ? "ivory" : "white");

  const heroPoints = (O.pillars?.items || []).slice(0, 4).map((p, i) => ({ k: String(i + 1).padStart(2, "0"), t: p.title }));
  const jump = [
    O.targets?.length && ["#targets", "추천 대상"],
    O.pillars && ["#pillars", "핵심 역량"],
    O.curriculum?.length && ["#curriculum", "커리큘럼"],
    O.programs && ["#programs", "수강 안내"],
    O.faq?.length && ["#faq", "자주 묻는 질문"],
  ].filter(Boolean);

  return (
    <div className="bg-white">
      <PageHero
        kicker={O.title}
        title={O.headline || O.title}
        sub={O.tagline}
        points={heroPoints.length >= 2 ? heroPoints : undefined}
        buttons={[
          ...(O.curriculum?.length ? [{ label: "커리큘럼 보기", to: "#curriculum" }] : []),
          { label: "수강 상담", to: "/consult" },
        ]}
      />
      {jump.length > 1 && <JumpNav items={jump} />}

      {/* 첫 소개 */}
      {[].concat(O.intro ?? []).length > 0 && (
        <Section narrow>
          <div className="text-center">
            {!O.headline && (
              <Title title={`${O.title}${iran(O.title)}?`} />
            )}
            {O.headline && <span className="mx-auto mb-6 block h-px w-12 bg-gold" />}
            {[].concat(O.intro ?? []).map((p, i) => (
              <p key={i} className="mt-3 text-[16px] leading-[1.9] text-[#526071]"><Lines text={p} /></p>
            ))}
          </div>
        </Section>
      )}

      {/* 이런 분께 */}
      {O.targets?.length > 0 && (
        <Section tone={tone()} id="targets">
          <Title title={O.targetsTitle ?? `${O.title}, 이런 분께 추천합니다.`} sub={O.targetsSub} />
          <Panels items={O.targets} cols={O.targets.length === 4 ? 4 : O.targets.length === 2 ? 2 : 3} />
        </Section>
      )}

      {/* 핵심 역량 (남색) */}
      {O.pillars && (
        <Section tone="navy" id="pillars">
          <Title dark title={O.pillars.title} sub={O.pillars.sub} />
          <Pillars items={O.pillars.items} />
          {O.pillars.note && <p className="mt-8 text-center text-sm text-slate-300"><Lines text={O.pillars.note} /></p>}
        </Section>
      )}

      {/* 그 밖의 카드 묶음 */}
      {O.sections?.map((s, i) => <CardSection key={i} s={s} tone={tone()} />)}

      {/* 커리큘럼 */}
      {O.curriculum?.length > 0 && (
        <Section tone={tone()} id="curriculum">
          <Title title={O.curriculumTitle ?? `${O.title} 커리큘럼`} sub={O.curriculumSub} />
          <div className="mx-auto max-w-5xl">
            <Weeks
              items={O.curriculum.map((c) => {
                const st = splitStep(c.step);
                return { step: st.big, label: st.unit, title: c.title, sub: c.sub, points: c.points, outcome: c.outcome };
              })}
            />
          </div>
        </Section>
      )}

      {/* 첫날 / 마지막 날 비교 */}
      {O.beforeAfter && (
        <Section tone={tone()}>
          <Title title={O.beforeAfter.title} sub={O.beforeAfter.sub} />
          <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
            {[O.beforeAfter.before, O.beforeAfter.after].map((b, i) => (
              <div key={i} className={`p-7 ${i ? "bg-seum-navy text-white" : "border border-[#e5e2da] bg-white"}`}>
                <span className={`text-xs font-bold tracking-[0.15em] ${i ? "text-gold" : "text-gold-dark"}`}>{i ? "AFTER · 마지막 날" : "BEFORE · 첫날"}</span>
                <h3 className={`mt-3 text-xl font-bold ${i ? "text-white" : "text-ink"}`}>{b.title}</h3>
                <p className={`mt-2 text-[15px] ${i ? "text-slate-300" : "text-[#687282]"}`}>{b.desc}</p>
              </div>
            ))}
          </div>
          {O.beforeAfter.note && <Note className="mx-auto mt-8 max-w-4xl"><Lines text={O.beforeAfter.note} /></Note>}
        </Section>
      )}

      {/* 커리큘럼 뒤 카드 묶음 */}
      {O.afterSections?.map((s, i) => <CardSection key={i} s={s} tone={tone()} />)}

      {/* 가격 상품 */}
      {O.programs && (
        <Section tone={tone()} id="programs">
          <Title title={O.programs.title} sub={O.programs.sub} />
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
            {O.programs.items.map((p, i) => (
              <div key={i} className={`flex flex-col p-8 md:p-9 ${i ? "bg-seum-navy text-white" : "border border-[#d9d4c8] bg-white"}`}>
                <h3 className={`text-xl font-bold ${i ? "text-white" : "text-ink"}`}>{p.title}</h3>
                <p className={`mt-4 text-[38px] font-bold tracking-[-0.04em] ${i ? "text-gold" : "text-seum-navy"}`}>{p.price}</p>
                <p className={`text-sm ${i ? "text-slate-300" : "text-[#687282]"}`}>{p.period}</p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {p.bullets.map((b) => (
                    <li key={b} className={`flex gap-2 text-[15px] ${i ? "text-slate-200" : "text-[#526071]"}`}>
                      <span className={i ? "text-gold" : "text-gold-dark"}>✓</span>{b}
                    </li>
                  ))}
                </ul>
                {p.for && <p className={`mt-6 border-t pt-4 text-sm font-semibold ${i ? "border-gold/40 text-gold" : "border-gold text-seum-navy"}`}>{p.for}</p>}
              </div>
            ))}
          </div>
          {O.programs.note && <p className="mt-6 text-center text-xs text-[#687282]">{O.programs.note}</p>}
        </Section>
      )}

      {/* 자주 묻는 질문 */}
      {O.faq?.length > 0 && (
        <Section tone={tone()} id="faq" narrow>
          <Title title="자주 묻는 질문" />
          <Faq items={O.faq} />
        </Section>
      )}

      {/* 1:1 개인지도 */}
      {O.showOneOnOne !== false && (
        <Section tone={tone()}>
          <Title title="1:1 개인지도 프로그램" sub="효과를 높이는 밀착 코칭 수업" />
          <Panels cols={4} items={ONEONONE.features.map((f) => ({ num: f.no, title: f.title, desc: f.desc }))} />
        </Section>
      )}

      <CtaBand
        title={O.cta?.title ?? `${O.title}, 지금 시작하세요.`}
        sub={O.cta?.sub}
        buttons={[
          { label: "수강 상담 신청", to: "/consult" },
          { label: "수강신청 바로가기", to: LINKS.enroll },
        ]}
      />
      {O.notice && (
        <div className="bg-ivory py-6">
          <p className="mx-auto max-w-4xl px-6 text-center text-xs leading-relaxed text-[#687282]"><Lines text={O.notice} /></p>
        </div>
      )}
    </div>
  );
}
