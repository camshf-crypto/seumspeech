import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { MOCK_PAGES } from "../mockup/pages";
import { supabase } from "../lib/supabase";

/**
 * 리뉴얼 시안(v24) 디자인 그대로 보여 주는 페이지
 *   글 : src/mockup/pages.js  (과정별 html)
 *   색·모양 : src/index.css 맨 아래 ".seum-mock" 부분
 * pageKey 예) "speech-basic", "diagnosis", "ceo" …
 */
export default function MockupPage({ pageKey }) {
  const page = MOCK_PAGES[pageKey];
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    window.scrollTo(0, 0);

    // 링크: 페이지 안 이동(#…)은 부드럽게 스크롤, 사이트 주소(/…)는 화면 전환
    const onClick = (e) => {
      const a = e.target.closest("a");
      if (!a || !el.contains(a)) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("#")) {
        e.preventDefault();
        el.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (href.startsWith("/")) {
        e.preventDefault();
        navigate(href);
      }
    };
    el.addEventListener("click", onClick);

    // 말하기 유형 카드 (체질진단) — 누르면 아래 설명이 바뀜
    const types = [...el.querySelectorAll(".type")];
    const typeResult = el.querySelector("#typeResult");
    types.forEach((b) =>
      b.addEventListener("click", () => {
        types.forEach((x) => x.setAttribute("aria-pressed", "false"));
        b.setAttribute("aria-pressed", "true");
        if (typeResult) typeResult.textContent = b.dataset.desc || "";
      })
    );

    // CEO·리더십 트랙 선택
    const tracks = [...el.querySelectorAll(".track")];
    tracks.forEach((b) =>
      b.addEventListener("click", () => {
        tracks.forEach((x) => x.setAttribute("aria-pressed", "false"));
        b.setAttribute("aria-pressed", "true");
        const t = el.querySelector("#exTrackTitle");
        const d = el.querySelector("#exTrackDetail");
        if (t) t.textContent = b.dataset.title || "";
        if (d) d.textContent = b.dataset.detail || "";
      })
    );

    // 대표원장 사진 — 콘텐츠 관리(site_images)의 principalImg 사진을 쓴다
    const imgs = el.querySelectorAll("img[data-principal]");
    if (imgs.length) {
      supabase
        .from("site_images")
        .select("image_url")
        .eq("slot", "principalImg")
        .maybeSingle()
        .then(({ data }) => {
          const url = data?.image_url || "/images/principal.jpg";
          imgs.forEach((i) => (i.src = url));
        });
    }

    return () => el.removeEventListener("click", onClick);
  }, [pageKey, navigate]);

  if (!page) return <div className="py-32 text-center text-slate-500">준비 중인 과정입니다.</div>;

  return <div className="seum-mock" id={page.id} ref={ref} dangerouslySetInnerHTML={{ __html: page.html }} />;
}
