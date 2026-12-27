import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { SITE_NAME, SITE_URL, realEstateAgentJsonLd } from "@/lib/seo";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { PageTransition } from "@/components/motion/PageTransition";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Plots in Navi Mumbai`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Independent plot advisory for Navi Mumbai — residential and commercial plots in Ulwe, Kharghar, Panvel, Taloja and Dronagiri, with documents checked first.",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${plusJakarta.variable} ${dmSans.variable}`}
    >
      <body>
        <noscript>
          <style>{`[data-anim]{opacity:1 !important;transform:none !important;filter:none !important;clip-path:none !important;}`}</style>
        </noscript>
        <MotionConfig reducedMotion="user">
          <SmoothScroll>
            <PageTransition>{children}</PageTransition>
          </SmoothScroll>
        </MotionConfig>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateAgentJsonLd()) }}
        />
      </body>
    </html>
  );
}
