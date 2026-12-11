import { useEffect, useState } from "react";
import { ABOUT } from "../config";
import { supabase } from "../lib/supabase";

const ICONS = [
  (p) => (<svg viewBox="0 0 24 24" fill="none" {...p}><rect x="5" y="3" width="14" height="18" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>),
  (p) => (<svg viewBox="0 0 24 24" fill="none" {...p}><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.6" /><path d="M5 20a7 7 0 0114 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>),
  (p) => (<svg viewBox="0 0 24 24" fill="none" {...p}><circle cx="7" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.6" /><circle cx="17" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.6" /><path d="M2.5 19a4.5 4.5 0 019 0M12.5 19a4.5 4.5 0 019 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>),
  (p) => (<svg viewBox="0 0 24 24" fill="none" {...p}><rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M8 12.5l2.5 2.5L16 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>),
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
    <div className="bg-white pt-16">
      <div className="border-b border-slate-100 bg-slate-50 py-12 text-center">
        <h1 className="mt-2 text-3xl font-extrabold text-slate-800">아카데미 소개</h1>
      </div>

      <section className="py-20">
        <div className="mx-auto grid max-w-5xl items-start gap-12 px-6 md:grid-cols-2">
          <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl bg-white md:sticky md:top-40">
            <img
              src={principalImg || ABOUT.principalImg}
              alt="세움스피치 원장 김지윤"
              className="block h-auto w-full object-contain"
            />
          </div>
          <div>
            <h2 className="text-3xl font-extrabold tracking-[0.15em] text-slate-800">{ABOUT.motto}</h2>
            <p className="mt-2 text-sm font-medium tracking-widest text-slate-400">{ABOUT.mottoKo}</p>
            <p className="mb-8 mt-5 border-l-4 border-seum-blue pl-4 text-[17px] font-semibold leading-relaxed text-seum-navy">
              {ABOUT.mottoMeaning[0]}
              <br />
              {ABOUT.mottoMeaning[1]}
            </p>
            <div className="space-y-4 text-[15px] leading-relaxed text-slate-600">
              {ABOUT.greeting.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <p className="mt-8 text-lg font-bold text-seum-navy">{ABOUT.closing}</p>
            <p className="mt-2 text-sm font-semibold text-slate-500">{ABOUT.sign}</p>
          </div>
        </div>
      </section>

      <section className="bg-seum-navy py-24 text-center">
        <div className="mx-auto max-w-3xl px-6 text-white">
          <p className="text-xl font-medium leading-relaxed md:text-2xl">
            “말을 잘 못해서 고민이신가요?<br />
            스피치가 어려운 게 아니라<br />
            그동안 스피치를 제대로 배울 기회가 없었던 것입니다.”
          </p>
          <p className="mt-6 text-sm text-sky-200">- 세움스피치 -</p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-center text-2xl font-bold text-slate-800 md:text-3xl">
            세움스피치가 드리는 <span className="text-seum-blue">약속</span>
          </h2>
          <p className="mb-14 mt-3 text-center text-slate-500">{ABOUT.promisesSub}</p>
          <div className="divide-y divide-slate-100">
            {ABOUT.promises.map((p, i) => {
              return (
                <div key={i} className="flex items-start gap-6 py-8">
                  <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-slate-50 text-xl font-extrabold text-seum-blue">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-bold text-slate-800">{p.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-500">{p.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}