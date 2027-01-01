import Link from "next/link";
import Image from "next/image";
import { Pill } from "@/components/ui/Pill";
import { ServicesAccordion } from "@/components/home/ServicesAccordion";
import { PromisesSlider } from "@/components/home/PromisesSlider";
import { ProcessRail } from "@/components/home/ProcessRail";
import { HeroSlider } from "@/components/home/HeroSlider";
import { MobileAutoCarousel } from "@/components/home/MobileAutoCarousel";
import { SmartHeader } from "@/components/layout/SmartHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Reveal } from "@/components/motion/Reveal";
import { ParallaxImg } from "@/components/motion/ParallaxImg";
import { ScrollWord } from "@/components/motion/ScrollWord";
import { ClipReveal } from "@/components/motion/ClipReveal";
import { PinIcon } from "@/components/ui/icons";
import { CONTACT, pageMetadata } from "@/lib/seo";
import styles from "./Home.module.css";

export const metadata = pageMetadata({
  title: "Plots in Navi Mumbai — Honest Property Guidance",
  description:
    "Independent, no-pressure plot advisory for Ulwe, Kharghar, Panvel, Taloja and Dronagiri. Documents checked before any recommendation.",
  path: "/",
  keywords: [
    "plots in Navi Mumbai",
    "buy plot in Panvel",
    "NA plots Navi Mumbai",
    "residential plots in Ulwe",
    "plots in Kharghar",
    "plots in Taloja",
    "plots in Dronagiri",
    "MahaRERA registered plots Navi Mumbai",
    "gated plotted township near Panvel",
    "plots near Navi Mumbai International Airport",
    "plots near Atal Setu MTHL",
    "clear title land Navi Mumbai",
    "PlotInNaviMumbai",
  ],
});

const WHY_NAVI_MUMBAI = [
  {
    title: "Atal Setu (MTHL)",
    text: "Direct sea-bridge connectivity cutting travel time between South Mumbai and Navi Mumbai.",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/atal-setu.webp?tr=f-webp,q-82",
    alt: "Atal Setu Trans Harbour Link connecting Mumbai and Navi Mumbai",
  },
  {
    title: "Navi Mumbai Airport",
    text: "NMIA growth corridor driving long-term residential and commercial demand across Panvel & Ulwe.",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/navi-mumbai-airport.webp?tr=f-webp,q-82",
    alt: "Navi Mumbai International Airport terminal",
  },
  {
    title: "Elevated Metro Network",
    text: "Expanding rapid transit linking Kharghar, Taloja and upcoming residential nodes.",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/navi-mumbai-metro.webp?tr=f-webp,q-82",
    alt: "Navi Mumbai elevated metro corridor",
  },
  {
    title: "Kharghar Corporate Park",
    text: "Upcoming commercial hub positioned to anchor employment and planned urban growth.",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/kharghar-corporate-park.webp?tr=f-webp,q-82",
    alt: "Kharghar Corporate Park commercial skyline",
  },
];

const FEATURED_TOWNSHIPS = [
  {
    slug: "the-riyasat-sankalp",
    name: "The Riyasat Sankalp",
    location: "Panvel · Nadhal, Khalapur",
    area: "37 Acres · 1,119–5,000 sq ft",
    rera: "P52000054353",
    desc: "Royal-themed MSRDC-approved plotted township with 9m, 12m & 30m roads, five parks, temple and clubhouse.",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/projects/the-riyasat-sankalp/entry-gate-banner_osjTQNu2D.png?tr=f-webp,q-82",
    alt: "The Riyasat Sankalp grand entrance gate, Village Nadhal, Khalapur",
  },
  {
    slug: "riyasat-bliss",
    name: "Riyasat Bliss",
    location: "Panvel · Mohape",
    area: "23.82 Acres · 1,100–2,500 sq ft",
    rera: "P52000079379",
    desc: "Low-density green gated community featuring a central Shiva waterfall landmark and 25+ lifestyle amenities.",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/projects/riyasat-bliss/gallery_01_ZJHFXK-1vk.jpg?tr=f-webp,q-82",
    alt: "Riyasat Bliss grand entrance gate at dusk, Mohape, Panvel",
  },
  {
    slug: "riyasat-montera",
    name: "Riyasat Montera",
    location: "Panvel · Ambivali, Khalapur",
    area: "17 Acres · 1,119–5,000 sq ft",
    rera: "PP1270002600684",
    desc: "Modern-contemporary mountain-view plotted township just 15 minutes from the Mumbai-Pune Expressway.",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/projects/riyasat-montera/banner_75Cw6HzEmW.jpg?tr=f-webp,q-82",
    alt: "Riyasat Montera entrance gate with hills, Ambivali, Panvel",
  },
];

const MORE_TOWNSHIPS = [
  {
    slug: "sankalp-meadows",
    name: "Sankalp Meadows",
    location: "Village Nadhal, Khalapur",
    meta: "13 Acres · MahaRERA P52000077315 · 5 mins from Chauk Station",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/projects/sankalp-meadows/banner_Bw2bnc43V.jpg?tr=f-webp,q-82",
    alt: "Sankalp Meadows modern plotted township",
  },
  {
    slug: "riyasat-royalcrest",
    name: "Riyasat Royalcrest",
    location: "Wavandhal, Old Mumbai-Pune Hwy",
    meta: "15 Acres · MahaRERA PP1270002600401 · European-style gated community",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/projects/riyasat-royalcrest/banner_jXLkhPVGRL.jpg?tr=f-webp,q-82",
    alt: "Riyasat Royalcrest European entrance arch",
  },
];

export default function HomePage() {
  return (
    <div className={styles.page}>
      {/* 1. Transparent Top / Scroll-Stop Floating Glass Header */}
      <SmartHeader />

      <main>
      {/* 2. Compact Full-Width 3-Slide Panoramic Hero with LAND Behind Hills */}
      <HeroSlider />

      {/* 3. Founder / Agent Section — Exact Scofield Editorial Composition */}
      <section id="founder" className={styles.founderSection}>
        <div className={styles.founderGlowLeft} aria-hidden />
        <div className={styles.founderGlowRight} aria-hidden />

        <div className={`${styles.container} ${styles.founderInner}`}>
          {/* Top staggered 4 pills (2 left, 2 right) */}
          <div className={styles.founderPillsRow}>
            <Reveal direction="left" className={styles.founderPillsLeft}>
              <span className={styles.founderPill}>Independent plot advisory</span>
              <span className={`${styles.founderPill} ${styles.founderPillIndent}`}>
                Documents checked before site visits
              </span>
            </Reveal>
            <Reveal direction="right" delay={0.08} className={styles.founderPillsRight}>
              <span className={styles.founderPill}>Deep knowledge of Navi Mumbai nodes</span>
              <span className={`${styles.founderPill} ${styles.founderPillIndentRight}`}>
                Fully transparent, no-pressure guidance
              </span>
            </Reveal>
          </div>

          {/* Center cutout portrait anchored flush to section bottom */}
          <div className={styles.founderStage}>
            <Reveal ariaHidden direction="left" className={styles.founderWordLeft}>
              Hello.
            </Reveal>
            <Reveal ariaHidden direction="right" delay={0.08} className={styles.founderWordRight}>
              there
            </Reveal>
          </div>

          {/* Bottom row: Name left + Bio & CTA right (crisp above glows) */}
          <Reveal className={styles.founderBottom}>
            <div className={styles.founderIdentity}>
              <h2 className={styles.founderName}>
                I&apos;M{" "}
                <br />
                ROHIT KUMAWAT
              </h2>
              <p className={styles.founderRole}>YOUR LAND ADVISOR</p>
            </div>

            <div className={styles.founderBioCol}>
              <p className={styles.founderBio}>
                Rohit Kumawat is an independent land advisor known for honest guidance,
                document-first checks, and a family-first approach. Covering Ulwe, Kharghar,
                Panvel, Taloja and Dronagiri, he helps buyers understand every plot properly
                before they commit.
              </p>
              <Pill href="#contact">Learn More</Pill>
            </div>
          </Reveal>
        </div>

        {/* True transparent-BG 3D cutout portrait touching bottom edge, with subtle scroll parallax */}
        <ParallaxImg
          src="https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/rohit-cutout.webp?tr=f-webp,q-82"
          alt="Rohit Kumawat, Founder and Land Advisor"
          className={styles.founderPhoto}
          wrapClassName={styles.founderPhotoWrap}
          width={864}
          height={983}
          sizes="(max-width: 720px) 260px, (max-width: 1306px) 400px, 505px"
        />
      </section>

      {/* 4. Guidance Process (Full-Width Dark Navy) */}
      <section id="process" className={styles.navySection}>
        <div className={styles.container}>
          <div className={styles.navyHead}>
            <h2 className={styles.navyTitle}>
              How we guide you
              <br />
              forward
            </h2>
            <p className={styles.navySub}>
              A transparent, six-step process designed around your family&apos;s pace — never
              a sales rush.
            </p>
          </div>
          <ProcessRail />
        </div>
      </section>

      {/* 5. Verified Township Showcase */}
      <section id="projects" className={styles.showcaseSection}>
        <div className={styles.container}>
          <div className={styles.showcaseHead}>
            <div>
              <p className={styles.eyebrow}>Verified Portfolio</p>
              <h2 className={styles.sectionTitle}>A closer look at verified townships</h2>
            </div>
            <Pill href="#contact" className="pill-dark">
              View All Projects
            </Pill>
          </div>

          <MobileAutoCarousel
            className={styles.showcaseGrid}
            itemCount={FEATURED_TOWNSHIPS.length}
            intervalMs={3600}
            label="Featured townships"
          >
            {FEATURED_TOWNSHIPS.map((t, idx) => (
              <Reveal key={t.name} delay={idx * 0.08} viewportRootSelector={`.${styles.showcaseGrid}`}>
                <Link href={`/properties/${t.slug}`} className={styles.projectCard}>
                  <div className={styles.projectImgWrap}>
                    <ClipReveal
                      src={t.image}
                      alt={t.alt}
                      className={styles.projectImg}
                      delay={idx * 0.08}
                      fill
                      sizes="(max-width: 860px) 78vw, (max-width: 1024px) 50vw, 33vw"
                      viewportRootSelector={`.${styles.showcaseGrid}`}
                    />
                    <span className={styles.projectRera}>RERA: {t.rera}</span>
                  </div>
                  <div className={styles.projectBody}>
                    <h3 className={styles.projectName}>{t.name}</h3>
                    <p className={styles.projectLoc}>
                      <PinIcon className={styles.locIcon} /> {t.location}
                    </p>
                    <p className={styles.projectMeta}>{t.area}</p>
                    <p className={styles.projectMeta}>{t.desc}</p>
                    <div className={styles.projectFooter}>
                      <span>View details</span>
                      <span aria-hidden>→</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </MobileAutoCarousel>

          <MobileAutoCarousel
            className={styles.moreGrid}
            itemCount={MORE_TOWNSHIPS.length}
            intervalMs={4200}
            label="More verified townships"
          >
            {MORE_TOWNSHIPS.map((t, idx) => (
              <Reveal
                key={t.name}
                delay={idx * 0.08}
                direction={idx % 2 === 0 ? "left" : "right"}
                viewportRootSelector={`.${styles.moreGrid}`}
              >
                <Link href={`/properties/${t.slug}`} className={styles.moreCard}>
                  <ClipReveal
                    src={t.image}
                    alt={t.alt}
                    className={styles.moreImg}
                    delay={idx * 0.08}
                    width={140}
                    height={105}
                    sizes="(max-width: 860px) 78vw, 140px"
                    viewportRootSelector={`.${styles.moreGrid}`}
                  />
                  <div className={styles.moreBody}>
                    <h3 className={styles.whyCardTitle}>{t.name}</h3>
                    <p className={styles.projectLoc}>
                      <PinIcon className={styles.locIcon} /> {t.location}
                    </p>
                    <p className={styles.whyCardText}>{t.meta}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </MobileAutoCarousel>
        </div>
      </section>

      {/* 6. Trust Section (Full-Width Dark Navy) */}
      <section id="trust" className={styles.navySection}>
        <div className={styles.container}>
          <div className={styles.trustGrid}>
            <Reveal direction="left">
              <Image
                src="https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/trust-documents-visit.webp?tr=f-webp,q-82"
                alt="Rohit Kumawat calmly explaining land documents outdoors to an Indian family in Panvel"
                width={1344}
                height={756}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={styles.trustPhoto}
              />
            </Reveal>
            <Reveal direction="right" delay={0.1} className={styles.trustContent}>
              <p className={styles.eyebrow} style={{ color: "#F8E9A8", marginBottom: 0 }}>
                Trust Comes Before the Transaction
              </p>
              <Reveal type="scale" delay={0.2} className={styles.trustQuoteMark}>
                <span aria-hidden>“</span>
              </Reveal>
              <h2 className={styles.trustQuote}>
                A plot is one of a family&apos;s biggest decisions. It deserves honest answers.
              </h2>
              <p className={styles.trustAttrib}>Rohit Kumawat · Founder</p>
              <Pill href={CONTACT.whatsapp}>Talk to Our Advisor</Pill>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. Why Navi Mumbai Infrastructure Strip */}
      <section id="why" className={styles.whySection}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Regional Catalysts</p>
          <h2 className={styles.sectionTitle}>Why Navi Mumbai?</h2>
          <p className={styles.sectionSub}>
            Major infrastructure investments transforming Ulwe, Kharghar, Panvel, Taloja and
            Dronagiri into the MMR&apos;s strongest plotted-land corridor.
          </p>
          <div className={styles.whyGrid} data-lenis-prevent>
            {WHY_NAVI_MUMBAI.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 0.08}
                className={styles.whyCard}
                viewportRootSelector={`.${styles.whyGrid}`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={1200}
                  height={750}
                  sizes="(max-width: 860px) 82vw, (max-width: 1024px) 50vw, 25vw"
                  className={styles.whyImg}
                />
                <div className={styles.whyBody}>
                  <h3 className={styles.whyCardTitle}>{item.title}</h3>
                  <p className={styles.whyCardText}>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Services Accordion */}
      <section id="services" className={styles.servicesSection}>
        <div className={styles.container}>
          <div className={styles.navyHead}>
            <h2 className={styles.navyTitle}>How Rohit helps you move forward</h2>
            <Pill href="#contact">Book a Free Consultation</Pill>
          </div>
          <ServicesAccordion />
        </div>
      </section>

      {/* 9. Eight Brand Promises (Crisp White Editorial Band) */}
      <section id="promises" className={styles.whySection} style={{ borderBottom: 0 }}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Our Commitment</p>
          <h2 className={styles.sectionTitle} style={{ marginBottom: 40, maxWidth: 620 }}>
            Promises for homeowners, buyers &amp; investors
          </h2>
          <PromisesSlider />
        </div>
      </section>

      {/* 10. Closing Panoramic Hero-Style CTA Section */}
      <section id="contact" className={styles.closing}>
        <Image
          src="https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/bliss-site-1.webp?tr=f-webp,q-82"
          alt="Evening view of Riyasat Bliss grand entrance gate and colonnade"
          fill
          sizes="100vw"
          className={styles.closingPhoto}
        />
        <div className={styles.closingScrim} aria-hidden />
        <ScrollWord className={styles.closingBigWord}>PLOTS</ScrollWord>

        <Reveal className={`${styles.container} ${styles.closingContent}`}>
          <p className={styles.closingEyebrow}>Book a Guided Site Visit</p>
          <h2 className={styles.closingHeading}>
            Let&apos;s make your plot purchase simple and clear
          </h2>
          <p className={styles.closingDesc}>
            Walk the site with your family, review every paper in plain language, and decide at
            your own pace — zero pressure.
          </p>
          <div className={styles.ctaRow}>
            <Pill href={CONTACT.whatsapp}>WhatsApp Us</Pill>
            <Pill href={CONTACT.tel} className="pill-dark">
              Call Now
            </Pill>
          </div>
          <p className={styles.closingMeta}>
            {CONTACT.phoneDisplay} · {CONTACT.addressShort}
          </p>
        </Reveal>
      </section>

      </main>

      {/* 11. Complete Editorial Footer */}
      <SiteFooter />

      {/* Sticky Floating Call & WhatsApp Buttons */}
      <FloatingActions />
    </div>
  );
}
