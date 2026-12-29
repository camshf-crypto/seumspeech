// 세움영재원 — SAI 입시 구술 역량검사 (/gifted/sai)
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { copyText } from "../../components/academy/AcademyLayout";

// 학년별 구술 질문 — 글을 고치려면 여기만 고치면 된다
const QUESTIONS = {
  elementary: [
    {
      tag: "의사소통",
      q: "친구와 의견이 다를 때, 어떤 방법으로 해결하면 좋을까요?",
      follow: "그렇게 생각한 이유는 무엇인가요? 비슷한 경험이 있나요?",
    },
    {
      tag: "학업역량",
      q: "AI가 알려주는 답과 책에서 본 내용이 다르다면 어떻게 확인할까요?",
      follow: "어떤 자료를 찾아보고, 왜 그 자료를 믿을 수 있다고 생각하나요?",
    },
    {
      tag: "창의력",
      q: "우리 학교에서 쓰레기를 줄이는 새로운 방법을 한 가지 제안해 보세요.",
      follow: "왜 그 방법이 효과적일까요? 직접 해보려면 무엇이 필요할까요?",
    },
  ],
  middle: [
    {
      tag: "발전가능성",
      q: "노력했는데도 수행평가 결과가 기대에 못 미쳤다면, 다음에는 무엇을 바꾸겠나요?",
      follow: "실패의 원인을 어떻게 확인할 수 있나요?",
    },
    {
      tag: "공동체역량",
      q: "모둠 과제에서 두 친구의 주장이 크게 다르면 어떻게 조율하겠나요?",
      follow: "한 친구의 의견이 계속 무시된다면 어떻게 하겠나요?",
    },
    {
      tag: "진로역량",
      q: "요즘 가장 관심 있는 과목에서 더 알고 싶은 주제를 하나 고르고 이유를 설명해 보세요.",
      follow: "그 질문을 알아보기 위해 어떤 자료와 방법을 활용하겠나요?",
    },
  ],
  high: [
    {
      tag: "학업역량",
      q: "한 가지 사회 문제를 분석한 두 기사에서 서로 다른 결론을 제시한다면 어떻게 판단하겠나요?",
      follow: "자료의 신뢰도를 확인하기 위한 구체적인 기준은 무엇인가요?",
    },
    {
      tag: "진로역량",
      q: "지원하려는 전공과 관련해 가장 의미 있었던 탐구 경험을 설명해 보세요.",
      follow: "그 경험에서 발견한 한계와 이어서 탐구할 질문은 무엇인가요?",
    },
    {
      tag: "창의력",
      q: "AI를 학교 과제에 활용할 때 학습 효과와 공정성을 함께 지키는 방안을 제안해 보세요.",
      follow: "그 방안의 효과를 어떻게 검증하겠나요?",
    },
  ],
};
const STAGE_NAMES = { elementary: "초등", middle: "중등", high: "고등" };
const STAGES = Object.keys(STAGE_NAMES);
const OBSERVATIONS = [
  "생각은 말했지만, 이유는 설명하기 어려워했어요.",
  "자신의 생각과 이유를 함께 말했어요.",
  "구체적인 경험을 들고 다른 관점도 살펴봤어요.",
];
const TIPS = [
  [
    "생각을 꺼낼 기회를 만들어 주세요.",
    "정답을 알려주기보다 “왜 그렇게 생각했니?”라고 한 번 더 물어보세요. 짧은 이유부터 시작해도 좋습니다.",
  ],
  [
    "이유에 구체적인 근거를 더해 보세요.",
    "“그렇게 생각하게 된 경험이나 본 자료가 있어?”라고 물어보세요. 의견과 실제 근거를 연결하는 연습입니다.",
  ],
  [
    "관점을 넓혀 보세요.",
    "“다른 사람이 반대한다면 어떤 이유일까?” 또는 “다른 상황에도 적용될까?”라고 물으며 생각을 확장해 보세요.",
  ],
];
function wrapCardText(ctx, text, maxWidth) {
  const words = text.split(/\s+/),
    lines = [];
  let line = "";
  for (const word of words) {
    const combined = line ? line + " " + word : word;
    if (ctx.measureText(combined).width <= maxWidth) {
      line = combined;
      continue;
    }
    if (line) lines.push(line);
    line = "";
    let part = "";
    for (const ch of word) {
      if (part && ctx.measureText(part + ch).width > maxWidth) {
        lines.push(part);
        part = ch;
      } else part += ch;
    }
    line = part;
  }
  if (line) lines.push(line);
  return lines;
}
// 질문 카드 이미지 그리기 (1080×1350)
function drawCard(canvas, stage, item) {
  const c = canvas.getContext("2d"),
    W = 1080,
    H = 1350;
  const font = (size, weight = 400) => {
    c.font = weight + " " + size + 'px "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
  };
  c.clearRect(0, 0, W, H);
  c.fillStyle = "#102B55";
  c.fillRect(0, 0, W, H);
  c.fillStyle = "#C5AC7D";
  c.fillRect(72, 72, 936, 5);
  c.fillRect(72, 1270, 936, 3);
  font(39, 700);
  c.fillText("SAI", 74, 145);
  font(29, 500);
  c.fillStyle = "#E0D4BD";
  c.fillText("세움영재원", 184, 145);
  font(31, 700);
  c.fillStyle = "#C5AC7D";
  c.fillText("오늘의 구술 질문  ·  " + STAGE_NAMES[stage] + " / " + item.tag, 74, 215);
  c.fillStyle = "#FAF8F3";
  c.fillRect(72, 267, 936, 727);
  c.fillStyle = "#102B55";
  let qSize = 64,
    qLines;
  for (; qSize >= 47; qSize -= 2) {
    font(qSize, 700);
    qLines = wrapCardText(c, item.q, 800);
    if (qLines.length <= 5) break;
  }
  const qLeading = qSize * 1.42,
    qY = 360;
  qLines.forEach((line, i) => c.fillText(line, 136, qY + i * qLeading));
  const followY = Math.max(740, qY + (qLines.length - 1) * qLeading + 108);
  c.fillStyle = "#B79B65";
  c.fillRect(136, followY - 50, 808, 3);
  font(30, 700);
  c.fillStyle = "#8B744B";
  c.fillText("꼬리질문", 136, followY);
  let fSize = 36,
    fLines;
  for (; fSize >= 26; fSize -= 2) {
    font(fSize, 500);
    fLines = wrapCardText(c, item.follow, 808);
    if (fLines.length * fSize * 1.45 + followY + 30 < 974) break;
  }
  c.fillStyle = "#32425B";
  fLines.forEach((line, i) => c.fillText(line, 136, followY + 62 + i * fSize * 1.45));
  c.fillStyle = "#FAF8F3";
  font(38, 700);
  c.fillText("답보다, 생각하는 과정을 들어보세요.", 74, 1095);
  font(28, 400);
  c.fillStyle = "#D7DDE5";
  c.fillText("SAI 무료 질문 체험  ·  입시 구술 역량검사", 74, 1163);
  font(24, 400);
  c.fillText("가정용 질문 예시 · 정식 검사 아님", 74, 1217);
}

export default function AcademySai() {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const startStage = STAGES.includes(params.get("stage")) ? params.get("stage") : "elementary";
  const startIdx = Number(params.get("q"));
  const [stage, setStage] = useState(startStage);
  const [idx, setIdx] = useState(QUESTIONS[startStage][startIdx] ? startIdx : 0);
  const [observed, setObserved] = useState(null);
  const [shareStatus, setShareStatus] = useState("");
  const [downloadStatus, setDownloadStatus] = useState("");
  const canvasRef = useRef(null);
  const item = QUESTIONS[stage][idx];
  // 질문이 바뀔 때마다 카드 그림도 다시 그린다 (글꼴을 다 읽은 뒤 한 번 더)
  useEffect(() => {
    let alive = true;
    const draw = () => {
      if (alive && canvasRef.current) drawCard(canvasRef.current, stage, item);
    };
    draw();
    document.fonts?.ready.then(draw);
    return () => {
      alive = false;
    };
  }, [stage, item]);
  const show = (nextStage, nextIdx) => {
    setStage(nextStage);
    setIdx(nextIdx);
    setObserved(null);
    setShareStatus("");
  };
  const shareQuestion = async () => {
    const url = `${window.location.origin}/gifted/sai?stage=${stage}&q=${idx}#question`;
    const text = `[SAI 오늘의 구술 질문 · ${STAGE_NAMES[stage]}]\n${item.q}\n꼬리질문: ${item.follow}\n무료 질문 체험: ${url}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "SAI 오늘의 구술 질문", text });
        setShareStatus("공유 도구가 열렸습니다.");
        return;
      } catch (e) {
        if (e.name === "AbortError") {
          setShareStatus("공유가 취소되었습니다.");
          return;
        }
      }
    }
    const ok = await copyText(text);
    setShareStatus(
      ok
        ? "질문과 링크를 복사했어요. 카카오톡 등에 붙여넣어 공유해 주세요."
        : `자동 복사가 어려워요. 다음 링크를 복사해 주세요: ${url}`,
    );
  };
  const downloadCard = () => {
    canvasRef.current.toBlob((blob) => {
      if (!blob) {
        setDownloadStatus("이미지 저장이 어려워요. 질문 공유 기능을 이용해 주세요.");
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `SAI_오늘의구술질문_${STAGE_NAMES[stage]}_${idx + 1}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 3000);
      setDownloadStatus("이미지 저장을 요청했어요. 다운로드 파일을 확인해 주세요.");
    }, "image/png");
  };
  return (
    <div className="academy sai-page">
      <main>
        <section className="sai-hero section-width">
          <div className="sai-hero-copy">
            <h1>
              성적표에 나오지 않는 <br />
              우리 아이의 <em>진짜 경쟁력.</em>
            </h1>
            <p className="sai-hero-lead">
              아이가 얼마나 알고 있는지보다, 알고 있는 것을 얼마나 잘 판단하고 활용하며 설명할 수 있는지 확인합니다.
            </p>
            <div className="sai-product-title">
              <strong>SAI 입시 구술 역량검사</strong>
              <span>초3~고3 학년별 검사 설계 · 6대 역량 · 개인별 결과 리포트</span>
            </div>
            <div className="actions">
              <a className="btn btn-navy" href="#offer">
                SAI 검사 알아보기
              </a>
              <a className="btn btn-outlined" href="#question">
                무료 질문 체험
              </a>
              <a className="sai-hero-report-link" href="#report">
                결과 리포트 미리보기
              </a>
            </div>
            <p className="sai-hero-note">학원 등록과 무관한 독립 검사 서비스로 준비 중입니다.</p>
          </div>
          <figure className="sai-hero-photo">
            <img src="/academy/assets/sai-kit.webp" alt="SAI 검사 패키지 시안: 객관식, 글쓰기, 말하기 검사지 세트" />
            <figcaption>초등용 검사 패키지 디자인 시안 · 실제 제공 형태는 운영 확정 후 안내</figcaption>
          </figure>
        </section>
        <section className="sai-value-bar">
          <div className="section-width">
            <div>
              <b>6대 핵심 역량</b>
              <span>성적 이면의 행동과 사고</span>
            </div>
            <div>
              <b>6단계 행동 기준</b>
              <span>현재 수행과 다음 목표</span>
            </div>
            <div>
              <b>개인별 분석</b>
              <span>답변 근거와 맞춤 성장 방향</span>
            </div>
            <div>
              <b>1:1 해석 상담</b>
              <span>결과를 이해하고 활용하는 방법</span>
            </div>
          </div>
        </section>
        <section className="section section-width sai-problem">
          <div className="section-head">
            <h2>우리 아이, 이대로 잘 크고 있는 걸까요?</h2>
            <p>성적은 알고 있지만, 정작 아이의 생각하는 힘은 객관적으로 살펴볼 기회가 드뭅니다.</p>
          </div>
          <div className="sai-concern-grid">
            <article>
              <h3>
                공부는 잘하는데 <br />
                자기 생각을 설명하지 못한다면?
              </h3>
              <p>지식을 이해하고 근거를 들어 설명하는 능력을 살펴봅니다.</p>
            </article>
            <article>
              <h3>
                AI가 알려주는 답을 <br />
                그대로 믿고 있다면?
              </h3>
              <p>정보를 비교하고 타당성을 검토하는 힘을 확인합니다.</p>
            </article>
            <article>
              <h3>
                진로와 입시 준비, <br />
                무엇부터 해야 할지 모르겠다면?
              </h3>
              <p>아이의 관심과 경험, 현재 역량을 토대로 교육의 우선순위를 찾습니다.</p>
            </article>
          </div>
        </section>
        <section className="sai-report-band" id="report">
          <div className="section section-width sai-report-layout">
            <div className="sai-report-copy">
              <h2>
                검사 한 번으로, <br />
                교육의 방향을 찾다.
              </h2>
              <p>
                점수 하나로 아이를 판단하지 않습니다. 지금 할 수 있는 행동을 기록하고, 더 성장하기 위해 무엇을 연습해야
                하는지 구체적으로 보여줍니다.
              </p>
              <div className="sai-report-benefits">
                <div>
                  <b>01</b>
                  <span>
                    <strong>우리 아이의 역량 프로파일</strong>여섯 역량별 현재 수행 수준을 한눈에
                  </span>
                </div>
                <div>
                  <b>02</b>
                  <span>
                    <strong>말과 글에서 발견한 근거</strong>왜 이 수준으로 평가했는지 이해할 수 있게
                  </span>
                </div>
                <div>
                  <b>03</b>
                  <span>
                    <strong>다음 성장 로드맵</strong>가정·학교에서 무엇을 실천할지 구체적으로
                  </span>
                </div>
              </div>
              <a className="btn btn-gold sai-report-cta" href="#offer">
                정식 검사 구성 보기
              </a>
              <p className="sai-report-note">
                실제 학생 결과가 아닌 리포트 구성 예시입니다. 비교 규준 및 평가 기준은 시범 운영과 검증을 거쳐
                확정합니다.
              </p>
            </div>
            <article className="sai-report-paper">
              <div className="paper-brand">
                <div>
                  <strong>SAI</strong>
                  <span>입시 구술 역량검사 결과 리포트</span>
                </div>
                <span className="report-sample">가상 예시</span>
              </div>
              <div className="paper-intro">
                <h3>개인별 6대 역량 프로파일</h3>
                <span>가상 초등 고학년 학생</span>
              </div>
              <div className="sai-level-key" aria-label="행동 단계">
                {" "}
                <span>L1</span>
                <span>L2</span>
                <span>L3</span>
                <span>L4</span>
                <span>L5</span>
                <span>L6</span>
              </div>
              <div className="sai-profile">
                <div>
                  <span>진로역량</span>
                  <div className="profile-track">
                    <i style={{ "--lv": "3" }}></i>
                  </div>
                  <b>L3</b>
                </div>
                <div>
                  <span>공동체역량</span>
                  <div className="profile-track">
                    <i style={{ "--lv": "3" }}></i>
                  </div>
                  <b>L3</b>
                </div>
                <div>
                  <span>발전가능성</span>
                  <div className="profile-track">
                    <i style={{ "--lv": "2" }}></i>
                  </div>
                  <b>L2</b>
                </div>
                <div>
                  <span>의사소통</span>
                  <div className="profile-track">
                    <i style={{ "--lv": "2" }}></i>
                  </div>
                  <b>L2</b>
                </div>
                <div>
                  <span>창의력</span>
                  <div className="profile-track">
                    <i style={{ "--lv": "3" }}></i>
                  </div>
                  <b>L3</b>
                </div>
                <div>
                  <span>학업역량</span>
                  <div className="profile-track">
                    <i style={{ "--lv": "2" }}></i>
                  </div>
                  <b>L2</b>
                </div>
              </div>
              <div className="sai-report-action">
                <span>개인별 결과 해석</span>
                <strong>현재 레벨 확인 · 맞춤 교육 방향 안내</strong>
                <p>세부 분석과 교육 목표는 개인별 검사 리포트 및 상담에서 안내합니다.</p>
              </div>
              <div className="paper-footnote">
                레벨은 가상 수행 예시이며, 학년 내 순위·백분위 또는 합격 가능성을 뜻하지 않습니다.
              </div>
            </article>
          </div>
        </section>
        <section className="section section-width sai-evidence" id="evidence">
          <div className="section-head">
            <h2>
              똑같이 말하는 것 같아도, <br />
              생각의 깊이는 다릅니다.
            </h2>
            <p>SAI는 표현의 유창함만으로 아이를 판단하지 않습니다. 결론·근거·경험을 어떻게 연결하는지 살펴봅니다.</p>
          </div>
          <div className="sai-evidence-question">
            <span>구술 질문 예시 · 대입 정치외교학과</span>
            <h3>정치외교학과에 지원한 이유는 무엇인가요?</h3>
          </div>
          <div className="sai-evidence-grid">
            <article>
              <span className="sai-evidence-label">관심을 말하는 답변</span>
              <blockquote>
                “평소 남북통일과 통일부의 역할에 관심이 많았습니다. 통일 문제를 해결하는 데 외교가 중요하다고 생각해
                정치외교학과에 지원했습니다. 장차 외교관이 되고 싶습니다.”
              </blockquote>
              <div className="evidence-tags">
                <span>관심 분야</span>
                <span>진로 희망</span>
              </div>
              <p>관심 분야와 진로 희망은 분명하지만, 이를 위해 직접 탐구하거나 행동한 경험은 드러나지 않습니다.</p>
            </article>
            <article className="sai-evidence-strong">
              <span className="sai-evidence-label">탐구로 연결한 답변</span>
              <blockquote>
                “남북관계와 통일에 관심을 갖고 국제사회 문제를 살펴보던 중 난민 수용 관련 기사를 읽었습니다. 난민의
                인권과 수용국의 현실을 어떻게 조율할 수 있을지 궁금해 관련 기관에 질문 메일을 보냈습니다. 구체적인
                답변은 얻지 못했지만, 세계시민으로서 사회 문제에 직접 질문하고 참여하는 태도가 중요하다는 것을
                배웠습니다. 정치외교학을 공부해 국가 간 갈등을 조율하는 외교관으로 성장하고 싶습니다.”
              </blockquote>
              <div className="evidence-tags">
                <span>사회문제 탐구</span>
                <span>직접 참여</span>
                <span>성찰</span>
                <span>진로 연계</span>
              </div>
              <p>
                진로에 대한 관심을 구체적인 사회문제 탐구와 직접적인 행동으로 연결했습니다. 행동을 통해 얻은 깨달음까지
                지원동기로 이어집니다.
              </p>
            </article>
          </div>
          <div className="sai-evidence-next">
            <div>
              <span>리포트에 담길 교육 방향 예시</span>
              <strong>관심을 말하는 단계에서, 직접 질문하고 행동하며 배움을 진로와 연결하는 단계로.</strong>
            </div>
            <a className="btn btn-outlined" href="#question">
              우리 아이와 질문 체험
            </a>
          </div>
          <p className="sai-disclaimer">
            교육 방향을 보여주기 위해 재구성한 가상의 답변 예시입니다. 실제 학생 평가나 검사 결과가 아닙니다.
          </p>
        </section>
        <section className="section section-width" id="competencies">
          <div className="section-head centered">
            <h2>
              앞으로의 입시와 삶에 필요한 <br />
              여섯 가지 힘을 살펴봅니다.
            </h2>
            <p>맥클리랜드의 행동 기반 역량 관점을 참고해 세움이 마련한 자체 역량 기준입니다.</p>
          </div>
          <div className="sai-six">
            <article>
              <small>진로역량 · 전공적합성</small>
              <h3>자기 길을 찾는 힘</h3>
              <p>관심의 이유를 설명하고 관련 경험을 탐구로 연결하는가</p>
            </article>
            <article>
              <small>공동체역량</small>
              <h3>함께 해결하는 힘</h3>
              <p>다른 관점을 이해하고 갈등을 조율하며 책임 있게 행동하는가</p>
            </article>
            <article>
              <small>발전가능성</small>
              <h3>스스로 성장하는 힘</h3>
              <p>어려움의 원인을 분석하고 피드백을 새로운 행동으로 옮기는가</p>
            </article>
            <article>
              <small>의사소통</small>
              <h3>논리적으로 표현하는 힘</h3>
              <p>질문의 핵심을 파악하고 생각과 근거를 명확히 연결하는가</p>
            </article>
            <article>
              <small>창의력</small>
              <h3>새로운 해법을 찾는 힘</h3>
              <p>문제를 다른 관점으로 바라보고 대안을 만들고 검토하는가</p>
            </article>
            <article>
              <small>학업역량 · 제시문 사고력</small>
              <h3>정보를 판단하는 힘</h3>
              <p>자료를 이해하고 주장의 타당성을 검토하며 배운 것을 적용하는가</p>
            </article>
          </div>
          <div className="sai-levels">
            <div>
              <h3>SAI 6단계 레벨 체계</h3>
              <p>학년별로 여섯 가지 역량의 현재 수준을 L1부터 L6까지 확인합니다.</p>
            </div>
            <ol className="seum-level-scale" aria-label="SAI 6단계 레벨">
              <li>L1</li>
              <li>L2</li>
              <li>L3</li>
              <li>L4</li>
              <li>L5</li>
              <li>L6</li>
            </ol>
            <p>개인별 결과와 성장 방향은 검사 리포트 및 상담을 통해 안내합니다.</p>
            <Link className="textlink" to="/gifted/elements">
              세움 엘레멘츠의 6대 역량 알아보기
            </Link>
          </div>
        </section>
        <section className="sai-question-band" id="question">
          <div className="section section-width sai-question-layout">
            <div>
              <h2>
                오늘, 우리 아이에게 <br />이 질문을 해보세요.
              </h2>
              <p>아이의 답을 채점하기보다, 어떻게 생각하는지 들어보는 1분. 학년별 구술 질문으로 시작해 보세요.</p>
              <div className="sai-question-privacy">
                <strong>이름이나 연락처가 필요하지 않습니다.</strong>
                <br />
                답변을 저장하거나 성적을 산출하지 않는 가정용 체험입니다. 정식 SAI 검사를 대체하지 않습니다.
              </div>
              <div className="sai-card-preview">
                <canvas
                  ref={canvasRef}
                  id="question-card"
                  width={1080}
                  height={1350}
                  role="img"
                  aria-label={`${STAGE_NAMES[stage]} 질문 카드: ${item.q} 꼬리질문: ${item.follow}`}
                />
                <div>
                  <strong>오늘의 질문을 함께 나눠보세요.</strong>
                  <p>아이의 답변이나 개인정보 없이 질문만 담긴 이미지 카드입니다.</p>
                  <button type="button" className="btn btn-outlined" id="download-question" onClick={downloadCard}>
                    질문 카드 이미지 저장
                  </button>
                  <p id="download-status" aria-live="polite" className="sai-download-status">
                    {downloadStatus}
                  </p>
                </div>
              </div>
            </div>
            <div className="sai-question-box" aria-labelledby="question-title">
              <div className="sai-question-top">
                <strong>SAI 오늘의 구술 질문</strong>
                <span>무료 체험</span>
              </div>
              <div className="sai-stage-tabs" aria-label="학년 선택">
                {STAGES.map((s) => (
                  <button key={s} type="button" aria-pressed={stage === s} onClick={() => show(s, 0)}>
                    {STAGE_NAMES[s]}
                  </button>
                ))}
              </div>
              <p id="question-competency" className="sai-question-tag">
                {item.tag} · {STAGE_NAMES[stage]}
              </p>
              <h3 id="question-title">{item.q}</h3>
              <p id="question-follow">꼬리질문: {item.follow}</p>
              <div className="sai-observe">
                <strong>아이의 답에서 어떤 모습을 보셨나요?</strong>
                {OBSERVATIONS.map((text, i) => (
                  <button
                    key={text}
                    type="button"
                    aria-pressed={observed === i}
                    onClick={() => {
                      setObserved(i);
                      setShareStatus("");
                    }}
                  >
                    {text}
                  </button>
                ))}
              </div>
              <div
                className="sai-observation-result"
                id="observation-result"
                aria-live="polite"
                hidden={observed === null}
              >
                {observed !== null && (
                  <>
                    <strong>{TIPS[observed][0]}</strong>
                    {TIPS[observed][1]}
                  </>
                )}
              </div>
              <div className="sai-question-controls">
                <button
                  type="button"
                  id="next-question"
                  onClick={() => show(stage, (idx + 1) % QUESTIONS[stage].length)}
                  className="btn btn-outlined"
                >
                  다른 질문 보기
                </button>
                <button type="button" id="share-question" onClick={shareQuestion} className="btn btn-navy">
                  질문 공유하기
                </button>
              </div>
              <p id="share-status" aria-live="polite">
                {shareStatus}
              </p>
            </div>
          </div>
        </section>
        <section className="section section-width sai-offer" id="offer">
          <div className="section-head">
            <h2>
              교육을 선택하기 전에, <br />
              우선 우리 아이를 제대로 이해하세요.
            </h2>
            <p>
              수강 등록과 별개로, 아이의 역량을 이해하고 교육의 우선순위를 정하는 독립 검사 서비스입니다. 정식 운영을
              준비하고 있습니다.
            </p>
          </div>
          <div className="sai-offer-grid">
            <div className="sai-offer-visual">
              <img src="/academy/assets/sai-kit.webp" loading="lazy" alt="초등 SAI 검사 구성 디자인 시안" />
              <p>객관식·글쓰기·말하기 검사지 및 결과 분석 설계 · 패키지 시안</p>
            </div>
            <article className="sai-offer-card">
              <h3>SAI 입시 구술 종합 역량검사</h3>
              <p>초3~고3, 학년별 문항으로 설계</p>
              <ul>
                <li>객관식 · 자기보고 및 상황판단</li>
                <li>글쓰기 · 주제 및 자료 기반 사고</li>
                <li>말하기 · 구술 답변과 꼬리질문</li>
                <li>6대 역량별 분석 리포트 및 행동 근거</li>
                <li>1:1 결과 해석 상담 및 다음 교육 방향 안내</li>
              </ul>
              <div className="sai-offer-price">
                <strong>검사 운영 준비 중</strong>
                <p>검사비, 소요 시간, 신청 일정 및 제공 방식은 확정 후 안내합니다.</p>
              </div>
              <a className="btn btn-navy" href="https://pf.kakao.com/_YyATxb" target="_blank" rel="noopener">
                세움스피치 카카오 상담으로 검사 문의
              </a>
              <a className="textlink" href="#report">
                결과 리포트 예시 다시 보기
              </a>
            </article>
          </div>
          <div className="sai-process">
            <article>
              <b>01</b>
              <h3>학년별 검사</h3>
              <p>객관식·글쓰기·말하기를 진행합니다.</p>
            </article>
            <article>
              <b>02</b>
              <h3>역량 분석</h3>
              <p>답변과 수행을 행동 기준으로 살펴봅니다.</p>
            </article>
            <article>
              <b>03</b>
              <h3>결과 상담</h3>
              <p>강점과 보완점을 이해하고 실천 목표를 세웁니다.</p>
            </article>
            <article>
              <b>04</b>
              <h3>성장 확인</h3>
              <p>일정 기간 연습 후 재검사를 통해 변화를 살펴볼 수 있도록 설계합니다.</p>
            </article>
          </div>
          <div className="sai-growth-journey">
            <div className="sai-growth-heading">
              <h3>한 번의 검사에서 끝나지 않도록</h3>
              <p>
                결과를 바탕으로 교육 목표를 설정하고, 다음 검사에서 변화한 행동을 다시 확인하는 성장 관리로 연결합니다.
              </p>
            </div>
            <div className="sai-growth-track">
              <article>
                <span>무료 체험</span>
                <strong>우리 아이 생각 듣기</strong>
                <p>학년별 질문과 관찰 가이드</p>
                <a href="#question">무료 체험하기</a>
              </article>
              <article className="sai-growth-main">
                <span>정식 검사 · 준비 중</span>
                <strong>현재 역량 이해하기</strong>
                <p>6대 역량 리포트와 1:1 해석 상담</p>
                <a href="#offer">검사 구성 보기</a>
              </article>
              <article>
                <span>선택 교육 및 재검사 · 준비 중</span>
                <strong>성장 방향 확인하기</strong>
                <p>필요한 교육 목표 설정과 변화를 살펴보는 재검사</p>
                <Link to="/gifted/elements">성장 교육 알아보기</Link>
              </article>
            </div>
            <p className="sai-disclaimer">
              검사 결과에 따른 학원 수강은 선택이며, 재검사 주기와 제공 방식은 운영 확정 후 안내합니다.
            </p>
          </div>
        </section>
        <section className="sai-foundation">
          <div className="section section-width sai-foundation-layout">
            <div>
              <h2>
                입시의 끝을 이해하는 사람들이 <br />
                아이의 시작을 설계합니다.
              </h2>
              <p>
                세움스피치는 김지윤 대표의 코칭 경험과 전직 입학사정관, 전·현직 아나운서 출신 등 전문 교육진의 교육
                노하우를 토대로 역량 교육과 평가 체계를 설계합니다.
              </p>
              <Link className="textlink" to="/gifted/method">
                세움만의 교육법 보기 →
              </Link>
            </div>
            <div className="sai-foundation-facts">
              <div>
                <b>4,000명+</b>
                <span>김지윤 대표의 스피치·면접 코칭 경험</span>
              </div>
              <div>
                <b>전문 교육진</b>
                <span>전직 입학사정관 · 전·현직 아나운서 출신 등</span>
              </div>
              <p>기존 지도 경험은 SAI 검사의 신뢰도·타당도 검증 결과나 입시 성과를 의미하지 않습니다.</p>
            </div>
          </div>
        </section>
        <section className="section section-width sai-faq">
          <div className="section-head">
            <h2>SAI 검사 안내</h2>
          </div>
          <details>
            <summary>IQ 검사나 성격 유형 검사와 무엇이 다른가요?</summary>
            <p>
              SAI는 지능이나 성격 유형을 진단하는 검사가 아닙니다. 실제 말하기, 글쓰기, 자료 분석 등의 수행에서 나타나는
              입시 구술 관련 역량에 초점을 맞춥니다.
            </p>
          </details>
          <details>
            <summary>세움영재원에 등록해야 검사할 수 있나요?</summary>
            <p>
              학원 등록과 별개로 이용할 수 있는 검사 상품으로 계획하고 있습니다. 정식 운영 방식과 비용은 확정 후
              안내합니다.
            </p>
          </details>
          <details>
            <summary>결과가 학년 내 몇 등인지 알려주나요?</summary>
            <p>
              현재 설계는 행동 수준과 성장 방향을 우선합니다. 학년별 비교 규준 및 타당도는 검증 전이며, 순위·백분위·합격
              가능성을 제시하지 않습니다.
            </p>
          </details>
          <details>
            <summary>무료 질문 체험은 정식 검사인가요?</summary>
            <p>
              아닙니다. 집에서 아이와 이야기해 볼 수 있는 질문 예시입니다. 점수를 산출하지 않고 응답이나 개인정보를
              저장하지 않습니다.
            </p>
          </details>
          <details>
            <summary>검사는 언제부터 신청할 수 있나요?</summary>
            <p>검사 도구와 리포트 구성, 운영 일정 및 비용을 준비하고 있습니다. 출시 일정은 확정 후 안내합니다.</p>
          </details>
        </section>
        <section className="sai-final">
          <div className="section section-width">
            <div>
              <h2>
                아이의 가능성은 <br />
                성적표보다 넓습니다.
              </h2>
              <p>오늘은 아이의 생각을 한 번 더 들어보는 것부터 시작하세요.</p>
            </div>
            <div className="actions">
              <a className="btn btn-gold" href="#question">
                무료 질문 체험
              </a>
              <a className="btn btn-ghost" href="#offer">
                검사 구성 보기
              </a>
            </div>
          </div>
        </section>
      </main>
      <div className="sai-mobile-actions" aria-label="SAI 바로가기">
        <a className="btn btn-outlined" href="#question">
          무료 질문 체험
        </a>
        <a className="btn btn-navy" href="#offer">
          검사 구성 보기
        </a>
      </div>
    </div>
  );
}
