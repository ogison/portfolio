import type { MetadataRoute } from "next";
import { SITE_URL } from "@/features/seo/siteConfig";

// /_next/ は拒否しないこと。JS と CSS が読めず、Google が画面を描画できなくなる。
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
