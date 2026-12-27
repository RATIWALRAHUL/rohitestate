"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { DURATION, EASE } from "./tokens";

const MotionImage = motion.create(Image);

type BaseProps = {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
  sizes: string;
};

export function ClipReveal(
  props: BaseProps & ({ fill: true; width?: never; height?: never } | { fill?: false; width: number; height: number })
) {
  const { src, alt, className, delay = 0, sizes } = props;
  const dims = props.fill ? { fill: true as const } : { width: props.width, height: props.height };

  return (
    <MotionImage
      data-anim
      src={src}
      alt={alt}
      sizes={sizes}
      {...dims}
      className={className}
      initial={{ clipPath: "inset(100% 0 0 0)" }}
      whileInView={{ clipPath: "inset(0% 0 0 0)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: DURATION.reveal, delay, ease: EASE }}
    />
  );
}
