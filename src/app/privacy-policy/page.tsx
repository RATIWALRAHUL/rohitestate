import { SmartHeader } from "@/components/layout/SmartHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { CONTACT, pageMetadata } from "@/lib/seo";
import styles from "./Legal.module.css";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How PlotInNaviMumbai.com collects, uses, and protects your inquiry details when you request plot information or book a site visit.",
  path: "/privacy-policy",
  keywords: [
    "PlotInNaviMumbai privacy policy",
    "data protection Navi Mumbai plot advisory",
    "real estate inquiry privacy",
  ],
});

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.page}>
      <SmartHeader />

      <main>

      <section className={styles.hero}>
        <span className={styles.heroWord} aria-hidden>
          PRIVACY
        </span>
        <div className={styles.container}>
          <div className={styles.heroInner}>
            <p className={styles.eyebrow}>Legal &amp; Transparency</p>
            <h1 className={styles.title}>Privacy Policy</h1>
            <p className={styles.updated}>Last updated: December 2026</p>
          </div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          <div className={styles.article}>
            <div className={styles.block}>
              <h2 className={styles.heading}>1. Information We Collect</h2>
              <p className={styles.text}>
                When you submit an inquiry form, book a site visit, or contact us directly on
                PlotInNaviMumbai.com, we may collect:
              </p>
              <ul className={styles.list}>
                <li>Your full name and phone / WhatsApp number</li>
                <li>Preferred Navi Mumbai node, project of interest, and visit date</li>
                <li>Any requirements, budget range, or questions you voluntarily share</li>
                <li>Basic technical logs needed to keep the website secure and fast</li>
              </ul>
            </div>

            <div className={styles.block}>
              <h2 className={styles.heading}>2. How We Use Your Information</h2>
              <p className={styles.text}>
                We use your details strictly to provide honest, requested land advisory:
              </p>
              <ul className={styles.list}>
                <li>Sharing project details, brochures, MahaRERA numbers, and pricing ranges</li>
                <li>Coordinating guided site visits across Ulwe, Kharghar, Panvel, Taloja, and Dronagiri</li>
                <li>Sending follow-up confirmations via phone call or WhatsApp</li>
                <li>Responding to questions about title, NA approvals, or documentation</li>
              </ul>
            </div>

            <div className={styles.block}>
              <h2 className={styles.heading}>3. No Spam &amp; No Selling of Data</h2>
              <p className={styles.text}>
                We do not sell, rent, or trade your personal information to third-party marketing
                agencies or telecallers. Your details are only used by Rohit Kumawat and the
                authorized PlotInNaviMumbai.com advisory desk to assist with your inquiry.
              </p>
            </div>

            <div className={styles.block}>
              <h2 className={styles.heading}>4. Data Storage &amp; Security</h2>
              <p className={styles.text}>
                Inquiry submissions are stored securely in our protected database with
                authenticated admin access only. While we apply reasonable technical and
                organizational safeguards, no internet transmission can be guaranteed 100% secure.
              </p>
            </div>

            <div className={styles.block}>
              <h2 className={styles.heading}>5. Cookies &amp; Third-Party Services</h2>
              <p className={styles.text}>
                Our website uses minimal essential storage (for example, admin authentication
                cookies on protected routes). External links such as WhatsApp, maps, or official
                MahaRERA portals operate under their own respective privacy policies.
              </p>
            </div>

            <div className={styles.block}>
              <h2 className={styles.heading}>6. Your Choices &amp; Deletion Requests</h2>
              <p className={styles.text}>
                You may request to view, update, or permanently delete your inquiry details at any
                time by contacting us directly using the details below.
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
