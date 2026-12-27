"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { EASE } from "@/components/motion/tokens";

const MotionImage = motion.create(Image);
import styles from "./ProcessRail.module.css";

const STEPS = [
  {
    name: "Understand your needs",
    text: "We start with your goals, family plans, budget and preferred Navi Mumbai node.",
    image: "/projects/riyasat-bliss/images/gallery_02.jpg",
    alt: "Riyasat Bliss landscaped residential grounds",
  },
  {
    name: "Shortlist the right plots",
    text: "Clear side-by-side comparison of verified townships that match your criteria.",
    image: "/images/site-visit-shortlist.jpg",
    alt: "Rohit Kumawat explaining plotted land options outdoors to buyers in Panvel",
  },
  {
    name: "Coordinate document checks",
    text: "7/12 extracts, title history, NA & MahaRERA approvals reviewed in plain language.",
    image: "/images/promise-documents-review.jpg",
    alt: "Rohit Kumawat calmly reviewing printed land ownership papers with a client",
  },
  {
    name: "Visit and decide at your pace",
    text: "Walk the site with your family, ask every question openly — zero pressure to commit.",
    image: "/images/trust-documents-visit.jpg",
    alt: "Rohit Kumawat reviewing documents outdoors with a family on a Panvel plot site",
  },
  {
    name: "Discuss terms openly",
    text: "Pricing, payment schedules and all costs laid out transparently before you sign.",
    image: "/images/promise-budget-planning.jpg",
    alt: "Transparent property budget planning desk with folder and calculator",
  },
  {
    name: "Ongoing support",
    text: "Guidance through booking, documentation and possession — long after the sale.",
    image: "/projects/the-riyasat-sankalp/images/gallery_03.jpg",
    alt: "The Riyasat Sankalp clubhouse and garden",
  },
];

export function ProcessRail() {
  const [open, setOpen] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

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
      setOpen((prev) => (prev + 1) % STEPS.length);
    }, 4200);
    return () => clearInterval(id);
  }, [paused, inView]);

  return (
    <div
      ref={wrapRef}
      className={styles.list}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {STEPS.map((step, i) => {
        const isOpen = open === i;
        return (
          <Reveal key={step.name} delay={i * 0.08}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => {
                if (isOpen) {
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                } else {
                  setOpen(i);
                }
              }}
              className={`${styles.row} ${isOpen ? styles.rowOpen : ""}`}
            >
              <span className={styles.no}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.divider} aria-hidden />
              <span className={styles.body}>
                <span className={styles.name}>{step.name}</span>
                {isOpen && <span className={styles.text}>{step.text}</span>}
              </span>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <MotionImage
                    key="photo"
                    src={step.image}
                    alt={step.alt}
                    width={280}
                    height={158}
                    sizes="280px"
                    className={styles.photo}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.25, ease: EASE }}
                  />
                )}
              </AnimatePresence>
              {isOpen && inView && (
                <span
                  key={open}
                  className={`${styles.progressBar} ${paused ? styles.progressBarPaused : ""}`}
                  aria-hidden
                />
              )}
            </button>
          </Reveal>
        );
      })}
    </div>
  );
}
