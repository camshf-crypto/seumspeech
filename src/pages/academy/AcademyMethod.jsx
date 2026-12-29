// 세움영재원 — 세움 교육법 (/gifted/method)
import { useState } from "react";
import { Link } from "react-router-dom";

// 6대 역량 탭 내용 — 글을 고치려면 여기만 고치면 된다
const COMPETENCIES = [
  {
    title: "전공적합성",
    definition: "관심 분야를 스스로 탐색하고 필요한 지식과 경험을 쌓아 나가는 힘.",
    training: "관심이 생긴 계기를 질문하고, 직접 조사하거나 탐구한 경험을 질문 사다리로 연결해 봅니다.",
    observe: "관심 분야를 구체적으로 말하는지, 탐구한 사실과 새롭게 알게 된 내용을 근거로 설명하는지 관찰합니다.",
    question: "“그 분야에 관심을 가진 뒤, 직접 무엇을 해 보았나요? 그 과정에서 어떤 새로운 질문이 생겼나요?”",
  },
  {
    title: "공동체역량",
    definition: "다른 사람과 함께 일하며 갈등을 풀고, 규칙과 배려를 지키며 필요할 때 이끄는 힘.",
    training:
      "소그룹 과제에서 역할을 나누고 의견이 다른 상황을 함께 해결합니다. 자신의 역할과 행동, 결과를 구체적으로 말합니다.",
    observe: "자신이 한 행동이 분명한지, 상대의 이유를 듣고 합의하는 과정과 배려의 이유를 설명하는지 확인합니다.",
    question: "“친구와 의견이 달랐을 때, 상대의 이유를 어떻게 듣고 결정했나요?”",
  },
  {
    title: "발전가능성",
    definition: "피드백과 실패를 바탕으로 스스로 변화하고 목표를 세워 나아가는 힘.",
    training: "첫 답변과 재답변을 비교하며 부족한 점을 찾고, 피드백을 반영해 다시 수행하는 연습을 합니다.",
    observe: "지적받은 부분을 자신의 말로 수정하는지, 실패의 이유와 바꾼 행동을 구체적으로 설명하는지 확인합니다.",
    question: "“첫 번째 시도에서 무엇이 부족했나요? 다음 시도에서는 어떤 방법을 바꿀 건가요?”",
  },
  {
    title: "의사소통",
    definition: "질문을 정확히 이해하고, 듣는 사람이 알아듣도록 자신의 생각을 전달하며 말을 주고받는 힘.",
    training: "질문 의도를 파악하고 결론·근거·예시로 답변을 구성합니다. 상대의 질문을 듣고 다른 방식으로 설명합니다.",
    observe: "첫 문장에서 결론을 말하는지, 근거가 분명한지, 꼬리질문에 새로운 정보를 더하는지 확인합니다.",
    question: "“처음 듣는 친구가 이해하도록, 그 개념을 쉬운 말과 예를 들어 설명해 볼까요?”",
  },
  {
    title: "창의력",
    definition: "문제를 스스로 발견하고 다른 방법을 고르며, 실천과 결과 확인으로 생각을 발전시키는 힘.",
    training: "생활 속 불편의 원인을 찾아보고 여러 대안을 비교합니다. 작게라도 실행하고 결과를 되돌아봅니다.",
    observe: "기존 방법을 반복하는 데서 벗어나 새로운 접근을 제시하며, 실제 결과와 보완점을 확인하는지 관찰합니다.",
    question: "“복도에서 뛰는 친구를 벌주는 것 말고, 뛰는 이유 자체를 줄일 방법은 무엇일까요?”",
  },
  {
    title: "학업역량",
    definition: "처음 보는 글과 자료를 정확히 읽고 비교하며, 근거를 판단해 새로운 상황에 적용하는 힘.",
    training: "제시문·표·그래프·AI 답변을 읽고 핵심 파악, 비교와 연결, 자료·근거 판단, 적용·종합을 연습합니다.",
    observe:
      "자료의 수치를 정확히 해석하고 주장의 근거와 한계를 확인하며, 자신의 결론을 다른 상황에 적용하는지 봅니다.",
    question: "“두 자료는 어떤 공통점을 갖고 있나요? 자료만으로 그 결론을 확정할 수 있을까요?”",
  },
];
const TAB_LABELS = ["진로", "협력", "성장", "표현", "해결", "사고"];

export default function AcademyMethod() {
  const [tab, setTab] = useState(0);
  const c = COMPETENCIES[tab];
  // 방향키로도 탭을 옮길 수 있다
  const onKey = (e) => {
    const n = COMPETENCIES.length;
    const next = {
      ArrowDown: (tab + 1) % n,
      ArrowRight: (tab + 1) % n,
      ArrowUp: (tab + n - 1) % n,
      ArrowLeft: (tab + n - 1) % n,
      Home: 0,
      End: n - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setTab(next);
    document.getElementById(`comp-${next}`)?.focus();
  };
  return (
    <div className="academy method-page">
      <main>
        <section className="method-hero section-width">
          <div className="method-hero-copy">
            <h1>
              입시 구술을 중심으로, <br />
              생각을 말로 증명하는
              <br />
              <em>힘을 기릅니다.</em>
            </h1>
            <p>
              AI 시대에 필요한 사람은 지식을 많이 기억하는 데 그치지 않습니다. 스스로 질문하고 판단하고, 자신의 생각을
              말하며, 새로운 해결책을 실천할 수 있어야 합니다.
            </p>
            <p className="hero-method-def">
              입시 구술 역량 · 전문 말하기 · 비커스 연계 학습 <br />
              초등부터 입시까지 하나의 성장 체계로 연결합니다.
            </p>
            <div className="actions">
              <a className="btn btn-navy" href="#system">
                세움의 교육 시스템
              </a>
              <a className="btn btn-outlined" href="#lesson">
                수업 예시 보기
              </a>
            </div>
          </div>
          <div className="method-hero-image">
            <img
              src="/academy/assets/method-classroom.jpg"
              alt="학생이 선생님과 친구들에게 자신의 생각을 설명하는 수업 연출 이미지"
            />
            <div className="method-image-caption">
              <span>생각을 세우고, 말로 증명하고, 행동으로 옮깁니다.</span>
            </div>
          </div>
        </section>
        <section className="seum-model section section-width" id="education-system">
          <div className="section-head">
            <h2>
              입시 구술을 중심으로, <br />
              말하기와 학습을 하나로 연결합니다.
            </h2>
            <p>
              발표 자세만 익히거나 면접 답변을 외우는 교육이 아닙니다. 입시에 필요한 구술 역량을 키우는 것이
              세움영재원의 핵심입니다.
            </p>
          </div>
          <div className="seum-model-grid">
            <article className="seum-model-primary">
              <h3>입시 구술 역량</h3>
              <p>
                실제 입시에서 요구되는 사고력과 문제 해결력, 자신의 생각을 논리적으로 설명하는 힘을 학년과 레벨에 맞춰
                기릅니다.
              </p>
              <div className="seum-model-tags">
                <span>국제중·화산중 등</span>
                <span>고입</span>
                <span>대입</span>
              </div>
            </article>
            <article>
              <h3>전문 말하기</h3>
              <p>생각을 분명하게 전달할 수 있도록 아나운서 출신 전문 교육진의 발성·말하기·전달력 훈련을 함께합니다.</p>
              <div className="seum-model-tags">
                <span>목소리</span>
                <span>논리적 표현</span>
                <span>전달력</span>
              </div>
            </article>
            <article>
              <h3>비커스</h3>
              <p>
                원내에서 배운 내용을 집에서도 이어갑니다. 자체 학습 플랫폼 비커스를 활용해 정규 수업과 연결된 과제와
                복습을 수행합니다.
              </p>
              <div className="seum-model-tags">
                <span>가정학습</span>
                <span>과제</span>
                <span>복습</span>
              </div>
            </article>
          </div>
          <div className="seum-model-flow">
            <div>
              <b>원내 전문 교육</b>
              <span>입시 구술 · 말하기 훈련</span>
            </div>
            <div className="seum-model-divider" aria-hidden="true">
              ＋
            </div>
            <div>
              <b>비커스 가정학습</b>
              <span>수업 연계 과제 · 복습</span>
            </div>
            <div className="seum-model-divider" aria-hidden="true">
              ＝
            </div>
            <div>
              <b>꾸준히 쌓이는 구술 역량</b>
              <span>학년별 · 레벨별 성장</span>
            </div>
          </div>
          <p className="seum-model-note">
            학습 플랫폼 사용 방법 및 과제 운영은 정규 과정 안내와 함께 제공할 예정입니다.
          </p>
        </section>
        <section className="foundation-band" id="foundation">
          <div className="section section-width foundation-layout">
            <div>
              <h2>
                우수한 성과를 만들어 내는 것은 <br />
                어떤 능력일까요?
              </h2>
              <p>
                미국의 심리학자 데이비드 맥클리랜드(David C. McClelland)는 1973년 전통적 지능검사만으로 실제 성과를
                설명할 수 있는지에 의문을 제기했습니다. 실제 수행에 필요한 역량과 행동을 평가해야 한다는 관점입니다.
              </p>
              <p>
                그 후 행동사건면접 연구를 통해 높은 직무 성과와 관련된 행동 역량을 분석했습니다. 세움은 이 관점을
                참고하여, 입시 및 구술 상황에서 필요한 수행을 정의하고 그 행동을 길러 주는 교육을 설계합니다.
              </p>
              <div className="source-links">
                <a href="https://doi.org/10.1037/h0034092" target="_blank" rel="noopener">
                  McClelland (1973), 역량에 대한 평가 연구
                </a>
                <a href="https://doi.org/10.1111/1467-9280.00065" target="_blank" rel="noopener">
                  McClelland (1998), 행동사건면접 연구
                </a>
              </div>
            </div>
            <div className="foundation-card">
              <h3>
                ‘알고 있다’에서 <br />
                ‘할 수 있다’로.
              </h3>
              <div className="foundation-contrast">
                <div>
                  <span>지식 보유</span>
                  <p>답을 알고 있는가?</p>
                </div>
                <div>
                  <span>역량 발휘</span>
                  <p>처음 보는 질문에도 적절한 근거를 제시하고, 관점을 바꾸어 해결할 수 있는가?</p>
                </div>
              </div>
              <p className="foundation-note">
                맥클리랜드의 연구 관점과 세움 자체 교육 설계는 구분됩니다. 세움의 6대 역량과 단계별 기준은 자체 개발
                중인 교육 기준입니다.
              </p>
            </div>
          </div>
        </section>
        <section className="section section-width" id="system">
          <div className="section-head">
            <h2>
              역량의 정의부터 수업, 평가까지 <br />
              하나의 기준으로 연결합니다.
            </h2>
            <p>추상적으로 잘한다는 말 대신 다음에 할 수 있어야 하는 행동을 교육 목표로 만듭니다.</p>
          </div>
          <div className="system-map">
            <article>
              <h3>무엇을 할 수 있어야 하는가</h3>
              <p>입시·탐구·구술에 필요한 행동을 6대 역량으로 구체화합니다.</p>
              <div className="system-meta">SAI 역량사전</div>
            </article>
            <article>
              <h3>우리 아이는 어디에 있는가</h3>
              <p>질문에 답하고 자료를 판단하는 실제 수행에서 역량별 강점과 보완점을 확인합니다.</p>
              <div className="system-meta">SAI 역량검사</div>
            </article>
            <article>
              <h3>다음에 어떤 행동을 할 것인가</h3>
              <p>탐구·구술 과제와 꼬리질문, 피드백을 통해 현재 수준에서 다음 행동으로 나아갑니다.</p>
              <div className="system-meta">학년별 맞춤 수업</div>
            </article>
            <article>
              <h3>무엇이 달라졌는가</h3>
              <p>수업 관찰, 구술 기록, 재평가를 연결해 변화와 다음 목표를 확인합니다.</p>
              <div className="system-meta">성장 관리</div>
            </article>
          </div>
          <div className="system-bottom">
            <strong>한 번의 평가로 끝나지 않는 교육.</strong>
            <p>
              진단과 수업이 서로 다른 기준으로 움직이지 않도록, 역량사전에서 정의한 행동을 교육 목표와 성장 기록에
              연결합니다.
            </p>
          </div>
        </section>
        <section className="competency-detail-section" id="competencies">
          <div className="section section-width">
            <div className="section-head">
              <h2>
                6대 입시 구술 역량을 <br />
                수업 속 행동으로 바꿉니다.
              </h2>
              <p>한 가지 역량을 선택하면 수업에서 무엇을 훈련하고 어떤 행동을 확인하는지 볼 수 있습니다.</p>
            </div>
            <div className="competency-interactive">
              <div className="method-tabs" role="tablist" aria-label="6대 구술 역량">
                {COMPETENCIES.map((item, i) => (
                  <button
                    key={item.title}
                    id={`comp-${i}`}
                    role="tab"
                    aria-selected={tab === i}
                    aria-controls="comp-panel"
                    tabIndex={tab === i ? 0 : -1}
                    onClick={() => setTab(i)}
                    onKeyDown={onKey}
                  >
                    <span>{TAB_LABELS[i]}</span>
                    {item.title}
                  </button>
                ))}
              </div>
              <div className="comp-panel" id="comp-panel" role="tabpanel" aria-labelledby={`comp-${tab}`} tabIndex={0}>
                <div className="comp-title">
                  <h3>{c.title}</h3>
                  <p>{c.definition}</p>
                </div>
                <div className="comp-detail-grid">
                  <div>
                    <span>어떤 수업을 하는가</span>
                    <p>{c.training}</p>
                  </div>
                  <div>
                    <span>어떤 행동을 확인하는가</span>
                    <p>{c.observe}</p>
                  </div>
                </div>
                <div className="comp-question">
                  <span>질문 예시</span>
                  <strong>{c.question}</strong>
                </div>
              </div>
            </div>
            <div className="method-home-cta">
              <Link className="btn btn-navy" to="/gifted/elements">
                6대 역량 상세보기
              </Link>
            </div>
          </div>
        </section>
        <section className="section section-width" id="behavior">
          <div className="section-head">
            <h2>학년만이 아닌, 역량 수준에 맞춘 교육</h2>
            <p>
              세움은 초·중·고 각 학년에서 L1부터 L6까지의 공통 레벨 체계를 적용하도록 설계하여 아이의 현재 역량과 성장
              방향을 살펴봅니다.
            </p>
          </div>
          <ol className="seum-level-scale" aria-label="SAI 6단계 레벨">
            <li>L1</li>
            <li>L2</li>
            <li>L3</li>
            <li>L4</li>
            <li>L5</li>
            <li>L6</li>
          </ol>
          <div className="seum-level-bottom">
            <p>세부 평가 결과는 개인별 SAI 리포트와 상담을 통해 안내합니다.</p>
            <Link className="btn btn-outlined" to="/gifted/sai">
              SAI 역량검사 안내
            </Link>
          </div>
        </section>
        <section className="lesson-section" id="lesson">
          <div className="section section-width">
            <div className="section-head">
              <h2>
                생각에서 답변이 나오기까지, <br />
                모든 과정을 훈련합니다.
              </h2>
              <p>
                완성된 답변을 알려주는 대신 질문을 해석하고 근거를 찾으며 피드백을 받고 스스로 다시 말하는 연습을
                합니다.
              </p>
            </div>
            <div className="lesson-flow">
              <article>
                <h3>질문 이해</h3>
                <p>무엇을 묻는지 파악</p>
              </article>
              <article>
                <h3>근거 탐구</h3>
                <p>자료와 경험을 비교</p>
              </article>
              <article>
                <h3>생각 구술</h3>
                <p>주장과 이유 설명</p>
              </article>
              <article>
                <h3>꼬리질문</h3>
                <p>다른 조건에서 판단</p>
              </article>
              <article>
                <h3>재답변</h3>
                <p>피드백을 자신의 말로</p>
              </article>
            </div>
            <div className="lesson-example">
              <div className="lesson-context">
                <h3>
                  학급 규칙을 누가 정할 때 <br />더 잘 지킬까요?
                </h3>
                <p>학생은 아래의 가상 자료를 읽고 근거를 들어 자신의 의견을 설명합니다.</p>
                <div
                  className="lesson-chart"
                  role="img"
                  aria-label="가상 자료: 선생님이 정한 반 준수율 60%, 학생 회의로 정한 반 85%"
                >
                  <div>
                    <span>선생님이 정한 반</span>
                    <i style={{ "--w": "60%" }}></i>
                    <b>60%</b>
                  </div>
                  <div>
                    <span>학생 회의로 정한 반</span>
                    <i style={{ "--w": "85%" }}></i>
                    <b>85%</b>
                  </div>
                </div>
                <p className="lesson-chart-note">설명용 가상 데이터 · 실제 조사 결과 아님</p>
              </div>
              <div className="lesson-dialogue">
                <div className="lesson-qa">
                  <span>첫 답변</span>
                  <p>“학생들이 정한 반이 규칙을 더 잘 지켰어요.”</p>
                </div>
                <div className="lesson-qa question">
                  <span>선생님의 꼬리질문</span>
                  <p>“얼마나 차이가 났고, 그 차이가 꼭 규칙을 정한 방식 때문이라고 말할 수 있을까요?”</p>
                </div>
                <div className="lesson-qa refined">
                  <span>피드백 후 다시 말하기</span>
                  <p>
                    “학생들이 정한 반이 25%p 더 잘 지켰어요. 하지만 다른 이유가 있는지 더 확인해야 해요. 두 반의 환경이
                    같은지도 비교해야 합니다.”
                  </p>
                </div>
              </div>
            </div>
            <div className="lesson-outcome">
              <strong>이 수업에서 기르는 힘</strong>
              <span>자료 해석</span>
              <span>근거 판단</span>
              <span>비교·연결</span>
              <span>반론 대응</span>
              <span>자기 수정</span>
            </div>
            <p className="fineprint">
              SAI 역량사전의 학업역량 평가 관점을 적용한 설명용 수업 예시입니다. 실제 검사 문항이나 정답을 공개하는
              페이지가 아닙니다.
            </p>
          </div>
        </section>
        <section className="section section-width" id="record">
          <div className="section-head">
            <h2>
              무엇이 좋아졌는지 <br />
              학부모에게도 설명할 수 있어야 합니다.
            </h2>
            <p>
              단순한 점수 변화보다 역량별로 어떤 행동이 나타났는지, 다음 목표가 무엇인지를 설명하는 성장 관리 체계를
              설계했습니다.
            </p>
          </div>
          <div className="record-layout">
            <div className="record-card">
              <div className="record-top">
                <strong>SAI 성장 기록</strong>
                <span>결과·상담 예시</span>
              </div>
              <div className="record-section">
                <span>현재 레벨 · 의사소통</span>
                <h4>
                  <b>L2</b>
                </h4>
              </div>
              <div className="record-section">
                <span>다음 목표 레벨 · 의사소통</span>
                <h4>
                  <b>L3</b>
                </h4>
              </div>
              <div className="record-section last">
                <span>개인별 성장 관리</span>
                <p>세부 평가와 맞춤 교육 방향은 성장 리포트 및 상담에서 안내합니다.</p>
              </div>
              <small>실제 학생의 검사 결과가 아닌 보고서 구성 예시</small>
            </div>
            <div className="record-steps">
              <article>
                <h3>검사 기록</h3>
                <p>첫 평가를 통해 현재의 강점과 보완점을 찾고, 재평가에서 변화한 수행을 비교합니다.</p>
              </article>
              <article>
                <h3>수업 관찰</h3>
                <p>
                  수업에서 실제로 발휘한 행동을 관찰합니다. 아이가 어떤 질문에 막히고 어떤 피드백을 반영했는지
                  확인합니다.
                </p>
              </article>
              <article>
                <h3>구술 기록</h3>
                <p>녹음·영상 기록을 통해 같은 질문 앞에서 이전과 달라진 설명 방식과 근거의 깊이를 비교합니다.</p>
              </article>
              <div className="record-conclusion">
                검사와 관찰 기록은 다음 수업의 교육 목표를 설정하는 데 활용합니다.
              </div>
            </div>
          </div>
          <p className="fineprint">
            SAI의 레벨 경계, 재검사 방식, 채점 표준화는 시범 검사와 검증을 거쳐 확정될 예정입니다.
          </p>
        </section>
        <section className="method-grade-section">
          <div className="section section-width">
            <div className="section-head">
              <h2>
                초등부터 고등까지, <br />
                같은 역량을 더 깊게 키웁니다.
              </h2>
            </div>
            <div className="method-grade-grid">
              <article>
                <span>초등부 · 초3~초6</span>
                <h3>내 생각을 세우는 힘</h3>
                <p>왜 그렇게 생각하는지 이유를 말하고 읽은 내용과 실제 경험을 연결합니다.</p>
                <Link className="btn btn-outlined" to="/gifted/elementary">
                  초등부 과정 보기
                </Link>
              </article>
              <article>
                <span>중등부 · 중1~중3</span>
                <h3>탐구하고 판단하는 힘</h3>
                <p>스스로 질문을 만들고 자료를 비교·검증하며 탐구의 과정과 결과를 설명합니다.</p>
                <Link className="btn btn-outlined" to="/gifted/middle">
                  중등부 과정 보기
                </Link>
              </article>
              <article>
                <span>고등부 · 고1~고3</span>
                <h3>역량을 말로 증명하는 힘</h3>
                <p>전공과 학업 경험을 연결해 생각을 구조화하고 제시문과 입시 면접에 대비합니다.</p>
                <Link className="btn btn-outlined" to="/gifted/high">
                  고등부 과정 보기
                </Link>
              </article>
            </div>
          </div>
        </section>
        <section className="method-final-cta">
          <div className="section section-width">
            <div>
              <h2>
                미래를 살아갈 아이에게, <br />
                스스로 생각하고 설명하는 힘을.
              </h2>
              <p>아이의 현재 역량과 학년에 맞는 교육 방향을 함께 찾습니다.</p>
            </div>
            <div className="actions">
              <Link className="btn btn-gold" to="/gifted/sai">
                SAI 입시 구술 역량검사
              </Link>
              <Link className="btn btn-ghost" to="/gifted/consultation">
                입학 상담 안내
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
