// 세움영재원 — 세움영재원 (/gifted)
import { Link } from "react-router-dom";

export default function AcademyHome() {
  return (
    <div className="academy">
      <main id="home">
        <section className="hero section-width" aria-labelledby="hero-title">
          <div className="hero-photo"></div>
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <h1 id="hero-title">
              입시 구술도 <br />
              선행이 필요합니다.
            </h1>
            <p className="hero-lead">
              초등부터 대입까지, <br />
              입시가 요구하는 사고력과 말하기의 힘을 미리 기릅니다.
            </p>
            <p className="hero-position">국제중·화산중 등 중학 진학 · 고입 · 대입</p>
            <div className="actions">
              <a className="btn btn-gold" href="#programs">
                학년별 프로그램 보기
              </a>
              <Link className="btn btn-ghost" to="/gifted/sai">
                SAI 역량검사 알아보기
              </Link>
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
        <section className="program-section seum-roadmap" id="programs">
          <div className="section section-width">
            <div className="section-head">
              <h2>
                초등부터 대입까지, <br />한 단계 앞서가는 입시 구술.
              </h2>
              <p>
                입시형 질문을 현재 수준에 맞춰 경험하고, 상위 레벨의 사고와 구술에 도전합니다. 학교가 바뀌어도 구술
                역량과 입시 준비를 이어갈 수 있도록 설계했습니다.
              </p>
            </div>
            <div className="program-grid seum-roadmap-grid">
              <article className="program-card" id="elementary">
                <div className="program-top">
                  <span>초등부 · 초3~초6</span>
                  <strong>역량 형성</strong>
                </div>
                <div className="program-body">
                  <h3>입시 구술의 기초를 선행합니다.</h3>
                  <p className="program-key">입시형 사고 · 스피치 · 구술</p>
                  <p>초등 때부터 입시형 질문을 경험하고 자신의 생각을 근거와 함께 말하는 힘을 기릅니다.</p>
                  <ul className="program-list">
                    <li>사고력·문해력·판단력</li>
                    <li>논리적 말하기·토론·구술</li>
                    <li>청심국제중·화산중 등 진학 구술 준비</li>
                  </ul>
                  <Link className="btn btn-outlined" to="/gifted/elementary">
                    초등부 과정 안내
                  </Link>
                </div>
              </article>
              <article className="program-card" id="middle">
                <div className="program-top middle">
                  <span>중등부 · 중1~중3</span>
                  <strong>역량 활용</strong>
                </div>
                <div className="program-body">
                  <h3>고입 구술의 경쟁력을 키웁니다.</h3>
                  <p className="program-key">입시 구술 · 수행평가 · 고입</p>
                  <p>교과 탐구와 실제 학교생활을 연결하고, 자신의 역량을 논리적인 말하기로 증명하는 힘을 키웁니다.</p>
                  <ul className="program-list">
                    <li>수행평가 대비·탐구·발표</li>
                    <li>개인별 진로 로드맵·학생부 분석</li>
                    <li>고입·자소서·구술면접 컨설팅</li>
                  </ul>
                  <Link className="btn btn-outlined" to="/gifted/middle">
                    중등부 과정 안내
                  </Link>
                </div>
              </article>
              <article className="program-card" id="high">
                <div className="program-top high">
                  <span>고등부 · 고1~고3</span>
                  <strong>역량 증명</strong>
                </div>
                <div className="program-body">
                  <h3>대입 구술을 완성합니다.</h3>
                  <p className="program-key">학생부 · 제시문 구술 · 대입 면접</p>
                  <p>고1부터 3개년 학사일정에 맞춰 진로와 입시를 설계하고 대학별 면접까지 준비합니다.</p>
                  <ul className="program-list">
                    <li>과목 선택·수행평가·전공 심화탐구</li>
                    <li>학생부·수시·정시 대입컨설팅</li>
                    <li>대학별 제시문·전공·실전 면접</li>
                  </ul>
                  <Link className="btn btn-outlined" to="/gifted/high">
                    고등부 과정 안내
                  </Link>
                </div>
              </article>
            </div>
            <p className="fineprint seum-program-note">
              학교별 준비는 지원 학교·전형과 학생의 현재 수준에 맞춰 안내합니다.
            </p>
            <div className="seum-roadmap-continuity">
              <div>
                <strong>입시 때마다 새로운 곳을 찾아 헤매지 않도록.</strong>
                <p>입시 구술 교육과 말하기 훈련, 비커스 연계 가정학습으로 학년별 성장을 이어갑니다.</p>
              </div>
              <Link className="btn btn-navy" to="/gifted/consultation">
                우리 아이의 입학 상담
              </Link>
            </div>
          </div>
        </section>
        <section className="future-section section-width" id="future">
          <div className="future-lead">
            <h2>
              자기 생각을 증명하는 힘은 <br />
              AI 시대에도 필요합니다.
            </h2>
            <p>
              정답을 빠르게 얻을 수 있는 시대일수록, 무엇을 질문하고 어떤 정보를 믿으며 어떻게 행동할지 스스로 결정하는
              힘이 중요합니다.
            </p>
            <p>
              입시 구술을 통해 스스로 질문하고 판단하며 다른 사람을 설득하고 새로운 해결책을 제안하는 힘을 기릅니다.
            </p>
            <strong>입시를 넘어, 자신의 삶과 공동체를 이끄는 리더로.</strong>
          </div>
          <div className="future-powers">
            <article>
              <h3>질문하는 힘</h3>
              <p>당연해 보이는 것에도 호기심을 갖고 질문하기.</p>
            </article>
            <article>
              <h3>생각하는 힘</h3>
              <p>지식과 경험을 연결해 자신만의 관점 만들기.</p>
            </article>
            <article>
              <h3>판단하는 힘</h3>
              <p>정보의 근거를 따지고, AI의 답변도 스스로 검증하기.</p>
            </article>
            <article>
              <h3>표현하는 힘</h3>
              <p>내 생각을 상대가 이해할 수 있도록 말하고 소통하기.</p>
            </article>
            <article>
              <h3>제안·실행하는 힘</h3>
              <p>새로운 해결책을 제시하고 함께 실천하기.</p>
            </article>
          </div>
        </section>
        <section className="section section-width parent-section" id="why">
          <div className="section-head centered">
            <h2>
              공부는 잘하는데, <br />왜 설명하라고 하면 어려워할까요?
            </h2>
            <p>지식을 아는 것과 자신의 생각을 근거로 설명하는 것은 다릅니다.</p>
          </div>
          <div className="parent-grid">
            <article>
              <span className="quote-icon">“</span>
              <h3>
                책은 많이 읽는데 <br />
                자기 생각을 말하지 못해요.
              </h3>
              <p>읽은 내용을 이해하고 해석해 자신의 언어로 표현하는 힘.</p>
            </article>
            <article>
              <span className="quote-icon">“</span>
              <h3>
                정답은 잘 맞히는데 <br />왜 그런지 설명하지 못해요.
              </h3>
              <p>판단의 이유를 찾고 경험과 자료를 근거로 말하는 힘.</p>
            </article>
            <article>
              <span className="quote-icon">“</span>
              <h3>
                예상하지 못한 질문을 <br />
                받으면 말문이 막혀요.
              </h3>
              <p>새로운 질문에도 스스로 생각하고 답변을 구성하는 힘.</p>
            </article>
            <article>
              <span className="quote-icon">“</span>
              <h3>
                활동은 많이 했는데 <br />
                무엇을 배웠는지 정리하지 못해요.
              </h3>
              <p>자신의 탐구와 경험을 의미 있는 이야기로 연결하는 힘.</p>
            </article>
          </div>
          <div className="parent-conclusion">
            <p>
              수학과 영어를 미리 배우듯이, <br />
              입시 구술 역량도 미리 기를 수 있습니다.
            </p>
            <strong>
              면접 직전에 답변을 외우는 대신, <br />
              초등부터 생각을 말로 증명하는 힘을 키웁니다.
            </strong>
          </div>
        </section>
        <section className="example-section" id="difference">
          <div className="section section-width">
            <div className="section-head">
              <h2>
                같은 꿈을 말해도, <br />
                답변의 깊이는 다릅니다.
              </h2>
              <p>단순히 꿈을 말하는 것에서 나아가, 관심을 탐구와 실제 행동으로 연결하는 힘을 기릅니다.</p>
            </div>
            <div className="question-box">
              <span>구술 질문 예시 · 법학</span>
              <h3>변호사가 되고 싶은 이유는 무엇인가요? 법에 관심을 갖고 어떤 경험을 했나요?</h3>
            </div>
            <div className="comparison">
              <article className="comparison-card before">
                <span className="example-label">관심을 말하는 답변</span>
                <blockquote>
                  “법에 관심이 있어요. 동생이 산 장난감이 고장 났는데 가게에서 환불을 안 해 줘서 억울했어요. 그 뒤로 법
                  유튜브를 많이 봤어요.”
                </blockquote>
                <div className="answer-elements">
                  <span>관심 분야</span>
                  <span>관심 계기</span>
                </div>
                <p>관심이 생긴 계기는 말했지만, 직접 탐구한 내용이나 행동은 아직 구체적이지 않습니다.</p>
              </article>
              <div className="comparison-arrow" aria-hidden="true">
                →
              </div>
              <article className="comparison-card after">
                <span className="example-label">탐구로 연결한 답변</span>
                <blockquote>
                  “동생의 장난감 환불 문제로 소비자원 사이트에서 제품에 하자가 있을 때의 교환·환불 기준을 찾아봤어요.
                  가게에 편지를 써 보냈더니 일주일 만에 환불받았어요. 학교 모의재판에서는 변호인을 맡았어요.”
                </blockquote>
                <div className="answer-elements">
                  <span>직접 탐구</span>
                  <span>문제 해결</span>
                  <span>진로 연계</span>
                </div>
                <p>관심에 그치지 않고 직접 조사한 지식을 생활 속 문제 해결과 진로 경험으로 연결합니다.</p>
              </article>
            </div>
            <div className="followup">
              <div>
                <strong>여기에서 끝나지 않습니다.</strong>
                <p>“그 경험을 통해 법이 어떤 역할을 한다고 생각했나요?”</p>
              </div>
              <div>
                꼬리질문을 통해 경험에서 무엇을 배웠는지, 그 배움이 다음 탐구로 어떻게 이어지는지 설명하도록 합니다.
              </div>
            </div>
            <p className="fineprint">
              교육 방향을 보여주기 위해 재구성한 가상의 초등 고학년 답변 예시입니다. 실제 학생의 전후 성과가 아닙니다.
            </p>
          </div>
        </section>
        <section className="section section-width" id="cases">
          <div className="section-head">
            <h2>실제 입시 현장에서 쌓아온 경험</h2>
            <p>지원 이유부터 탐구의 깊이, 질문 앞에서 자신을 설명하는 과정까지 지도해 왔습니다.</p>
          </div>
          <div className="case-grid">
            <article className="case-card">
              <img
                src="/academy/assets/cheongshim.jpg"
                alt="세움스피치 2027학년도 청심국제중학교 합격 카드"
                loading="lazy"
              />
              <div className="case-copy">
                <span className="case-tag">2027학년도 · 국제중</span>
                <h3>청심국제중학교 합격</h3>
                <p>자기소개서 방향을 설정하고, 지원 이유와 면접 답변·목소리 훈련을 병행했습니다.</p>
              </div>
            </article>
            <article className="case-card">
              <img
                src="/academy/assets/myungduk.jpg"
                alt="세움스피치 2027학년도 명덕외국어고등학교 합격 카드"
                loading="lazy"
              />
              <div className="case-copy">
                <span className="case-tag">2027학년도 · 외고</span>
                <h3>명덕외국어고등학교 합격</h3>
                <p>
                  나열식 자기소개서를 지원 학교의 평가 방향에 맞게 재구성하고, 탐구의 깊이와 진로 포부를 구체화했습니다.
                </p>
              </div>
            </article>
            <article className="case-card case-text">
              <div className="case-text-top">
                <span>대입 합격</span>
                <strong>고려대학교</strong>
                <span>약학과</span>
              </div>
              <div className="case-copy">
                <span className="case-tag">2026학년도 · 대학</span>
                <h3>고려대학교 약학과 합격</h3>
                <p>세움스피치의 2026학년도 대입 합격 사례입니다.</p>
              </div>
            </article>
          </div>
          <p className="fineprint">
            세움스피치의 기존 입시 코칭 합격 사례입니다. 영재원 정규과정이나 SAI 검사의 성과를 의미하지 않습니다.
          </p>
          <div className="proof-strip" id="about">
            <div>
              <b>
                2019<span>년부터</span>
              </b>
              <p>스피치 교육 경험</p>
            </div>
            <div>
              <b>
                4,000<span>명+</span>
              </b>
              <p>김지윤 대표 스피치·면접 코칭</p>
            </div>
            <div>
              <b>
                25만<span>개</span>
              </b>
              <p>입시 면접·논술 문항 데이터</p>
            </div>
            <div>
              <b>
                2<span>건</span>
              </b>
              <p>교육 관련 등록 특허</p>
            </div>
          </div>
        </section>
        <section className="method-section" id="method">
          <div className="section section-width method-layout">
            <div className="method-intro">
              <h2>
                지능이 아니라, <br />
                실제로 발휘하는 역량을 봅니다.
              </h2>
              <p>
                1973년 심리학자 데이비드 맥클리랜드는 지능검사 점수만으로 실제 성과를 판단하는 관점에 의문을
                제기했습니다. 성과를 만들어 내는 데 필요한 능력을 실제 수행과 행동에 비추어 평가하자고 제안했습니다.
              </p>
              <p>
                세움은 이 행동 기반 역량 접근을 교육 설계의 참조점으로 삼아, 면접과 구술에서 아이가 직접 보여주는 행동을
                중심으로 성장 기준을 설계합니다.
              </p>
              <a className="research-link" href="https://doi.org/10.1037/h0034092" target="_blank" rel="noopener">
                연구 근거: David C. McClelland (1973)
              </a>
              <div className="method-home-cta">
                <Link className="btn btn-navy" to="/gifted/method">
                  세움 교육법 자세히 보기
                </Link>
              </div>
            </div>
            <div className="method-panel">
              <div className="method-stage">
                <strong>무엇을 알고 있는가</strong>
                <p>지식, 개념, 경험을 갖추는 출발점</p>
              </div>
              <div className="method-stage">
                <strong>어떻게 생각하는가</strong>
                <p>질문을 해석하고 근거를 판단하는 과정</p>
              </div>
              <div className="method-stage">
                <strong>실제로 어떻게 보여주는가</strong>
                <p>자신의 언어로 설명하고 새로운 질문에 답하는 수행</p>
              </div>
              <div className="method-final">말하기를 통해 드러나는 입시 구술 역량</div>
            </div>
          </div>
        </section>
        <section className="section section-width" id="elements">
          <div className="section-head centered">
            <h2>세움이 기르는 6대 입시 구술 역량</h2>
            <p>입시 평가에서 중요하게 다루는 요소를 참고해, 세움의 자체 역량 기준으로 구성했습니다.</p>
          </div>
          <div className="competency-grid">
            <article>
              <h3>전공적합성</h3>
              <p>관심 분야를 탐색하고 스스로 지식과 경험을 쌓는 힘</p>
              <small>관심의 구체성 · 탐구 행동 · 분야 이해</small>
            </article>
            <article>
              <h3>공동체역량</h3>
              <p>함께 일하고 의견을 조율하며 공동체에 기여하는 힘</p>
              <small>협업 · 갈등 해결 · 리더십 · 배려</small>
            </article>
            <article>
              <h3>발전가능성</h3>
              <p>실패와 피드백을 바탕으로 스스로 변화하고 도전하는 힘</p>
              <small>피드백 수용 · 자기주도 · 도전</small>
            </article>
            <article>
              <h3>의사소통</h3>
              <p>질문을 정확히 이해하고 상대가 알아듣도록 전달하는 힘</p>
              <small>질문 이해 · 전달 · 맞춤 설명 · 주고받기</small>
            </article>
            <article>
              <h3>창의력</h3>
              <p>문제를 다르게 바라보고 대안을 찾아 실제로 실행하는 힘</p>
              <small>문제 발견 · 대안 · 실천 · 결과 확인</small>
            </article>
            <article>
              <h3>학업역량</h3>
              <p>글과 자료를 정확히 읽고, 근거를 따지고 새 상황에 적용하는 힘</p>
              <small>핵심 파악 · 비교 · 자료 판단 · 적용</small>
            </article>
          </div>
          <div className="elements-bottom">
            <strong>AI 시대에 더 필요한 힘, 근거를 판단하는 능력.</strong>
            <p>AI가 제시한 답변도 그대로 받아들이지 않고 다른 자료와 비교하고 검증하는 훈련을 학업역량에 포함합니다.</p>
            <Link className="btn btn-navy" to="/gifted/elements">
              세움 엘레멘츠 자세히 보기
            </Link>
          </div>
        </section>
        <section className="levels-section" id="levels">
          <div className="section section-width">
            <div className="section-head">
              <h2>우리 아이의 현재 레벨은?</h2>
              <p>
                학년별 L1~L6 체계로 여섯 가지 핵심 역량의 현재 수준을 확인하고, 아이에게 필요한 교육 방향을 안내합니다.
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
              <p>개인별 세부 결과와 성장 방향은 검사 리포트 및 상담을 통해 안내합니다.</p>
              <Link className="btn btn-navy" to="/gifted/sai">
                SAI 역량검사 알아보기
              </Link>
            </div>
          </div>
        </section>
        <section className="section section-width" id="growth">
          <div className="section-head centered">
            <h2>
              잘하고 있다는 말 대신, <br />
              무엇이 달라졌는지를 보여드립니다.
            </h2>
            <p>검사와 수업, 구술 기록을 하나로 연결하는 성장 관리 체계를 설계하고 있습니다.</p>
          </div>
          <div className="growth-grid">
            <article className="growth-card">
              <div className="growth-art report-art">
                <div className="mini-report">
                  <b>SAI</b>
                  <div className="mini-line"></div>
                  <small>역량별 결과</small>
                  <i style={{ "--w": "64%" }}></i>
                  <i style={{ "--w": "86%" }}></i>
                  <i style={{ "--w": "75%" }}></i>
                  <i style={{ "--w": "53%" }}></i>
                  <i style={{ "--w": "75%" }}></i>
                  <i style={{ "--w": "65%" }}></i>
                </div>
                <span>역량 프로파일 예시</span>
              </div>
              <div className="growth-copy">
                <h3>SAI 역량검사</h3>
                <p>첫 검사와 재검사로 역량별 변화와 다음 교육 목표를 확인합니다.</p>
              </div>
            </article>
            <article className="growth-card">
              <div className="growth-art observation-art">
                <div className="obs-sheet">
                  <b>수업 관찰 카드</b>
                  <div>
                    <span>✓</span> 수업 활동 기록
                  </div>
                  <div>
                    <span>✓</span> 참여 및 피드백
                  </div>
                  <div>
                    <span>✓</span> 개인별 성장 기록
                  </div>
                  <div>
                    <span>✓</span> 다음 수업 목표
                  </div>
                </div>
                <span>관찰 항목 예시</span>
              </div>
              <div className="growth-copy">
                <h3>수업 관찰 기록</h3>
                <p>어떤 행동이 달라지고 있는지, 매 수업에서 확인할 구체적인 관찰 기준을 활용합니다.</p>
              </div>
            </article>
            <article className="growth-card">
              <div className="growth-art video-art">
                <div className="video-mini">
                  <span>교육 초기</span>
                  <b>▶</b>
                  <i></i>
                </div>
                <div className="video-mini">
                  <span>교육 이후</span>
                  <b>▶</b>
                  <i></i>
                </div>
                <span>구술 기록 비교 예시</span>
              </div>
              <div className="growth-copy">
                <h3>구술 영상 포트폴리오</h3>
                <p>같은 질문에 대한 초기와 이후의 답변을 기록해 표현의 변화를 비교합니다.</p>
              </div>
            </article>
          </div>
          <div className="growth-footer">
            <p>
              <b>진단</b>으로 출발점을 찾고 <b>수업</b>에서 행동을 훈련하며 <b>기록</b>으로 성장을 확인합니다.
            </p>
            <Link className="btn btn-outlined" to="/gifted/sai">
              SAI 역량검사 알아보기
            </Link>
          </div>
        </section>
        <section className="section section-width team-section" id="team">
          <div className="section-head">
            <h2>입시와 말하기를 이해하는 전문 교육진</h2>
          </div>
          <div className="team-layout">
            <div className="team-photo">
              <img src="/academy/assets/director.jpg" alt="김지윤 세움스피치 대표" loading="lazy" />
            </div>
            <div className="director-copy">
              <h3>
                김지윤 <span>대표</span>
              </h3>
              <p className="director-sub">세움러닝 · 세움영재원</p>
              <ul className="credentials">
                <li>공영방송 아나운서 출신</li>
                <li>경희대학교 언론정보대학원 석사</li>
                <li>前 EBS 『생생말틀 중국어』 기획팀장</li>
                <li>4,000명 이상의 스피치·면접 코칭 경험</li>
                <li>자체 AI 진로·입시 교육 플랫폼 비커스(BKURS) 개발</li>
                <li>『우아한 대화법』 저자</li>
              </ul>
              <div className="teacher-box">
                <h4>전문 강사진과 공통 교육 기준</h4>
                <p>
                  전직 입학사정관과 전·현직 아나운서 출신 등 세움의 전문 교육진이 함께합니다. 입학 평가에 대한 전문성과
                  구술 교육 경험을 바탕으로 공통의 역량 기준과 수업 체계를 만들어 갑니다.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="sai-section" id="sai">
          <div className="section section-width sai-content">
            <div>
              <h2>
                우리 아이의 구술 역량, <br />
                출발점부터 확인하세요.
              </h2>
              <p>
                실제 말하기와 글쓰기, 자료 분석 및 꼬리질문을 통해 아이의 역량을 살피고, 어떤 능력부터 성장시켜 나가야
                할지 안내하는 검사입니다.
              </p>
              <Link className="btn btn-gold" to="/gifted/sai">
                SAI 입시 구술 역량검사 안내
              </Link>
            </div>
            <div className="sai-facts">
              <article>
                <b>
                  6<span>대</span>
                </b>
                <div>
                  <strong>평가 역량</strong>
                  <p>전공적합성부터 학업역량까지</p>
                </div>
              </article>
              <article>
                <b>
                  6<span>단계</span>
                </b>
                <div>
                  <strong>행동 기준</strong>
                  <p>L1~L6 구술 역량 수준</p>
                </div>
              </article>
              <article>
                <b>1:1</b>
                <div>
                  <strong>결과 해석 상담</strong>
                  <p>강점 · 보완점 · 다음 성장 목표 안내</p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="section section-width" id="admissions">
          <div className="section-head centered">
            <h2>
              우리 아이에게 맞는 출발점을 <br />
              함께 찾아보세요.
            </h2>
            <p>학년과 목표에 따라 교육 과정 및 입학 상담을 안내합니다.</p>
          </div>
          <div className="admission-grid">
            <article id="consult-info">
              <h3>1:1 입학 상담</h3>
              <p>아이의 학년과 현재 고민을 듣고, 필요한 역량과 적합한 교육 방향을 함께 살펴봅니다.</p>
              <Link className="textlink" to="/gifted/consultation">
                1:1 입학 상담 안내
              </Link>
            </article>
            <article id="center-info">
              <h3>센터 안내</h3>
              <p>마포 대흥역, 마포세무서 옆 우리빌딩 5층(1층 GS25). 새 센터에서 만나 뵐 준비를 하고 있습니다.</p>
              <Link className="textlink" to="/gifted/center">
                센터 안내
              </Link>
            </article>
            <article id="briefing-info">
              <h3>입시 구술 설명회</h3>
              <p>AI 시대에 필요한 역량과 초·중·고 학년별 구술·입시 준비 전략을 확인해 보세요.</p>
              <Link className="textlink" to="/gifted/briefing">
                설명회 안내
              </Link>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
