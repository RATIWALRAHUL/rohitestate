import { SmartHeader } from "@/components/layout/SmartHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Pill } from "@/components/ui/Pill";
import styles from "./Home.module.css";

export default function NotFound() {
  return (
    <div className={styles.page}>
      <SmartHeader />

      <main>
      <section
        className={styles.whySection}
        style={{ minHeight: "60vh", display: "flex", alignItems: "center" }}
      >
        <div className={styles.container} style={{ textAlign: "center" }}>
          <p className={styles.eyebrow} style={{ justifyContent: "center" }}>
            404
          </p>
          <h1 className={styles.sectionTitle}>This page doesn&apos;t exist</h1>
          <p
            className={styles.sectionSub}
            style={{ margin: "14px auto 32px" }}
          >
            The page you&apos;re looking for may have moved or the link is incorrect.
            Let&apos;s get you back on track.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Pill href="/">Back to Home</Pill>
            <Pill href="/#projects" className="pill-dark">
              View Verified Projects
            </Pill>
          </div>
        </div>
      </section>
      </main>

      <SiteFooter />
    </div>
  );
}
