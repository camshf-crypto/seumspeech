import { useEffect, useRef, useState } from "react";
import { supabase } from "../../lib/supabase";
import DebateSession from "./DebateSession";
import UnivQuestionPicker from "./UnivQuestionPicker";
import SchoolMajorSelect, { splitSchoolLabel } from "../../components/SchoolMajorSelect";
import GuideTour from "../../components/GuideTour";
import SpeechDrill from "./SpeechDrill";
import SpeechTraining from "./SpeechTraining";
import Simulation from "./Simulation";
import MajorQuestions from "./MajorQuestions";
import PtPractice from "./PtPractice";
import LiveMockRoom from "./LiveMockRoom";
import {
  getCategory,
  getSubLabel,
  getCategoryLabel,
  getSeries,
  getMaterials,
  getTabLabel,
  getSeriesLabel,
  getStudentTabs,
  getOpenTabKeys,
} from "../../lib/interviewConfig";

// 답변은 카테고리와 상관없이 이 테이블 한 곳에 모은다.
// (대입도 여기에 저장한다 — 선생님 화면이 이 테이블을 읽는다)
const ANSWER_TABLE = "interview_answers_v2";

// 한 문항당 연습 회차는 3차까지. 3차 뒤에 또 고치면 3차를 다시 쓴다.
const MAX_ROUND = 3;

// 스피치 훈련에 올릴 수 있는 탭
const SPEECH_TABS = ["insung", "saenggibu", "gichul"];

// 최종 완료를 누르려면 선생님 피드백이 먼저 있어야 하는지
//   false — 답변만 있으면 학생이 언제든 최종 완료할 수 있다
//   true  — 선생님 피드백을 받은 답변만 최종 완료할 수 있다
const NEED_FEEDBACK_TO_FINISH = false;

// 답변 칸은 글 길이에 맞춰 세로로 늘어난다 (스크롤 없이 전체가 보이게)
const autoGrow = (el) => {
  if (!el) return;
  el.style.height = "auto";
  el.style.height = `${el.scrollHeight + 2}px`;
};

// 선생님이 학생마다 따로 만드는 질문 탭
const PERSONAL_TAB = "saenggibu";

const AXES = [
  { key: "소통·공감", label: "소통 · 공감", re: /소통\s*[·ㆍ・]?\s*공감/ },
  { key: "헌신·열정", label: "헌신 · 열정", re: /헌신\s*[·ㆍ・]?\s*열정/ },
  { key: "창의·혁신", label: "창의 · 혁신", re: /창의\s*[·ㆍ・]?\s*혁신/ },
  { key: "윤리·책임", label: "윤리 · 책임", re: /윤리\s*[·ㆍ・]?\s*책임/ },
];

const GRADE_SCORE = { 상: 3, 중: 2, 하: 1 };

// 지역(sub_key) 구분 없이 함께 쓰는 문항
// - 공무원(gov)은 지역별로 문항을 따로 만들지 않고 전 지역이 같은 문항을 쓴다.
// - 그 외 카테고리는 기출·PT·토론만 공통.
const SHARED_CATEGORIES = ["gov"];
const SHARED_TABS = ["gichul", "pt", "debate"];
const isSharedContent = (categoryKey, tabKey) =>
  SHARED_CATEGORIES.includes(categoryKey) || SHARED_TABS.includes(tabKey);

// 지역별로 같은 문항이 복사돼 들어간 경우가 있다(공직관·기본인성).
// sub_key 필터를 풀면 같은 질문이 지역 수만큼 중복으로 보이므로,
// 질문 내용 기준으로 한 벌만 남긴다. 이미 답변이 달린 사본을 우선한다.
const dedupeByQuestion = (rows) => {
  const score = (r) =>
    r?._answer?.student_answer?.trim() ? 2 : r?._answer ? 1 : 0;
  const byText = new Map();
  rows.forEach((r) => {
    const key = (r.question ?? "").trim();
    const prev = byText.get(key);
    if (!prev || score(r) > score(prev)) byText.set(key, r);
  });
  return Array.from(byText.values());
};

// 저장(전달) 버튼을 실제로 눌렀는지 판단한다.
// 자동 임시저장은 answered_at 만 갱신하므로,
// submitted_at 이 answered_at 보다 앞서면 아직 전달 전이다.
const isSubmitted = (a, text) => {
  if (!a?.submitted_at || !text?.trim()) return false;
  if (text !== (a.student_answer ?? "")) return false;
  if (a.answered_at && new Date(a.submitted_at) < new Date(a.answered_at)) return false;
  return true;
};

const PRINT_CSS = `
@media print {
  body * { visibility: hidden !important; }
  #itv-print, #itv-print * { visibility: visible !important; }
  #itv-print {
    position: absolute !important;
    left: 0; top: 0; width: 100%;
  }
  .no-print { display: none !important; }
  .print-only { display: block !important; }
  .print-card {
    page-break-inside: avoid;
    break-inside: avoid;
    border: 1px solid #cbd5e1 !important;
    border-radius: 6px;
    background: #fff !important;
    padding: 10px 12px !important;
    margin-bottom: 10px;
  }
  .print-answer {
    white-space: pre-wrap;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    padding: 8px 10px;
    font-size: 12px;
    line-height: 1.7;
    min-height: 48px;
    color: #1e293b;
  }
  @page { margin: 14mm; }
}
.print-only { display: none; }
`;

// ───────────────────────────────────────────────
// 🎙 말로 답하기 — 마이크로 말하면 답변 칸에 글로 들어간다 (CLOVA stt-clova)
//   CSR 은 한 번에 60초까지만 받아서, 50초마다 잘라 차례대로 글로 바꿔 이어 붙인다.
//   글이 들어가면 기존 자동 저장이 그대로 돈다.
// ───────────────────────────────────────────────
const STT_CHUNK_MS = 50000;

async function sttClova(blob) {
  const { data: { session } } = await supabase.auth.getSession();
  const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/stt-clova`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${session?.access_token ?? import.meta.env.VITE_SUPABASE_ANON_KEY}`,
      "Content-Type": "application/octet-stream",
    },
    body: blob,
  });
  const raw = await res.text();
  let data = null;
  try { data = JSON.parse(raw); } catch (_) { /* 아래에서 원문 사용 */ }
  if (!res.ok || !data?.success) throw new Error(data?.error ?? `음성 인식 실패 (${res.status})`);
  return (data.text ?? "").trim();
}

function MicAnswerButton({ disabled, onText }) {
  const [state, setState] = useState("idle"); // idle | rec | busy
  const [sec, setSec] = useState(0);
  const streamRef = useRef(null);
  const recRef = useRef(null);
  const keepRef = useRef(false);
  const queueRef = useRef(Promise.resolve());
  const pendingRef = useRef(0);
  const cutRef = useRef(null);
  const tickRef = useRef(null);

  const cleanup = () => {
    window.clearTimeout(cutRef.current);
    window.clearInterval(tickRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  };
  useEffect(() => () => { keepRef.current = false; cleanup(); }, []);

  // 녹음 한 토막 시작 (50초 뒤 자동으로 잘라서 다음 토막 시작)
  const startChunk = () => {
    const mime = ["audio/webm", "audio/mp4", "audio/ogg"].find(
      (t) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported?.(t)
    );
    const rec = mime ? new MediaRecorder(streamRef.current, { mimeType: mime }) : new MediaRecorder(streamRef.current);
    const chunks = [];
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = () => {
      const blob = new Blob(chunks, { type: rec.mimeType || mime || "audio/webm" });
      if (keepRef.current) startChunk();
      if (blob.size < 2000) { if (!keepRef.current && pendingRef.current === 0) setState("idle"); return; }
      pendingRef.current += 1;
      // 토막 순서대로 글로 바꿔 붙인다
      queueRef.current = queueRef.current.then(async () => {
        try {
          const text = await sttClova(blob);
          if (text) onText(text);
        } catch (e) {
          alert("말로 답하기: " + e.message);
        } finally {
          pendingRef.current -= 1;
          if (!keepRef.current && pendingRef.current === 0) setState("idle");
        }
      });
    };
    rec.start();
    recRef.current = rec;
    cutRef.current = window.setTimeout(() => { if (rec.state === "recording") rec.stop(); }, STT_CHUNK_MS);
  };

  const start = async () => {
    try {
      streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch (_) {
      alert("마이크를 쓸 수 없어요. 주소창 왼쪽 자물쇠(아이폰은 aA) → 마이크 허용으로 바꿔 주세요.");
      return;
    }
    keepRef.current = true;
    setSec(0);
    tickRef.current = window.setInterval(() => setSec((s) => s + 1), 1000);
    setState("rec");
    startChunk();
  };

  const stop = () => {
    keepRef.current = false;
    window.clearTimeout(cutRef.current);
    window.clearInterval(tickRef.current);
    setState("busy");
    if (recRef.current?.state === "recording") recRef.current.stop();
    window.setTimeout(() => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }, 300);
  };

  if (state === "rec") {
    return (
      <button type="button" onClick={stop}
        className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700">
        <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
        녹음 중 {String(Math.floor(sec / 60)).padStart(2, "0")}:{String(sec % 60).padStart(2, "0")} · 멈추기
      </button>
    );
  }
  if (state === "busy") {
    return <span className="inline-flex items-center rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-500">글로 바꾸는 중…</span>;
  }
  return (
    <button type="button" onClick={start} disabled={disabled}
      className="inline-flex items-center gap-1 rounded-lg border border-seum-blue px-3 py-1.5 text-xs font-bold text-seum-blue hover:bg-blue-50 disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-300">
      🎙 말로 답하기
    </button>
  );
}

// 말로 한 내용을 기존 답변 뒤에 이어 붙인다
const appendSpoken = (setAnswers, id) => (text) =>
  setAnswers((p) => {
    const cur = (p[id] ?? "").trimEnd();
    return { ...p, [id]: cur ? `${cur} ${text}` : text };
  });

function parseGrades(text) {
  if (!text) return null;
  const lines = text.split("\n");
  const result = {};
  for (const axis of AXES) {
    for (const line of lines) {
      if (!axis.re.test(line)) continue;
      let m = line.match(/[(（]\s*([상중하])\s*[)）]/);
      if (!m) m = line.match(/[:：]\s*([상중하])(?=\s|$|[—\-–,.])/);
      if (m) {
        result[axis.key] = { grade: m[1], score: GRADE_SCORE[m[1]] };
        break;
      }
    }
  }
  const found = AXES.filter((a) => result[a.key]).length;
  return found === AXES.length ? result : null;
}

function stripDiagnosis(text) {
  if (!text) return "";
  const lines = text.split("\n");
  const out = [];
  let skipping = false;
  for (const line of lines) {
    const isDiagHeader = /\[\s*(인재상별|평정요소별)\s*진단\s*\]/.test(line);
    const isOtherHeader = /^\s*\[.+?\]\s*$/.test(line);
    if (isDiagHeader) { skipping = true; continue; }
    if (skipping) {
      if (isOtherHeader) { skipping = false; out.push(line); }
      continue;
    }
    out.push(line);
  }
  return out.join("\n").replace(/^\s*\n+/, "").trim();
}

function RadarChart({ grades }) {
  const W = 300;
  const H = 260;
  const cx = W / 2;
  const cy = H / 2;
  const R = 76;
  const angles = [-90, 0, 90, 180].map((d) => (d * Math.PI) / 180);
  const pt = (i, r) => [cx + r * Math.cos(angles[i]), cy + r * Math.sin(angles[i])];
  const rings = [1, 2, 3].map((lv) => {
    const rad = (R * lv) / 3;
    return { lv, rad, pts: AXES.map((_, i) => pt(i, rad).join(",")).join(" ") };
  });
  const maxPts = AXES.map((_, i) => pt(i, R).join(",")).join(" ");
  const dataPts = AXES.map((a, i) => pt(i, (R * grades[a.key].score) / 3).join(",")).join(" ");
  const LABEL_GAP = 22;
  const labelDy = [-9, 4, 15, 4];

  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} className="max-w-[300px]">
      {rings.map((r) => (
        <polygon key={r.lv} points={r.pts} fill="none" stroke="#f1f5f9" strokeWidth="1" />
      ))}
      {AXES.map((_, i) => {
        const [x, y] = pt(i, R);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#f1f5f9" strokeWidth="1" />;
      })}
      <polygon points={maxPts} fill="none" stroke="#e2e8f0" strokeWidth="1" strokeLinejoin="round" />
      <polygon
        points={dataPts}
        fill="#3b82f6"
        fillOpacity="0.08"
        stroke="#3b82f6"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {rings.map((r) => (
        <text key={`t${r.lv}`} x={cx + 6} y={cy - r.rad + 4} fontSize="9" fontWeight="600" fill="#e2e8f0">
          {r.lv}
        </text>
      ))}
      {AXES.map((a, i) => {
        const [x, y] = pt(i, R + LABEL_GAP);
        return (
          <text key={a.key} x={x} y={y + labelDy[i]} textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
            {a.label}
          </text>
        );
      })}
    </svg>
  );
}

function DiagnosisContent({ grades }) {
  const total = AXES.reduce((s, a) => s + grades[a.key].score, 0);
  const lowCount = AXES.filter((a) => grades[a.key].grade === "하").length;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-center">
      <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-2 py-2">
        <RadarChart grades={grades} />
        <div className="mt-1 flex items-center justify-center gap-4 pb-1">
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            만점 기준
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-blue-500">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            내 진단 결과
          </span>
        </div>
      </div>

      <div className="space-y-2.5">
        {AXES.map((a) => {
          const sc = grades[a.key].score;
          const g = grades[a.key].grade;
          return (
            <div key={a.key}>
              <div className="mb-1 flex items-center justify-between">
                <span className="text-[13px] font-bold text-slate-700">{a.label}</span>
                <span className="text-[13px] font-black text-blue-600">
                  {g} <span className="text-[11px] font-bold text-slate-400">{sc}/3</span>
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-blue-50">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-400 to-blue-600 transition-all"
                  style={{ width: `${(sc / 3) * 100}%` }}
                />
              </div>
            </div>
          );
        })}

        <div
          className={`mt-1 flex items-center justify-between rounded-xl px-3 py-2 text-[11px] font-bold ${
            lowCount >= 2
              ? "bg-red-50 text-red-600"
              : total >= 10
              ? "bg-blue-50 text-blue-700"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          <span>
            {lowCount >= 2
              ? `⚠ '하' ${lowCount}개 — 보완 시급`
              : total >= 10
              ? "✓ 전반적으로 안정적"
              : "개선 포인트 확인 필요"}
          </span>
          <span className="shrink-0 text-[13px] font-black">{total} / 12점</span>
        </div>
      </div>
    </div>
  );
}

function FeedbackAccordion({ grades, text }) {
  const [open, setOpen] = useState(false);
  const total = grades ? AXES.reduce((s, a) => s + grades[a.key].score, 0) : null;
  const lowCount = grades ? AXES.filter((a) => grades[a.key].grade === "하").length : 0;

  return (
    <div className="no-print mt-3 overflow-hidden rounded-2xl border border-blue-100 bg-blue-50/40">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-blue-50"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="text-xs font-black tracking-wide text-seum-blue">면접 진단 결과</span>
          {!open && (
            <>
              {grades && (
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-black ${
                    lowCount >= 2
                      ? "bg-red-100 text-red-600"
                      : total >= 10
                      ? "bg-blue-100 text-blue-700"
                      : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {total} / 12점
                </span>
              )}
              <span className="truncate text-[11px] font-medium text-slate-400">
                인재상 진단 · 개선 포인트
              </span>
            </>
          )}
        </div>
        <svg
          className={`h-4 w-4 shrink-0 text-seum-blue transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="space-y-3 border-t border-blue-100 bg-white/60 px-4 py-4">
          {grades && (
            <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50/40 p-4">
              <p className="mb-3 text-xs font-black tracking-wide text-seum-blue">공무원 인재상 진단</p>
              <DiagnosisContent grades={grades} />
            </div>
          )}
          {text && (
            <div className="rounded-2xl border-l-2 border-seum-blue bg-blue-50/50 px-4 py-3">
              <p className="mb-1.5 text-[11px] font-black uppercase tracking-wide text-seum-blue">첨삭</p>
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{text}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function DebateTopicList({ questions, locked, onPick }) {
  return (
    <div className="space-y-3">
      {questions.map((q, i) => {
        const a = q._answer;
        const fb = a?.teacher_feedback || "";
        const grades = fb ? parseGrades(fb) : null;
        const fbText = grades ? stripDiagnosis(fb) : fb;
        const done = !!a?.submitted_at;

        // 찬반형 / 토의형 구분 (debate_type 없으면 토의형)
        const isProsCons = q.debate_type === "pros_cons";
        const label = isProsCons ? "토론" : "토의";

        return (
          <div
            key={q.id}
            className={`rounded-xl border bg-white p-4 ${done ? "border-green-200" : "border-slate-200"}`}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-medium text-seum-navy">
                <span className="mr-1 text-slate-400">{i + 1}.</span>
                <span
                  className={`mr-1.5 inline-block rounded px-1.5 py-0.5 align-middle text-[10px] font-bold ${
                    isProsCons ? "bg-blue-50 text-seum-blue" : "bg-emerald-50 text-emerald-600"
                  }`}
                >
                  {isProsCons ? "찬반" : "토의"}
                </span>
                {q.question}
              </p>
              <button
                type="button"
                onClick={() => onPick(q)}
                disabled={locked}
                className={`shrink-0 rounded-lg px-4 py-1.5 text-sm font-bold transition disabled:opacity-40 ${
                  done
                    ? "border border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
                    : "bg-seum-blue text-white hover:bg-[#2a63c4]"
                }`}
              >
                {done ? `다시 ${label}` : `${label} 시작`}
              </button>
            </div>

            {done && <p className="mt-2 text-xs font-bold text-green-600">✓ {label} 완료</p>}

            {a?.student_answer && (
              <details className="mt-3">
                <summary className="cursor-pointer text-xs font-bold text-slate-500 hover:text-slate-700">
                  {label} 기록 보기
                </summary>
                <p className="mt-2 whitespace-pre-wrap rounded-lg bg-slate-50 px-3 py-2.5 text-sm leading-relaxed text-slate-700">
                  {a.student_answer}
                </p>
              </details>
            )}

            {fb ? <FeedbackAccordion grades={grades} text={fbText} /> : null}
          </div>
        );
      })}
    </div>
  );
}

export default function StudentInterviewTab({ studentId, locked = false }) {
  const [loading, setLoading] = useState(true);
  const [assignment, setAssignment] = useState(null);
  const [activeTab, setActiveTab] = useState(null);
  const [seenGuides, setSeenGuides] = useState(null);   // 탭 안내를 본 기록
  const [liveRoom, setLiveRoom] = useState(false);       // 현장 면접 대기 (학원 모의면접 때 핸드폰 녹음)
  const [drillQ, setDrillQ] = useState(null);           // 스피치 연습 중인 질문

  // 탭별 처음 안내 — 어느 탭을 이미 봤는지 불러온다
  useEffect(() => {
    if (!studentId) return;
    (async () => {
      const { data } = await supabase
        .from("profiles")
        .select("seen_guides")
        .eq("id", studentId)
        .maybeSingle();
      setSeenGuides(data?.seen_guides ?? {});
    })();
  }, [studentId]);
  const [activeSeries, setActiveSeries] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [savingId, setSavingId] = useState(null);
  const [finishingId, setFinishingId] = useState(null);   // 최종 완료 처리 중인 문항
  const [loadingQ, setLoadingQ] = useState(false);
  const [autoSavingIds, setAutoSavingIds] = useState({});
  const [autoSavedIds, setAutoSavedIds] = useState({});
  const [debateQ, setDebateQ] = useState(null);

  // 대입 기출: 학교 / 학과 / 전형 선택값
  const [univPick, setUnivPick] = useState(null);

  // 편입 기출: 학교·학과 목록 [{ key, label, count }]
  const [transferList, setTransferList] = useState([]);
  const [loadingTransfer, setLoadingTransfer] = useState(false);

  const questionsRef = useRef(questions);
  questionsRef.current = questions;

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      const { data: personal } = await supabase
        .from("interview_assignments")
        .select("category_key, sub_key, concept, open_tabs")
        .eq("student_id", studentId)
        .maybeSingle();

      let resolved = personal ?? null;

      if (!resolved) {
        const { data: enr } = await supabase
          .from("enrollments")
          .select("courses(type, course_kind, interview_category, interview_sub)")
          .eq("student_id", studentId);
        const itvCourse = (enr ?? [])
          .map((e) => e.courses)
          .find((c) => c && c.course_kind === "interview" && c.interview_category);
        if (itvCourse) {
          resolved = { category_key: itvCourse.interview_category, sub_key: itvCourse.interview_sub };
        }
      }

      if (!alive) return;
      setAssignment(resolved);
      if (resolved) {
        const open = getOpenTabKeys(resolved.category_key, resolved.open_tabs);
        const t = getStudentTabs(resolved.category_key).filter((x) => open.includes(x.key));
        if (t.length) setActiveTab(t[0].key);
      }
      setLoading(false);
    })();
    return () => { alive = false; };
  }, [studentId]);

  // 답변 맵을 붙여 반환
  const attachAnswers = async (questionList) => {
    const ids = questionList.map((x) => x.id);
    let answerMap = {};
    if (ids.length > 0) {
      const { data: ans } = await supabase
        .from(ANSWER_TABLE)
        .select("*")
        .eq("student_id", studentId)
        .in("question_id", ids);
      (ans ?? []).forEach((a) => { answerMap[a.question_id] = a; });
    }
    return questionList.map((qq) => ({ ...qq, _answer: answerMap[qq.id] || null }));
  };

  const applyQuestions = (merged) => {
    setQuestions(merged);
    setAnswers((prev) => {
      const next = { ...prev };
      merged.forEach((qq) => {
        if (next[qq.id] === undefined) next[qq.id] = qq._answer?.student_answer ?? "";
      });
      return next;
    });
  };

  // 대입 기출 (univ_questions) 조회
  const loadUnivGichul = async (pick) => {
    if (!pick?.univ || !pick?.major || !pick?.admission) {
      setQuestions([]);
      setLoadingQ(false);
      return;
    }
    setLoadingQ(true);
    const { data } = await supabase
      .from("univ_questions")
      .select("*")
      .eq("univ", pick.univ)
      .eq("major", pick.major)
      .eq("admission", pick.admission)
      .eq("is_active", true)
      .order("seq");

    const merged = await attachAnswers(data ?? []);
    applyQuestions(merged);
    setLoadingQ(false);
  };

  const loadTab = async (categoryKey, subKey, tabKey, seriesKey) => {
    if (
      tabKey === "materials" ||
      tabKey === "simulation" ||
      tabKey === "pt" ||
      (categoryKey === "univ" && tabKey === "major")
    ) {
      setQuestions([]);
      setLoadingQ(false);
      return;
    }

    // 스피치 훈련은 자기 화면에서 최종 완료한 답변을 모은다
    if (tabKey === "speech") {
      setQuestions([]);
      setLoadingQ(false);
      return;
    }

    // 대입 기출문제는 별도 테이블(univ_questions)에서 조회
    if (categoryKey === "univ" && tabKey === "gichul") {
      await loadUnivGichul(univPick);
      return;
    }

    // 생기부는 선생님이 나에게만 만들어준 질문을 본다
    if (tabKey === PERSONAL_TAB) {
      setLoadingQ(true);
      const { data, error } = await supabase
        .from("student_questions")
        .select("*")
        .eq("student_id", studentId)
        .eq("tab_key", PERSONAL_TAB)
        .eq("is_active", true)
        .not("sent_at", "is", null)   // 선생님이 보낸 질문만
        .order("seq");
      if (error) console.error("student_questions 조회 실패:", error);
      const merged = await attachAnswers(data ?? []);
      applyQuestions(merged);
      setLoadingQ(false);
      return;
    }

    setLoadingQ(true);
    const seriesList = getSeries(categoryKey, subKey);
    const isTransfer = categoryKey === "transfer" && tabKey === "gichul";
    const needsSeries = isTransfer || (tabKey === "gichul" && seriesList.length > 0);

    if (needsSeries && !seriesKey) {
      setQuestions([]);
      setLoadingQ(false);
      return;
    }

    let q = supabase
      .from("interview_questions_v2")
      .select("*")
      .eq("category_key", categoryKey)
      .eq("tab_key", tabKey)
      .eq("is_active", true)
      .order("seq");
    // 기출·PT·토론은 지역(sub_key) 구분 없이 전 지역 공통으로 쓴다.
    if (!isSharedContent(categoryKey, tabKey)) {
      q = subKey ? q.eq("sub_key", subKey) : q.is("sub_key", null);
    }
    if (needsSeries) q = q.eq("series_key", seriesKey);

    const { data: qs, error: qErr } = await q;
    if (qErr) console.error("interview_questions_v2 조회 실패:", qErr);
    let merged = await attachAnswers(qs ?? []);
    // sub_key 필터를 푼 경우에만 중복 제거 (지역별 사본이 합쳐지므로)
    if (isSharedContent(categoryKey, tabKey)) merged = dedupeByQuestion(merged);
    applyQuestions(merged);
    setLoadingQ(false);
  };

  useEffect(() => {
    if (!assignment || !activeTab) return;
    loadTab(assignment.category_key, assignment.sub_key, activeTab, activeSeries);
    // eslint-disable-next-line
  }, [assignment, activeTab, activeSeries, studentId]);

  // 대입 기출: 학교/학과/전형 선택이 바뀌면 재조회
  useEffect(() => {
    if (!assignment) return;
    if (assignment.category_key !== "univ" || activeTab !== "gichul") return;
    loadUnivGichul(univPick);
    // eslint-disable-next-line
  }, [univPick]);

  useEffect(() => {
    setActiveSeries(null);
    setDebateQ(null);
  }, [activeTab]);

  // 편입 기출: 등록된 학교·학과 목록을 만들고, 지난번에 고른 학교를 다시 연다
  const transferKey = `seum_transfer_${studentId}`;
  useEffect(() => {
    if (assignment?.category_key !== "transfer" || activeTab !== "gichul") return;
    let alive = true;
    (async () => {
      setLoadingTransfer(true);
      const map = new Map();
      const SIZE = 1000;   // Supabase 는 한 번에 1,000행까지만 돌려준다
      for (let from = 0; ; from += SIZE) {
        const { data, error } = await supabase
          .from("interview_questions_v2")
          .select("id, series_key, series_label")
          .eq("category_key", "transfer")
          .eq("tab_key", "gichul")
          .eq("is_active", true)
          .not("series_key", "is", null)
          .order("id")
          .range(from, from + SIZE - 1);
        if (error) console.error("편입 학교 목록 조회 실패:", error);
        (data ?? []).forEach((r) => {
          const it = map.get(r.series_key) ?? { key: r.series_key, label: r.series_label || r.series_key, count: 0 };
          it.count += 1;
          map.set(r.series_key, it);
        });
        if ((data ?? []).length < SIZE) break;
      }
      if (!alive) return;
      setTransferList([...map.values()]);
      setLoadingTransfer(false);
      let last = null;
      try { last = localStorage.getItem(transferKey); } catch { /* 저장소를 못 쓰면 넘어간다 */ }
      if (last && map.has(last)) setActiveSeries(last);
    })();
    return () => { alive = false; };
    // eslint-disable-next-line
  }, [assignment, activeTab, studentId]);

  const pickTransfer = (key) => {
    setActiveSeries(key);
    try { if (key) localStorage.setItem(transferKey, key); } catch { /* 저장소를 못 쓰면 넘어간다 */ }
  };

  useEffect(() => {
    if (!studentId) return;
    const channel = supabase
      .channel(`itv-ans-${studentId}-${Date.now()}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: ANSWER_TABLE, filter: `student_id=eq.${studentId}` },
        (payload) => {
          const row = payload.new;
          if (!row) return;
          setQuestions((prev) =>
            prev.map((q) => (q.id === row.question_id ? { ...q, _answer: { ...(q._answer || {}), ...row } } : q))
          );
        }
      )
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [studentId]);

  // 최종 완료 — 지금 답변을 확정한다
  //   선생님께 전달 + 답변 잠금 + 스피치 훈련에 연습 문제로 올라감
  const completeAnswer = async (q) => {
    if (locked) return;
    const a = q._answer;
    const text = (answers[q.id] ?? a?.student_answer ?? "").trim();
    if (!text) return alert("답변을 먼저 작성해주세요.");
    if (!window.confirm(
      "이 답변으로 최종 완료할까요?\n\n" +
      "· 선생님께 전달되고\n" +
      "· 🎙 스피치 훈련에 연습 문제로 올라가요\n" +
      "· 완료하면 답변이 잠겨요. 고치고 싶으면 [다시 고치기]를 누르면 돼요."
    )) return;

    setFinishingId(q.id);
    try {
      // 아직 전달하지 않은 내용이 있으면 전달부터 한다 (답변 줄이 없으면 이때 생긴다)
      let row = a;
      if (!row?.id || !isSubmitted(row, text)) {
        row = await persistAnswer(q.id, text, true);
        setAnswers((p) => ({ ...p, [q.id]: text }));
      }

      const now = new Date().toISOString();
      const { data, error } = await supabase
        .from(ANSWER_TABLE)
        .update({ completed_at: now, final_answer: text, updated_at: now })
        .eq("id", row.id)
        .select()
        .maybeSingle();
      if (error) throw error;
      setQuestions((prev) =>
        prev.map((x) => (x.id === q.id ? { ...x, _answer: { ...x._answer, ...data } } : x))
      );
    } catch (e) {
      alert("최종 완료 실패: " + e.message);
    } finally {
      setFinishingId(null);
    }
  };

  // 다시 고치기 — 잠금을 풀고 스피치 훈련에서 "고치는 중"으로 내린다 (연습 기록은 남는다)
  const uncompleteAnswer = async (q) => {
    const a = q._answer;
    if (!a?.id) return;
    if (!window.confirm(
      "답변을 다시 고칠까요?\n\n" +
      "· 스피치 훈련에서 '고치는 중'으로 바뀌고 연습이 잠겨요\n" +
      "· 고친 뒤 다시 [최종 완료]를 누르면 새 답변으로 1단계부터 연습해요\n" +
      "· 지금까지 연습한 기록은 그대로 남아요"
    )) return;
    const { data, error } = await supabase
      .from(ANSWER_TABLE)
      .update({ completed_at: null, updated_at: new Date().toISOString() })
      .eq("id", a.id)
      .select()
      .maybeSingle();
    if (error) return alert("저장 실패: " + error.message);
    setQuestions((prev) =>
      prev.map((x) => (x.id === q.id ? { ...x, _answer: { ...x._answer, ...data } } : x))
    );
  };

  // 회차 기록 — 선생님이 피드백을 준 뒤에 다시 저장하면 다음 회차가 열린다
  const syncRound = async (questionId, text, now) => {
    const { data: last } = await supabase
      .from("interview_rounds")
      .select("id, round, teacher_feedback")
      .eq("question_id", questionId)
      .eq("student_id", studentId)
      .order("round", { ascending: false })
      .limit(1)
      .maybeSingle();

    // 첫 답변
    if (!last) {
      await supabase.from("interview_rounds").insert({
        question_id: questionId,
        student_id: studentId,
        round: 1,
        student_answer: text,
        answered_at: now,
      });
      return;
    }

    // 아직 피드백 전이면 같은 회차를 고친다
    if (!last.teacher_feedback) {
      await supabase
        .from("interview_rounds")
        .update({ student_answer: text, answered_at: now })
        .eq("id", last.id);
      return;
    }

    // 마지막 회차까지 왔으면 새로 만들지 않고 그 회차를 고쳐 쓴다
    if (last.round >= MAX_ROUND) {
      await supabase
        .from("interview_rounds")
        .update({
          student_answer: text,
          answered_at: now,
          teacher_answer: null,
          teacher_feedback: null,
          ai_draft: null,
          feedback_at: null,
        })
        .eq("id", last.id);
      return;
    }

    // 피드백을 받은 뒤 고쳐 썼으면 다음 회차
    await supabase.from("interview_rounds").insert({
      question_id: questionId,
      student_id: studentId,
      round: last.round + 1,
      student_answer: text,
      answered_at: now,
    });
  };

  const persistAnswer = async (questionId, text, submit = false) => {
    const now = new Date().toISOString();
    const payload = {
      question_id: questionId,
      student_id: studentId,
      student_answer: text,
      answered_at: now,
      updated_at: now,
    };
    if (submit) payload.submitted_at = now;

    const { data, error } = await supabase
      .from(ANSWER_TABLE)
      .upsert(payload, { onConflict: "question_id,student_id" })
      .select()
      .maybeSingle();
    if (error) throw error;

    // 선생님께 전달하는 저장일 때만 회차에 기록한다 (자동 임시저장은 제외)
    if (submit) {
      try {
        await syncRound(questionId, text, now);
      } catch (e) {
        console.error("회차 기록 실패:", e.message);
      }
    }

    setQuestions((prev) =>
      prev.map((x) => (x.id === questionId ? { ...x, _answer: { ...(x._answer || {}), ...data } } : x))
    );
    return data;
  };

  useEffect(() => {
    if (
      locked ||
      activeTab === "debate" ||
      activeTab === "simulation" ||
      (assignment?.category_key === "univ" && activeTab === "major")
    ) return;
    const timer = setTimeout(async () => {
      const targets = questionsRef.current.filter((q) => {
        if (q._answer?.completed_at) return false; // 최종 완료한 답변은 잠겨 있다
        const t = answers[q.id] ?? "";
        const saved = q._answer?.student_answer ?? "";
        return t.trim() !== "" && t !== saved;
      });
      if (targets.length === 0) return;

      for (const q of targets) {
        setAutoSavingIds((p) => ({ ...p, [q.id]: true }));
        try {
          await persistAnswer(q.id, answers[q.id] ?? "", false);
          setAutoSavedIds((p) => ({ ...p, [q.id]: true }));
          setTimeout(() => {
            setAutoSavedIds((p) => {
              const next = { ...p };
              delete next[q.id];
              return next;
            });
          }, 2500);
        } catch (e) {
          console.error("자동 저장 실패:", e.message);
        } finally {
          setAutoSavingIds((p) => {
            const next = { ...p };
            delete next[q.id];
            return next;
          });
        }
      }
    }, 1500);

    return () => clearTimeout(timer);
    // eslint-disable-next-line
  }, [answers, locked, studentId, activeTab]);

  const saveAnswer = async (q) => {
    if (locked) return alert("수강이 종료되어 답변을 저장할 수 없습니다. 재등록 후 이용해주세요.");
    const t = (answers[q.id] ?? "").trim();
    if (!t) return alert("답변을 작성해주세요.");

    setSavingId(q.id);
    try {
      await persistAnswer(q.id, answers[q.id] ?? "", true);
    } catch (e) {
      alert("저장 실패: " + e.message);
    } finally {
      setSavingId(null);
    }
  };

  if (loading) return <p className="text-slate-400">불러오는 중...</p>;

  if (!assignment) {
    return (
      <div>
        <h2 className="mb-1 font-bold text-seum-navy">면접 질문</h2>
        <p className="rounded-xl border border-dashed border-slate-300 py-10 text-center text-slate-400">
          아직 배정된 면접 카테고리가 없습니다. 선생님/원장님께 문의해주세요.
        </p>
      </div>
    );
  }

  const cat = getCategory(assignment.category_key);
  const subLabel = getSubLabel(assignment.category_key, assignment.sub_key);
  const tabs = getStudentTabs(assignment.category_key);   // 모의고사 탭은 선생님 전용
  // 선생님이 열어준 탭만 누를 수 있다. 잠긴 탭은 자물쇠로 보여준다.
  const openKeys = getOpenTabKeys(assignment.category_key, assignment.open_tabs);
  const isLocked = (key) => !openKeys.includes(key);
  const seriesList = getSeries(assignment.category_key, assignment.sub_key);

  const isUniv = assignment.category_key === "univ";
  const isGichulTab = activeTab === "gichul";

  // 공무원 등: 상수 직렬 버튼 / 대입: 학교·학과·전형 드롭다운
  const showSeriesPicker = isGichulTab && !isUniv && seriesList.length > 0;
  const showUnivPicker = isGichulTab && isUniv;
  // 편입: 학교 → 학과 드롭다운
  const showTransferPicker = isGichulTab && assignment.category_key === "transfer";

  const materials = getMaterials(assignment.category_key, assignment.sub_key);
  const isMaterialsTab = activeTab === "materials";
  const isDebateTab = activeTab === "debate";
  const isSimulationTab = activeTab === "simulation";
  const isMajorTab = isUniv && activeTab === "major";
  const isPtTab = activeTab === "pt";
  const canPrint =
    !isMaterialsTab && !isDebateTab && !isSimulationTab && !isMajorTab && !isPtTab && questions.length > 0;

  const fileUrl = (path) =>
    `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/student-files/${encodeURI(path)}`;

  const printTitle = () => {
    const c = getCategoryLabel(assignment.category_key);
    const s = subLabel ? ` · ${subLabel}` : "";
    const tb = activeTab ? ` — ${getTabLabel(assignment.category_key, activeTab)}` : "";
    let sr = "";
    if (activeSeries && showSeriesPicker) {
      sr = ` (${getSeriesLabel(assignment.category_key, assignment.sub_key, activeSeries)})`;
    } else if (showUnivPicker && univPick) {
      sr = ` (${univPick.univ} · ${univPick.major} · ${univPick.admission})`;
    } else if (showTransferPicker && activeSeries) {
      const t = splitSchoolLabel(transferList.find((x) => x.key === activeSeries)?.label);
      sr = ` (${t.school} · ${t.major})`;
    }
    return `${c}${s} 면접${tb}${sr}`;
  };

  const today = new Date();
  const todayStr = `${today.getFullYear()}.${String(today.getMonth() + 1).padStart(2, "0")}.${String(today.getDate()).padStart(2, "0")}`;

  const renderBody = () => {
    if (activeTab === "speech") {
      return (
        <SpeechTraining
          studentId={studentId}
          locked={locked}
          onGoTab={(k) => { if (!isLocked(k)) setActiveTab(k); }}
        />
      );
    }

    if (isSimulationTab) {
      return <Simulation studentId={studentId} locked={locked} />;
    }

    if (isMajorTab) {
      return <MajorQuestions locked={locked} />;
    }

    if (isPtTab) {
      return (
        <PtPractice
          studentId={studentId}
          categoryKey={assignment.category_key}
          subKey={assignment.sub_key}
          locked={locked}
        />
      );
    }

    if (isMaterialsTab) {
      return (
        <div className="space-y-3">
          {materials.map((m) => (
            <div
              key={m.path}
              onClick={() => window.open(fileUrl(m.path), "_blank")}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-seum-blue hover:bg-blue-50/30"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[11px] font-black text-red-500">
                  PDF
                </span>
                <div className="min-w-0">
                  <p className="truncate font-bold text-seum-navy">{m.title}</p>
                  {m.description && <p className="truncate text-xs text-slate-400">{m.description}</p>}
                </div>
              </div>
              <span className="shrink-0 rounded-lg bg-seum-blue px-3 py-1.5 text-xs font-bold text-white">
                다운로드
              </span>
            </div>
          ))}
        </div>
      );
    }

    if (isDebateTab) {
      if (debateQ) {
        return (
          <DebateSession
            question={debateQ}
            studentId={studentId}
            existingAnswer={debateQ._answer}
            onExit={() => setDebateQ(null)}
            onSaved={() => {
              setDebateQ(null);
              loadTab(assignment.category_key, assignment.sub_key, activeTab, activeSeries);
            }}
          />
        );
      }
      if (loadingQ) return <p className="py-10 text-center text-slate-400">불러오는 중...</p>;
      if (questions.length === 0) {
        return (
          <p className="rounded-xl border border-dashed border-slate-300 py-10 text-center text-slate-400">
            등록된 토론·토의 주제가 아직 없습니다.
          </p>
        );
      }
      return <DebateTopicList questions={questions} locked={locked} onPick={setDebateQ} />;
    }

    if (loadingQ) return <p className="py-10 text-center text-slate-400">불러오는 중...</p>;

    if (questions.length === 0) {
      let hint = "이 탭에 등록된 질문이 아직 없습니다.";
      if (activeTab === PERSONAL_TAB) {
        hint = "선생님이 아직 생기부 예상질문을 만들지 않았어요.";
      }
      if (showSeriesPicker && !activeSeries) {
        hint = "직렬을 선택하면 해당 직렬의 기출문제가 표시됩니다.";
      } else if (showUnivPicker && !univPick) {
        hint = "학교, 학과, 전형을 선택하면 기출문제가 표시됩니다.";
      } else if (showTransferPicker && !activeSeries) {
        hint = "학교와 학과를 선택하면 기출문제가 표시됩니다.";
      }
      return (
        <p className="rounded-xl border border-dashed border-slate-300 py-10 text-center text-slate-400">
          {hint}
        </p>
      );
    }

    // 꼬리질문은 원 질문 카드 안에 붙여서 보여준다
    const childMap = {};
    questions.forEach((q) => {
      if (!q.parent_id) return;
      (childMap[q.parent_id] = childMap[q.parent_id] || []).push(q);
    });
    const topQuestions = questions.filter((q) => !q.parent_id);

    return (
      <div className="space-y-4">
        {topQuestions.map((q, i) => {
          const a = q._answer;
          const fb = a?.teacher_feedback || "";
          const grades = fb ? parseGrades(fb) : null;
          const fbText = grades ? stripDiagnosis(fb) : fb;
          const t = answers[q.id] ?? "";
          const submitted = isSubmitted(a, t);
          const finished = !!a?.completed_at;          // 최종 완료 → 답변 잠금
          const canFinish =
            SPEECH_TABS.includes(activeTab) &&
            (!NEED_FEEDBACK_TO_FINISH || !!a?.teacher_feedback);
          // 최종 완료 뒤에 선생님이 고쳐준 답변이 새로 왔는지
          const newTeacherAnswer =
            finished && a?.teacher_answer &&
            a.teacher_answer.trim() !== (a.final_answer ?? "").trim();

          return (
            <div
              key={q.id}
              className={`print-card rounded-xl border bg-white p-4 transition ${
                finished ? "border-green-300" : submitted ? "border-green-200" : "border-slate-200"
              }`}
            >
              <p className="mb-2 font-medium text-seum-navy">
                <span className="mr-1 text-slate-400">{i + 1}.</span>
                {q.question}
                {finished && (
                  <span className="ml-2 inline-block rounded bg-green-100 px-1.5 py-0.5 align-middle text-[10px] font-black text-green-700">
                    최종 완료
                  </span>
                )}
              </p>

              {!finished && !locked && (
                <div className="no-print mb-2 flex justify-end">
                  <MicAnswerButton disabled={locked || finished} onText={appendSpoken(setAnswers, q.id)} />
                </div>
              )}
              <textarea
                data-guide={i === 0 ? "iv-answer" : undefined}
                value={t}
                onChange={(e) => { setAnswers((p) => ({ ...p, [q.id]: e.target.value })); autoGrow(e.target); }}
                ref={autoGrow}
                rows={8}
                disabled={locked || finished}
                placeholder={locked ? "수강 종료로 답변을 작성할 수 없습니다." : "답변을 작성하세요. 자동 저장됩니다."}
                className="no-print min-h-[200px] w-full resize-y overflow-hidden rounded-lg border border-slate-300 px-3 py-2 text-sm leading-relaxed outline-none focus:border-seum-blue disabled:bg-slate-50 disabled:text-slate-500"
              />

              <div className="print-only print-answer">{t || " "}</div>

              {/* 최종 완료 전: 저장(전달) 줄 */}
              {!finished && (
                <div className="no-print mt-2 flex items-center justify-between gap-2">
                  {submitted ? (
                    <span className="text-xs font-bold text-green-600">✓ 선생님께 전달됨</span>
                  ) : autoSavingIds[q.id] ? (
                    <span className="text-xs text-slate-400">저장 중...</span>
                  ) : autoSavedIds[q.id] ? (
                    <span className="text-xs text-blue-600">임시 저장됨 — 저장을 눌러 전달하세요</span>
                  ) : t.trim() ? (
                    <span className="text-xs text-amber-500">
                      {a?.submitted_at ? "수정됨 — 다시 전달하세요" : "저장을 눌러 선생님께 전달하세요"}
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400">미작성</span>
                  )}
                  <button
                    type="button"
                    data-guide={i === 0 ? "iv-save" : undefined}
                    onClick={() => saveAnswer(q)}
                    disabled={savingId === q.id || locked || submitted}
                    className={`shrink-0 rounded-lg px-4 py-1.5 text-sm font-bold text-white transition disabled:opacity-100 ${
                      submitted ? "cursor-default bg-green-600" : "bg-seum-blue hover:bg-[#2a63c4]"
                    }`}
                  >
                    {savingId === q.id
                      ? "저장 중..."
                      : submitted
                      ? "✓ 전달 완료"
                      : a?.submitted_at
                      ? "다시 전달"
                      : "저장"}
                  </button>
                </div>
              )}

              {/* 선생님이 고쳐준 답변 — 내 답변은 그대로 두고 따로 보여준다 */}
              {a?.teacher_answer ? (
                <div className="no-print mt-3 rounded-2xl border border-amber-200 bg-amber-50/60 px-4 py-3">
                  <p className="text-[11px] font-black tracking-wide text-amber-700">선생님이 고쳐준 답변</p>
                  <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                    {a.teacher_answer}
                  </p>
                  <p className="mt-2 text-[11px] text-slate-500">
                    {finished
                      ? "이 답변을 반영하고 싶으면 아래 [다시 고치기]를 눌러 고친 뒤 다시 최종 완료하세요."
                      : "내 답변과 비교해보고, 위 칸을 직접 고쳐 쓰면서 연습해보세요."}
                  </p>
                </div>
              ) : null}

              {fb ? (
                <FeedbackAccordion grades={grades} text={fbText} />
              ) : submitted && !finished ? (
                <p className="no-print mt-3 text-xs text-slate-400">선생님 피드백을 기다리는 중이에요.</p>
              ) : null}

              {/* 최종 완료 → 스피치 훈련
                  최종 완료한 답변만 스피치 훈련에 올라가고, 완료하면 답변이 잠긴다 */}
              {canFinish && (
                finished ? (
                  <div className="no-print mt-3 rounded-xl border border-green-200 bg-green-50/60 px-4 py-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm text-slate-600">
                        <b className="text-green-700">✓ 최종 완료</b>
                        <span className="ml-2 text-xs text-slate-400">이 답변으로 스피치 훈련을 해요</span>
                      </p>
                      <div className="flex shrink-0 gap-1.5">
                        <button type="button" onClick={() => uncompleteAnswer(q)} disabled={locked}
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-500 hover:bg-slate-50 disabled:opacity-40">
                          다시 고치기
                        </button>
                        {!isLocked("speech") && (
                          <button type="button" onClick={() => setActiveTab("speech")}
                            className="rounded-lg bg-seum-navy px-3 py-1.5 text-xs font-bold text-white hover:bg-[#0d2647]">
                            🎙 스피치 훈련으로
                          </button>
                        )}
                      </div>
                    </div>
                    {newTeacherAnswer && (
                      <p className="mt-1.5 text-[11px] text-amber-600">
                        최종 완료한 뒤에 선생님이 고쳐준 답변이 있어요. 반영하려면 [다시 고치기]를 누르세요.
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="no-print mt-3 flex items-center justify-between gap-3 rounded-xl border border-dashed border-green-300 px-4 py-2.5">
                    <p className="text-xs text-slate-500">
                      답변을 다 고쳤으면 <b className="text-green-700">최종 완료</b>를 누르세요.
                      선생님께 전달되고 🎙 스피치 훈련에 연습 문제로 올라가요.
                    </p>
                    <button type="button" onClick={() => completeAnswer(q)}
                      disabled={locked || !t.trim() || finishingId === q.id}
                      className="shrink-0 rounded-lg bg-green-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-green-700 disabled:opacity-40">
                      {finishingId === q.id ? "처리 중..." : "✓ 최종 완료"}
                    </button>
                  </div>
                )
              )}

              {/* 꼬리질문 — 선생님이 이 답변을 보고 이어서 물은 질문 */}
              {(childMap[q.id] ?? []).map((c) => {
                const ca = c._answer;
                const ct = answers[c.id] ?? "";
                const cSubmitted = isSubmitted(ca, ct);
                const cfb = ca?.teacher_feedback || "";
                const cGrades = cfb ? parseGrades(cfb) : null;
                const cfbText = cGrades ? stripDiagnosis(cfb) : cfb;

                return (
                  <div key={c.id} className="no-print mt-3 rounded-xl border border-emerald-200 bg-emerald-50/40 p-3">
                    <p className="mb-1.5 text-[11px] font-black tracking-wide text-emerald-700">꼬리질문</p>
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <p className="font-medium text-seum-navy">{c.question}</p>
                      {!locked && <MicAnswerButton disabled={locked} onText={appendSpoken(setAnswers, c.id)} />}
                    </div>

                    <textarea
                      value={ct}
                      onChange={(e) => { setAnswers((p) => ({ ...p, [c.id]: e.target.value })); autoGrow(e.target); }}
                      ref={autoGrow}
                      rows={5}
                      disabled={locked}
                      placeholder={locked ? "수강 종료로 답변을 작성할 수 없습니다." : "답변을 작성하세요. 자동 저장됩니다."}
                      className="min-h-[130px] w-full resize-y overflow-hidden rounded-lg border border-slate-300 px-3 py-2 text-sm leading-relaxed outline-none focus:border-emerald-500 disabled:bg-slate-50 disabled:text-slate-400"
                    />

                    <div className="mt-2 flex items-center justify-between gap-2">
                      {cSubmitted ? (
                        <span className="text-xs font-bold text-green-600">✓ 선생님께 전달됨</span>
                      ) : ct.trim() ? (
                        <span className="text-xs text-amber-500">저장을 눌러 선생님께 전달하세요</span>
                      ) : (
                        <span className="text-xs text-slate-400">미작성</span>
                      )}
                      <button
                        type="button"
                        onClick={() => saveAnswer(c)}
                        disabled={savingId === c.id || locked || cSubmitted}
                        className={`shrink-0 rounded-lg px-4 py-1.5 text-sm font-bold text-white transition disabled:opacity-100 ${
                          cSubmitted ? "cursor-default bg-green-600" : "bg-emerald-600 hover:bg-emerald-700"
                        }`}
                      >
                        {savingId === c.id ? "저장 중..." : cSubmitted ? "✓ 전달 완료" : "저장"}
                      </button>
                    </div>

                    {ca?.teacher_answer ? (
                      <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/60 px-3 py-2.5">
                        <p className="text-[11px] font-black tracking-wide text-amber-700">선생님이 고쳐준 답변</p>
                        <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                          {ca.teacher_answer}
                        </p>
                      </div>
                    ) : null}

                    {cfb ? <FeedbackAccordion grades={cGrades} text={cfbText} /> : null}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div id="itv-print">
      <style>{PRINT_CSS}</style>

      <div className="print-only" style={{ marginBottom: 16, borderBottom: "2px solid #1e293b", paddingBottom: 8 }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: "#0f172a" }}>{printTitle()}</div>
        <div style={{ fontSize: 11, color: "#64748b", marginTop: 3 }}>세움스피치 · 출력일 {todayStr}</div>
      </div>

      <div className="no-print mb-4">
        <h2 className="font-bold text-seum-navy">
          {getCategoryLabel(assignment.category_key)}
          {subLabel && <span className="ml-2 text-seum-blue">· {subLabel}</span>} 면접
        </h2>
        <p className="text-sm text-slate-400">
          {isMaterialsTab
            ? "면접 준비에 필요한 자료를 다운로드하세요."
            : isDebateTab
            ? "주제를 선택하면 AI와 실전처럼 토론·토의합니다."
            : isSimulationTab
            ? "실전처럼 면접관 앞에서 답변을 녹음하고 피드백을 받습니다."
            : isMajorTab
            ? "학과를 선택하고 Day별 문제를 풀면 정답과 해설을 바로 확인할 수 있습니다."
            : isPtTab
            ? "제시문을 읽고 개요를 작성한 뒤, 실제처럼 발표를 녹음하고 피드백을 받습니다."
            : SPEECH_TABS.includes(activeTab)
            ? "작성 중인 내용은 자동 저장됩니다. 저장을 누르면 선생님께 전달되고, 다 고친 답변은 최종 완료를 눌러 스피치 훈련으로 연습하세요."
            : "작성 중인 내용은 자동 저장됩니다. 저장 버튼을 눌러야 선생님께 전달됩니다."}
        </p>
      </div>

      {assignment.concept && (
        <div data-guide="iv-concept" className="no-print mb-4 rounded-xl border border-blue-100 bg-blue-50/60 px-4 py-3">
          <p className="text-[11px] font-black tracking-wide text-seum-blue">내 면접 컨셉</p>
          <p className="mt-0.5 text-base font-bold text-seum-navy">{assignment.concept}</p>
          <p className="mt-1 text-xs text-slate-500">
            선생님이 정해준 방향이에요. 답변과 활동이 이 컨셉과 이어지도록 써보세요.
          </p>
        </div>
      )}

      {locked && (
        <div className="no-print mb-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-700">
          수강이 종료되어 답변 저장은 할 수 없습니다. 받은 질문과 첨삭은 계속 확인하실 수 있습니다.
        </div>
      )}

      <div data-guide="iv-tabs" className="no-print mb-5 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
        {tabs.map((t) => {
          const on = activeTab === t.key;
          const lockedTab = isLocked(t.key);
          return (
            <button
              key={t.key}
              type="button"
              onClick={() =>
                lockedTab
                  ? alert(`${t.label}은(는) 아직 열리지 않았어요.\n수업 진도에 맞춰 선생님이 열어주면 볼 수 있어요.`)
                  : setActiveTab(t.key)
              }
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                lockedTab
                  ? "cursor-not-allowed bg-slate-50 text-slate-300"
                  : on
                  ? "bg-seum-blue text-white"
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              }`}
            >
              {lockedTab && <span className="mr-1">🔒</span>}
              {t.label}
            </button>
          );
        })}

        {materials.length > 0 && (
          <button
            type="button"
            onClick={() => setActiveTab("materials")}
            className={`ml-auto rounded-full px-4 py-1.5 text-sm font-bold transition ${
              isMaterialsTab
                ? "bg-seum-navy text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            자료집 다운로드
          </button>
        )}

        {/* 현장 모의면접 — 학원에서 선생님이 진행할 때 내 핸드폰으로 대답을 같이 녹음 */}
        {isUniv && (
          <button
            type="button"
            onClick={() => setLiveRoom(true)}
            className={`${materials.length > 0 ? "" : "ml-auto "}rounded-full border border-seum-blue bg-white px-4 py-1.5 text-sm font-bold text-seum-blue transition hover:bg-blue-50`}
          >
            🎙 현장 면접 대기
          </button>
        )}
      </div>

      {liveRoom && <LiveMockRoom onClose={() => setLiveRoom(false)} />}

      {/* 공무원 등: 직렬 버튼 */}
      {showSeriesPicker && (
        <div className="no-print mb-5">
          <p className="mb-2 text-xs font-bold text-slate-500">직렬 선택</p>
          <div className="flex flex-wrap gap-2">
            {seriesList.map((s) => {
              const on = activeSeries === s.key;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setActiveSeries(on ? null : s.key)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                    on
                      ? "bg-seum-navy text-white"
                      : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 대입: 학교 → 학과 → 전형 드롭다운 */}
      {showUnivPicker && (
        <div data-guide="iv-univ">
          <UnivQuestionPicker studentId={studentId} value={univPick} onSelect={setUnivPick} />
        </div>
      )}

      {/* 편입: 학교 → 학과 드롭다운 */}
      {showTransferPicker && (
        <div className="no-print mb-5 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
          <SchoolMajorSelect
            items={transferList}
            value={activeSeries}
            onChange={pickTransfer}
            loading={loadingTransfer}
          />
        </div>
      )}

      {canPrint && (
        <div className="no-print mb-4 flex items-center justify-between">
          <span className="text-xs text-slate-400">총 {questions.length}문항</span>
          <button
            type="button"
            data-guide="iv-print"
            onClick={() => window.print()}
            className="rounded-lg border border-slate-300 bg-white px-4 py-1.5 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
          >
            인쇄 / PDF 저장
          </button>
        </div>
      )}

      {renderBody()}

      {/* 스피치 연습 창 */}
      {drillQ && (
        <SpeechDrill
          studentId={studentId}
          question={drillQ}
          answer={drillQ._answer}
          tabKey={activeTab}
          onClose={() => setDrillQ(null)}
        />
      )}

      {/* 탭을 처음 눌렀을 때 한 번만 뜨는 안내
          생기부는 질문이 온 뒤에 안내한다 (빈 탭에서 보고 지나가지 않게) */}
      {seenGuides && activeTab && !loadingQ &&
        !(activeTab === "saenggibu" && questions.length === 0) && (
        <GuideTour
          userId={studentId}
          guideKey={`iv-${activeTab}`}
          seen={seenGuides}
          onDone={(next) => setSeenGuides(next)}
        />
      )}
    </div>
  );
}