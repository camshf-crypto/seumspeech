import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Btn, Check, Faq, Section, Title } from "../components/v9";
import { NAVER_REVIEW, NAVER_REVIEWS, REVIEWS_PAGE } from "../config";

/**
 * 말하기 체질진단 (/diagnosis)
 * 순서: 속마음(첫 화면) → 155명 중 4명 → 내 목소리 들어 보기 → 해외 연구 → 자가 점검 → 수강 후기 → 상품 소개(결과지·가격·예약) → 자가 점검 → 결과지 예시 → 여섯 유형 → 원인이 다른 이유
 *      → 6대 영역 → 진행 과정 → 받는 것 → 비교 → 목적별 → 진단 후 추천 과정 → 진행자 → 질문 → 예약
 * 글은 아래 목록에서 고치면 화면에 바로 반영된다.
 */
const PRICE = "250,000";
const PHOTO = "/images/principal.jpg";
const bookLink = (memo) => `/consult?${new URLSearchParams({ course: "말하기 체질진단", ...(memo && { memo }) })}`;

const GOALS = ["발표·프레젠테이션", "투자 유치·사업 설명", "직장 내 대화·보고", "대인관계·일상 대화", "목소리·발음", "리더십·강연"];

const SPEC = [
  ["진행", "김지윤 대표원장 1:1 직접 진행"],
  ["시간", "대면 진단 30분 (사전예약제)"],
  ["장소", "마포본점 · 서울 마포구 독막로 230 5층"],
  ["사전 준비", "설문 작성 · 1분 말하기 영상 제출"],
  ["받는 것", "결과보고서 · 말하기 처방전 · 14일 훈련 가이드"],
  ["사후 관리", "14일 후 영상 피드백 1회"],
];

// 여섯 유형 — 자가 점검 결과와 유형 카드가 같이 쓴다
const TYPES = [
  { key: "tense", name: "긴장형", sign: "중요한 순간에 떨린다", cause: "평가받는다는 의식이 커지면 호흡이 짧아지고 목소리가 떨립니다.", first: "긴장 조절과 호흡 훈련", course: ["발표불안 극복", "/course/anxiety"] },
  { key: "fast", name: "과속형", sign: "말이 점점 빨라진다", cause: "숨 쉴 곳을 정하지 않아 문장 끝을 삼키고 다음 말로 넘어갑니다.", first: "의미 단위로 끊어 말하기", course: ["보이스 기초", "/course/voice-basic"] },
  { key: "long", name: "장황형", sign: "핵심보다 설명이 길다", cause: "결론을 정하지 않은 채 배경부터 차례로 설명합니다.", first: "결론부터 말하는 구조 훈련", course: ["스피치 기초", "/course/speech-basic"] },
  { key: "small", name: "위축형", sign: "목소리와 말끝이 약하다", cause: "소리를 끝까지 밀어내지 못하고 단정하는 표현을 피합니다.", first: "발성 안정과 어미 처리", course: ["보이스 기초", "/course/voice-basic"] },
  { key: "flat", name: "단조형", sign: "말에 강약이 없다", cause: "모든 단어를 같은 높이와 속도로 말해 핵심이 묻힙니다.", first: "강조·완급·쉼 훈련", course: ["보이스 심화", "/course/voice-advanced"] },
  { key: "stiff", name: "경직형", sign: "대본 없이는 말하기 어렵다", cause: "문장을 통째로 외워 한 단어만 막혀도 전체가 멈춥니다.", first: "키워드로 말하기 훈련", course: ["프레젠테이션", "/course/presentation"] },
];

const CHECKS = [
  ["tense", "발표 순서가 다가오면 심장이 뛰고 머리가 하얘진다"],
  ["tense", "말을 시작하면 목소리가 떨리는 게 느껴진다"],
  ["fast", "말이 빠르다는 이야기를 자주 듣는다"],
  ["fast", "말하다 보면 숨이 차거나 발음이 뭉개진다"],
  ["long", "“그래서 결론이 뭐야?”라는 말을 들은 적이 있다"],
  ["long", "말하다가 처음에 하려던 말을 잊는다"],
  ["small", "상대가 “네?” 하고 자주 되묻는다"],
  ["small", "말끝을 흐리거나 “~같아요”를 자주 쓴다"],
  ["flat", "내가 말하면 사람들이 지루해하는 것 같다"],
  ["flat", "녹음한 내 목소리가 밋밋하게 들린다"],
  ["stiff", "대본이 없으면 불안해서 말을 시작하기 어렵다"],
  ["stiff", "예상 밖의 질문을 받으면 말이 막힌다"],
];

const AREAS = [
  ["말하기 심리", "긴장 · 평가 의식 · 발표불안", "실전 과제 전후의 호흡과 말 속도 변화를 봅니다."],
  ["사고 구조", "논리 · 정보 정리 · 핵심 파악", "결론이 몇 번째 문장에서 나오는지 봅니다."],
  ["음성 구조", "호흡 · 발성 · 음도 · 공명", "소리가 문장 끝까지 유지되는지 듣습니다."],
  ["언어 습관", "어휘 · 문장 · 표현 습관", "반복하는 연결어와 군말을 찾습니다."],
  ["전달 방식", "속도 · 강조 · 억양 · 말끝", "핵심 단어가 실제로 강조되는지 듣습니다."],
  ["비언어 표현", "시선 · 표정 · 자세 · 제스처", "영상으로 시선과 손의 움직임을 봅니다."],
];

// 결과지 예시 — 실제 고객 결과가 아니라 구성을 보여 주는 견본
const SAMPLE = [["말하기 심리", 3], ["사고 구조", 2], ["음성 구조", 4], ["언어 습관", 2], ["전달 방식", 3], ["비언어 표현", 4]];
const LEVEL = { 1: "집중 교정", 2: "우선 교정", 3: "보완", 4: "양호", 5: "강점" };

const JOURNEY = [
  { k: "예약", title: "진단 예약", desc: "말하기로 이루고 싶은 목적을 정하고 날짜를 잡습니다." },
  { k: "진단 전", title: "설문과 영상", desc: "사전 설문과 1분 말하기 영상을 보내 주시면 대표원장이 먼저 분석합니다." },
  { k: "당일", title: "30분 1:1 진단", desc: "실전 과제로 원인을 찾고, 가장 급한 습관 하나를 바로 교정합니다." },
  { k: "14일 후", title: "영상 피드백", desc: "처방대로 연습한 영상을 보내 주시면 달라진 점을 한 번 더 확인합니다." },
];

const MINUTES = [
  ["3분", "사전검사 확인", "가장 중요한 목표 한 가지를 정합니다."],
  ["7분", "실전 말하기 검사", "목표에 맞는 과제를 직접 말해 봅니다."],
  ["7분", "핵심 문제 분석", "강점과 개선점, 목표와의 차이를 설명합니다."],
  ["8분", "맞춤 집중 교정", "가장 먼저 바꿀 습관 하나를 교정합니다."],
  ["3분", "교정 전후 비교", "같은 과제를 다시 말해 달라진 점을 확인합니다."],
  ["2분", "맞춤 처방", "집에서 할 훈련과 방향을 안내합니다."],
];

const GETS = [
  ["체질진단 결과보고서", "6대 영역을 단계로 나눠 강점과 취약점을 보여 드립니다."],
  ["먼저 고칠 습관 3가지", "한꺼번에 다 고치지 않도록 순서를 정해 드립니다."],
  ["개인 맞춤 말하기 처방전", "목적에 맞는 말하기 전략과 교정법을 담습니다."],
  ["교정 전후 비교 영상", "같은 과제를 두 번 찍어 직접 보고 들으며 비교합니다."],
  ["14일 자기 훈련 가이드", "추가 수업 없이도 혼자 연습할 수 있게 안내합니다."],
  ["14일 후 영상 피드백 1회", "연습한 영상을 보고 다음 방향을 알려 드립니다."],
];

const COMPARE = [
  ["하는 일", "고민을 듣고 과정을 안내", "실제로 말하게 하고 분석"],
  ["알게 되는 것", "어떤 수업이 있는지", "내 말하기의 문제와 원인"],
  ["현장 교정", "없음", "우선 습관 1가지 집중교정"],
  ["결과물", "없음", "결과보고서와 말하기 처방전"],
  ["끝난 뒤", "수강 여부 결정", "14일 훈련과 영상 피드백"],
];

const CASES = [
  ["투자자에게 사업을 잘 설명하고 싶어요", "핵심 가치 전달 · 설득 구조", "사업의 매력을 짧고 명확하게 설명하는 방법"],
  ["발표만 하면 머리가 하얘져요", "긴장 반응 · 대본 의존", "말이 막혔을 때 다시 이어 가는 방법"],
  ["사람들이 제 말을 지루해해요", "음성 리듬 · 메시지 구성", "상대의 관심을 유지하는 표현법"],
  ["직장에서 만만하게 보이는 것 같아요", "말투 · 어미 · 자기주장 방식", "신뢰감과 자신감을 전하는 화법"],
  ["사람들과 대화하기가 어려워요", "질문 · 반응 · 대화 습관", "자연스럽게 대화를 이어 가는 방법"],
  ["목소리에 자신감이 없어요", "음도 · 발성 · 음성 표현", "나에게 맞는 목소리와 교정 방향"],
];

const FAQS = [
  { q: "30분 안에 모든 말하기 문제가 해결되나요?", a: "아닙니다. 핵심 문제와 교정 방향을 찾고 첫 교정을 경험하는 시간입니다. 지속적인 변화에는 개인별 훈련이 필요해서 14일 훈련 가이드를 함께 드립니다." },
  { q: "무료 상담과 무엇이 다른가요?", a: "상담은 과정을 안내해 드리는 시간이고, 체질진단은 실제로 말하게 한 뒤 원인을 분석하고 교정까지 하는 유료 프로그램입니다. 결과보고서와 처방전을 받으십니다." },
  { q: "진단을 받으면 수업을 꼭 등록해야 하나요?", a: "아닙니다. 추가 수업 없이 혼자 훈련할 수 있도록 가이드를 드립니다. 수업이 필요하시면 결과에 맞는 과정을 안내해 드립니다." },
  { q: "의학적인 검사인가요?", a: "아닙니다. ‘체질’은 개인의 말하기 특성을 쉽게 부르는 말이며, 의료 진단이나 표준화된 심리검사가 아닌 교육용 진단입니다. 말더듬이나 음성 질환이 의심되면 병원 진료를 먼저 권해 드립니다." },
  { q: "사전 준비는 무엇인가요?", a: "사전 설문과 1분 말하기 영상을 제출해 주시면 됩니다. 자세한 제출 방법은 예약 후 안내해 드립니다." },
  { q: "진단은 어디서 하나요? 예약 변경·취소는요?", a: "마포본점(서울특별시 마포구 독막로 230 5층)에서 진행합니다. 예약 변경·취소는 상담 시 안내해 드립니다." },
];

/* ───── 결과지 견본 ───── */
function Report({ small }) {
  return (
    <div className={`w-full bg-white text-ink shadow-xl ${small ? "p-5 text-[11px]" : "p-6 text-sm md:p-9"}`}>
      <div className="flex items-end justify-between border-b-2 border-seum-navy pb-3">
        <strong className={`font-bold tracking-[-0.03em] text-seum-navy ${small ? "text-base" : "text-xl md:text-2xl"}`}>말하기 체질진단 결과보고서</strong>
        <span className="border border-[#c33] px-1.5 py-0.5 font-bold text-[#c33]">견본</span>
      </div>
      <div className="grid grid-cols-3 border-b border-[#cfd4da] py-2 text-[#4d5966]">
        <span>성명 홍길동</span><span>목적 발표</span><span>과제 1분 소개</span>
      </div>
      <table className="mt-3 w-full border-collapse">
        <thead>
          <tr className="bg-[#eef1f5] text-seum-navy">
            <th className="border border-[#cfd4da] px-2 py-1.5 text-left">영역</th>
            {[1, 2, 3, 4, 5].map((n) => <th key={n} className="w-[9%] border border-[#cfd4da] py-1.5">{n}</th>)}
            <th className="border border-[#cfd4da] px-1 py-1.5">판정</th>
          </tr>
        </thead>
        <tbody>
          {SAMPLE.map(([a, v]) => (
            <tr key={a}>
              <td className="whitespace-nowrap border border-[#cfd4da] px-2 py-1.5 font-semibold">{a}</td>
              {[1, 2, 3, 4, 5].map((n) => (
                <td key={n} className="border border-[#cfd4da] text-center">
                  {n === v && <i className={`inline-block h-2.5 w-2.5 !rounded-full align-middle ${v <= 2 ? "bg-[#c33]" : "bg-seum-navy"}`} />}
                </td>
              ))}
              <td className={`whitespace-nowrap border border-[#cfd4da] px-1 text-center ${v <= 2 ? "font-bold text-[#c33]" : ""}`}>{LEVEL[v]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-3 grid grid-cols-[auto_1fr] border border-[#cfd4da]">
        <b className="bg-[#eef1f5] px-2 py-2 text-seum-navy">나타난 습관</b><span className="px-2 py-2">장황형 · 과속형</span>
        <b className="border-t border-[#cfd4da] bg-[#eef1f5] px-2 py-2 text-seum-navy">먼저 고칠 것</b><span className="border-t border-[#cfd4da] px-2 py-2">결론을 첫 문장으로 옮기기</span>
      </div>
    </div>
  );
}

function Prescription({ small }) {
  const rows = [["1~4일", "하고 싶은 말을 한 문장으로 적고 소리 내어 읽기"], ["5~9일", "결론 → 이유 → 예시 순서로 1분 말하기"], ["10~14일", "키워드 세 개만 보고 촬영하기"]];
  return (
    <div className={`w-full bg-white text-ink shadow-xl ${small ? "p-5 text-[11px]" : "p-6 text-sm md:p-9"}`}>
      <div className="flex items-end justify-between border-b-2 border-seum-navy pb-3">
        <strong className={`font-bold tracking-[-0.03em] text-seum-navy ${small ? "text-base" : "text-xl md:text-2xl"}`}>말하기 처방전</strong>
        <span className="border border-[#c33] px-1.5 py-0.5 font-bold text-[#c33]">견본</span>
      </div>
      <p className="mt-4 font-bold text-seum-navy">핵심 원인</p>
      <p className="mt-1 leading-relaxed text-[#4d5966]">결론을 정하지 않고 말을 시작해 설명이 길어지고, 길어진 설명을 줄이려다 말이 빨라집니다.</p>
      <p className="mt-4 font-bold text-seum-navy">먼저 고칠 습관 3가지</p>
      <ol className="mt-1 list-decimal space-y-1 pl-5 text-[#4d5966]"><li>배경부터 말하는 습관</li><li>“그래서, 그리고”로 문장을 잇는 습관</li><li>숨을 쉬지 않고 이어 말하는 습관</li></ol>
      <p className="mt-4 font-bold text-seum-navy">14일 훈련</p>
      <table className="mt-1.5 w-full border-collapse"><tbody>
        {rows.map(([d, t]) => <tr key={d}><td className="whitespace-nowrap border border-[#cfd4da] bg-[#eef1f5] px-2 py-2 font-bold text-seum-navy">{d}</td><td className="border border-[#cfd4da] px-2 py-2">{t}</td></tr>)}
      </tbody></table>
    </div>
  );
}

/* ───── 첫 화면: 겉으로 한 말 / 속마음 ───── */
const SCENES = [
  ["회의에서 보고를 마친 뒤", "네, 잘 들었습니다.", "그래서 결론이 뭐지?"],
  ["발표가 끝난 뒤", "준비 많이 하셨네요.", "읽기만 하네. 본인도 자신이 없나 보다."],
  ["첫 미팅을 마친 뒤", "검토해 보고 연락드릴게요.", "내용은 좋은데, 믿음이 안 가네."],
];

function Hook() {
  const [open, setOpen] = useState({ 0: true });
  return (
    <section className="bg-deep py-16 text-white md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h1 className="text-[42px] font-bold leading-[1.22] tracking-[-0.05em] md:text-[78px]">
          다들 알고 있습니다.<br /><span className="text-gold">당신만 모릅니다.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200 md:text-xl">
          결론이 늦어도, 목소리가 작아도, 말이 지루해도 아무도 말해 주지 않습니다. 그저 조용히 판단할 뿐입니다.
        </p>
        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
          {SCENES.map(([when, say, think], i) => (
            <button key={when} type="button" aria-expanded={!!open[i]} onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))} className="flex flex-col text-left">
              <span className="mb-3 text-[15px] text-slate-300">{when}</span>
              <span className="block w-full bg-white px-6 py-5 text-lg font-semibold text-ink">“{say}”</span>
              <span className={`flex min-h-[116px] w-full flex-1 items-center px-6 py-5 transition ${open[i] ? "bg-gold text-seum-navy" : "border border-t-0 border-white/30 text-slate-200 hover:bg-white/10"}`}>
                {open[i] ? <span><small className="block text-sm font-semibold">속마음</small><b className="text-[21px] leading-snug tracking-[-0.03em]">{think}</b></span> : <span className="font-semibold">속마음 보기 →</span>}
              </span>
            </button>
          ))}
        </div>
        <p className="mt-12 text-[22px] font-bold leading-snug tracking-[-0.03em] md:mt-16 md:text-[32px]">
          실력이 부족한 게 아닙니다.<br />말하기가 실력을 가리고 있습니다.
        </p>
      </div>
    </section>
  );
}

/* ───── 해외 논문 근거 — 숫자와 결론은 원문을 확인해 쓴 것. 고칠 때는 링크의 원문과 맞춰 볼 것 ───── */
function Cite({ href, children, dark }) {
  return <a href={href} target="_blank" rel="noreferrer" className={`text-sm underline underline-offset-4 ${dark ? "text-white/70 decoration-white/30 hover:text-white" : "text-[#687282] decoration-[#c4cad1] hover:text-seum-navy"}`}>{children}</a>;
}

// 논문 첫 장을 종이 더미처럼 보여 줍니다.
function PaperShot({ src, alt, href, tall }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`group relative mx-auto block w-[86%] max-w-[460px] ${tall ? "lg:w-fit" : ""}`}>
      <i aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-1 rotate-[4deg] bg-[#cfd5dc] shadow-xl" />
      <i aria-hidden="true" className="absolute inset-0 -translate-x-1 rotate-[-3deg] bg-[#e6e9ed] shadow-xl" />
      <img src={src} alt={alt} loading="lazy" className={`relative w-full bg-white shadow-2xl transition duration-300 group-hover:-translate-y-1.5 ${tall ? "lg:h-[560px] lg:w-auto" : ""}`} />
    </a>
  );
}

function Silence() {
  return (
    <Section>
      <div className="grid items-center gap-10 md:grid-cols-[1fr_1fr] md:gap-16">
        <div className="grid grid-cols-[repeat(16,minmax(0,1fr))] gap-1.5 md:gap-2" role="img" aria-label="155명 가운데 4명만 말해 줬다는 그림">
          {Array.from({ length: 155 }, (_, i) => <i key={i} className={`aspect-square !rounded-full ${[37, 74, 98, 131].includes(i) ? "bg-gold" : "bg-[#d5dbe3]"}`} />)}
        </div>
        <div>
          <p className="text-lg text-[#566373]">얼굴에 묻은 얼룩을 본 사람 155명.</p>
          <h2 className="mt-2 text-[34px] font-bold leading-[1.25] tracking-[-0.045em] text-ink md:text-[52px]">말해 준 사람은<br /><span className="text-gold-dark">단 4명</span>이었습니다.</h2>
          <p className="mt-5 leading-relaxed text-[#566373] md:text-lg">연구진이 일부러 얼굴에 초콜릿 등을 묻히고 설문을 부탁한 실험입니다. 닦으면 끝나는 얼룩도 말해 주지 않는데, 당신의 말하기를 말해 줄 사람은 몇 명이나 될까요?</p>
          <p className="mt-5"><Cite href="https://doi.org/10.1037/pspi0000393">Abi-Esber 외 (2022), Journal of Personality and Social Psychology</Cite></p>
        </div>
      </div>
    </Section>
  );
}

const STUDIES = [
  { k: "채용", t: "같은 말도 목소리로 들으면 더 유능해 보였습니다", d: "지원자의 소개를 글로 읽은 사람보다 목소리로 들은 사람이 더 유능하고 사려 깊다고 평가했습니다. 전문 채용 담당자도 마찬가지였습니다.", c: "Schroeder & Epley (2015), Psychological Science", href: "https://doi.org/10.1177/0956797615572906" },
  { k: "설득", t: "확신 있게 들리는 목소리가 선택을 움직였습니다", d: "설득하려고 목소리를 조절한 사람은 더 확신 있어 보였고, 듣는 사람의 태도와 선택이 달라졌습니다.", c: "Van Zant & Berger (2020), Journal of Personality and Social Psychology", href: "https://doi.org/10.1037/pspi0000193" },
  { k: "투자", t: "투자자도 전달 방식에 흔들렸습니다", d: "창업자의 발표 영상 1,100여 편을 분석하니, 열정적이고 따뜻하게 전달한 발표가 투자받을 확률이 더 높았습니다. 투자 이후의 실적이 더 좋았다는 뜻은 아닙니다.", c: "Hu & Ma (2025), The Journal of Finance", href: "https://doi.org/10.1111/jofi.13471" },
  { k: "일자리", t: "사람을 상대하는 일이 계속 늘었습니다", d: "1980년부터 2012년까지 미국에서 사람과 많이 소통하는 일자리의 비중이 약 12%포인트 커졌습니다.", c: "Deming (2017), The Quarterly Journal of Economics", href: "https://doi.org/10.1093/qje/qjx022" },
  { k: "훈련", t: "내 모습을 보며 배우면 나아졌습니다", d: "연구 33건, 1,058명의 결과를 모으니 자기 영상을 보며 받는 피드백이 직업인의 대화 기술을 높였습니다. 체질진단에서 교정 전후를 영상으로 비교하는 이유입니다.", c: "Fukkink 외 (2011), Educational Psychology Review", href: "https://doi.org/10.1007/s10648-010-9144-5" },
];

function Research() {
  return (
    <Section id="research">
      <Title title={"같은 말이라도,\n목소리가 다르면 다르게 들립니다"} sub="해외 학술지에 실린 연구들입니다. 출처를 누르면 원문을 볼 수 있습니다." />
      <div className="grid gap-16 bg-deep px-5 py-12 md:grid-cols-2 md:gap-14 md:px-14 md:py-16">
        <div>
          <PaperShot tall src="/images/paper-trust.jpg" alt="네이처 커뮤니케이션스 논문 첫 장" href="https://doi.org/10.1038/s41467-020-20649-4" />
          <h3 className="mt-12 text-2xl font-bold leading-snug tracking-[-0.03em] text-white">목소리만 듣고도<br />확신과 정직함을 판단합니다</h3>
          <p className="mt-3 leading-relaxed text-white/80">115명이 참여한 네 가지 실험에서, 사람들은 목소리의 높낮이·빠르기·크기로 말하는 사람이 확신이 있는지, 정직한지를 짐작했습니다. 일부러 판단하지 않을 때도, 언어가 달라도 비슷했습니다.</p>
          <p className="mt-3"><Cite dark href="https://doi.org/10.1038/s41467-020-20649-4">Goupil 외 (2021), Nature Communications · CC BY 4.0</Cite></p>
        </div>
        <div>
          <PaperShot tall src="/images/paper-confidence.jpg" alt="목소리와 자신감에 관한 논문 첫 장" href="https://doi.org/10.1007/s10919-021-00374-2" />
          <h3 className="mt-12 text-2xl font-bold leading-snug tracking-[-0.03em] text-white">자신 있는 사람은<br />문장 끝을 내립니다</h3>
          <p className="mt-3 leading-relaxed text-white/80">여러 연구를 종합하니, 자신 있는 사람은 더 크게 말하고 문장 끝을 내렸습니다. 듣는 사람도 그런 목소리에서 자신감을 느꼈습니다.</p>
          <p className="mt-3"><Cite dark href="https://doi.org/10.1007/s10919-021-00374-2">Guyer 외 (2021), Journal of Nonverbal Behavior · CC BY 4.0</Cite></p>
        </div>
      </div>
      <div className="mt-12 border-t-2 border-seum-navy">
        {STUDIES.map((r) => (
          <div key={r.k} className="grid gap-2 border-b border-[#e5e2da] py-7 md:grid-cols-[110px_1fr_1.25fr] md:gap-8">
            <b className="text-xl text-gold-dark">{r.k}</b>
            <h3 className="text-xl font-bold leading-snug tracking-[-0.03em] text-ink md:text-2xl">{r.t}</h3>
            <div><p className="leading-relaxed text-[#566373]">{r.d}</p><p className="mt-2"><Cite href={r.href}>{r.c}</Cite></p></div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm text-[#687282]">말하기와 의사소통에 관한 일반 연구이며, 말하기 체질진단의 효과를 직접 검증한 연구는 아닙니다.</p>
    </Section>
  );
}

/* ───── 내 목소리 들어 보기 — 녹음은 이 화면에서만 쓰고 서버로 보내지 않는다 ───── */
const LIMIT = 20;

function Listen() {
  const [state, setState] = useState("idle"); // idle | rec | done | error
  const [left, setLeft] = useState(LIMIT);
  const [url, setUrl] = useState("");
  const rec = useRef(null);
  const timer = useRef(null);
  const alive = useRef(true);

  const stop = () => {
    clearInterval(timer.current);
    if (rec.current?.state === "recording") rec.current.stop();
  };

  useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; stop(); };
  }, []);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!alive.current) return stream.getTracks().forEach((t) => t.stop());
      const chunks = [];
      const r = new MediaRecorder(stream);
      r.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (!alive.current) return;
        setUrl(URL.createObjectURL(new Blob(chunks, { type: r.mimeType })));
        setState("done");
      };
      rec.current = r;
      r.start();
      setState("rec");
      const end = Date.now() + LIMIT * 1000;
      setLeft(LIMIT);
      timer.current = setInterval(() => {
        const n = Math.ceil((end - Date.now()) / 1000);
        setLeft(Math.max(0, n));
        if (n <= 0) stop();
      }, 250);
    } catch (e) {
      console.error("마이크 사용 실패:", e);
      setState("error");
    }
  };

  const btn = "bg-seum-navy px-9 py-4 text-lg font-bold text-white transition hover:bg-deep";

  return (
    <Section tone="ivory" id="listen">
      <Title title={"상대가 듣는 내 목소리,\n들어 본 적 있으신가요?"} sub="20초만 말하고 그대로 들어 보세요. 녹음은 이 화면에서만 재생되고 저장되거나 전송되지 않습니다." />
      <div className="mx-auto max-w-3xl border border-[#e5e2da] bg-white p-7 text-center md:p-12" aria-live="polite">
        {state !== "done" && (
          <>
            <p className="text-[#687282]">이렇게 말해 보세요</p>
            <p className="mt-3 whitespace-nowrap text-[19px] font-bold leading-relaxed tracking-[-0.03em] text-ink md:text-[28px]">“안녕하세요, 저는 ○○○입니다.<br />제가 가장 자신 있는 일은 …”</p>
          </>
        )}
        {state === "idle" && <button type="button" onClick={start} className={`${btn} mt-8`}>20초 녹음하기</button>}
        {state === "rec" && (
          <div className="mt-8">
            <p className="flex items-center justify-center gap-2.5 text-lg font-bold text-[#c33]"><i className="h-3 w-3 animate-pulse !rounded-full bg-[#c33]" />녹음 중 · {left}초 남음</p>
            <div className="mx-auto mt-4 h-1.5 max-w-md bg-[#e9edf2]"><div className="h-full bg-[#c33] transition-all" style={{ width: `${((LIMIT - left) / LIMIT) * 100}%` }} /></div>
            <button type="button" onClick={stop} className="mt-6 border border-seum-navy px-8 py-3.5 font-bold text-seum-navy">다 말했어요</button>
          </div>
        )}
        {state === "error" && (
          <div className="mt-7">
            <p className="text-[#566373]">마이크를 사용할 수 없습니다. 브라우저에서 마이크를 허용한 뒤 다시 눌러 주세요.</p>
            <button type="button" onClick={start} className={`${btn} mt-5`}>다시 시도하기</button>
          </div>
        )}
        {state === "done" && (
          <div>
            <p className="text-[22px] font-bold tracking-[-0.03em] text-ink md:text-[28px]">지금 들리는 이 목소리가,<br />상대가 매일 듣던 당신입니다.</p>
            <audio controls src={url} className="mx-auto mt-7 w-full max-w-lg" />
            <p className="mt-8 text-lg text-[#566373]">어떻게 들리셨나요?</p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <a href="#check" className="bg-seum-navy px-7 py-4 font-bold text-white transition hover:bg-deep">내가 생각한 것과 달라요</a>
              <button type="button" onClick={start} className="border border-seum-navy px-7 py-4 font-bold text-seum-navy">다시 녹음하기</button>
            </div>
          </div>
        )}
      </div>
      <div className="mx-auto mt-10 grid max-w-3xl items-center gap-12 bg-deep px-5 py-12 md:grid-cols-2 md:gap-12 md:px-12 md:py-14">
        <PaperShot src="/images/paper-own-voice.jpg" alt="내 목소리 인식에 관한 영국 왕립학회 논문 첫 장" href="https://doi.org/10.1098/rsos.221561" />
        <div>
          <h3 className="text-xl font-bold leading-snug tracking-[-0.03em] text-white md:text-2xl">녹음한 목소리가 낯선 이유</h3>
          <p className="mt-2 leading-relaxed text-white/80">말할 때 나는 뼈로 전해지는 소리까지 함께 듣습니다. 그래서 내 귀에는 더 낮게 들립니다. 상대가 듣는 건 녹음에 가까운 쪽입니다.</p>
          <p className="mt-2"><Cite dark href="https://doi.org/10.1098/rsos.221561">Orepic 외 (2023), Royal Society Open Science · CC BY 4.0</Cite></p>
        </div>
      </div>
    </Section>
  );
}

/* ───── 상품 칸 ───── */
function Product() {
  const [view, setView] = useState(0);
  const [goal, setGoal] = useState("");
  const views = ["결과보고서", "말하기 처방전", "진행 대표원장"];

  return (
    <section id="product" className="mx-auto grid max-w-6xl scroll-mt-36 gap-9 px-6 py-10 md:grid-cols-[1.02fr_1fr] md:gap-14 md:py-16">
      <div>
        <div className="flex min-h-[430px] items-center justify-center overflow-hidden bg-seum-navy p-6 md:min-h-[520px] md:p-12">
          {view === 0 && <Report small />}
          {view === 1 && <Prescription small />}
          {view === 2 && <img src={PHOTO} alt="김지윤 대표원장" className="h-[430px] w-full object-cover object-top md:h-[430px]" />}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {views.map((v, i) => (
            <button key={v} type="button" aria-pressed={view === i} onClick={() => setView(i)}
              className={`border py-3 text-sm font-bold transition ${view === i ? "border-seum-navy bg-seum-navy text-white" : "border-[#e5e2da] text-seum-navy hover:border-gold"}`}>
              {v}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="font-semibold text-gold-dark">대표원장이 직접 보는 1:1 진단</p>
        <h2 className="mt-2 text-[32px] font-bold leading-tight tracking-[-0.04em] text-ink md:text-[42px]">30분 말하기 체질진단</h2>
        <p className="mt-3 leading-relaxed text-[#566373] md:text-lg">무엇이 문제인지, 왜 반복되는지, 무엇부터 고쳐야 하는지<br className="hidden md:block" /> 결과지로 확인하세요.</p>
        <p className="mt-6 border-t border-[#e5e2da] pt-5 text-seum-navy">
          <strong className="text-[36px] font-bold tracking-[-0.03em]">{PRICE}</strong><span className="ml-1 text-xl font-bold">원</span>
        </p>
        <dl className="mt-4 border-y border-[#e5e2da] py-3">
          {SPEC.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[84px_1fr] py-1.5 text-[15px]"><dt className="text-[#687282]">{k}</dt><dd className="font-medium text-ink">{v}</dd></div>
          ))}
        </dl>
        <label className="mt-5 block text-sm font-bold text-seum-navy">
          진단 목적
          <select value={goal} onChange={(e) => setGoal(e.target.value)} className="mt-1.5 block w-full border border-[#cfd4da] bg-white px-4 py-3.5 text-base font-normal text-ink outline-none focus:border-gold">
            <option value="">가장 고민되는 것을 골라 주세요</option>
            {GOALS.map((g) => <option key={g}>{g}</option>)}
          </select>
        </label>
        <div className="mt-4 grid grid-cols-[1fr_1.5fr] gap-2.5">
          <a href="#check" className="border border-seum-navy py-4 text-center font-bold text-seum-navy transition hover:bg-ivory">먼저 자가 점검</a>
          <Link to={bookLink(goal && `진단 목적: ${goal}`)} className="bg-seum-navy py-4 text-center font-bold text-white transition hover:bg-deep">진단 예약하기</Link>
        </div>
      </div>
    </section>
  );
}

/* ───── 자가 점검 ───── */
function SelfCheck() {
  const [on, setOn] = useState({});
  const count = Object.values(on).filter(Boolean).length;
  const score = TYPES.map((t) => ({ ...t, n: CHECKS.filter(([k], i) => k === t.key && on[i]).length }));
  const top = Math.max(...score.map((s) => s.n));
  const hit = top ? score.filter((s) => s.n === top) : [];

  return (
    <Section tone="ivory" id="check">
      <Title title={"아무도 말해 주지 않았지만,\n신호는 있었습니다"} sub="해당되는 것을 눌러 보세요. 어떤 습관이 있는지 바로 보여 드립니다." />
      <div className="grid gap-2.5 md:grid-cols-2">
        {CHECKS.map(([, t], i) => (
          <button key={t} type="button" aria-pressed={!!on[i]} onClick={() => setOn((o) => ({ ...o, [i]: !o[i] }))}
            className={`flex items-center gap-3.5 border bg-white px-5 py-4 text-left transition ${on[i] ? "border-seum-navy font-semibold text-seum-navy" : "border-[#e5e2da] text-[#46586a] hover:border-gold"}`}>
            <span className={`flex h-6 w-6 flex-shrink-0 items-center justify-center border text-sm ${on[i] ? "border-seum-navy bg-seum-navy text-white" : "border-[#c4cad1]"}`}>{on[i] ? "✓" : ""}</span>
            {t}
          </button>
        ))}
      </div>
      <div className="mt-6 bg-seum-navy p-6 text-white md:p-9" aria-live="polite">
        {!count ? (
          <p className="text-center text-slate-200">위에서 해당되는 것을 하나 이상 눌러 주세요.</p>
        ) : (
          <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-gold">{count}개를 고르셨어요. 먼저 살펴볼 습관은</p>
              <p className="mt-1 text-[26px] font-bold tracking-[-0.03em] md:text-[32px]">{hit.slice(0, 3).map((h) => h.name).join(" · ")}{hit.length > 3 ? " 외" : ""}</p>
              <p className="mt-2 leading-relaxed text-slate-200">
                {hit.length === 1 ? hit[0].cause : "여러 습관이 함께 나타나고 있어요. 이럴 때는 무엇이 먼저인지 찾는 것이 중요합니다."}
              </p>
            </div>
            <Btn to={bookLink("자가 점검: " + hit.slice(0, 3).map((h) => h.name).join("·"))}>정확한 원인 진단받기</Btn>
          </div>
        )}
      </div>
      <p className="mt-4 text-center text-sm text-[#687282]">자신의 습관을 돌아보는 간단한 점검이며 진단 결과가 아닙니다. 한 사람에게 여러 습관이 함께 나타날 수 있습니다.</p>
    </Section>
  );
}

// 네이버 실제 후기 중에서 고른 것. 글은 config.js 의 NAVER_REVIEWS 를 그대로 쓴다.
// [작성자, 날짜, 카드 제목, 굵게 표시할 부분(후기 글과 똑같이 적어야 한다)]
const VOICES = [
  ["네이버에도 이렇게 남겨 주셨습니다", [
    ["lim****", "2026-12-09", "몰랐던 부족한 점을 알았어요", "제가 잘 몰랐던 저의 부족한 부분이나 잘하는 점들을 알게 되었고"],
    ["귀요미2841", "2026-10-27", "작던 목소리가 커졌어요", "목소리 크기도 커지고 자신감도 올라갔습니다!"],
    ["yub****", "2026-09-19", "이제 백지가 되지 않아요", "말을 너무 잘할수있게되었습니다."],
  ]],
];

// 영상 후기 — 세움스피치 유튜브 채널. [영상 ID, 썸네일 사진, 누구, 제목, 설명]
const MAIN_VIDEOS = [
  ["O_nrOkEkXaA", "/images/video-speech.jpg", "회사 대표", "말을 조리 있게 하기 힘들었어요", "회사를 운영하면서도 숨은 고민이 있었습니다. 스피치 교육이 정말 효과가 있었는지, 직접 이야기합니다."],
  ["EXYAw81tkNM", "/images/video-anxiety.jpg", "청년 창업가", "발표불안을 극복했습니다", "발표로 투자까지 받은 수강생입니다. 수강하고 3개월이 지난 뒤에도 실력이 그대로인지 확인해 봤습니다."],
];

// 수강생 후기. 글은 config.js 의 REVIEWS_PAGE 를 쓴다(네 번째 칸에 글을 적으면 그 글이 나온다).
// [이름, 굵게 표시할 부분, 본인 사진 번호] — review-people.jpg 의 왼쪽부터 1~9번. 기존 홈페이지에서 확인한 본인 사진이니 바꾸지 말 것.
const PEOPLE = 9;
const STUDENT_VOICES = [
  ["내 문제를 알았습니다", [
    ["이*호", "제 자신에 대해 처음으로 객관적으로 알게 됐고", 7],
    ["김*정", "머릿속에 말하기에 대한 틀이 생겼습니다.", 6],
    ["백*규", "면접수업을 듣고 방향이 생겼어요.", 9],
  ]],
  ["그리고 달라졌습니다", [
    ["김*석", "처음으로 사람들 얼굴이 보였어요.", 8],
    ["최*자", "말에 대한 공포심이 사라졌습니다.", 2],
    ["홍*호", "목소리가 많이 바뀌었습니다.", 1],
    ["강*수", "이제는 오래 이야기해도 목이 안 아픈 방법을 알게 되어", 4],
    ["최*연", "성공적으로 잘 마쳤습니다!!!", 5, "프레젠테이션 발표가 얼마 안 남아서 걱정이 많이 됐는데 원포인트 레슨 덕분에 성공적으로 잘 마쳤습니다!!! 자신감이 생겼어요."],
    ["손*진", "스스로 느낄 정도로 실력이 늘었어요^^", 3],
  ]],
];

function Person({ no, name }) {
  return <div role="img" aria-label={`${name} 수강생`} className="aspect-[300/244]" style={{ background: `url(/images/review-people.jpg) ${((no - 1) / (PEOPLE - 1)) * 100}% 0 / ${PEOPLE * 100}% 100%` }} />;
}

function PlayMark() {
  return (
    <span className="absolute bottom-4 right-4 flex h-14 w-14 items-center justify-center !rounded-full bg-black/65 transition group-hover:bg-[#e00]">
      <svg viewBox="0 0 24 24" className="ml-0.5 h-7 w-7 text-white" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
    </span>
  );
}

function Quote({ text, mark }) {
  const at = text.indexOf(mark);
  if (at < 0) return text;
  return <>{text.slice(0, at)}<mark className="bg-gold-light px-0.5 font-bold text-ink">{mark}</mark>{text.slice(at + mark.length)}</>;
}

function Voices() {
  const [play, setPlay] = useState("");
  return (
    <Section tone="navy" id="voices">
      <Title dark title={"문제를 알고 나니,\n말하기가 달라졌습니다"} sub="세움스피치에서 수업을 들은 분들의 후기입니다." />
      <div className="mb-14 grid gap-5 md:grid-cols-2">
        {MAIN_VIDEOS.map(([id, img, who, title, desc]) => (
          <article key={id} className="bg-white">
            <div className="relative aspect-video bg-black">
              {play === id ? (
                <iframe className="h-full w-full" src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
              ) : (
                <button type="button" onClick={() => setPlay(id)} aria-label={`${title} 영상 재생`} className="group block h-full w-full">
                  <img src={img} alt="" loading="lazy" className="h-full w-full object-cover" /><PlayMark />
                </button>
              )}
            </div>
            <div className="p-6 md:p-8">
              <p className="font-bold text-gold-dark">{who}</p>
              <h3 className="mt-1 text-[22px] font-bold leading-snug tracking-[-0.03em] text-ink md:text-[27px]">{title}</h3>
              <p className="mt-3 leading-relaxed text-[#566373]">{desc}</p>
            </div>
          </article>
        ))}
      </div>
      {STUDENT_VOICES.map(([head, list]) => (
        <div key={head} className="mb-14">
          <h3 className="mb-5 text-2xl font-bold tracking-[-0.03em] text-gold md:text-[28px]">{head}</h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {list.map(([name, mark, no, text]) => {
              const r = REVIEWS_PAGE.find((v) => v.name === name);
              if (!r) return null;
              return (
                <figure key={name} className="flex flex-col bg-white">
                  <Person no={no} name={name} />
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <h4 className="text-[21px] font-bold leading-snug tracking-[-0.03em] text-ink">{r.title}</h4>
                    <blockquote className="mt-4 flex-1 leading-relaxed text-[#566373]"><Quote text={text || r.text} mark={mark} /></blockquote>
                    <figcaption className="mt-5 border-t border-[#e5e2da] pt-4 text-sm text-[#687282]"><b className="text-ink">{r.name}</b> · {r.cat} 수강생</figcaption>
                  </div>
                </figure>
              );
            })}
          </div>
        </div>
      ))}
      {VOICES.map(([head, list]) => (
        <div key={head} className="mb-12">
          <h3 className="mb-5 text-2xl font-bold tracking-[-0.03em] text-gold md:text-[28px]">{head}</h3>
          <div className="grid gap-4 lg:grid-cols-3">
            {list.map(([name, date, title, key]) => {
              const r = NAVER_REVIEWS.find((v) => v.name === name && v.date === date);
              if (!r) return null;
              return (
                <figure key={name} className="flex flex-col bg-white p-6 md:p-8">
                  <h4 className="text-[21px] font-bold leading-snug tracking-[-0.03em] text-ink">{title}</h4>
                  <blockquote className="mt-4 flex-1 leading-relaxed text-[#566373]">
                    <Quote text={r.text} mark={key} />
                  </blockquote>
                  <figcaption className="mt-5 border-t border-[#e5e2da] pt-4 text-sm text-[#687282]">{name.includes("*") ? name : name.slice(0, 2) + "***"} · {date.replaceAll("-", ".")} · 네이버 방문자 리뷰</figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      ))}
      <div className="text-center">
        <a href={NAVER_REVIEW.link} target="_blank" rel="noreferrer" className="inline-block border border-white/50 px-8 py-4 font-bold text-white transition hover:bg-white hover:text-seum-navy">네이버에서 후기 {NAVER_REVIEW.total}개 보기</a>
        <p className="mt-5 text-sm text-white/65">세움스피치 수업·면접 과정 후기이며, 말하기 체질진단만 받은 분의 후기는 아닙니다. 변화에는 개인차가 있습니다.</p>
      </div>
    </Section>
  );
}

export default function DiagnosisPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="break-keep bg-white">
      <Hook />
      <Silence />
      <Listen />
      <Research />
      <SelfCheck />
      <Voices />
      <Product />

      <Section>
        <Title title={"말로 끝나는 상담이 아니라,\n결과지로 남는 진단입니다"} sub="6대 영역을 5단계로 나눠 보여 드리고, 무엇부터 고칠지 처방해 드립니다." />
        <div className="grid items-start gap-6 bg-[#e9edf2] p-5 md:grid-cols-2 md:gap-8 md:p-12"><Report /><Prescription /></div>
        <p className="mt-4 text-center text-sm text-[#687282]">구성을 보여 드리기 위한 견본입니다. 실제 고객의 결과가 아닙니다.</p>
      </Section>

      <Section tone="ivory">
        <Title title={"말하기에도 체질이 있습니다"} sub="심리, 생각, 목소리, 표현 습관이 모여 사람마다 다른 말하기 특성이 나타납니다." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TYPES.map((t) => (
            <article key={t.key} className="flex flex-col border border-[#e5e2da] bg-white p-6 md:p-7">
              <h3 className="text-2xl font-bold tracking-[-0.03em] text-seum-navy">{t.name}</h3>
              <p className="mt-1 font-semibold text-gold-dark">{t.sign}</p>
              <p className="mt-4 flex-1 leading-relaxed text-[#566373]">{t.cause}</p>
              <p className="mt-5 border-t border-[#e5e2da] pt-4 text-[15px]"><span className="text-[#687282]">먼저 할 훈련</span><br /><b className="text-seum-navy">{t.first}</b></p>
            </article>
          ))}
        </div>
        <p className="mt-5 text-center text-sm text-[#687282]">관찰할 수 있는 말하기 습관의 예시입니다. 하나의 유형으로 사람을 단정하지 않습니다.</p>
      </Section>

      <Section>
        <Title title={"같은 문제라도 원인은 다릅니다"} sub="“말이 빨라요”라는 고민 하나에도 원인은 네 가지일 수 있습니다. 원인이 다르면 훈련도 달라야 합니다." />
        <div className="border-t-2 border-seum-navy">
          {[["심리적 긴장", "빨리 끝내고 싶은 마음에 서두릅니다", "긴장 조절"], ["불안정한 호흡", "숨이 짧아 한 번에 몰아서 말합니다", "호흡 훈련"], ["정리되지 않은 생각", "할 말을 찾으며 말을 이어 붙입니다", "구조화 훈련"], ["굳어진 말 습관", "평소에도 쉬는 곳 없이 말합니다", "완급 조절"]].map(([a, b, c]) => (
            <div key={a} className="grid gap-1 border-b border-[#e5e2da] py-5 md:grid-cols-[230px_1fr_200px] md:items-center md:gap-6">
              <strong className="text-xl font-bold tracking-[-0.02em] text-ink">{a}</strong>
              <span className="text-[#566373]">{b}</span>
              <span className="font-bold text-gold-dark md:text-right">→ {c}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="navy">
        <Title dark title="여섯 가지 영역을 모두 봅니다" sub="발성과 발음만 보지 않습니다. 생각하는 순서와 시선까지 함께 살핍니다." />
        <div className="grid gap-px border border-white/20 bg-white/20 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map(([t, s, how]) => (
            <div key={t} className="bg-seum-navy p-7"><h3 className="text-2xl font-bold">{t}</h3><p className="mt-1.5 text-gold">{s}</p><p className="mt-4 leading-relaxed text-slate-200">{how}</p></div>
          ))}
        </div>
      </Section>

      <Section>
        <Title title="예약부터 14일 뒤까지 이어집니다" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY.map((j) => (
            <div key={j.k} className="border-t-2 border-gold pt-5"><span className="font-bold text-gold-dark">{j.k}</span><h3 className="mt-1 text-xl font-bold text-ink">{j.title}</h3><p className="mt-2 leading-relaxed text-[#566373]">{j.desc}</p></div>
          ))}
        </div>
        <div className="mt-14 border border-[#e5e2da] bg-ivory p-6 md:p-10">
          <h3 className="text-2xl font-bold tracking-[-0.03em] text-seum-navy">30분은 이렇게 씁니다</h3>
          <div className="mt-6 grid gap-x-12 md:grid-cols-2">
            {MINUTES.map(([m, t, d]) => (
              <div key={t} className="grid grid-cols-[56px_1fr] gap-3 border-t border-[#ddd6c7] py-4"><b className="text-xl text-gold-dark">{m}</b><div><b className="text-ink">{t}</b><p className="text-[15px] text-[#566373]">{d}</p></div></div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="ivory">
        <Title title="진단을 받으면 이 여섯 가지를 드립니다" />
        <div className="grid gap-x-12 md:grid-cols-2">
          {GETS.map(([t, d]) => (
            <div key={t} className="flex gap-4 border-b border-[#ddd6c7] py-5"><Check /><div><h3 className="text-lg font-bold text-ink">{t}</h3><p className="mt-0.5 text-[#566373]">{d}</p></div></div>
          ))}
        </div>
      </Section>

      <Section>
        <Title title="일반 수강 상담과 무엇이 다를까요?" />
        <table className="w-full table-fixed border-collapse border-t-2 border-seum-navy text-left text-[15px] md:text-base">
          <thead><tr><th className="w-[24%] py-4 pr-2" /><th className="px-3 py-4 text-[#687282] md:px-6">일반 수강 상담</th><th className="bg-seum-navy px-3 py-4 text-white md:px-6">말하기 체질진단</th></tr></thead>
          <tbody>{COMPARE.map(([k, a, b]) => (
            <tr key={k} className="border-t border-[#e5e2da]"><th className="py-4 pr-2 text-seum-navy">{k}</th><td className="px-3 py-4 text-[#687282] md:px-6">{a}</td><td className="border-white/20 bg-seum-navy px-3 py-4 font-semibold text-white md:px-6">{b}</td></tr>
          ))}</tbody>
        </table>
      </Section>

      <Section tone="ivory">
        <Title title="목적에 따라 얻는 답도 다릅니다" sub="목적별 진단 예시입니다. 실제 고객 후기나 결과 보장은 아닙니다." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CASES.map(([q, a, g]) => (
            <article key={q} className="flex flex-col border border-[#e5e2da] bg-white p-6 md:p-7">
              <h3 className="flex-1 text-xl font-bold leading-snug tracking-[-0.03em] text-ink">“{q}”</h3>
              <p className="mt-4 text-[15px] text-[#687282]">살펴보는 것<br /><span className="text-ink">{a}</span></p>
              <p className="mt-3 border-t border-[#e5e2da] pt-3 text-[15px] text-[#687282]">얻는 것<br /><b className="text-seum-navy">{g}</b></p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <Title title="결과에 맞는 다음 과정도 알려 드립니다" sub="혼자 훈련하기 어려우시면 진단 결과에 맞는 수업으로 이어 가실 수 있습니다. 등록은 선택입니다." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TYPES.map((t) => (
            <Link key={t.key} to={t.course[1]} className="flex items-center justify-between border border-[#e5e2da] px-6 py-5 transition hover:border-gold">
              <span><span className="text-[15px] text-[#687282]">{t.name}</span><b className="block text-lg text-seum-navy">{t.course[0]}</b></span><span className="text-xl text-gold-dark">→</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="ivory">
        <div className="grid items-center gap-8 md:grid-cols-[340px_1fr] md:gap-14">
          <img src={PHOTO} alt="김지윤 대표원장" className="h-[380px] w-full object-cover object-top md:h-[440px]" />
          <div>
            <h2 className="text-[28px] font-bold leading-snug tracking-[-0.03em] text-ink md:text-[38px]">김지윤 대표원장이<br />직접 진단합니다</h2>
            <p className="mt-5 leading-relaxed text-[#566373] md:text-lg">수많은 사람을 가르치며 발견한 것은, 말하기 문제의 원인이 모두 다르다는 사실입니다. 당신에게 필요한 말하기를 찾아 드리겠습니다.</p>
            <ul className="mt-6 space-y-2.5">{["전 아나운서", "4,000명 이상 스피치 코칭 경험", "경희대학교 언론정보학 대학원", "『우아한 대화법』 저자", "기업 및 리더십 교육"].map((t) => <li key={t} className="flex gap-3 text-ink"><Check />{t}</li>)}</ul>
          </div>
        </div>
      </Section>

      <Section id="faq"><Title title="자주 묻는 질문" /><Faq items={FAQS} /></Section>

      <section className="bg-seum-navy px-6 py-16 text-center text-white md:py-20">
        <h2 className="text-[28px] font-bold leading-snug tracking-[-0.03em] md:text-[40px]">이제, 당신도 알 차례입니다</h2>
        <p className="mt-4 text-slate-200">사전 분석 · 대표원장 30분 진단과 교정 · 말하기 처방전</p>
        <p className="mt-5 text-3xl font-bold text-gold">{PRICE}원</p>
        <div className="mt-7"><Btn to={bookLink("")}>진단 예약하기</Btn></div>
      </section>

      {/* 휴대폰: 아래에 항상 보이는 예약 버튼 */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-[#e5e2da] bg-white px-5 py-3 md:hidden">
        <span className="text-sm text-[#687282]">30분 체질진단<b className="block text-lg leading-tight text-seum-navy">{PRICE}원</b></span>
        <Link to={bookLink("")} className="flex-1 bg-seum-navy py-3.5 text-center font-bold text-white">진단 예약하기</Link>
      </div>
    </div>
  );
}
