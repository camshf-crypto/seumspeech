// 세움영재원 — 1:1 입학 상담 (/gifted/consultation)
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { copyText } from "../../components/academy/AcademyLayout";

// 학년별 상세 학년과 관심 교육 — 글을 고치려면 여기만 고치면 된다
const OPTIONS = {
  elementary: {
    name: "초등부",
    grades: ["초등 3학년", "초등 4학년", "초등 5학년", "초등 6학년"],
    interests: [
      "질문력·사고력·판단력",
      "말하기·발표 자신감",
      "독서·구술·기초 탐구",
      "영재원·국제중 구술 기초",
      "수업 방식·일정·비용",
      "교육 방향 상담",
    ],
  },
  middle: {
    name: "중등부",
    grades: ["중등 1학년", "중등 2학년", "중등 3학년"],
    interests: [
      "수행평가·발표",
      "교과 탐구 및 보고서",
      "진로 로드맵·학생부",
      "특목고·자사고 등 고입 준비",
      "수업 방식·일정·비용",
      "교육 방향 상담",
    ],
  },
  high: {
    name: "고등부",
    grades: ["고등 1학년", "고등 2학년", "고등 3학년"],
    interests: [
      "전공 탐구·진로 설계",
      "수행평가·탐구 활동",
      "학생부·대입 컨설팅",
      "제시문·전공·대입 면접",
      "수업 방식·일정·비용",
      "교육 방향 상담",
    ],
  },
};
const STAGES = Object.keys(OPTIONS);
const EMPTY = { elementary: [], middle: [], high: [] };

export default function AcademyConsult() {
  const { search } = useLocation();
  const preset = new URLSearchParams(search).get("stage");
  const [stage, setStageValue] = useState(STAGES.includes(preset) ? preset : "elementary");
  const [grades, setGrades] = useState({});
  const [picked, setPicked] = useState(EMPTY);
  const [extra, setExtra] = useState("");
  const [message, setMessage] = useState("");
  const setStage = (s) => {
    setStageValue(s);
    setMessage("");
  };
  // 과정 페이지에서 "?stage=middle" 처럼 넘어오면 그 학년을 골라 둔다
  useEffect(() => {
    if (STAGES.includes(preset)) setStageValue(preset);
  }, [preset]);
  const option = OPTIONS[stage];
  const grade = grades[stage] || "";
  const chosen = option.interests.filter((v) => picked[stage].includes(v));
  const toggle = (v) => {
    setPicked((p) => ({ ...p, [stage]: p[stage].includes(v) ? p[stage].filter((x) => x !== v) : [...p[stage], v] }));
    setMessage("");
  };
  const memo = [
    "안녕하세요. 세움영재원 1:1 입학 상담 문의드립니다.",
    `학생 학년: ${grade || option.name}`,
    `관심 교육: ${chosen.length ? chosen.join(", ") : "아직 정하지 않았습니다."}`,
    extra.trim() && `추가 질문: ${extra.trim()}`,
    "상담 가능 일정과 교육 과정을 안내받고 싶습니다.",
  ]
    .filter(Boolean)
    .join("\n");
  const copyMemo = async () => {
    const ok = await copyText(memo);
    setMessage(
      ok
        ? "복사했어요. 카카오톡 상담 채팅창에 붙여넣고 직접 보내주세요."
        : "자동 복사가 어려워요. 위 문의 문구를 직접 선택해 복사해 주세요.",
    );
  };
  return (
    <div className="academy consultation-page">
      <main>
        <section className="consult-hero section-width">
          <div className="consult-hero-copy">
            <h1>
              우리 아이에게 필요한 교육,
              <br />
              <em>어디서부터 시작해야 할까요?</em>
            </h1>
            <p>
              아이마다 공부하는 방식도, 말하는 힘도, 입시 목표도 다릅니다. 지금의 고민과 앞으로의 목표를 함께 살펴보고,
              학년과 상황에 맞는 교육 방향을 찾아갑니다.
            </p>
            <div className="consult-hero-callout">
              <strong>수강 등록을 결정하기 전에</strong>
              <span>아이의 현재 고민과 필요한 교육부터 이야기해 보세요.</span>
            </div>
            <div className="actions">
              <a className="btn btn-navy" href="#consult-request">
                1:1 입학 상담 문의
              </a>
              <a className="btn btn-outlined" href="#consult-content">
                상담 내용 알아보기
              </a>
            </div>
          </div>
          <figure className="consult-hero-visual">
            <img
              src="/academy/assets/method-classroom.jpg"
              alt="학생이 자료를 바탕으로 자신의 생각을 발표하는 수업 연출 이미지"
            />
            <figcaption>
              <b>아이의 가능성부터 살피는 교육</b>
              <span>세움영재원 · 수업 연출 이미지</span>
            </figcaption>
          </figure>
        </section>
        <section className="consult-start-band">
          <div className="section-width consult-start-inner">
            <div>
              <b>초등부</b>
              <span>질문력·사고력·표현력</span>
            </div>
            <div>
              <b>중등부</b>
              <span>수행평가·진로·고입</span>
            </div>
            <div>
              <b>고등부</b>
              <span>학생부·전공 탐구·대입 구술</span>
            </div>
          </div>
        </section>
        <section className="section section-width" id="consult-content">
          <div className="section-head">
            <h2>
              어떤 수업을 들을지보다, <br />왜 그 교육이 필요한지부터.
            </h2>
            <p>
              점수나 학년만 보고 과정을 추천하지 않습니다. 학부모의 고민, 학생의 관심과 준비 상황을 함께 듣고 교육의
              우선순위를 정합니다.
            </p>
          </div>
          <div className="consult-content-grid">
            <article>
              <h3>아이의 고민과 강점</h3>
              <p>학교생활, 학습 습관, 생각을 말하는 방식, 발표·구술에 대한 고민을 함께 살펴봅니다.</p>
              <ul>
                <li>잘하는 것과 어려워하는 것</li>
                <li>학교 활동 및 기존 교육 경험</li>
                <li>학부모와 학생이 바라는 변화</li>
              </ul>
            </article>
            <article>
              <h3>지금 필요한 역량</h3>
              <p>초등부터 대입까지 세움의 교육 체계를 기준으로 현재 학년에 필요한 교육 방향을 안내합니다.</p>
              <ul>
                <li>질문·사고·판단·구술 표현</li>
                <li>수행평가 및 탐구 준비</li>
                <li>진로·고입·대입 목표</li>
              </ul>
            </article>
            <article>
              <h3>우리 아이에게 맞는 과정</h3>
              <p>교육 목표를 바탕으로 적절한 프로그램과 수업 방식, 운영 일정, 수강 안내를 함께 확인합니다.</p>
              <ul>
                <li>학년별 교육 프로그램</li>
                <li>수업 운영 방식과 일정</li>
                <li>수강료 및 등록 안내</li>
              </ul>
            </article>
          </div>
        </section>
        <section className="consult-grade-band">
          <div className="section section-width">
            <div className="section-head">
              <h2>같은 고민도, 학년에 따라 교육 방향이 달라집니다.</h2>
              <p>지금 아이의 상황과 앞으로의 목표에 맞춰 이야기합니다.</p>
            </div>
            <div className="consult-grade-grid">
              <article>
                <div className="consult-grade-photo">
                  <img
                    src="/academy/assets/elementary-classroom.jpg"
                    alt="초등학생들이 생각을 나누는 수업 연출 이미지"
                    loading="lazy"
                  />
                </div>
                <div className="consult-grade-copy">
                  <span>초3–초6</span>
                  <h3>초등부 · 역량 형성</h3>
                  <p>책은 읽는데 자기 생각을 말하기 어려워요. 발표나 구술의 기초를 만들어 주고 싶어요.</p>
                  <strong>질문력·사고력·판단력·구술 표현력</strong>
                  <div className="consult-grade-actions">
                    <Link className="btn btn-outlined" to="/gifted/elementary">
                      교육 과정
                    </Link>
                    <a className="btn btn-navy" href="#consult-request" onClick={() => setStage("elementary")}>
                      초등 상담
                    </a>
                  </div>
                </div>
              </article>
              <article>
                <div className="consult-grade-photo">
                  <img
                    src="/academy/assets/middle-classroom.jpg"
                    alt="중학생이 자료를 분석하고 토의하는 수업 연출 이미지"
                    loading="lazy"
                  />
                </div>
                <div className="consult-grade-copy">
                  <span>중1–중3</span>
                  <h3>중등부 · 역량 활용</h3>
                  <p>수행평가와 탐구 발표, 진로 선택 및 고입 준비까지 어떤 방향으로 준비해야 할까요?</p>
                  <strong>수행평가·교과 탐구·진로 로드맵·고입</strong>
                  <div className="consult-grade-actions">
                    <Link className="btn btn-outlined" to="/gifted/middle">
                      교육 과정
                    </Link>
                    <a className="btn btn-navy" href="#consult-request" onClick={() => setStage("middle")}>
                      중등 상담
                    </a>
                  </div>
                </div>
              </article>
              <article>
                <div className="consult-grade-photo">
                  <img
                    src="/academy/assets/high-interview.jpg"
                    alt="고등학생 모의면접 수업 연출 이미지"
                    loading="lazy"
                  />
                </div>
                <div className="consult-grade-copy">
                  <span>고1–고3</span>
                  <h3>고등부 · 역량 증명</h3>
                  <p>전공을 선택하고 학생부의 방향을 잡고 싶어요. 대입 구술·면접을 체계적으로 준비하고 싶어요.</p>
                  <strong>진로·학생부 분석·전공 탐구·대입컨설팅</strong>
                  <div className="consult-grade-actions">
                    <Link className="btn btn-outlined" to="/gifted/high">
                      교육 과정
                    </Link>
                    <a className="btn btn-navy" href="#consult-request" onClick={() => setStage("high")}>
                      고등 상담
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="section section-width consult-flow">
          <div className="section-head">
            <h2>입학 상담은 이렇게 진행됩니다.</h2>
          </div>
          <div className="consult-step-grid">
            <article>
              <span>1단계</span>
              <h3>상담 문의</h3>
              <p>학년과 관심 교육, 현재 고민을 알려주세요.</p>
            </article>
            <article>
              <span>2단계</span>
              <h3>상담 일정 조율</h3>
              <p>카카오 상담을 통해 가능 일정과 상담 방법을 확인합니다.</p>
            </article>
            <article>
              <span>3단계</span>
              <h3>1:1 입학 상담</h3>
              <p>지금의 준비 상황과 교육 목표를 바탕으로 적합한 교육 방향을 안내합니다.</p>
            </article>
            <article>
              <span>4단계</span>
              <h3>프로그램 안내</h3>
              <p>수업 방식과 수강료, 일정 및 등록 절차를 확인하고 선택합니다.</p>
            </article>
          </div>
          <div className="consult-sai">
            <div>
              <h3>우리 아이의 역량부터 확인하고 싶다면?</h3>
              <p>
                SAI는 입학 상담과 별도로 준비 중인 역량검사입니다. 현재는 무료 학년별 구술 질문을 체험해 볼 수 있습니다.
              </p>
            </div>
            <Link className="btn btn-outlined" to="/gifted/sai">
              SAI 진단 알아보기
            </Link>
          </div>
        </section>
        <section className="consult-request-band" id="consult-request">
          <div className="section section-width consult-request-layout">
            <div className="consult-request-intro">
              <h2>
                우리 아이에 대해 <br />
                조금만 알려주세요.
              </h2>
              <p>
                상담 전에 아이의 학년과 관심 있는 교육을 선택해 주세요. 문의 내용을 정리한 후 카카오톡에서 담당자와 상담
                일정을 조율할 수 있습니다.
              </p>
              <div className="consult-request-privacy">
                <strong>부담 없이 문의할 수 있도록</strong>
                <p>
                  이 페이지에서는 학생 이름, 학교명, 연락처를 수집하지 않습니다. 선택 내용은 문의 문구를 만드는 데만
                  사용하며 서버에 전송하거나 저장하지 않습니다.
                </p>
              </div>
              <a className="consult-direct" href="https://pf.kakao.com/_YyATxb" target="_blank" rel="noopener">
                바로 세움스피치 카카오 상담 이용하기
              </a>
              <p className="consult-channel-note">
                현재 연결된 채널은 기존 세움스피치 카카오 상담입니다. 영재원 전용 예약·운영 방식은 확정 후 안내할
                예정입니다.
              </p>
            </div>
            <div className="consult-form-card">
              <h3>상담 문의 내용 정리</h3>
              <p className="form-description">선택하신 내용을 카카오톡에 붙여넣어 주세요.</p>
              <fieldset className="consult-field">
                <legend>
                  학생의 학년 <span>필수</span>
                </legend>
                <div className="consult-stage-options">
                  {STAGES.map((s) => (
                    <label key={s}>
                      <input type="radio" name="stage" value={s} checked={stage === s} onChange={() => setStage(s)} />
                      <span>{OPTIONS[s].name}</span>
                    </label>
                  ))}
                </div>
                <label className="consult-grade-label" htmlFor="consult-grade-select">
                  상세 학년
                </label>
                <select
                  id="consult-grade-select"
                  value={grade}
                  onChange={(e) => {
                    setGrades((g) => ({ ...g, [stage]: e.target.value }));
                    setMessage("");
                  }}
                >
                  <option value="">학년 선택 (선택 사항)</option>
                  {option.grades.map((g) => (
                    <option key={g}>{g}</option>
                  ))}
                </select>
              </fieldset>
              <fieldset className="consult-field">
                <legend>
                  관심 교육 <span>복수 선택</span>
                </legend>
                <div id="consult-interests" className="consult-interest-grid">
                  {option.interests.map((v) => (
                    <label key={v}>
                      <input type="checkbox" checked={picked[stage].includes(v)} onChange={() => toggle(v)} />
                      <span>{v}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="consult-field-label" htmlFor="consult-questions">
                추가로 궁금한 점 <span>선택</span>
              </label>
              <textarea
                id="consult-questions"
                rows={3}
                maxLength={300}
                value={extra}
                onChange={(e) => {
                  setExtra(e.target.value);
                  setMessage("");
                }}
                placeholder="예: 수업 방식과 일정이 궁금합니다. (학생 이름, 학교명, 연락처 제외)"
              ></textarea>
              <div className="consult-memo">
                <div>
                  <b>카카오톡 문의 문구</b>
                  <span>자동 생성</span>
                </div>
                <pre id="consult-memo-content" aria-live="polite">
                  {memo}
                </pre>
              </div>
              <div className="consult-form-actions">
                <button type="button" className="btn btn-outlined" id="consult-copy" onClick={copyMemo}>
                  문의 문구 복사
                </button>
                <a className="btn btn-navy" href="https://pf.kakao.com/_YyATxb" target="_blank" rel="noopener">
                  카카오톡 상담하기
                </a>
              </div>
              <p id="consult-message" aria-live="polite" className="consult-message">
                {message}
              </p>
              <p className="consult-form-note">
                복사 및 카카오톡 이동만으로 상담이 자동 접수되지는 않습니다. 채팅창에서 직접 문의를 보내주세요.
              </p>
            </div>
          </div>
        </section>
        <section className="section section-width consult-faq">
          <div className="section-head">
            <h2>입학 상담이 궁금해요.</h2>
          </div>
          <details>
            <summary>상담을 받으면 꼭 수강 등록을 해야 하나요?</summary>
            <p>
              교육 방향과 수강 과정이 궁금한 단계에서도 문의할 수 있습니다. 상담에서 적합한 교육 과정과 운영 내용을
              확인한 후 결정하시면 됩니다.
            </p>
          </details>
          <details>
            <summary>상담 전에 무엇을 준비하면 좋을까요?</summary>
            <p>
              아이의 학년, 학교생활이나 발표·탐구에서 느끼는 고민, 현재 관심 분야와 교육 목표를 미리 정리해 오시면
              좋습니다. 학생부나 활동 자료 등은 필요한 경우 상담 담당자와 별도로 확인해 주세요.
            </p>
          </details>
          <details>
            <summary>SAI 검사를 반드시 받아야 하나요?</summary>
            <p>
              아닙니다. 입학 상담과 SAI 검사는 별도로 안내하는 서비스입니다. SAI 정식 검사 운영은 준비 중이며,
              사이트에서 무료 질문 예시를 체험할 수 있습니다.
            </p>
          </details>
          <details>
            <summary>상담 비용과 소요 시간, 수업료는 어떻게 확인하나요?</summary>
            <p>
              상담 방법과 일정, 비용, 소요 시간 및 학년별 과정의 수강료는 운영 조건에 따라 상담 채널에서 안내드립니다.
            </p>
          </details>
          <details>
            <summary>센터 위치와 방문 안내는 어디에서 확인할 수 있나요?</summary>
            <p>
              새 센터는 서울 마포구 독막로 230 우리빌딩 5층(마포세무서 옆, 1층 GS25)입니다.{" "}
              <Link to="/gifted/center" style={{ textDecoration: "underline" }}>
                센터 안내 및 약도
              </Link>
              에서 위치를 확인하시고 방문 일정은 사전에 상담해 주세요.
            </p>
          </details>
        </section>
        <section className="consult-final">
          <div className="section section-width">
            <div>
              <h2>
                아이의 지금을 이해하고, <br />
                다음 성장을 준비합니다.
              </h2>
              <p>우리 아이에게 맞는 첫 교육 방향을 함께 찾아보세요.</p>
            </div>
            <div className="actions">
              <a className="btn btn-gold" href="#consult-request">
                1:1 입학 상담 문의
              </a>
              <Link className="btn btn-ghost" to="/gifted#programs">
                학년별 교육 과정
              </Link>
            </div>
          </div>
        </section>
      </main>
      <div className="consult-mobile-actions">
        <Link className="btn btn-outlined" to="/gifted#programs">
          교육 과정
        </Link>
        <a className="btn btn-navy" href="#consult-request">
          입학 상담 문의
        </a>
      </div>
    </div>
  );
}
