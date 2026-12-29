import styles from "./PageLoader.module.css";

// Rendered only by per-route `loading.tsx` files that are safe to stream
// (no notFound()/redirect() inside). Never wire this at the app root — a root
// loading.tsx forces every route to stream, which locks in an HTTP 200 shell
// before a deeper notFound() can flip the status, breaking real 404s.
export function PageLoader() {
  return (
    <div className={styles.screen} role="status" aria-live="polite" aria-label="Loading page">
      <div className={styles.auraLeft} aria-hidden />
      <div className={styles.auraRight} aria-hidden />
      <span className={styles.watermark} aria-hidden>
        LAND
      </span>

      <div className={styles.topBar}>
        <span>
          <span className={styles.dot} aria-hidden />
          PlotInNaviMumbai.com
        </span>
        <span>Verified Advisory</span>
      </div>

      <div className={styles.center}>
        {/* eslint-disable-next-line @next/next/no-img-element -- brand logo darkened to match header */}
        <img
          src="https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/logo-light.webp?tr=f-webp,q-82,w-240"
          alt="PlotInNaviMumbai"
          className={styles.logo}
        />
        <div className={styles.ruleWrap} aria-hidden>
          <div className={styles.ruleSweep} />
        </div>
        <p className={styles.caption}>Preparing verified plots &amp; documentation…</p>
      </div>

      <div className={styles.bottomBar}>
        <span>Ulwe · Kharghar · Panvel · Taloja · Dronagiri</span>
        <span>Document-First Guidance</span>
      </div>
    </div>
  );
}
