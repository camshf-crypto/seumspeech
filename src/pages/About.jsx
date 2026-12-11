import { PageHero, Section, Title, Pillars, CtaBand, n2 } from "../components/v9";
import { useEffect, useState } from "react";
import { ABOUT } from "../config";
import { supabase } from "../lib/supabase";

// 말하기를 이루는 세 가지 힘
const POWERS = [
  { k: "01 · 논리", title: "논리", q: "무엇을 말할 것인가", desc: "핵심 파악 · 사고 구조화 · 설득" },
  { k: "02 · 음성", title: "음성", q: "어떻게 들리는가", desc: "호흡 · 발성 · 강조 · 전달력" },
  { k: "03 · 비언어", title: "비언어", q: "어떻게 보이는가", desc: "시선 · 표정 · 자세 · 제스처" },
];

export default function About() {
  // 원장 사진은 콘텐츠 관리(site_images) 슬롯에서 가져온다.
  // DB에 없으면 config의 기존 값으로 떨어진다. (Teachers.jsx와 동일한 패턴)
  const [principalImg, setPrincipalImg] = useState("");

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from("site_images")
        .select("image_url")
        .eq("slot", "principalImg")
        .maybeSingle();
      if (error) console.error("site_images(principalImg) 조회 실패:", error);
      setPrincipalImg(data?.image_url ?? "");
    })();
  }, []);

  return (
    <div className="bg-white">
      <PageHero compact kicker="대표원장 인사말" title={ABOUT.motto} sub={ABOUT.mottoKo} />

      {/* 인사말 */}
      <section className="py-14 md:py-20">
        <div className="mx-auto grid max-w-5xl items-start gap-10 px-6 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <div className="bg-ivory p-5 md:sticky md:top-40">
            <img
              src={principalImg || ABOUT.principalImg}
              alt="세움스피치 원장 김지윤"
              className="mx-auto block h-auto w-full max-w-[320px] object-contain"
            />
          </div>
          <div>
            <span className="mb-5 block h-px w-12 bg-gold" />
            <p className="text-[20px] font-bold leading-relaxed text-seum-navy md:text-[22px]">
              {ABOUT.mottoMeaning[0]}
              <br />
              {ABOUT.mottoMeaning[1]}
            </p>
            <div className="mt-8 space-y-4 text-[15px] leading-[1.9] text-[#526071]">
              {ABOUT.greeting.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-10 border-t border-[#ddd] pt-5 text-seum-navy">
              <p className="text-lg font-bold">{ABOUT.closing}</p>
              <p className="mt-1 text-sm font-semibold text-[#687282]">{ABOUT.sign}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 교육 철학 */}
      <Section tone="ivory">
        <Title title="말하기에도 체질이 있습니다." sub="같은 말하기 문제라도 원인이 다르면 교정 방법도 달라야 합니다." />
        <div className="mx-auto max-w-2xl border border-[#e5e2da] bg-white p-8 text-center">
          <h3 className="text-2xl font-bold text-seum-navy">진단이 먼저다. 훈련은 그다음이다.</h3>
          <p className="mt-3 text-[#687282]">개인의 말하기 습관을 이해하고 필요한 훈련을 설계합니다.</p>
        </div>
      </Section>

      {/* 세 가지 힘 */}
      <Section tone="navy">
        <Title dark title="말하기를 이루는 세 가지 힘." sub="생각부터 목소리, 몸의 표현까지 통합적으로 훈련합니다." />
        <Pillars items={POWERS} />
      </Section>

      {/* 다섯 가지 약속 */}
      <Section>
        <Title title="세움스피치가 드리는 다섯 가지 약속." sub={ABOUT.promisesSub} />
        <div className="mx-auto max-w-4xl">
          {ABOUT.promises.map((p, i) => (
            <div key={i} className="grid grid-cols-[44px_1fr] gap-3 border-t border-[#ddd] py-6 md:grid-cols-[72px_1fr] md:gap-5 md:py-7">
              <span className="text-xl font-bold text-gold-dark md:text-[25px]">{n2(i)}</span>
              <div>
                <h3 className="text-lg font-bold text-ink md:text-xl">{p.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#687282]">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand
        title="당신의 실력이 말 때문에 가려지지 않도록."
        sub="30분 말하기 체질진단 · 김지윤 대표원장 1:1 · 250,000원"
        buttons={[{ label: "말하기 체질진단 보기", to: "/diagnosis" }, { label: "상담 신청", to: "/consult" }]}
      />
    </div>
  );
}
