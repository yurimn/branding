import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { SiteNav } from "./components/SiteNav";
import { YoonseulBackground } from "./components/YoonseulBackground";
import "./globals.css";

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.classList.add(t);document.documentElement.style.colorScheme=t;}catch(e){}})();`;

export const metadata: Metadata = {
  title: "이유림 | Product Developer",
  description:
    "제품의 구조와 경험을 함께 만들고, 실제 사용자 앞에서 안정적으로 운영하는 Product Developer 이유림의 개인 사이트입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="yds-skip" href="#main-content">
          본문으로 바로가기
        </a>
        <YoonseulBackground />
        <SiteNav />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
