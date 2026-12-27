"use client";

import { motion, type PanInfo } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import styles from "./PromisesSlider.module.css";

const PROMISES = [
  {
    title: "No pressure.",
    text: "You decide when, and whether, to move ahead.",
    left: "/images/montera-overview.jpg",
    leftAlt: "Riyasat Montera temple pavilion and green spaces",
    right: "/images/bliss-overview.jpg",
    rightAlt: "Riyasat Bliss evening clubhouse view",
  },
  {
    title: "Plain language.",
    text: "Terms and paperwork explained so they make sense.",
    left: "/images/promise-documents-review.jpg",
    leftAlt: "Rohit Kumawat calmly explaining land documents to a client at his desk",
    right: "/images/promise-budget-planning.jpg",
    rightAlt: "Clean property folder, pen and site plan on a sunlit desk",
  },
  {
    title: "Respect for your budget.",
    text: "Options are matched to what you can comfortably spend.",
    left: "/projects/the-riyasat-sankalp/images/overview.jpg",
    leftAlt: "The Riyasat Sankalp township overview",
    right: "/images/promise-budget-planning.jpg",
    rightAlt: "Transparent budget planning desk with calculator and property folder",
  },
  {
    title: "We listen first.",
    text: "Your needs come before any recommendation.",
    left: "/images/site-visit-shortlist.jpg",
    leftAlt: "Rohit Kumawat listening to buyers during a site visit in Panvel",
    right: "/projects/riyasat-montera/images/gallery_04.jpg",
    rightAlt: "Riyasat Montera landscaped garden seating",
  },
  {
    title: "Suitability over sales.",
    text: "A plot is suggested only if it fits you.",
    left: "/projects/riyasat-bliss/images/gallery_02.jpg",
    leftAlt: "Riyasat Bliss clubhouse, pool and central park",
    right: "/projects/the-riyasat-sankalp/images/gallery_03.jpg",
    rightAlt: "The Riyasat Sankalp landscaped clubhouse",
  },
  {
    title: "Documents checked.",
    text: "Papers are reviewed before we recommend.",
    left: "/images/promise-documents-review.jpg",
    leftAlt: "Rohit Kumawat verifying printed land ownership papers with a buyer",
    right: "/images/trust-documents-visit.jpg",
    rightAlt: "Explaining verified plot documents outdoors to a family",
  },
  {
    title: "Problems flagged.",
    text: "You hear about issues, even in our own listings.",
    left: "/projects/riyasat-royalcrest/images/gallery_02.jpg",
    leftAlt: "Riyasat Royalcrest landscaped garden and play area",
    right: "/projects/sankalp-meadows/images/day2.jpg",
    rightAlt: "Sankalp Meadows township avenue",
  },
  {
    title: "Long-term relationship.",
    text: "That matters more than a quick sale.",
    left: "/projects/riyasat-bliss/images/gallery_01.jpg",
    leftAlt: "Evening view of Riyasat Bliss grand entrance gate",
    right: "/projects/riyasat-montera/images/banner.jpg",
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
          // eslint-disable-next-line @next/next/no-img-element -- cross-fading slide image
          <img
            key={`${p.title}-l`}
            src={p.left}
            alt={p.leftAlt}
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
          // eslint-disable-next-line @next/next/no-img-element -- cross-fading slide image
          <img
            key={`${p.title}-r`}
            src={p.right}
            alt={p.rightAlt}
            className={`${styles.fadeImg} ${idx === i ? styles.fadeActive : ""}`}
            aria-hidden={idx !== i}
          />
        ))}
      </div>
    </motion.div>
  );
}
