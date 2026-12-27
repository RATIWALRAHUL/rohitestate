"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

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
}: {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right";
  type?: "fade" | "scale";
  className?: string;
}) {
  const offset = OFFSETS[direction];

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
          hidden: { opacity: 0, x: offset.x, y: offset.y, filter: "blur(6px)" },
          visible: {
            opacity: 1,
            x: 0,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
          },
        };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
