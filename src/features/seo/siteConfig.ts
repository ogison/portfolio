import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "https://portfolio-ogison.vercel.app"
).replace(/\/$/, "");

/** 検索結果に出るサイト名。og:site_name と WebSite 構造化データで必ず同じ値を使う。 */
export const SITE_NAME = "ogison";

const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "ogison - Product Developer のポートフォリオ",
};

interface PageSeo {
  path: string;
  title: string;
  description: string;
}

/** 実在するルートだけを置く。sitemap.ts がこの一覧をそのまま出力する。 */
export const pages = {
  title: {
    path: "/",
    title: "ogison | Product Developer のポートフォリオ",
    description:
      "ogison（Product Developer）のポートフォリオサイト。フェスカレ、PixelomなどのWebアプリ作品と、React・Next.js・Python・AWSなどのスキル、GitHub・X・Qiitaへのリンクをファミコン風RPGの画面で紹介しています。",
  },
  home: {
    path: "/home",
    title: "自己紹介・スキル・連絡先 | ogison",
    description:
      "ogisonの自己紹介、スキル（React・Next.js・Python・Java・AWS・LangChainなど）、GitHub・X・Qiitaの連絡先を、ファミコン風RPGのコマンド画面で紹介しています。",
  },
  shop: {
    path: "/shop",
    title: "作品一覧 | ogison",
    description:
      "ogisonが制作したWebアプリ・サイトの一覧。音楽フェス検索「フェスカレ」、ドット絵変換ツール「Pixelom」、割り勘計算アプリなどを紹介しています。",
  },
} satisfies Record<string, PageSeo>;

/**
 * ページ単位の metadata を作る。
 *
 * canonical と openGraph は layout に置くと全ページへ引き継がれ、
 * どのページも「正規 URL は /」と名乗ってインデックスから外れる。必ずページ側で指定すること。
 */
export function createPageMetadata({ path, title, description }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ja_JP",
      siteName: SITE_NAME,
      url: path,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@ogison999",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
