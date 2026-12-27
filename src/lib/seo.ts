import type { Metadata } from "next";

export const SITE_NAME = "PlotInNaviMumbai";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.plotinnavimumbai.com";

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

export function pageMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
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
