import type { Metadata } from "next";
import StartScreen from "@/components/StartScreen";
import JsonLd from "@/features/seo/JsonLd";
import { createPageMetadata, pages } from "@/features/seo/siteConfig";
import { titlePageJsonLd } from "@/features/seo/structuredData";

export const metadata: Metadata = createPageMetadata(pages.title);

export default function Page() {
  return (
    <>
      <JsonLd data={titlePageJsonLd} />
      <StartScreen />
    </>
  );
}
