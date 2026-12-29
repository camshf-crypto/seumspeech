import { useSiteImage } from "../../lib/useSiteImage";
import { ITV_HERO } from "../../interviewConfig";

// 첫 화면 아래 동그란 과정 칩 — 누르면 해당 면접 페이지로 간다
const HERO_CHIPS = [
  { label: "공무원면접", href: "/interview/public" },
  { label: "공기업면접", href: "/interview/company" },
  { label: "경력직·임원면접", href: "/interview/career" },
];

export default function InterviewHero() {
  const heroBg = useSiteImage("interview_heroBg");

  const go = (url) => {
    window.location.href = url;
  };

  return (
    <section className="relative overflow-hidden bg-seum-navy pt-16 md:pt-[124px]">
      {/* PC: 사진을 자르지 않고 원본 비율 그대로.
          모바일: 세로로 길게 쓰고 글씨를 아래에 크게 둔다. 강사 얼굴이 사진 왼쪽에 있어서
          왼쪽(12%) 기준으로 자른다 — 사진을 바꿔 얼굴이 잘리면 이 숫자를 고칠 것 (0% 왼쪽 ~ 100% 오른쪽) */}
      <div className="relative h-[68svh] max-h-[620px] min-h-[480px] w-full md:static md:h-auto md:max-h-none md:min-h-0">
        {heroBg ? (
          <img src={heroBg} alt="" className="block h-full w-full object-cover object-[12%_50%] md:h-auto" />
        ) : (
          <div className="h-full w-full bg-gradient-to-br md:min-h-[520px] from-seum-navy via-[#22356e] to-seum-blue" />
        )}

        {/* 글씨 가독성용 막.
          완전히 없애고 싶으면 아래 div 한 줄을 통째로 지우면 된다.
          글씨가 잘 안 보이면 숫자를 올릴 것 (15 → 25 → 40) */}
        <div className="absolute inset-0 bg-seum-navy/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/95 via-deep/50 via-45% to-transparent to-75% md:hidden" />

        {/* PC에서는 사진이 세로로 길어 글씨가 화면 아래로 밀리므로,
          가운데가 아니라 위쪽에 붙여 첫 화면에 버튼까지 다 보이게 한다 */}
        <div className="absolute inset-0 flex items-end pb-8 md:items-start md:pb-0 md:pt-[25vh]">
          <div className="mx-auto w-full max-w-6xl px-6 text-left text-white md:text-right">
            <span className="mb-3 inline-block rounded-full bg-seum-blue/90 px-3.5 py-1 text-[13px] font-bold tracking-wide md:mb-5 md:px-4 md:py-1.5 md:text-sm">
              {ITV_HERO.badge}
            </span>

            <h1 className="whitespace-pre-line break-keep text-[min(38px,9.7vw)] font-extrabold leading-[1.2] tracking-[-0.06em] drop-shadow md:text-[56px] md:font-black md:tracking-normal md:leading-[1.25]">
              {ITV_HERO.slogan1}
            </h1>
            <p className="mt-2 text-lg font-bold text-gold drop-shadow md:mt-3 md:text-3xl">{ITV_HERO.slogan2}</p>

            <p className="ml-auto mt-6 hidden max-w-2xl whitespace-pre-line break-keep text-sm leading-relaxed text-white/90 drop-shadow md:block md:text-base">
              {ITV_HERO.desc}
            </p>

            <div className="mt-8 hidden flex-wrap items-center justify-end gap-2.5 md:flex">
              {HERO_CHIPS.map((f) => (
                <span
                  key={f.label}
                  role="button"
                  onClick={() => go(f.href)}
                  className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold cursor-pointer backdrop-blur-sm transition hover:bg-white/20"
                >
                  {f.label}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2 md:mt-9 md:flex-wrap md:justify-end md:gap-3">
              <button
                onClick={() => go("/consult")}
                className="flex-1 whitespace-nowrap bg-seum-blue px-3 py-3.5 text-[15px] font-bold text-white shadow-lg transition hover:bg-[#2a63c4] md:flex-none md:px-7 md:py-4 md:text-base"
              >
                무료 상담 신청
              </button>
              <button
                onClick={() => go("/home")}
                className="flex-1 whitespace-nowrap border border-white/40 px-3 py-3.5 text-[15px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/10 md:flex-none md:px-7 md:py-4 md:text-base"
              >
                스피치 교육과정 →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}