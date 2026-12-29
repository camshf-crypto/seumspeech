import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLogo } from "../../lib/useSiteImage";
import "../../styles/academy.css";

// 세움영재원 메뉴 — 이름이나 순서를 바꾸려면 여기만 고치면 된다
const NAV = [
  {
    label: "세움 교육법",
    href: "/gifted/method",
    sub: [
      { label: "교육 시스템", href: "/gifted/method#education-system" },
      { label: "수업 방식", href: "/gifted/method#lesson" },
      { label: "성장 기록", href: "/gifted/method#record" },
    ],
  },
  {
    label: "프로그램",
    href: "/gifted#programs",
    sub: [
      { label: "초등부", href: "/gifted/elementary" },
      { label: "중등부", href: "/gifted/middle" },
      { label: "고등부", href: "/gifted/high" },
    ],
  },
  {
    label: "SEUM Elements",
    href: "/gifted/elements",
    sub: [
      { label: "6대 역량", href: "/gifted/elements#six" },
      { label: "수업 예시", href: "/gifted/elements#ai-practice" },
      { label: "성장 관리", href: "/gifted/elements#growth-system" },
    ],
  },
  {
    label: "SAI 진단",
    href: "/gifted/sai",
    sub: [
      { label: "검사 소개", href: "/gifted/sai" },
      { label: "결과 리포트", href: "/gifted/sai#report" },
      { label: "무료 질문 체험", href: "/gifted/sai#question" },
    ],
  },
  {
    label: "입학 안내",
    href: "/gifted#admissions",
    sub: [
      { label: "1:1 입학 상담", href: "/gifted/consultation" },
      { label: "센터 안내", href: "/gifted/center" },
      { label: "입시 구술 설명회", href: "/gifted/briefing" },
    ],
  },
];

const CONSULT = "/gifted/consultation#consult-request";

const TITLES = {
  "/gifted/method": "세움 교육법",
  "/gifted/elementary": "초등부",
  "/gifted/middle": "중등부",
  "/gifted/high": "고등부",
  "/gifted/elements": "SEUM Elements",
  "/gifted/sai": "SAI 입시 구술 역량검사",
  "/gifted/consultation": "1:1 입학 상담",
  "/gifted/center": "센터 안내",
  "/gifted/briefing": "입시 구술 설명회",
};

// 문구 복사 — 성공하면 true (입학 상담·설명회·센터·SAI 페이지가 같이 쓴다)
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // 막힌 브라우저에서는 예전 방식으로 한 번 더 시도한다
    const field = document.createElement("textarea");
    field.value = text;
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();
    const ok = document.execCommand("copy");
    field.remove();
    return ok;
  }
}

export default function AcademyLayout({ children }) {
  const { pathname, hash, key } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [mobileSub, setMobileSub] = useState(null);
  const logoSrc = useLogo("logo"); // 스피치와 같은 로고 (콘텐츠 관리에서 바꾸면 같이 바뀐다)

  const path = pathname.replace(/\/$/, "");
  const isOn = (m) => m.href === path || m.sub.some((s) => s.href === path);

  // 페이지를 옮기면 메뉴를 닫고, 맨 위 또는 해당 섹션으로 이동
  useEffect(() => {
    setMobileOpen(false);
    setHovered(false);
    const target = hash && document.getElementById(hash.slice(1));
    if (!target) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    target.scrollIntoView({ behavior: "instant" });
    // 사진을 다 읽으면 높이가 바뀌므로, 처음 열었을 때는 한 번 더 맞춘다
    if (document.readyState === "complete") return;
    const again = () => target.scrollIntoView({ behavior: "instant" });
    window.addEventListener("load", again, { once: true });
    return () => window.removeEventListener("load", again);
  }, [pathname, hash, key]);

  // 브라우저 탭 제목 — 영재원에서 나가면 원래 제목으로
  useEffect(() => {
    const before = document.title;
    document.title = TITLES[path] ? `${TITLES[path]} | 세움영재원` : "세움영재원 | 입시 구술교육 전문기관";
    return () => {
      document.title = before;
    };
  }, [path]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white" onMouseLeave={() => setHovered(false)}>
        {/* ───── 윗줄: 다른 사이트 바로가기 + 로고 + 상담 신청 ───── */}
        <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-[76px] md:px-8">
          <div className="hidden items-center gap-3 text-[13px] font-semibold text-seum-navy md:flex">
          <a href="/home" className="transition hover:text-gold-dark">
            스피치 ↗
          </a>
          <span className="h-3 w-px bg-slate-300" />
          <a href="/interview" className="transition hover:text-gold-dark">
            취업 면접 ↗
          </a>
        </div>

          <Link to="/gifted" aria-label="세움영재원 홈" className="flex items-center md:absolute md:left-1/2 md:-translate-x-1/2">
            {logoSrc ? (
              <img src={logoSrc} alt="세움" className="h-10 w-auto object-contain md:h-12" />
            ) : (
              <span className="text-xl font-extrabold text-seum-navy">세움영재원</span>
            )}
          </Link>

          <Link
            to={CONSULT}
            className="hidden border border-seum-navy px-4 py-2 text-[13px] font-bold text-seum-navy hover:bg-seum-navy hover:text-white md:block"
          >
            상담 신청
          </Link>

          {/* 모바일 햄버거 */}
          <button
            className="flex h-10 w-10 items-center justify-center md:hidden"
            aria-label={mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <div className="space-y-1.5">
              <span className="block h-0.5 w-6 bg-seum-navy" />
              <span className="block h-0.5 w-6 bg-seum-navy" />
              <span className="block h-0.5 w-6 bg-seum-navy" />
            </div>
          </button>
        </div>

        {/* ───── 아랫줄: 남색 메뉴 (데스크탑) ───── */}
        <nav className="hidden bg-seum-navy md:block" onMouseEnter={() => setHovered(true)}>
          <div className="mx-auto grid h-12 max-w-6xl grid-cols-5 px-8">
            {NAV.map((m) => (
              <Link
                key={m.label}
                to={m.href}
                className={`flex items-center justify-center whitespace-nowrap text-[15px] font-semibold transition-colors ${
                  isOn(m) ? "text-gold" : "text-white hover:text-gold"
                }`}
              >
                {m.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* 대형 드롭다운 (데스크탑) */}
        <div
          className={`absolute inset-x-0 hidden overflow-hidden bg-white transition-all duration-300 ease-out md:block ${
            hovered ? "max-h-[400px] border-b border-[#e7e7e7] opacity-100 shadow-sm" : "pointer-events-none invisible max-h-0 opacity-0"
          }`}
          onMouseEnter={() => setHovered(true)}
        >
          <div className="mx-auto grid max-w-6xl grid-cols-5 px-8 py-6">
            {NAV.map((m, idx) => (
              <ul key={m.label} className={`flex flex-col items-center gap-3 ${idx < NAV.length - 1 ? "border-r border-[#eee]" : ""}`}>
                {m.sub.map((s) => (
                  <li key={s.label}>
                    <Link
                      to={s.href}
                      className={`whitespace-nowrap text-[13px] transition hover:font-bold hover:text-seum-navy hover:underline hover:underline-offset-4 ${
                        s.href === path ? "font-bold text-seum-navy" : "text-slate-600"
                      }`}
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* 모바일 메뉴 */}
        {mobileOpen && (
          <nav className="absolute inset-x-0 top-16 max-h-[calc(100vh-64px)] overflow-y-auto border-t border-slate-100 bg-white shadow-lg md:hidden">
            <div className="grid grid-cols-2 border-b border-slate-100 bg-ivory text-sm font-bold text-seum-navy">
              <a href="/home" className="border-r border-slate-200 py-3.5 text-center last:border-r-0">
                스피치 ↗
              </a>
              <a href="/interview" className="border-r border-slate-200 py-3.5 text-center last:border-r-0">
                취업 면접 ↗
              </a>
            </div>
            {NAV.map((m, i) => (
              <div key={m.label} className="border-b border-slate-100">
                <button
                  onClick={() => setMobileSub(mobileSub === i ? null : i)}
                  aria-expanded={mobileSub === i}
                  className="flex w-full items-center justify-between px-5 py-3.5 text-sm font-semibold text-seum-navy"
                >
                  {m.label}
                  <svg viewBox="0 0 24 24" className={`h-4 w-4 transition ${mobileSub === i ? "rotate-180" : ""}`} fill="none">
                    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {mobileSub === i && (
                  <ul className="bg-ivory pb-2">
                    {m.sub.map((s) => (
                      <li key={s.label}>
                        <Link to={s.href} className="block px-8 py-2.5 text-sm text-slate-600">
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <Link to={CONSULT} className="block px-5 py-3.5 text-sm font-bold text-seum-navy">
              상담 신청
            </Link>
          </nav>
        )}
      </header>
      {children}
    </>
  );
}