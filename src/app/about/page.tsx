import Image from "next/image";
import { SmartHeader } from "@/components/layout/SmartHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { ProcessRail } from "@/components/home/ProcessRail";
import { PromisesSlider } from "@/components/home/PromisesSlider";
import { Pill } from "@/components/ui/Pill";
import { Reveal } from "@/components/motion/Reveal";
import { CONTACT, pageMetadata } from "@/lib/seo";
import styles from "./About.module.css";
import homeStyles from "../Home.module.css";

export const metadata = pageMetadata({
  title: "About Rohit Kumawat — Independent Plot Advisor in Navi Mumbai",
  description:
    "Meet Rohit Kumawat, Founder of PlotInNaviMumbai.com. Honest, documentation-first land guidance across Ulwe, Kharghar, Panvel, Taloja and Dronagiri.",
  path: "/about",
  keywords: [
    "Rohit Kumawat land advisor",
    "independent plot advisor Navi Mumbai",
    "trusted property advisor Panvel",
    "documentation first real estate advisory",
    "no pressure plot guidance Navi Mumbai",
    "PlotInNaviMumbai founder",
    "buy land safely Navi Mumbai",
  ],
});

const PRINCIPLES = [
  {
    no: "01",
    title: "Documents before site visits",
    text: "Every plot's 7/12 extract, title history, NA status and MahaRERA registration are checked and explained before we ask you to visit.",
  },
  {
    no: "02",
    title: "Plain-language honesty",
    text: "No jargon, no hidden terms, and no hiding trade-offs. If a location or listing has a drawback, you hear it upfront.",
  },
  {
    no: "03",
    title: "Zero sales pressure",
    text: "A plot is one of a family's biggest decisions. You walk the site, ask every question, and decide strictly at your own pace.",
  },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <SmartHeader />

      <main>
      {/* Founder Hero */}
      <section className={styles.hero}>
        <p aria-hidden className={styles.heroBigWord}>
          ABOUT
        </p>
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <Reveal direction="left" className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden />
              Founder &amp; Lead Land Advisor
            </p>
            <h1 className={styles.title}>
              I&apos;m Rohit Kumawat — helping families buy land with clarity.
            </h1>
            <p className={styles.sub}>
              PlotInNaviMumbai.com was built to replace high-pressure
              brokerage pitches with calm, documentation-first guidance across Ulwe, Kharghar,
              Panvel, Taloja and Dronagiri.
            </p>
            <div className={styles.ctaRow}>
              <Pill href={CONTACT.whatsapp}>Talk on WhatsApp</Pill>
              <Pill href="/contact" className="pill-dark">
                Book a Site Visit
              </Pill>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1} className={styles.portraitWrap}>
            <Image
              src="https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/rohit-cutout.webp?tr=f-webp,q-82"
              alt="Rohit Kumawat, Founder and Land Advisor"
              width={864}
              height={983}
              sizes="(max-width: 768px) 90vw, 490px"
              className={styles.portrait}
            />
          </Reveal>
        </div>
      </section>

      {/* Advisory Philosophy */}
      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.eyebrowDark}>How We Think</p>
          <h2 className={styles.sectionTitle}>Built around three honest principles</h2>
          <div className={styles.valuesGrid}>
            {PRINCIPLES.map((p, idx) => (
              <Reveal key={p.no} delay={idx * 0.08} className={styles.valueCard}>
                <span className={styles.valueNo}>/ {p.no}</span>
                <h3 className={styles.valueTitle}>{p.title}</h3>
                <p className={styles.valueText}>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className={styles.navySection}>
        <div className={styles.container}>
          <p className={styles.eyebrow} style={{ marginBottom: 10 }}>
            Our Process
          </p>
          <h2 className={styles.sectionTitle} style={{ color: "#ffffff", marginBottom: 36 }}>
            How we guide you forward
          </h2>
          <ProcessRail />
        </div>
      </section>

      {/* Eight Promises */}
      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.eyebrowDark}>Our Commitment</p>
          <h2 className={styles.sectionTitle} style={{ marginBottom: 40, maxWidth: 620 }}>
            Promises for homeowners, buyers &amp; investors
          </h2>
          <PromisesSlider />
        </div>
      </section>

      {/* Closing CTA */}
      <section id="contact" className={homeStyles.closing}>
        <Image
          src="https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/trust-documents-visit.webp?tr=f-webp,q-82"
          alt="Rohit Kumawat reviewing land papers outdoors with a family"
          fill
          sizes="100vw"
          className={homeStyles.closingPhoto}
        />
        <div className={homeStyles.closingScrim} aria-hidden />
        <Reveal className={`${homeStyles.container} ${homeStyles.closingContent}`}>
          <p className={homeStyles.closingEyebrow}>Ready to Talk?</p>
          <h2 className={homeStyles.closingHeading}>
            Ask your questions openly before you visit any site
          </h2>
          <div className={homeStyles.ctaRow}>
            <Pill href={CONTACT.whatsapp}>WhatsApp Us</Pill>
            <Pill href={CONTACT.tel} className="pill-dark">
              Call {CONTACT.phoneDisplay}
            </Pill>
          </div>
        </Reveal>
      </section>
      </main>

      <SiteFooter />

      <FloatingActions />
    </div>
  );
}
