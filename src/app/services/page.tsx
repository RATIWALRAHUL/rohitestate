import Image from "next/image";
import { SmartHeader } from "@/components/layout/SmartHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { ProcessRail } from "@/components/home/ProcessRail";
import { Pill } from "@/components/ui/Pill";
import { Reveal } from "@/components/motion/Reveal";
import { CONTACT, pageMetadata } from "@/lib/seo";
import styles from "./Services.module.css";
import homeStyles from "../Home.module.css";

export const metadata = pageMetadata({
  title: "Services — Plot Advisory, Document Verification & Site Visits",
  description:
    "Independent guidance for residential and commercial plots, document verification (7/12, title, NA & MahaRERA), and family-first guided site visits in Navi Mumbai.",
  path: "/services",
  keywords: [
    "plot advisory services Navi Mumbai",
    "7/12 extract verification Panvel",
    "MahaRERA plot verification",
    "NA plot title check Navi Mumbai",
    "residential plot consultation",
    "commercial plots Navi Mumbai",
    "guided site visit Panvel",
    "land due diligence Maharashtra",
  ],
});

const SERVICES = [
  {
    no: "01",
    title: "Residential Plots",
    text: "Shortlisting gated NA and plotted township options that genuinely match your budget, family plans, commute needs and timeline — across Panvel, Ulwe, Kharghar, Taloja and Dronagiri.",
    bullets: [
      "Clear side-by-side comparison of verified townships",
      "Plot size, facing, corner & road-width guidance",
      "Zero push toward unsuitable inventory",
    ],
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/riyasat-bliss.webp?tr=f-webp,q-82",
    alt: "Riyasat Bliss residential plots in Panvel",
  },
  {
    no: "02",
    title: "Commercial Plots",
    text: "Evaluating road frontage, corner visibility, surrounding catchment and future infrastructure before you deploy capital into a commercial plot or retail shop unit.",
    bullets: [
      "Highway, station & corridor access review",
      "Intended-use & zoning alignment check",
      "Long-term holding vs yield clarity",
    ],
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/kharghar-corporate-park.webp?tr=f-webp,q-82",
    alt: "Kharghar Corporate Park commercial corridor",
  },
  {
    no: "03",
    title: "Document Verification",
    text: "Before recommending any plot, we review the paperwork and explain every clause in plain language so you know exactly what you are signing.",
    bullets: [
      "7/12 extract & ownership chain review",
      "MSRDC / Collector NA & MahaRERA status check",
      "Drawbacks or open questions flagged upfront",
    ],
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/promise-documents-review.webp?tr=f-webp,q-82",
    alt: "Rohit Kumawat reviewing land papers with a client at his desk",
  },
  {
    no: "04",
    title: "Guided Site Visits",
    text: "Walk the actual land, check approach roads, surroundings and drainage in person with your family — strictly at your own pace, with no rush to book.",
    bullets: [
      "Private weekday or weekend appointments",
      "On-site walk-through of plot boundaries & amenities",
      "Honest answers on surroundings & timelines",
    ],
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/site-visit-shortlist.webp?tr=f-webp,q-82",
    alt: "Rohit Kumawat guiding buyers on an outdoor site visit in Panvel",
  },
];

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <SmartHeader />

      <main>

      <section className={styles.hero}>
        <p aria-hidden className={styles.heroBigWord}>
          SERVICES
        </p>
        <div className={`${styles.container} ${styles.heroContent}`}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden />
            Independent Plot Advisory
          </p>
          <h1 className={styles.title}>How we help you buy land with confidence.</h1>
          <p className={styles.sub}>
            From shortlisting the right node to reviewing paperwork and walking the site with
            your family — calm, transparent guidance end to end.
          </p>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.servicesWrap}>
          {SERVICES.map((s, idx) => (
            <Reveal
              key={s.no}
              direction={idx % 2 === 1 ? "right" : "left"}
              className={`${styles.serviceRow} ${idx % 2 === 1 ? styles.serviceReverse : ""}`}
            >
              <div className={styles.serviceImgWrap}>
                <Image
                  src={s.image}
                  alt={s.alt}
                  width={880}
                  height={605}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={styles.serviceImg}
                />
              </div>
              <div className={styles.serviceBody}>
                <span className={styles.serviceNo}>/ {s.no}</span>
                <h2 className={styles.serviceTitle}>{s.title}</h2>
                <p className={styles.serviceText}>{s.text}</p>
                <ul className={styles.bullets}>
                  {s.bullets.map((b) => (
                    <li key={b}>
                      <span className={styles.check} aria-hidden>
                        ✓
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <Pill href="/contact" className="pill-dark">
                  Book a Free Consultation
                </Pill>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.navySection}>
        <div className={styles.container}>
          <p className={styles.eyebrow} style={{ marginBottom: 10 }}>
            Six-Step Process
          </p>
          <h2 className={styles.sectionTitleLight}>How we guide you forward</h2>
          <ProcessRail />
        </div>
      </section>

      <section id="contact" className={homeStyles.closing}>
        <Image
          src="https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/bliss-site-1.webp?tr=f-webp,q-82"
          alt="Evening view of Riyasat Bliss grand entrance gate"
          fill
          sizes="100vw"
          className={homeStyles.closingPhoto}
        />
        <div className={homeStyles.closingScrim} aria-hidden />
        <Reveal className={`${homeStyles.container} ${homeStyles.closingContent}`}>
          <p className={homeStyles.closingEyebrow}>Ready to Begin?</p>
          <h2 className={homeStyles.closingHeading}>
            Let&apos;s shortlist the right plots for your family
          </h2>
          <div className={homeStyles.ctaRow}>
            <Pill href={CONTACT.whatsapp}>WhatsApp Us</Pill>
            <Pill href="/contact" className="pill-dark">
              Book Site Visit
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
