// 세움영재원 — 중등부 (/gifted/middle)
import { Link } from "react-router-dom";

export default function AcademyMiddle() {
  return (
    <div className="academy method-page elementary-page middle-page">
      <main>
        <section className="method-hero section-width" aria-labelledby="middle-title">
          <div className="method-hero-copy">
            <h1 id="middle-title">
              고입 구술 역량을
              <br />
              <em>한 단계 앞서 준비합니다.</em>
            </h1>
            <p>
              입시형 사고와 말하기를 심화하고, 수행평가와 교과 탐구, 진로 및 고입 준비까지 연결합니다. 학년과 목표에
              맞춰 필요한 구술 역량을 기릅니다.
            </p>
            <p className="hero-method-def">
              입시 구술 · 전문 말하기 · 비커스 가정학습 <br />
              수행평가·진로 로드맵·고입컨설팅 연계.
            </p>
            <div className="actions">
              <a className="btn btn-navy" href="#management">
                중등부 관리 프로그램
              </a>
              <Link className="btn btn-outlined" to="/gifted/consultation?stage=middle#consult-request">
                입학 상담 안내
              </Link>
            </div>
          </div>
          <div className="method-hero-image elementary-photo">
            <img
              src="/academy/assets/middle-classroom.jpg"
              alt="중학생들이 자료를 검토하고 탐구 결과를 발표하는 연출 수업 이미지"
            />
            <div className="method-image-caption">
              <span>스스로 탐구하고, 발표하고, 자신의 진로를 설계합니다.</span>
            </div>
          </div>
        </section>
        <div className="elem-summary section-width">
          <div>
            <small>교육 대상</small>
            <strong>중등 1~3학년</strong>
          </div>
          <div>
            <small>세움 중등 교육과정</small>
            <strong>8개월 · 32차시</strong>
          </div>
          <div>
            <small>학습 역량</small>
            <strong>수행평가 · 탐구 · 구술</strong>
          </div>
          <div>
            <small>진학 관리</small>
            <strong>진로 · 학생부 · 고입</strong>
          </div>
        </div>
        <section className="section section-width mid-assessment" id="assessment">
          <div className="section-head">
            <h2>
              시험만 잘 보면 충분할까요? <br />
              수행평가도 성적의 중요한 축입니다.
            </h2>
            <p>
              중학교에서는 시험 지식뿐 아니라 과제를 수행하고, 자료를 분석하며, 자신의 생각을 설명하는 능력도
              평가합니다. 학교와 과목에 따라 수행평가가 성적의 절반을 차지하기도 합니다.
            </p>
          </div>
          <div className="mid-assess-layout">
            <article className="mid-ratio">
              <p className="mid-ratio-label">실제 중학교 평가계획 사례</p>
              <div className="mid-ratio-bar" role="img" aria-label="지필평가 50퍼센트, 수행평가 50퍼센트">
                <div className="mid-written">
                  <span>지필평가</span>
                  <strong>
                    50<small>%</small>
                  </strong>
                </div>
                <div className="mid-performance">
                  <span>수행평가</span>
                  <strong>
                    50<small>%</small>
                  </strong>
                </div>
              </div>
              <p className="mid-ratio-caption">용현중학교 2026학년도 1학기 중3 국어 기준</p>
              <p className="fineprint">
                평가 반영 비율은 학교·학년·교과에 따라 다릅니다.{" "}
                <a
                  href="https://yong.icems.kr/boardCnts/fileDown.do?fileSeq=0db73c77c6539f81d406d679a66e54b6"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  평가계획 출처
                </a>
              </p>
            </article>
            <article className="mid-assess-message">
              <h3>
                배운 것을 얼마나 잘 활용하고 <br />
                자신의 언어로 표현하는가.
              </h3>
              <p>탐구보고서, 발표, 토론, 서·논술형 과제에 필요한 힘은 시험 직전에 한꺼번에 기르기 어렵습니다.</p>
              <ul>
                <li>학교별 평가계획과 과제 유형 이해</li>
                <li>질문 설정부터 근거 검증, 보고서 구성까지</li>
                <li>발표와 질의응답을 통해 이해의 깊이 확인</li>
              </ul>
            </article>
          </div>
          <div className="elem-principle">
            <strong>학교는 배움을 제공하고, 세움은 그 배움을 아이의 역량과 진학 계획으로 연결합니다.</strong>
            <p>과제 하나를 잘 끝내는 데 그치지 않고, 다음 수행평가와 고입·고교 생활에 활용할 수 있는 힘을 기릅니다.</p>
          </div>
        </section>
        <section className="elem-band" id="management">
          <div className="section section-width">
            <div className="section-head">
              <h2>
                수행평가, 진로, 입시. <br />
                각각 준비하지 않아도 되도록.
              </h2>
              <p>
                세움의 교과 탐구 수업과 전문 구술교육, 학생별 진학 상담을 연결합니다. 학년과 목표에 따라 필요한 관리
                항목과 컨설팅 범위를 설계합니다.
              </p>
            </div>
            <div className="mid-service-grid">
              <article>
                <h3>수행평가 대비</h3>
                <p>학교별 평가계획과 과제 유형을 이해하고, 스스로 탐구·글쓰기·발표를 수행하도록 훈련합니다.</p>
                <div>
                  <b>주요 지도</b>
                  <span>탐구보고서 · 발표 · 토론 · 서술형 과제</span>
                </div>
              </article>
              <article>
                <h3>개인별 진로 로드맵</h3>
                <p>관심 분야와 강점을 발견하고 교과, 독서, 탐구활동을 진로 방향과 연결합니다.</p>
                <div>
                  <b>주요 결과물</b>
                  <span>관심 분야 지도 · 학기별 진로·탐구 계획</span>
                </div>
              </article>
              <article>
                <h3>학교생활기록부 컨설팅</h3>
                <p>
                  학생·학부모가 제공한 학교생활기록과 실제 활동을 바탕으로 강점과 보완점을 분석하고 향후 학습 방향을
                  설정합니다.
                </p>
                <div>
                  <b>주요 지도</b>
                  <span>학습·탐구 활동 점검 · 자기주도학습 계획</span>
                </div>
              </article>
              <article>
                <h3>고입·입시컨설팅</h3>
                <p>
                  일반고, 자사고, 특목고 등 희망 진학 방향을 살피고 학교별 전형과 교육과정에 맞는 준비 계획을 세웁니다.
                </p>
                <div>
                  <b>주요 결과물</b>
                  <span>목표 학교 분석 · 진학 준비 로드맵</span>
                </div>
              </article>
              <article>
                <h3>자기소개서 컨설팅</h3>
                <p>
                  자기소개서를 제출하는 전형에 한해 실제 학습 경험과 지원동기를 정리하고, 학생이 작성한 초안을
                  피드백합니다.
                </p>
                <div>
                  <b>주요 지도</b>
                  <span>경험 구조화 · 지원동기 · 서류 검토</span>
                </div>
              </article>
              <article>
                <h3>고입 구술면접 대비</h3>
                <p>
                  자기주도 학습과 탐구 경험을 근거로 설명하고, 학교별 질문과 꼬리질문에 대응하는 실전 훈련을 합니다.
                </p>
                <div>
                  <b>주요 지도</b>
                  <span>서류 기반 질문 · 모의면접 · 구술 피드백</span>
                </div>
              </article>
            </div>
            <p className="fineprint">
              학년·지원학교 및 전형에 따라 상담 내용이 달라집니다. 정규 교육과 개별 컨설팅의 포함 범위와 비용은 상담 시
              안내합니다. 수행평가 및 제출 서류 대필, 학교생활기록부 기재 변경을 제공하지 않습니다.
            </p>
          </div>
        </section>
        <section className="section section-width" id="why-middle">
          <div className="section-head">
            <h2>
              관심을 탐구로, <br />
              탐구를 자신만의 경쟁력으로.
            </h2>
            <p>
              이러한 관리가 일회성 컨설팅에 그치지 않도록, 정규 수업에서 아이가 직접 질문하고 탐구하며 결과를 설명하는
              힘을 기릅니다.
            </p>
          </div>
          <div className="elem-concerns">
            <article>
              <h3>
                어떤 분야에 관심이 있는지 <br />
                아직 잘 모르겠어요.
              </h3>
              <p>과목별 경험과 흥미를 탐색하고 나의 강점, 관심 직업과 학과를 연결합니다.</p>
            </article>
            <article>
              <h3>
                보고서를 써야 하는데 <br />
                검색한 내용을 옮기는 데 그쳐요.
              </h3>
              <p>탐구 질문을 좁히고 기사·공공통계·AI 답변의 근거와 출처를 직접 검증합니다.</p>
            </article>
            <article>
              <h3>
                내용은 준비했는데 <br />
                발표와 질문 앞에서 어려워해요.
              </h3>
              <p>자기 생각을 주장·근거·사례로 정리하고 꼬리질문과 피드백에 대응합니다.</p>
            </article>
            <article>
              <h3>
                고등학교에 가서야 <br />
                진로와 활동을 시작할까 걱정돼요.
              </h3>
              <p>고교 교육과정과 관심 분야를 연결해 과목 선택과 고1 학습 계획을 미리 설계합니다.</p>
            </article>
          </div>
          <div className="elem-principle">
            <strong>활동을 많이 한 학생보다, 활동의 의미를 설명할 수 있는 학생으로.</strong>
            <p>진로와 교과학습, 탐구의 깊이, 구술 역량이 서로 연결될 수 있도록 지도합니다.</p>
          </div>
        </section>
        <section className="elem-band" id="training">
          <div className="section section-width">
            <div className="section-head">
              <h2>
                교과서에서 배운 지식을 <br />
                실제 문제와 연결합니다.
              </h2>
              <p>세움의 자체 AI 시대 역량 중심 교육과정과 전문 구술 훈련으로 질문부터 결과 설명까지 지도합니다.</p>
            </div>
            <div className="elem-training-grid">
              <article>
                <h3>질문·진로 탐색</h3>
                <p>나의 관심사를 발견하고 교과에서 궁금한 주제를 찾아, 탐구 가능한 질문으로 구체화합니다.</p>
                <span>질문력 · 진로·전공 탐색</span>
              </article>
              <article>
                <h3>자료 분석·AI 검증</h3>
                <p>기사·영어 자료·공공통계·AI 답변을 비교해 믿을 수 있는 자료인지 살피고 근거를 선택합니다.</p>
                <span>비판적 사고 · AI 활용</span>
              </article>
              <article>
                <h3>교과 탐구·문제해결</h3>
                <p>수학 데이터를 해석하고 사회문제 및 과학 가설을 분석하여 보고서와 해결책으로 완성합니다.</p>
                <span>문제해결 · 창의성</span>
              </article>
              <article>
                <h3>토론·구술 발표</h3>
                <p>탐구에 사용한 근거와 결과를 구조화해 발표하고, 반론과 꼬리질문을 통해 보완합니다.</p>
                <span>소통 · 표현 · 자기 수정</span>
              </article>
            </div>
            <div className="elem-integrate">
              <div>
                <strong>미래 핵심 역량과 세움의 6대 구술 역량을 연결합니다.</strong>
                <p>교과 탐구의 깊이, 협업, 자기주도적 성장, 논리적 표현 등 학생이 실제로 수행하는 행동을 관찰합니다.</p>
              </div>
              <Link className="btn btn-outlined" to="/gifted/method#competencies">
                세움의 6대 역량 보기
              </Link>
            </div>
          </div>
        </section>
        <section className="seum-program-study">
          <div className="section-width seum-program-study-inner">
            <div>
              <h2>학원에서 배우고, 비커스로 이어갑니다.</h2>
              <p>
                세움영재원 정규 수업의 입시 구술·말하기 훈련과 자체 학습 플랫폼 비커스(BKURS)의 가정학습 과제를
                연결합니다.
              </p>
            </div>
            <Link className="btn btn-outlined" to="/gifted/method#education-system">
              세움 교육 시스템 보기
            </Link>
          </div>
        </section>
        <section className="elem-growth" id="growth">
          <div className="section section-width">
            <div className="section-head">
              <h2>
                무엇을 배웠는지보다 <br />
                어떻게 탐구했는지를 기록합니다.
              </h2>
              <p>활동명을 나열하지 않고 학생 자신의 질문, 근거, 과정과 결과를 연결해 다음 학습 방향을 확인합니다.</p>
            </div>
            <div className="elem-growth-grid">
              <article>
                <h3>역량 기반 교육 상담</h3>
                <p>아이의 학년, 관심 분야, 탐구 경험과 설명 방식에서 출발해 무엇부터 훈련할지 설정합니다.</p>
                <Link className="textlink" to="/gifted/method#system">
                  세움 교육법 보기
                </Link>
              </article>
              <article>
                <h3>교과 탐구 및 구술 피드백</h3>
                <p>
                  탐구 질문이 구체적인지, 자료의 근거를 확인했는지, 자기 생각을 설명하고 피드백을 반영했는지 관찰합니다.
                </p>
                <Link className="textlink" to="/gifted/method#record">
                  성장 기록 보기
                </Link>
              </article>
              <article>
                <h3>세움 학습 포트폴리오</h3>
                <p>
                  관심 지도, 자료 분석표, 교과 탐구보고서, 수행평가와 발표자료 등 교육과정의 결과물을 누적하는 방식으로
                  설계합니다.
                </p>
                <a className="textlink" href="#management">
                  중등부 관리 프로그램 보기
                </a>
              </article>
            </div>
            <div className="elem-parent-report">
              <div>
                <h3>
                  좋은 탐구는 <br />
                  새로운 질문으로 이어집니다.
                </h3>
                <p>실제 학생의 결과가 아닌 상담용 예시입니다.</p>
              </div>
              <div className="elem-report-note">
                <b>이번 탐구에서 관찰한 행동</b>
                <p>AI 답변을 다른 기사와 비교하여 출처를 확인하고, 자신이 선택한 근거의 이유를 발표했습니다.</p>
                <b>다음 학습 목표</b>
                <p>자료의 한계를 설명하고 검증 가능한 후속 질문을 만들어 두 번째 탐구로 확장합니다.</p>
              </div>
            </div>
            <p className="fineprint">중등 평가 및 리포트의 세부 제공 방식은 운영 기준 확정에 따라 안내합니다.</p>
          </div>
        </section>
        <section className="section section-width" id="path">
          <div className="section-head">
            <h2>
              어떤 고등학교를 선택하든, <br />
              고1에서 처음 시작하지 않도록.
            </h2>
            <p>
              일반고 진학과 자사고·특목고 지원은 준비 방향이 다릅니다. 공통의 탐구 경험을 바탕으로 목표에 맞는 진학·구술
              준비를 연결합니다.
            </p>
          </div>
          <div className="mid-track-grid">
            <article>
              <span className="mid-track-label">일반고 진학</span>
              <h3>고교 생활을 미리 설계하는 과정</h3>
              <p>고교 교육과정과 관심 분야를 연결하고, 고1 교과 탐구·수행평가·과목 선택을 미리 경험합니다.</p>
              <ul>
                <li>고교 선택 분석표와 학교 교육과정 비교</li>
                <li>고1 교과 활동 및 수행평가 시뮬레이션</li>
                <li>관심 전공·과목·동아리 활동 로드맵</li>
                <li>가상 활동 기록과 고1 시작 지도</li>
              </ul>
              <div className="mid-track-output">
                <small>핵심 결과물</small>
                <strong>고1 학업 계획 · 교과탐구 포트폴리오</strong>
              </div>
            </article>
            <article>
              <span className="mid-track-label">자사고·특목고 지원</span>
              <h3>탐구 경험을 고입 구술로 연결하는 과정</h3>
              <p>
                지원학교의 교육과정과 평가 방향을 살펴보고, 실제 학생이 쌓아온 학습·탐구 경험을 근거로 설명하는 힘을
                훈련합니다.
              </p>
              <ul>
                <li>학교별 교육과정·지원동기 분석</li>
                <li>자기주도 학습·탐구·공동체 경험 정리</li>
                <li>자기소개서 등 제출 서류 컨설팅 및 검증질문</li>
                <li>학교별 질문·모의면접·영상 피드백</li>
              </ul>
              <div className="mid-track-output">
                <small>핵심 결과물</small>
                <strong>고입 면접 포트폴리오 · 모의면접 평가표</strong>
              </div>
            </article>
          </div>
          <p className="fineprint">
            일반고 과정과 자사고·특목고 대비 과정은 세움의 자체 학년별 교육 설계를 기반으로 구분합니다. 가상 활동기록은
            연습 및 계획용이며 공식 학교생활기록부가 아닙니다. 지원학교별 전형과 운영 시점은 상담 후 확인합니다.
          </p>
        </section>
        <section className="elem-band">
          <div className="section section-width elem-faq-layout">
            <div className="section-head">
              <h2>
                중등부 입학 전 <br />
                궁금한 점
              </h2>
            </div>
            <div className="elem-faq">
              <details>
                <summary>진로가 아직 정해지지 않았어도 수업을 들을 수 있나요?</summary>
                <p>
                  그렇습니다. 중1은 다양한 과목에서 관심과 강점을 발견하는 단계입니다. 미리 정해진 직업에 맞추기보다
                  아이가 직접 교과 활동과 탐구를 경험하고 관심 분야를 넓히도록 돕습니다.
                </p>
              </details>
              <details>
                <summary>학교 수행평가를 대신 완성해 주는 수업인가요?</summary>
                <p>
                  아닙니다. 자료조사, 근거 검증, 글쓰기, 발표의 과정을 학생 스스로 익히도록 지도합니다. 결과물을 대신
                  작성하지 않으며, 학생 자신의 학습 기록과 설명 역량을 기릅니다.
                </p>
              </details>
              <details>
                <summary>자사고·특목고를 준비하지 않아도 도움이 되나요?</summary>
                <p>
                  그렇습니다. 일반고 진학 학생은 중학교 수행평가 대비와 진로 탐색, 고교 교육과정에 맞는 과목·활동·탐구
                  로드맵을 중심으로 준비합니다. 자사고·특목고 지원 학생에게는 전형에 맞는 별도의 서류·면접 준비 방향을
                  안내합니다.
                </p>
              </details>
              <details>
                <summary>생기부나 자기소개서 컨설팅도 받을 수 있나요?</summary>
                <p>
                  진로 및 학교생활기록부 분석, 지원학교별 전형 준비를 학생의 상황에 맞게 상담합니다. 자기소개서는 제출이
                  필요한 전형에 한하며, 학생 본인이 작성한 초안을 지도합니다. 정규 과정에 포함되는 항목과 별도 상담의
                  범위는 입학 상담에서 확인해 주세요.
                </p>
              </details>
              <details>
                <summary>반 편성, 수업 방식과 수강료는 어떻게 확인하나요?</summary>
                <p>
                  현재 학년과 탐구 수준, 희망 진학 방향을 함께 검토해 적합한 과정을 안내합니다. 실제 수업 시간, 정원,
                  운영 방식, 모집 일정과 수강료는 확정 후 상담에서 안내됩니다.
                </p>
              </details>
            </div>
          </div>
        </section>
        <section className="method-final-cta">
          <div className="section section-width">
            <div>
              <h2>
                중학교 3년의 준비가, <br />
                고등학교의 출발을 바꿉니다.
              </h2>
              <p>우리 아이의 수행평가, 진로 및 진학 고민부터 함께 살펴보세요.</p>
            </div>
            <div className="actions">
              <Link className="btn btn-gold" to="/gifted/consultation?stage=middle#consult-request">
                중등부 입학 상담 안내
              </Link>
              <Link className="btn btn-ghost" to="/gifted/method">
                세움 교육법
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}