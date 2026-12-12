import { lazy, Suspense, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { supabase } from "../../lib/supabase";
import AvailabilityTab from "./AvailabilityTab";
import AttendanceTab from "./AttendanceTab";
import TeacherHomeworkTab from "./TeacherHomeworkTab";
import TeacherChatTab from "./TeacherChatTab";
import TeacherNotificationsTab from "./TeacherNotificationsTab";
import TeacherSettlementTab from "./TeacherSettlementTab";
import StudentMaterialsView from "../../components/StudentMaterialsView";
import TeacherInterviewTab from "./TeacherInterviewTab";
import TeacherMockPanel from "./TeacherMockPanel";
import ReviewsPanel from "./ReviewsPanel";
// 화상 수업(LiveKit)은 용량이 커서 메뉴를 열 때만 불러온다
const OnlineClassRoom = lazy(() => import("../student/OnlineClassRoom"));
import TeacherMemosTab from "./TeacherMemosTab";
import TeacherMyPageTab from "./TeacherMyPageTab";
import TeacherStudentsTab from "./TeacherStudentsTab";
import GuideTour from "../../components/GuideTour";

const MENUS = [
  { key: "schedule", label: "내 스케줄" },
  { key: "students", label: "내 학생" },
  { key: "attendance", label: "출석 체크" },
  { key: "homework", label: "숙제 피드백" },
  { key: "interview_group", label: "단체반 수업" },
  { key: "interview_one", label: "1:1 수업" },
  { key: "mock", label: "모의면접" },
  { key: "reviews", label: "면접 후기" },
  { key: "online", label: "온라인 수업" },
  { key: "materials", label: "학생 자료함" },
  { key: "chat", label: "학생 채팅" },
  { key: "notifications", label: "알림" },
  { key: "settlement", label: "수업 정산" },
  { key: "memos", label: "받은 상담 메모" },
  { key: "mypage", label: "마이페이지" },
];

export default function TeacherLayout() {
  const { profile, signOut } = useAuth();

  // 어느 메뉴를 보고 있는지 주소에 남긴다 (?tab=schedule).
  // 그래야 브라우저 뒤로가기가 로그인 화면이 아니라 이전 메뉴로 간다.
  const [searchParams, setSearchParams] = useSearchParams();
  const tabFromUrl = searchParams.get("tab");
  const active = MENUS.some((m) => m.key === tabFromUrl) ? tabFromUrl : "schedule";
  const setActive = (key) => {
    if (key === active) return;
    setSearchParams({ tab: key });   // 기록에 쌓여서 뒤로가기가 동작한다
  };

  const [menuOpen, setMenuOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const [seenGuides, setSeenGuides] = useState(null);   // 안내를 본 메뉴

  const loadUnread = async () => {
    if (!profile) return;
    const { data } = await supabase
      .from("notifications")
      .select("id")
      .eq("user_id", profile.id)
      .is("read_at", null);
    setUnread(data ? data.length : 0);
  };

  useEffect(() => {
    if (profile) loadUnread();
  }, [profile]);

  // 어느 메뉴의 안내를 이미 봤는지
  useEffect(() => {
    if (!profile?.id) return;
    (async () => {
      const { data } = await supabase
        .from("profiles")
        .select("seen_guides")
        .eq("id", profile.id)
        .maybeSingle();
      setSeenGuides(data?.seen_guides ?? {});
    })();
  }, [profile?.id]);

  useEffect(() => {
    if (!profile) return;
    const channel = supabase
      .channel(`tnotif-${profile.id}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${profile.id}`,
        },
        () => loadUnread()
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [profile]);

  const handleLogout = async () => {
    await signOut();
    window.location.href = "/home";
  };

  const current = MENUS.find((m) => m.key === active);

  const renderContent = () => {
    switch (active) {
      case "schedule":
        return <AvailabilityTab />;
      case "students":
        return <TeacherStudentsTab teacherId={profile.id} />;
      case "attendance":
        return <AttendanceTab />;
      case "homework":
        return <TeacherHomeworkTab teacherId={profile.id} />;
      case "interview_group":
        return <TeacherInterviewTab teacherId={profile.id} courseType="group" />;
      case "interview_one":
        return <TeacherInterviewTab teacherId={profile.id} courseType="oneonone" />;
      case "mock":
        return <TeacherMockPanel teacherId={profile.id} />;
      case "reviews":
        return <ReviewsPanel teacherId={profile.id} />;
      case "online":
        return <Suspense fallback={<p className="py-10 text-center text-sm text-slate-400">불러오는 중…</p>}><OnlineClassRoom userId={profile.id} staff /></Suspense>;
      case "materials":
        return <StudentMaterialsView teacherId={profile.id} />;
      case "chat":
        return <TeacherChatTab teacherId={profile.id} onRead={loadUnread} />;
      case "notifications":
        return (
          <TeacherNotificationsTab
            userId={profile.id}
            onGoTab={(tab) => setActive(tab)}
            onRead={loadUnread}
          />
        );
      case "settlement":
        return <TeacherSettlementTab teacherId={profile.id} />;
      case "memos":
        return <TeacherMemosTab teacherId={profile.id} />;
      case "mypage":
        return <TeacherMyPageTab teacherId={profile.id} />;
      default:
        return (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <p className="text-slate-400">
              [{current?.label}] 화면은 다음 단계에서 만들 예정입니다.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* 데스크탑 사이드바 */}
      <aside className="sticky top-0 hidden h-screen w-60 flex-shrink-0 flex-col border-r border-slate-200 bg-white md:flex">
        <div className="border-b border-slate-200 px-6 py-5">
          <p className="text-lg font-bold text-seum-navy">세움스피치</p>
          <p className="text-xs text-slate-400">강사실</p>
        </div>

        <nav className="flex-1 px-3 py-4">
          {MENUS.map((m) => (
            <button
              key={m.key}
              onClick={() => setActive(m.key)}
              className={`mb-1 flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-medium transition ${
                active === m.key
                  ? "bg-seum-blue text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <span>{m.label}</span>
              {m.key === "notifications" && unread > 0 ? (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
                  {unread}
                </span>
              ) : null}
            </button>
          ))}
        </nav>

        <div className="border-t border-slate-200 p-3">
          <button
            onClick={() => (window.location.href = "/home")}
            className="mb-1 block w-full rounded-lg px-4 py-2 text-left text-sm text-slate-500 hover:bg-slate-100"
          >
            ← 홈으로
          </button>
          <button
            onClick={handleLogout}
            className="block w-full rounded-lg px-4 py-2 text-left text-sm text-slate-500 hover:bg-slate-100"
          >
            로그아웃
          </button>
        </div>
      </aside>

      <div className="flex w-full flex-col">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 md:px-8">
          <div className="flex items-center gap-3">
            {/* 햄버거 (모바일만) */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 md:hidden"
            >
              {menuOpen ? (
                <span className="text-lg leading-none">✕</span>
              ) : (
                <span className="flex flex-col gap-1">
                  <span className="block h-0.5 w-5 bg-slate-600" />
                  <span className="block h-0.5 w-5 bg-slate-600" />
                  <span className="block h-0.5 w-5 bg-slate-600" />
                </span>
              )}
              {unread > 0 && !menuOpen ? (
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
              ) : null}
            </button>
            <div>
              <h1 className="text-lg font-bold text-seum-navy">{current?.label}</h1>
              <p className="text-xs text-slate-400">
                {profile?.name ?? "선생님"}님 환영합니다
              </p>
            </div>
          </div>
          <button
            onClick={() => (window.location.href = "/home")}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-500 md:hidden"
          >
            홈
          </button>
        </header>

        {/* 모바일: 햄버거 펼침 메뉴 */}
        {menuOpen ? (
          <nav className="border-b border-slate-200 bg-white px-4 py-2 md:hidden">
            {MENUS.map((m) => (
              <button
                key={m.key}
                onClick={() => { setActive(m.key); setMenuOpen(false); }}
                className={`mb-1 flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-medium transition ${
                  active === m.key
                    ? "bg-seum-blue text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <span>{m.label}</span>
                {m.key === "notifications" && unread > 0 ? (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
                    {unread}
                  </span>
                ) : null}
              </button>
            ))}
          </nav>
        ) : null}

        <main className="flex-1 p-4 md:p-8">{renderContent()}</main>
      </div>

      {/* 메뉴를 처음 눌렀을 때 한 번만 뜨는 안내 */}
      {seenGuides && profile?.id && (
        <GuideTour
          userId={profile.id}
          guideKey={`t-${active}`}
          seen={seenGuides}
          onDone={(next) => setSeenGuides(next)}
        />
      )}
    </div>
  );
}