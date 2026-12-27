"use client";

import { motion } from "framer-motion";
import { DURATION, EASE } from "./tokens";

export function ClipReveal({
  src,
  alt,
  className,
  delay = 0,
}: {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.img
      data-anim
      src={src}
      alt={alt}
      className={className}
      initial={{ clipPath: "inset(100% 0 0 0)" }}
      whileInView={{ clipPath: "inset(0% 0 0 0)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: DURATION.reveal, delay, ease: EASE }}
    />
  );
}
