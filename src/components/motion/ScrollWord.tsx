"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

export function ScrollWord({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.05, 0.22, 0.05]);
  const letterSpacing = useTransform(scrollYProgress, [0, 1], ["0.04em", "0.14em"]);

  return (
    <motion.p data-anim aria-hidden ref={ref} className={className} style={{ opacity, letterSpacing }}>
      {children}
    </motion.p>
  );
}
