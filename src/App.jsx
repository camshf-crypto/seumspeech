import { useEffect } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { initNativePush } from "./lib/nativePush";
import Header from "./components/Header";
import InterviewHeader from "./components/interview/InterviewHeader";
import FloatingQuick from "./components/FloatingQuick";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Intro from "./pages/Intro";
import Online from "./pages/Online";
import Home from "./pages/Home";
import InterviewHome from "./pages/Interview/InterviewHome";
import HighSchool from "./pages/Interview/HighSchool";
import University from "./pages/Interview/University";
import Transfer from "./pages/Interview/Transfer";
import Graduate from "./pages/Interview/Graduate";
import InterviewCourse from "./pages/Interview/InterviewCourse";
import InterviewAbout from "./pages/Interview/InterviewAbout";
import EnrollPage from "./components/EnrollPage";
import OnlineEnroll from "./pages/OnlineEnroll";
import Checkout from "./pages/Checkout";
import About from "./pages/About";
import Teachers from "./pages/Teachers";
import LocationPage from "./pages/Location";
import OneOnOne from "./pages/OneOnOne";
import CoursePage from "./pages/CoursePage";
import DiagnosisPage from "./pages/DiagnosisPage";
import Corp from "./pages/Corp";
import Reviews from "./pages/Reviews";
import Consult from "./pages/Consult";
import Notice from "./pages/Notice";
import KidsSpeech from "./pages/KidsSpeech";
import KidsLogic from "./pages/KidsLogic";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
// ⚠️ 아래 경로는 EnrollmentRequestForm.jsx 가 실제로 있는 위치에 맞게 고칠 것
import EnrollmentRequestForm from "./pages/student/EnrollmentRequestForm";
import AcademyLayout from "./components/academy/AcademyLayout";
import AcademyHome from "./pages/Academy/AcademyHome";
import AcademyMethod from "./pages/Academy/AcademyMethod";
import AcademyElementary from "./pages/Academy/AcademyElementary";
import AcademyMiddle from "./pages/Academy/AcademyMiddle";
import AcademyHigh from "./pages/Academy/AcademyHigh";
import AcademyElements from "./pages/Academy/AcademyElements";
import AcademySai from "./pages/Academy/AcademySai";
import AcademyConsult from "./pages/Academy/AcademyConsult";
import AcademyCenter from "./pages/Academy/AcademyCenter";
import AcademyBriefing from "./pages/Academy/AcademyBriefing";
import AdminLayout from "./pages/admin/AdminLayout";
import TeacherLayout from "./pages/teacher/TeacherLayout";
import StudentLayout from "./pages/student/StudentLayout";

export default function App() {
  const { pathname } = useLocation();

  // 앱(안드로이드)에서 열렸을 때 푸시 알림 등록 — 웹에서는 아무것도 안 함
  // ⚠️ 아래 if 문들보다 반드시 위에 있어야 함 (중간 return 때문에)
  useEffect(() => {
    initNativePush();
  }, []);

  const isIntro = pathname === "/";

  if (isIntro) {
    return (
      <div className="min-h-screen bg-white font-sans text-slate-900">
        <Routes>
          <Route path="/" element={<Intro />} />
        </Routes>
        <Footer />
      </div>
    );
  }

  // 온라인 스피치 클래스 — 자체 상단 바가 있어서 스피치 헤더·오른쪽 메뉴 없이
  //   온라인 수강신청(/online/apply)과 온라인 결제(/online/checkout)도 여기
  if (pathname === "/online" || pathname.startsWith("/online/")) {
    return (
      <div className="min-h-screen bg-white pb-20 font-sans text-slate-900 lg:pb-0">
        <Routes>
          <Route path="/online" element={<Online />} />
          <Route path="/online/apply" element={<OnlineEnroll />} />
          <Route path="/online/enroll" element={<OnlineEnroll />} />
          <Route path="/online/checkout" element={<Checkout />} />
        </Routes>
        <Footer />
      </div>
    );
  }

  // 세움영재원 — 메뉴와 로고는 스피치와 같은 모양, 푸터는 같은 것
  if (pathname === "/gifted" || pathname.startsWith("/gifted/")) {
    return (
      <div className="min-h-screen bg-white font-sans text-slate-900">
        <AcademyLayout>
          <Routes>
            <Route path="/gifted" element={<AcademyHome />} />
            <Route path="/gifted/method" element={<AcademyMethod />} />
            <Route path="/gifted/elementary" element={<AcademyElementary />} />
            <Route path="/gifted/middle" element={<AcademyMiddle />} />
            <Route path="/gifted/high" element={<AcademyHigh />} />
            <Route path="/gifted/elements" element={<AcademyElements />} />
            <Route path="/gifted/sai" element={<AcademySai />} />
            <Route path="/gifted/consultation" element={<AcademyConsult />} />
            <Route path="/gifted/center" element={<AcademyCenter />} />
            <Route path="/gifted/briefing" element={<AcademyBriefing />} />
            <Route path="/gifted/*" element={<Navigate to="/gifted" replace />} />
          </Routes>
        </AcademyLayout>
        <Footer />
      </div>
    );
  }

  // 회원 등록 — 로그인 없이 누구나. 아이패드 현장 등록 / 문자로 보낸 링크
  if (pathname === "/join") {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-10">
        <Routes>
          <Route path="/join" element={<EnrollmentRequestForm />} />
        </Routes>
      </div>
    );
  }

  // 로그인/회원가입 — 헤더·푸터 없이 전체화면
  if (pathname === "/login" || pathname === "/signup") {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    );
  }

  // 원장 어드민 — 원장만
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return (
      <Routes>
        <Route
          path="/admin"
          element={
            <ProtectedRoute allow={["master"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        />
      </Routes>
    );
  }

  // 선생님 강사실 — 선생님 + 원장 ('/teachers' 강사소개와 구분)
  if (pathname === "/teacher" || pathname.startsWith("/teacher/")) {
    return (
      <Routes>
        <Route
          path="/teacher"
          element={
            <ProtectedRoute allow={["teacher", "master"]}>
              <TeacherLayout />
            </ProtectedRoute>
          }
        />
      </Routes>
    );
  }

  // 학생 내 강의실 — 학생만
  if (pathname === "/my" || pathname.startsWith("/my/")) {
    return (
      <Routes>
        <Route
          path="/my"
          element={
            <ProtectedRoute allow={["student"]}>
              <StudentLayout />
            </ProtectedRoute>
          }
        />
      </Routes>
    );
  }

  // 면접 사이트면 면접 전용 헤더, 아니면 스피치 헤더
  const isInterview = pathname.startsWith("/interview");

  // 메인 페이지(/home, /interview)는 첫 화면이 헤더 뒤까지 꽉 차야 하므로 위 여백 없음
  // 나머지 페이지는 헤더 높이만큼 위 여백 (모바일 64px · PC 124px)
  const isMain =
    pathname === "/home" ||
    pathname === "/interview";

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {isInterview ? <InterviewHeader /> : <Header />}
      <FloatingQuick />
      <main className={isMain ? "" : "pt-16 md:pt-[124px]"}>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/interview" element={<InterviewHome />} />
          <Route path="/interview/high" element={<HighSchool />} />
          <Route path="/interview/exam" element={<University />} />
          <Route path="/interview/transfer" element={<Transfer />} />
          <Route path="/interview/grad" element={<Graduate />} />
          <Route path="/interview/public" element={<InterviewCourse key="public" path="public" />} />
          <Route path="/interview/public-local" element={<InterviewCourse key="public-local" path="public-local" />} />
          <Route path="/interview/public-seoul" element={<InterviewCourse key="public-seoul" path="public-seoul" />} />
          <Route path="/interview/public-military" element={<InterviewCourse key="public-military" path="public-military" />} />
          <Route path="/interview/company" element={<InterviewCourse key="company" path="company" />} />
          <Route path="/interview/company-ncs" element={<Navigate to="/interview/company" replace />} />
          <Route path="/interview/company-debate" element={<InterviewCourse key="company-debate" path="company-debate" />} />
          <Route path="/interview/career" element={<InterviewCourse key="career" path="career" />} />
          <Route path="/interview/executive" element={<InterviewCourse key="executive" path="executive" />} />
          <Route path="/interview/about" element={<InterviewAbout />} />
          <Route path="/interview/teachers" element={<Teachers />} />
          <Route path="/interview/location" element={<LocationPage />} />
          <Route path="/enroll" element={<EnrollPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/about" element={<About />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/location" element={<LocationPage />} />
          <Route path="/special/oneonone" element={<OneOnOne />} />
          <Route path="/course/:slug" element={<CoursePage />} />
          <Route path="/diagnosis" element={<DiagnosisPage />} />
          <Route path="/corp" element={<Corp />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/consult" element={<Consult />} />
          <Route path="/notice" element={<Notice />} />
          <Route path="/kids/speech" element={<KidsSpeech />} />
          <Route path="/kids/logic" element={<KidsLogic />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}