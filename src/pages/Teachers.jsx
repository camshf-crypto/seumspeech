import { useEffect, useState } from "react";
import { TEACHERS } from "../config";
import { supabase } from "../lib/supabase";

// "말을 잘 가르치는 사람" 칸의 세 가지
const ICON = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };
const TEACH_POINTS = [
  {
    title: "교육 전문성",
    desc: ["강의별 전문지식과", "체계적인 교수법"],
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" {...ICON}>
        <path d="M2 9l10-5 10 5-10 5-10-5z" />
        <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
        <path d="M22 9v5" />
      </svg>
    ),
  },
  {
    title: "풍부한 실전 경험",
    desc: ["다양한 현장 경험을", "교육에 적용"],
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" {...ICON}>
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5 11a7 7 0 0014 0M12 18v3M9 21h6" />
      </svg>
    ),
  },
  {
    title: "개인별 맞춤 코칭",
    desc: ["정확한 문제 분석과", "구체적인 개선 지도"],
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" {...ICON}>
        <path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    ),
  },
];

export default function Teachers() {
  const principal = TEACHERS.principal; // 글은 config 그대로
  const [principalImg, setPrincipalImg] = useState("");
  const [others, setOthers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    (async () => {
      // 대표원장 사진 (콘텐츠관리 슬롯)
      const { data: img } = await supabase
        .from("site_images")
        .select("image_url")
        .eq("slot", "principalImg2")
        .maybeSingle();
      setPrincipalImg(img?.image_url ?? "");

      // 강사진 (대표원장 제외)
      const { data: tc } = await supabase
        .from("site_teachers")
        .select("*")
        .eq("is_principal", false)
        .order("sort_order");
      setOthers(tc ?? []);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="bg-white pt-16">
      <div className="border-b border-slate-100 bg-slate-50 py-12 text-center">
        <h1 className="mt-2 text-3xl font-extrabold text-slate-800">강사 소개</h1>
      </div>

      {/* 말을 잘하는 사람 vs 잘 가르치는 사람 */}
      <section className="pt-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-3xl border border-slate-100 bg-[#faf8f3] px-6 py-14 text-center md:px-12">
            <h2 className="text-2xl font-extrabold leading-snug text-seum-navy md:text-3xl">
              말을 잘하는 사람과
              <br />
              말을 잘 <span className="text-seum-blue">가르치는</span> 사람은 다릅니다.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-slate-500">
              세움스피치는 말하기에 대한 전문성과
              <br className="hidden sm:block" /> 교육 역량을 함께 갖춘 강사진이 교육합니다.
            </p>

            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {TEACH_POINTS.map((p) => (
                <div key={p.title} className="flex flex-col items-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-seum-navy shadow-sm">
                    {p.icon}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-slate-800">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {p.desc[0]}
                    <br />
                    {p.desc[1]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* 대표원장 (글: config / 사진: DB) */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <p className="mb-2 text-center text-seum-blue">{principal.catch}</p>
          <p className="mb-12 text-center text-lg text-slate-500">{principal.intro}</p>

          <div className="grid items-start gap-10 md:grid-cols-2">
            <div>
              <div className="flex min-h-[420px] w-full items-center justify-center overflow-hidden rounded-2xl bg-white">
                {principalImg ? (
                  <img src={principalImg} alt={principal.name} className="block h-auto w-full object-contain" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-slate-300">대표원장 사진</div>
                )}
              </div>
              <h2 className="mt-6 text-2xl font-extrabold text-slate-800">{principal.name}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {principal.tags.map((t) => (
                  <span key={t} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">#{t}</span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 p-8">
              <h3 className="mb-6 flex items-center gap-2 text-lg font-bold text-slate-800">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-seum-navy text-xs font-bold text-white">현</span>
                주요 경력
              </h3>
              <ul className="mb-8 space-y-2">
                {principal.careerNow.map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-seum-blue" />
                    {c}
                  </li>
                ))}
              </ul>
              <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-800">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-400 text-xs font-bold text-white">전</span>
                이력
              </h3>
              <ul className="space-y-2">
                {principal.careerPast.map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-slate-300" />
                    {c}
                  </li>
                ))}
              </ul>
              {principal.books?.length > 0 && (
                <>
                  <h3 className="mb-4 mt-8 flex items-center gap-2 text-lg font-bold text-slate-800">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-seum-blue text-xs font-bold text-white">책</span>
                    저서
                  </h3>
                  <ul className="space-y-2">
                    {principal.books.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-seum-blue" />
                        『{b}』
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 강사진 (DB) */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-3 text-center text-2xl font-bold text-slate-800 md:text-3xl">세움스피치 강사진</h2>
          <p className="mb-12 text-center text-slate-500">세움스피치의 강사진은 모두 스피치 분야에서 최고 수준의 강사진만을 모셨습니다.</p>

          {loading ? (
            <p className="text-center text-slate-400">불러오는 중...</p>
          ) : others.length === 0 ? (
            <p className="text-center text-slate-400">등록된 강사가 없습니다.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSelected(t)}
                  className="overflow-hidden rounded-2xl bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-slate-100">
                    {t.image_url ? (
                      <img src={t.image_url} alt={t.name} className="h-full w-full object-cover object-top" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-slate-300">사진 없음</div>
                    )}
                  </div>
                  <div className="p-6">
                    {t.field ? <p className="mb-2 text-xs font-medium text-seum-blue">{t.field}</p> : null}
                    <h3 className="mb-3 text-lg font-bold text-slate-800">{t.name}</h3>
                    {t.subjects?.length ? (
                      <div className="flex flex-wrap gap-1">
                        {t.subjects.map((s, i) => (
                          <span key={i} className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-500">#{s}</span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 상담 유도 배너 */}
      <section className="bg-seum-navy py-20 text-center text-white">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-2xl font-extrabold leading-snug md:text-3xl">
            나에게 맞는 스피치 교육,
            <br />
            전문가와 함께 시작하세요.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-white/70">
            현재의 말하기 고민과 교육 목표에 따라
            <br />
            적합한 교육 과정과 전문 강사를 안내해 드립니다.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => (window.location.href = "/consult")}
              className="rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-seum-navy transition hover:bg-slate-100"
            >
              교육 상담 신청
            </button>
            <button
              onClick={() => (window.location.href = "/enroll")}
              className="rounded-xl border border-white/60 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              교육과정 살펴보기
            </button>
          </div>
        </div>
      </section>

      {/* 강사 상세 모달 */}
      {selected ? (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4" onClick={() => setSelected(null)}>
          <div className="my-8 w-full max-w-4xl rounded-2xl bg-white p-6 md:p-10" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-end">
              <button onClick={() => setSelected(null)} className="text-2xl text-slate-400 hover:text-slate-700">✕</button>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-slate-100">
                  {selected.image_url ? (
                    <img src={selected.image_url} alt={selected.name} className="h-full w-full object-cover object-top" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-slate-300">사진 없음</div>
                  )}
                </div>
                <h2 className="mt-5 text-2xl font-extrabold text-slate-800">
                  {selected.name}
                  {selected.role ? <span className="ml-1 text-base font-medium text-slate-400">{selected.role}</span> : null}
                </h2>
                {selected.field ? <p className="mt-1 text-sm text-slate-500">{selected.field}</p> : null}
              </div>

              <div>
                {selected.subjects?.length ? (
                  <>
                    <h3 className="mb-3 text-lg font-bold text-slate-800">담당과목</h3>
                    <div className="mb-6 flex flex-wrap gap-2">
                      {selected.subjects.map((s, i) => (
                        <span key={i} className="rounded-full bg-seum-blue px-3 py-1.5 text-sm font-medium text-white">#{s}</span>
                      ))}
                    </div>
                  </>
                ) : null}
                {selected.career_main ? (
                  <>
                    <h3 className="mb-3 text-lg font-bold text-slate-800">주요이력</h3>
                    <p className="mb-6 whitespace-pre-wrap text-sm leading-relaxed text-slate-600">{selected.career_main}</p>
                  </>
                ) : null}
                {selected.career_summary ? (
                  <>
                    <h3 className="mb-3 text-lg font-bold text-slate-800">주요약력</h3>
                    <p className="mb-6 whitespace-pre-wrap text-sm leading-relaxed text-slate-600">{selected.career_summary}</p>
                  </>
                ) : null}
                {selected.one_liner ? (
                  <>
                    <h3 className="mb-3 text-lg font-bold text-slate-800">한마디</h3>
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-600">{selected.one_liner}</p>
                  </>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}