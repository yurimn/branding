import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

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
    <html lang="ko">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
