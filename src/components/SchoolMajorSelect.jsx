import { useEffect, useMemo, useState } from "react";

/**
 * 편입 기출: 학교 → 학과 선택 (학생 화면·선생님 화면 공용)
 *
 * interview_questions_v2 의 series_label 을 학교와 학과로 나눠서 보여준다.
 *   "강서대 간호학과"                       → 강서대 / 간호학과
 *   "[일반편입 면접] 충남대학교 간호학과"   → 충남대 / 간호학과 (구분: 일반편입)
 * 새 학교를 넣을 때 series_label 을 "학교 학과" 형식으로 적으면 목록에 자동으로 생긴다.
 *
 * items: [{ key: series_key, label: series_label, count: 문항 수 }]
 */
const NOISE = /^(일반편입|학사편입|편입학?|면접|기출|기출문제|예상질문|질문|문제)$/;

export function splitSchoolLabel(label) {
  const text = String(label ?? "").trim();
  const kind = text.match(/일반\s*편입|학사\s*편입/)?.[0].replace(/\s/g, "") ?? "";
  const words = text
    .replace(/\[[^\]]*\]/g, " ")              // [일반편입 면접] 같은 머리말은 뺀다
    .replace(/(대학교)(?=[가-힣])/g, "$1 ")     // "충남대학교간호학과" 처럼 붙여 쓴 경우
    .split(/[\s·|/]+/)
    .filter((w) => w && !NOISE.test(w));
  if (words.length === 0) return { school: text || "기타", major: "전체", kind };

  const found = words.findIndex((w) => /(대|대학교)(\([^)]*\))?$/.test(w));
  const at = found === -1 ? 0 : found;
  const school = words[at]
    .replace(/대학교(?=$|\()/, "대")
    .replace(/여자대(?=$|\()/, "여대");
  const major = words.filter((_, i) => i !== at).join(" ") || "전체";
  return { school, major, kind };
}

const byKo = (a, b) => a.localeCompare(b, "ko");

export default function SchoolMajorSelect({ items, value, onChange, loading = false }) {
  const [school, setSchool] = useState("");

  const list = useMemo(
    () => items.map((it) => ({ ...it, ...splitSchoolLabel(it.label) })),
    [items]
  );
  const schools = useMemo(() => [...new Set(list.map((x) => x.school))].sort(byKo), [list]);
  const inSchool = list.filter((x) => x.school === school);
  // 같은 학과가 일반편입·학사편입으로 나뉘어 있을 때만 구분을 붙인다
  const majors = inSchool
    .map((x) => ({
      ...x,
      name: x.kind && inSchool.filter((y) => y.major === x.major).length > 1 ? `${x.major} · ${x.kind}` : x.major,
    }))
    .sort((a, b) => byKo(a.name, b.name));

  // 이미 골라진 학과가 있으면 학교 칸도 맞춘다
  useEffect(() => {
    const cur = list.find((x) => x.key === value);
    if (cur) setSchool(cur.school);
  }, [value, list]);

  const selectCls =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-seum-blue disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <label className="block">
        <span className="mb-1 block text-xs font-bold text-slate-500">학교</span>
        <select
          value={school}
          disabled={loading}
          onChange={(e) => { setSchool(e.target.value); onChange(null); }}
          className={selectCls}
        >
          <option value="">{loading ? "불러오는 중..." : `학교를 선택하세요 (${schools.length})`}</option>
          {schools.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </label>

      <label className="block">
        <span className="mb-1 block text-xs font-bold text-slate-500">학과</span>
        <select
          value={value ?? ""}
          disabled={!school}
          onChange={(e) => onChange(e.target.value || null)}
          className={selectCls}
        >
          <option value="">{school ? `학과를 선택하세요 (${majors.length})` : "학교 먼저 선택"}</option>
          {majors.map((m) => (
            <option key={m.key} value={m.key}>{m.name} ({m.count}문항)</option>
          ))}
        </select>
      </label>
    </div>
  );
}