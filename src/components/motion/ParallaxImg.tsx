"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function ParallaxImg({
  src,
  alt,
  className,
  range = 40,
}: {
  src: string;
  alt: string;
  className?: string;
  range?: number;
}) {
  const ref = useRef<HTMLImageElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-range, range]);

  return <motion.img ref={ref} src={src} alt={alt} className={className} style={{ y }} />;
}
