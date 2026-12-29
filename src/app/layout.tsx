import type { Metadata, Viewport } from "next";
import { DotGothic16, Press_Start_2P } from "next/font/google";
import { LocaleProvider } from "@/features/i18n/LocaleProvider";
import { pages, SITE_URL } from "@/features/seo/siteConfig";
import "./globals.css";

const pressStart2P = Press_Start_2P({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-press-start-2p",
});

// 日本語は文字範囲ごとに細かく分割されて配信され、使う分だけ読み込まれる。
// 全部を先読みすると重くなるので preload はしない。
const dotGothic16 = DotGothic16({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dot-gothic-16",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#e60012",
};

// canonical / openGraph / twitter は全ページへ引き継がれてしまうため、ここには書かない。
// ページごとに createPageMetadata で指定する。
export const metadata: Metadata = {
  title: pages.title.title,
  description: pages.title.description,
  keywords: [
    "ogison",
    "ポートフォリオ",
    "フルスタック",
    "React",
    "Next.js",
    "TypeScript",
    "8-bit",
    "レトロゲーム",
    "Web開発",
  ],
  authors: [{ name: "ogison" }],
  creator: "ogison",
  publisher: "ogison",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(SITE_URL),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "kGf0matDnhBKNGaFptGUpEggZz8BX5vWs4-uz3r6_wE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://unpkg.com/nes.css@2.3.0/css/nes.min.css" />
      </head>
      <body className={`${pressStart2P.variable} ${dotGothic16.variable}`}>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
