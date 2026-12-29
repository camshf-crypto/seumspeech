import { useState } from "react";
import { IMAGES, LINKS, NAV } from "../config";
import { useAuth } from "../contexts/AuthContext";
import { useLogo } from "../lib/useSiteImage";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [mobileSub, setMobileSub] = useState(null);
  const { user, role, signOut } = useAuth();

  // 콘텐츠 관리(스피치 사이트 → 기본 → 로고)에서 올린 이미지가 우선
  const logoSrc = useLogo("logo") || IMAGES.logo;

  const go = (href) => {
    if (href && href !== "#") window.location.href = href;
  };

  const myPath =
    role === "master" ? "/admin" : role === "teacher" ? "/teacher" : "/my";

  const handleLogout = async () => {
    await signOut();
    window.location.href = "/home";
  };

  return (
    <header
      className="fixed left-0 top-0 z-40 w-full bg-white"
      onMouseLeave={() => setHovered(false)}
    >
      {/* ───── 윗줄: 다른 사이트 바로가기 + 로고 + 로그인 ───── */}
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-[76px] md:px-8">
        <div className="hidden items-center gap-3 text-[13px] font-semibold text-seum-navy md:flex">
          <button onClick={() => go(LINKS.interview)} className="transition hover:text-gold-dark">
            취업 면접 ↗
          </button>
          <span className="h-3 w-px bg-slate-300" />
          <button onClick={() => go("/gifted")} className="transition hover:text-gold-dark">
            영재원 ↗
          </button>
        </div>

        {/* 로고 (가운데) */}
        <button onClick={() => go("/home")} aria-label="세움스피치 홈" className="flex items-center md:absolute md:left-1/2 md:-translate-x-1/2">
          {logoSrc && <img src={logoSrc} alt="세움스피치" className="h-10 w-auto object-contain md:h-12" />}
        </button>

        {/* 오른쪽: 로그인 (데스크탑) */}
        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <>
              <button
                onClick={() => go(myPath)}
                className="bg-seum-navy px-3.5 py-2 text-[13px] font-bold text-white hover:bg-deep"
              >
                {role === "master" ? "관리자" : role === "teacher" ? "강사실" : "내 강의실"}
              </button>
              <button
                onClick={handleLogout}
                className="border border-slate-300 px-3.5 py-2 text-[13px] font-medium text-slate-500 hover:border-seum-navy hover:text-seum-navy"
              >
                로그아웃
              </button>
            </>
          ) : (
            <button
              onClick={() => go("/login")}
              className="border border-seum-navy px-4 py-2 text-[13px] font-bold text-seum-navy hover:bg-seum-navy hover:text-white"
            >
              로그인
            </button>
          )}
        </div>

        {/* 모바일 햄버거 */}
        <button
          className="flex h-10 w-10 items-center justify-center md:hidden"
          aria-label="메뉴 열기"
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
        <div className="mx-auto grid h-12 max-w-6xl px-8" style={{ gridTemplateColumns: `repeat(${NAV.length}, 1fr)` }}>
          {NAV.map((m) => (
            <button
              key={m.label}
              onClick={() => go(m.href)}
              className={`whitespace-nowrap text-[15px] font-semibold transition-colors ${
                m.label === "시그니처" ? "text-gold" : "text-white hover:text-gold"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </nav>

      {/* 대형 드롭다운 (데스크탑) */}
      <div
        className={`hidden overflow-hidden bg-white transition-all duration-300 ease-out md:block ${
          hovered ? "max-h-[400px] border-b border-[#e7e7e7] opacity-100 shadow-sm" : "pointer-events-none max-h-0 opacity-0"
        }`}
        onMouseEnter={() => setHovered(true)}
      >
        <div className="mx-auto grid max-w-6xl px-8 py-6" style={{ gridTemplateColumns: `repeat(${NAV.length}, 1fr)` }}>
          {NAV.map((m, idx) => (
            <ul
              key={m.label}
              className={`flex flex-col items-center gap-3 ${idx < NAV.length - 1 ? "border-r border-[#eee]" : ""}`}
            >
              {m.sub?.map((s) => (
                <li key={s.label}>
                  <button
                    onClick={() => go(s.href)}
                    className={`whitespace-nowrap text-[13px] transition hover:font-bold hover:text-seum-navy hover:underline hover:underline-offset-4 ${
                      s.label === "말하기 체질진단" ? "font-bold text-gold-dark" : "text-slate-600"
                    } ${s.href === "#" ? "cursor-default opacity-50 hover:no-underline" : ""}`}
                  >
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* 모바일 메뉴 */}
      {mobileOpen && (
        <nav className="max-h-[calc(100vh-64px)] overflow-y-auto border-t border-slate-100 bg-white md:hidden">
          <div className="grid grid-cols-2 border-b border-slate-100 bg-ivory text-sm font-bold text-seum-navy">
            <button onClick={() => go(LINKS.interview)} className="border-r border-slate-200 py-3.5 text-center last:border-r-0">
              취업 면접 ↗
            </button>
            <button onClick={() => go("/gifted")} className="border-r border-slate-200 py-3.5 text-center last:border-r-0">
              영재원 ↗
            </button>
          </div>

          {NAV.map((m, i) => (
            <div key={m.label} className="border-b border-slate-100">
              <button
                onClick={() => setMobileSub(mobileSub === i ? null : i)}
                className={`flex w-full items-center justify-between px-5 py-3.5 text-sm font-semibold ${
                  m.label === "시그니처" ? "text-gold-dark" : "text-seum-navy"
                }`}
              >
                {m.label}
                <svg viewBox="0 0 24 24" className={`h-4 w-4 transition ${mobileSub === i ? "rotate-180" : ""}`} fill="none">
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {mobileSub === i && (
                <ul className="bg-ivory pb-2">
                  {m.sub?.map((s) => (
                    <li key={s.label}>
                      <button
                        onClick={() => go(s.href)}
                        className={`block w-full px-8 py-2.5 text-left text-sm ${s.href === "#" ? "text-slate-300" : "text-slate-600"}`}
                      >
                        {s.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {user ? (
            <>
              <button
                onClick={() => go(myPath)}
                className="block w-full border-b border-slate-100 px-5 py-3.5 text-left text-sm font-bold text-seum-navy"
              >
                {role === "master" ? "관리자" : role === "teacher" ? "강사실" : "내 강의실"}
              </button>
              <button onClick={handleLogout} className="block w-full px-5 py-3.5 text-left text-sm font-medium text-slate-500">
                로그아웃
              </button>
            </>
          ) : (
            <button onClick={() => go("/login")} className="block w-full px-5 py-3.5 text-left text-sm font-bold text-seum-navy">
              로그인
            </button>
          )}
        </nav>
      )}
    </header>
  );
}