"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import styles from "./ProjectGallery.module.css";

export function ProjectGallery({
  images,
  projectName,
}: {
  images: string[];
  projectName: string;
}) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((i) => (i === null ? null : (i + 1) % images.length));
      if (e.key === "ArrowLeft")
        setActive((i) => (i === null ? null : (i + images.length - 1) % images.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, images.length]);

  return (
    <>
      <div className={styles.grid}>
        {images.map((src, idx) => (
          <Reveal key={src} delay={Math.min(idx, 8) * 0.05}>
            <button
              type="button"
              onClick={() => setActive(idx)}
              className={`${styles.card} ${idx === 0 ? styles.cardWide : ""}`}
              aria-label={`Open ${projectName} photo ${idx + 1}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- responsive gallery grid */}
              <img src={src} alt={`${projectName} — view ${idx + 1}`} className={styles.img} />
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className={styles.lightbox}
            role="dialog"
            aria-modal="true"
            aria-label={`${projectName} image viewer`}
            onClick={() => setActive(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              className={styles.closeBtn}
              aria-label="Close viewer"
              onClick={() => setActive(null)}
            >
              ✕
            </button>
            <button
              type="button"
              className={`${styles.navBtn} ${styles.prevBtn}`}
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                setActive((active + images.length - 1) % images.length);
              }}
            >
              ←
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element -- lightbox full image */}
            <motion.img
              key={active}
              src={images[active]}
              alt={`${projectName} — full view ${active + 1}`}
              className={styles.lightboxImg}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
            />
            <button
              type="button"
              className={`${styles.navBtn} ${styles.nextBtn}`}
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                setActive((active + 1) % images.length);
              }}
            >
              →
            </button>
            <span className={styles.counter}>
              {active + 1} / {images.length}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
