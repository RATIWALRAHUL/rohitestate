"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { useIsDesktop } from "./useIsDesktop";

const MotionImage = motion.create(Image);

export function ParallaxImg({
  src,
  alt,
  className,
  wrapClassName,
  width,
  height,
  sizes,
  range = 40,
}: {
  src: string;
  alt: string;
  className?: string;
  wrapClassName?: string;
  width: number;
  height: number;
  sizes?: string;
  range?: number;
}) {
  const ref = useRef<HTMLImageElement>(null);
  const isDesktop = useIsDesktop();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], isDesktop ? [-range, range] : [0, 0]);

  // No whileInView entrance here: nesting it with this image's own continuous
  // useScroll tracking proved unreliable (the photo could get stuck invisible
  // indefinitely) - the scroll parallax below is the only animation needed.
  return (
    <div data-anim className={wrapClassName}>
      <MotionImage
        ref={ref}
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        className={className}
        style={{ y }}
      />
    </div>
  );
}
