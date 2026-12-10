# 세움스피치학원 홈페이지

React + Vite + Tailwind CSS 로 만든 세움스피치학원 메인 페이지입니다.

## 실행 방법

```bash
npm install      # 처음 한 번만
npm run dev      # 개발 서버 실행 → http://localhost:5173
```

빌드(배포용 파일 생성):

```bash
npm run build    # dist/ 폴더에 생성됨
npm run preview  # 빌드 결과 미리보기
```

## 사진 넣는 법

1. `public/images/` 폴더에 사진 파일을 넣습니다.
2. `src/config.js` 의 `IMAGES` 에 경로를 적습니다.

```js
export const IMAGES = {
  logo: "/images/logo.png",
  heroBg: "/images/hero.jpg",
  course1: "/images/course1.jpg",
  ...
};
```

사진을 비워두면("") 회색 자리표시가 보입니다.

## 전화번호 · 링크 · 메뉴 수정

전부 `src/config.js` 한 파일에서 관리합니다.
- `LINKS.tel` : 상담 전화번호
- `LINKS.kakao` : 카카오톡 상담 주소
- `NAV` : 헤더 메뉴
- `ADDRESS` : 주소 / 영업시간 / 사업자정보

## 폴더 구조

```
seumspeech-site/
├─ index.html
├─ package.json
├─ vite.config.js
├─ tailwind.config.js
├─ postcss.config.js
├─ public/
│  ├─ favicon.svg
│  └─ images/          ← 여기에 사진 넣기
└─ src/
   ├─ main.jsx
   ├─ App.jsx          ← 페이지 조립
   ├─ index.css
   ├─ config.js        ← ★ 사진/링크/메뉴 설정
   └─ components/
      ├─ common.jsx        (아이콘, 이미지 자리표시)
      ├─ Header.jsx        (헤더 + 메뉴)
      ├─ FloatingQuick.jsx (우측 상담/카톡 플로팅, 토글)
      ├─ Hero.jsx          (상단 히어로)
      ├─ Courses.jsx       (인기강좌 3개)
      ├─ Quote.jsx         (인용 문구)
      ├─ Steps.jsx         (8단계 학습법)
      ├─ Reviews.jsx       (수강생 후기)
      ├─ Location.jsx      (오시는 길)
      └─ Footer.jsx        (푸터)
```

## 배포 (Vercel)

1. GitHub 에 올린 뒤 Vercel 에 연결하거나
2. `npm run build` 후 `dist/` 폴더를 업로드

Framework Preset 은 자동으로 Vite 로 잡힙니다.
```

## 폴더 안내 (어디를 고치면 되나)

```
src/
├─ config.js              스피치 사이트 글·메뉴·연락처
├─ interviewConfig.js     면접 사이트 글·메뉴 (인사말, 분야, 과정, 합격후기)
├─ App.jsx                페이지 주소(라우터)
├─ components/            스피치 사이트 화면 조각 (Hero, Steps 8단계, Footer …)
│  └─ interview/          면접 사이트 화면 조각 (헤더, 첫 화면, 분야, 과정, 후기, 갤러리)
├─ pages/                 스피치 사이트 페이지
│  ├─ Interview/          면접 사이트 페이지 (메인 InterviewHome, 소개, 공무원·공기업·경력직 …)
│  ├─ student/            LMS 학생 화면
│  ├─ teacher/            LMS 선생님 화면
│  └─ admin/              LMS 원장 화면
├─ lib/                   Supabase 연결, 사진 불러오기(useSiteImage) 등 공통
└─ hook/                  여러 화면이 같이 쓰는 훅
public/images/            사이트 사진 (principal.jpg 원장, steps_bg.jpg 8단계 배경)
supabase/functions/       Edge Function
android/                  안드로이드 앱(Capacitor)
```

※ 면접 사이트 메뉴에서는 고입·대입·편입·대학원을 뺐다 (세움스피치학원은 취업 면접만).
  페이지 파일(HighSchool, University, Transfer, Graduate)은 남겨 두었으니 다시 쓰려면 interviewConfig.js 의 ITV_NAV 에 메뉴만 되살리면 된다.
