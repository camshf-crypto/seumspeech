// 세움영재원 — SEUM Elements (/gifted/elements)
import { Link } from "react-router-dom";

export default function AcademyElements() {
  return (
    <div className="academy method-page elements-page">
      <main>
        <section className="method-hero elements-hero section-width">
          <div className="method-hero-copy">
            <h1>
              AI가 정답을 <br />
              알려주는 시대,
              <br />
              <em>
                우리는 어떤 아이를 <br />
                키워야 할까요?
              </em>
            </h1>
            <p>
              좋은 성적만으로는 설명할 수 없는 경쟁력. 스스로 질문하고, 근거를 판단하고, 자신의 생각으로 사람을 설득하며
              세상을 바꾸는 힘입니다.
            </p>
            <p className="hero-method-def">
              세움은 입시를 준비하는 동시에 <br />
              미래를 주도할 인재를 기릅니다.
            </p>
            <div className="actions">
              <a className="btn btn-navy" href="#six">
                우리 아이가 기를 6가지 힘
              </a>
              <a className="btn btn-outlined" href="#growth-system">
                성장 관리 보기
              </a>
            </div>
          </div>
          <div className="element-hero-visual">
            <img src="/academy/assets/middle-classroom.jpg" alt="자료를 읽고 의견을 나누는 학생들의 수업 연출 이미지" />
            <div className="element-hero-overlay">
              <p>
                지식을 많이 아는 아이에서, <br />
                지식을 활용해 세상을 이끄는 아이로.
              </p>
            </div>
          </div>
        </section>
        <section className="element-manifest">
          <div className="section section-width element-manifest-layout">
            <div>
              <h2>
                12년의 공부 끝에 <br />
                우리 아이에게 무엇이 <br />
                남아 있어야 할까요?
              </h2>
              <p>
                시험이 끝나면 잊어버리는 지식만이 아니라, 새로운 문제 앞에서 자기 생각을 만들고 스스로 배우고 행동하는
                능력입니다.
              </p>
            </div>
            <div className="element-manifest-right parent-wishes">
              <p>
                <strong>스스로 생각하는 아이</strong>
                <span>정답을 외우지 않고 왜 그런지 설명합니다.</span>
              </p>
              <p>
                <strong>자기 길을 찾는 아이</strong>
                <span>남들이 정한 목표가 아니라 자신의 관심을 탐구합니다.</span>
              </p>
              <p>
                <strong>사회에서 인정받는 아이</strong>
                <span>다른 사람을 이해하고 의견을 조율하며 함께 해결합니다.</span>
              </p>
              <p>
                <strong>새로운 시대를 여는 아이</strong>
                <span>AI의 답을 활용하고 검증하며 더 나은 해법을 제안합니다.</span>
              </p>
            </div>
          </div>
        </section>
        <section className="section section-width element-comparison" id="difference">
          <div className="section-head">
            <h2>
              지식이 쌓이는 수업을 넘어, <br />
              지식을 꺼내 쓸 수 있는 수업으로.
            </h2>
            <p>
              책 읽기, 발표, 탐구 활동 그 자체가 목적이 아닙니다. 배운 것을 자신의 판단과 행동으로 연결하는 것이
              목표입니다.
            </p>
          </div>
          <div className="element-compare-table" role="table" aria-label="학습 방향 비교">
            <div className="compare-head" role="row">
              <div role="columnheader">학습 활동</div>
              <div role="columnheader">활동 자체에 머무를 때</div>
              <div role="columnheader">세움 엘레멘츠의 교육 방향</div>
            </div>
            <div className="compare-row" role="row">
              <h3 role="cell">독서·교과 학습</h3>
              <p role="cell">내용을 이해하고 요약하기</p>
              <strong role="cell">배운 내용을 비교하고 자신의 관점 만들기</strong>
            </div>
            <div className="compare-row" role="row">
              <h3 role="cell">발표·스피치</h3>
              <p role="cell">준비한 원고를 자연스럽게 발표하기</p>
              <strong role="cell">낯선 질문에도 논리적으로 답하고 근거 설명하기</strong>
            </div>
            <div className="compare-row" role="row">
              <h3 role="cell">탐구 활동</h3>
              <p role="cell">주어진 주제에 맞춰 자료 조사하기</p>
              <strong role="cell">스스로 질문하고 대안을 찾아 결과 검증하기</strong>
            </div>
            <div className="compare-row" role="row">
              <h3 role="cell">AI 활용</h3>
              <p role="cell">AI를 이용해 과제 완성하기</p>
              <strong role="cell">AI 답의 오류와 한계를 판단하고 자기 결론 세우기</strong>
            </div>
            <div className="compare-row" role="row">
              <h3 role="cell">학년별 학습</h3>
              <p role="cell">해당 학년의 과제 해결하기</p>
              <strong role="cell">초등부터 대입까지 성장 목표를 연결하기</strong>
            </div>
          </div>
          <div className="comparison-callout">
            <strong>
              수업 시간에 무엇을 했느냐보다 <br />
              수업 이후 무엇을 할 수 있게 되었느냐를 봅니다.
            </strong>
            <Link className="btn btn-navy" to="/gifted/method">
              세움 교육법
            </Link>
          </div>
        </section>
        <section className="element-six-band" id="six">
          <div className="section section-width">
            <div className="section-head centered">
              <h2>
                우리 아이가 갖춰야 할 <br />
                여섯 가지 경쟁력
              </h2>
              <p>미래의 삶에서도 활용할 수 있고, 학교와 입시에서도 자신의 경험으로 보여줄 수 있는 힘입니다.</p>
            </div>
            <div className="future-unit-grid">
              <article className="future-unit" id="career">
                <div className="future-unit-head">
                  <span>전공적합성 · 진로역량</span>
                  <h3>자기만의 길을 발견하는 아이</h3>
                </div>
                <div className="future-unit-inner">
                  <div className="future-after">
                    <span>세움의 교육 목표</span>
                    <strong>관심의 이유를 설명하고, 궁금한 분야를 직접 탐구하는 아이.</strong>
                  </div>
                  <div className="future-unit-line">
                    <span>수업</span>
                    <p>관심 분야 질문 만들기 · 탐구 기록</p>
                  </div>
                  <div className="future-unit-line">
                    <span>입시 연결</span>
                    <p>진로 지원동기 · 전공 탐구</p>
                  </div>
                </div>
              </article>
              <article className="future-unit" id="community">
                <div className="future-unit-head">
                  <span>공동체역량</span>
                  <h3>어디서든 사람을 이끄는 아이</h3>
                </div>
                <div className="future-unit-inner">
                  <div className="future-after">
                    <span>세움의 교육 목표</span>
                    <strong>다른 의견을 듣고, 서로의 역할을 조율해 함께 해결책을 찾는 아이.</strong>
                  </div>
                  <div className="future-unit-line">
                    <span>수업</span>
                    <p>팀 토의 · 역할 수행 · 갈등 상황 구술</p>
                  </div>
                  <div className="future-unit-line">
                    <span>입시 연결</span>
                    <p>협업 수행평가 · 인성 면접</p>
                  </div>
                </div>
              </article>
              <article className="future-unit" id="growth">
                <div className="future-unit-head">
                  <span>발전가능성</span>
                  <h3>시키지 않아도 성장하는 아이</h3>
                </div>
                <div className="future-unit-inner">
                  <div className="future-after">
                    <span>세움의 교육 목표</span>
                    <strong>실패의 원인을 찾아 다음 방법을 정하고, 피드백을 자신의 행동에 반영하는 아이.</strong>
                  </div>
                  <div className="future-unit-line">
                    <span>수업</span>
                    <p>자기 점검 · 피드백 후 재답변</p>
                  </div>
                  <div className="future-unit-line">
                    <span>입시 연결</span>
                    <p>자기주도학습 · 성장 경험</p>
                  </div>
                </div>
              </article>
              <article className="future-unit" id="communication">
                <div className="future-unit-head">
                  <span>의사소통</span>
                  <h3>자신의 생각을 설득력 있게 전하는 아이</h3>
                </div>
                <div className="future-unit-inner">
                  <div className="future-after">
                    <span>세움의 교육 목표</span>
                    <strong>낯선 질문에도 결론과 근거를 연결하고, 상대가 이해하도록 설명하는 아이.</strong>
                  </div>
                  <div className="future-unit-line">
                    <span>수업</span>
                    <p>즉석 구술 · 꼬리질문 · 발표</p>
                  </div>
                  <div className="future-unit-line">
                    <span>입시 연결</span>
                    <p>발표 수행평가 · 구술면접</p>
                  </div>
                </div>
              </article>
              <article className="future-unit" id="creative">
                <div className="future-unit-head">
                  <span>창의력</span>
                  <h3>남들과 다른 해법을 제안하는 아이</h3>
                </div>
                <div className="future-unit-inner">
                  <div className="future-after">
                    <span>세움의 교육 목표</span>
                    <strong>당연하게 여겼던 문제를 발견하고 여러 대안을 비교해 실제로 실천해 보는 아이.</strong>
                  </div>
                  <div className="future-unit-line">
                    <span>수업</span>
                    <p>문제 재정의 · 대안 설계 · 탐구 프로젝트</p>
                  </div>
                  <div className="future-unit-line">
                    <span>입시 연결</span>
                    <p>창의적 탐구 · 문제 해결형 발표</p>
                  </div>
                </div>
              </article>
              <article className="future-unit" id="academic">
                <div className="future-unit-head">
                  <span>학업역량 · 제시문 사고력</span>
                  <h3>정보를 스스로 판단하는 아이</h3>
                </div>
                <div className="future-unit-inner">
                  <div className="future-after">
                    <span>세움의 교육 목표</span>
                    <strong>자료와 주장의 근거를 따지고, 새로운 상황에 배운 것을 적용하는 아이.</strong>
                  </div>
                  <div className="future-unit-line">
                    <span>수업</span>
                    <p>기사·표·그래프 분석 · AI 답 검증</p>
                  </div>
                  <div className="future-unit-line">
                    <span>입시 연결</span>
                    <p>교과 탐구 · 제시문 면접</p>
                  </div>
                </div>
              </article>
            </div>
            <p className="fineprint">
              교육 목표는 세움 SAI 역량사전을 바탕으로 구성한 예시입니다. 학생별 수준과 교육 과정에 따라 목표는
              달라집니다.
            </p>
          </div>
        </section>
        <section className="section section-width" id="ai-practice">
          <div className="section-head">
            <h2>
              같은 AI를 사용해도, <br />
              생각의 깊이는 달라질 수 있습니다.
            </h2>
            <p>매끄러운 답안을 만드는 것에서 끝나지 않고, 자신의 결론을 뒷받침하는 힘을 연습합니다.</p>
          </div>
          <div className="element-lesson">
            <div className="element-lesson-image">
              <img
                src="/academy/assets/elementary-classroom.jpg"
                loading="lazy"
                alt="학생이 자료를 읽고 생각을 발표하는 수업 연출 이미지"
              />
            </div>
            <div className="element-lesson-content">
              <h3>
                수업 질문: 학교에서 휴대전화를 <br />
                전면 금지하는 것이 좋을까요?
              </h3>
              <div className="element-ai-answer">
                <span>AI 답변 예시</span>
                <p>“휴대전화를 금지하면 학생들의 집중력이 높아지므로 전면 금지가 좋습니다.”</p>
              </div>
              <div className="element-student">
                <span>세움의 꼬리질문</span>
                <ul>
                  <li>집중력이 높아졌다는 근거는 무엇인가요?</li>
                  <li>학습에 필요한 휴대전화 사용은 어떻게 할까요?</li>
                  <li>전면 금지보다 나은 대안은 없을까요?</li>
                </ul>
              </div>
              <div className="element-ai-refined">
                <span>자기 판단으로 다시 말하기 · 예시</span>
                <p>
                  “전면 금지의 효과는 자료를 더 확인해야 한다고 생각합니다. 수업 시간에는 사용을 제한하되 학습 목적의
                  사용은 허용하고, 집중도 변화를 비교해 보는 방법을 제안합니다.”
                </p>
              </div>
            </div>
          </div>
          <div className="element-lesson-bottom">
            <strong>답변 하나를 완성하는 것이 목표가 아닙니다.</strong>
            <p>근거를 검증하고, 다른 관점을 고려하며, 자신의 결론을 말하는 과정을 훈련합니다.</p>
          </div>
          <p className="fineprint">실제 AI 응답이나 학생 성과가 아닌 교육용 가상 예시입니다.</p>
        </section>
        <section className="growth-system-band" id="growth-system">
          <div className="section section-width">
            <div className="section-head">
              <h2>
                수업에 그치지 않고, <br />
                아이의 성장을 체계적으로 관리합니다.
              </h2>
              <p>
                수업을 많이 듣는 것보다 아이가 어떤 역량에서 출발하여, 무엇을 연습하고, 다음에는 어떤 행동을 할 수
                있어야 하는지 분명해야 합니다.
              </p>
            </div>
            <div className="growth-system-grid">
              <article>
                <span className="process-label">입학 · 출발점</span>
                <h3>SAI 역량검사</h3>
                <p>아이의 현재 강점과 보완할 역량을 살펴보고 우선 교육 목표를 정합니다.</p>
                <div className="process-deliverable">역량 프로파일 · 개인 목표</div>
              </article>
              <article>
                <span className="process-label">정규 교육 · 실행</span>
                <h3>6대 역량 중심 수업</h3>
                <p>학년별 교과 탐구와 구술 훈련, 자료 검증, 토론 과제로 다음 목표를 연습합니다.</p>
                <div className="process-deliverable">탐구 기록 · 구술 활동</div>
              </article>
              <article>
                <span className="process-label">수업 · 피드백</span>
                <h3>행동과 구술 기록</h3>
                <p>질문 이해, 근거 제시, 실제 경험, 꼬리질문에 대한 답변을 관찰합니다.</p>
                <div className="process-deliverable">수업 관찰 · 구술 기록</div>
              </article>
              <article>
                <span className="process-label">성장 확인 · 다음 목표</span>
                <h3>개인 성장 리포트</h3>
                <p>현재 수행과 다음 단계의 차이를 확인하고 이후 교육 목표를 설정하도록 설계합니다.</p>
                <div className="process-deliverable">변화 기록 · 다음 목표</div>
              </article>
            </div>
            <div className="growth-demo">
              <div className="growth-demo-copy">
                <h3>
                  “말하기가 좋아졌어요”보다 <br />
                  무엇이 좋아졌는지 명확하게.
                </h3>
                <p>
                  몇 점이 올랐는지만으로는 아이의 성장을 충분히 설명하기 어렵습니다. 세움은 자기 생각을 근거와 함께 말할
                  수 있는지, 질문에 맞춰 답변을 고칠 수 있는지처럼 실제 행동을 기준으로 다음 수업을 설계합니다.
                </p>
                <Link className="btn btn-outlined" to="/gifted/sai">
                  SAI 역량검사 안내
                </Link>
              </div>
              <div className="growth-report">
                <div className="report-heading">
                  <div>
                    <h3>개인별 역량 성장 기록</h3>
                  </div>
                  <span className="sample-mark">리포트 예시</span>
                </div>
                <div className="report-competency">
                  <span>교육 목표 예시 · 의사소통</span>
                  <div className="report-lv">
                    <div>
                      <b>L2</b>
                      <span>현재 수행 예시</span>
                    </div>
                    <div className="report-lv-rule"></div>
                    <div>
                      <b>L3</b>
                      <span>다음 목표 예시</span>
                    </div>
                  </div>
                </div>
                <div className="report-observe">
                  <strong>개인별 결과 해석 및 교육 방향</strong>
                  <p>세부 결과와 다음 교육 목표는 개인 성장 리포트에서 안내합니다.</p>
                </div>
                <div className="report-note">실제 학생의 결과가 아닌 성장 관리 양식 예시</div>
              </div>
            </div>
            <div className="year-goals">
              <div className="year-intro">
                <h3>
                  꾸준히 배우며, <br />더 깊게 생각하는 학생으로.
                </h3>
              </div>
              <div>
                <span>초기 · 출발점</span>
                <strong>내 생각을 말하기</strong>
                <p>질문 의도를 파악하고 이유를 한 가지 이상 설명하기.</p>
              </div>
              <div>
                <span>중기 · 연결</span>
                <strong>근거를 찾아 설명하기</strong>
                <p>책, 자료, 경험을 연결하고 새로운 질문에도 답하기.</p>
              </div>
              <div>
                <span>이후 · 적용</span>
                <strong>탐구하고 제안하기</strong>
                <p>스스로 질문을 만들고 해결 방법을 제안하며 결과를 돌아보기.</p>
              </div>
            </div>
            <p className="fineprint">
              성장 관리 체계는 SAI 역량사전과 교육 설계에 근거한 구성입니다. 실제 검사·리포트의 운영 주기와 검사 규준,
              채점 기준은 시범 운영 및 검증을 거쳐 확정되며, 특정 기간 내 레벨 상승이나 입시 결과를 보장하지 않습니다.
            </p>
          </div>
        </section>
        <section className="element-grade-band">
          <div className="section section-width">
            <div className="section-head">
              <h2>
                입시 때만 찾는 학원이 아닌, <br />
                입시를 향해 함께 성장하는 교육기관.
              </h2>
              <p>초등의 질문과 사고력은 중등의 수행평가·탐구로, 고등의 진로·학생부 및 대입 구술로 이어집니다.</p>
            </div>
            <div className="element-path">
              <article>
                <span>초등부 · 역량 형성</span>
                <h3>생각을 세우는 아이</h3>
                <p>질문하기, 이유 설명하기, 생활 속 탐구, 친구들과 의견 나누기</p>
                <Link className="btn btn-outlined" to="/gifted/elementary">
                  초등부 프로그램
                </Link>
              </article>
              <article>
                <span>중등부 · 역량 활용</span>
                <h3>경쟁력을 키우는 학생</h3>
                <p>수행평가, 교과 탐구, 진로 로드맵, 고입 구술 및 면접 준비</p>
                <Link className="btn btn-outlined" to="/gifted/middle">
                  중등부 프로그램
                </Link>
              </article>
              <article>
                <span>고등부 · 역량 증명</span>
                <h3>자신의 가치를 증명하는 인재</h3>
                <p>전공 탐구, 학생부 설계, 입시컨설팅, 제시문 구술과 대입 면접</p>
                <Link className="btn btn-outlined" to="/gifted/high">
                  고등부 프로그램
                </Link>
              </article>
            </div>
          </div>
        </section>
        <section className="section section-width element-foundation-short" id="foundation">
          <div>
            <h2>
              역량은 지능 점수가 아니라, <br />
              실제 행동에서 드러납니다.
            </h2>
            <p>
              심리학자 데이비드 맥클리랜드는 1973년 전통적 지능검사만으로 실제 삶의 성과를 설명할 수 있는지에 의문을
              제기하고, 성과와 관련된 역량을 수행에서 확인하는 관점을 제안했습니다. 세움은 이 관점을 참고해 미래 인재와
              입시에 필요한 6대 핵심 역량을 자체적으로 구성했습니다.
            </p>
            <a className="research-link" href="https://doi.org/10.1037/h0034092" target="_blank" rel="noopener">
              학문적 근거: McClelland (1973)
            </a>
            <div className="method-home-cta">
              <Link className="btn btn-outlined" to="/gifted/method">
                세움 교육법 자세히 보기
              </Link>
            </div>
          </div>
          <div className="element-proof-compact">
            <span>교육 철학을 실제 입시 지도에 연결합니다.</span>
            <div>
              <strong>4,000명+</strong>
              <p>김지윤 대표의 스피치·면접 코칭 경험</p>
            </div>
            <div>
              <strong>전직 입학사정관</strong>
              <p>전·현직 아나운서 출신 등 전문 교육진</p>
            </div>
            <Link className="textlink" to="/gifted#cases">
              세움의 기존 입시 코칭 사례 보기
            </Link>
            <small>기존 세움스피치 코칭 경험이며 영재원 정규과정의 입시 성과를 의미하지 않습니다.</small>
          </div>
        </section>
        <section className="method-final-cta">
          <div className="section section-width">
            <div>
              <h2>
                우리 아이가 살아갈 시대를 <br />
                준비하는 교육을 시작하세요.
              </h2>
              <p>아이의 현재 학년과 목표에 맞는 교육 방향을 함께 찾습니다.</p>
            </div>
            <div className="actions">
              <Link className="btn btn-gold" to="/gifted#programs">
                학년별 프로그램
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