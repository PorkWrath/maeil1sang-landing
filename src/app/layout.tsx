import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "매일한상 - 대구 프리미엄 도시락 배달",
  description:
    "사장이 직접 만들고 직접 배달합니다. 삼성웰스토리·현대그린푸드·동원홈푸드 식자재 사용. 대구 직장인 200곳 선택.",
  openGraph: {
    title: "매일한상 - 대구 프리미엄 도시락 배달",
    description:
      "사장이 직접 만들고 직접 배달합니다. 삼성웰스토리·현대그린푸드·동원홈푸드 식자재 사용. 대구 직장인 200곳 선택.",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
