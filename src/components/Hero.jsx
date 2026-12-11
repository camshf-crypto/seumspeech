import { PageHero } from "./v9";

// 메인 첫 화면 (리뉴얼 시안 디자인)
// 글을 바꾸려면 아래 HERO 만 고치면 된다.
const HERO = {
  title: "말하기에도\n체질이 있습니다.",
  sub: "진단이 먼저다. 훈련은 그다음이다.\n당신의 실력이 말 때문에 가려지지 않도록.",
  buttons: [
    { label: "말하기 체질진단 알아보기", to: "/diagnosis" },
    { label: "스피치 기초 과정 보기", to: "/course/speech-basic" },
  ],
  points: [
    { k: "논리", t: "생각의 힘" },
    { k: "음성", t: "목소리의 힘" },
    { k: "비언어", t: "표현의 힘" },
  ],
};

export default function Hero() {
  return <PageHero kicker="세움스피치학원" title={HERO.title} sub={HERO.sub} buttons={HERO.buttons} points={HERO.points} />;
}
