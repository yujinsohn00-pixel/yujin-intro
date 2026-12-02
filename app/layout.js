import "./globals.css";

export const metadata = {
  title: "손유진 | 한 번 정리해 두면 모두가 편해지는 일",
  description: "한 번 정리해 두면 모두가 편해지는 일에 진심인 손유진입니다.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
