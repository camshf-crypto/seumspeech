import { IMAGES, LINKS } from "../config";
import { useSiteImages } from "../lib/useSiteImage";

export default function Hero() {
  // 콘텐츠 관리(스피치 사이트 → 기본 → 메인 히어로 배경) 우선, 없으면 config
  const { img, loading } = useSiteImages();
  const heroSrc = img("heroBg", IMAGES.heroBg || "");

  // 사진 주소를 아직 불러오는 중 — 남색이나 흰 글씨가 번쩍이지 않도록
  // 자리만 잡아두고 아무것도 그리지 않는다.
  if (loading) {
    return <section className="pt-16 md:pt-[124px]"><div className="h-[68svh] max-h-[620px] min-h-[480px] w-full md:h-auto md:max-h-none md:min-h-[70vh]" /></section>;
  }

  return (
    <section className="pt-16 md:pt-[124px]">
      {/* PC: 사진을 자르지 않고 원본 비율 그대로.
          모바일: 사진이 가로로 길어 글씨 자리가 없으므로, 화면을 세로로 길게 쓰고 글씨를 아래에 크게 둔다.
          (사진은 가운데를 기준으로 양옆만 잘린다) */}
      <div className="relative h-[68svh] max-h-[620px] min-h-[480px] w-full overflow-hidden md:h-auto md:max-h-none md:min-h-0">
        {heroSrc ? (
          <img src={heroSrc} alt="" className="block h-full w-full object-cover object-center md:h-auto" />
        ) : (
          <div className="h-full w-full bg-seum-navy md:min-h-[70vh]" />
        )}

        {/* 글씨 가독성용 남색 막 — 모바일은 아래쪽, PC는 왼쪽 */}
        <div className="absolute inset-0 bg-gradient-to-t from-deep/95 via-deep/45 via-45% to-transparent to-75% md:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-seum-navy/60 via-seum-navy/20 to-transparent md:block" />

        {/* 사진 위에 겹치는 글씨 */}
        <div className="absolute inset-0 flex items-end pb-8 md:items-center md:pb-0">
          <div className="mx-auto w-full max-w-6xl px-6">
            <p className="mb-1.5 text-lg font-medium text-white/95 drop-shadow md:mb-3 md:text-2xl md:font-light">수학에 공식이 있다면</p>
            <h1 className="mb-6 break-keep text-[min(38px,9.7vw)] font-extrabold leading-[1.2] tracking-[-0.06em] text-white drop-shadow md:mb-10 md:text-5xl md:leading-none md:tracking-normal">
              스피치에는 <br className="md:hidden" />
              <span className="text-sky-300">패턴</span>이 있습니다!
            </h1>

            <div className="flex flex-row gap-2 md:gap-3">
              <a
                href={LINKS.online}
                className="group inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap bg-white/15 px-3 py-3.5 text-white backdrop-blur-sm transition hover:bg-white/25 md:flex-none md:justify-between md:gap-6 md:bg-white/10 md:px-7 md:py-4 md:hover:bg-white/20"
              >
                <span className="text-[15px] font-semibold md:text-base">온라인 문의하기</span>
                <span className="transition group-hover:translate-x-1">→</span>
              </a>
              <a
                href={LINKS.schedule}
                className="group inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap bg-seum-blue px-3 py-3.5 text-white transition hover:bg-[#2a63c4] md:flex-none md:justify-between md:gap-6 md:px-7 md:py-4"
              >
                <span className="text-[15px] font-semibold md:text-base">개강일정 확인하기</span>
                <span className="transition group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}