// src/pages/teacher/TeacherStudentsTab.jsx
// 선생님 — 내 학생
//
// 내가 담당하는 학생만 보인다.
//   · 1:1 수업  : enrollments.teacher_id = 나
//   · 단체반    : 반(courses.teacher_id)의 담당이 나
// 보이는 정보 : 연락처 · 수강 과정·잔여 횟수 · 결제(완납/미납) · 면접 분야 · 지원 대학·학과
// 보기만 하는 화면이다. 정보 수정·결제 등록은 원장 화면(학생 관리)에서 한다.

import { useEffect, useMemo, useState } from "react";
import { supabase } from "../../lib/supabase";
import { getCategory } from "../../lib/interviewConfig";

const fmtDate = (ts) => {
  if (!ts) return "-";
  const d = new Date(ts);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
};

const STATUS_TABS = [
  { key: "all", label: "전체" },
  { key: "active", label: "수강중" },
  { key: "done", label: "완료" },
];

export default function TeacherStudentsTab({ teacherId }) {
  const [loading, setLoading] = useState(true);
  const [students, setStudents] = useState([]); // [{ profile, enrolls: [] }]
  const [payMap, setPayMap] = useState({}); // student_id -> [payments]
  const [assignMap, setAssignMap] = useState({}); // student_id -> { category_key, sub_key }
  const [picksMap, setPicksMap] = useState({}); // student_id -> [picks]
  const [statusTab, setStatusTab] = useState("active");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(null); // 펼쳐 본 학생 id

  useEffect(() => {
    if (!teacherId) return;
    (async () => {
      setLoading(true);

      // 1) 내가 담당인 단체반
      const { data: myCourses } = await supabase.from("courses").select("id").eq("teacher_id", teacherId);
      const myCourseIds = (myCourses ?? []).map((c) => c.id);

      // 2) 내 학생의 수강 — 1:1 담당 + 내 단체반
      const sel = "id, student_id, course_id, teacher_id, status, total_sessions, remaining_sessions, expires_at, created_at, courses(title, type, price)";
      const reqs = [supabase.from("enrollments").select(sel).eq("teacher_id", teacherId)];
      if (myCourseIds.length) reqs.push(supabase.from("enrollments").select(sel).in("course_id", myCourseIds));
      const res = await Promise.all(reqs);
      const enrById = {};
      res.forEach((r) => (r.data ?? []).forEach((e) => (enrById[e.id] = e)));
      const enrolls = Object.values(enrById);

      const ids = [...new Set(enrolls.map((e) => e.student_id))];
      if (!ids.length) {
        setStudents([]);
        setLoading(false);
        return;
      }

      // 3) 학생 정보 · 결제 · 면접 분야 · 지원 대학
      const [pr, pay, ia, picks] = await Promise.all([
        supabase.from("profiles").select("id, name, phone, email, created_at").in("id", ids),
        supabase.from("payments").select("student_id, enrollment_id, amount, refund_amount, status").in("student_id", ids).eq("status", "paid"),
        supabase.from("interview_assignments").select("student_id, category_key, sub_key").in("student_id", ids),
        supabase.from("student_univ_picks").select("student_id, univ, major, admission").in("student_id", ids),
      ]);

      const group = (rows) => {
        const m = {};
        (rows ?? []).forEach((r) => (m[r.student_id] = m[r.student_id] || []).push(r));
        return m;
      };
      const enrBy = group(enrolls);
      const ia2 = {};
      (ia.data ?? []).forEach((a) => (ia2[a.student_id] = a));

      setStudents(
        (pr.data ?? [])
          .map((p) => ({ profile: p, enrolls: enrBy[p.id] ?? [] }))
          .sort((a, b) => (a.profile.name || "").localeCompare(b.profile.name || ""))
      );
      setPayMap(group(pay.data));
      setAssignMap(ia2);
      setPicksMap(group(picks.data));
      setLoading(false);
    })();
  }, [teacherId]);

  const isActive = (s) => s.enrolls.some((e) => e.status === "active" && (e.remaining_sessions ?? 0) > 0);

  // 결제 상태 — 원장 화면(학생 관리)과 같은 계산: 수업 가격 기준으로 몇 회분 냈는지
  const payStatus = (s) => {
    if (!s.enrolls.length) return null;
    const pays = payMap[s.profile.id] ?? [];
    let total = 0;
    let paid = 0;
    for (const e of s.enrolls) {
      const isOne = e.courses?.type === "oneonone";
      const price = e.courses?.price ?? 0;
      if (!price) return null;
      total += isOne ? e.total_sessions ?? 0 : 1;
      const sum = pays
        .filter((p) => p.enrollment_id === e.id)
        .reduce((acc, p) => acc + (p.amount ?? 0) - (p.refund_amount ?? 0), 0);
      paid += Math.round(sum / price);
    }
    const left = total - paid;
    return left <= 0 ? { label: "완납", done: true } : { label: `${left}회 미납`, done: false };
  };

  const fieldLabel = (sid) => {
    const a = assignMap[sid];
    const cat = a && getCategory(a.category_key);
    if (!cat) return "-";
    const sub = cat.subs?.find((x) => x.key === a.sub_key)?.label;
    return sub ? `${cat.label}·${sub}` : cat.label;
  };

  const list = useMemo(() => {
    const q = search.trim().toLowerCase();
    return students.filter((s) => {
      if (statusTab === "active" && !isActive(s)) return false;
      if (statusTab === "done" && isActive(s)) return false;
      if (q && !((s.profile.name || "").toLowerCase().includes(q) || (s.profile.phone || "").includes(q))) return false;
      return true;
    });
    // eslint-disable-next-line
  }, [students, statusTab, search]);

  if (loading) return <p className="text-slate-400">불러오는 중...</p>;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {STATUS_TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setStatusTab(t.key)}
            className={`px-3.5 py-1.5 text-sm font-medium ${
              statusTab === t.key ? "bg-seum-navy text-white" : "border border-slate-300 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {t.label}
          </button>
        ))}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="이름·연락처 검색"
          className="ml-auto w-full border border-slate-300 px-3 py-1.5 text-sm sm:w-56"
        />
      </div>

      <p className="mb-3 text-sm text-slate-500">
        내 담당 학생 <b className="text-seum-navy">{list.length}</b>명
      </p>

      {list.length === 0 ? (
        <p className="border border-dashed border-slate-300 py-12 text-center text-sm text-slate-400">
          {students.length === 0 ? "아직 담당 학생이 없습니다. 원장님이 학생 배정에서 담당을 정하면 여기에 나타납니다." : "조건에 맞는 학생이 없습니다."}
        </p>
      ) : (
        <div className="space-y-2">
          {list.map((s) => {
            const p = s.profile;
            const pay = payStatus(s);
            const picks = picksMap[p.id] ?? [];
            const opened = open === p.id;
            return (
              <div key={p.id} className="border border-slate-200 bg-white">
                <button
                  onClick={() => setOpen(opened ? null : p.id)}
                  className="flex w-full flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 text-left hover:bg-slate-50"
                >
                  <span className="font-bold text-slate-800">{p.name}</span>
                  <span className="text-sm text-slate-500">{p.phone || "-"}</span>
                  <span className="text-sm text-slate-600">{fieldLabel(p.id)}</span>
                  {pay && (
                    <span className={`text-xs font-bold ${pay.done ? "text-emerald-600" : "text-red-500"}`}>{pay.label}</span>
                  )}
                  <span className={`ml-auto text-xs ${isActive(s) ? "text-seum-navy" : "text-slate-400"}`}>
                    {isActive(s) ? "수강중" : "완료"} {opened ? "▲" : "▼"}
                  </span>
                </button>

                {opened && (
                  <div className="grid gap-4 border-t border-slate-100 bg-slate-50 px-4 py-4 text-sm md:grid-cols-2">
                    <div>
                      <p className="mb-1.5 text-xs font-bold text-slate-500">연락처</p>
                      <p>
                        {p.phone ? (
                          <a href={`tel:${p.phone}`} className="font-medium text-seum-navy underline underline-offset-2">{p.phone}</a>
                        ) : "-"}
                      </p>
                      <p className="mt-1 text-slate-500">{p.email || ""}</p>
                      <p className="mt-1 text-xs text-slate-400">가입일 {fmtDate(p.created_at)}</p>
                    </div>

                    <div>
                      <p className="mb-1.5 text-xs font-bold text-slate-500">면접 분야 · 지원 정보</p>
                      <p className="font-medium text-slate-700">{fieldLabel(p.id)}</p>
                      {picks.length > 0 ? (
                        <ul className="mt-1 space-y-0.5 text-slate-600">
                          {picks.map((k, i) => (
                            <li key={i}>
                              {k.univ} {k.major}
                              {k.admission && <span className="text-slate-400"> · {k.admission}</span>}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-1 text-slate-400">지원 대학·학과 없음</p>
                      )}
                    </div>

                    <div className="md:col-span-2">
                      <p className="mb-1.5 text-xs font-bold text-slate-500">수강 과정 · 잔여 횟수</p>
                      <div className="space-y-1">
                        {s.enrolls.map((e) => (
                          <div key={e.id} className="flex flex-wrap items-center justify-between gap-2 border border-slate-200 bg-white px-3 py-2">
                            <span className="font-medium text-slate-700">{e.courses?.title ?? "수강"}</span>
                            <span className="text-slate-600">
                              잔여 <b className="text-seum-navy">{e.remaining_sessions ?? 0}</b> / {e.total_sessions ?? 0}회
                              {e.expires_at && <span className="ml-2 text-xs text-slate-400">~{fmtDate(e.expires_at)}</span>}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <p className="mb-1.5 text-xs font-bold text-slate-500">결제</p>
                      <p className={pay ? (pay.done ? "font-bold text-emerald-600" : "font-bold text-red-500") : "text-slate-400"}>
                        {pay ? pay.label : "수업 가격이 없어 계산할 수 없습니다"}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}