// 세움영재원 — 고등부 (/gifted/high)
import { Link } from "react-router-dom";

export default function AcademyHigh() {
  return (
    <div className="academy method-page elementary-page high-page">
      <main>
        <section className="method-hero section-width" aria-labelledby="high-title">
          <div className="method-hero-copy">
            <h1 id="high-title">
              대입에서 자신의 역량을
              <br />
              <em>구술로 증명합니다.</em>
            </h1>
            <p>
              고등학생이 자신의 탐구와 전공 역량을 설명하고, 대학별 제시문 및 학생부 기반 구술면접에서 자신의 경쟁력을
              보여줄 수 있도록 준비합니다.
            </p>
            <p className="hero-method-def">
              대입 구술 · 전문 말하기 · 비커스 가정학습 <br />
              진로·학생부·전공 탐구·대입컨설팅 연계.
            </p>
            <div className="actions">
              <a className="btn btn-navy" href="#management">
                고등부 관리 프로그램
              </a>
              <Link className="btn btn-outlined" to="/gifted/consultation?stage=high#consult-request">
                입학 상담 안내
              </Link>
            </div>
          </div>
          <div className="method-hero-image elementary-photo">
            <img
              src="/academy/assets/high-interview.jpg"
              alt="고등학생이 입시 코치와 일대일 면접을 연습하는 연출 이미지"
            />
            <div className="method-image-caption">
              <span>3년간 쌓은 역량을 자신의 언어로 증명합니다.</span>
            </div>
          </div>
        </section>
        <div className="elem-summary section-width">
          <div>
            <small>교육 대상</small>
            <strong>예비 고1~고3</strong>
          </div>
          <div>
            <small>기본 교육 설계</small>
            <strong>3개년 입시 로드맵</strong>
          </div>
          <div>
            <small>학업·진로 관리</small>
            <strong>학생부 · 전공 · 탐구</strong>
          </div>
          <div>
            <small>대입 실전</small>
            <strong>지원전략 · 구술면접</strong>
          </div>
        </div>
        <section className="section section-width" id="why-high">
          <div className="section-head">
            <h2>
              좋은 활동을 하나씩 쌓는 것보다, <br />
              3년의 방향을 일관되게 세우는 일.
            </h2>
            <p>
              과목 선택과 수행평가, 동아리, 독서, 탐구가 각각 따로 진행되면 학생도 학부모도 앞으로 무엇을 준비해야 할지
              막막해집니다. 세움은 실제 학교생활에 맞춰 입시 준비를 함께 연결합니다.
            </p>
          </div>
          <div className="elem-concerns">
            <article>
              <h3>
                어떤 과목을 선택해야 <br />
                우리 아이에게 유리할까요?
              </h3>
              <p>학교 교육과정과 관심 학과의 권장과목을 살피며 선택과목 계획을 세웁니다.</p>
            </article>
            <article>
              <h3>
                수행평가와 탐구 주제를 <br />
                매번 찾는 게 어려워요.
              </h3>
              <p>실제 교과 진도와 희망 전공을 연결해 스스로 탐구할 수 있는 질문을 설계합니다.</p>
            </article>
            <article>
              <h3>
                활동은 많은데 <br />
                전공과 어떻게 연결하죠?
              </h3>
              <p>학생부와 성적을 점검해 강점·보완점, 지원 전형의 방향을 찾습니다.</p>
            </article>
            <article>
              <h3>
                면접에서 자신의 활동을 <br />
                제대로 설명할 수 있을까요?
              </h3>
              <p>직접 수행한 경험을 근거로 답변하고 전공·제시문·꼬리질문에 대응하도록 훈련합니다.</p>
            </article>
          </div>
          <div className="elem-principle">
            <strong>고3 때 급하게 입시를 준비하는 대신, 고1부터 오늘의 학습을 내일의 입시로 연결합니다.</strong>
            <p>학교별 학사일정, 학생의 목표와 성장 정도에 맞춰 교육과 컨설팅의 방향을 조정합니다.</p>
          </div>
        </section>
        <section className="elem-band" id="management">
          <div className="section section-width">
            <div className="section-head">
              <h2>
                학생부 관리부터 실전 면접까지, <br />
                입시 준비를 한 곳에서 연결합니다.
              </h2>
              <p>
                세움의 학사일정 기반 진로·입시 설계와 전문 입시 구술 코칭을 함께 진행합니다. 학생별 필요한 관리 항목은
                상담을 통해 정합니다.
              </p>
            </div>
            <div className="mid-service-grid">
              <article>
                <h3>3개년 진로·입시 로드맵</h3>
                <p>흥미·강점을 살피고 관심 전공을 탐색해 학교 학사일정에 맞는 학기별 실행계획을 설계합니다.</p>
                <div>
                  <b>주요 결과물</b>
                  <span>진로 지도 · 연간 입시 로드맵</span>
                </div>
              </article>
              <article>
                <h3>고교학점제·선택과목 컨설팅</h3>
                <p>학교 교육과정, 진학 희망 학과의 권장과목, 학생의 학업 상황을 함께 검토합니다.</p>
                <div>
                  <b>주요 결과물</b>
                  <span>희망 전공 × 선택과목 설계표</span>
                </div>
              </article>
              <article>
                <h3>수행평가·전공 탐구 지도</h3>
                <p>
                  과목별 평가계획과 진도에 맞춰 탐구주제, 자료 검증, 보고서 작성, 발표와 질의응답을 학생 스스로
                  훈련합니다.
                </p>
                <div>
                  <b>주요 지도</b>
                  <span>주제 설계 · 후속·융합 탐구 · 발표 피드백</span>
                </div>
              </article>
              <article>
                <h3>학교생활기록부 컨설팅</h3>
                <p>
                  제공된 학생부·실제 활동을 바탕으로 교과 및 세특 관련 경험, 자율·동아리·진로활동의 연결성과 깊이를
                  검토합니다.
                </p>
                <div>
                  <b>주요 결과물</b>
                  <span>학생부 분석 · 강점 및 보완 방향</span>
                </div>
              </article>
              <article>
                <h3>수시·정시 대입컨설팅</h3>
                <p>
                  내신, 모의평가, 학생부와 대학별 모집요강을 함께 살펴 희망 대학·학과와 지원 전형의 적합성을 검토합니다.
                </p>
                <div>
                  <b>주요 결과물</b>
                  <span>대학·전형 비교표 · 지원전략</span>
                </div>
              </article>
              <article>
                <h3>대입 면접 전문 트레이닝</h3>
                <p>
                  학생부 기반 질문, 전공·인성·시사 질문, 제시문 분석, 꼬리질문 및 실제 면접처럼 답하는 훈련을
                  진행합니다.
                </p>
                <div>
                  <b>주요 지도</b>
                  <span>대학별 예상 질문 · 모의면접 · 영상 피드백</span>
                </div>
              </article>
            </div>
            <p className="fineprint">
              정규 교육과 개별 대입컨설팅의 포함 범위와 비용은 상담 시 안내합니다. 학생부 기재 변경, 과제·제출 서류
              대필을 제공하지 않으며 대학별 전형과 평가 기준은 지원 연도에 맞춰 확인합니다.
            </p>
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
        <section className="section section-width" id="interview">
          <div className="section-head">
            <h2>
              학생부에 적힌 경험을, <br />
              면접관 앞에서 자신의 역량으로 증명합니다.
            </h2>
            <p>
              단순히 모범답안을 외우는 방식이 아니라 질문의 의도, 자신의 실제 경험, 전공 이해와 논리 구조를 검토하고
              실전 전달력을 훈련합니다.
            </p>
          </div>
          <div className="elem-training-grid high-interview-grid">
            <article>
              <h3>학생부 기반 면접</h3>
              <p>교과 세특 관련 활동, 동아리, 진로활동에서 예상 질문을 추출하고 경험·행동·배움을 근거로 답변합니다.</p>
              <span>학생부 분석 · 심층 꼬리질문</span>
            </article>
            <article>
              <h3>전공·인성 면접</h3>
              <p>지원동기와 학업계획, 기초 전공 개념, 인성 및 시사 쟁점을 지원 학교에 맞춰 준비합니다.</p>
              <span>전공 적합성 · 사고력</span>
            </article>
            <article>
              <h3>제시문 구술면접</h3>
              <p>지원 전형에 따라 제시문과 자료를 읽고 핵심 쟁점을 파악하며 주장·근거·반론을 구조화합니다.</p>
              <span>독해 · 논증 · 자료 해석</span>
            </article>
            <article>
              <h3>실전 모의면접</h3>
              <p>대학별 면접 방식에 맞춰 시간 관리, 추가 질문, 시선·목소리·태도를 점검하고 부족한 답변을 보완합니다.</p>
              <span>실전 시뮬레이션 · 구술 피드백</span>
            </article>
          </div>
          <div className="elem-principle">
            <strong>기존 세움스피치의 대입 면접 코칭 경험을 교육 시스템으로 연결합니다.</strong>
            <p>
              공영방송 아나운서 출신 김지윤 대표, 전직 입학사정관 등 전문 교육진의 입시·구술 교육 역량과 자체 입시 질문
              데이터, 학생별 실제 경험을 바탕으로 면접을 준비합니다.
            </p>
            <Link className="textlink" to="/gifted#cases">
              기존 입시 코칭 사례 보기
            </Link>
          </div>
        </section>
        <section className="section section-width high-proof" id="results">
          <div className="section-head">
            <h2>
              입시를 이해하는 교육진, <br />
              실전 구술을 지도해 온 경험.
            </h2>
            <p>세움의 기존 대입 코칭 경험을 자체 학년별 입시 교육 시스템과 연결합니다.</p>
          </div>
          <div className="high-proof-layout">
            <article className="high-case">
              <div className="high-case-top">
                <span>2026학년도 대입 합격 사례</span>
                <h3>
                  고려대학교 <br />
                  약학과 합격
                </h3>
              </div>
              <div className="high-case-copy">
                <h3>세움스피치 대입 합격 사례</h3>
                <p>2026학년도 고려대학교 약학과 합격 사례입니다.</p>
                <Link className="textlink" to="/gifted#cases">
                  기존 입시 코칭 사례 더 보기
                </Link>
              </div>
            </article>
            <div className="high-proof-facts">
              <article>
                <strong>
                  4,000<span>명+</span>
                </strong>
                <p>김지윤 대표 스피치·면접 코칭 경험</p>
              </article>
              <article>
                <strong>
                  25<span>만 개</span>
                </strong>
                <p>자체 입시 면접·논술 문항 데이터</p>
              </article>
              <article>
                <strong>전문 교육진</strong>
                <p>전직 입학사정관 및 전·현직 아나운서 출신 등 전문 교육진</p>
              </article>
            </div>
          </div>
          <p className="fineprint">
            기존 세움스피치의 입시 코칭 사례와 경험입니다. 영재원 정규과정의 합격 성과를 의미하지 않으며 개별 결과는
            학생과 전형에 따라 다릅니다.
          </p>
        </section>
        <section className="elem-growth" id="growth">
          <div className="section section-width">
            <div className="section-head">
              <h2>
                지금 무엇을 준비하고, <br />
                다음에 무엇을 해야 하는지 알 수 있도록.
              </h2>
              <p>
                학교생활의 계획과 실행, 탐구·발표 피드백, 학생부 및 성적 점검을 연결해 학생과 학부모가 다음 방향을
                확인할 수 있도록 설계합니다.
              </p>
            </div>
            <div className="elem-growth-grid">
              <article>
                <span className="elem-growth-kind">학기 시작</span>
                <h3>개인별 입시 로드맵</h3>
                <p>학년·학교·진로·교과를 확인하고, 학사일정에 맞춰 우선순위와 목표를 정합니다.</p>
              </article>
              <article>
                <span className="elem-growth-kind">학기 중</span>
                <h3>실제 활동과 탐구 기록</h3>
                <p>수행평가, 독서, 교과 탐구, 학생이 직접 작성한 결과물 및 발표 피드백을 정리합니다.</p>
              </article>
              <article>
                <span className="elem-growth-kind">학기 마무리</span>
                <h3>성적·학생부 방향 점검</h3>
                <p>
                  확인 가능한 성적과 학교생활기록을 검토하고 다음 학기 과목 선택·후속 탐구·지원 계획으로 이어갑니다.
                </p>
              </article>
            </div>
            <div className="elem-parent-report">
              <div>
                <h3>
                  지금까지의 활동과 <br />
                  다음 학기 계획을 확인합니다.
                </h3>
                <p>실제 학생의 결과가 아닌 관리 리포트 구성 예시입니다.</p>
              </div>
              <div className="elem-report-note">
                <b>이번 학기 성장·보완점</b>
                <p>관심 전공과 교과 활동은 연결되었지만 자료 검증과 탐구 결과의 구술 설명을 보완할 필요가 있습니다.</p>
                <b>다음 학기 계획</b>
                <p>선택과목과 연계한 후속 질문, 연구자료 비교, 탐구 발표 및 질의응답 훈련.</p>
              </div>
            </div>
            <p className="fineprint">상담·리포트의 제공 주기와 세부 형태는 운영 기준에 따라 안내합니다.</p>
          </div>
        </section>
        <section className="section section-width" id="paths">
          <div className="section-head">
            <h2>
              고1부터 꾸준히 준비하는 학생도, <br />
              고3에 면접만 준비하는 학생도.
            </h2>
            <p>현재 학년과 필요한 교육을 기준으로 적합한 과정부터 시작합니다.</p>
          </div>
          <div className="mid-track-grid">
            <article>
              <span className="mid-track-label">예비 고1~고3 · 장기 관리형</span>
              <h3>세움 진로·입시 로드맵 과정</h3>
              <p>학교생활 전반에서 진로 설계, 과목 및 교과 활동 계획, 학생부 점검과 구술 훈련을 연결합니다.</p>
              <ul>
                <li>학교 학사일정 기반 학년별 계획</li>
                <li>개인별 전공 탐구 및 수행평가 지도</li>
                <li>학기별 활동 및 성적 점검</li>
                <li>대입 단계에서 지원 전략과 면접 연계</li>
              </ul>
              <div className="mid-track-output">
                <small>추천 대상</small>
                <strong>입시 방향을 꾸준히 설계하고 싶은 학생</strong>
              </div>
            </article>
            <article>
              <span className="mid-track-label">고3 · 수시·정시 집중형</span>
              <h3>대입컨설팅 및 실전 면접 과정</h3>
              <p>기존 학생부와 성적, 희망 대학을 분석하여 대학별 전형에 맞는 준비 사항을 정리합니다.</p>
              <ul>
                <li>학생부·지원 전형 분석 및 지원전략 검토</li>
                <li>대학별 기출·예상 질문 및 답변 구성</li>
                <li>전공·학생부·제시문 등 전형별 구술 훈련</li>
                <li>실전 모의면접 및 취약 답변 보완</li>
              </ul>
              <div className="mid-track-output">
                <small>추천 대상</small>
                <strong>대입 지원과 면접을 집중 준비하는 학생</strong>
              </div>
            </article>
          </div>
          <p className="fineprint">
            개별 컨설팅 범위 및 수강료는 상담에서 결정합니다. 특정 대학 합격이나 성적 향상을 보장하지 않습니다.
          </p>
        </section>
        <section className="elem-band">
          <div className="section section-width elem-faq-layout">
            <div className="section-head">
              <h2>
                고등부 입학 전 <br />
                궁금한 점
              </h2>
            </div>
            <div className="elem-faq">
              <details>
                <summary>고1부터 꼭 시작해야 하나요?</summary>
                <p>
                  모든 학년에서 시작할 수 있습니다. 고1부터는 진로 및 교과 활동의 방향을 세우고 고2부터는 기존 활동과
                  선택과목을 연결하며, 고3은 학생부와 지원전형을 중심으로 집중 준비합니다.
                </p>
              </details>
              <details>
                <summary>생기부와 수행평가를 대신 작성해 주나요?</summary>
                <p>
                  아닙니다. 실제 활동과 학생이 직접 작성한 결과물을 검토하고 탐구 및 표현 능력을 기릅니다. 공식
                  학교생활기록부 기재와 과제·서류 작성은 학교와 학생의 권한과 책임에 따릅니다.
                </p>
              </details>
              <details>
                <summary>대입컨설팅과 면접만 별도로 받을 수 있나요?</summary>
                <p>
                  지원전략 상담 또는 면접 집중 과정 등 필요한 영역을 상담할 수 있습니다. 대학과 전형에 따라 준비 방향을
                  안내합니다.
                </p>
              </details>
              <details>
                <summary>수시와 정시 모두 준비하나요?</summary>
                <p>
                  내신, 모의평가 및 학생부에 맞춰 수시·정시의 지원 방향을 검토합니다. 실제 지원 가능한 전형과 일정은
                  해당 연도 모집요강을 확인합니다.
                </p>
              </details>
              <details>
                <summary>수업 방식과 수강료는 어떻게 확인하나요?</summary>
                <p>
                  학년, 학교생활 상황과 목표 대학에 따라 상담 후 적합한 과정과 수강 범위, 운영 방식 및 비용을
                  안내합니다.
                </p>
              </details>
            </div>
          </div>
        </section>
        <section className="method-final-cta">
          <div className="section section-width">
            <div>
              <h2>
                3년의 학교생활을, <br />
                자신의 입시 경쟁력으로.
              </h2>
              <p>지금 우리 아이에게 필요한 준비가 무엇인지부터 함께 살펴봅니다.</p>
            </div>
            <div className="actions">
              <Link className="btn btn-gold" to="/gifted/consultation?stage=high#consult-request">
                고등부 입학 상담 안내
              </Link>
              <Link className="btn btn-ghost" to="/gifted#programs">
                초·중·고 성장 로드맵
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}