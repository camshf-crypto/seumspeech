import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Btn, Faq, PageHero, Panels, Section, Title, n2 } from "../components/v9";
import { LINKS } from "../config";
import { supabase } from "../lib/supabase";
import { useSiteImages } from "../lib/useSiteImage";

/**
 * 기업교육 · 특강·강연 (/corp)
 *   /corp            기업교육
 *   /corp?tab=talk   특강·강연
 * 글은 아래 목록에서 고친다. 문의는 상담 문의와 같은 곳(inquiries)에 접수된다.
 * 교육 현장 사진은 콘텐츠 관리의 "기업 교육 현장" 1~8 칸에 올리면 나온다.
 */

// 김지윤 대표가 출강한 곳
const CLIENTS = ["로크웰오토메이션", "한솔그룹", "HD현대인프라코어", "한국무역보험공사", "근로복지공단", "육군사관학교", "인천경찰청", "노무법인 이산"];

const HERO = {
  corp: {
    kicker: "기업교육",
    title: "일은 잘하는데\n보고만 하면\n막히는 직원.",
    sub: "보고, 회의, 발표, 피드백. 우리 회사에서 실제로 쓰는 상황을 가져와 그 자리에서 말하고 고칩니다.",
    img: "/images/corp-lecture.jpg",
    alt: "무대에서 강연하는 김지윤 대표",
    button: "기업교육 문의",
  },
  talk: {
    kicker: "특강·강연",
    title: "말하기가 달라지면\n사람과 조직이\n달라집니다.",
    sub: "아나운서 출신, 『우아한 대화법』 저자 김지윤 대표가 직접 강연합니다. 행사 목적과 청중에 맞춰 내용을 구성합니다.",
    img: "/images/corp-audience.jpg",
    alt: "강연장에서 청중과 함께한 김지윤 대표",
    button: "강연 섭외 문의",
  },
};

const PROBLEMS = [
  { title: "“그래서\n결론이 뭔데?”", desc: "내용은 많은데 결론과 요청이 안 보입니다. 보고받는 사람이 다시 묻고, 결정이 늦어집니다." },
  { title: "“좋은 건 알겠는데\n잘 모르겠어요.”", desc: "기술도 제안도 좋은데 핵심 가치가 전달되지 않습니다. 발표가 끝나도 상대가 움직이지 않습니다." },
  { title: "“그런 뜻으로\n말한 게 아닌데.”", desc: "지시와 피드백이 분명하지 않아 오해가 쌓입니다. 일은 다시 하고 관계는 불편해집니다." },
];

const PROGRAMS = [
  { title: "보고·설득", desc: "결론부터 말하는 보고, 근거로 설득하는 제안, 짧고 분명한 답변과 요청.", bullets: ["실습 · 보고와 업무 제안 시뮬레이션"] },
  { title: "프레젠테이션", desc: "발표의 핵심 메시지, 자료 설명, 청중 질문 대응, 안정감 있는 전달력.", bullets: ["실습 · 발표 구성과 실전 발표 피드백"] },
  { title: "리더십·조직 대화", desc: "명확한 업무 지시, 성장을 돕는 피드백, 갈등 조율, 신뢰를 만드는 리더의 말.", bullets: ["실습 · 상황별 1:1 대화와 역할극"] },
  { title: "보이스·비즈니스 스피치", desc: "신뢰감을 주는 발성과 발음, 속도와 어조, 회의와 고객 응대에서의 표현.", bullets: ["실습 · 업무 상황별 스피치 훈련"] },
];

// [대상, 교육 목표, 교육 내용]
const PLANS = {
  "직급별": [
    ["신입사원", "업무 기본기와 신뢰감, 보고의 기본", "간결한 보고 · 비즈니스 매너 · 기본 보이스"],
    ["실무자", "회의·보고·제안과 설득", "자료 설명 · 핵심 메시지 · 업무 요청과 조율"],
    ["중간관리자", "팀원과 상사 사이의 소통, 업무 조율", "코칭 · 피드백 · 회의 진행 · 갈등 관리"],
    ["CEO·임원", "조직의 방향과 메시지 전달", "리더 스피치 · 설득 · 프레젠테이션"],
  ],
  "직무별": [
    ["기획·관리·사무", "업무의 핵심과 결론을 먼저 전달", "보고 · 회의 · 업무 요청 · 설득 구조"],
    ["영업·고객 응대", "고객의 필요 파악과 신뢰 형성", "고객 대화 · 설득 · 질문 · 응대"],
    ["기술·연구·전문직", "복잡한 내용을 상대가 이해하는 말로", "기술 설명 · 발표 구성 · 질의응답"],
    ["리더·관리자", "성과와 관계를 함께 고려하는 소통", "업무 지시 · 피드백 · 갈등 조율"],
  ],
  "교육 형태별": [
    ["기업 특강", "공통 주제를 전달하는 강의", "60~120분 등 행사 일정에 맞춰 협의"],
    ["실습형 워크숍", "업무 사례로 직접 참여하는 실습", "보고 · 발표 · 상황 역할극과 피드백"],
    ["그룹 트레이닝", "직급·직무별 집중 훈련", "소그룹 반복 실습과 현장 적용"],
    ["개별 코칭", "개인별 말하기와 전달력 개선", "1:1 스피치 · 보이스 · 발표 코칭"],
  ],
};

const PROCESS = [
  ["교육 목적 확인", "대상, 인원, 직급, 업무 환경, 바라는 변화를 듣습니다."],
  ["맞춤 커리큘럼 제안", "주제, 실습, 시간, 진행 방식과 강사를 협의합니다."],
  ["현장 실전 교육", "우리 회사의 업무 상황으로 말하고 바로 고칩니다."],
  ["피드백과 적용", "현업에서 이어 갈 방향을 정리해 드립니다."],
];

const TOPICS = [
  ["AI 시대, 말하기가 경쟁력이다", "지식과 정보는 AI가 대신합니다. 내 생각을 표현하고 상대를 설득하는 힘은 사람에게 남습니다. 생각을 구조로 만들고 신뢰를 얻는 말하기를 이야기합니다.", "기업 · 공공기관 · 대학 · 교육기관"],
  ["사람을 움직이는 키메시지", "내 전문성과 가치를 한 문장으로 정리하는 법. 상대의 기억에 남고 행동으로 이어지게 하는 김지윤 대표의 대표 강연입니다.", "CEO · 리더 · 전문직 · 영업직 · 창업가"],
  ["우아한 대화법", "할 말은 하면서도 관계를 해치지 않는 사람들의 공통점. 단호함과 배려를 함께 갖추는 대화의 기술을 전합니다.", "기업 · 공공기관 · 조직 리더 · 일반인"],
  ["품격 있는 프레젠테이션", "같은 내용도 어떻게 전하느냐에 따라 가치가 달라집니다. 논리적인 구성부터 목소리, 무대에서의 전달력까지 다룹니다.", "임직원 · CEO · 전문직 · 연구원 · 대학생"],
];

const CAREER = ["세움러닝·세움스피치 대표", "경희대학교 언론정보대학원 석사", "중국 공영방송 CCTV 아나운서 출신", "아시아경제TV MC · EBS 방송 기획팀장 경력", "서울시의원 연설자문위원, 국회의원 스피치 코칭 경력", "『나의 가치를 높이는 우아한 대화법』 저자"];

const STAGE = [
  ["/images/corp-lecture.jpg", "스피치·커뮤니케이션 강연"],
  ["/images/corp-audience.jpg", "청중과 함께한 강연 현장"],
  ["/images/corp-broadcast.jpg", "방송·미디어 출연"],
];

const FAQ = {
  corp: [
    { q: "교육비는 얼마인가요?", a: "교육 시간, 인원, 형식에 따라 달라집니다. 대상과 목적을 알려 주시면 맞춰서 안내해 드립니다." },
    { q: "우리 회사 자료로 실습할 수 있나요?", a: "네. 실제 보고서나 발표 자료, 자주 겪는 상황을 미리 주시면 실습에 반영합니다." },
    { q: "강사는 누가 오나요?", a: "전·현직 아나운서 출신 강사진과 김지윤 대표 중에서 교육 목적과 참여자의 직급·직무에 맞는 강사를 제안합니다." },
    { q: "비대면으로도 가능한가요?", a: "네. 대면과 비대면 모두 협의할 수 있습니다." },
  ],
  talk: [
    { q: "강연 시간은 어떻게 되나요?", a: "60분, 90분, 120분 등 행사 일정에 맞춰 협의합니다." },
    { q: "강연 주제를 바꿀 수 있나요?", a: "네. 행사 목적과 청중을 알려 주시면 그에 맞게 내용을 조정합니다." },
    { q: "강연료는 얼마인가요?", a: "주제, 시간, 장소에 따라 달라 문의 주시면 안내해 드립니다." },
  ],
};

function InquiryForm({ talk }) {
  const EMPTY = { org: "", name: "", tel: "", date: "", people: "", topic: "", content: "", agree: false };
  const [form, setForm] = useState(EMPTY);
  const [branch, setBranch] = useState(null);
  const [sending, setSending] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  const kind = talk ? "특강·강연" : "기업교육";
  const topics = talk ? TOPICS.map((t) => t[0]) : PROGRAMS.map((p) => p.title);

  // 지점이 하나뿐이면 자동으로 그 지점에 접수
  useEffect(() => {
    supabase.from("branches").select("id").eq("show_on_site", true).order("sort_order").then(({ data }) => {
      if (data?.length === 1) setBranch(data[0].id);
    });
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.org.trim() || !form.name.trim() || !form.tel.trim()) return alert("기업·기관명, 담당자 성함, 연락처를 입력해 주세요.");
    if (!form.agree) return alert("개인정보 수집·이용에 동의해 주세요.");
    setSending(true);
    const { error } = await supabase.from("inquiries").insert({
      kind: "consult",
      branch_id: branch,
      name: form.name.trim(),
      phone: form.tel.trim(),
      channel: "web",
      message:
        `[관심과정: ${kind}]\n[기업·기관: ${form.org.trim()}]\n[희망 일정: ${form.date || "미정"}]\n[대상·인원: ${form.people || "미정"}]\n[희망 주제: ${form.topic || "상담 후 결정"}]` +
        (form.content ? `\n${form.content}` : ""),
    });
    setSending(false);
    if (error) {
      console.error("inquiries insert error:", error);
      return alert("접수 중 오류가 발생했습니다.\n" + (error.message || ""));
    }
    alert("문의가 접수되었습니다.\n빠른 시일 내에 연락드리겠습니다. 감사합니다!");
    setForm(EMPTY);
  };

  const box = "mt-1.5 block w-full border border-[#d6dce3] bg-white px-3.5 py-3 text-base text-ink outline-none focus:border-gold";
  const label = "block text-sm font-semibold text-seum-navy";
  return (
    <form onSubmit={submit} className="border border-[#e5e2da] bg-white p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={`${label} sm:col-span-2`}>기업·기관명 (필수)<input value={form.org} onChange={set("org")} className={box} /></label>
        <label className={label}>담당자 성함 (필수)<input value={form.name} onChange={set("name")} className={box} /></label>
        <label className={label}>연락처 (필수)<input type="tel" value={form.tel} onChange={set("tel")} placeholder="010-0000-0000" className={box} /></label>
        <label className={label}>희망 일정<input value={form.date} onChange={set("date")} placeholder="예: 3월 둘째 주" className={box} /></label>
        <label className={label}>대상과 인원<input value={form.people} onChange={set("people")} placeholder="예: 신입사원 30명" className={box} /></label>
        <label className={`${label} sm:col-span-2`}>희망 주제
          <select value={form.topic} onChange={set("topic")} className={box}>
            <option value="">상담 후 결정</option>
            {topics.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label className={`${label} sm:col-span-2`}>목적과 요청 사항<textarea rows={3} value={form.content} onChange={set("content")} placeholder={talk ? "예: 창립기념 행사, 전 직원 대상" : "예: 임원 보고가 길고 결론이 늦게 나옴"} className={box} /></label>
        <label className="flex cursor-pointer items-start gap-2 text-sm text-[#5e6a79] sm:col-span-2">
          <input type="checkbox" checked={form.agree} onChange={set("agree")} className="mt-1 h-4 w-4 accent-gold-dark" />
          <span>
            개인정보 수집 및 이용에 동의합니다. (필수)<br />
            <span className="text-[13px] text-[#687282]">수집 항목: 기업·기관명, 담당자 이름, 연락처 · 이용 목적: 교육 상담 안내 · 보유 기간: 상담 완료 후 파기</span>
          </span>
        </label>
      </div>
      <button type="submit" disabled={sending} className="mt-6 w-full bg-seum-navy py-4 text-base font-bold text-white transition hover:bg-deep disabled:opacity-60">
        {sending ? "접수 중..." : `${kind} 문의하기`}
      </button>
    </form>
  );
}

export default function Corp() {
  const [params, setParams] = useSearchParams();
  const talk = params.get("tab") === "talk";
  const h = HERO[talk ? "talk" : "corp"];
  const [plan, setPlan] = useState("직급별");
  const { img } = useSiteImages();
  // 콘텐츠 관리에서 올린 교육 현장 사진 (올린 것만 나온다)
  const photos = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => img(`corp${n}`)).filter(Boolean);

  const change = (t) => {
    setParams(t ? { tab: "talk" } : {});
    window.scrollTo(0, 0);
  };
  const tab = (on) => `flex-1 py-4 text-base font-bold transition md:text-lg ${on ? "border-b-[3px] border-seum-navy text-seum-navy" : "border-b-[3px] border-transparent text-[#687282] hover:text-seum-navy"}`;

  return (
    <div className="bg-white">
      <div className="border-b border-[#e5e2da] bg-white">
        <div className="mx-auto flex max-w-3xl px-6">
          <button onClick={() => change(false)} aria-pressed={!talk} className={tab(!talk)}>기업교육</button>
          <button onClick={() => change(true)} aria-pressed={talk} className={tab(talk)}>특강·강연</button>
        </div>
      </div>

      <PageHero
        kicker={h.kicker}
        title={h.title}
        sub={h.sub}
        buttons={[{ label: h.button, to: "#inquiry" }, { label: talk ? "강연 주제 보기" : "교육 프로그램 보기", to: talk ? "#topics" : "#programs" }]}
        aside={<img src={h.img} alt={h.alt} className="aspect-[4/5] w-full object-cover object-bottom" />}
      />

      {/* 출강 이력 */}
      <Section tone="ivory" className="!py-12 md:!py-16">
        <Title title="이곳에서 강의했습니다" sub="김지윤 대표의 주요 특강·출강 이력" className="!mb-8" />
        <div className="grid grid-cols-2 gap-px border border-[#e5e2da] bg-[#e5e2da] md:grid-cols-4">
          {CLIENTS.map((c) => <div key={c} className="flex min-h-[72px] items-center justify-center bg-white px-2 text-center text-base font-bold tracking-[-0.03em] text-seum-navy md:min-h-[96px] md:text-xl">{c}</div>)}
        </div>
      </Section>

      {!talk && (
        <>
          <Section>
            <Title title={"회사에서 이런 말,\n자주 들리지 않나요?"} />
            <Panels items={PROBLEMS} numbered={false} />
          </Section>

          <Section tone="navy" id="programs">
            <Title dark title={"듣고 끝나는 강의가 아니라\n직접 말하는 교육입니다"} sub="업무에서 바로 쓰는 네 가지 프로그램" />
            <Panels items={PROGRAMS} cols={2} numbered={false} dark />
          </Section>

          <Section>
            <Title title="우리 조직에 맞게 고르세요" sub="직급, 직무, 교육 형태에 따라 내용과 운영 방식을 설계합니다." />
            <div className="mb-6 flex flex-wrap justify-center gap-2">
              {Object.keys(PLANS).map((k) => (
                <button key={k} onClick={() => setPlan(k)} aria-pressed={plan === k} className={`border px-5 py-3 text-[15px] font-bold transition ${plan === k ? "border-seum-navy bg-seum-navy text-white" : "border-[#d6dce3] text-[#526071] hover:border-seum-navy"}`}>{k}</button>
              ))}
            </div>
            <div className="border-t-2 border-seum-navy">
              {PLANS[plan].map(([who, goal, body]) => (
                <div key={who} className="grid gap-1.5 border-b border-[#e1e3e6] py-6 md:grid-cols-[220px_1fr_1fr] md:gap-6">
                  <h3 className="text-xl font-bold tracking-[-0.03em] text-seum-navy">{who}</h3>
                  <p className="text-base font-semibold text-ink">{goal}</p>
                  <p className="text-base text-[#687282]">{body}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section tone="ivory">
            <Title title="문의부터 교육까지" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map(([t, d], i) => (
                <div key={t} className="border border-[#e5e2da] bg-white p-6">
                  <span className="text-2xl font-bold text-gold-dark">{n2(i)}</span>
                  <h3 className="mt-3 text-xl font-bold tracking-[-0.03em] text-ink">{t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#687282]">{d}</p>
                </div>
              ))}
            </div>
          </Section>
        </>
      )}

      {talk && (
        <Section id="topics">
          <Title title="대표 강연 주제" sub="행사의 목적과 청중에 따라 내용을 맞춰 드립니다." />
          <div className="border-t-2 border-seum-navy">
            {TOPICS.map(([t, d, who]) => (
              <div key={t} className="grid gap-3 border-b border-[#e1e3e6] py-7 md:grid-cols-[1fr_1.3fr] md:gap-10 md:py-9">
                <h3 className="text-[22px] font-bold leading-snug tracking-[-0.03em] text-seum-navy md:text-[28px]">{t}</h3>
                <div>
                  <p className="text-base leading-relaxed text-[#46586a] md:text-[17px]">{d}</p>
                  <p className="mt-3 text-sm font-bold text-gold-dark">추천 대상 · {who}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* 강연자 */}
      <Section tone={talk ? "ivory" : "white"}>
        <div className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <img src="/images/corp-jiyoon.jpg" alt="김지윤 대표" loading="lazy" className="mx-auto w-full max-w-[400px]" />
          <div>
            <Title left title={"방송과 교육 현장을\n모두 거친 김지윤 대표"} className="!mb-6" />
            <ul className="border-t border-[#ddd]">
              {CAREER.map((c) => <li key={c} className="border-b border-[#ddd] py-3 text-base text-[#46586a] md:text-[17px]">{c}</li>)}
            </ul>
            <p className="mt-6 text-[15px] leading-relaxed text-[#687282]">교육 목적에 따라 전·현직 아나운서 출신 강사진이 함께합니다. 보이스, 프레젠테이션, 직장인 대화, 리더십까지 분야에 맞는 강사를 제안해 드립니다.</p>
          </div>
        </div>
      </Section>

      {/* 현장 사진 */}
      <Section tone={talk ? "white" : "ivory"}>
        <Title title="강연과 교육 현장" />
        <div className="grid gap-4 md:grid-cols-3">
          {STAGE.map(([src, cap]) => (
            <figure key={src}>
              <img src={src} alt={cap} loading="lazy" className="aspect-[4/5] w-full object-cover object-bottom" />
              <figcaption className="mt-3 text-center text-base font-bold text-seum-navy">{cap}</figcaption>
            </figure>
          ))}
        </div>
        {photos.length > 0 && (
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {photos.map((src, i) => <img key={src} src={src} alt={`기업교육 현장 ${i + 1}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />)}
          </div>
        )}
      </Section>

      <Section narrow>
        <Title title="자주 묻는 질문" />
        <Faq items={FAQ[talk ? "talk" : "corp"]} />
      </Section>

      <Section tone="navy" id="inquiry">
        <div className="grid gap-10 md:grid-cols-[1fr_1.3fr] md:gap-14">
          <div>
            <Title dark left title={talk ? "행사에 맞는 강연을\n제안해 드립니다" : "우리 회사에 맞는 교육을\n제안해 드립니다"} sub="대상과 목적만 알려 주세요. 확인하고 연락드리겠습니다." className="!mb-8" />
            <Btn to={`tel:${LINKS.tel}`} outline light onClick={() => (window.location.href = `tel:${LINKS.tel}`)}>전화로 문의하기</Btn>
          </div>
          <InquiryForm key={talk ? "talk" : "corp"} talk={talk} />
        </div>
      </Section>
    </div>
  );
}
