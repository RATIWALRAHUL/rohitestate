import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SmartHeader } from "@/components/layout/SmartHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Pill } from "@/components/ui/Pill";
import { PinIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectGallery } from "@/components/properties/ProjectGallery";
import { getAllProjects, getLiveOtherProjects, getLiveProjectBySlug } from "@/lib/projects";
import { CONTACT, pageMetadata, realEstateListingJsonLd, breadcrumbJsonLd, safeJsonLd } from "@/lib/seo";
import styles from "./PropertyDetail.module.css";
import homeStyles from "../../Home.module.css";

// ISR instead of force-dynamic: property details rarely change minute-to-minute,
// so serve a cached render for 60s instead of hitting Mongo on every request.
export const revalidate = 60;

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getLiveProjectBySlug(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.name} — ${project.location}`,
    description: project.description,
    path: `/properties/${project.slug}`,
    keywords: [
      project.name,
      `${project.name} ${project.location}`,
      `${project.name} MahaRERA ${project.rera_number}`,
      `${project.name} plot price`,
      `plots in ${project.location}`,
      `${project.theme} plots Panvel`,
      "NA plots Navi Mumbai",
      "MahaRERA registered plotted township",
      project.rera_number,
    ].filter(Boolean),
  });
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getLiveProjectBySlug(slug);
  if (!project) notFound();

  const others = await getLiveOtherProjects(slug);
  const waMsg = encodeURIComponent(
    `Hi Rohit, I would like details and a site visit for ${project.name} (MahaRERA: ${project.rera_number}).`
  );
  const waLink = `${CONTACT.whatsapp}?text=${waMsg}`;

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(realEstateListingJsonLd(project)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Projects", path: "/#projects" },
              { name: project.name, path: `/properties/${project.slug}` },
            ])
          ),
        }}
      />
      <SmartHeader />

      <main>

      {/* 1. Panoramic Hero with Giant Property Name Watermark */}
      <section id="top" className={styles.hero}>
        <Image
          src={project.heroImage}
          alt={`${project.name} — ${project.location}`}
          fill
          preload
          sizes="100vw"
          className={styles.heroBg}
        />
        <div className={styles.heroScrim} aria-hidden />

        <Reveal className={`${styles.container} ${styles.heroContent}`}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden>/</span>
            <Link href="/#projects">Projects</Link>
            <span aria-hidden>/</span>
            <span>{project.name}</span>
          </nav>

          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden />
            {project.status} · MahaRERA {project.rera_number}
          </p>

          <h1 className={styles.heroTitle}>{project.name}</h1>
          <p className={styles.heroTagline}>{project.tagline}</p>
          <p className={styles.heroLoc}>
            <PinIcon className={styles.heroLocIcon} /> {project.location}
          </p>

          <div className={styles.ctaRow}>
            <Pill href={waLink}>WhatsApp Brochure &amp; Price</Pill>
            <Pill href={CONTACT.tel} className="pill-dark">
              Book a Site Visit
            </Pill>
          </div>
        </Reveal>
      </section>

      {/* 2. Key Specifications Strip */}
      <div className={`${styles.container} ${styles.specsWrap}`}>
        <div className={styles.specsGrid}>
          {[
            ["Land Area", project.land_area],
            ["Plot Sizes", project.plot_sizes],
            ["Theme", project.theme],
            ["Internal Roads", project.roads],
          ].map(([label, value], idx) => (
            <Reveal key={label} delay={idx * 0.06} className={styles.specItem}>
              <span className={styles.specLabel}>{label}</span>
              <span className={styles.specValue}>{value}</span>
            </Reveal>
          ))}
        </div>
      </div>

      {/* 3. Overview & Highlights */}
      <section className={styles.section}>
        <div className={`${styles.container} ${styles.overviewGrid}`}>
          <Reveal direction="left" className={styles.overviewCopy}>
            <div>
              <p className={styles.eyebrowDark}>Project Overview</p>
              <h2 className={styles.sectionTitle}>About {project.name}</h2>
            </div>
            <p className={styles.desc}>{project.description}</p>
            <ul className={styles.highlightsList}>
              {project.highlights.map((h) => (
                <li key={h} className={styles.highlightItem}>
                  <span className={styles.check} aria-hidden>
                    ✓
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {project.overviewImage && (
            <Reveal direction="right" delay={0.1}>
              <Image
                src={project.overviewImage}
                alt={`${project.name} overview`}
                width={800}
                height={840}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={styles.overviewImg}
              />
            </Reveal>
          )}
        </div>
      </section>

      {/* 4. Interactive Photo Gallery */}
      <section id="gallery" className={styles.sectionLight}>
        <div className={styles.container}>
          <p className={styles.eyebrowDark}>Real Project Visuals</p>
          <h2 className={styles.sectionTitle} style={{ marginBottom: 32 }}>
            Gallery — {project.gallery.length} Photos
          </h2>
          <ProjectGallery images={project.gallery} projectName={project.name} />
        </div>
      </section>

      {/* 5. Amenities (Dark Navy) */}
      <section className={styles.sectionNavy}>
        <div className={styles.container}>
          <p className={styles.eyebrow} style={{ marginBottom: 10 }}>
            Lifestyle &amp; Infrastructure
          </p>
          <h2 className={styles.sectionTitleLight}>Amenities at {project.name}</h2>
          <div className={styles.amenitiesGrid}>
            {project.amenities.map((amenity, idx) => (
              <Reveal key={amenity} delay={Math.min(idx, 10) * 0.04} className={styles.amenityChip}>
                <span className={styles.amenityDot} aria-hidden />
                <span>{amenity}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Connectivity & Official Layout Map */}
      <section className={styles.sectionLight}>
        <div className={`${styles.container} ${styles.connGrid}`}>
          <Reveal direction="left">
            <p className={styles.eyebrowDark}>Location Advantage</p>
            <h2 className={styles.sectionTitle}>Connectivity</h2>
            <div className={styles.connList}>
              {project.connectivity.map((item) => (
                <div key={item} className={styles.connRow}>
                  <span aria-hidden>→</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {project.layoutImage && (
            <Reveal direction="right" delay={0.1} className={styles.layoutCard}>
              <Image
                src={project.layoutImage}
                alt={`${project.name} official layout plan`}
                width={1200}
                height={900}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={styles.layoutImg}
              />
              <div className={styles.layoutCaption}>
                <span>Official layout plan — {project.name}</span>
                <a href={project.layoutImage} target="_blank" rel="noopener noreferrer">
                  Open full map ↗
                </a>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* 7. MahaRERA Verification & Official PDFs */}
      <section className={styles.section}>
        <div className={styles.container}>
          <Reveal className={styles.reraCard}>
            <div className={styles.reraInfo}>
              <p className={styles.eyebrowDark} style={{ marginBottom: 0 }}>
                Verified Documentation
              </p>
              <p className={styles.reraNum}>MahaRERA: {project.rera_number}</p>
              <p style={{ color: "#4b5a69", fontSize: 14.5 }}>
                {project.approvals}. Verify registration details directly on the official
                MahaRERA portal before making any decision.
              </p>
              <div className={styles.reraLinks}>
                <Pill href="https://maharera.maharashtra.gov.in" className="pill-dark">
                  Verify on MahaRERA
                </Pill>
                {project.pdfs.map((pdf, i) => (
                  <Pill key={pdf} href={pdf}>
                    {i === 0 ? "RERA Map PDF" : "Marketing Map PDF"}
                  </Pill>
                ))}
              </div>
            </div>
            {project.qrImage && (
              <Image
                src={project.qrImage}
                alt={`MahaRERA QR code for ${project.name}`}
                width={120}
                height={120}
                sizes="120px"
                className={styles.qrImg}
              />
            )}
          </Reveal>
        </div>
      </section>

      {/* 8. Explore Other Verified Townships */}
      <section className={styles.sectionLight}>
        <div className={styles.container}>
          <p className={styles.eyebrowDark}>More Verified Townships</p>
          <h2 className={styles.sectionTitle}>Explore other Navi Mumbai projects</h2>
          <div className={styles.otherGrid}>
            {others.map((o, idx) => (
              <Reveal key={o.slug} delay={idx * 0.08}>
                <Link href={`/properties/${o.slug}`} className={styles.otherCard}>
                  <Image
                    src={o.heroImage}
                    alt={o.name}
                    width={800}
                    height={600}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={styles.otherImg}
                  />
                  <div className={styles.otherBody}>
                    <h3 className={styles.otherName}>{o.name}</h3>
                    <p className={styles.otherMeta}>{o.land_area} · {o.rera_number}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Closing CTA */}
      <section id="contact" className={homeStyles.closing}>
        <Image
          src={project.heroImage}
          alt={`${project.name} evening CTA banner`}
          fill
          sizes="100vw"
          className={homeStyles.closingPhoto}
        />
        <div className={homeStyles.closingScrim} aria-hidden />

        <Reveal className={`${homeStyles.container} ${homeStyles.closingContent}`}>
          <p className={homeStyles.closingEyebrow}>Schedule a Private Site Visit</p>
          <h2 className={homeStyles.closingHeading}>
            Walk {project.name} with your family — zero pressure
          </h2>
          <p className={homeStyles.closingDesc}>
            Review every approval and plot option in person with Rohit Kumawat before deciding.
          </p>
          <div className={homeStyles.ctaRow}>
            <Pill href={waLink}>WhatsApp Us</Pill>
            <Pill href={CONTACT.tel} className="pill-dark">
              Call {CONTACT.phoneDisplay}
            </Pill>
          </div>
        </Reveal>
      </section>

      {/* 10. Editorial Footer */}
      </main>

      <SiteFooter />

      <FloatingActions />
    </div>
  );
}
