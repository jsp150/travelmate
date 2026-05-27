import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TripMate AI",
  description: "AI 기반 여행 준비 정보와 여행 절약 전략을 정리하는 MVP 서비스"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
