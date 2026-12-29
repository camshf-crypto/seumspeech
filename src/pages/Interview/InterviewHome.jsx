import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import InterviewHero from "../../components/interview/InterviewHero";
import InterviewGallery from "../../components/interview/InterviewGallery";
import Branches from "../../components/Branches";
import { Faq, Section, Title } from "../../components/v9";
import { ConsultForm, COURSES, fullName, GROUPS, REVIEW, REVIEW_PHOTOS, Story } from "./InterviewCourse";

/**
 * 세움면접 메인 (/interview)
 *
 * 위에서부터: 첫 화면 → 합격 사진 → 후기 → 경험 찾는 수업 → 8개 과정 → 수업 순서 → 단체반·1:1
 *            → 교육 현장 → 대표 소개 → 자주 묻는 질문 → 전원 합격 → 상담 → 지점
 * 합격 사진·후기 글은 InterviewCourse.jsx 의 REVIEW_PHOTOS · REVIEW 를 같이 쓴다. (한 곳만 고치면 다 바뀐다)
 * 첫 화면 글은 interviewConfig.js 의 ITV_HERO.
 */

// 전체 탭: 공무원과 공기업을 한 장씩 번갈아 보여 준다
const { public: PUB, enterprise: ENT } = REVIEW_PHOTOS;
const MIX = PUB.filter((p) => p[3] !== "list").flatMap((p, i) => (ENT[i] ? [p, ENT[i]] : [p]));
// 일반 기업 합격 — "전체" 맨 뒤에만 나온다. 기업 합격이 더 생기면 여기에 한 줄씩 적는다.
const CORP_PASS = [
  ["/images/pass-ktng.jpg", "KT&G 10급 생산직"],
  ["/images/pass-nh.jpg", "NH농협손해보험"],
];
const TABS = [["전체", [...MIX, ...CORP_PASS]], ["공무원·군무원", PUB], ["공기업·공공기관", ENT]];

function PassPhotos() {
  const [tab, setTab] = useState(0);
  const list = TABS[tab][1].slice(0, Math.floor(TABS[tab][1].length / 5) * 5); // 한 줄 5장이 꽉 차게
  return (
    <Section id="results">
      <Title title={"세움에서 준비하고\n합격했습니다"} sub="공무원, 공기업, 기업까지. 수강생들의 합격 소식입니다." />
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {TABS.map(([t], i) => (
          <button key={t} onClick={() => setTab(i)} aria-pressed={tab === i} className={`border px-4 py-2.5 text-[15px] font-bold transition md:px-6 md:py-3 ${tab === i ? "border-seum-navy bg-seum-navy text-white" : "border-[#d6dce3] text-[#526071] hover:border-seum-navy"}`}>{t}</button>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-3 md:gap-4">
        {list.map(([src, cap]) => (
          <figure key={src} className="w-[calc((100%-24px)/3)] md:w-[calc((100%-64px)/5)]">
            <img src={src} alt={`${cap} 합격`} loading="lazy" className="w-full" />
            <figcaption className="mt-2 text-center text-[13px] font-bold leading-snug text-seum-navy md:mt-3 md:text-[17px]">{cap}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

function Stories() {
  return (
    <Section className="!pt-0">
      <Title title={"합격한 분들이\n직접 남긴 말입니다"} />
      <div className="grid gap-4 md:grid-cols-3">
        {["navy", "local", "safety", "customs", "naver", "hyundai"].map((k) => {
          const [who, text, mark] = REVIEW[k];
          const [a, b] = text.split(mark);
          return (
            <figure key={k} className="border border-[#e5e2da] bg-ivory p-6 md:p-8">
              <figcaption className="text-lg font-bold tracking-[-0.03em] text-seum-navy md:text-xl">{who}</figcaption>
              <blockquote className="mt-3 text-base leading-relaxed text-[#46586a] md:mt-4 md:text-[17px]">{a}<mark className="bg-gold-light px-0.5 font-bold text-ink">{mark}</mark>{b}</blockquote>
            </figure>
          );
        })}
      </div>
      <p className="mt-5 text-sm text-[#687282]">실제 수강생의 합격 소식과 후기이며, 모든 수강생의 합격을 보장하지 않습니다.</p>
    </Section>
  );
}

const FIELD_DESC = {
  public: "5분 발표, 경험·상황 면접, 사전조사서까지 지원한 시험의 방식대로",
  enterprise: "기관의 사업과 내 경험을 잇는 답변, 토론과 PT까지",
  experienced: "흩어진 경력을 성과 중심으로, 리더의 말로",
};

const STEPS = [
  ["내 경험 꺼내기", "“쓸 만한 경험이 없어요”에서 시작합니다. 계속 물어 답변이 될 소재를 찾습니다."],
  ["답변의 중심 잡기", "자기소개, 지원동기, 마지막 할 말이 한 사람의 이야기로 이어지게 묶습니다."],
  ["꼬리질문 버티기", "“왜요?”가 세 번 이어져도 답이 흔들리지 않게 묻고 다시 답합니다."],
  ["방식별 실전 연습", "5분 발표, 토론, PT, 상황 질문을 지원한 곳의 방식대로 연습합니다."],
  ["모의면접과 교정", "실제처럼 보고 내용, 목소리, 시선, 태도를 그 자리에서 고칩니다."],
];

const WAYS = [
  ["단체반", "다른 지원자와 함께, 실전처럼", ["토론·집단면접, 발표 연습이 필요한 분", "여러 사람 앞에서 떨지 않고 말하고 싶은 분", "다른 사람의 답변을 들으며 비교하고 싶은 분"]],
  ["1:1 코칭", "내 서류와 내 일정에 맞춰", ["면접까지 시간이 얼마 남지 않은 분", "경력직·임원처럼 내 경력을 깊게 다뤄야 하는 분", "면접에서 떨어진 이유를 모르겠는 분"]],
];

const FAQ = [
  { q: "면접이 얼마 안 남았는데 지금 시작해도 되나요?", a: "남은 날짜와 준비 상태를 먼저 확인하고, 꼭 해야 할 것부터 순서를 정해 드립니다." },
  { q: "말할 만한 경험이 없는데 괜찮을까요?", a: "가장 많이 듣는 말입니다. 첫 수업에서 지나온 일을 하나씩 물어보며 답변이 될 소재를 함께 찾습니다." },
  { q: "단체반과 1:1 중 무엇을 골라야 하나요?", a: "지원한 시험의 면접 방식과 남은 기간에 따라 다릅니다. 상담에서 상황을 듣고 맞는 쪽을 안내합니다." },
  { q: "수강료는 얼마인가요?", a: "과정과 회차에 따라 달라 상담에서 안내해 드립니다." },
];

export default function InterviewHome() {
  // 메뉴의 "합격소식"(/interview#results)으로 들어오면 합격 사진으로 바로 내려간다.
  // 첫 화면 사진이 늦게 뜨면 위치가 밀리므로 잠시 뒤 한 번 더 맞춘다.
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const move = () => document.getElementById(hash.slice(1))?.scrollIntoView();
    move();
    const t = setTimeout(move, 900);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <>
      <InterviewHero />
      <div className="break-keep bg-white">
        <PassPhotos />
        <Stories />
        <Story />

        <Section id="courses">
          <Title title={"내가 볼 면접을\n골라 보세요"} sub="면접마다 묻는 방식이 달라 준비도 달라야 합니다." />
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {Object.entries(GROUPS).map(([g, t]) => (
              <div key={g}>
                <h3 className="text-2xl font-bold tracking-[-0.03em] text-seum-navy">{t}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#687282] md:min-h-[52px]">{FIELD_DESC[g]}</p>
                <div className="mt-4 border-t-2 border-seum-navy">
                  {COURSES.filter((c) => c.group === g).map((c) => (
                    <Link key={c.path} to={`/interview/${c.path}`} className="flex justify-between border-b border-[#e1e3e6] py-4 text-lg font-bold text-ink transition hover:text-gold-dark">{fullName(c.name)}<span>→</span></Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section tone="navy">
          <Title dark title={"외우게 하지 않습니다.\n말할 수 있게 만듭니다"} sub="세움면접 수업은 이 순서로 진행합니다." />
          <ol className="mx-auto max-w-5xl border-t border-white/30">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[40px_1fr] gap-x-3 gap-y-1.5 border-b border-white/20 py-6 md:grid-cols-[60px_1fr_1.6fr] md:items-center md:gap-8">
                <b className="text-2xl text-gold md:text-[32px]">{i + 1}</b>
                <h3 className="text-xl font-bold tracking-[-0.03em] md:text-2xl">{t}</h3>
                <p className="col-start-2 text-base leading-relaxed text-slate-200 md:col-start-auto md:text-[17px]">{d}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section tone="ivory">
          <Title title="단체반과 1:1, 이렇게 고르세요" />
          <div className="grid gap-4 md:grid-cols-2">
            {WAYS.map(([t, s, list]) => (
              <article key={t} className="border border-[#e5e2da] bg-white p-6 md:p-9">
                <h3 className="text-2xl font-bold tracking-[-0.03em] text-seum-navy md:text-[30px]">{t}</h3>
                <p className="mt-1 text-lg font-semibold text-gold-dark">{s}</p>
                <ul className="mt-5 border-t border-[#e5e2da]">
                  {list.map((x) => <li key={x} className="border-b border-[#e5e2da] py-3.5 text-base font-semibold text-ink md:text-[17px]">{x}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <InterviewGallery />

        <Section tone="ivory">
          <div className="grid items-center gap-8 md:grid-cols-[340px_1fr] md:gap-14">
            <img src="/images/principal.jpg" alt="김지윤 대표원장" loading="lazy" className="h-[380px] w-full object-cover object-top md:h-[440px]" />
            <div>
              <h2 className="text-[28px] font-bold leading-snug tracking-[-0.03em] text-ink md:text-[38px]">무엇을 말할지,<br />어떻게 들릴지 함께 봅니다</h2>
              <p className="mt-3 text-lg font-semibold text-gold-dark">김지윤 대표 · 세움스피치</p>
              <ul className="mt-6 border-t border-[#ddd6c7]">
                {["누적 4,000명 이상 스피치·면접 코칭", "전·현직 아나운서 출신 강사진의 목소리·표정·자세 지도", "지원 공고와 내 서류로 만드는 예상 질문과 모의면접"].map((t) => <li key={t} className="border-b border-[#ddd6c7] py-3.5 text-base font-semibold text-ink md:text-[17px]">{t}</li>)}
              </ul>
              <Link to="/interview/teachers" className="mt-6 inline-block font-bold text-seum-navy hover:text-gold-dark">강사진 보기 →</Link>
            </div>
          </div>
        </Section>

        <Section narrow>
          <Title title="자주 묻는 질문" />
          <Faq items={FAQ} />
        </Section>

        <section className="bg-seum-navy px-6 py-14 text-center text-white md:py-20">
          <p className="text-xl font-bold text-gold md:text-2xl">2027년 목표</p>
          <h2 className="mt-2 text-[34px] font-bold leading-[1.3] tracking-[-0.04em] md:text-[60px]">전원 합격.</h2>
          <p className="mt-4 text-lg text-slate-200">그 목표로 한 분씩, 답변부터 목소리까지 끝까지 봅니다.</p>
        </section>

        <Section id="consult" narrow>
          <Title title={"면접 날짜부터\n알려 주세요"} sub="남은 기간과 준비 상태를 보고 필요한 것부터 안내합니다." />
          <ConsultForm course={COURSES[0].name} />
        </Section>
      </div>
      <Branches />
    </>
  );
}
