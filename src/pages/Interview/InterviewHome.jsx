import InterviewHero from "../../components/interview/InterviewHero";
import InterviewFields from "../../components/interview/InterviewFields";
import InterviewCourses from "../../components/interview/InterviewCourses";
import InterviewReviews from "../../components/interview/InterviewReviews";
import InterviewGallery from "../../components/interview/InterviewGallery";
import Branches from "../../components/Branches";

/**
 * 세움면접 메인 (/interview)
 *
 * 위에서부터: 첫 화면 → 면접 분야 3개 → 교육과정 → 합격후기 → 교육 현장 → 지점 안내
 * 각 칸의 글은 src/interviewConfig.js 에서 고친다.
 */
export default function InterviewHome() {
  return (
    <>
      <InterviewHero />
      <InterviewFields />
      <InterviewCourses />
      <InterviewReviews />
      <InterviewGallery />
      <Branches />
    </>
  );
}
