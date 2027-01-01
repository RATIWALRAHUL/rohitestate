import Image from "next/image";
import { SmartHeader } from "@/components/layout/SmartHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Pill } from "@/components/ui/Pill";
import { Reveal } from "@/components/motion/Reveal";
import { CONTACT, pageMetadata } from "@/lib/seo";
import styles from "./WhyNaviMumbai.module.css";
import homeStyles from "../Home.module.css";

export const metadata = pageMetadata({
  title: "Why Navi Mumbai — Infrastructure & Plot Growth Corridors",
  description:
    "Explore the major infrastructure catalysts powering Navi Mumbai plots — Atal Setu (MTHL), Navi Mumbai International Airport, Elevated Metro, Kharghar Corporate Park and Panvel corridors.",
  path: "/why-navi-mumbai",
  keywords: [
    "why invest in Navi Mumbai plots",
    "Atal Setu MTHL property growth",
    "Navi Mumbai International Airport land",
    "Kharghar Corporate Park plots",
    "Navi Mumbai metro corridor real estate",
    "NAINA Panvel growth corridor",
    "best node to buy plot in Navi Mumbai",
    "Ulwe vs Panvel vs Kharghar plots",
  ],
});

const CATALYSTS = [
  {
    title: "Atal Setu (MTHL)",
    text: "India's longest sea bridge connecting South Mumbai directly to Ulwe & Navi Mumbai, dramatically compressing commute times.",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/atal-setu.webp?tr=f-webp,q-82",
    alt: "Atal Setu Trans Harbour Link connecting Mumbai and Navi Mumbai",
  },
  {
    title: "Navi Mumbai International Airport",
    text: "A transformational aerotropolis catalyst driving sustained residential, hospitality and commercial land demand around Panvel & Ulwe.",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/navi-mumbai-airport.webp?tr=f-webp,q-82",
    alt: "Navi Mumbai International Airport terminal design",
  },
  {
    title: "Elevated Metro Network",
    text: "Modern rapid transit improving daily connectivity between Belapur, Kharghar, Taloja and surrounding growth pockets.",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/navi-mumbai-metro.webp?tr=f-webp,q-82",
    alt: "Navi Mumbai elevated metro corridor",
  },
  {
    title: "Kharghar Corporate Park",
    text: "Planned commercial & business district envisioned to anchor future employment and urban infrastructure across the region.",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/kharghar-corporate-park.webp?tr=f-webp,q-82",
    alt: "Kharghar Corporate Park skyline",
  },
  {
    title: "CIDCO Planned Sector Grid",
    text: "Wide planned highways, social infrastructure and multi-modal corridors built for long-term urban livability.",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/navi-mumbai-infra.webp?tr=f-webp,q-82",
    alt: "Modern planned highway infrastructure in Navi Mumbai",
  },
  {
    title: "Gated Plotted Townships",
    text: "MSRDC & MahaRERA registered plotted communities in Panvel & Khalapur offering clean title, wide internal roads and open greenery.",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/panvel-gated-township.webp?tr=f-webp,q-82",
    alt: "Gated plotted township near Panvel with Sahyadri hills",
  },
];

const NODES = [
  {
    name: "Panvel",
    desc: "Primary rail, highway & airport junction anchored by MSRDC/NAINA plotted growth.",
  },
  {
    name: "Ulwe",
    desc: "Sea-bridge landing zone directly linked to Atal Setu and the upcoming NMIA.",
  },
  {
    name: "Kharghar",
    desc: "Established residential node with metro access, green hills and Corporate Park upside.",
  },
  {
    name: "Taloja",
    desc: "Metro-connected corridor bridging Kharghar, Panvel and industrial employment hubs.",
  },
  {
    name: "Dronagiri",
    desc: "Port-adjacent node supported by Uran rail expansion and multi-modal cargo links.",
  },
];

export default function WhyNaviMumbaiPage() {
  return (
    <div className={styles.page}>
      <SmartHeader />

      <main>

      <section className={styles.hero}>
        <Image
          src="https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/atal-setu.webp?tr=f-webp,q-82"
          alt="Atal Setu bridge connecting Mumbai and Navi Mumbai at sunset"
          fill
          preload
          sizes="100vw"
          className={styles.heroBg}
        />
        <div className={styles.heroScrim} aria-hidden />
        <div className={`${styles.container} ${styles.heroContent}`}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden />
            Regional Growth Catalysts
          </p>
          <h1 className={styles.title}>Why families &amp; investors are looking at Navi Mumbai</h1>
          <p className={styles.sub}>
            Real infrastructure, planned urban corridors and clear-title plotted developments —
            explained simply, without hype.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 6 }}>
            <Pill href="/#projects">Explore Verified Plots</Pill>
            <Pill href="/contact" className="pill-dark">
              Book a Site Visit
            </Pill>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.eyebrowDark}>Infrastructure Drivers</p>
          <h2 className={styles.sectionTitle}>Six pillars shaping the corridor</h2>
          <div className={styles.grid}>
            {CATALYSTS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.07} className={styles.card}>
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={1200}
                  height={750}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={styles.cardImg}
                />
                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardText}>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.nodesSection}>
        <div className={styles.container}>
          <p className={styles.eyebrow} style={{ marginBottom: 10 }}>
            Five Focus Nodes
          </p>
          <h2 className={styles.sectionTitle} style={{ color: "#ffffff" }}>
            Where we advise buyers
          </h2>
          <div className={styles.nodesGrid}>
            {NODES.map((n, idx) => (
              <Reveal key={n.name} delay={idx * 0.06} className={styles.nodeCard}>
                <h3 className={styles.nodeName}>{n.name}</h3>
                <p className={styles.nodeDesc}>{n.desc}</p>
              </Reveal>
            ))}
          </div>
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
          <p className={homeStyles.closingEyebrow}>Ready to Explore?</p>
          <h2 className={homeStyles.closingHeading}>Compare nodes in person with honest guidance</h2>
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
