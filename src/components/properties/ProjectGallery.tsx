"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import styles from "./ProjectGallery.module.css";

const MotionImage = motion.create(Image);

export function ProjectGallery({
  images,
  projectName,
}: {
  images: string[];
  projectName: string;
}) {
  const [active, setActive] = useState<number | null>(null);

  function goPrev() {
    setActive((idx) => (idx === null ? null : (idx + images.length - 1) % images.length));
  }

  function goNext() {
    setActive((idx) => (idx === null ? null : (idx + 1) % images.length));
  }

  function handleDragEnd(_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    const threshold = 60;
    if (info.offset.x < -threshold || info.velocity.x < -400) goNext();
    else if (info.offset.x > threshold || info.velocity.x > 400) goPrev();
  }

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- goPrev/goNext are stable per render, keyed on active+images.length
  }, [active, images.length]);

  return (
    <>
      <div className={styles.grid}>
        {images.map((src, idx) => (
          <Reveal
            key={src}
            delay={Math.min(idx, 8) * 0.04}
            className={`${styles.item} ${idx === 0 ? styles.itemWide : ""}`}
          >
            <button
              type="button"
              onClick={() => setActive(idx)}
              className={styles.card}
              aria-label={`Open ${projectName} photo ${idx + 1}`}
            >
              <Image
                src={src}
                alt={`${projectName} — view ${idx + 1}`}
                fill
                unoptimized
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className={styles.img}
              />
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
                goPrev();
              }}
            >
              ←
            </button>
            <MotionImage
              key={active}
              src={images[active]}
              alt={`${projectName} — full view ${active + 1}`}
              width={1600}
              height={1200}
              unoptimized
              sizes="92vw"
              className={styles.lightboxImg}
              onClick={(e) => e.stopPropagation()}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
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
                goNext();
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
