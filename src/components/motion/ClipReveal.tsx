"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { DURATION, EASE } from "./tokens";
import { useViewportRoot } from "./useViewportRoot";

type BaseProps = {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
  sizes: string;
  /** See Reveal's viewportRootSelector: needed when this card sits inside a
   * mobile `overflow-x: auto` swipe carousel. */
  viewportRootSelector?: string;
};

export function ClipReveal(
  props: BaseProps & ({ fill: true; width?: never; height?: never } | { fill?: false; width: number; height: number })
) {
  const { src, alt, className, delay = 0, sizes, viewportRootSelector } = props;
  const viewportRoot = useViewportRoot(viewportRootSelector);
  const dims = props.fill ? { fill: true as const } : { width: props.width, height: props.height };

  // The animated clip-path lives on a plain wrapper div, not on next/image's
  // own <img> (CSS clip-path on a parent still clips an absolutely-positioned
  // fill-image child, and framer-motion's viewport observer is more reliable
  // on a plain element). viewport has no negative `margin`: combined with
  // Lenis's smoothed scroll, a shrunk rootMargin could skip the intersection
  // callback entirely and leave images permanently clipped to invisible.
  return (
    <motion.div
      data-anim
      className={className}
      initial={{ clipPath: "inset(100% 0 0 0)" }}
      whileInView={{ clipPath: "inset(0% 0 0 0)" }}
      viewport={{ once: true, root: viewportRoot }}
      transition={{ duration: DURATION.reveal, delay, ease: EASE }}
    >
      <Image src={src} alt={alt} sizes={sizes} className={className} {...dims} />
    </motion.div>
  );
}
