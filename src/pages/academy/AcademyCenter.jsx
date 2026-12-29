// 세움영재원 — 센터 안내 (/gifted/center)
import { useState } from "react";
import { copyText } from "../../components/academy/AcademyLayout";
import { Link } from "react-router-dom";

// 약도를 누르면 열리는 네이버 지도 주소
const MAP_LINK = `https://map.naver.com/p/search/${encodeURIComponent("서울특별시 마포구 독막로 230 우리빌딩")}`;

export default function AcademyCenter() {
  const [message, setMessage] = useState("");
  const copyAddress = async () => {
    const ok = await copyText("서울 마포구 독막로 230 우리빌딩 5층");
    setMessage(ok ? "주소가 복사되었습니다." : "주소를 직접 선택하여 복사해 주세요.");
  };
  return (
    <div className="academy center-page">
      <main>
        <section className="center-hero section-width">
          <div className="center-hero-copy">
            <h1>
              마포에서 만나는
              <br />
              <em>세움의 새로운 시작.</em>
            </h1>
            <p>초등부터 고등까지, 우리 아이의 구술 역량을 키우고 진로와 입시를 함께 준비하는 세움영재원입니다.</p>
            <div className="center-address">
              <div>
                <span className="center-address-label">세움영재원 마포센터</span>
                <strong>
                  서울 마포구 독막로 230 <br />
                  우리빌딩 5층
                </strong>
                <p>마포세무서 바로 옆 · 1층 GS25 건물</p>
              </div>
              <button onClick={copyAddress} className="btn btn-outlined" type="button">
                주소 복사
              </button>
              <span id="address-message" role="status" aria-live="polite">
                {message}
              </span>
            </div>
            <div className="actions">
              <a className="btn btn-navy" href="#directions">
                오시는 길
              </a>
              <Link className="btn btn-outlined" to="/gifted/consultation#consult-request">
                방문 상담 문의
              </Link>
            </div>
          </div>
          <div className="center-map-wrap" id="directions">
            <div className="center-map-head">
              <div>
                <h2>마포센터 오시는 길</h2>
              </div>
              <a className="center-map-enlarge" href={MAP_LINK} target="_blank" rel="noopener">
                네이버 지도로 보기
              </a>
            </div>
            <a className="center-map-image" href={MAP_LINK} target="_blank" rel="noopener" aria-label="네이버 지도에서 크게 보기">
              <img
                src="/academy/assets/mapo-naver-map.jpg"
                alt="대흥역 4번 출구에서 마포세무서 옆 GS25 건물 세움스피치&영재원까지 위치 지도"
                width="2040"
                height="1300"
              />
            </a>
            <div className="center-map-foot">
              <span>대흥역 4번 출구 · 도보 약 5분</span>
              <small>지도 출처: 네이버 지도</small>
            </div>
          </div>
        </section>
        <section className="center-route-band">
          <div className="section-width center-route">
            <div>
              <span className="center-route-label">지하철</span>
              <strong>
                <span className="line6">6</span> 대흥역 4번 출구
              </strong>
              <p>도보 약 5분</p>
            </div>
            <div>
              <span className="center-route-label">건물 찾기</span>
              <strong>마포세무서 옆</strong>
              <p>1층에 GS25가 있는 우리빌딩</p>
            </div>
            <div>
              <span className="center-route-label">도착</span>
              <strong>우리빌딩 5층</strong>
              <p>세움영재원</p>
            </div>
          </div>
        </section>
        <section className="section section-width center-visit">
          <div className="section-head">
            <h2>처음 방문하시는 학부모님께</h2>
            <p>상담 일정을 미리 조율하고 방문해 주시면 편리합니다.</p>
          </div>
          <div className="center-visit-grid">
            <div className="center-visit-main">
              <h3>지도 앱에서 위치 확인</h3>
              <p>아래 지도에서 우리빌딩 위치를 확인하실 수 있습니다.</p>
              <div className="actions">
                <a
                  className="btn center-map-naver"
                  href="https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C%20%EB%A7%88%ED%8F%AC%EA%B5%AC%20%EB%8F%85%EB%A7%89%EB%A1%9C%20230%20%EC%9A%B0%EB%A6%AC%EB%B9%8C%EB%94%A9"
                  target="_blank"
                  rel="noopener"
                >
                  네이버 지도
                </a>
                <a
                  className="btn center-map-kakao"
                  href="https://map.kakao.com/?q=%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C%20%EB%A7%88%ED%8F%AC%EA%B5%AC%20%EB%8F%85%EB%A7%89%EB%A1%9C%20230%20%EC%9A%B0%EB%A6%AC%EB%B9%8C%EB%94%A9"
                  target="_blank"
                  rel="noopener"
                >
                  카카오맵
                </a>
              </div>
              <p className="center-note">도보 소요 시간은 이동 경로에 따라 달라질 수 있습니다.</p>
            </div>
            <div className="center-visit-info">
              <h3>센터 방문 전 확인</h3>
              <dl>
                <div>
                  <dt>센터 운영</dt>
                  <dd>마포센터 이전 준비 중</dd>
                </div>
                <div>
                  <dt>방문 상담</dt>
                  <dd>상담 문의 후 일정 조율</dd>
                </div>
                <div>
                  <dt>주차 및 운영시간</dt>
                  <dd>방문 전 상담 채널로 확인</dd>
                </div>
              </dl>
              <Link className="textlink" to="/gifted/consultation#consult-request">
                1:1 입학 상담 안내
              </Link>
            </div>
          </div>
        </section>
        <section className="center-education-band">
          <div className="section section-width">
            <div className="section-head">
              <h2>한 곳에서 이어가는 초·중·고 교육</h2>
              <p>학년에 맞는 구술 역량 교육에서 탐구·진로·입시 준비까지, 세움의 교육 과정을 확인하세요.</p>
            </div>
            <div className="center-programs">
              <Link to="/gifted/elementary">
                <span>초등부 · 역량 형성</span>
                <strong>생각하는 힘을 키웁니다.</strong>
                <p>질문력 · 사고력 · 구술 표현력</p>
                <b>교육 과정 보기</b>
              </Link>
              <Link to="/gifted/middle">
                <span>중등부 · 역량 활용</span>
                <strong>역량을 경쟁력으로 만듭니다.</strong>
                <p>수행평가 · 탐구 · 진로 · 고입</p>
                <b>교육 과정 보기</b>
              </Link>
              <Link to="/gifted/high">
                <span>고등부 · 역량 증명</span>
                <strong>경쟁력을 입시로 연결합니다.</strong>
                <p>학생부 · 전공 탐구 · 대입 구술</p>
                <b>교육 과정 보기</b>
              </Link>
            </div>
          </div>
        </section>
        <section className="center-final">
          <div className="section section-width">
            <div>
              <h2>
                세움에서 우리 아이의 <br />
                교육 방향을 함께 찾아보세요.
              </h2>
              <p>방문 상담과 학년별 프로그램을 문의하실 수 있습니다.</p>
            </div>
            <div className="actions">
              <Link className="btn btn-gold" to="/gifted/consultation#consult-request">
                입학 상담 문의
              </Link>
              <a className="btn btn-ghost" href="https://pf.kakao.com/_YyATxb" target="_blank" rel="noopener">
                카카오톡 상담
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}