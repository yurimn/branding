import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yurim Lee",
  description:
    "A maker drawn to beauty, curiosity, and experiences people choose to stay with.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
