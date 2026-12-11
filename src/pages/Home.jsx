import Hero from "../components/Hero";
import YoutubeSlider from "../components/YoutubeSlider";
import Enroll from "../components/Enroll";
import Quote from "../components/Quote";
import Steps from "../components/Steps";
import Gallery from "../components/Gallery";
import Book from "../components/Book";
import Branches from "../components/Branches";
import { Section, Title, Panels, Btn } from "../components/v9";
import { NAVER_REVIEW, NAVER_REVIEWS } from "../config";

// 세움의 전문 교육과정 (메인 카드). to 가 없으면 "준비 중" 카드
const PROGRAMS = [
  { num: "01 · 기초", title: "스피치 기초", desc: "논리·음성·비언어를 배우는 6주.\n말하기의 기본기를 체계적으로.", to: "/course/speech-basic", go: "교육과정 자세히 보기" },
  { num: "02 · 심화", title: "스피치 심화", desc: "더 깊이 있는 표현과 설득을 위한 교육과정." },
  { num: "03 · 시그니처", title: "말하기 체질진단", desc: "개인별 말하기 문제와 교정 방향을 찾는 대표원장 1:1 과정.", to: "/diagnosis", go: "체질진단 자세히 보기" },
  { num: "04 · 보이스", title: "보이스 기초", desc: "나에게 맞는 톤부터 나만의 말투까지, 6주 보이스 디자인.", to: "/course/voice-basic", go: "교육과정 자세히 보기" },
  { num: "05 · 리더십", title: "CEO·리더십", desc: "리더의 언어를 디자인하다.\n전략·설득·존재감·관계의 8주.", to: "/course/ceo", go: "교육과정 자세히 보기" },
  { num: "06 · 1:1", title: "1:1 개인지도", desc: "목표와 일정에 맞춰 강사와 1:1로 집중 훈련합니다.", to: "/special/oneonone", go: "자세히 보기" },
];

const mask = (n = "") => (n.includes("*") ? n : n.slice(0, 2) + "***");

function ReviewTeaser() {
  const list = NAVER_REVIEWS.slice(0, 3);
  return (
    <Section tone="white">
      <Title title={`네이버 방문자 리뷰 ${NAVER_REVIEW.total}개`} sub="수강생들이 직접 남긴 후기입니다." />
      <div className="grid gap-4 md:grid-cols-3">
        {list.map((r) => (
          <div key={r.name + r.date} className="flex flex-col border border-[#e5e2da] bg-white p-6">
            <div className="flex items-center justify-between text-xs text-[#687282]">
              <span className="font-semibold text-seum-navy">{mask(r.name)}</span>
              <span>{r.date}</span>
            </div>
            <p className="mt-4 line-clamp-5 flex-1 text-[15px] leading-relaxed text-[#526071]">{r.text}</p>
            {r.tags?.[0] && <span className="mt-4 self-start border border-gold px-2.5 py-1 text-xs text-seum-navy">{r.tags[0]}</span>}
          </div>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Btn to="/reviews" outline>후기 더 보기</Btn>
      </div>
    </Section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Section tone="ivory">
        <Title title="세움의 전문 교육과정" sub="나의 목표에 맞는 과정을 골라 보세요." />
        <Panels items={PROGRAMS} />
      </Section>
      <YoutubeSlider />
      <Enroll />
      <Quote />
      <Steps />
      <ReviewTeaser />
      <Gallery />
      <Book />
      <Branches />
    </>
  );
}
