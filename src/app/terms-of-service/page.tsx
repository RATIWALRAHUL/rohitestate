import { SmartHeader } from "@/components/layout/SmartHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { CONTACT, pageMetadata } from "@/lib/seo";
import styles from "../privacy-policy/Legal.module.css";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "Terms and conditions governing informational use, property listings, pricing references, and advisory services on PlotInNaviMumbai.com.",
  path: "/terms-of-service",
  keywords: [
    "PlotInNaviMumbai terms of service",
    "real estate disclaimer Navi Mumbai",
    "plot advisory terms and conditions",
  ],
});

export default function TermsOfServicePage() {
  return (
    <div className={styles.page}>
      <SmartHeader />

      <main>

      <section className={styles.hero}>
        <span className={styles.heroWord} aria-hidden>
          TERMS
        </span>
        <div className={styles.container}>
          <div className={styles.heroInner}>
            <p className={styles.eyebrow}>Legal &amp; Disclaimer</p>
            <h1 className={styles.title}>Terms of Service</h1>
            <p className={styles.updated}>Last updated: December 2026</p>
          </div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          <div className={styles.article}>
            <div className={styles.block}>
              <h2 className={styles.heading}>1. Informational Purpose Only</h2>
              <p className={styles.text}>
                PlotInNaviMumbai.com provides
                independent property information and site-visit coordination for educational and
                guidance purposes. Nothing published on this website constitutes a binding legal
                offer, allotment letter, or financial advice.
              </p>
            </div>

            <div className={styles.block}>
              <h2 className={styles.heading}>2. Project Details, Pricing &amp; Availability</h2>
              <p className={styles.text}>
                Plot sizes, layout visuals, amenities, timelines, and indicative prices displayed
                on this website are subject to change without prior notice based on project
                updates, inventory availability, and statutory approvals. Always verify final
                specifications in the official agreement and MahaRERA portal.
              </p>
            </div>

            <div className={styles.block}>
              <h2 className={styles.heading}>3. Independent Due Diligence</h2>
              <p className={styles.text}>
                While our advisory follows a documentation-first approach and shares available
                approvals, 7/12 extracts, and MahaRERA registration details, buyers are strongly
                encouraged to conduct independent legal verification with their own advocate
                before entering into any sale agreement or financial commitment.
              </p>
            </div>

            <div className={styles.block}>
              <h2 className={styles.heading}>4. Images &amp; Visual Representations</h2>
              <p className={styles.text}>
                Some imagery on project pages may include architectural renders, artist
                impressions, or representative photography alongside actual site photographs.
                Actual site conditions and developed features should be inspected during your
                in-person site visit.
              </p>
            </div>

            <div className={styles.block}>
              <h2 className={styles.heading}>5. Limitation of Liability</h2>
              <p className={styles.text}>
                PlotInNaviMumbai.com shall not be held liable for
                any indirect, incidental, or consequential loss arising from reliance on
                preliminary website content without completing official verification and site
                inspection.
              </p>
            </div>

            <div className={styles.block}>
              <h2 className={styles.heading}>6. Intellectual Property</h2>
              <p className={styles.text}>
                All original editorial text, design, branding, and custom assets on
                PlotInNaviMumbai.com are protected under applicable copyright laws and may not be
                copied or republished without prior written permission.
              </p>
            </div>

            <div className={styles.block}>
              <h2 className={styles.heading}>7. Contact &amp; Updates</h2>
              <p className={styles.text}>
                We may update these Terms of Service periodically to reflect operational or
                regulatory changes. For any clarification regarding these terms, reach out to:
              </p>
              <div className={styles.contactCard}>
                <strong>PlotInNaviMumbai.com — Independent Land Advisory</strong>
                <span>Office: {CONTACT.address}</span>
                <span>
                  Phone / WhatsApp:{" "}
                  <a href={CONTACT.tel}>{CONTACT.phoneDisplay}</a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      </main>

      <SiteFooter />
      <FloatingActions />
    </div>
  );
}
