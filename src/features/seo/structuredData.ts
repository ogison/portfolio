import { pages, SITE_NAME, SITE_URL } from "./siteConfig";
import { contactLinks } from "@/features/message/contactUtils";
import { resolveWorks } from "@/features/shop/works";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const toUrl = (path: string) => `${SITE_URL}${path}`;

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "ogison",
  alternateName: "ogison999",
  jobTitle: "Product Developer",
  url: toUrl("/"),
  image: toUrl("/images/avatar.png"),
  // 同名の企業・アーティストと区別してもらうため、本人のアカウントを明示する。
  sameAs: Object.values(contactLinks),
  knowsAbout: [
    "React",
    "Next.js",
    "JavaScript",
    "Python",
    "Java",
    "Spring",
    "AWS",
    "LangChain",
    "LangGraph",
  ],
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  alternateName: ["ogison ポートフォリオ", "Portfolio ogison"],
  url: toUrl("/"),
  inLanguage: "ja",
  publisher: { "@id": PERSON_ID },
};

/** `/` 用。サイト名（WebSite）はルートページに置かないと Google に読まれない。 */
export const titlePageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    website,
    {
      "@type": "ProfilePage",
      "@id": `${toUrl("/")}#webpage`,
      url: toUrl("/"),
      name: pages.title.title,
      description: pages.title.description,
      inLanguage: "ja",
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: person,
    },
  ],
};

/** `/shop` 用。 */
export const shopPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${toUrl(pages.shop.path)}#webpage`,
  url: toUrl(pages.shop.path),
  name: pages.shop.title,
  description: pages.shop.description,
  inLanguage: "ja",
  isPartOf: { "@id": WEBSITE_ID },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: resolveWorks("ja").map((work, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: work.title,
        description: work.description.replaceAll("\n", ""),
        url: work.link,
        creator: { "@type": "Person", "@id": PERSON_ID, name: "ogison", url: toUrl("/") },
      },
    })),
  },
};
