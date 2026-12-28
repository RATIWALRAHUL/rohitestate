"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { EASE } from "@/components/motion/tokens";
import styles from "./ServicesAccordion.module.css";

const MotionImage = motion.create(Image);

const SERVICES = [
  {
    name: "Residential Plots",
    text: "Shortlisting plots that suit your budget, family plans and preferred node.",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/riyasat-bliss.webp?tr=f-webp,q-82",
    alt: "Riyasat Bliss residential plots",
  },
  {
    name: "Commercial Plots",
    text: "Looking at access, surroundings and intended use before you invest.",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/kharghar-corporate-park.webp?tr=f-webp,q-82",
    alt: "Kharghar corporate park, a commercial development node",
  },
  {
    name: "Document Verification",
    text: "Checking the papers and explaining them in plain language before you decide.",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/promise-documents-review.webp?tr=f-webp,q-82",
    alt: "Rohit Kumawat reviewing land ownership papers with a client",
  },
  {
    name: "Guided Site Visits",
    text: "See the plot and its surroundings in person, at your own pace.",
    image: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/site-visit-shortlist.webp?tr=f-webp,q-82",
    alt: "Rohit Kumawat guiding buyers on a Panvel plot site visit",
  },
];

export function ServicesAccordion() {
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
      setOpen((prev) => (prev + 1) % SERVICES.length);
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
      {SERVICES.map((service, i) => {
        const isOpen = open === i;
        return (
          <motion.button
            key={service.name}
            layout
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
              <span className={styles.name}>{service.name}</span>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.span
                    key="text"
                    className={styles.text}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: EASE }}
                  >
                    {service.text}
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
            <AnimatePresence initial={false}>
              {isOpen && (
                <MotionImage
                  key="photo"
                  src={service.image}
                  alt={service.alt}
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
          </motion.button>
        );
      })}
    </div>
  );
}
