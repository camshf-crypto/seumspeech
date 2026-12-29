// 세움영재원 — 입시 구술 설명회 (/gifted/briefing)
import { useState } from "react";
import { copyText } from "../../components/academy/AcademyLayout";
import { Link } from "react-router-dom";

export default function AcademyBriefing() {
  const [grade, setGrade] = useState("");
  const [topic, setTopic] = useState("");
  const [status, setStatus] = useState("");
  const memo = [
    "안녕하세요. 세움영재원 입시 구술 설명회 일정과 참석 방법을 문의드립니다.",
    grade && `학생 학년: ${grade}`,
    topic && `관심 주제: ${topic}`,
  ]
    .filter(Boolean)
    .join("\n");
  const copyMemo = async () => {
    const ok = await copyText(memo);
    setStatus(ok ? "문의 문구를 복사했습니다. 카카오톡에서 붙여넣어 보내주세요." : "문구를 직접 선택해 복사해 주세요.");
  };
  return (
    <div className="academy brief-page">
      <main>
        <section className="brief-hero section-width">
          <div className="brief-hero-copy">
            <h1>
              공부 잘하는 아이를 넘어,
              <br />
              <em>
                자신의 역량을 증명하는 <br />
                아이로.
              </em>
            </h1>
            <p>
              AI가 답을 알려주는 시대, 아이에게 정말 필요한 힘은 무엇일까요? 초등부터 고등까지 이어지는 세움의 구술
              교육과 진로·입시 준비 전략을 학부모님께 소개합니다.
            </p>
            <div className="brief-next">
              <div>
                <strong>마포센터 학부모 설명회</strong>
                <span>다음 일정 준비 중 · 초·중·고 학부모 대상</span>
              </div>
              <a href="#brief-request">일정 문의</a>
            </div>
            <div className="actions">
              <a className="btn btn-navy" href="#brief-request">
                설명회 일정 및 참석 문의
              </a>
              <a className="btn btn-outlined" href="#brief-agenda">
                설명회 내용 보기
              </a>
            </div>
          </div>
          <figure className="brief-hero-visual">
            <img
              src="/academy/assets/high-interview.jpg"
              alt="학생이 자신의 생각을 면접관에게 설명하는 구술 면접 수업 연출 이미지"
            />
            <figcaption>
              <b>생각을 말로, 역량을 입시 경쟁력으로.</b>
              <span>세움영재원 · 수업 연출 이미지</span>
            </figcaption>
          </figure>
        </section>
        <section className="brief-key-band">
          <div className="section-width brief-key">
            <div>
              <span>초등</span>
              <strong>역량을 형성하는 시기</strong>
              <p>질문 · 사고 · 판단 · 표현</p>
            </div>
            <div>
              <span>중등</span>
              <strong>역량을 활용하는 시기</strong>
              <p>수행평가 · 탐구 · 진로 · 고입</p>
            </div>
            <div>
              <span>고등</span>
              <strong>역량을 증명하는 시기</strong>
              <p>학생부 · 전공 탐구 · 대입 구술</p>
            </div>
          </div>
        </section>
        <section className="section section-width brief-parent">
          <div className="section-head">
            <h2>
              지금 잘하고 있는 공부가, <br />
              아이의 미래까지 연결되고 있을까요?
            </h2>
            <p>학교 성적만으로는 발견하기 어려운 아이의 역량과 앞으로의 준비 방향을 함께 살펴봅니다.</p>
          </div>
          <div className="brief-parent-grid">
            <article>
              <span>초등 학부모</span>
              <h3>
                책도 많이 읽고 공부도 하는데, <br />
                자신의 생각은 잘 못 말해요.
              </h3>
              <p>교과 지식을 스스로 이해하고, 설명하고, 질문하는 힘은 어떻게 길러야 할까요?</p>
            </article>
            <article>
              <span>중등 학부모</span>
              <h3>
                수행평가와 진로 활동은 늘어나는데, <br />
                무엇부터 해야 할지 모르겠어요.
              </h3>
              <p>교과 탐구와 학교생활, 진로 방향을 고입 준비와 어떻게 연결할 수 있을까요?</p>
            </article>
            <article>
              <span>고등 학부모</span>
              <h3>
                내신과 활동은 준비했는데, <br />
                면접에서 경쟁력을 보여줄 수 있을까요?
              </h3>
              <p>학생부에 담긴 활동을 전공에 대한 이해와 자신만의 이야기로 연결하려면 무엇이 필요할까요?</p>
            </article>
          </div>
        </section>
        <section className="brief-agenda-band" id="brief-agenda">
          <div className="section section-width">
            <div className="section-head">
              <h2>
                한 번의 설명회로 <br />
                교육의 방향을 잡을 수 있도록.
              </h2>
              <p>
                입시 정보에 그치지 않고, 학년별로 어떤 역량과 준비가 필요한지 구체적으로 다루는 설명회로 기획하고
                있습니다.
              </p>
            </div>
            <div className="brief-agenda-grid">
              <article>
                <h3>
                  무엇을 아는가에서 <br />
                  무엇을 할 수 있는가로
                </h3>
                <p>
                  정답을 외우는 능력을 넘어 정보를 판단하고, 질문하고, 자신의 의견을 근거와 함께 전달하는 힘의 중요성을
                  살펴봅니다.
                </p>
                <ul>
                  <li>AI 시대에 필요한 핵심 역량</li>
                  <li>지식과 실제 역량의 차이</li>
                  <li>입시 구술 교육의 의미</li>
                </ul>
              </article>
              <article>
                <h3>
                  초등부터 대입까지 <br />
                  구술 준비의 연결
                </h3>
                <p>
                  각 학년의 교육 목표를 살펴보고, 현재의 수업과 학교 활동이 다음 학년의 성장으로 연결되는 방법을
                  안내합니다.
                </p>
                <ul>
                  <li>초등 사고·표현 역량 교육</li>
                  <li>중등 수행평가·탐구·진로 설계</li>
                  <li>고등 학생부·전공 탐구·면접</li>
                </ul>
              </article>
              <article>
                <h3>
                  한 번의 답변이 아닌 <br />
                  아이의 성장 과정을 확인
                </h3>
                <p>
                  세움의 역량 교육 체계인 SEUM Elements와 SAI 입시 구술 역량검사의 설계 방향을 통해 어떤 기준으로 성장을
                  살피는지 소개합니다.
                </p>
                <ul>
                  <li>학년별 구술 질문과 교육 사례</li>
                  <li>역량 기준과 단계별 성장</li>
                  <li>우리 아이의 교육 방향 설정</li>
                </ul>
              </article>
            </div>
            <p className="brief-agenda-note">상세 진행 구성 및 질의응답 방식은 회차별 일정 안내 시 확정됩니다.</p>
          </div>
        </section>
        <section className="section section-width brief-example">
          <div className="section-head">
            <h2>
              똑같은 관심도, 어떻게 설명하느냐에 따라 <br />
              아이의 역량은 다르게 드러납니다.
            </h2>
            <p>단순한 희망 진로를 자기 주도적인 탐구 경험으로 연결하는 구술 교육의 예시입니다.</p>
          </div>
          <div className="brief-question">
            <span>구술 질문 예시 · 고등부</span>
            <h3>정치외교학과에 지원하려는 이유는 무엇인가요?</h3>
          </div>
          <div className="brief-comparison">
            <article className="brief-before">
              <span>관심을 표현하는 답변</span>
              <blockquote>“통일 문제에 관심이 많아서 정치외교학을 공부하고 싶습니다.”</blockquote>
              <div className="brief-tags">
                <span>관심 분야</span>
                <span>희망 진로</span>
              </div>
              <p>관심의 방향은 보이지만 직접 탐구하거나 행동한 경험은 아직 드러나지 않습니다.</p>
            </article>
            <div className="brief-compare-divider" aria-hidden="true">
              →
            </div>
            <article className="brief-after">
              <span>관심을 탐구와 실천으로 연결한 답변</span>
              <blockquote>
                “통일과 국제 문제에 관심을 갖던 중 난민 수용에 관한 기사를 읽었습니다. 난민 정책이 실제로 어떻게
                결정되는지 궁금해 관련 기관에 이메일로 질의했습니다. 직접적인 답변을 얻지는 못했지만, 사회 문제를 여러
                관점에서 이해하고 질문하는 미래 시민의 태도가 중요하다는 것을 배웠습니다.”
              </blockquote>
              <div className="brief-tags">
                <span>주도적 탐구</span>
                <span>실제 행동</span>
                <span>성찰</span>
              </div>
              <p>관심 분야를 질문과 행동으로 확장하고, 그 과정에서 배운 내용을 스스로 설명합니다.</p>
            </article>
          </div>
          <p className="brief-caption">
            교육 방향을 보여주기 위해 재구성한 가상의 답변 예시입니다. 실제 학생 답변이나 합격 보장 사례가 아닙니다.
          </p>
          <div className="brief-explain-callout">
            <div>
              <strong>세움은 모범답안을 외우게 하는 교육을 지향하지 않습니다.</strong>
              <p>
                아이의 진짜 관심에서 질문이 시작되고, 탐구와 경험이 쌓여 자신만의 설명으로 이어지는 교육을 추구합니다.
              </p>
            </div>
            <Link className="btn btn-outlined" to="/gifted/method">
              세움 교육법 보기
            </Link>
          </div>
        </section>
        <section className="brief-roadmap-band">
          <div className="section section-width">
            <div className="section-head">
              <h2>
                아이가 성장할수록 <br />
                준비의 깊이도 달라져야 합니다.
              </h2>
              <p>설명회에서는 초·중·고가 연결되는 세움의 교육 방향을 안내합니다.</p>
            </div>
            <div className="brief-roadmap">
              <article>
                <div className="brief-roadmap-head">
                  <span>초등부 · 역량 형성</span>
                  <h3>스스로 생각하는 아이</h3>
                </div>
                <div className="brief-roadmap-body">
                  <p>교과와 일상 속 질문을 통해 자신의 생각을 구조화하고, 이유와 근거를 표현하는 습관을 기릅니다.</p>
                  <div>질문력 · 사고력 · 판단력 · 구술 표현력</div>
                  <Link to="/gifted/elementary" className="textlink">
                    초등부 교육 과정
                  </Link>
                </div>
              </article>
              <article>
                <div className="brief-roadmap-head">
                  <span>중등부 · 역량 활용</span>
                  <h3>역량을 경쟁력으로</h3>
                </div>
                <div className="brief-roadmap-body">
                  <p>교과 탐구와 수행평가, 진로 활동을 연결하여 주도적인 학교생활과 고입 준비의 방향을 잡습니다.</p>
                  <div>수행평가 · 교과 탐구 · 진로 로드맵 · 고입</div>
                  <Link to="/gifted/middle" className="textlink">
                    중등부 교육 과정
                  </Link>
                </div>
              </article>
              <article>
                <div className="brief-roadmap-head">
                  <span>고등부 · 역량 증명</span>
                  <h3>경쟁력을 입시로</h3>
                </div>
                <div className="brief-roadmap-body">
                  <p>
                    학생부와 전공 탐구 경험을 분석하고, 대입에서 자신의 학업 역량과 성장 과정을 설명하도록 준비합니다.
                  </p>
                  <div>학생부 · 전공 탐구 · 대입컨설팅 · 구술면접</div>
                  <Link to="/gifted/high" className="textlink">
                    고등부 교육 과정
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="section section-width brief-team">
          <div className="section-head">
            <h2>구술과 입시를 이해하는 전문 교육진</h2>
          </div>
          <div className="brief-team-layout">
            <img src="/academy/assets/director.jpg" alt="김지윤 세움영재원 대표" loading="lazy" />
            <div>
              <h3>
                김지윤 <span>대표</span>
              </h3>
              <b className="brief-team-role">세움러닝 · 세움영재원</b>
              <ul className="brief-credentials">
                <li>공영방송 아나운서 출신</li>
                <li>경희대학교 언론정보대학원 석사</li>
                <li>前 EBS 『생생말틀 중국어』 기획팀장</li>
                <li>4,000명 이상의 스피치·면접 코칭 경험</li>
                <li>입시·진로 교육 플랫폼 비커스(BKURS) 개발</li>
                <li>『우아한 대화법』 저자</li>
              </ul>
              <div className="brief-team-callout">
                <strong>전직 입학사정관 및 전·현직 아나운서 출신 교육진</strong>
                <p>입시와 구술 표현의 전문성을 바탕으로 세움만의 공통 역량 기준과 교육 체계를 만듭니다.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="brief-request-band" id="brief-request">
          <div className="section section-width brief-request-layout">
            <div className="brief-request-copy">
              <h2>
                아이의 미래를 준비하는 <br />첫 번째 시간.
              </h2>
              <p>입시 구술 설명회 일정이 궁금하다면 현재 학년과 관심 분야를 선택하고 카카오톡으로 문의해 주세요.</p>
              <div className="brief-event-info">
                <dl>
                  <div>
                    <dt>대상</dt>
                    <dd>초등·중등·고등 학부모</dd>
                  </div>
                  <div>
                    <dt>일정</dt>
                    <dd>다음 일정 준비 중</dd>
                  </div>
                  <div>
                    <dt>예정 장소</dt>
                    <dd>마포 대흥역 세움영재원</dd>
                  </div>
                  <div>
                    <dt>참가비 및 정원</dt>
                    <dd>회차별 확정 후 안내</dd>
                  </div>
                </dl>
                <Link to="/gifted/center" className="brief-location">
                  센터 오시는 길 확인
                </Link>
              </div>
            </div>
            <div className="brief-form">
              <h3>설명회 일정 문의하기</h3>
              <p>선택 내용으로 문의 문구를 만들고 카카오톡에서 전송할 수 있습니다.</p>
              <label htmlFor="brief-grade">학생의 학년</label>
              <select
                id="brief-grade"
                value={grade}
                onChange={(e) => {
                  setGrade(e.target.value);
                  setStatus("");
                }}
              >
                <option value="">학년 선택 (선택 사항)</option>
                <option>초등부</option>
                <option>중등부</option>
                <option>고등부</option>
                <option>두 자녀 이상 / 기타</option>
              </select>
              <label htmlFor="brief-topic">가장 관심 있는 주제</label>
              <select
                id="brief-topic"
                value={topic}
                onChange={(e) => {
                  setTopic(e.target.value);
                  setStatus("");
                }}
              >
                <option value="">관심 주제 선택 (선택 사항)</option>
                <option>AI 시대 구술 역량 교육</option>
                <option>초등 사고력·표현력 교육</option>
                <option>중등 수행평가·진로·고입</option>
                <option>고등 학생부·대입 구술면접</option>
                <option>SAI 진단 및 교육 시스템</option>
              </select>
              <div className="brief-memo">
                <div>
                  <b>카카오톡 문의 문구</b>
                  <span>자동 생성</span>
                </div>
                <pre id="brief-message" aria-live="polite">
                  {memo}
                </pre>
              </div>
              <div className="brief-form-actions">
                <button className="btn btn-outlined" id="brief-copy" onClick={copyMemo} type="button">
                  문의 문구 복사
                </button>
                <a className="btn btn-navy" href="https://pf.kakao.com/_YyATxb" target="_blank" rel="noopener">
                  카카오톡 문의
                </a>
              </div>
              <p role="status" id="brief-status">
                {status}
              </p>
              <p className="brief-form-note">
                설명회 일정·장소·진행 교육진은 아직 확정 전입니다. 문의 문구는 서버에 전송되거나 저장되지 않으며,
                카카오톡으로 직접 보내야 문의가 접수됩니다.
              </p>
            </div>
          </div>
        </section>
        <section className="section section-width brief-faq">
          <div className="section-head">
            <h2>설명회가 궁금해요.</h2>
          </div>
          <details>
            <summary>초등 저학년도 설명회를 들어볼 수 있나요?</summary>
            <p>
              구술 역량을 언제부터 어떻게 준비할지 고민하는 학부모님이라면 문의하실 수 있습니다. 회차별 대상 학년은 일정
              확정 시 안내합니다.
            </p>
          </details>
          <details>
            <summary>설명회 참석 후 반드시 수강을 등록해야 하나요?</summary>
            <p>
              설명회는 교육 방향과 프로그램을 이해하는 자리입니다. 수강 여부는 교육 내용과 상담을 확인하고 결정하시면
              됩니다.
            </p>
          </details>
          <details>
            <summary>설명회와 1:1 입학 상담은 어떤 차이가 있나요?</summary>
            <p>
              설명회는 학년별 교육 방향과 입시 구술 교육 시스템을 소개하며, 1:1 상담은 아이의 상황과 관심 분야에 맞춰
              개별 교육 방향을 살펴봅니다. <Link to="/gifted/consultation">1:1 입학 상담 안내</Link>
            </p>
          </details>
          <details>
            <summary>다음 설명회 일정은 어디서 확인할 수 있나요?</summary>
            <p>다음 회차는 준비 중입니다. 카카오톡을 통해 일정과 참가 방법을 문의해 주세요.</p>
          </details>
        </section>
      </main>
    </div>
  );
}
