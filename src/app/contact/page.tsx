import { SmartHeader } from "@/components/layout/SmartHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { ContactForm } from "@/components/contact/ContactForm";
import { Pill } from "@/components/ui/Pill";
import { Reveal } from "@/components/motion/Reveal";
import { CONTACT, pageMetadata } from "@/lib/seo";
import styles from "./Contact.module.css";

export const metadata = pageMetadata({
  title: "Contact Us — Book a Site Visit in Navi Mumbai",
  description:
    "Speak directly with Rohit Kumawat for independent, documentation-first plot guidance across Ulwe, Kharghar, Panvel, Taloja and Dronagiri.",
  path: "/contact",
  keywords: [
    "book site visit Panvel plots",
    "contact Rohit Kumawat",
    "PlotInNaviMumbai contact number",
    "Navi Mumbai plot inquiry",
    "weekend plot site visit Navi Mumbai",
    "plot advisor Panvel Raigad",
  ],
});

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <SmartHeader />

      <main>

      <section className={styles.hero}>
        <p aria-hidden className={styles.heroBigWord}>
          CONTACT
        </p>
        <div className={`${styles.container} ${styles.heroContent}`}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden />
            Talk Directly With Rohit Kumawat
          </p>
          <h1 className={styles.title}>
            Let&apos;s talk about your plot in Navi Mumbai.
          </h1>
          <p className={styles.sub}>
            Book a guided, no-pressure site visit or ask any question about land papers,
            approvals, pricing and upcoming corridors.
          </p>
        </div>
      </section>

      <section className={styles.mainSection}>
        <div className={`${styles.container} ${styles.grid}`}>
          <Reveal direction="left">
            <ContactForm />
          </Reveal>

          <Reveal direction="right" delay={0.1} className={styles.infoCard}>
            <h2 className={styles.infoTitle}>Direct Advisory Desk</h2>
            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Phone &amp; WhatsApp</span>
                <a href={CONTACT.tel} className={styles.infoValue}>
                  {CONTACT.phoneDisplay}
                </a>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Panvel Office</span>
                <p className={styles.infoValue}>{CONTACT.address}</p>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Site Visits</span>
                <p className={styles.infoValue}>
                  Monday – Sunday · 9:30 AM to 7:00 PM (by appointment)
                </p>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Areas Covered</span>
                <div className={styles.nodes}>
                  <span>Ulwe</span>
                  <span>Kharghar</span>
                  <span>Panvel</span>
                  <span>Taloja</span>
                  <span>Dronagiri</span>
                </div>
              </div>
            </div>

            <div className={styles.quickBtns}>
              <Pill href={CONTACT.whatsapp}>WhatsApp Now</Pill>
              <Pill href={CONTACT.tel} className="pill-dark">
                Call Now
              </Pill>
            </div>
          </Reveal>
        </div>
      </section>

      </main>

      <SiteFooter />

      <FloatingActions />
    </div>
  );
}
