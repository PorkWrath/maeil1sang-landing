import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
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
    <html lang="ko" className={`${notoSansKr.variable} scroll-smooth antialiased`}>
      <body className={`${notoSansKr.className} min-h-screen font-sans`}>
        {children}
      </body>
    </html>
  );
}
