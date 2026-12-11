import { useMemo } from "react";
import { PageHero } from "../../components/v9";
import { ITV_TRANSFER } from "../../interviewConfig";
import { useSiteImage } from "../../lib/useSiteImage";

function ClassPhoto({ slot, caption }) {
  const img = useSiteImage(slot);
  return (
    <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
      {img ? (
        <img src={img} alt={caption} className="h-full w-full object-contain" />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">수업 사진</div>
      )}
      {caption && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
          <p className="text-sm font-semibold text-white">{caption}</p>
        </div>
      )}
    </div>
  );
}

const SURNAMES = "김이박최정강조윤장임한오서신권황안송류전홍고문양손배백허남심노하곽성차주우구민유진지엄채원천방공현".split("");
const LASTCHARS = "린준서우은빈현아호수연진민희재율찬하별솔담윤겸기온결승".split("");

function buildPassList(count, schools) {
  const list = [];
  for (let i = 0; i < count; i++) {
    const sur = SURNAMES[(i * 7 + 3) % SURNAMES.length];
    const last = LASTCHARS[(i * 5 + 1) % LASTCHARS.length];
    const school = schools[i % schools.length];
    list.push({ name: `${sur}*${last}`, school });
  }
  return list;
}

function PassRow({ items, reverse, duration }) {
  const loop = [...items, ...items];
  return (
    <div className="flex overflow-hidden">
      <div
        className="flex shrink-0 gap-3 pr-3"
        style={{ animation: `${reverse ? "passmarquee-rev" : "passmarquee"} ${duration}s linear infinite` }}
      >
        {loop.map((p, i) => (
          <div
            key={i}
            className="flex shrink-0 items-center gap-2.5 rounded-full bg-white/10 px-6 py-3.5 ring-1 ring-white/20"
          >
            <span className="text-xl">👑</span>
            <span className="text-base text-white/70 sm:text-lg">{p.name}</span>
            <span className="text-base font-extrabold text-white sm:text-lg">{p.school}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Transfer() {
  const go = (url) => { window.location.href = url; };

  const classPhotos = [
    { slot: "interview_trans1", caption: "전공질문 1:1 대비" },
    { slot: "interview_trans2", caption: "학교별 기출 분석" },
    { slot: "interview_trans3", caption: "간호 전공 면접 연습" },
    { slot: "interview_trans4", caption: "AI 모의면접 연습" },
    { slot: "interview_trans5", caption: "1:6 소수정예 수업" },
    { slot: "interview_trans6", caption: "실전 모의면접 촬영" },
  ];

  const rows = useMemo(() => {
    const all = buildPassList(300, ITV_TRANSFER.passSchools);
    const per = Math.ceil(all.length / 3);
    return [all.slice(0, per), all.slice(per, per * 2), all.slice(per * 2)];
  }, []);

  return (
    <div>
      <style>{`
        @keyframes passmarquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes passmarquee-rev {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
      `}</style>

      {/* ───── 히어로 ───── */}
      <PageHero
        kicker={ITV_TRANSFER.hero.badge}
        title={ITV_TRANSFER.hero.title}
        sub={[ITV_TRANSFER.hero.slogan, ITV_TRANSFER.hero.desc].filter(Boolean).join("\n")}
        buttons={[{ label: "무료 상담 신청", to: "/consult" }, { label: "면접 홈으로", to: "/interview" }]}
      />

      {/* ───── 상단 핵심 숫자 ───── */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {ITV_TRANSFER.stats.map((s, i) => (
              <div key={i} className="rounded-2xl border border-slate-100 bg-ivory p-7 text-center">
                <p className="text-2xl font-black text-gold-dark sm:text-3xl">{s.num}</p>
                <p className="mt-2 text-sm font-semibold text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── 핵심 차별점 ───── */}
      <section className="bg-white pb-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <h2 className="text-2xl font-black text-seum-navy sm:text-3xl">세움면접 편입과정이 다른 이유</h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ITV_TRANSFER.strengths.map((s, i) => (
              <div key={i} className="rounded-2xl border border-slate-100 bg-ivory p-7 transition hover:border-gold hover:bg-white hover:shadow-lg">
                <span className="inline-block rounded-md bg-seum-navy px-3 py-1 text-[11px] font-bold tracking-wide text-white">{s.tag}</span>
                <h3 className="mt-4 text-xl font-extrabold text-seum-navy">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── 합격자 명단 (300명 흐름) ───── */}
      <section className="bg-deep py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center text-white">
            <p className="text-sm font-bold tracking-widest text-gold">{ITV_TRANSFER.passHeadline}</p>
            <h2 className="mt-3 text-4xl font-black text-gold sm:text-6xl">{ITV_TRANSFER.passCount}명 합격</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-white/60 sm:text-base">{ITV_TRANSFER.passSub}</p>
          </div>
        </div>
        <div className="mt-12 space-y-4">
          <PassRow items={rows[0]} reverse={false} duration={280} />
          <PassRow items={rows[1]} reverse={true} duration={300} />
          <PassRow items={rows[2]} reverse={false} duration={290} />
        </div>
      </section>

      {/* ───── 수업 방식 (1:1 / 1:6) ───── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <h2 className="text-2xl font-black text-seum-navy sm:text-3xl">수업은 두 가지 방식으로</h2>
            <p className="mt-3 text-sm text-slate-500 sm:text-base">목표와 상황에 맞게 선택하세요.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {ITV_TRANSFER.classTypes.map((c, i) => (
              <div key={i} className="rounded-2xl border-2 border-gold/20 bg-ivory p-8 text-center transition hover:border-gold hover:shadow-lg">
                <h3 className="text-2xl font-black text-seum-navy">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── 추천 강조 ───── */}
      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <h2 className="text-2xl font-black text-seum-navy sm:text-3xl">{ITV_TRANSFER.recommend.title}</h2>
            <p className="mt-3 text-sm text-slate-500 sm:text-base">{ITV_TRANSFER.recommend.desc}</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {ITV_TRANSFER.recommend.items.map((r, i) => (
              <div key={i} className="rounded-2xl bg-white p-7 text-center shadow-sm">
                <span className="text-3xl">💙</span>
                <h3 className="mt-3 text-lg font-extrabold text-seum-navy">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── 면접 유형 ───── */}
      <section className="bg-seum-navy py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center text-white">
            <h2 className="text-2xl font-black sm:text-3xl">편입 면접, 이렇게 대비합니다</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-white/70 sm:text-base">
              인성질문부터 기출·전공질문, 모의면접까지. 특히 간호·지거국 전공질문에 강한 세움면접의 면접 훈련입니다.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ITV_TRANSFER.aiFeatures.map((f, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl bg-white/10 p-5 ring-1 ring-white/15">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gold text-sm font-bold text-seum-navy">{i + 1}</span>
                <span className="text-sm font-semibold text-white">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── 교육 대상 ───── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <h2 className="text-2xl font-black text-seum-navy sm:text-3xl">이런 학생에게 추천합니다</h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ITV_TRANSFER.targets.map((t, i) => (
              <div key={i} className="flex items-start gap-3 rounded-xl border border-slate-100 bg-ivory p-5">
                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gold/10 text-xs font-bold text-gold-dark">✓</span>
                <span className="text-sm leading-relaxed text-slate-700">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── 시스템 5단계 ───── */}
      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <h2 className="text-2xl font-black text-seum-navy sm:text-3xl">합격을 만드는 5단계 시스템</h2>
          </div>
          <div className="mt-12 space-y-4">
            {ITV_TRANSFER.system.map((s, i) => (
              <div key={i} className="flex items-center gap-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-seum-navy text-lg font-black text-white">{s.step}</span>
                <div>
                  <h3 className="text-lg font-extrabold text-seum-navy">{s.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── 커리큘럼 ───── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <h2 className="text-2xl font-black text-seum-navy sm:text-3xl">편입 면접 8주 커리큘럼</h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {ITV_TRANSFER.curriculum.map((c, i) => (
              <div key={i} className="rounded-2xl border border-slate-100 bg-ivory p-6">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-gold px-2.5 py-1 text-xs font-bold text-seum-navy">{c.no}</span>
                  <h3 className="text-base font-extrabold text-seum-navy">{c.title}</h3>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {c.points.map((p, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-gold" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── 수업 현장 사진 ───── */}
      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <h2 className="text-2xl font-black text-seum-navy sm:text-3xl">생생한 수업 현장</h2>
            <p className="mt-3 text-sm text-slate-500 sm:text-base">세움면접 편입과정의 실제 수업 모습입니다.</p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
            {classPhotos.map((p, i) => (
              <ClassPhoto key={i} slot={p.slot} caption={p.caption} />
            ))}
          </div>
        </div>
      </section>

      {/* ───── 교육 효과 ───── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <h2 className="text-2xl font-black text-seum-navy sm:text-3xl">수업 후 이렇게 달라집니다</h2>
          </div>
          <div className="mx-auto mt-12 max-w-3xl space-y-3">
            {ITV_TRANSFER.effects.map((e, i) => (
              <div key={i} className="flex items-center gap-4 rounded-xl border border-slate-100 bg-ivory p-5">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-seum-navy text-sm font-black text-white">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm font-semibold text-slate-700">{e}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── 하단 CTA ───── */}
      <section className="bg-seum-navy py-16">
        <div className="mx-auto max-w-3xl px-6 text-center text-white">
          <h2 className="text-2xl font-black sm:text-3xl">혼자서 편입 면접을 준비하고 있나요?</h2>
          <p className="mt-4 text-sm text-white/70 sm:text-base">학교별 기출과 전공질문 데이터, 간호 빅5 노하우까지. 세움면접이 합격까지 함께합니다.</p>
          <button onClick={() => go("/consult")} className="mt-8 rounded-xl bg-gold px-8 py-4 text-base font-bold text-seum-navy transition hover:bg-[#d4bf96]">무료 상담 신청하기</button>
        </div>
      </section>
    </div>
  );
}