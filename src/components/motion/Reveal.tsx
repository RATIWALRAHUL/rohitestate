"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { DURATION, EASE } from "./tokens";
import { useViewportRoot } from "./useViewportRoot";

const OFFSETS: Record<"up" | "left" | "right", { x: number; y: number }> = {
  up: { x: 0, y: 24 },
  left: { x: -24, y: 0 },
  right: { x: 24, y: 0 },
};

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  type = "fade",
  className,
  ariaHidden,
  viewportRootSelector,
}: {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right";
  type?: "fade" | "scale";
  className?: string;
  ariaHidden?: boolean;
  /** CSS selector of an ancestor `overflow-x: auto` container (e.g. a mobile
   * swipe carousel's track, pass `styles.someGrid` as `.${styles.someGrid}`)
   * - without it, whileInView's default root (the page viewport) can miss
   * cards that are vertically in view but still horizontally scrolled
   * offscreen inside that container. A selector (not a ref) is used because
   * the pages composing these grids are Server Components. */
  viewportRootSelector?: string;
}) {
  const offset = OFFSETS[direction];
  const viewportRoot = useViewportRoot(viewportRootSelector);

  const variants: Variants =
    type === "scale"
      ? {
          hidden: { opacity: 0, scale: 0.4 },
          visible: {
            opacity: 1,
            scale: 1,
            transition: { type: "spring", stiffness: 260, damping: 18, delay },
          },
        }
      : {
          hidden: { opacity: 0, x: offset.x, y: offset.y },
          visible: {
            opacity: 1,
            x: 0,
            y: 0,
            transition: { duration: DURATION.reveal, delay, ease: EASE },
          },
        };

  return (
    <motion.div
      data-anim
      aria-hidden={ariaHidden}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, root: viewportRoot }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
