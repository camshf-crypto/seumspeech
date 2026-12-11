import { NAVER_REVIEW, NAVER_REVIEWS, LINKS } from "../config";

/**
 * 커뮤니티 - 수강후기
 * 네이버 플레이스 방문자 리뷰를 월별로 묶어 최신순으로 보여 준다.
 * 리뷰 글은 config.js 의 NAVER_REVIEWS 에서 고친다.
 */

// 아이디 앞 두 글자만 보이고 나머지는 가린다 (이미 * 로 가려진 아이디는 그대로)
function maskName(name) {
  if (!name) return "";
  if (name.includes("*")) return name;
  return name.slice(0, 2) + "***";
}

// "2026-12-09" → "2026년 12월"
function monthLabel(date) {
  const [y, m] = date.split("-");
  return `${y}년 ${Number(m)}월`;
}

// "2026-12-09" → "2026.12.09"
function dotDate(date) {
  return date.replaceAll("-", ".");
}

export default function Reviews() {
  const go = () => (window.location.href = LINKS.enroll);
  const openNaver = () => window.open(NAVER_REVIEW.link, "_blank", "noopener");

  // 최신순 정렬 후 월별로 묶기
  const sorted = [...NAVER_REVIEWS].sort((a, b) => b.date.localeCompare(a.date));
  const groups = [];
  for (const r of sorted) {
    const label = monthLabel(r.date);
    const last = groups[groups.length - 1];
    if (last && last.label === label) last.items.push(r);
    else groups.push({ label, items: [r] });
  }

  const maxCount = Math.max(...NAVER_REVIEW.keywords.map((k) => k.count));

  return (
    <div className="bg-white pt-16">
      <div className="border-b border-slate-100 bg-slate-50 py-12 text-center">
        <h1 className="mt-2 text-3xl font-extrabold text-slate-800">수강후기</h1>
        <p className="mt-3 text-slate-500">네이버에 남겨 주신 수강생들의 생생한 후기입니다.</p>
      </div>

      {/* ───── 요약: 리뷰 수 + 많이 받은 키워드 ───── */}
      <section className="py-14">
        <div className="mx-auto max-w-4xl px-6">
          <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[#03c75a]">네이버 플레이스 방문자 리뷰</p>
                <p className="mt-1 text-3xl font-extrabold text-slate-800">
                  {NAVER_REVIEW.total}
                  <span className="ml-1 text-base font-semibold text-slate-500">개의 리뷰</span>
                </p>
              </div>
              <button
                onClick={openNaver}
                className="rounded-xl bg-[#03c75a] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#02b350]"
              >
                네이버에서 전체 리뷰 보기 →
              </button>
            </div>

            <p className="mb-3 mt-8 text-sm font-bold text-slate-700">이런 점이 좋았어요</p>
            <div className="space-y-2.5">
              {NAVER_REVIEW.keywords.map((k) => (
                <div key={k.label} className="relative overflow-hidden rounded-lg bg-slate-50">
                  <div
                    className="absolute inset-y-0 left-0 bg-sky-100"
                    style={{ width: `${(k.count / maxCount) * 100}%` }}
                  />
                  <div className="relative flex items-center justify-between px-4 py-2.5 text-sm">
                    <span className="font-semibold text-slate-700">"{k.label}"</span>
                    <span className="font-bold text-seum-blue">{k.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───── 월별 리뷰 ───── */}
      <section className="pb-14">
        <div className="mx-auto max-w-6xl px-6">
          {groups.map((g) => (
            <div key={g.label} className="mb-12">
              <h2 className="mb-5 flex items-center gap-3 text-lg font-bold text-slate-800">
                {g.label}
                <span className="text-sm font-medium text-slate-400">{g.items.length}개</span>
                <span className="h-px flex-1 bg-slate-100" />
              </h2>

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {g.items.map((r, i) => (
                  <div
                    key={`${r.name}-${r.date}-${i}`}
                    className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                  >
                    <div className="mb-3 flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-seum-navy text-xs font-bold text-white">
                        {r.name.charAt(0).toUpperCase()}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-700">{maskName(r.name)}</p>
                        <p className="text-xs text-slate-400">{dotDate(r.date)}</p>
                      </div>
                    </div>

                    <p className="mb-4 flex-1 whitespace-pre-line text-sm leading-relaxed text-slate-600">{r.text}</p>

                    {r.tags?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {r.tags.map((t) => (
                          <span key={t} className="rounded-md bg-slate-50 px-2 py-1 text-[11px] text-slate-500">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    <p className="mt-4 border-t border-slate-100 pt-3 text-[11px] text-slate-400">
                      출처: 네이버 플레이스 방문자 리뷰
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="text-center">
            <button
              onClick={openNaver}
              className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              리뷰 {NAVER_REVIEW.total}개 전체 보기 (네이버) →
            </button>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-3xl bg-seum-navy px-8 py-12 text-center">
            <h2 className="mb-3 text-2xl font-bold text-white">다음 후기의 주인공은 당신입니다</h2>
            <p className="mb-7 text-white/70">세움스피치와 함께 확실한 변화를 시작하세요.</p>
            <button onClick={go} className="rounded-xl bg-white px-8 py-3.5 text-sm font-bold text-seum-navy transition hover:bg-slate-100">
              수강신청 바로가기
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}