"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { useIsDesktop } from "./useIsDesktop";
import { DURATION, EASE } from "./tokens";

const MotionImage = motion.create(Image);

export function ParallaxImg({
  src,
  alt,
  className,
  wrapClassName,
  width,
  height,
  range = 40,
}: {
  src: string;
  alt: string;
  className?: string;
  wrapClassName?: string;
  width: number;
  height: number;
  range?: number;
}) {
  const ref = useRef<HTMLImageElement>(null);
  const isDesktop = useIsDesktop();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], isDesktop ? [-range, range] : [0, 0]);

  return (
    <motion.div
      data-anim
      className={wrapClassName}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: DURATION.reveal, ease: EASE }}
    >
      <MotionImage
        ref={ref}
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        style={{ y }}
      />
    </motion.div>
  );
}
