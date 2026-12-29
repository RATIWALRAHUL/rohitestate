"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { Pill } from "@/components/ui/Pill";
import { useIsDesktop } from "@/components/motion/useIsDesktop";
import { DURATION, EASE } from "@/components/motion/tokens";
import styles from "./HeroSlider.module.css";

const SLIDES = [
  {
    src: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/hero-land-panoramic.webp?tr=f-webp,q-82",
    fg: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/hero-land-panoramic-fg.webp?tr=f-webp,q-82",
    alt: "Aerial panoramic view of a gated residential plotted township in Navi Mumbai with Sahyadri hills",
    caption: "PANVEL · GATED PLOTTED TOWNSHIP",
  },
  {
    src: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/hero-slide-2.webp?tr=f-webp,q-82",
    fg: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/hero-slide-2-fg.webp?tr=f-webp,q-82",
    alt: "Sweeping palm-lined residential plotted development with Sahyadri mountain ridge in Navi Mumbai",
    caption: "KHALAPUR · SAHYADRI FOOTHILLS",
  },
  {
    src: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/hero-slide-3.webp?tr=f-webp,q-82",
    fg: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/hero-slide-3-fg.webp?tr=f-webp,q-82",
    alt: "Morning mist aerial view of demarcated residential plots and wide roads near Navi Mumbai",
    caption: "NAVI MUMBAI · CLEAR-TITLE PLOTS",
  },
];

const lineVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.reveal, delay: 0.1 + i * 0.08, ease: EASE },
  }),
};

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const isDesktop = useIsDesktop();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const landY = useTransform(scrollYProgress, [0, 1], isDesktop ? [0, 60] : [0, 0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="top" ref={heroRef} className={styles.hero}>
      {/* Layer 0: Full background photos */}
      {SLIDES.map((slide, idx) => (
        <div
          key={slide.src}
          className={`${styles.slide} ${idx === active ? styles.slideActive : ""}`}
          aria-hidden={idx !== active}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="100vw"
            // next/image's `priority`/`preload` prop is for a single definite
            // LCP candidate; this carousel mounts 3 full-size images at once
            // (only one visible via CSS), which is exactly the case Next's
            // own docs say to use `fetchPriority` for instead (v16 image.md).
            // `loading="eager"` is applied per-slide (not to all 3 via shared
            // props), so only the active slide skips the default lazy - the
            // other two stay lazy, same intent the docs warn to preserve.
            fetchPriority={idx === 0 ? "high" : undefined}
            loading={idx === 0 ? "eager" : "lazy"}
            className={styles.bgImg}
          />
        </div>
      ))}

      {/* Layer 1: Subtle sky readability wash */}
      <div className={styles.skyVeil} aria-hidden />

      {/* Layer 2: Giant LAND wordmark behind the real mountain ridge (desktop: light scroll parallax) */}
      <motion.p aria-hidden className={styles.bigWord} style={{ y: landY }}>
        LAND
      </motion.p>

      {/* Layer 3: Transparent-sky foreground cutouts */}
      {SLIDES.map((slide, idx) => (
        <div
          key={slide.fg}
          className={`${styles.slideFg} ${idx === active ? styles.slideActive : ""}`}
          aria-hidden
        >
          <Image src={slide.fg} alt="" fill sizes="100vw" className={styles.bgImg} />
        </div>
      ))}

      {/* Layer 4: Subtle bottom scrim */}
      <div className={styles.bottomScrim} aria-hidden />

      {/* Layer 5: Single unified hero content block (vertically balanced) */}
      <div className={styles.topContent}>
        <p className={styles.eyebrow}>
          <span className={styles.eyebrowDot} aria-hidden />
          Independent Plot Advisory · Navi Mumbai
        </p>
        <h1 className={styles.title}>
          <motion.span
            data-anim
            custom={0}
            initial="hidden"
            animate="visible"
            variants={lineVariants}
            style={{ display: "block" }}
          >
            Own genuine, dispute-free land
          </motion.span>
          <motion.span
            data-anim
            custom={1}
            initial="hidden"
            animate="visible"
            variants={lineVariants}
            style={{ display: "block" }}
          >
            in <span className={styles.titleAccent}>Navi Mumbai.</span>
          </motion.span>
        </h1>
        <p className={styles.desc}>
          Straight guidance across Ulwe, Kharghar, Panvel, Taloja and Dronagiri — with paperwork
          checked before we show you anything.
        </p>
        <div className={styles.ctaRow}>
          <Pill href="#projects" className="pill-dark">
            Explore Verified Plots
          </Pill>
          <Pill href="#contact">Book a Site Visit</Pill>
        </div>
      </div>

      {/* Layer 5: Bottom statement + slide dots */}
      <div className={styles.bottomContent}>
        <div className={styles.rightMeta}>
          <p className={styles.statement}>Built on trust. Guided by honesty.</p>
          <div className={styles.dots} role="tablist" aria-label="Hero slide controls">
            {SLIDES.map((s, idx) => (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={idx === active}
                aria-label={`Show slide ${idx + 1}: ${s.caption}`}
                onClick={() => setActive(idx)}
                className={`${styles.dot} ${idx === active ? styles.dotActive : ""}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
