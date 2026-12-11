import { Link } from "react-router-dom";
import { ITV_HERO } from "../../interviewConfig";
import { PageHero } from "../v9";

// 면접 사이트 첫 화면 (리뉴얼 시안 디자인)
// 오른쪽 박스의 면접 분야를 누르면 해당 면접 페이지로 간다
const HERO_FIELDS = [
  { k: "01", label: "공무원 면접", href: "/interview/public" },
  { k: "02", label: "공기업 면접", href: "/interview/company" },
  { k: "03", label: "경력직·임원 면접", href: "/interview/career" },
];

export default function InterviewHero() {
  const aside = (
    <div className="grid grid-cols-3 gap-2 border border-gold/40 p-3 md:grid-cols-1 md:gap-0 md:p-8">
      {HERO_FIELDS.map((f, i) => (
        <Link
          key={f.href}
          to={f.href}
          className={`group block p-2 md:px-0 md:py-4 ${i < HERO_FIELDS.length - 1 ? "md:border-b md:border-white/20" : ""}`}
        >
          <small className="block text-[11px] font-semibold text-gold">{f.k}</small>
          <span className="mt-1 flex items-center justify-between text-sm font-semibold md:text-2xl">
            {f.label}
            <span className="hidden text-base text-gold transition group-hover:translate-x-1 md:inline">→</span>
          </span>
        </Link>
      ))}
    </div>
  );

  return (
    <PageHero
      kicker={ITV_HERO.badge}
      title={ITV_HERO.slogan1}
      sub={`역전시키는 합격의 비결\n${ITV_HERO.desc || ""}`}
      aside={aside}
      buttons={[
        { label: "무료 상담 신청", to: "/consult" },
        { label: "스피치 교육과정", to: "/home" },
      ]}
    />
  );
}
