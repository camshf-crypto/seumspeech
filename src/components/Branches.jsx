import { BRANCHES } from "../config";
import { Img } from "./common";
import { useSiteImages } from "../lib/useSiteImage";

// 콘텐츠 관리(site_images)에서 올린 지점 사진을 BRANCHES 순서대로 쓴다.
// 첫 번째 지점(마곡점) → room1, 두 번째 지점(루원시티점) → room2
const ROOM_SLOTS = ["room1", "room2"];

export default function Branches() {
  const { img } = useSiteImages();

  return (
    <section className="bg-ivory py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-12 text-center text-[26px] font-bold tracking-[-0.03em] text-ink md:text-[38px]">
          <span className="text-gold-dark">세움스피치</span>에서 만나요
        </h2>

        <div className={`mx-auto grid gap-6 ${BRANCHES.length > 1 ? "max-w-3xl sm:grid-cols-2" : "max-w-xl"}`}>
          {BRANCHES.map((b, idx) => {
            // 콘텐츠 관리에서 올린 사진이 우선, 없을 때만 config.js 값을 쓴다
            const src = img(ROOM_SLOTS[idx], "") || b.img;

            return (
              <div key={b.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                {/* object-cover: 카드 폭을 꽉 채운다. 비율이 안 맞는 부분은 가운데 기준으로 잘림 */}
                <Img
                  src={src}
                  alt={b.name}
                  label={`${b.name} 사진`}
                  className="h-48 w-full bg-slate-100 object-cover"
                />

                <iframe
                  title={`${b.name} 지도`}
                  className="h-44 w-full border-0"
                  loading="lazy"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(b.mapQuery || b.addr || b.name)}&output=embed`}
                />

                <div className="p-5">
                  <h3 className="mb-2 text-lg font-bold text-ink">{b.name}</h3>
                  <p className="mb-1 flex items-start gap-2 text-sm text-slate-500">
                    <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold-dark" fill="none">
                      <path d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z" stroke="currentColor" strokeWidth="1.6" />
                      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                    {b.addr}
                  </p>
                  <p className="flex items-center gap-2 text-sm text-slate-500">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 flex-shrink-0 text-gold-dark" fill="none">
                      <path d="M6.5 4h3l1.5 4-2 1.5a12 12 0 005.5 5.5l1.5-2 4 1.5v3a2 2 0 01-2.2 2A16 16 0 014.5 6.2 2 2 0 016.5 4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                    </svg>
                    {b.tel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}