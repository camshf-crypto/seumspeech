// 세움영재원 — 초등부 (/gifted/elementary)
import { Link } from "react-router-dom";

export default function AcademyElementary() {
  return (
    <div className="academy method-page elementary-page">
      <main>
        <section className="method-hero section-width" aria-labelledby="elem-title">
          <div className="method-hero-copy">
            <h1 id="elem-title">
              초등부터 시작하는
              <br />
              <em>입시 구술 선행 교육.</em>
            </h1>
            <p>
              청심국제중·화산중 등 중학교 진학 준비부터 이후 고입과 대입의 구술 역량까지. 학생의 현재 수준에 맞춰 입시형
              사고와 말하기를 미리 기릅니다.
            </p>
            <p className="hero-method-def">
              입시 구술 기초 · 전문 말하기 · 비커스 가정학습 <br />
              단순 키즈스피치가 아닌 입시를 위한 구술 역량 교육.
            </p>
            <div className="actions">
              <a className="btn btn-navy" href="#grade">
                학년별 레벨
              </a>
              <Link className="btn btn-outlined" to="/gifted/consultation?stage=elementary#consult-request">
                입학 상담 안내
              </Link>
            </div>
          </div>
          <div className="method-hero-image elementary-photo">
            <img
              src="/academy/assets/elementary-classroom.jpg"
              alt="초등학생이 또래와 교사에게 자신의 생각을 설명하는 연출 수업 이미지"
            />
            <div className="method-image-caption">
              <span>질문하는 아이가 생각하고, 생각하는 아이가 미래를 이끕니다.</span>
            </div>
          </div>
        </section>
        <div className="elem-summary section-width">
          <div>
            <small>교육 대상</small>
            <strong>초등 3~6학년</strong>
          </div>
          <div>
            <small>정규 수업 기본 설계</small>
            <strong>주 1회 · 120분</strong>
          </div>
          <div>
            <small>교육 방식</small>
            <strong>독해 · 토론 · 구술 · 탐구</strong>
          </div>
          <div>
            <small>성장 관리</small>
            <strong>SAI · 학습 포트폴리오</strong>
          </div>
        </div>
        <section className="section section-width" id="why-elementary">
          <div className="section-head">
            <h2>
              공부는 잘하지만, <br />
              자기 생각을 말하기 어려운 아이에게.
            </h2>
            <p>정답을 외우거나 발표문을 잘 읽는 것을 넘어, 배운 내용을 자신의 언어로 설명하는 습관부터 기릅니다.</p>
          </div>
          <div className="elem-concerns">
            <article>
              <h3>
                책은 많이 읽는데 <br />
                무슨 내용인지 설명하지 못해요.
              </h3>
              <p>핵심을 찾고 자기 말로 요약하며 읽은 내용에 질문합니다.</p>
            </article>
            <article>
              <h3>
                ‘왜 그렇게 생각해?’ 하면 <br />잘 모르겠다고 답해요.
              </h3>
              <p>경험·자료를 근거로 판단하고 서로 다른 의견을 비교합니다.</p>
            </article>
            <article>
              <h3>
                머릿속에 있는 생각을 <br />
                다른 사람 앞에서 말하기 어려워해요.
              </h3>
              <p>결론부터 이유와 예시로 이어가는 구술 구조를 반복합니다.</p>
            </article>
            <article>
              <h3>
                AI의 답을 그대로 받아들이고 <br />
                스스로 질문하지 않아요.
              </h3>
              <p>출처를 확인하고 문제를 발견해 새로운 해결책을 제안합니다.</p>
            </article>
          </div>
          <div className="elem-principle">
            <strong>말을 잘하는 아이보다, 할 말이 있는 아이를 기릅니다.</strong>
            <p>발음과 발표 자세를 넘어 생각의 근거, 판단의 과정, 자기주도적 탐구까지 함께 훈련합니다.</p>
          </div>
        </section>
        <section className="elem-band" id="training">
          <div className="section section-width">
            <div className="section-head">
              <h2>
                한 번의 수업에서 <br />
                읽고, 생각하고, 말하고, 쓰고, 탐구합니다.
              </h2>
              <p>독서논술과 스피치를 따로 배우는 것이 아니라, 하나의 주제를 여러 방식으로 다루도록 연결합니다.</p>
            </div>
            <div className="elem-training-grid">
              <article>
                <h3>읽기·문해력</h3>
                <p>글의 핵심과 정보의 관계를 파악하고, 중요 내용을 자기 언어로 정리합니다.</p>
                <span>핵심 파악 · 어휘 · 요약</span>
              </article>
              <article>
                <h3>생각·판단</h3>
                <p>사실과 의견을 구분하고 자료의 근거가 충분한지 살펴봅니다.</p>
                <span>비교 · 근거 검증 · 관점</span>
              </article>
              <article>
                <h3>토론·구술</h3>
                <p>상대의 의견을 듣고 자신의 주장을 이유와 사례로 설명하며 질문에 답합니다.</p>
                <span>주장 · 반론 · 즉석 답변</span>
              </article>
              <article>
                <h3>쓰기·탐구</h3>
                <p>궁금한 점을 조사하고 생각을 글로 구조화한 뒤 결과를 발표하고 수정합니다.</p>
                <span>글쓰기 · 자료 조사 · 문제 해결</span>
              </article>
            </div>
            <div className="elem-integrate">
              <div>
                <strong>세움의 6대 역량과 연결됩니다.</strong>
                <p>
                  학업역량, 의사소통뿐 아니라 진로 탐색, 공동체 협력, 스스로 성장하고 해결책을 만드는 행동을 관찰합니다.
                </p>
              </div>
              <Link className="btn btn-outlined" to="/gifted/method#competencies">
                세움의 6대 역량 보기
              </Link>
            </div>
          </div>
        </section>
        <section className="section section-width grade-level-section" id="grade">
          <div className="section-head">
            <h2>초등부 학년별 레벨</h2>
            <p>초3부터 초6까지, 학년과 현재 역량을 함께 고려한 6단계 구술 역량 교육 체계입니다.</p>
          </div>
          <div className="grade-level-matrix">
            <div className="grade-level-row">
              <strong>초등 3학년</strong>
              <ol aria-label="초등 3학년 레벨" className="seum-level-scale">
                <li>L1</li>
                <li>L2</li>
                <li>L3</li>
                <li>L4</li>
                <li>L5</li>
                <li>L6</li>
              </ol>
            </div>
            <div className="grade-level-row">
              <strong>초등 4학년</strong>
              <ol aria-label="초등 4학년 레벨" className="seum-level-scale">
                <li>L1</li>
                <li>L2</li>
                <li>L3</li>
                <li>L4</li>
                <li>L5</li>
                <li>L6</li>
              </ol>
            </div>
            <div className="grade-level-row">
              <strong>초등 5학년</strong>
              <ol aria-label="초등 5학년 레벨" className="seum-level-scale">
                <li>L1</li>
                <li>L2</li>
                <li>L3</li>
                <li>L4</li>
                <li>L5</li>
                <li>L6</li>
              </ol>
            </div>
            <div className="grade-level-row">
              <strong>초등 6학년</strong>
              <ol aria-label="초등 6학년 레벨" className="seum-level-scale">
                <li>L1</li>
                <li>L2</li>
                <li>L3</li>
                <li>L4</li>
                <li>L5</li>
                <li>L6</li>
              </ol>
            </div>
          </div>
          <div className="seum-level-bottom">
            <p>
              학년별 교육 목표와 현재 레벨을 바탕으로 개인 교육 방향을 안내합니다. <br />
              세부 과정 및 반 편성은 입학 상담에서 안내합니다.
            </p>
            <Link className="btn btn-navy" to="/gifted/consultation?stage=elementary#consult-request">
              입학 상담 문의
            </Link>
          </div>
          <p className="fineprint">
            L1~L6은 역량 수준을 살펴보기 위한 설계 체계입니다. 실제 학년별 평가 과제·반 편성 및 운영 기준은 검증과 운영
            확정에 따라 안내합니다.
          </p>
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
                학부모가 궁금한 건 <br />
                아이의 무엇이 달라졌는가입니다.
              </h2>
              <p>
                수업에서 마주한 질문과 아이가 만든 결과물을 통해 성장 과정과 다음 교육 목표를 함께 확인하는 체계를
                설계했습니다.
              </p>
            </div>
            <div className="elem-growth-grid">
              <article>
                <h3>SAI 입시 구술 역량검사</h3>
                <p>객관식, 글쓰기, 말하기를 통해 현재의 역량별 강점과 보완점을 파악하고 다음 학습 목표를 세웁니다.</p>
                <Link className="textlink" to="/gifted/sai">
                  SAI 역량검사 알아보기
                </Link>
              </article>
              <article>
                <h3>수업 관찰 및 피드백</h3>
                <p>질문의 의도를 이해했는지, 스스로 근거를 찾았는지, 다른 의견을 듣고 수정했는지를 관찰합니다.</p>
                <Link className="textlink" to="/gifted/method#record">
                  세움 성장 기록 보기
                </Link>
              </article>
              <article>
                <h3>세움 학습 포트폴리오</h3>
                <p>독서·토론·탐구 결과물과 글쓰기 수정 전후, 구술 영상 등 학습의 과정을 누적할 수 있도록 설계합니다.</p>
                <Link className="textlink" to="/gifted/elements#growth-system">
                  성장 관리 보기
                </Link>
              </article>
            </div>
            <div className="elem-parent-report">
              <div>
                <h3>
                  ‘발표를 잘했어요’ 대신 <br />
                  구체적인 행동으로 설명합니다.
                </h3>
                <p>실제 학생 기록이 아닌 학부모 상담용 예시입니다.</p>
              </div>
              <div className="elem-report-note">
                <b>이번 수업에서 관찰한 행동</b>
                <p>결론과 이유를 스스로 말하고, 기사에서 찾은 사실을 한 가지 근거로 제시했습니다.</p>
                <b>다음 학습 목표</b>
                <p>다른 자료와 비교해서 근거가 충분한지 판단하고, 꼬리질문에 새로운 정보를 더합니다.</p>
              </div>
            </div>
            <p className="fineprint">SAI 평가 기준과 제공 방식은 시범 검사 및 운영 검증을 거쳐 확정됩니다.</p>
          </div>
        </section>
        <section className="section section-width" id="path">
          <div className="section-head">
            <h2>
              초등의 생각하는 힘이 <br />
              다음 배움의 밑바탕이 됩니다.
            </h2>
            <p>
              모든 아이가 입시를 미리 준비할 필요는 없습니다. 다만 스스로 탐구하고 자신의 생각을 설명하는 경험은
              학교생활과 입시 모두에 필요한 기초입니다.
            </p>
          </div>
          <div className="elem-path-grid">
            <article>
              <span>현재 · 초등부</span>
              <h3>문해력과 구술의 기초</h3>
              <p>질문 이해, 자신의 생각 표현, 근거와 경험, 협력·탐구 습관을 키웁니다.</p>
            </article>
            <article>
              <span>필요한 학생의 목표</span>
              <h3>영재원·국제중 구술 준비</h3>
              <p>자기주도 학습과 탐구 경험을 구체적으로 설명하고 질문에 대응하는 역량을 연결합니다.</p>
            </article>
            <article>
              <span>다음 성장 단계</span>
              <h3>중등 탐구·고입 구술</h3>
              <p>제시문 분석, 자료 검증, 진로 탐구와 수행평가 발표를 심화합니다.</p>
              <Link className="textlink" to="/gifted/middle">
                중등부 교육 방향
              </Link>
            </article>
          </div>
          <p className="fineprint">
            개별 학교의 전형 및 전문 입시 대비는 정규 초등 교육과 별도로 목표에 맞추어 안내합니다. 입시 결과를 보장하지
            않습니다.
          </p>
        </section>
        <section className="elem-band">
          <div className="section section-width elem-faq-layout">
            <div className="section-head">
              <h2>
                초등부 입학 전 <br />
                궁금한 점
              </h2>
            </div>
            <div className="elem-faq">
              <details>
                <summary>책을 좋아하지 않거나 말수가 적어도 참여할 수 있나요?</summary>
                <p>
                  그렇습니다. 아이의 학년과 현재 읽기·표현 수준을 함께 살펴 출발점을 정하고, 짧은 질문과 구체적인
                  경험부터 자신의 언어로 설명하는 연습을 진행합니다.
                </p>
              </details>
              <details>
                <summary>독서논술 학원, 어린이 스피치 학원과 무엇이 다른가요?</summary>
                <p>
                  읽고 쓰는 활동에 구술과 꼬리질문, 자료 판단, 탐구를 연결합니다. 세움의 행동 기반 6대 역량 기준을
                  토대로 수업에서 확인할 행동과 다음 학습 목표를 설정한다는 점이 다릅니다.
                </p>
              </details>
              <details>
                <summary>영재원이나 국제중 입시 준비만 하는 과정인가요?</summary>
                <p>
                  아니요. 초등부 정규 과정은 AI 시대에 필요한 생각·판단·표현·탐구 역량을 기르는 데 중점을 둡니다. 개별
                  입시 목표가 있다면 상담을 통해 별도 준비 방향을 안내합니다.
                </p>
              </details>
              <details>
                <summary>반 편성이나 수강료는 어떻게 확인하나요?</summary>
                <p>
                  학년과 아이의 현재 역량을 고려해 적합한 교육 방향을 상담합니다. 모집 일정, 실제 수업 시간 및 수강료는
                  확정 후 안내됩니다.
                </p>
              </details>
            </div>
          </div>
        </section>
        <section className="method-final-cta">
          <div className="section section-width">
            <div>
              <h2>
                아이의 첫 질문이, <br />
                미래를 이끄는 힘이 되도록.
              </h2>
              <p>현재 역량에 맞는 초등 교육의 출발점을 함께 찾습니다.</p>
            </div>
            <div className="actions">
              <Link className="btn btn-gold" to="/gifted/consultation?stage=elementary#consult-request">
                초등부 입학 상담 안내
              </Link>
              <Link className="btn btn-ghost" to="/gifted/sai">
                SAI 검사 안내
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
