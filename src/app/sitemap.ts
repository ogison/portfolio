import type { MetadataRoute } from "next";
import { pages, SITE_URL } from "@/features/seo/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pages).map(({ path }) => ({ url: `${SITE_URL}${path}` }));
}
