import type { Metadata } from "next";
import JsonLd from "@/features/seo/JsonLd";
import { createPageMetadata, pages } from "@/features/seo/siteConfig";
import { shopPageJsonLd } from "@/features/seo/structuredData";
import WorksPageContent from "@/features/shop/WorksPageContent";

export const metadata: Metadata = createPageMetadata(pages.shop);

export default function WorksPage() {
  return (
    <>
      <JsonLd data={shopPageJsonLd} />
      <WorksPageContent />
    </>
  );
}
