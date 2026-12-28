import type { Metadata } from "next";
import Home from "@/features/home/Home";
import { createPageMetadata, pages } from "@/features/seo/siteConfig";

export const metadata: Metadata = createPageMetadata(pages.home);

export default function HomePage() {
  return <Home />;
}
