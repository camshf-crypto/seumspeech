/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        seum: {
          navy: "#102B55",
          blue: "#2f6fdb",
          dark: "#26304f",
        },
        // 리뉴얼(v9) 디자인 색
        gold: { DEFAULT: "#C5AC7D", dark: "#9B814F", light: "#E9E2D3" },
        ivory: "#FAF8F3",
        ink: "#18243A",
        deep: "#0B203F",
      },
      fontFamily: {
        sans: ["Pretendard", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
