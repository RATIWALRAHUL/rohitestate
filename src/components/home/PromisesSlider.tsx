"use client";

import { motion, type PanInfo } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./PromisesSlider.module.css";

const PROMISES = [
  {
    title: "No pressure.",
    text: "You decide when, and whether, to move ahead.",
    left: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/montera-overview.webp?tr=f-webp,q-82",
    leftAlt: "Riyasat Montera temple pavilion and green spaces",
    right: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/bliss-overview.webp?tr=f-webp,q-82",
    rightAlt: "Riyasat Bliss evening clubhouse view",
  },
  {
    title: "Plain language.",
    text: "Terms and paperwork explained so they make sense.",
    left: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/promise-documents-review.webp?tr=f-webp,q-82",
    leftAlt: "Rohit Kumawat calmly explaining land documents to a client at his desk",
    right: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/promise-budget-planning.webp?tr=f-webp,q-82",
    rightAlt: "Clean property folder, pen and site plan on a sunlit desk",
  },
  {
    title: "Respect for your budget.",
    text: "Options are matched to what you can comfortably spend.",
    left: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/projects/the-riyasat-sankalp/overview_oiSrpp4z-6.jpg?tr=f-webp,q-82",
    leftAlt: "The Riyasat Sankalp township overview",
    right: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/promise-budget-planning.webp?tr=f-webp,q-82",
    rightAlt: "Transparent budget planning desk with calculator and property folder",
  },
  {
    title: "We listen first.",
    text: "Your needs come before any recommendation.",
    left: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/site-visit-shortlist.webp?tr=f-webp,q-82",
    leftAlt: "Rohit Kumawat listening to buyers during a site visit in Panvel",
    right: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/projects/riyasat-montera/gallery_04_biDx4j4jh.jpg?tr=f-webp,q-82",
    rightAlt: "Riyasat Montera landscaped garden seating",
  },
  {
    title: "Suitability over sales.",
    text: "A plot is suggested only if it fits you.",
    left: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/projects/riyasat-bliss/gallery_02_iOYPfrOsF.jpg?tr=f-webp,q-82",
    leftAlt: "Riyasat Bliss clubhouse, pool and central park",
    right: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/projects/the-riyasat-sankalp/gallery_03_OG0waXXY0z.jpg?tr=f-webp,q-82",
    rightAlt: "The Riyasat Sankalp landscaped clubhouse",
  },
  {
    title: "Documents checked.",
    text: "Papers are reviewed before we recommend.",
    left: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/promise-documents-review.webp?tr=f-webp,q-82",
    leftAlt: "Rohit Kumawat verifying printed land ownership papers with a buyer",
    right: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/trust-documents-visit.webp?tr=f-webp,q-82",
    rightAlt: "Explaining verified plot documents outdoors to a family",
  },
  {
    title: "Problems flagged.",
    text: "You hear about issues, even in our own listings.",
    left: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/projects/riyasat-royalcrest/gallery_02_fcUus1X29.jpg?tr=f-webp,q-82",
    leftAlt: "Riyasat Royalcrest landscaped garden and play area",
    right: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/projects/sankalp-meadows/day2_6LOvW5lRR.jpg?tr=f-webp,q-82",
    rightAlt: "Sankalp Meadows township avenue",
  },
  {
    title: "Long-term relationship.",
    text: "That matters more than a quick sale.",
    left: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/projects/riyasat-bliss/gallery_01_ZJHFXK-1vk.jpg?tr=f-webp,q-82",
    leftAlt: "Evening view of Riyasat Bliss grand entrance gate",
    right: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/projects/riyasat-montera/banner_75Cw6HzEmW.jpg?tr=f-webp,q-82",
    rightAlt: "Riyasat Montera entrance gate with hills",
  },
] as const;

export function PromisesSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const n = PROMISES.length;
  const current = PROMISES[i];

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setI((v) => (v + 1) % n);
    }, 4500);
    return () => clearInterval(id);
  }, [paused, inView, n]);

  function handleDragEnd(_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    const threshold = 60;
    if (info.offset.x < -threshold || info.velocity.x < -400) {
      setI((v) => (v + 1) % n);
    } else if (info.offset.x > threshold || info.velocity.x > 400) {
      setI((v) => (v + n - 1) % n);
    }
  }

  return (
    <motion.div
      ref={wrapRef}
      className={styles.grid}
      data-lenis-prevent
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.12}
      onDragEnd={handleDragEnd}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Left photo stack (smooth cross-fade) */}
      <div className={styles.photoFrameLeft}>
        {PROMISES.map((p, idx) => (
          <Image
            key={`${p.title}-l`}
            src={p.left}
            alt={p.leftAlt}
            fill
            sizes="(max-width: 1024px) 45vw, 320px"
            className={`${styles.fadeImg} ${idx === i ? styles.fadeActive : ""}`}
            aria-hidden={idx !== i}
          />
        ))}
      </div>

      {/* Center quote card */}
      <div className={styles.copy}>
        <div aria-hidden className={styles.quote}>
          “
        </div>
        <div key={i} aria-live="polite" className={styles.current}>
          <h3>{current.title}</h3>
          <p>{current.text}</p>
        </div>
        <div className={styles.footer}>
          <div className={styles.progressTrack} aria-hidden>
            <div
              key={i}
              className={`${styles.progressFill} ${paused ? styles.progressFillPaused : ""}`}
            />
          </div>
          <div className={styles.controls}>
            <button
              type="button"
              aria-label="Previous promise"
              onClick={() => setI((v) => (v + n - 1) % n)}
              className={styles.arrowButton}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M12.5 8H3.5M3.5 8L7.5 4M3.5 8L7.5 12"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next promise"
              onClick={() => setI((v) => (v + 1) % n)}
              className={styles.arrowButton}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <span className={styles.count}>
              0{i + 1} / 0{n}
            </span>
          </div>
        </div>
      </div>

      {/* Right photo stack (smooth cross-fade) */}
      <div className={styles.photoFrameRight}>
        {PROMISES.map((p, idx) => (
          <Image
            key={`${p.title}-r`}
            src={p.right}
            alt={p.rightAlt}
            fill
            sizes="(max-width: 1024px) 45vw, 320px"
            className={`${styles.fadeImg} ${idx === i ? styles.fadeActive : ""}`}
            aria-hidden={idx !== i}
          />
        ))}
      </div>
    </motion.div>
  );
}
