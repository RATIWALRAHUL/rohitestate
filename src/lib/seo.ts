import type { Metadata } from "next";

export const SITE_NAME = "PlotInNaviMumbai";
// shortcut: pointed at the .vercel.app URL because plotinnavimumbai.com's
// domain alias is currently stale/broken; switch back once that's fixed.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://rohitestate-five.vercel.app";

export const CONTACT = {
  phoneDisplay: "+91 74248 45316",
  phoneE164: "+917424845316",
  whatsapp: "https://wa.me/917424845316",
  tel: "tel:+917424845316",
  address:
    "2nd Floor, Centre Point, S.No. 34-A, Kolkhe, Mumbai-Pune Highway, Phalaspe Phata, Panvel, Raigad 410221",
  // shortcut: footer shows this shorter display form (matches the approved design reference); the fuller address above is for schema/legal use.
  addressShort: "2nd Floor, Centre Point, Phalaspe Phata, Panvel, Raigad 410221",
};

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}

// Escapes "<" so JSON-LD injected via dangerouslySetInnerHTML can't break out
// of its <script> tag (e.g. an admin-entered name/description containing
// "</script><script>...").
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const DEFAULT_KEYWORDS = [
  "plots in Navi Mumbai",
  "NA plots in Panvel",
  "residential plots Navi Mumbai",
  "land in Navi Mumbai",
  "gated plotted township Panvel",
  "MahaRERA registered plots Navi Mumbai",
  "plots near Navi Mumbai Airport",
  "plots near Atal Setu",
  "Ulwe plots",
  "Kharghar plots",
  "Taloja plots",
  "Dronagiri plots",
  "clear title land Navi Mumbai",
  "NAINA plots Panvel",
  "PlotInNaviMumbai",
];

export function pageMetadata({
  title,
  description,
  path = "/",
  keywords,
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    keywords: keywords && keywords.length > 0 ? keywords : DEFAULT_KEYWORDS,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, locale: "en_IN", type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function realEstateAgentJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: SITE_NAME,
    url: SITE_URL,
    telephone: CONTACT.phoneE164,
    areaServed: ["Ulwe", "Kharghar", "Panvel", "Taloja", "Dronagiri"],
    address: { "@type": "PostalAddress", streetAddress: CONTACT.address },
  };
}

export function realEstateListingJsonLd(project: {
  name: string;
  slug: string;
  description: string;
  location: string;
  land_area: string;
  plot_sizes: string;
  heroImage: string;
  gallery: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: project.name,
    description: project.description,
    url: absoluteUrl(`/properties/${project.slug}`),
    image: [project.heroImage, ...project.gallery].filter(Boolean).map((p) => absoluteUrl(p)),
    address: { "@type": "PostalAddress", addressLocality: project.location, addressRegion: "Maharashtra", addressCountry: "IN" },
    additionalProperty: [
      { "@type": "PropertyValue", name: "Land Area", value: project.land_area },
      { "@type": "PropertyValue", name: "Plot Sizes", value: project.plot_sizes },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function blogPostingJsonLd(post: {
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  author: string;
  publishedAt: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: [absoluteUrl(post.coverImage)],
    author: { "@type": "Person", name: post.author },
    datePublished: post.publishedAt,
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
