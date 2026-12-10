import { useSiteImage } from "../lib/useSiteImage";

/**
 * 차이를 만드는 세움스피치의 8단계 학습법
 *
 * 가운데 "8STEP 강의" 원을 두고 8단계를 시계 방향으로 둘러 배치한다.
 * 배경 사진: public/images/steps_bg.jpg (콘텐츠 관리 'steps_bg' 슬롯에 올리면 그쪽이 우선)
 *           사진은 흐리게(blur) + 어둡게 덮어서 보여 준다. 사진이 없으면 남색 배경만 나온다.
 */

const SKY = "#5ec4ec";

const STEPS = [
  { key: "understand", title: "이해", desc: ["스피치에 대한", "원리를 먼저 이해합니다."] },
  { key: "arrange", title: "생각 배열", desc: ["이해한 스피치 원리를 바탕으로 생각을", "정리하고 배열하는 법을 배웁니다."] },
  { key: "structure", title: "구조", desc: ["논리적으로 생각하고 말할 수 있는", "스피치 구조를 배웁니다."] },
  { key: "flow", title: "흐름 설계", desc: ["체계적인 구조를 배운 후", "자연스런 흐름을 설계합니다."] },
  { key: "voice", title: "목소리", desc: ["편안한 목소리로 말할 수 있게", "목소리를 디자인합니다."] },
  { key: "delivery", title: "전달력", desc: ["자신의 목소리로 전달력을", "높이는 훈련을 시작합니다."] },
  { key: "impromptu", title: "즉흥 스피치", desc: ["실전에서 바로 사용 가능한", "상황별 스피치를 실습합니다."] },
  { key: "internalize", title: "내면화", desc: ["배운 스피치 능력을 언제든지", "사용할 수 있도록 내면화합니다."] },
];

/* ───────── 아이콘 (하늘색 선) ───────── */
function Icon({ name, size = 56 }) {
  const p = { fill: "none", stroke: SKY, strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" };
  const box = { width: size, height: size, viewBox: "0 0 56 56" };
  switch (name) {
    case "understand": // 전구
      return (
        <svg {...box}>
          <path {...p} d="M28 4v4M12 10l3 3M44 10l-3 3M6 24h4M46 24h4" />
          <path {...p} d="M28 14c-6.6 0-12 5-12 11.5 0 4 2 6.8 4.3 9 1.5 1.4 2.4 3 2.4 5V42h10.6v-2.5c0-2 .9-3.6 2.4-5 2.3-2.2 4.3-5 4.3-9C40 19 34.6 14 28 14z" />
          <path {...p} d="M22.7 45.5h10.6M23.5 49h9M25.5 52.5h5" />
        </svg>
      );
    case "arrange": // 퍼즐 (2×2)
      return (
        <svg {...box}>
          <rect {...p} x="4" y="4" width="48" height="48" />
          <path {...p} d="M28 4v8a4.5 4.5 0 0 1 0 9v15a4.5 4.5 0 0 0 0 9v7" />
          <path {...p} d="M4 28h8a4.5 4.5 0 0 0 9 0h15a4.5 4.5 0 0 1 9 0h7" />
        </svg>
      );
    case "structure": // 연결된 점
      return (
        <svg {...box}>
          <circle {...p} cx="20" cy="30" r="8.5" />
          <circle {...p} cx="45" cy="9" r="6" />
          <circle {...p} cx="45" cy="45" r="6" />
          <circle {...p} cx="6" cy="44" r="5.5" />
          <path {...p} d="M26.5 24.5l14-11M27 35.5l13.5 6.5M14 36.5l-4.5 4" />
        </svg>
      );
    case "flow": // 원 안의 흐름선
      return (
        <svg {...box}>
          <path {...p} d="M12 11A24 24 0 0 1 44 11M49 19a24 24 0 0 1 0 18M44 45a24 24 0 0 1-32 0M7 37a24 24 0 0 1 0-18" />
          <path {...p} d="M8 28l6.5-7 6.5 12 7-12 7 12 6.5-12 6.5 7" />
          {[[8, 28], [14.5, 21], [21, 33], [28, 21], [35, 33], [41.5, 21], [48, 28]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.6" fill={SKY} />
          ))}
        </svg>
      );
    case "voice": // 마이크
      return (
        <svg {...box}>
          <rect {...p} x="19" y="3" width="18" height="32" rx="9" />
          <path {...p} d="M19 12h7M19 18h7M19 24h7" />
          <path {...p} d="M12 27c0 9 7 15.5 16 15.5S44 36 44 27" />
          <path {...p} d="M28 42.5V52M20 53h16" />
        </svg>
      );
    case "delivery": // 확성기
      return (
        <svg {...box}>
          <path {...p} d="M14 18h6l30-12v42L20 36h-6z" />
          <path {...p} d="M14 18H7a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h7" />
          <path {...p} d="M17 36l4 15h7l-3.5-14" />
        </svg>
      );
    case "impromptu": // 말풍선 두 개
      return (
        <svg {...box}>
          <path {...p} d="M22 5C12 5 4 11 4 19c0 4 2 7.5 5 10l-2 7 8-4c2 .6 4.4 1 7 1" />
          <path {...p} d="M22 5c10 0 18 6 18 14" />
          <path {...p} d="M35 22c9 0 16 6 16 13.5 0 3.7-1.7 7-4.5 9.4l1.8 6.6-7.5-3.7c-1.8.5-3.8.8-5.8.8-9 0-16-6-16-13.5S26 22 35 22z" />
        </svg>
      );
    case "internalize": // 사람
      return (
        <svg {...box}>
          <circle {...p} cx="28" cy="13" r="9" />
          <path {...p} d="M17 26.5c-5.5 1.5-9 5-9 9.5V52h40V36c0-4.5-3.5-8-9-9.5" />
          <path {...p} d="M17 26.5c2.5 4 6.5 6 11 6s8.5-2 11-6" />
        </svg>
      );
    default:
      return null;
  }
}

/* ───────── 한 단계 (아이콘 + 글) ─────────
   side: "top" | "bottom" (아이콘 위·아래, 가운데 정렬)
         "right" (아이콘 왼쪽 · 글 오른쪽)  "left" (글 왼쪽 · 아이콘 오른쪽)  */
function StepItem({ step, side }) {
  const title = <p className="text-[15px] font-bold text-white">{step.title}</p>;
  const desc = (
    <p className="mt-2 text-[12.5px] leading-[1.8] text-white/75">
      {step.desc[0]}
      <br />
      {step.desc[1]}
    </p>
  );

  if (side === "top" || side === "bottom") {
    return (
      <div className="flex flex-col items-center text-center">
        <Icon name={step.key} />
        <div className="mt-3">
          {title}
          {desc}
        </div>
      </div>
    );
  }
  if (side === "right") {
    return (
      <div className="flex items-start gap-3.5 text-left">
        <Icon name={step.key} />
        <div className="whitespace-nowrap pt-0.5">
          {title}
          {desc}
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-start gap-3.5 text-right">
      <div className="whitespace-nowrap pt-0.5">
        {title}
        {desc}
      </div>
      <Icon name={step.key} />
    </div>
  );
}

// 데스크탑 배치 — 1100 × 670 판 위의 좌표 (가운데 원 중심 550, 340)
const POS = {
  understand: { side: "top", style: { left: 550, top: 0, transform: "translateX(-50%)" } },
  arrange: { side: "right", style: { left: 683, top: 148 } },
  structure: { side: "right", style: { left: 745, top: 298 } },
  flow: { side: "right", style: { left: 683, top: 478 } },
  voice: { side: "bottom", style: { left: 550, top: 520, transform: "translateX(-50%)" } },
  delivery: { side: "left", style: { right: 1100 - 397, top: 478 } },
  impromptu: { side: "left", style: { right: 1100 - 347, top: 298 } },
  internalize: { side: "left", style: { right: 1100 - 397, top: 148 } },
};

function CenterCircle({ size = 334 }) {
  return (
    <div
      className="flex items-center justify-center rounded-full"
      style={{ width: size, height: size, background: "#5aa8cf", boxShadow: "0 0 0 1px rgba(255,255,255,0.08)" }}
    >
      <div
        className="flex items-center justify-center rounded-full"
        style={{
          width: size * 0.925,
          height: size * 0.925,
          border: "2.5px solid #2f3854",
          background: "linear-gradient(180deg, #66b2d8 0%, #5ea9cf 100%)",
        }}
      >
        <p className="text-center font-bold leading-tight text-white" style={{ fontSize: size * 0.088 }}>
          8STEP
          <br />
          강의
        </p>
      </div>
    </div>
  );
}

export default function Steps() {
  const bg = useSiteImage("steps_bg", "/images/steps_bg.jpg");

  return (
    <section className="relative overflow-hidden" style={{ background: "#33364a" }}>
      {/* 배경 사진: 흐리게 + 어둡게 */}
      {bg && (
        <img
          src={bg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: "blur(6px)", transform: "scale(1.06)" }}
        />
      )}
      <div className="absolute inset-0" style={{ background: "rgba(44, 46, 66, 0.86)" }} />

      <div className="relative mx-auto max-w-[1200px] px-4 pb-14 pt-10 sm:pt-12">
        {/* 제목 */}
        <h2 className="text-center text-[24px] tracking-tight text-white sm:text-[32px]">
          <b className="font-extrabold">차이</b>
          <span className="font-normal">를 만드는 세움스피치의 </span>
          <b className="font-extrabold">8단계 학습법</b>
        </h2>

        {/* 데스크탑: 원 둘레 배치 */}
        <div className="mt-7 hidden justify-center lg:flex">
          <div className="relative" style={{ width: 1100, height: 650 }}>
            <div className="absolute" style={{ left: 550 - 167, top: 340 - 167 }}>
              <CenterCircle />
            </div>
            {STEPS.map((s) => (
              <div key={s.key} className="absolute" style={POS[s.key].style}>
                <StepItem step={s} side={POS[s.key].side} />
              </div>
            ))}
          </div>
        </div>

        {/* 태블릿·모바일: 원 + 2열 목록 */}
        <div className="mt-10 lg:hidden">
          <div className="flex justify-center">
            <CenterCircle size={200} />
          </div>
          <div className="mx-auto mt-10 grid max-w-xl grid-cols-2 gap-x-4 gap-y-9">
            {STEPS.map((s) => (
              <div key={s.key} className="flex flex-col items-center text-center">
                <Icon name={s.key} size={44} />
                <p className="mt-3 text-[15px] font-bold text-white">{s.title}</p>
                <p className="mt-1.5 text-[12px] leading-relaxed text-white/75" style={{ wordBreak: "keep-all" }}>
                  {s.desc[0]} {s.desc[1]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
