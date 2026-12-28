import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { Btn, Faq, Panels, Section, Title } from "../components/v9";

/**
 * 릴스 스피치 (/course/camera) — 예전 "카메라 스피치"
 * 글은 아래 목록에서 고치면 화면에 바로 반영된다.
 * 대표 사진: public/images/principal.jpg (원장 소개와 같은 사진)
 * 상담 신청: 상담 문의 페이지와 같은 곳(inquiries)에 접수된다.
 */
const PHOTO = "/images/principal.jpg";

const METRICS = [
  ["6주", "릴스 스피치 트레이닝"],
  ["100만+", "유튜브 앤써윤 누적 조회수"],
  ["전·현직 아나운서", "방송 실무 경험을 바탕으로 한 교육"],
];

const PROBLEMS = [
  { title: "대본을 읽는 듯한 말투", desc: "내용은 준비해도 자연스럽게 말하기 어렵고 억양과 표정이 단조로워집니다." },
  { title: "전문성이 전달되지 않는 목소리", desc: "발음이 뭉개지고 목소리에 힘이 부족해 내용의 가치가 충분히 전달되지 않습니다." },
  { title: "카메라 앞에서 굳어지는 표현", desc: "시선과 손동작이 어색해 평소의 매력과 자신감이 드러나지 않습니다." },
];

const TARGETS = ["CEO·사업가", "전문직·전문가", "크리에이터", "퍼스널 브랜딩을 시작하는 직장인"];

const FLOW = [
  ["첫 문장", "시선을 끄는 오프닝"],
  ["핵심 메시지", "몰입을 만드는 표현"],
  ["마지막 문장", "기억에 남는 마무리"],
];

const SKILLS = [
  { title: "콘텐츠 보이스", desc: "안정감 있고 생동감 있는 목소리와 음성 에너지." },
  { title: "언어 전달력", desc: "명료한 발음, 자연스러운 대본 전달과 말속도 조절." },
  { title: "숏폼 표현력", desc: "핵심어의 강조, 억양·리듬, 첫 문장과 마무리 표현." },
  { title: "카메라 몸짓언어", desc: "렌즈 시선, 표정, 세로 프레임에 어울리는 손동작과 자세." },
];

const WEEKS = [
  { title: "릴스 스피치 자기객관화", points: ["30초 릴스 사전 촬영", "렌즈 시선, 표정, 목소리와 말하기 습관 분석", "나의 브랜드에 맞는 표현 이미지 설정"], task: "첫 30초 영상과 표현 목표 설정" },
  { title: "콘텐츠 보이스", points: ["편안한 호흡과 안정된 발성", "마이크 환경에 어울리는 음량과 음성 에너지", "전문성과 친밀감을 함께 전달하는 목소리"], task: "카메라용 문장 발성" },
  { title: "발음과 자연스러운 대본 전달", points: ["취약 발음 및 어미 처리 개선", "뭉개지는 소리, 의미 단위와 말속도 조절", "읽는 말투에서 이야기하는 말투로 전환"], task: "30초 원고 전달 훈련" },
  { title: "숏폼 음성 표현", points: ["정보형·공감형 콘텐츠에 맞는 어조", "첫 문장, 핵심어 강조와 말의 리듬", "메시지를 남기는 마지막 문장 표현"], task: "같은 대본을 다양한 표현으로 촬영" },
  { title: "카메라 시선과 몸짓언어", points: ["렌즈 아이컨택과 시선 이탈 점검", "세로형 상반신 프레임에 맞는 손동작", "표정과 자세의 자연스러운 전환"], task: "세로형 화면 촬영 및 피드백" },
  { title: "실전 릴스 스피치", points: ["실제 자신의 콘텐츠 대본으로 실전 말하기", "음성·언어·표현·몸짓언어 통합 훈련", "첫 영상과 마지막 영상 비교 및 개인별 피드백"], task: "최종 릴스 스피치 영상 촬영" },
];

const COMPARE = [
  { tag: "1주차", title: "현재 말하기 습관", items: ["대본을 읽는 듯한 말투", "단조로운 억양과 불분명한 발음", "흔들리는 시선과 어색한 손동작", "핵심이 묻히는 표현"] },
  { tag: "6주차", title: "훈련 후 목표", items: ["시청자에게 이야기하듯 자연스럽게", "명료한 발음과 생동감 있는 음성", "렌즈를 향한 안정적인 시선", "핵심이 선명하게 남는 표현"] },
];

const PROFILE = [
  "공영방송 아나운서 출신",
  "유튜브 앤써윤 누적 조회수 100만 돌파",
  "4,000명 이상 스피치·면접 코칭 경험",
  "세움스피치 대표 · 『우아한 대화법』 저자",
];

const DEMOS = [
  { tab: "정보형 콘텐츠", title: "정보를 명확하게 전달하기", open: "긴장하면 말이 빨라지나요?", core: "천천히 말하는 것보다 상황에 맞게 속도를 조절하는 것이 중요합니다.", end: "핵심 문장 앞에 잠깐의 여유를 만들어 보세요." },
  { tab: "공감형 콘텐츠", title: "공감과 몰입을 만드는 표현", open: "말하기 전에 머릿속이 하얘진 적 있으신가요?", core: "완벽하게 말하려는 마음이 오히려 첫 문장을 어렵게 만들 때가 있습니다.", end: "오늘은 한 문장으로 시작해 보세요." },
  { tab: "전문성 콘텐츠", title: "전문성을 신뢰로 전달하기", open: "많은 정보를 한 번에 말할수록 전문적으로 보일까요?", core: "상대가 이해할 수 있는 순서로 핵심을 전달하는 것이 더 중요합니다.", end: "전문성은 어려운 말이 아니라 명확한 설명에서 드러납니다." },
];

const FAQS = [
  { q: "릴스나 유튜브를 시작한 적이 없어도 수강할 수 있나요?", a: "네. 촬영 경험이 없는 분도 첫 촬영부터 시작해 목소리, 표현, 시선과 자세를 단계적으로 훈련합니다." },
  { q: "영상 대본 작성이나 편집까지 해주는 과정인가요?", a: "본 과정은 카메라 앞에서 자연스럽고 매력적으로 말하는 표현 훈련에 집중합니다. 실제 대본을 활용해 전달 방식을 훈련하지만 영상 편집이나 채널 운영 대행은 포함하지 않습니다." },
  { q: "김지윤 대표에게 직접 수업을 받는 과정인가요?", a: "세움스피치의 교육 방법론을 바탕으로 전·현직 아나운서 출신 전문 강사진이 교육합니다. 담당 강사 및 일정은 상담 시 확인할 수 있습니다." },
  { q: "조회수나 구독자 증가도 보장되나요?", a: "조회수나 구독자 수는 콘텐츠 기획, 플랫폼, 업로드 빈도 등 다양한 요인의 영향을 받습니다. 본 과정은 영상 속 말하기와 전달력 개선에 집중하며 수치 결과를 보장하지 않습니다." },
  { q: "수강 기간과 수강료는 어떻게 되나요?", a: "6주 과정이며, 개인별 교육 목적과 일정에 따른 세부 진행 방식 및 수강료는 상담을 통해 안내합니다." },
];

const GUIDE = [
  ["교육 기간", "6주"],
  ["교육 대상", "CEO · 전문직 · 사업가 · 크리에이터 · 직장인"],
  ["교육 내용", "콘텐츠 보이스 · 언어 전달력 · 숏폼 표현력 · 몸짓언어"],
  ["담당 강사", "세움스피치 전문 강사진"],
  ["일정 및 수강료", "상담 후 안내"],
];

const GOALS = ["릴스·쇼츠 콘텐츠", "유튜브 콘텐츠", "퍼스널 브랜딩", "기타"];
const EMPTY = { name: "", tel: "", job: "", goal: GOALS[0], content: "", agree: false };

// 상담 신청 칸 — 상담 문의 페이지(/consult)와 같은 방식으로 접수
function ConsultForm() {
  const [form, setForm] = useState(EMPTY);
  const [branch, setBranch] = useState(null);
  const [sending, setSending] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  useEffect(() => {
    supabase.from("branches").select("id").eq("show_on_site", true).order("sort_order").then(({ data }) => {
      if (data?.length === 1) setBranch(data[0].id);
    });
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.tel.trim()) return alert("성함과 연락처를 입력해 주세요.");
    if (!form.agree) return alert("개인정보 수집·이용에 동의해 주세요.");

    setSending(true);
    const { error } = await supabase.from("inquiries").insert({
      kind: "consult",
      branch_id: branch,
      name: form.name.trim(),
      phone: form.tel.trim(),
      channel: "web",
      message:
        `[관심과정: 릴스 스피치]\n[직업·분야: ${form.job || "미입력"}]\n[교육 목적: ${form.goal}]` +
        (form.content ? `\n${form.content}` : ""),
    });
    setSending(false);

    if (error) {
      console.error("inquiries insert error:", error);
      return alert("접수 중 오류가 발생했습니다.\n" + (error.message || ""));
    }
    alert("상담 신청이 접수되었습니다.\n빠른 시일 내에 연락드리겠습니다. 감사합니다!");
    setForm(EMPTY);
  };

  const box = "mt-1.5 block w-full border border-[#d6dce3] bg-white px-3.5 py-3 text-base text-ink outline-none focus:border-gold";
  const label = "block text-sm font-semibold text-seum-navy";

  return (
    <form onSubmit={submit} className="border border-[#e5e2da] bg-ivory p-6 md:p-8">
      <h3 className="mb-5 text-2xl font-bold tracking-[-0.03em] text-seum-navy">릴스 스피치 수강 상담</h3>
      <div className="grid gap-4">
        <label className={label}>성함 (필수)<input value={form.name} onChange={set("name")} placeholder="성함을 입력해 주세요." className={box} /></label>
        <label className={label}>연락처 (필수)<input type="tel" value={form.tel} onChange={set("tel")} placeholder="010-0000-0000" className={box} /></label>
        <label className={label}>직업·분야<input value={form.job} onChange={set("job")} placeholder="예: 전문직, CEO, 크리에이터" className={box} /></label>
        <label className={label}>교육 목적
          <select value={form.goal} onChange={set("goal")} className={box}>
            {GOALS.map((g) => <option key={g}>{g}</option>)}
          </select>
        </label>
        <label className={label}>어려움을 느끼는 부분<textarea rows={3} value={form.content} onChange={set("content")} placeholder="개선하고 싶은 부분을 알려주세요." className={box} /></label>
        <label className="flex cursor-pointer items-start gap-2 text-sm text-[#5e6a79]">
          <input type="checkbox" checked={form.agree} onChange={set("agree")} className="mt-1 h-4 w-4 accent-gold-dark" />
          <span>
            개인정보 수집 및 이용에 동의합니다. (필수)<br />
            <span className="text-[13px] text-[#687282]">수집 항목: 이름, 연락처, 직업·분야 · 이용 목적: 상담 안내 · 보유 기간: 상담 완료 후 파기</span>
          </span>
        </label>
      </div>
      <button type="submit" disabled={sending} className="mt-6 w-full bg-seum-navy py-4 text-base font-bold text-white transition hover:bg-deep disabled:opacity-60">
        {sending ? "접수 중..." : "상담 신청하기"}
      </button>
    </form>
  );
}

export default function ReelsSpeech() {
  const [demo, setDemo] = useState(0);
  const d = DEMOS[demo];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="break-keep bg-white">
      {/* 첫 화면 */}
      <section className="overflow-hidden bg-gradient-to-br from-seum-navy to-deep text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-14 md:grid-cols-[1.3fr_.7fr] md:py-16">
          <div>
            <p className="mb-4 text-sm font-semibold text-gold">릴스 스피치 · 6주 프리미엄 과정</p>
            <h1 className="text-[34px] font-bold leading-[1.28] tracking-[-0.05em] md:text-[58px]">
              좋은 콘텐츠를 넘어,<br />기억에 남는 사람으로.
            </h1>
            <p className="mt-6 text-lg font-semibold leading-relaxed md:text-[22px]">
              전문성은 이미 충분합니다.<br />이제 당신을 알려야 할 때입니다.
            </p>
            <p className="mt-3 max-w-xl leading-relaxed text-slate-200 md:text-lg">
              릴스, 쇼츠, 유튜브, 퍼스널 브랜딩.<br />
              카메라 앞에서 전문성과 매력이 온전히 전달되는 6주 릴스 스피치 트레이닝.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn to="#curriculum">6주 커리큘럼 보기</Btn>
              <Btn to="#consult" outline light>수강 상담하기</Btn>
            </div>
          </div>

          <div className="mx-auto w-[230px] md:w-[270px]">
            <div className="relative aspect-[9/16] overflow-hidden !rounded-[26px] border-2 border-gold bg-deep shadow-2xl">
              <img src={PHOTO} alt="김지윤 대표" className="h-full w-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-deep/95" />
              <span className="absolute left-5 top-5 flex items-center gap-1.5 text-xs font-bold">
                <i className="h-2 w-2 !rounded-full bg-[#d86c67]" /> 촬영 중
              </span>
              <div className="absolute inset-x-5 bottom-6">
                <strong className="block text-[22px] leading-snug tracking-[-0.04em]">콘텐츠로 영향력을 만드는 말하기</strong>
                <small className="mt-2 block text-xs text-[#f4e4c9]">김지윤 대표 · 앤써윤</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 숫자 */}
      <section className="border-b border-[#e5e2da] bg-[#f3f0e8]">
        <div className="mx-auto grid max-w-6xl grid-cols-3 px-3 py-6 text-center md:px-6">
          {METRICS.map(([n, t], i) => (
            <div key={n} className={`px-2 ${i ? "border-l border-[#d9d5cb]" : ""}`}>
              <strong className="block text-base font-bold tracking-[-0.04em] text-seum-navy md:text-2xl">{n}</strong>
              <span className="text-xs text-[#687282] md:text-sm">{t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 고민 · 추천 대상 */}
      <Section tone="ivory">
        <Title
          title={"내용은 좋은데,\n왜 사람들은 내 영상에 집중하지 않을까요?"}
          sub="콘텐츠의 정보만큼 중요한 것은 그 정보를 전달하는 사람입니다."
        />
        <Panels items={PROBLEMS} cols={3} numbered={false} />
        <div className="mt-8 flex flex-col gap-4 bg-seum-navy p-6 text-white md:flex-row md:items-center md:gap-8 md:px-8">
          <h3 className="whitespace-nowrap text-lg font-bold">이런 분들께 추천합니다</h3>
          <div className="flex flex-wrap gap-2.5">
            {TARGETS.map((t) => <span key={t} className="border border-white/30 px-3.5 py-1.5 text-sm text-slate-100">{t}</span>)}
          </div>
        </div>
      </Section>

      {/* 숏폼 말하기 · 핵심 역량 */}
      <Section>
        <div className="mb-16 grid items-center gap-8 md:grid-cols-2 md:gap-14">
          <Title
            left
            className="!mb-0"
            title={"짧은 영상일수록,\n말하는 방식은 더 중요합니다."}
            sub="첫 문장에서 시선을 붙잡고, 핵심 메시지를 명확하게 전달하며, 마지막에는 기억에 남는 인상을 만듭니다."
          />
          <div className="grid border border-[#d8cfbf] sm:grid-cols-3">
            {FLOW.map(([t, s], i) => (
              <div key={t} className={`p-6 ${i ? "border-t border-[#d8cfbf] sm:border-l sm:border-t-0" : ""}`}>
                <strong className="block text-xl font-bold tracking-[-0.03em] text-seum-navy">{t}</strong>
                <small className="mt-1.5 block text-sm text-[#687282]">{s}</small>
              </div>
            ))}
          </div>
        </div>
        <Title title="들리는 매력, 보이는 매력." sub="릴스 스피치의 네 가지 핵심 역량을 훈련합니다." />
        <Panels items={SKILLS} cols={4} />
      </Section>

      {/* 커리큘럼 */}
      <Section tone="ivory" id="curriculum">
        <Title left title="릴스 스피치 6주 전문 커리큘럼" sub="주차를 누르면 핵심 역량과 실전 과제를 볼 수 있습니다." />
        <div className="border-t-2 border-seum-navy">
          {WEEKS.map((w, i) => (
            <details key={w.title} open={i === 0} className="group border-b border-[#dcd9d0] bg-white">
              <summary className="flex cursor-pointer list-none items-center gap-4 px-4 py-5 text-seum-navy md:gap-7 md:px-6 md:py-6 [&::-webkit-details-marker]:hidden">
                <span className="whitespace-nowrap text-sm font-bold text-gold-dark">{i + 1}주차</span>
                <h3 className="flex-1 text-lg font-bold tracking-[-0.03em] md:text-[22px]">{w.title}</h3>
                <span className="text-2xl leading-none transition group-open:rotate-45">+</span>
              </summary>
              <div className="grid gap-5 px-4 pb-6 md:grid-cols-[1.2fr_.7fr] md:pl-[100px] md:pr-6">
                <ul className="list-disc space-y-1.5 pl-5 text-[#46586a]">
                  {w.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <div className="border-l-[3px] border-gold bg-ivory px-5 py-4">
                  <strong className="block text-[13px] text-gold-dark">실전 과제</strong>
                  <span className="mt-1 block font-bold text-seum-navy">{w.task}</span>
                </div>
              </div>
            </details>
          ))}
        </div>
      </Section>

      {/* 전후 비교 */}
      <Section tone="navy">
        <Title dark title={"첫 영상과 마지막 영상.\n달라진 나를 확인하세요."} sub="같은 대본, 같은 30초, 같은 촬영 조건으로 말하기의 변화를 확인합니다." />
        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
          {COMPARE.map((c, i) => (
            <div key={c.tag} className={`p-7 text-ink ${i ? "bg-gold-light" : "bg-white"}`}>
              <span className="text-sm font-bold text-gold-dark">{c.tag}</span>
              <h3 className="mb-4 mt-1 text-2xl font-bold tracking-[-0.03em] text-seum-navy">{c.title}</h3>
              <ul>{c.items.map((t) => <li key={t} className="border-t border-[#d0c8b6] py-2.5 text-[15px] text-[#4d5966]">{t}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-slate-300">교육 목표를 설명한 비교 예시입니다. 실제 개인별 변화는 다를 수 있습니다.</p>
      </Section>

      {/* 사례 */}
      <Section id="cases">
        <Title title="말하기가 전문성을 만났을 때" sub="김지윤 대표의 기존 방송 트레이닝 사례입니다." />
        <div className="grid gap-5 md:grid-cols-2">
          <article className="border border-[#dbd6c9] p-7 md:p-9">
            <h3 className="text-[26px] font-bold tracking-[-0.04em] text-seum-navy">공감모 대표</h3>
            <p className="mt-1 text-[15px] font-semibold text-gold-dark">유튜브 무모랜드</p>
            <p className="mt-4 text-[#556473]">MBC 『아무튼 출근!』 등 다수 방송 트레이닝</p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {[["3천 → 1만+", "유튜브 구독자"], ["1인 → 12명", "기업 규모의 변화"]].map(([n, t]) => (
                <div key={n} className="border-t-2 border-gold pt-4">
                  <strong className="block text-xl font-bold tracking-[-0.05em] text-seum-navy md:text-[28px]">{n}</strong>
                  <span className="mt-1 block text-[13px] text-[#687282]">{t}</span>
                </div>
              ))}
            </div>
          </article>
          <article className="flex flex-col border border-[#dbd6c9] p-7 md:p-9">
            <h3 className="text-[26px] font-bold tracking-[-0.04em] text-seum-navy">함인경 변호사</h3>
            <p className="mt-1 text-[15px] font-semibold text-gold-dark">전문직 방송 트레이닝</p>
            <p className="mt-4 text-[#556473]">김지윤 대표의 방송 트레이닝 이후</p>
            <strong className="mt-6 block bg-seum-navy p-6 text-[22px] font-bold tracking-[-0.03em] text-white">시사 프로그램 앵커 발탁</strong>
          </article>
        </div>
        <p className="mt-5 text-[13px] leading-relaxed text-[#687282]">
          기존 방송 트레이닝 사례와 이후 활동 이력으로, 6주 릴스 스피치 과정 수료 결과를 의미하지 않습니다. 구독자·기업 성장 및 방송 활동은 여러 요인의 영향을 받습니다.
        </p>
      </Section>

      {/* 강사 */}
      <Section tone="ivory">
        <Title left title="방송 실무 경험을 바탕으로 한 교육" sub="전·현직 아나운서 출신 세움스피치 전문 강사진과 함께합니다." />
        <div className="grid border border-[#e5e2da] bg-white md:grid-cols-[260px_1fr]">
          <img src={PHOTO} alt="김지윤 대표" className="h-80 w-full bg-[#8d97b0] object-contain object-bottom md:h-full md:object-cover md:object-top" />
          <div className="self-center p-7 md:p-10">
            <h3 className="text-[27px] font-bold tracking-[-0.04em] text-seum-navy">김지윤 대표 · 앤써윤</h3>
            <p className="mt-2 text-[#687282]">세움스피치의 방송·콘텐츠 말하기 교육 방법론.</p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-[#46586a]">
              {PROFILE.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      {/* 콘텐츠 유형별 예시 */}
      <Section>
        <Title left title="실제로 촬영할 콘텐츠로 훈련합니다." sub="콘텐츠 유형별 말하기 표현을 비교해 보세요. 아래 원고는 교육용 예시입니다." />
        <div className="grid items-start gap-4 md:grid-cols-[300px_1fr] md:gap-8">
          <div className="grid grid-cols-3 gap-2 md:grid-cols-1 md:gap-2.5">
            {DEMOS.map((t, i) => (
              <button
                key={t.tab}
                type="button"
                aria-pressed={demo === i}
                onClick={() => setDemo(i)}
                className={`border px-2 py-4 text-sm font-bold transition md:px-5 md:text-left md:text-base ${
                  demo === i ? "border-seum-navy bg-seum-navy text-white" : "border-[#e5e2da] bg-white text-seum-navy hover:border-gold"
                }`}
              >
                {t.tab}
              </button>
            ))}
          </div>
          <div className="border border-[#e5e2da] p-6 md:min-h-[260px] md:p-8" aria-live="polite">
            <h3 className="mb-4 text-2xl font-bold tracking-[-0.03em] text-seum-navy">{d.title}</h3>
            {[["첫 문장", d.open], ["핵심 표현", d.core], ["마무리", d.end]].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[72px_1fr] gap-3 border-t border-[#e5e2da] py-3.5">
                <b className="text-sm leading-6 text-gold-dark">{k}</b>
                <span>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 자주 묻는 질문 */}
      <Section tone="ivory" id="faq">
        <Title title="자주 묻는 질문" />
        <Faq items={FAQS} />
      </Section>

      {/* 상담 */}
      <Section id="consult">
        <Title left title="카메라 앞에서도, 당신답게." sub="전문성과 매력을 콘텐츠에 담는 6주. 세움스피치와 함께 시작하세요." />
        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          <dl className="self-start border-t-2 border-seum-navy">
            {GUIDE.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[104px_1fr] gap-3 border-b border-[#e5e2da] py-5">
                <dt className="font-bold text-seum-navy">{k}</dt>
                <dd className="text-[#586878]">{v}</dd>
              </div>
            ))}
          </dl>
          <ConsultForm />
        </div>
      </Section>
    </div>
  );
}